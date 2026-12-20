export const VALID_STATES = Object.freeze(["unknown","declared","verified","expired","disputed","not_applicable"]);
export function statusLabel(state) {
 return ({unknown:"No verified information available",declared:"Supplier-declared; not independently verified",verified:"Evidence reviewed; check issuer and scope",expired:"Evidence expired",disputed:"Conflicting evidence: human review required",not_applicable:"Not applicable"})[state] || "No verified information available";
}
export function safeDimension(value) {
 if (!value || !VALID_STATES.includes(value.status)) return {status:"unknown",evidence:[]};
 return {status:value.status,evidence:Array.isArray(value.evidence)?value.evidence.filter(u=>typeof u==="string"&&/^https:\/\//.test(u)):[]};
}
export function certificateRecordCompleteness(certificate, at=new Date()){
 if (!certificate || typeof certificate!=="object") return {complete:false,reason:"missing"};
 const required=["issuer","certificate_id","product_scope","facility_id","expires_at","source_url"];
 const missing=required.filter(k=>!certificate[k]);
 if(missing.length) return {complete:false,reason:"missing_fields",missing};
 const expiry=new Date(certificate.expires_at);
 if(!Number.isFinite(expiry.getTime()))return {complete:false,reason:"invalid_expiry"};
 if(expiry<at)return {complete:false,reason:"expired"};
 if(!/^https:\/\//.test(certificate.source_url))return {complete:false,reason:"invalid_source"};
 return {complete:true,reason:"record_present_not_independently_verified"};
}
export function feedScenario(ingredients){
 if(!Array.isArray(ingredients)||!ingredients.length)throw new TypeError("Ingredients required");
 let used=0,gm=0;
 for(const r of ingredients){
  if(![r.share_percent,r.assumed_gm_percent].every(n=>Number.isFinite(n)&&n>=0&&n<=100))throw new RangeError("Invalid percentage");
  used+=r.share_percent;gm+=r.share_percent*r.assumed_gm_percent/100;
 }
 if(used>100+1e-7)throw new RangeError("Feed shares exceed 100%");
 return {scenario_only:true,assumed_gm_origin_feed_mass_percent:Math.round(gm*100)/100,known_input_share_percent:Math.round(used*100)/100,note:"Hypothetical feed sourcing only; not an animal DNA, safety, halal or actual batch measurement."};
}
export function validateTradeRow(row){
 const kg=Number(row.quantity_kg),t=Number(row.quantity_tonnes);
 return Boolean(/^[A-Z]{3}$/.test(row.reporter_iso||"")&&/^20\d\d$/.test(String(row.year))&&/^\d{4,6}$/.test(String(row.hs_code))&&Number.isFinite(kg)&&kg>=0&&Number.isFinite(t)&&Math.abs(kg/1000-t)<0.01&&row.gmo_status==="unknown"&&/^https:\/\//.test(row.source_url||""));
}
