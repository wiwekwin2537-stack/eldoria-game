const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsDir = path.join(root, 'js');

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function extract(src, startMarker, endMarker) {
  const s = src.indexOf(startMarker);
  assert.notEqual(s, -1, 'missing start marker: ' + startMarker);
  const e = src.indexOf(endMarker, s);
  assert.notEqual(e, -1, 'missing end marker: ' + endMarker);
  return src.slice(s, e);
}

/* 1. Verify zero legacy monkey-patch wrappers remain across js/*.js */
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();
for (const sym of ['equipItem', 'craftSet12', 'enhItem', 'enhStart7', 'repair68']) {
  const re = new RegExp(`(?:^|[;{}\\s])${sym}\\s*=\\s*function\\b`, 'gm');
  const hits = [];
  for (const f of jsFiles) {
    const text = fs.readFileSync(path.join(jsDir, f), 'utf8');
    if (re.test(text)) hits.push(f);
  }
  assert.deepEqual(hits, [], `unexpected wrapper reassignment for ${sym}: ${hits.join(', ')}`);
}

/* 2. Test consolidated equipItem + enhItem */
const coreSrc = read('js/031-core.js');
const equipFn = extract(coreSrc, 'function equipItem(id){', 'function unequip(kind){');
const enhFn = extract(coreSrc, 'function enhItem(id){', '// ---------- ✨ จุดรับผู้เล่นในเมือง');

const events = [];
const says = [];
let ptDirtyCalls = 0;
let openEnhCalls = [];

const eqBox = {
  window: {},
  ITEMS: {
    sword1: { id: 'sword1', kind: 'sword', tier: 1, name: 'ดาบเหล็ก', stat: 'ATK+10' },
    staff1: { id: 'staff1', kind: 'staff', tier: 1, name: 'คทาเหล็ก', stat: 'MATK+10' },
    helm9: { id: 'helm9', kind: 'helm', tier: 9, name: 'หมวกสวรรค์', stat: 'DEF+50' },
    helm10: { id: 'helm10', kind: 'helm', tier: 10, name: 'หมวกเทพเจ้า', stat: 'DEF+70' },
    boss11: { id: 'boss11', kind: 'chest', tier: 11, boss59: 1, name: 'เกราะหนามพงไพร', stat: 'DEF+20' },
    c2_17: { id: 'c2_17', kind: 'chest', tier: 17, boss59: 1, c2101: 1, name: 'เกราะราชินีหิมะ', stat: 'DEF+80' },
    cw_mage: { id: 'cw_mage', kind: 'staff', tier: 2, cls: 'mage', name: 'คทาจอมเวท', stat: 'MATK+30' },
    axe1: { id: 'axe1', kind: 'axe', tier: 1, name: 'ขวานเหล็ก', stat: 'ตัดไม้' },
  },
  CLS: { mage: { n: 'จอมเวท' }, sword: { n: 'นักดาบ' } },
  P: { lv: 1, hp: 100, cls: 'sword', armor: { sword: null, helm: null, chest: null } },
  BAL: { hp: 100 },
  GEAR: { sword1: 1, staff1: 1, helm9: 1, helm10: 1, boss11: 1, c2_17: 1, cw_mage: 1, axe1: 1 },
  QS: { slots: [null, null, null, null] },
  CHS: { sel: 'x' },
  chp: { hidden: true },
  EV: { ITEM_EQUIPPED: 'ITEM_EQUIPPED' },
  EventBus: { emit: (ev, p) => events.push([ev, p]) },
  Guard: { run: (_n, fn) => fn() },
  syncSword: () => {},
  recalcStats: () => {},
  sfx: () => {},
  refreshInv: () => {},
  updQuick: () => {},
  hideBag: () => {},
  icClose: () => {},
  renderChar: () => {},
  ptDirty: () => { ptDirtyCalls++; },
  openEnh7: id => openEnhCalls.push(id),
  say: m => says.push(m),
  console,
};
eqBox.window = eqBox;
eqBox.window.req125 = it => (it && !it.boss59 && !it.c2101 && it.tier >= 1 && it.tier <= 8 && it.kind !== 'axe' && it.kind !== 'pick' ? it.tier * 5 : 0);
eqBox.window.boss59ReqLv = it => (it && it.id === 'boss11' ? 10 : 0);
eqBox.window.c2101ReqLv = it => (it && it.id === 'c2_17' ? 150 : 0);
eqBox.window.broken68 = id => id === 'sword1' && eqBox._broken;

vm.createContext(eqBox);
vm.runInContext(equipFn + '\n' + enhFn, eqBox);

/* Level gate req125 */
eqBox.equipItem('sword1');
assert.equal(eqBox.P.armor.sword, null, 'lv 1 blocked from tier 1 sword (req Lv.5)');
assert.match(says.at(-1), /ต้อง Lv\.5/);

/* Broken item gate */
eqBox.P.lv = 10;
eqBox._broken = true;
eqBox.equipItem('sword1');
assert.equal(eqBox.P.armor.sword, null, 'broken item blocked');
assert.match(says.at(-1), /ต้องซ่อมอุปกรณ์ก่อนสวมใส่/);
eqBox._broken = false;

/* Normal sword equip + staff swap into sword slot */
eqBox.equipItem('sword1');
assert.equal(eqBox.P.armor.sword, 'sword1');
assert.equal(eqBox.GEAR.sword1, undefined);
assert.equal(events.length, 1);
assert.equal(events[0][0], 'ITEM_EQUIPPED');

eqBox.equipItem('staff1');
assert.equal(eqBox.P.armor.sword, 'staff1');
assert.equal(eqBox.GEAR.sword1, 1);

/* boss59 at lv 10 bypasses tier>=9 128 check cleanly without mutating P.lv */
eqBox.equipItem('boss11');
assert.equal(eqBox.P.armor.chest, 'boss11');
assert.equal(eqBox.P.lv, 10);

/* c2101 blocked at lv 149, allowed at lv 150 without mutating it.boss59 */
eqBox.P.lv = 149;
eqBox.equipItem('c2_17');
assert.equal(eqBox.P.armor.chest, 'boss11');
assert.match(says.at(-1), /ต้อง Lv\.150/);
eqBox.P.lv = 150;
eqBox.equipItem('c2_17');
assert.equal(eqBox.P.armor.chest, 'c2_17');
assert.equal(eqBox.ITEMS.c2_17.boss59, 1);

/* tier>=9 non-boss59 level gates (105 / 128) */
eqBox.P.lv = 104;
eqBox.equipItem('helm9');
assert.equal(eqBox.P.armor.helm, null);
eqBox.P.lv = 105;
eqBox.equipItem('helm9');
assert.equal(eqBox.P.armor.helm, 'helm9');
eqBox.P.lv = 127;
eqBox.equipItem('helm10');
assert.equal(eqBox.P.armor.helm, 'helm9');
eqBox.P.lv = 128;
eqBox.equipItem('helm10');
assert.equal(eqBox.P.armor.helm, 'helm10');

/* Class gate */
eqBox.P.cls = 'sword';
eqBox.equipItem('cw_mage');
assert.equal(eqBox.P.armor.sword, 'staff1');
assert.match(says.at(-1), /ใช้ได้เฉพาะจอมเวทเท่านั้น/);
eqBox.P.cls = 'mage';
eqBox.equipItem('cw_mage');
assert.equal(eqBox.P.armor.sword, 'cw_mage');

/* Tool goes to QS.slots */
eqBox.equipItem('axe1');
assert.equal(eqBox.QS.slots[0], 'axe1');
assert.ok(ptDirtyCalls > 0);

/* enhItem delegates directly to openEnh7 */
eqBox.enhItem('sword1');
assert.deepEqual(openEnhCalls, ['sword1']);

/* 3. Test consolidated craftSet12 */
const fix12Src = read('js/043-fix12.js');
const craftFn = extract(fix12Src, 'const hasAll12=', 'window.fuseEss12=');

const craftSays = [];
let craftSaves = 0;
const craftBox = {
  window: {},
  ITEMS: {
    sword2: { id: 'sword2', kind: 'sword', tier: 2, name: 'ดาบเหล็กกล้า' },
    cw_ninja2: { id: 'cw_ninja2', kind: 'sword', tier: 2, cls: 'ninja', name: 'มีดนินจาเหล็กกล้า' },
    boss11: { id: 'boss11', kind: 'chest', tier: 11, boss59: 1, name: 'เกราะหนามพงไพร' },
  },
  SMITH: { u: 5 },
  SETN12: { 2: 'เหล็กกล้า' },
  RARE12: { 2: ['ไม่ธรรมดา', '#7ad86a'] },
  SMQ: { 2: { lv: 20 } },
  WT: { ing: 1, coin: 0 },
  inv: { ing: 10, coin: 100 },
  GEAR: {},
  recipe12: () => ({ ing: 2, coin: 300 }),
  MN: k => k,
  bagCells: () => [],
  bagSlotsMax: () => 20,
  bagWeight: () => 0,
  gearW: () => 1,
  bagCapMax: () => 100,
  noRoom: () => { throw new Error('unexpected noRoom'); },
  questEv: () => {},
  refreshInv: () => {},
  saveGame: () => { craftSaves++; },
  sfx: () => {},
  anvilFx: () => {},
  openForge: () => {},
  say: m => craftSays.push(m),
};
craftBox.window = craftBox;
craftBox.window.craftFee146 = id => (craftBox.ITEMS[id] && !craftBox.ITEMS[id].boss59 ? 420 : 0);
craftBox.window.noMoney146 = (what, fee) => craftSays.push('NO_MONEY:' + what + ':' + fee);
craftBox.window.pay146 = fee => { craftBox.inv.coin = Math.max(0, (craftBox.inv.coin | 0) - fee); };

vm.createContext(craftBox);
vm.runInContext(craftFn, craftBox);

/* boss59 blocked */
assert.equal(craftBox.craftSet12('boss11'), undefined);
assert.match(craftSays.at(-1), /คราฟไม่ได้/);

/* Insufficient coin for craft fee blocked before consuming materials */
assert.equal(craftBox.craftSet12('sword2'), undefined);
assert.match(craftSays.at(-1), /NO_MONEY:.*420/);
assert.equal(craftBox.inv.ing, 10);

/* Enough coin for recipe + fee (300 + 420 = 720), also verify outputId !== id charges fee accurately */
craftBox.inv.coin = 500; /* enough for fee (420) and recipe (300) separately, not combined (720) */
assert.equal(craftBox.craftSet12('sword2', 'cw_ninja2'), undefined);
assert.match(craftSays.at(-1), /NO_MONEY:.*720/);
assert.equal(craftBox.inv.ing, 10);

craftBox.inv.coin = 1000;
assert.equal(craftBox.craftSet12('sword2', 'cw_ninja2'), true);
assert.equal(craftBox.GEAR.cw_ninja2, 1);
assert.equal(craftBox.inv.ing, 8);
assert.equal(craftBox.inv.coin, 1000 - 300 - 420);
assert.equal(craftSaves, 1);

console.log('equip_craft_test: PASS');
