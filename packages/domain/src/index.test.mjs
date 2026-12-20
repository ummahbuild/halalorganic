import test from "node:test";
import assert from "node:assert/strict";
import {safeDimension,certificateRecordCompleteness,feedScenario,validateTradeRow} from "./index.mjs";
test("unknown provenance must stay unknown",()=>assert.deepEqual(safeDimension(null),{status:"unknown",evidence:[]}));
test("invalid references removed",()=>assert.deepEqual(safeDimension({status:"declared",evidence:["javascript:alert(1)","https://example.com"]}).evidence,["https://example.com"]));
test("feed scenario 82.5% is explicitly hypothetical",()=>{const r=feedScenario([{share_percent:55,assumed_gm_percent:96},{share_percent:30,assumed_gm_percent:99}]);assert.equal(r.assumed_gm_origin_feed_mass_percent,82.5);assert.equal(r.scenario_only,true);});
test("invalid feed formula rejected",()=>assert.throws(()=>feedScenario([{share_percent:80,assumed_gm_percent:90},{share_percent:30,assumed_gm_percent:80}]),RangeError));
test("record completeness does not certify food",()=>{let r=certificateRecordCompleteness({issuer:"A",certificate_id:"B",product_scope:"C",facility_id:"D",expires_at:"2099-01-01",source_url:"https://example.org"},new Date("2026-01-01"));assert.equal(r.reason,"record_present_not_independently_verified");});
test("trade metric conversion checked",()=>{const row={reporter_iso:"IDN",year:"2025",hs_code:"230400",quantity_kg:"1000",quantity_tonnes:"1",gmo_status:"unknown",source_url:"https://example.org"};assert.equal(validateTradeRow(row),true);assert.equal(validateTradeRow({...row,quantity_tonnes:"100"}),false);});
