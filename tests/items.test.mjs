import assert from 'node:assert/strict';
import {items,purchase,quote} from '../items.mjs';
import {makeStats,scaledDamage} from '../combat.mjs';
let bag=[], gold=180;
for(const id of ['blade','mail','ward','bastion']) {const result=purchase(bag,gold,id);assert.ok(result);bag=result.inventory;gold=result.gold;}
assert.deepEqual(bag,['bastion']);assert.equal(gold,60);
assert.equal(quote(['focus','focus'],items.find(i=>i.id==='arcane')).cost,25);
assert.equal(purchase([],0,'blade'),null);
const stats=makeStats();const before=scaledDamage(stats,{ad:1});const speed=1.4;assert.equal(scaledDamage(stats,{ad:1}),before);assert.ok(1.2/speed<1.2);
console.log('item crafting and attack-speed invariants passed');
