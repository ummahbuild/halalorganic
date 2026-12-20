import {readFile,readdir} from "node:fs/promises";
import {join,resolve} from "node:path";
import {validateTradeRow} from "../packages/domain/src/index.mjs";
const root=resolve(import.meta.dirname,".."),errors=[];
const read=(path)=>readFile(join(root,path),"utf8");
async function walk(path=""){
 for(const item of await readdir(join(root,path),{withFileTypes:true})){
  if(["node_modules",".git",".next","coverage","dist",".turbo"].includes(item.name))continue;
  const p=join(path,item.name);
  if(item.isDirectory())await walk(p);
  else if(item.isFile()&&/\.(md|json|js|mjs|jsx|ts|tsx|csv|yml|yaml)$/.test(item.name)){
   const str=await read(p);
   if(/(?:https?:\/\/)?(?:app\.)?notion\.(?:com|so)\//i.test(str))errors.push("Internal link: "+p);
  }
 }
}
await walk();
const registry=JSON.parse(await read("data/country-registry.json")),codes=new Set();
for(const c of registry.countries){if(!/^[A-Z]{3}$/.test(c.iso))errors.push("Invalid ISO "+c.iso);if(codes.has(c.iso))errors.push("Duplicate "+c.iso);codes.add(c.iso);try{const file=await read(c.path);if(!file.includes("**ISO:** "+c.iso)||/\nundefined\s*(\n|$)/.test(file))errors.push("Invalid profile metadata: "+c.path);if(!file.includes("Evidence currently available"))errors.push("Missing evidence: "+c.path);}catch{errors.push("Missing file: "+c.path);}}
const lines=(await read("data/research-imports.csv")).trim().split(/\r?\n/),header=lines.shift().split(",");
for(let i=0;i<lines.length;i++){
 const cells=lines[i].split(",");
 if(cells.length!==header.length){errors.push("CSV fields row "+(i+2));continue;}
 const r=Object.fromEntries(header.map((k,j)=>[k,cells[j]]));
 if(!validateTradeRow(r))errors.push("Invalid trade row "+(i+2));
}
const p=JSON.parse(await read("data/demo-passport.json"));
if(!p.demo||p.dimensions.halal.status!=="unknown")errors.push("Unsafe sample passport");
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
else console.log("Validated "+registry.countries.length+" country reports and "+lines.length+" trade rows; no internal links.");
