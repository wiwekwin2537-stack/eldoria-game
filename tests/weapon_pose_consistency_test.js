/* Weapon separation (11 classes across all tiers), fashion skin, scythe flip, and save migration test. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

/* 1. Verify activeWeaponCls(), holdsRifle(), holdsKnuckles() are strictly per-item */
const core31=read('js/031-core.js');
const helperStart=core31.indexOf('const equippedWeapon=');
const helperEnd=core31.indexOf('// ---------- 1) ไอเทมคทา',helperStart);
assert.ok(helperStart>0&&helperEnd>helperStart,'Missing canonical weapon helper block in js/031-core.js');

const NEEDW={sword:'sword',mage:'staff',archer:'bow',ninja:'sword',sniper:'bow',paladin:'sword',cleric:'staff',necro:'staff',monk:'sword',dragoon:'sword',summoner:'staff'};
const ITEMS={};
for(const t of [0,5,15,17]){
  for(const kind of ['sword','staff','bow'])ITEMS[kind+t]={id:kind+t,kind,tier:t,boss59:t>=11?1:0,c2101:t>=17?1:0};
  for(const [cls,kind] of Object.entries(NEEDW))ITEMS['cw_'+cls+t]={id:'cw_'+cls+t,kind,tier:t,cls,boss59:t>=11?1:0,c2101:t>=17?1:0};
}

const box=vm.createContext({
  ITEMS,NEEDW,
  CW27:Object.fromEntries(Object.keys(NEEDW).map(c=>[c,[c,{},'#fff']])),
  P:{cls:'none',armor:{sword:null},dir:'d'},
  GEAR:{},ENH:{},RUNES:{},QS:{slots:['weapon',null,null,null]},
  OPT111:{o:{},p:{},v:0},
  localStorage:{setItem(){}},
  syncSword(){},recalcStats(){},applyBonus(){},ptDirty(){},refreshInv(){},updQuick(){},saveRunes(){},
  FASH:{wpn:null},
  FWPN:{
    dragon:{kat:false},sakura:{kat:true},crystal:{kat:false},moon:{kat:false},holy:{kat:false},thunder:{kat:true},
    w_sword:{cls:'sword'},w_mage:{cls:'mage'},w_archer:{cls:'archer'},w_ninja:{cls:'ninja'},w_sniper:{cls:'sniper'},
    w_paladin:{cls:'paladin'},w_cleric:{cls:'cleric'},w_necro:{cls:'necro'},w_monk:{cls:'monk'},w_dragoon:{cls:'dragoon'},w_summoner:{cls:'summoner'},
    w2_sword:{cls:'sword'},w2_mage:{cls:'mage'},w2_archer:{cls:'archer'},w2_ninja:{cls:'ninja'},w2_sniper:{cls:'sniper'},
    w2_paladin:{cls:'paladin'},w2_cleric:{cls:'cleric'},w2_necro:{cls:'necro'},w2_monk:{cls:'monk'},w2_dragoon:{cls:'dragoon'},w2_summoner:{cls:'summoner'}
  },
  BACKSW7:0,
  cwId27:(c,t)=>'cw_'+c+t
});
box.window=box;
vm.runInContext(core31.slice(helperStart,helperEnd)+';this.holdsRifle=holdsRifle;this.holdsKnuckles=holdsKnuckles;',box);

const fix145=read('js/172-fix145.js');
const skinStart=fix145.indexOf('const classWeaponShape145=');
const skinEnd=fix145.indexOf('/* 1) ท่ายิงเวท/ถือคทา/สะพายหลัง',skinStart);assert.ok(skinEnd>skinStart);
vm.runInContext(fix145.slice(skinStart,skinEnd),box);

const scytheStart=core31.indexOf('function scytheFlip145(');assert.ok(scytheStart>0);
const scytheEnd=core31.indexOf('\n',scytheStart);
vm.runInContext(core31.slice(scytheStart,scytheEnd),box);

const migStart=fix145.indexOf('function transferWeaponMeta145(');
const migEnd=fix145.indexOf('migrateClassWeapons145();',migStart);
vm.runInContext(fix145.slice(migStart,migEnd),box);

let checks=0;
/* Each class weapon strictly resolves to its own class; generic items never shapeshift */
for(const [cls,kind] of Object.entries(NEEDW)){
  box.P.cls=cls;
  for(const t of [0,5,15,17]){
    box.P.armor.sword='cw_'+cls+t;
    assert.equal(box.activeWeaponCls(),cls);
    assert.equal(box.holdsRifle(),cls==='sniper');
    assert.equal(box.holdsKnuckles(),cls==='monk');
    box.P.armor.sword=kind+t;
    assert.equal(box.activeWeaponCls(),null,'generic weapon must not shapeshift');
    assert.equal(box.holdsRifle(),false);
    assert.equal(box.holdsKnuckles(),false);
    checks+=6;
  }
}

/* All 28 fashion skins resolve for their intended class weapon */
for(const [fk,fw] of Object.entries(box.FWPN)){
  const cls=fw.cls||(fw.kat?'ninja':'sword');
  box.P.cls=cls;
  box.P.armor.sword='cw_'+cls+'5';
  box.FASH.wpn=fk;
  assert.equal(box.weaponSkin145(),fk,`weaponSkin145 rejected ${fk} for ${cls}`);
  checks++;
}

/* Legacy save migration: Ninja holding sword15 +15 with rune & OPT111 -> cw_ninja15 +15 with all metadata */
box.P.cls='ninja';
box.P.armor.sword='sword15';
box.GEAR={sword5:1,staff5:1};
box.ENH={sword15:15,c68_sword15:1};
box.RUNES={sword15:'r_fire3'};
box.OPT111.o={sword15:[['crit',0.05]]};
assert.equal(box.migrateClassWeapons145(),true);
assert.equal(box.P.armor.sword,'cw_ninja15');
assert.equal(box.ENH.cw_ninja15,15);
assert.equal(box.ENH.c68_cw_ninja15,1);
assert.equal(box.RUNES.cw_ninja15,'r_fire3');
assert.deepEqual(box.OPT111.o.cw_ninja15,[['crit',0.05]]);
assert.equal(box.GEAR.cw_ninja5,1);
assert.equal(box.GEAR.sword5,undefined);
assert.equal(box.GEAR.staff5,1,'non-class generic staff untouched');
checks+=9;

/* onClassPicked145: switching ninja -> sword moves cw_ninja15 to bag and equips starter cw_sword0 */
box.P.cls='sword';
box.onClassPicked145('sword');
assert.equal(box.P.armor.sword,'cw_sword0');
assert.equal(box.GEAR.cw_ninja15,1);
checks+=2;

/* Scythe flip 4-dir */
const expectHand={d:1,u:-1,l:1,r:-1};
const expectBack={d:1,u:-1,l:-1,r:1};
for(const d of ['d','u','l','r']){
  box.P.dir=d;
  box.window.BACKSW7=0;assert.equal(box.scytheFlip145(),expectHand[d]);
  box.window.BACKSW7=1;assert.equal(box.scytheFlip145(),expectBack[d]);
  checks+=2;
}

console.log('weapon_pose_consistency_test: PASS ('+checks+' checks)');
