import test from "node:test";
import assert from "node:assert/strict";
import * as b from "../src/babelfish.mjs";
test("asks only for missing facts",()=>{const i=b.intake({kind:"speech",content:"Synthetic sale"});const m=b.interpret({intake:i,process:"sale",requiredFacts:["date","price"],candidateFacts:{date:"2026-01-01"}});assert.deepEqual(m.missing,["price"]);assert.equal(b.prepare({interpretation:m,destination:"authority"}).reason,"MISSING_REQUIRED_FACTS")});
test("complete input yields a draft requiring fresh authority, never an executable grant",()=>{const i=b.intake({kind:"text",content:"synthetic"});const m=b.interpret({intake:i,process:"case",requiredFacts:[],candidateFacts:{x:1}});const draft=b.prepare({interpretation:m,destination:"authority"});assert.equal(draft.requiresFreshAuthority,true);assert.equal(m.authoritative,false);assert.equal(typeof b.commit,"undefined");assert.equal(b.BABELFISH.noDirectEffectPath,true)});
