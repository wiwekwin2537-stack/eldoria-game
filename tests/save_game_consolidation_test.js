const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsDir = path.join(root, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();

for (const sym of ['saveGame', 'loadGame']) {
  const re = new RegExp(`(?:^|[;{}\\s])${sym}\\s*=\\s*function\\b`, 'gm');
  const hits = [];
  for (const f of jsFiles) {
    const text = fs.readFileSync(path.join(jsDir, f), 'utf8');
    if (re.test(text)) hits.push(f);
  }
  assert.deepEqual(hits, [], `unexpected wrapper reassignment for ${sym}: ${hits.join(', ')}`);
}

const coreSrc = fs.readFileSync(path.join(root, 'js/031-core.js'), 'utf8');
const s = coreSrc.indexOf("const SAVEK='fm_save_v1';");
const e = coreSrc.indexOf('function loadGame(){', s);
assert.ok(s >= 0 && e > s, 'missing saveGame slice');

const store = new Map();
let saveXCalls = 0;
let cloudCalls = 0;
let throwOnSet = false;
const sysSays = [];

const box = {
  window: {},
  document: { readyState: 'complete' },
  FM_ACCT: 'tester',
  ONL32: { verified: false },
  P: { name: 'Hero', lv: 12, xp: 50, sp: 1, hp: 100, mp: 40, fa: 0, hu: 100, armor: { sword: 'sword1' }, tier: { sword: 1 }, tool: 'sword', draw: false, bagLv: 0, dead: false },
  baseStats: () => ({ str: 5 }),
  inv: { coin: 999 },
  GEAR: { sword1: 1 },
  ENH: { sword1: 3 },
  SK: { own: [1, 0, 0] },
  QS: { slots: [null, null, null, null] },
  DAY: { t: 0.5 },
  BUFFS: [],
  localStorage: {
    setItem: (k, v) => { if (throwOnSet) throw new Error('QuotaExceeded'); store.set(k, v); },
    getItem: k => store.get(k) || null,
  },
  performance: { now: () => 1234 },
  saveX: () => { saveXCalls++; },
  scheduleCloudSave107: () => { cloudCalls++; },
  sysSay: m => sysSays.push(m),
};
box.window = box;
vm.createContext(box);
vm.runInContext(coreSrc.slice(s, e), box);

/* Unverified online session must NOT write save or trigger saveX / cloud */
assert.equal(box.saveGame(true), false);
assert.equal(store.size, 0);
assert.equal(saveXCalls, 0);
assert.equal(cloudCalls, 0);

/* Verified online session saves cleanly and schedules cloud sync */
box.ONL32.verified = true;
assert.equal(box.saveGame(false), true);
assert.equal(store.has('fm_save_v1'), true);
assert.equal(saveXCalls, 1);
assert.equal(cloudCalls, 1);
assert.equal(box.SAVE_STATE.localError, '');

/* Dead player skips autosave, allows manual save */
box.P.dead = true;
assert.equal(box.saveGame(false), false);
assert.equal(cloudCalls, 1);
assert.equal(box.saveGame(true), true);
assert.equal(cloudCalls, 2);
box.P.dead = false;

/* Storage failure records SAVE_STATE.localError and does NOT schedule cloud upload */
throwOnSet = true;
assert.equal(box.saveGame(true), false);
assert.match(box.SAVE_STATE.localError, /QuotaExceeded/);
assert.equal(cloudCalls, 2);
assert.equal(sysSays.length, 1);
throwOnSet = false;

/* Recovery clears localError */
assert.equal(box.saveGame(false), true);
assert.equal(box.SAVE_STATE.localError, '');
assert.equal(cloudCalls, 3);

console.log('save_game_consolidation_test: PASS');
