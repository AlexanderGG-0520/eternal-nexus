import assert from 'node:assert/strict';
import {makeStats,mitigated,resolveHit,healingFromHit,applyCC,tickCC,scaledDamage,abilities} from '../combat.mjs';
const a=makeStats(), b=makeStats();
assert.equal(mitigated(100,100),50);
assert.ok(Math.abs(mitigated(100,100,.5,0)-100/1.5)<1e-9);
assert.ok(mitigated(100,0,0,20)>100);
a.critChance=1;a.lifesteal=.1;a.omnivamp=.05;
const hit=resolveHit(100,'physical',a,b,'aa',()=>0);
assert.ok(Math.abs(hit.amount-175/1.2)<1e-9);assert.ok(Math.abs(healingFromHit(100,'aa',a)-15)<1e-9);assert.equal(healingFromHit(100,'skill',a),5);
a.magicPenFlat=20;assert.equal(resolveHit(100,'magic',a,b,'skill',()=>0).amount,100);
const unit={};applyCC(unit,'stun',2,.25);tickCC(unit,.5);assert.equal(unit.cc.stun,1);applyCC(unit,'slow',3);tickCC(unit,4);assert.equal(unit.cc.slow,0);
console.log('combat calculations passed');

const build=makeStats();build.baseAttack=20;build.bonusAttack=10;build.baseMagicPower=5;build.bonusMagicPower=15;
assert.equal(scaledDamage(build,{base:4,ad:.5,bonusAd:1,baseAd:.5,ap:2,bonusAp:.5,baseAp:1}),91.5);
assert.equal(abilities.vanguard[0].basicAttack,true);assert.equal(abilities.vanguard[0].onHit,true);assert.ok(!abilities.arcanist[0].onHit);
