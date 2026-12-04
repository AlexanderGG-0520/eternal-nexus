// Prices are total value; crafting consumes owned components and charges the difference.
export const INVENTORY_LIMIT = 6;
export const items = [
 {id:'starter_guard',ja:'守り手の盾',en:'Guardian Shield',descJa:'スターター：最大HP +20、物理防御 +8',descEn:'Starter: max HP +20, armor +8',price:450,starter:true,stats:{maxHp:20,armor:8}},
 {id:'starter_blade',ja:'駆け手の刃',en:'Runner Blade',descJa:'スターター：攻撃力 +5、攻撃速度 +10%',descEn:'Starter: attack damage +5, attack speed +10%',price:450,starter:true,stats:{bonusAttack:5,speed:.1}},
 {id:'starter_orb',ja:'術師の種火',en:'Mage Ember',descJa:'スターター：魔力 +8、最大HP +10',descEn:'Starter: ability power +8, max HP +10',price:400,starter:true,stats:{bonusMagicPower:8,maxHp:10}},
 {id:'potion',ja:'回復ポーション',en:'Health Potion',descJa:'4キーで使用：5秒かけてHPを30回復（重複不可）',descEn:'Press 4 to restore 30 HP over 5 seconds (does not stack)',price:50,consumable:true,stats:{}},
 {id:'vital_crystal',ja:'生命の結晶',en:'Vital Crystal',descJa:'最大HP +20',descEn:'Max HP +20',price:400,stats:{maxHp:20}},
 {id:'mana_crystal',ja:'魔泉の結晶',en:'Wellspring Crystal',descJa:'最大マナ +30（マナを持つキャラのみ）',descEn:'Max mana +30 (mana users only)',price:350,stats:{maxMana:30}},
 {id:'haste_mote',ja:'瞬きの欠片',en:'Gleaming Mote',descJa:'AH +5',descEn:'Ability haste +5',price:250,stats:{abilityHaste:5}},
 {id:'blade',ja:'訓練の剣',en:'Training Sword',descJa:'攻撃力 +6',descEn:'Attack damage +6',price:350,stats:{bonusAttack:6}},
 {id:'mail',ja:'守りの鎖帷子',en:'Guard Mail',descJa:'物理防御 +12',descEn:'Armor +12',price:300,stats:{armor:12}},
 {id:'tempo',ja:'疾風の短剣',en:'Tempo Dagger',descJa:'攻撃速度 +15%',descEn:'Attack speed +15%',price:250,stats:{speed:.15}},
 {id:'focus',ja:'術師の珠',en:'Mage Orb',descJa:'魔力 +10',descEn:'Ability power +10',price:400,stats:{bonusMagicPower:10}},
 {id:'edge',ja:'研磨の刃',en:'Honed Edge',descJa:'攻撃力 +5、AH +5',descEn:'Attack damage +5, ability haste +5',price:450,stats:{bonusAttack:5,abilityHaste:5}},
 {id:'war_pick',ja:'戦士のつるはし',en:'War Pick',descJa:'攻撃力 +10',descEn:'Attack damage +10',price:875,stats:{bonusAttack:10}},
 {id:'arcane_wand',ja:'秘術の杖',en:'Arcane Wand',descJa:'魔力 +14',descEn:'Ability power +14',price:850,stats:{bonusMagicPower:14}},
 {id:'greatsword',ja:'巨兵の大剣',en:'Titan Greatsword',descJa:'攻撃力 +15',descEn:'Attack damage +15',price:1300,stats:{bonusAttack:15}},
 {id:'grand_rod',ja:'大魔導のロッド',en:'Grand Sorcerer Rod',descJa:'魔力 +22',descEn:'Ability power +22',price:1250,stats:{bonusMagicPower:22}},
 {id:'ward',ja:'守護者の刃',en:'Warden Blade',descJa:'攻撃力 +9、物理防御 +18',descEn:'Attack damage +9, armor +18',price:1100,parts:['blade','mail'],stats:{bonusAttack:9,armor:18}},
 {id:'storm',ja:'雷の牙',en:'Storm Fang',descJa:'攻撃速度 +25%、オンヒット魔法ダメージ +4',descEn:'Attack speed +25%, on-hit magic damage +4',price:1050,parts:['blade','tempo'],stats:{speed:.25,onHitMagic:4}},
 {id:'reaver',ja:'追撃の刃',en:'Pursuit Blade',descJa:'攻撃力 +12、脅威 +5、AH +10',descEn:'Attack damage +12, lethality +5, ability haste +10',price:1200,parts:['blade','edge','haste_mote'],stats:{bonusAttack:12,lethality:5,abilityHaste:10}},
 {id:'wellspring',ja:'魔泉の焦点',en:'Wellspring Focus',descJa:'魔力 +14、最大マナ +40（マナを持つキャラのみ）、AH +10',descEn:'Ability power +14, max mana +40 (mana users only), ability haste +10',price:1100,parts:['focus','mana_crystal','haste_mote'],stats:{bonusMagicPower:14,maxMana:40,abilityHaste:10}},
 {id:'arcane',ja:'秘術の焦点',en:'Arcane Focus',descJa:'魔力 +26、魔法防御貫通 +5、AH +10',descEn:'Ability power +26, magic penetration +5, ability haste +10',price:1300,parts:['focus','arcane_wand'],stats:{bonusMagicPower:26,magicPenFlat:5,abilityHaste:10}},
 {id:'executioner',ja:'断絶の刃',en:'Severance Blade',descJa:'攻撃力 +30、脅威 +10、AH +18',descEn:'Attack damage +30, lethality +10, ability haste +18',price:2800,parts:['reaver','greatsword'],stats:{bonusAttack:30,lethality:10,abilityHaste:18}},
 {id:'bastion',ja:'不屈の城壁',en:'Unyielding Bastion',descJa:'レオン向け：攻撃力 +14、物理防御 +28、最大HP +30、AH +8',descEn:'Leon: attack damage +14, armor +28, max HP +30, ability haste +8',price:2700,parts:['ward','vital_crystal'],stats:{bonusAttack:14,armor:28,maxHp:30,abilityHaste:8}},
 {id:'thunder',ja:'雷鳴の連刃',en:'Thunderchain',descJa:'カイ向け：攻撃力 +18、攻撃速度 +40%、オンヒット魔法ダメージ +8',descEn:'Kai: attack damage +18, attack speed +40%, on-hit magic damage +8',price:2500,parts:['storm','war_pick'],stats:{bonusAttack:18,speed:.4,onHitMagic:8}},
 {id:'nexus',ja:'星界の導き',en:'Astral Conduit',descJa:'リン向け：魔力 +50、魔法防御貫通 +10、オムニヴァンプ +8%、AH +15、アルティメットヘイスト +10',descEn:'Rin: ability power +50, magic penetration +10, omnivamp +8%, ability haste +15, ultimate haste +10',price:3000,parts:['arcane','grand_rod'],stats:{bonusMagicPower:50,magicPenFlat:10,omnivamp:.08,abilityHaste:15,ultimateHaste:10}}
];
// Recommendations are discoverability tags, never purchase restrictions.
export const itemRoles = {
 starter_guard:['tank','fighter','support'], starter_blade:['fighter','marksman','assassin'], starter_orb:['mage','support'], potion:[],
 vital_crystal:['tank','fighter','support','mage'], mana_crystal:['mage','support'], haste_mote:['tank','fighter','assassin','mage','support'], wellspring:['mage','support'],
 blade:['fighter','marksman','assassin'], mail:['tank','fighter','support'], tempo:['marksman','fighter','assassin'], focus:['mage','support'], edge:['fighter','assassin'],
 war_pick:['fighter','marksman','assassin'], greatsword:['fighter','marksman','assassin'], arcane_wand:['mage','support'], grand_rod:['mage','support'],
 ward:['tank','fighter'], storm:['marksman','fighter','assassin'], reaver:['assassin','fighter'], arcane:['mage'], executioner:['assassin','fighter'], bastion:['tank','fighter'], thunder:['marksman','fighter','assassin'], nexus:['mage','support']
};
export const itemById = id => items.find(i=>i.id===id);
export function quote(inventory,item){const remaining=[...inventory],used=[];for(const id of item.parts||[]){const index=remaining.indexOf(id);if(index>=0){remaining.splice(index,1);used.push(id)}}return {used,cost:item.price-used.reduce((n,id)=>n+itemById(id).price,0)};}
export function purchase(inventory,gold,id){const item=itemById(id);if(!item || (item.starter && inventory.some(id=>itemById(id)?.starter)))return null;const {used,cost}=quote(inventory,item);if(gold<cost || inventory.length-used.length+1>INVENTORY_LIMIT)return null;const next=[...inventory];for(const part of used)next.splice(next.indexOf(part),1);next.push(id);return {inventory:next,gold:gold-cost,used,cost};}
