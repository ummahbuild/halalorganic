import test from "node:test";
import assert from "node:assert/strict";
import {countries,tradeRows,demoPassport} from "./data.mjs";
test("country registry",async()=>{const c=await countries();assert.ok(c.length>=30);assert.equal(new Set(c.map(x=>x.iso)).size,c.length);});
test("trade rows show unknown GM status",async()=>{const rows=await tradeRows({iso:"IDN",year:"2025"});assert.ok(rows.length>=1);assert.ok(rows.every(r=>r.gmo_status==="unknown"));});
test("passport demo never claims verification",async()=>{const p=await demoPassport();assert.equal(p.demo,true);assert.equal(p.dimensions.halal.status,"unknown");});
