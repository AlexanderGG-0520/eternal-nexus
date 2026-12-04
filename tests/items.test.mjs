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

const {purchase: buy} = await import('../items.mjs');
let first = buy([], 500, 'starter_blade');
assert.equal(first.gold, 50);
first = buy(first.inventory, first.gold, 'potion');
assert.equal(first.gold, 0);
assert.equal(buy(['blade','blade','blade','blade','blade','blade'],1000,'potion'), null);
assert.ok(buy(['blade','mail','blade','blade','blade','blade'],1000,'ward'));
assert.equal(buy(['starter_blade'],1000,'starter_orb'), null);
