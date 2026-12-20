import {readFile} from "node:fs/promises";
const root=new URL("../../../",import.meta.url);
async function text(path){return readFile(new URL(path,root),"utf8");}
export async function countries(){return JSON.parse(await text("data/country-registry.json")).countries;}
export async function demoPassport(){return JSON.parse(await text("data/demo-passport.json"));}
export async function tradeRows({iso,year}={}){
 const lines=(await text("data/research-imports.csv")).trim().split(/\r?\n/),fields=lines.shift().split(",");
 return lines.map(line=>Object.fromEntries(line.split(",").map((cell,i)=>[fields[i],cell]))).filter(r=>(!iso||r.reporter_iso===iso)&&(!year||r.year===String(year)));
}
