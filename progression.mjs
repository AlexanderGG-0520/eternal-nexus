export function newProgress(manaUser){return {level:1,xp:0,points:1,ranks:[0,0,0,0],mana:manaUser?100:0,maxMana:manaUser?100:0,potion:0}}
export function gainExperience(p,amount){p.xp+=amount;let gained=0;while(p.level<18&&p.xp>=100){p.xp-=100;p.level++;p.points++;gained++}if(p.level===18)p.xp=0;return gained}
export function upgrade(p,n){if(!p.points||n<0||n>3)return false;const rank=p.ranks[n],cap=n===3?(p.level>=16?3:p.level>=11?2:p.level>=6?1:0):Math.min(5,Math.ceil(p.level/2));if(rank>=cap)return false;p.ranks[n]++;p.points--;return true}
export function advance(p,dt,hp,maxHp){const elapsed=Math.min(p.potion,dt);p.potion-=elapsed;hp=Math.min(maxHp,hp+elapsed*6);p.mana=Math.min(p.maxMana,p.mana+dt*3);return hp}
