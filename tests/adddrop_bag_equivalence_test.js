'use strict';
/* Differential equivalence & bag safety test for LEGACY-03 (addDrop, dropLoot, bagWeight, pickup):
 * Compares the exact original 8-layer addDrop, 9-layer dropLoot, and 2-layer bagWeight from git `main`
 * against the consolidated single owners in js/015-core.js and js/016-core.js. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const baseRef = 'main';

/* 1) Static single-owner assertions */
const jsDir = path.join(root, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();
let addDropDecls = 0, dropLootDecls = 0, bagWeightDecls = 0;
for (const f of jsFiles) {
  const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
  assert(!/\baddDrop\s*=\s*function\b/.test(txt), `Legacy addDrop wrapper remains in js/${f}`);
  assert(!/\bdropLoot\s*=\s*function\b/.test(txt), `Legacy dropLoot wrapper remains in js/${f}`);
  assert(!/\bbagWeight\s*=\s*function\b/.test(txt), `Legacy bagWeight wrapper remains in js/${f}`);
  addDropDecls += (txt.match(/\bfunction\s+addDrop\s*\(/g) || []).length;
  dropLootDecls += (txt.match(/\bfunction\s+dropLoot\s*\(/g) || []).length;
  bagWeightDecls += (txt.match(/\bfunction\s+bagWeight\s*\(/g) || []).length;
}
assert.equal(addDropDecls, 1, 'Expected exactly one addDrop owner');
assert.equal(dropLootDecls, 1, 'Expected exactly one dropLoot owner');
assert.equal(bagWeightDecls, 1, 'Expected exactly one bagWeight owner');

const readGit = rel => execFileSync('git', ['show', `${baseRef}:${rel}`], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const readCur = rel => fs.readFileSync(path.join(root, rel), 'utf8');
function sliceBetween(src, startMarker, endMarker) {
  const s = src.indexOf(startMarker);
  assert(s >= 0, `Missing start: ${startMarker}`);
  const e = src.indexOf(endMarker, s);
  assert(e > s, `Missing end: ${endMarker}`);
  return src.slice(s, e);
}

const oldCore16 = readGit('js/016-core.js');
const oldCore30 = readGit('js/030-core.js');
const oldCore31 = readGit('js/031-core.js');
const oldAddDropBlocks = [
  sliceBetween(oldCore16, 'function addDrop(type,x,y){', 'function dropLoot('),
  sliceBetween(oldCore31, "{const _ad=addDrop;addDrop=function(type,x,y){try{const m=/^r_", '\n'),
  sliceBetween(readGit('js/062-fix31.js'), 'const NOMOB31=', '// เหรียญจากการล้มมอน'),
  sliceBetween(readGit('js/072-fix40.js'), 'const NOORE40=', '// รางวัลกล่อง:') + '\n' +
    sliceBetween(readGit('js/072-fix40.js'), "{const _ad=addDrop;addDrop=function(type,x,y){if(D&&D.dg&&typeof MK31", '\n'),
  sliceBetween(readGit('js/082-fix50.js'), "{const _ad=addDrop;addDrop=function(type,x,y){if(type==='dgkey'", '// ฟันธรรมดา'),
  sliceBetween(readGit('js/096-fix64.js'), 'const RARE64=', '// ---------- 2)') + '\n' +
    sliceBetween(readGit('js/096-fix64.js'), "{const _ad=addDrop;addDrop=function(type,x,y){if(type==='dgkey'", '{const _dr=dgReward;'),
  sliceBetween(readGit('js/180-fix153.js'), "{const _ad=addDrop;addDrop=function(type){const k=RN153.kill;", '\n'),
];
const oldDropLootBlocks = [
  sliceBetween(oldCore16, 'function dropLoot(x,y){', '/* v5.65'),
  sliceBetween(oldCore30, 'dropLoot=function(x,y,sl){', '\n'),
  sliceBetween(oldCore31, "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);if(s)questEv(", '\n'),
  sliceBetween(oldCore31, "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);if(s){STORY.k.slime", '\n'),
  sliceBetween(oldCore31, "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);if(Math.random()<.002", '\n'),
  sliceBetween(oldCore31, "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);if(s)ultGain(2)", '\n'),
  sliceBetween(oldCore31, "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);if(s)EventBus.emit(", '\n'),
  sliceBetween(readGit('js/043-fix12.js'), "{const _dl=dropLoot;dropLoot=function(x,y,s){_dl(x,y,s);try{if(Math.random()<.06", '\n'),
  sliceBetween(readGit('js/151-fix119.js'), "{const _dl=dropLoot;dropLoot=function(x,y,s){const r=_dl.apply", '\n'),
];

const curCore16 = readCur('js/016-core.js');
const curBlocks = [
  sliceBetween(curCore16, 'function addDrop(type,x,y){', '/* v5.65'),
  sliceBetween(readCur('js/062-fix31.js'), 'const NOMOB31=', '// เหรียญจากการล้มมอน'),
  sliceBetween(readCur('js/072-fix40.js'), 'const NOORE40=', '// รางวัลกล่อง:'),
  sliceBetween(readCur('js/082-fix50.js'), 'window.dgKeyDirect50=', '// ฟันธรรมดา'),
  sliceBetween(readCur('js/096-fix64.js'), 'const RARE64=', '// ---------- 2)'),
];

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function runDropCase(spec, useOld, seed) {
  const rng = makeRng(seed);
  const randMath = Object.create(Math);
  randMath.random = rng;
  const log = [];
  const timers = [];
  const ctx = {
    Math: randMath,
    drops: [],
    inv: Object.assign({ coin: 10, dgkey: 0 }, spec.inv || {}),
    D: spec.D ? JSON.parse(JSON.stringify(spec.D)) : null,
    STORY: { k: {} },
    RUNE_EL: { fire: {}, ice: {} },
    PAK: { collar: {}, bell: {}, ring: {} },
    EV: { MONSTER_DIED: 'MONSTER_DIED' },
    EventBus: { emit: (ev, d) => log.push(['ev', ev, d.id, d.x, d.y]) },
    RN153: { kill: spec.kill153 || null },
    recipe12: () => ({}),
    refreshInv: () => log.push(['refreshInv']),
    saveGame: m => log.push(['saveGame', !!m]),
    dmgTxt: (x, y, t) => log.push(['dmgTxt', t]),
    gainXp: n => log.push(['gainXp', n]),
    questEv: (k, a) => log.push(['questEv', k, a]),
    ultGain: v => log.push(['ultGain', v]),
    st20Add: k => log.push(['st20Add', k]),
    setTimeout: (fn, ms) => timers.push([ms, fn]),
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  if (useOld) {
    for (const c of oldAddDropBlocks) vm.runInContext(c, ctx);
    for (const c of oldDropLootBlocks) vm.runInContext(c, ctx);
  } else {
    for (const c of curBlocks) vm.runInContext(c, ctx);
  }
  if (spec.mk31) vm.runInContext(`MK31=${spec.mk31}`, ctx);
  if (spec.call === 'addDrop') ctx.addDrop(spec.type, 100, 200);
  else ctx.dropLoot(100, 200, spec.slime || null);
  for (const [, fn] of timers) fn();
  return JSON.parse(JSON.stringify({
    drops: ctx.drops.map(d => [d.type, d.x, d.y, Math.round(d.vz), Math.round(d.vx)]),
    inv: ctx.inv,
    STORY: ctx.STORY,
    log,
  }));
}

const dropScenarios = [
  ['addDrop normal gel', { call: 'addDrop', type: 'gel' }],
  ['addDrop rune grade 1 -> 1 rshard', { call: 'addDrop', type: 'r_fire1' }],
  ['addDrop rune grade 2 -> 3 rshard', { call: 'addDrop', type: 'r_ice2' }],
  ['addDrop NOMOB31 ore blocked during MK31>0', { call: 'addDrop', type: 'iron', mk31: 1 }],
  ['addDrop NOMOB31 ore allowed outside MK31', { call: 'addDrop', type: 'iron', mk31: 0 }],
  ['addDrop dungeon NOORE40 diamond blocked during MK31', { call: 'addDrop', type: 'diamond', mk31: 1, D: { dg: 5 } }],
  ['addDrop dungeon non-ore halved during MK31', { call: 'addDrop', type: 'gel', mk31: 1, D: { dg: 5 } }],
  ['addDrop dungeon dgkey direct-to-bag on fresh floor', { call: 'addDrop', type: 'dgkey', D: { dg: 5, rep64: false } }],
  ['addDrop dungeon dgkey blocked on repeat floor (rep64)', { call: 'addDrop', type: 'dgkey', D: { dg: 5, rep64: true } }],
  ['addDrop RARE64 estone filtered', { call: 'addDrop', type: 'estone' }],
  ['addDrop rage quota blocks over-quota drop', { call: 'addDrop', type: 'coin', kill153: { f: 0.1 } }],
  ['addDrop rage quota never blocks dgkey', { call: 'addDrop', type: 'dgkey', D: { dg: 5 }, kill153: { f: 0 } }],
  ['dropLoot slime lv 4 with all hooks', { call: 'dropLoot', slime: { lv: 4 } }],
  ['dropLoot without slime object', { call: 'dropLoot', slime: null }],
];

let total = 0;
for (const [name, spec] of dropScenarios) {
  for (const seed of [1, 7, 42, 99, 12345]) {
    const oldOut = runDropCase(spec, true, seed);
    const curOut = runDropCase(spec, false, seed);
    assert.deepEqual(curOut, oldOut, `Mismatch in "${name}" (seed=${seed})`);
    total++;
  }
}

/* 2) bagWeight NaN safety + ground pickup undefined/weight/slot/DROPMAP checks */
const curCore15 = readCur('js/015-core.js');
const bagCode = sliceBetween(curCore15, 'const bagSlotsMax=', 'let CARRY_SPD=');
const bagCtx = {
  P: { bagLv: 0, stats: { str: 5, end: 5 }, armor: { sword: 'sword0', helm: 'unknown_gear_id' } },
  BAGSLOT: [4],
  BAGCAP: [10],
  INVORDER: ['ore', 'wood', 'opt111'],
  WT: { ore: 2, wood: 1, opt111: 0.5 },
  ITEMS: { sword0: { kind: 'sword', tier: 0 } },
  GEAR: { sword0: 1, bad_id: 2 },
  inv: { coin: 50, ore: 0, wood: 0 },
  gearW: id => (id === 'sword0' ? 2 : NaN),
  performance: { now: () => 5000 },
  say() {}, sfx() {},
};
bagCtx.window = bagCtx;
vm.createContext(bagCtx);
vm.runInContext(bagCode, bagCtx);
/* sword0 equipped (2) + unknown helm (fallback 1) + GEAR sword0 (2) + GEAR bad_id*2 (fallback 2) = 7 */
assert.equal(bagCtx.bagWeight(), 7, 'bagWeight must never return NaN on unknown gear IDs');
assert.equal(bagCtx.canTake('coin'), true, 'coins always pass canTake');
assert.equal(bagCtx.canTake('opt111'), 'slot', '4/4 occupied slots blocks new material stack');
bagCtx.BAGSLOT[0] = 5;
assert.equal(bagCtx.canTake('opt111'), true, 'new uninitialized material passes canTake when slot & weight allow');
bagCtx.BAGCAP[0] = 0;
bagCtx.P.stats.str = 0;
bagCtx.P.stats.end = 0;
assert.equal(bagCtx.canTake('opt111'), 'weight', 'overweight blocks pickup');

/* Verify ground pickup loop handles undefined inv[ik] without NaN and preserves DROPMAP */
const pickupSnippet = curCore16.slice(curCore16.indexOf('for(let i=drops.length-1;'), curCore16.indexOf('function drawOres('));
const pickCtx = {
  P: { x: 100, y: 108 },
  DROPMAP: { gem: 'ore' },
  drops: [
    { type: 'gem', x: 100, y: 100, z: 0, vz: 0, vx: 0, vy: 0, t: 1 },
    { type: 'opt111', x: 100, y: 100, z: 0, vz: 0, vx: 0, vy: 0, t: 1 },
  ],
  inv: { coin: 0, ore: 2 },
  canTake: k => (k === 'blocked' ? 'weight' : true),
  noRoom() {}, sfx() {}, refreshInv() {}, logPick() {},
  dt: 0.016,
};
pickCtx.window = pickCtx;
vm.createContext(pickCtx);
vm.runInContext(pickupSnippet.trim().slice(0, -1), pickCtx);
assert.equal(pickCtx.inv.ore, 3, 'gem drop maps via DROPMAP to ore');
assert.equal(pickCtx.inv.opt111, 1, 'uninitialized material increments to 1 instead of NaN');
assert.equal(pickCtx.drops.length, 0, 'picked drops are removed cleanly without duplication');

console.log(`ADDDROP/BAG EQUIVALENCE PASS: ${total} cases + bagWeight/pickup safety checks, 0 wrappers remaining`);
