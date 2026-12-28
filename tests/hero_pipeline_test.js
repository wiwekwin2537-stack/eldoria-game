const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const jsDir = path.join(root, 'js');
const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js')).sort();

/* 1. Zero hero = function monkey-patch reassignments across all js/*.js */
const re = /(?:^|[;{}\s])hero\s*=\s*function\b/gm;
const hits = [];
for (const f of jsFiles) {
  const text = fs.readFileSync(path.join(jsDir, f), 'utf8');
  if (re.test(text)) hits.push(f);
}
assert.deepEqual(hits, [], `unexpected hero=function reassignments: ${hits.join(', ')}`);

/* 2. Extract and verify HERO_PIPE execution ordering, short-circuiting, and when() gating */
const src018 = fs.readFileSync(path.join(jsDir, '018-core.js'), 'utf8');
const s = src018.indexOf('const HERO_PIPE={');
const e = src018.indexOf('function drawGhosts()', s);
assert.ok(s >= 0 && e > s, 'missing HERO_PIPE in js/018-core.js');

const box = { window: {} };
box.window = box;
vm.createContext(box);
vm.runInContext(src018.slice(s, e), box);

const log = [];
box.HERO_PIPE.setBase(() => { log.push('base'); return 'ok'; });
box.HERO_PIPE.add('L1_inner', { before: () => log.push('b1'), after: () => log.push('a1') });
box.HERO_PIPE.add('L2_skip', { when: () => false, wrap: next => { log.push('skip'); return next(); } });
box.HERO_PIPE.add('L3_wrap', { when: () => true, wrap: next => { log.push('w3_in'); const r = next(); log.push('w3_out'); return r; } });
box.HERO_PIPE.add('L4_outer', { before: () => log.push('b4'), after: () => log.push('a4') });

const r = box.hero();
assert.equal(r, 'ok');
assert.deepEqual(log, ['b4', 'w3_in', 'b1', 'base', 'a1', 'w3_out', 'a4']);

/* 3. Verify short-circuit wrap (like core_dead) skips base + inner layers but still runs outer afters */
log.length = 0;
let isDead = true;
box.HERO_PIPE.layers.length = 0;
box.HERO_PIPE.add('dead', { when: () => isDead, wrap: () => { log.push('dead_body'); } });
box.HERO_PIPE.add('outer', { before: () => log.push('ob'), after: () => log.push('oa') });
box.hero();
assert.deepEqual(log, ['ob', 'dead_body', 'oa']);

/* 4. Verify remove() removes superseded layer cleanly (fix64_wbg -> fix72_portal) */
log.length = 0;
isDead = false;
box.HERO_PIPE.remove('outer');
box.hero();
assert.deepEqual(log, ['base']);

console.log('hero_pipeline_test: PASS');
