// Fractions represent percentages. Penetration applies percentage first, then flat.
export const makeStats=()=>({magicPower:0,armor:20,magicResist:20,critChance:0,critMultiplier:1.75,lifesteal:0,omnivamp:0,lethality:0,armorPenPercent:0,armorPenFlat:0,magicPenPercent:0,magicPenFlat:0,tenacity:0});
export function mitigated(raw,resistance,percent=0,flat=0){const r=resistance*(1-Math.max(0,Math.min(1,percent)))-Math.max(0,flat);return Math.max(0,raw)*(r>=0?100/(100+r):2-100/(100-r));}
export function resolveHit(raw,type,source,target,kind,random=Math.random){const crit=kind==='aa'&&random()<Math.max(0,Math.min(1,source.critChance));const amount=mitigated(raw*(crit?source.critMultiplier:1),type==='physical'?target.armor:target.magicResist,type==='physical'?source.armorPenPercent:source.magicPenPercent,type==='physical'?source.armorPenFlat+source.lethality:source.magicPenFlat);return {amount,crit};}
export function healingFromHit(dealt,kind,source){return Math.max(0,dealt)*(source.omnivamp+(kind==='aa'?source.lifesteal:0));}
export function applyCC(target,type,duration,tenacity=0){target.cc??={};target.cc[type]=Math.max(target.cc[type]||0,duration*(1-Math.max(0,Math.min(.9,tenacity))));}
export function tickCC(target,dt){for(const k in target.cc||{})target.cc[k]=Math.max(0,target.cc[k]-dt);}
