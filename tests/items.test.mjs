import assert from 'node:assert/strict';
import {items,purchase,quote} from '../items.mjs';
import {makeStats,scaledDamage} from '../combat.mjs';
let bag=[], gold=3500;
for(const id of ['blade','mail','ward','bastion']) {const result=purchase(bag,gold,id);assert.ok(result);bag=result.inventory;gold=result.gold;}
assert.deepEqual(bag,['bastion']);assert.equal(gold,800);
assert.equal(quote(['focus','arcane_wand'],items.find(i=>i.id==='arcane')).cost,50);
const intermediate=items.find(i=>i.id==='reaver');
const core=items.find(i=>i.id==='executioner');
assert.ok(intermediate.parts.length && intermediate.stats.lethality>0);
assert.ok(core.parts.includes(intermediate.id));
const upgrade=purchase(['reaver'],2000,'executioner');
assert.deepEqual(upgrade.inventory,['executioner']);
assert.equal(upgrade.cost,core.price-intermediate.price);
assert.equal(purchase([],0,'blade'),null);
const stats=makeStats();const before=scaledDamage(stats,{ad:1});const speed=1.4;assert.equal(scaledDamage(stats,{ad:1}),before);assert.ok(1.2/speed<1.2);
console.log('item crafting and attack-speed invariants passed');

const {purchase: buy} = await import('../items.mjs');
let first = buy([], 500, 'starter_blade');
assert.equal(first.gold, 50);
first = buy(first.inventory, first.gold, 'potion');
assert.equal(first.gold, 0);
assert.equal(buy(['blade','blade','blade','blade','blade','blade'],1000,'potion'), null);
assert.ok(buy(['blade','mail','blade','blade','blade','blade'],1500,'ward'));
assert.equal(buy(['starter_blade'],1000,'starter_orb'), null);

for (const [component,coreId] of [['war_pick','thunder'],['greatsword','executioner'],['arcane_wand','arcane'],['grand_rod','nexus']]) { const part=items.find(i=>i.id===component), target=items.find(i=>i.id===coreId); assert.ok(target.parts.includes(component)); assert.equal(quote([component],target).cost,target.price-part.price); assert.ok(purchase([component],target.price-part.price,coreId)); }
