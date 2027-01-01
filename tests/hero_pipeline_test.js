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

/* v5.117 ตัวคน: ของติดตัวอยู่หลัง-หน้าตัวตามลำดับ ชุดหลักถูกซ่อนตอนใส่คอสตูมแล้วคืนครบ แม้ตัววาดจะพัง */
{
  const log2 = [], P2 = { dead: false, armor: { helm: 'a', chest: 'b', pants: 'c', arm: 'd', sword: 'w' } };
  const b2 = { console, Object, Math, performance, P: P2, DT: .016, FASH: { body: null }, OUTFIT: { x: { wing: 1 } }, heroBody: () => { log2.push('body:' + P2.armor.chest + ':' + (b2._fashOn ? 1 : 0)); if (b2.boom) throw Error('boom'); } };
  b2.window = b2; vm.createContext(b2); vm.runInContext(src018.slice(s, e) + '\nglobalThis.HP=HERO_PIPE;', b2);
  b2.HP.addDeco('a', { back: F => log2.push('back:' + !!F), front: F => log2.push('front:' + !!F) }); b2.HP.addDeco('a', { back: F => log2.push('B:' + !!F), front: F => log2.push('F:' + !!F) });
  b2.HP.body(); assert.deepEqual(log2, ['B:false', 'body:b:0', 'F:false'], 'เพิ่มซ้ำชื่อเดิมต้องแทนที่ ไม่ซ้อน');
  log2.length = 0; b2.FASH.body = 'x'; b2.HP.body(); assert.deepEqual(log2, ['B:true', 'body:null:1', 'F:true']); assert.equal(P2.armor.chest, 'b'); assert.equal(b2._fashOn, 0);
  b2.boom = 1; assert.throws(() => b2.HP.body(), /boom/); assert.equal(P2.armor.helm, 'a'); assert.equal(P2.armor.sword, 'w'); assert.equal(b2._fashOn, 0);
}
console.log('hero_pipeline_test: PASS');
