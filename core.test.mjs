import test from 'node:test';import assert from 'node:assert/strict';import{qty,offerMetrics,optimize,baseline,csvCell}from'./core.mjs';
const o=(size,unit,packs,price)=>({size,unit,packs,price});
test('converts kg and L correctly',()=>{assert.equal(qty(.75,'kg'),750);assert.equal(qty(0.5,'L'),500);assert.equal(offerMetrics(o(500,'g',2,400)).rate,400);assert.throws(()=>qty(.1,'g'));});
test('finds mixed whole deals, not only lowest unit cost',()=>{const offers=[o(500,'g',1,190),o(1,'kg',1,340),o(750,'g',2,495)];let p=optimize(offers,2500,3125);assert.deepEqual(p,{cost:83500,quantity:2500,counts:[0,1,1]});assert.equal(baseline(offers[0],2500).cost,95000)});
test('handles impossible maximum and exact targets',()=>{assert.equal(optimize([o(2,'L',1,100)],2500,3000),null);assert.deepEqual(optimize([o(1,'L',1,100)],2000,2000).counts,[2]);});
test('zero cost and duplicate deal ties still terminate',()=>{assert.equal(optimize([o(2,'item',1,0)],4,8).quantity,4);});
test('reject invalid offer and CSV formula injection',()=>{assert.throws(()=>offerMetrics(o(500,'g',0,3)));assert.equal(csvCell('=2+2'),'"\'=2+2"');});
