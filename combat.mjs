// Fractions represent percentages. Penetration applies percentage first, then flat.
export const makeStats=()=>({baseAttack:16,bonusAttack:0,baseMagicPower:0,bonusMagicPower:0,onHitMagic:0,armor:20,magicResist:20,critChance:0,critMultiplier:1.75,lifesteal:0,omnivamp:0,lethality:0,armorPenPercent:0,armorPenFlat:0,magicPenPercent:0,magicPenFlat:0,tenacity:0,abilityHaste:0,ultimateHaste:0});
export function mitigated(raw,resistance,percent=0,flat=0){const r=resistance*(1-Math.max(0,Math.min(1,percent)))-Math.max(0,flat);return Math.max(0,raw)*(r>=0?100/(100+r):2-100/(100-r));}
export function resolveHit(raw,type,source,target,kind,random=Math.random){const crit=kind==='aa'&&random()<Math.max(0,Math.min(1,source.critChance));const amount=mitigated(raw*(crit?source.critMultiplier:1),type==='physical'?target.armor:target.magicResist,type==='physical'?source.armorPenPercent:source.magicPenPercent,type==='physical'?source.armorPenFlat+source.lethality:source.magicPenFlat);return {amount,crit};}
export function healingFromHit(dealt,kind,source){return Math.max(0,dealt)*(source.omnivamp+(kind==='aa'?source.lifesteal:0));}
export function applyCC(target,type,duration,tenacity=0){target.cc??={};target.cc[type]=Math.max(target.cc[type]||0,duration*(1-Math.max(0,Math.min(.9,tenacity))));}
export function tickCC(target,dt){for(const k in target.cc||{})target.cc[k]=Math.max(0,target.cc[k]-dt);}

// Each coefficient can independently use base, bonus or total AD/AP.
export function scaledDamage(stats, spec) {
 const ad=stats.baseAttack+stats.bonusAttack, ap=stats.baseMagicPower+stats.bonusMagicPower;
 return (spec.base||0)+(spec.ad||0)*ad+(spec.bonusAd||0)*stats.bonusAttack+(spec.baseAd||0)*stats.baseAttack+(spec.ap||0)*ap+(spec.bonusAp||0)*stats.bonusMagicPower+(spec.baseAp||0)*stats.baseMagicPower;
}
export const abilities={
 vanguard:[{ad:1.7,ap:.7,type:'magic',basicAttack:true,onHit:true},{ad:2.4,ap:1,type:'magic'},null,{ad:5,ap:2,type:'magic'}],
 strider:[{ad:1.7,ap:.7,type:'magic'},{ad:2.4,ap:1,type:'magic'},null,{ad:5,ap:2,type:'magic'}],
 arcanist:[{ad:1.7,ap:.7,type:'magic'},{ad:2.4,ap:1,type:'magic'},null,{ad:5,ap:2,type:'magic'}]
};

// Base cooldowns are ability-specific; ultimate values are independent of mana.
export const baseCooldowns = {
 vanguard:[8,6,8,35], strider:[8,6,8,35], arcanist:[5,3,5,35]
};
// Haste is additive: 100 haste doubles cast frequency (halves cooldown).
export function skillCooldown(base, abilityHaste=0, ultimateHaste=0, isUltimate=false) {
 const haste=Math.max(0, abilityHaste+(isUltimate?ultimateHaste:0));
 return base*100/(100+haste);
}
