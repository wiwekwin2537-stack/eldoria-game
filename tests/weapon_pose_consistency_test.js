/* Weapon appearance & 4-direction pose consistency regression test. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

/* 1. Verify activeWeaponCls(), holdsRifle(), holdsKnuckles() unified across cw_* and crafted weapons */
const core31=read('js/031-core.js');
const helperStart=core31.indexOf('const equippedWeapon=');
const helperEnd=core31.indexOf('// ---------- 1) ไอเทมคทา',helperStart);
assert.ok(helperStart>0&&helperEnd>helperStart,'Missing canonical weapon helper block in js/031-core.js');

const NEEDW={sword:'sword',mage:'staff',archer:'bow',ninja:'sword',sniper:'bow',paladin:'sword',cleric:'staff',necro:'staff',monk:'sword',dragoon:'sword',summoner:'staff'};
const ITEMS={};
for(const kind of ['sword','staff','bow'])ITEMS[kind+'5']={id:kind+'5',kind,tier:5};
for(const [cls,kind] of Object.entries(NEEDW))ITEMS['cw_'+cls+'5']={id:'cw_'+cls+'5',kind,tier:5,cls};

const box=vm.createContext({
  ITEMS,NEEDW,
  P:{cls:'none',armor:{sword:null},dir:'d'},
  FASH:{wpn:null},
  FWPN:{
    dragon:{kat:false},sakura:{kat:true},crystal:{kat:false},moon:{kat:false},holy:{kat:false},thunder:{kat:true},
    w_sword:{cls:'sword'},w_mage:{cls:'mage'},w_archer:{cls:'archer'},w_ninja:{cls:'ninja'},w_sniper:{cls:'sniper'},
    w_paladin:{cls:'paladin'},w_cleric:{cls:'cleric'},w_necro:{cls:'necro'},w_monk:{cls:'monk'},w_dragoon:{cls:'dragoon'},w_summoner:{cls:'summoner'},
    w2_sword:{cls:'sword'},w2_mage:{cls:'mage'},w2_archer:{cls:'archer'},w2_ninja:{cls:'ninja'},w2_sniper:{cls:'sniper'},
    w2_paladin:{cls:'paladin'},w2_cleric:{cls:'cleric'},w2_necro:{cls:'necro'},w2_monk:{cls:'monk'},w2_dragoon:{cls:'dragoon'},w2_summoner:{cls:'summoner'}
  },
  BACKSW7:0
});
box.window=box;
vm.runInContext(core31.slice(helperStart,helperEnd)+';this.holdsRifle=holdsRifle;this.holdsKnuckles=holdsKnuckles;',box);

const fix145=read('js/172-fix145.js');
const skinStart=fix145.indexOf('const classWeaponShape145=');
const skinEnd=fix145.indexOf('/* 2) สีย้อมอาชีพ',skinStart);
assert.ok(skinStart>0&&skinEnd>skinStart,'Missing weaponSkin145 block in js/172-fix145.js');
vm.runInContext(fix145.slice(skinStart,skinEnd),box);

const scytheStart=fix145.indexOf('function scytheFlip145(');
const scytheEnd=fix145.indexOf('\n',scytheStart);
assert.ok(scytheStart>0,'Missing scytheFlip145 in js/172-fix145.js');
vm.runInContext(fix145.slice(scytheStart,scytheEnd),box);

let checks=0;
/* Check every class resolves identically for cw_<cls>5 and crafted <kind>5 */
for(const [cls,kind] of Object.entries(NEEDW)){
  box.P.cls=cls;
  for(const wId of ['cw_'+cls+'5',kind+'5']){
    box.P.armor.sword=wId;
    assert.equal(box.activeWeaponCls(),cls,`activeWeaponCls mismatch for ${cls} holding ${wId}`);
    assert.equal(box.holdsRifle(),cls==='sniper',`holdsRifle mismatch for ${cls} holding ${wId}`);
    assert.equal(box.holdsKnuckles(),cls==='monk',`holdsKnuckles mismatch for ${cls} holding ${wId}`);
    checks+=3;
  }
}

/* Check all 28 fashion skins resolve for their intended class on BOTH cw_* and crafted weapons */
for(const [fk,fw] of Object.entries(box.FWPN)){
  const cls=fw.cls||(fw.kat?'ninja':'sword');
  const kind=NEEDW[cls];
  box.P.cls=cls;
  box.FASH.wpn=fk;
  for(const wId of ['cw_'+cls+'5',kind+'5']){
    box.P.armor.sword=wId;
    assert.equal(box.weaponSkin145(),fk,`weaponSkin145 rejected ${fk} for ${cls} holding ${wId}`);
    checks++;
  }
}

/* Cross-class skins must still be blocked */
box.P.cls='sword';box.P.armor.sword='sword5';box.FASH.wpn='w_ninja';
assert.equal(box.weaponSkin145(),null,'w_ninja must not apply to sword class');
box.FASH.wpn='sakura';
assert.equal(box.weaponSkin145(),null,'katana skin sakura must not apply to sword class');
checks+=2;

/* Check necro scythe orientation (hand forward/outward vs back away from face) */
const expectHand={d:1,u:-1,l:1,r:-1};
const expectBack={d:1,u:-1,l:-1,r:1};
for(const d of ['d','u','l','r']){
  box.P.dir=d;
  box.window.BACKSW7=0;
  assert.equal(box.scytheFlip145(),expectHand[d],`hand scythe flip wrong for dir=${d}`);
  box.window.BACKSW7=1;
  assert.equal(box.scytheFlip145(),expectBack[d],`back scythe flip wrong for dir=${d}`);
  checks+=2;
}

/* Check necro148 no longer has a buried P.dir==='r' double-flip */
const fix148=read('js/175-fix148.js');
const necroFn=fix148.slice(fix148.indexOf('function necro148('),fix148.indexOf('function monkIcon148('));
assert.ok(!necroFn.includes("P.dir==='r'"),'necro148 still has duplicate P.dir===r flip');
checks++;

/* Check heroBody draws facing-up idle held() BEFORE torso/head */
const core18=read('js/018-core.js');
const upHeldIdx=core18.indexOf("if(!at&&d==='u')");
const backSwordIdx=core18.indexOf("if(!posed&&(d==='d'||side))backSword");
assert.ok(upHeldIdx>0&&upHeldIdx<backSwordIdx,'IDLE [U] held() must be drawn before torso/head');
checks++;

console.log('weapon_pose_consistency_test: PASS ('+checks+' checks)');
