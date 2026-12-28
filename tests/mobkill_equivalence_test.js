'use strict';
/* Differential equivalence test for LEGACY-02 (mobKill consolidation):
 * Compares the exact 41-layer mobKill chain from git commit `main` against
 * the single-owner consolidated mobKill in the working tree across all game modes. */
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
let ownerCount = 0;
for (const f of jsFiles) {
  const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
  assert(!/\bmobKill\s*=\s*function\b/.test(txt), `Found legacy mobKill wrapper in js/${f}`);
  const decls = txt.match(/\bfunction\s+mobKill\s*\(/g) || [];
  ownerCount += decls.length;
  if (decls.length) assert.equal(f, '031-core.js', `Unexpected mobKill declaration in js/${f}`);
}
assert.equal(ownerCount, 1, 'Expected exactly one mobKill owner function');

/* Helper to read file from git main vs working tree */
const readGit = rel => execFileSync('git', ['show', `${baseRef}:${rel}`], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const readCur = rel => fs.readFileSync(path.join(root, rel), 'utf8');

function sliceBetween(src, startMarker, endMarker, includeEnd = false) {
  const s = src.indexOf(startMarker);
  assert(s >= 0, `Missing start marker: ${startMarker}`);
  const e = endMarker ? src.indexOf(endMarker, s) : src.length;
  assert(e > s, `Missing end marker: ${endMarker} after ${startMarker}`);
  return src.slice(s, includeEnd ? e + endMarker.length : e);
}

/* Extract the 41 original mobKill blocks from main */
const oldCore = readGit('js/031-core.js');
const oldBlocks = [
  sliceBetween(oldCore, 'function mobKill(m){', 'function bossSkill('),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);if(Math.random()<(m.boss?.35", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);if(m.boss){chatAnn(", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);const j=JFAM[m.f];", "{const _dl=dropLoot;"),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);if(D&&D.dg&&m.boss){D.bossT=0;", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);const dg=D&&D.dg?D.dg:0,p=m.boss?.45", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);if(m.boss&&D&&D.zone){if(D.dg){if(D.dg>=100)", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);const dg=D&&D.dg?D.dg:0,p=m.boss?.3", '\n'),
  sliceBetween(oldCore, "{const _mk=mobKill;mobKill=function(m){_mk(m);ultGain(", '\n'),
  sliceBetween(oldCore, "{const _k=mobKill;mobKill=function(m){const c0=inv.coin,wasDead=m&&m.dead;", "{const _dl=dropLoot;"),
  sliceBetween(readGit('js/032-fix1.js'), "{const _mk=mobKill;mobKill=function(m){const isB=", "// ---------- 5)"),
  sliceBetween(readGit('js/039-fix8.js'), "{const _mk=mobKill;mobKill=function(m){if(!(D&&D.tower10&&m.tower10))", "// บอสหอคอย:"),
  sliceBetween(readGit('js/039-fix8.js'), "{const _mk=mobKill;mobKill=function(m){const c0=inv.coin;const r=_mk(m);try{if(!(D&&(D.tower10||D.wb10))", '\n'),
  sliceBetween(readGit('js/040-fix9.js'), "{const _mk=mobKill;mobKill=function(m){if(m&&m.wb10&&!WB10.killed)", '\n'),
  sliceBetween(readGit('js/041-fix10.js'), "{const _mk=mobKill;mobKill=function(m){const c0=inv.coin;const r=_mk(m);try{const e=EV11.cur;", "// ☄️ ดาวตก:"),
  sliceBetween(readGit('js/042-fix11.js'), "{const _mk=mobKill;mobKill=function(m){const dg=D&&D.dg,mx=DG.max,sl=DG.sel;", "function dgUseKey11("),
  sliceBetween(readGit('js/043-fix12.js'), "{const _mk=mobKill;mobKill=function(m){const r=_mk(m);try{if(m.wb10)return r;const n=m.boss?4+", '\n'),
  sliceBetween(readGit('js/046-fix15.js'), "{const _mk=mobKill;mobKill=function(m){const r=_mk(m);try{const Zd=D&&D.zone&&D.zone.Zd,nz=Zd&&NZ15", "\n\n// ==="),
  sliceBetween(readGit('js/051-fix20.js'), "{const _mk=mobKill;mobKill=function(m){const was=m&&m.dead;", '\n'),
  sliceBetween(readGit('js/062-fix31.js'), "const NOMOB31=", "// ---------- 2)"),
  sliceBetween(readGit('js/064-fix33.js'), "{const _mk=mobKill;mobKill=function(m){if(!m||!m.uid||W33.mode==='solo')", "// รางวัล XP"),
  sliceBetween(readGit('js/091-fix59.js'), "{const _mk=mobKill;mobKill=function(m){const was=m&&!m.dead,boss=m&&m.boss;", "\n}catch(e)"),
  sliceBetween(readGit('js/094-fix62.js'), "{const _mk=mobKill;mobKill=function(m){if(!(m&&m.lb62&&in62()))", "// ---------- แท่นผนึกอสูร"),
  sliceBetween(readGit('js/096-fix64.js'), "{const _mk=mobKill;mobKill=function(m){if(m&&m.boss&&D&&D.dg&&!m.lb62)", "{const _dr=dgReward;"),
  sliceBetween(readGit('js/096-fix64.js'), "{const _mk=mobKill;mobKill=function(m){const w=m&&m.lb62&&D&&D.lb62!=null", "{const _oa=openAltar62;"),
  sliceBetween(readGit('js/101-fix69.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(typeof D!=='undefined'&&D&&D.won);", "{const _w=wbReward10;"),
  sliceBetween(readGit('js/104-fix72.js'), "{const _mk=mobKill;mobKill=function(m){const r=_mk.apply(this,arguments);try{if(m&&m.pb72", "\n}catch(e)"),
  sliceBetween(readGit('js/110-fix78.js'), "{const _mk=mobKill;mobKill=function(m){let lb=null,pb=false;", "{const _ww=wbWin10;"),
  sliceBetween(readGit('js/114-fix82.js'), "{const _mk=mobKill;mobKill=function(m){\n  if(m&&m.wb10", "\n}catch(e)"),
  sliceBetween(readGit('js/115-fix83.js'), "{const _mk=mobKill;mobKill=function(m){\r\n  try{if(m&&m.uid&&M83.cur===m", "\r\n\r\n// ---------- B)"),
  sliceBetween(readGit('js/124-fix92.js'), "{const _mk=mobKill;mobKill=function(m){const r=_mk.apply(this,arguments);\n  try{if(m&&m.end92", "// อันดับทั้งเซิร์ฟ:"),
  sliceBetween(readGit('js/125-fix93.js'), "const comboMul93=", "/* ตัวคูณฉากทุ่งสังหาร"),
  sliceBetween(readGit('js/128-fix96.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{const d=dgOf96();if(d&&m&&!was&&m.dead&&m.boss&&!m.k96", "// ---------- วัตถุดิบ:"),
  sliceBetween(readGit('js/133-fix101.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{const d=window.dgOf96&&dgOf96();if(d&&m&&!was&&m.dead&&!m.d101", "// ที่มาของไอเท็ม"),
  sliceBetween(readGit('js/135-fix103.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{const d=window.dgOf96&&dgOf96();if(d&&m&&m.boss&&!was&&m.dead&&!m.s103", "// ฉายาเมื่อจบบท"),
  sliceBetween(readGit('js/143-fix111.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{if(m&&!was&&m.dead&&!m.o111", "// ---------- 📊"),
  sliceBetween(readGit('js/144-fix112.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{if(m&&!was&&m.dead&&!m.s112", "// ---------- ค่าพลังสัตว์ขี่"),
  sliceBetween(readGit('js/147-fix115.js'), "const grOf=m=>", "// รายการสัตว์ทั้งหมด"),
  sliceBetween(readGit('js/149-fix117.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{if(m&&!was&&m.dead&&!m.g117", "// ---------- ค่าพลังเข้า PTX"),
  sliceBetween(readGit('js/158-fix131.js'), "{const _mk=mobKill;mobKill=function(m){const was=!!(m&&m.dead);const r=_mk.apply(this,arguments);try{if(m&&!was&&m.dead&&!m.l131", "const LK="),
  sliceBetween(readGit('js/180-fix153.js'), "const T153=60", "/* ป้ายบอกโควตา"),
];

/* Extract current single-owner mobKill and helper definitions from working tree */
const curCore = readCur('js/031-core.js');
const curBlocks = [
  sliceBetween(curCore, 'function mobKill(m){', 'function bossSkill('),
  sliceBetween(readCur('js/039-fix8.js'), 'function towerBossWin10(m){', '// บอสหอคอย:'),
  sliceBetween(readCur('js/062-fix31.js'), 'const NOMOB31=', '// ---------- 2)'),
  sliceBetween(readCur('js/091-fix59.js'), 'window.mobKill59=', '\n}catch(e)'),
  sliceBetween(readCur('js/094-fix62.js'), 'window.mobKill62=', '// ---------- แท่นผนึกอสูร'),
  "/* LEGACY-03 consolidated addDrop filters (NOMOB31/rep64/RN153) */\n{const _ad=addDrop;addDrop=function(type,x,y){const k=window.RN153&&RN153.kill;if(k&&type!=='dgkey'&&Math.random()>=k.f)return;if(type==='dgkey'&&D&&D.dg&&D.rep64)return;if(typeof MK31!=='undefined'&&MK31>0&&typeof NOMOB31!=='undefined'&&NOMOB31.has(type))return;return _ad.apply(this,arguments)}}",
  sliceBetween(readCur('js/096-fix64.js'), 'window.mobKill64=', '{const _oa=openAltar62;'),
  sliceBetween(readCur('js/104-fix72.js'), 'window.mobKill72=', '\n}catch(e)'),
  sliceBetween(readCur('js/124-fix92.js'), 'window.mobKill92=', '// อันดับทั้งเซิร์ฟ:'),
  sliceBetween(readCur('js/125-fix93.js'), 'const comboMul93=', '/* ตัวคูณฉากทุ่งสังหาร'),
  sliceBetween(readCur('js/128-fix96.js'), 'window.mobKill96=', '// ---------- วัตถุดิบ:'),
  sliceBetween(readCur('js/133-fix101.js'), 'window.mobKill101=', '// ที่มาของไอเท็ม'),
  sliceBetween(readCur('js/135-fix103.js'), 'window.mobKill103=', '// ฉายาเมื่อจบบท'),
  sliceBetween(readCur('js/143-fix111.js'), 'window.mobKill111=', '// ---------- 📊'),
  sliceBetween(readCur('js/147-fix115.js'), 'const grOf=m=>', '// รายการสัตว์ทั้งหมด'),
  sliceBetween(readCur('js/149-fix117.js'), 'window.mobKill117=', '// ---------- ค่าพลังเข้า PTX'),
  sliceBetween(readCur('js/158-fix131.js'), 'window.mobKill131=', 'const LK='),
  sliceBetween(readCur('js/180-fix153.js'), 'const T153=60', '/* ป้ายบอกโควตา'),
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

function runScenario(spec, useOld, seed) {
  const rng = makeRng(seed);
  const randMath = Object.create(Math);
  randMath.random = rng;
  const log = [];
  const timers = [];
  const drops = [];
  const inv = Object.assign({ coin: 1000, star92: 5, egg92: 1 }, spec.inv || {});
  const GEAR = Object.assign({}, spec.gear || {});
  const DG = Object.assign({ max: 10, sel: 10 }, spec.DG || {});
  const STORY = Object.assign({ boss: {}, k: {} }, spec.STORY || {});
  const bcdStore = Object.assign({}, spec.bcd || {});
  const lbcdStore = Object.assign({}, spec.lbcd || {});
  const pbStore = JSON.parse(JSON.stringify(spec.pbStore || { k: {}, c: {} }));
  const c2b = {};
  const ctx = {
    Math: randMath,
    performance: { now: () => spec.now ?? 50000 },
    console: { warn: (...a) => log.push(['warn', ...a.map(String)]) },
    T: 32,
    P: Object.assign({ x: 100, y: 100, lv: 80, name: 'ผู้กล้า' }, spec.P || {}),
    D: JSON.parse(JSON.stringify(spec.D || {
      zone: { zi: 1, arena: { x: 10, y: 10 }, Zd: { id: 'iron', raw: 'ore', ing: 'ingot', lv: [10, 20] } },
      mobs: [],
      boss: { nm: 'boss' },
      bossT: 0,
    })),
    DG, inv, GEAR, STORY, fx: [],
    SD: {}, HARD10: { on: true },
    EV11: { cur: spec.ev11 || null },
    WB10: Object.assign({ killed: false }, spec.WB10 || {}),
    W33: Object.assign({ mode: 'solo' }, spec.W33 || {}),
    NET: { on: !!spec.netOn, others: new Map(spec.others || []) },
    M83: Object.assign({ cur: null, l0: 0, h0: 0 }, spec.M83 || {}),
    atkId: spec.atkId ?? 5,
    GUILD: { mem: [['Alice', '#fff'], ['Bob', '#ccc']] },
    JFAM: { slime: 'gel', wolf: 'pelt', golem: 'core' },
    ZBN: { iron: 1, diamond: 1, forest: 1 },
    RUNE_EL: { fire: {}, ice: {}, venom: {}, blood: {}, bolt: {} },
    PAK: { collar: {}, bell: {}, ring: {} },
    SMQ: { 1: { lv: 5 }, 2: { lv: 20 }, 3: { lv: 40 }, 4: { lv: 60 }, 5: { lv: 80 } },
    NZ15: [{ id: 'forest', raw: 'woodE', ing: 'ingCu', lv: [25, 35] }],
    ITEMS: Object.fromEntries(['axe1','axe2','axe3','axe4','axe5','pick1','pick2','pick3','pick4','pick5','sword10','staff10','bow10','helm10','chest10','pants10','arm10','neck10','ring10'].map(k => [k, { name: k }])),
    BCD8: { get: () => Object.assign({}, bcdStore), set: o => Object.assign(bcdStore, o), ms: { z: 600000 } },
    TW10: { MAXF: 12, data: { clr: Object.assign({}, spec.twClr || {}), max: spec.twMax || 0 }, save: d => log.push(['twSave', d.max, Object.keys(d.clr).length]), reward: (f, first) => { log.push(['twReward', f, first]); return ['r1']; } },
    LB62: [{ n: 'มังกรเงา', cost: 5000, lv: 60 }],
    B59: [{ t: 10 }],
    AOE62: [{ x: 1 }],
    LBCD64: { get: () => Object.assign({}, lbcdStore), set: o => Object.assign(lbcdStore, o) },
    PBT72: [{ n: 'อสูรปาร์ตี้', rw: { coin: 1000, est: 3, gem: 2, bl: 0.5, xp: 0.2, set: 0.3 } }],
    PB72: { ms: 1200000, get: () => JSON.parse(JSON.stringify(pbStore)), set: o => { pbStore.k = o.k; pbStore.c = o.c; } },
    EF0: 12,
    E92: { e: { cur: 0, best: 0 }, f: { kills: 0, best: 0 } },
    RG93: Object.assign({ meter: 0, need: 5, wave: 0, combo: 0, comboT: 0, best: 0, partyN: 1, mk: [] }, spec.RG93 || {}),
    B101: [{ dg: 'c2_1' }],
    PK: ['p0', 'p1', 'p2', 'p3'],
    MK: ['m0', 'm1', 'm2', 'm3'],
    CK: ['r', 'b', 'g', 'y', 'p'],
    GK: (c, g) => `gem_${c}_${g}`,
    EV: { MONSTER_DIED: 'MONSTER_DIED', BOSS_DIED: 'BOSS_DIED' },
    Hooks: { apply: (k, v) => (k === 'coin' && spec.coinHookMul ? v * spec.coinHookMul : v) },
    EventBus: { emit: (ev, d) => log.push(['ev', ev, d.id, d.boss, d.elite, d.floor, d.zone]) },
    BOOK65: { onKill: m => log.push(['book', m.nm || m.f]) },
    BYE: { t: 'bye' },
    srvNow: () => spec.srvNow ?? 2000000,
    DGMAX7: () => 100,
    need: lv => 100 + lv * 50,
    mobXp: lv => 20 + lv * 10,
    rndi: (a, b) => a + Math.floor(randMath.random() * (b - a + 1)),
    pick: arr => arr[Math.floor(randMath.random() * arr.length)],
    sfx: k => log.push(['sfx', k]),
    say: s => log.push(['say', s]),
    sysSay: s => log.push(['sysSay', s]),
    chatAnn: s => log.push(['chatAnn', s]),
    chatSay: (ch, u, t) => log.push(['chatSay', ch, u, t]),
    dmgTxt: (x, y, t, c, big) => log.push(['dmgTxt', t, !!big]),
    flash: (c, a) => log.push(['flash', c, a]),
    banner: (a, b) => log.push(['banner', a, b]),
    talk: (who, txt) => log.push(['talk', who.name, txt]),
    addDrop: (type, x, y) => drops.push([type, Math.round(x), Math.round(y)]),
    refreshInv: () => log.push(['refreshInv']),
    saveGame: m => log.push(['saveGame', !!m]),
    saveX: () => log.push(['saveX', DG.max, DG.sel]),
    saveStory: () => log.push(['saveStory']),
    save92: () => log.push(['save92']),
    wkFix92: () => log.push(['wkFix92']),
    endReward92: n => { log.push(['endReward92', n]); return ['er1']; },
    enterEnd92: () => {},
    enterTower10: () => {},
    leaveTower10: () => {},
    openAltar62: () => {},
    leave62: () => {},
    questEv: (k, a) => log.push(['questEv', k, a || null]),
    ultGain: v => log.push(['ultGain', v]),
    netSend: o => log.push(['netSend', o.t, o.k || o.ch || '', o.uid || '']),
    partyXp33: m => log.push(['partyXp33', m.L]),
    dgUseKey11: () => true,
    recipe12: () => ({}),
    st20Add: k => log.push(['st20Add', k]),
    inWb10: () => !!spec.inWb10,
    in62: () => !!spec.in62,
    inRage93: () => !!spec.inRage93,
    dgOf96: () => spec.dg96 || null,
    C2B: () => c2b,
    drop59: m => log.push(['drop59', m.L]),
    drop101: (si, m) => log.push(['drop101', si, m.L]),
    toolDrop152: (m, id) => log.push(['toolDrop152', id]),
    gemEarn69: src => log.push(['gemEarn69', src]),
    deathFx82: m => log.push(['deathFx82', m.L]),
    waveStart93: () => log.push(['waveStart93']),
    send93: v => log.push(['send93', v]),
    setPiece72: () => 'boss_helm',
    setIdx72: () => 0,
    gainXp: xp => log.push(['gainXp', xp]),
    setTimeout: (fn, ms) => timers.push([ms, fn]),
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const code of (useOld ? oldBlocks : curBlocks)) {
    vm.runInContext(code, ctx);
  }
  if (spec.rageTok !== undefined) ctx.RN153.tok = spec.rageTok;
  const mob = Object.assign({ f: 'wolf', nm: 'หมาป่า', L: 40, lv: 40, x: 120, y: 120, sc: 1, hp: 0, dead: false }, spec.mob || {});
  if (spec.m83Match) ctx.M83 = { cur: mob, l0: 4, h0: 55 };
  if (spec.m83Match) mob.last = ctx.atkId;
  ctx.D.mobs.push(mob);
  ctx.mobKill(mob);
  for (const [, fn] of timers) fn();
  /* Normalize saveX count: in consolidated mobKill, when dgUseKey11 is present,
   * L05 no longer redundantly bumps DG.max+saveX just for L16 to undo it. Compare final DG state and presence of saveX. */
  const normLog = log.filter(x => x[0] !== 'saveX');
  const hadSaveX = log.some(x => x[0] === 'saveX');
  return JSON.parse(JSON.stringify({
    inv, GEAR, DG, STORY, bcdStore, lbcdStore, pbStore, c2b, drops,
    mob: { dead: mob.dead, hp: mob.hp, my33: mob.my33 || 0, ok33: mob.ok33 || 0, pend33: !!mob.pend33, pbRew72: !!mob.pbRew72, s112: !!mob.s112, s115: !!mob.s115, g117: !!mob.g117, o111: !!mob.o111, l131: !!mob.l131, k96: !!mob.k96, d101: !!mob.d101, s103: !!mob.s103, d59: !!mob.d59 },
    D: { boss: ctx.D.boss, bossT: ctx.D.bossT, won: ctx.D.won || 0, chest: ctx.D.chest || null, rep64: !!ctx.D.rep64 },
    RN153: { tok: ctx.RN153.tok, ema: ctx.RN153.ema, n: ctx.RN153.n, over: ctx.RN153.over, kill: ctx.RN153.kill },
    RG93: { meter: ctx.RG93.meter, combo: ctx.RG93.combo, best: ctx.RG93.best },
    E92: ctx.E92,
    hadSaveX,
    log: normLog,
  }));
}

const scenarios = [
  ['solo normal mob', {}],
  ['solo elite mob + coin hook + gold event', { mob: { elite: true, L: 55 }, coinHookMul: 1.25, ev11: { k: 'gold' } }],
  ['solo zone boss + drop event', { mob: { boss: true, nm: 'บอสเหมือง', L: 60 }, ev11: { k: 'drop' } }],
  ['diamond zone boss', { mob: { boss: true, nm: 'บอสเพชร', L: 90 }, D: { zone: { zi: 4, arena: { x: 8, y: 8 }, Zd: { id: 'diamond', raw: 'ore', ing: 'ingDm', lv: [80, 90] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['NZ15 new map boss', { mob: { boss: true, nm: 'บอสป่า', L: 35 }, D: { zone: { zi: 9, arena: { x: 8, y: 8 }, Zd: { id: 'forest', raw: 'woodE', ing: 'ingCu', lv: [25, 35] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['already dead mob guard', { mob: { dead: true, L: 40 } }],
  ['mirror unconfirmed', { W33: { mode: 'mirror' }, mob: { uid: 7, ok33: 0, hp: 0 } }],
  ['mirror confirmed', { W33: { mode: 'mirror' }, mob: { uid: 7, ok33: 1, my33: 10 } }],
  ['host with others and hit', { W33: { mode: 'host' }, others: [['p2', { id: 'p2' }]], mob: { uid: 8, my33: 25 } }],
  ['host with others NO hit (deathFx82 + partyXp33)', { W33: { mode: 'host' }, others: [['p2', { id: 'p2' }]], mob: { uid: 9, my33: 0, boss: true } }],
  ['host one-shot M83 attribution', { W33: { mode: 'host' }, others: [['p2', { id: 'p2' }]], mob: { uid: 10, my33: 0 }, m83Match: true }],
  ['dungeon first clear boss (dgkey drops, DG.max kept)', { mob: { boss: true, L: 50 }, DG: { max: 10, sel: 10 }, D: { dg: 10, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'dg', raw: 'ore', ing: 'ingot', lv: [50, 55] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['dungeon repeat clear boss (rep64 blocks dgkey)', { mob: { boss: true, L: 50 }, DG: { max: 15, sel: 15 }, D: { dg: 10, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'dg', raw: 'ore', ing: 'ingot', lv: [50, 55] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['dungeon floor 100 boss (STORY.f100)', { mob: { boss: true, L: 120 }, DG: { max: 100, sel: 100 }, D: { dg: 100, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'dg', raw: 'ore', ing: 'ingot', lv: [120, 125] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['dungeon normal mob (estone)', { mob: { L: 45 }, D: { dg: 25, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'dg', raw: 'ore', ing: 'ingot', lv: [45, 50] } }, mobs: [], boss: null, bossT: 0 } }],
  ['tower10 boss first clear', { netOn: true, mob: { boss: true, tower10: 1, L: 70 }, D: { tower10: 3, el: 42.4, won: 0, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'tw', raw: 'ore', ing: 'ingot', lv: [70, 75] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['world boss inside inWb10 NOT killed (hp stays >= 0)', { inWb10: true, WB10: { killed: false }, mob: { boss: true, wb10: 1, hp: 0 } }],
  ['world boss inside inWb10 KILLED', { inWb10: true, WB10: { killed: true }, W33: { mode: 'mirror' }, mob: { boss: true, wb10: 1, uid: 99, L: 100 } }],
  ['world boss outside inWb10 NOT killed (fallback hp >= 1)', { inWb10: false, WB10: { killed: false }, mob: { boss: true, wb10: 1, hp: 0 } }],
  ['legendary boss lb62 + LBCD64 + gemEarn69 + STORY.lbn77', { in62: true, mob: { boss: true, lb62: 1, L: 65 }, D: { lb62: 0, won: 0, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'lb', raw: 'ore', ing: 'ingot', lv: [60, 65] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['party boss pb72 fresh reward', { mob: { boss: true, pb72: 1, pbi: 0, pbz: 'iron', L: 60 } }],
  ['party boss pb72 on cooldown', { mob: { boss: true, pb72: 1, pbi: 0, pbz: 'iron', L: 60 }, pbStore: { k: {}, c: { 'iron:0': 1900000 } } }],
  ['endless tower end92 boss', { netOn: true, mob: { boss: true, end92: 1, L: 160 }, D: { end92: 5, el: 33, won: 0, zone: { zi: 0, arena: { x: 5, y: 5 }, Zd: { id: 'end', raw: 'ore', ing: 'ingot', lv: [160, 165] } }, mobs: [], boss: {}, bossT: 0 } }],
  ['rage field within quota (normal mob)', { inRage93: true, rageTok: 10, mob: { L: 155, lv: 155 } }],
  ['rage field over quota (tok=0, coin scaled, star/egg gated)', { inRage93: true, rageTok: 0, mob: { L: 155, lv: 155, gold93: 1 } }],
  ['rage field boss (exempt from quota token)', { inRage93: true, rageTok: 0, mob: { boss: true, L: 165, lv: 165 } }],
  ['rage field combo milestone + wave trigger', { inRage93: true, netOn: true, rageTok: 5, RG93: { meter: 4, need: 5, wave: 0, combo: 199, comboT: 49500, best: 199, partyN: 2, mk: [49800, 49850, 49900, 49950] }, mob: { L: 155, lv: 155 } }],
  ['rage field host NO hit (meter increments, no personal reward)', { inRage93: true, W33: { mode: 'host' }, others: [['p2', { id: 'p2' }]], rageTok: 5, mob: { uid: 77, my33: 0, L: 155, lv: 155 } }],
  ['city-2 dungeon boss (dgOf96 + drop101 + C2B + grade 3 shards + gem 4)', { dg96: { id: 'c2_1', ing: 'c2core', inn: 'แก่นวารี' }, mob: { boss: true, L: 170, lv: 170 } }],
  ['city-2 dungeon normal mob', { dg96: { id: 'c2_1', ing: 'c2core', inn: 'แก่นวารี' }, mob: { L: 160, lv: 160 } }],
];

let total = 0;
for (const [name, spec] of scenarios) {
  for (const seed of [1, 42, 777, 1337, 99999]) {
    const expected = runScenario(spec, true, seed);
    const actual = runScenario(spec, false, seed);
    assert.deepEqual(actual, expected, `Mismatch in "${name}" (seed=${seed})`);
    total++;
  }
}

console.log(`MOBKILL EQUIVALENCE PASS: ${total} cases (${scenarios.length} scenarios x 5 seeds), 0 wrappers remaining`);
