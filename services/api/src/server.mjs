import {createServer} from "node:http";
import {countries,demoPassport,tradeRows} from "./data.mjs";
const origins=new Set((process.env.ALLOWED_ORIGINS||"http://localhost:3000").split(","));
function send(res,status,data){res.writeHead(status,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"});res.end(JSON.stringify(data));}
createServer(async(req,res)=>{
 const origin=req.headers.origin;if(origin&&origins.has(origin))res.setHeader("access-control-allow-origin",origin);
 if(req.method!=="GET")return send(res,405,{error:"Method not allowed"});
 const url=new URL(req.url||"/","http://localhost");
 try{
  if(url.pathname==="/v1/health")return send(res,200,{status:"ok",production_certification:false});
  if(url.pathname==="/v1/countries")return send(res,200,{data:await countries(),disclaimer:"Preliminary country research"});
  if(url.pathname==="/v1/passport/demo")return send(res,200,{demo:true,data:await demoPassport()});
  if(url.pathname==="/v1/trade"){
   const iso=(url.searchParams.get("iso")||"").toUpperCase(),year=url.searchParams.get("year")||"";
   if(iso&&!/^[A-Z]{3}$/.test(iso))return send(res,400,{error:"ISO code invalid"});
   if(year&&!/^20\d{2}$/.test(year))return send(res,400,{error:"Year invalid"});
   return send(res,200,{data:await tradeRows({iso,year}),unit:"metric tonnes",gmo_status:"unknown",disclaimer:"Imports are not GM prevalence"});
  }
  return send(res,404,{error:"No verified product data available"});
 }catch{return send(res,500,{error:"Research service unavailable"});}
}).listen(Number(process.env.PORT)||4000,()=>console.log("Research API listening on port "+(process.env.PORT||4000)));
