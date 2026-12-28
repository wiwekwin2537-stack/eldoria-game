'use strict';
/* Verification test for LEGACY-04:
 * Single-owner enterZone, enterTown, enter62, leave62 and seal113 return/validation fix. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsDir = path.join(root, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();

for (const fn of ['enterZone', 'enterTown', 'enter62', 'leave62']) {
  let decls = 0;
  for (const f of jsFiles) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    if (f === '174-fix147.js') continue; /* REG136 test mocks window.leave62 temporarily */
    assert(!new RegExp(`\\b${fn}\\s*=\\s*function\\b`).test(txt), `Legacy ${fn} wrapper remains in js/${f}`);
    decls += (txt.match(new RegExp(`\\bfunction\\s+${fn}\\s*\\(`, 'g')) || []).length;
  }
  assert.equal(decls, 1, `Expected single canonical function ${fn}`);
}

const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
function sliceBetween(src, s, e) {
  const i = src.indexOf(s);
  assert(i >= 0, `Missing ${s}`);
  const j = src.indexOf(e, i);
  assert(j > i, `Missing ${e}`);
  return src.slice(i, j);
}

/* Test enter62 / leave62 from seal113: failed entry must NOT kick player out of seal113 */
const fix62 = read('js/094-fix62.js');
const enterLeave62 = sliceBetween(fix62, 'const in62=', '// ---------- ท่าไม้ตาย');
const events = [];
const ctx62 = {
  T: 32,
  P: { x: 250, y: 310, lv: 50, dir: 'u', kx: 0, ky: 0 },
  D: { shop: 'seal113' },
  LB62: [{ n: 'มังกรเงา', e: '🐉', lv: 60, cost: 5000, tip: 'หลบวงแดง', f: 'drake', c: ['#fff'], hp: 2, atk: 2, sc: 2 }],
  inv: { coin: 1000 },
  ZG: { x: 100, y: 100 },
  MOUNT: { on: false },
  RT134: {},
  ZPROJ: [],
  slimes: [],
  dsav: [],
  netScene: () => 'town',
  performance: { now: () => 1000 },
  Date,
  Math,
  console,
  LoadingScreenManager: { cover: (_o, fn) => fn() },
  say: m => events.push(['say', m]),
  sfx: k => events.push(['sfx', k]),
  leaveShop: flag => { events.push(['leaveShop', flag]); ctx62.D = { town: true }; },
  exitD: () => { events.push(['exitD']); ctx62.D = null; },
  enterTown: g => { events.push(['enterTown', g]); ctx62.D = { town: true }; },
  closeZMenu() {}, setScene() {}, flushDrops() {}, mkMini() {}, refreshInv() {}, saveGame() {}, banner() {},
  build62: () => ({ W: 20, H: 20, m: [], cv: {}, ent: { x: 10, y: 18 }, arena: { x: 10, y: 8 } }),
  mkMob: () => ({ hp: 100, max: 100, atk: 10, sc: 1 }),
  seal118Check: () => true,
  seal118Commit: i => events.push(['seal118Commit', i]),
  lbCheck64: () => true,
  rec81: k => events.push(['rec81', k]),
  leave62ToSeal134: () => {
    if (!ctx62.RT134.lb) return false;
    const R = ctx62.RT134.lb;
    delete ctx62.RT134.lb;
    events.push(['returnSeal113', R.x, R.y]);
    ctx62.D = { shop: 'seal113' };
    ctx62.P.x = R.x; ctx62.P.y = R.y;
    return true;
  },
  back81: (k, _t, orig) => { events.push(['back81', k]); orig(); },
  setTimeout: () => {},
};
ctx62.window = ctx62;
vm.createContext(ctx62);
vm.runInContext(enterLeave62, ctx62);

/* 1) Level too low -> stays inside seal113, no leaveShop, no RT134.lb */
ctx62.enter62(0);
assert.equal(ctx62.D.shop, 'seal113', 'Failed level check must keep player inside seal113');
assert.equal(ctx62.RT134.lb, undefined, 'Failed entry must not set RT134.lb');
assert(!events.some(e => e[0] === 'leaveShop'), 'Failed entry must not call leaveShop');

/* 2) Enough level, too few coins -> still stays inside seal113 */
ctx62.P.lv = 70;
ctx62.enter62(0);
assert.equal(ctx62.D.shop, 'seal113', 'Failed coin check must keep player inside seal113');
assert.equal(ctx62.inv.coin, 1000, 'Coins untouched on failure');

/* 3) Valid entry from seal113 -> leaves shop, enters lb62, deducts coin, commits quota, leave62 returns to seal113 */
ctx62.inv.coin = 8000;
ctx62.enter62(0);
assert.equal(ctx62.D.lb62, 0, 'Entered legendary boss arena');
assert.equal(ctx62.inv.coin, 3000, 'Deducted entry cost once');
assert.deepEqual(events.filter(e => e[0] === 'seal118Commit'), [['seal118Commit', 0]]);
ctx62.leave62();
assert.equal(ctx62.D.shop, 'seal113', 'leave62 returns player to seal113');
assert.equal(ctx62.P.x, 250);
assert.equal(ctx62.P.y, 310);

/* 4) Valid entry from town -> records rec81('lb') and leave62 calls back81('lb') */
ctx62.D = { town: true };
ctx62.inv.coin = 8000;
events.length = 0;
ctx62.enter62(0);
assert.deepEqual(events.filter(e => e[0] === 'rec81'), [['rec81', 'lb']]);
ctx62.leave62();
assert(events.some(e => e[0] === 'back81' && e[1] === 'lb'), 'leave62 uses back81 when entered from town');

console.log('LEGACY-04 SCENE TRANSITIONS PASS: 0 wrappers, seal113 entry/return verified');
