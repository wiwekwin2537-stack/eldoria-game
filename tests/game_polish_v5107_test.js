const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const html = read('index.html');
const sw = read('sw.js');
const f011 = read('js/011-core.js');
const f070 = read('js/070-core.js');
const f089 = read('js/089-fix57.js');
const f094 = read('js/094-fix62.js');
const f200 = read('js/200-ui-hud-craft.js');
const f201 = read('js/201-combat-feel-vfx.js');
const f202 = read('js/202-monster-boss-craft.js');

let passed = 0;
function check(name, cond) {
  assert.ok(cond, 'FAILED: ' + name);
  passed++;
}

// 1. Version & script registration consistency
check('index.html title is v5.118', html.includes('<title>ตำนานเอลโดเรีย v5.118</title>'));
check('sw.js cache is eldoria-v5118', sw.includes("const C='eldoria-v5118'"));
check('No stale ?v=5109 query strings left in index.html', !html.includes('?v=5109'));
for (const s of ['js/200-ui-hud-craft.js?v=5118', 'js/201-combat-feel-vfx.js?v=5118', 'js/202-monster-boss-craft.js?v=5118']) {
  check('index.html loads ' + s, html.includes(s));
}
check('020-core culls TOWNPROPS using x0/y0/w/h (Tower & house roofs visible)', read('js/020-core.js').includes('s.prop?visible(s.x0,s.y0,s.w,s.h'));
check('014-core uses opaque 2D canvas ({alpha:false})', read('js/014-core.js').includes("getContext('2d',{alpha:false})"));
const f031 = read('js/031-core.js');
check('031-core #cut6 has no fullscreen backdrop-filter', !f031.includes('#cut6{position:absolute;inset:0;z-index:40;pointer-events:none;background:#000;opacity:0;backdrop-filter'));
check('031-core nightLayer caches radial gradient sprites (NLp/NLg)', f031.includes('NLp') && f031.includes('NLg'));

// 2. Pillar 1: HUD, ghost bars, radial cooldowns, 128px medallions + anti-lag guards
check('UI200 defines ghost bars & radial cooldown CSS', f200.includes('hpGhost200') && f200.includes('mpGhost200') && f200.includes('conic-gradient'));
check('SKICO draws 128px skill medallions (024-skill-icons) and UI200 is live', read('js/024-skill-icons.js').includes('c.width=c.height=128') && f200.includes('window.UI200=UI200'));
check('UI200 does not touch #gm117w button height', !f200.replace(/\/\*[\s\S]*?\*\//g, '').includes('gm117w'));
check('UI200 has ZERO backdrop-filter blur (mobile GPU killer)', !f200.replace(/\/\*[\s\S]*?\*\//g, '').includes('backdrop-filter'));
check('UI200 has ZERO forced offsetLeft/offsetWidth layout reflows', !f200.includes('offsetLeft') && !f200.includes('offsetWidth'));

// 3. Pillar 2: WebAudio compressor, MusicDuck, 3-layer SFX keys
check('011-core uses DynamicsCompressorNode + duckMusic', f011.includes('createDynamicsCompressor') && f011.includes('function duckMusic'));
for (const k of ['crit:', 'ult:', 'magic:', 'fire:', 'ice:', 'thunder:', 'slashHeavy:', 'bossWarn:', 'bossSlam:', 'bossPhase:', 'levelup:']) {
  check('011-core defines SFX ' + k, f011.includes(k));
}

// 4. Pillar 3: Hit-Stop, Trauma Shake, Popping Damage Numbers, 3-Layer VFX + v5.110 SLASH201
check('070-core hit-stop slows only the swing, never skips a frame (v5.111)', f070.includes('window.HITSTOP201>0?dt*.3:dt') && !/if\(window\.HITSTOP201>0\)\{[^}]*return\}/.test(f070));
check('089-fix57 preserves ik57 arm segment 9.5', f089.includes('9.5*9.5'));
check('201-combat-feel-vfx exports FEEDBACK, feedback, hitStop', f201.includes('window.FEEDBACK') && f201.includes('window.feedback=feedback') && f201.includes('window.hitStop=hitStop201'));
check('201-combat-feel-vfx exports SLASH201 melee crescent/thrust/punch', f201.includes('window.SLASH201') && f201.includes('drawCrescent201') && f201.includes('drawDragoonThrust201') && f201.includes('drawMonkPunch201'));
check('201-combat-feel-vfx uses zero-alloc Bitmap Digit Atlas (DMG_ATLAS201)', f201.includes('DMG_ATLAS201') && f201.includes('ensureDmgAtlas201'));
check('201-combat-feel-vfx has ZERO ctx.shadowBlur or ctx.filter (60fps mobile)', !f201.replace(/\/\*[\s\S]*?\*\//g, '').includes('shadowBlur') && !f201.replace(/\/\*[\s\S]*?\*\//g, '').includes('ctx.filter'));

// 5. Pillar 4: Monster & Boss Craft, Multi-phase, Punish, Ornate Boss Bar, zero MONSTERART
check('202-monster-boss-craft exports BOSSHUD202 & bossbar202', f202.includes('window.BOSSHUD202') && f202.includes("el.id='bossbar202'"));
check('202-monster-boss-craft never defines MONSTERART', !f202.includes('MONSTERART'));
check('094-fix62 has Phase 2 (ph2_202) & Punish (punish202) & bossSlam', f094.includes('ph2_202') && f094.includes('punish202') && f094.includes("sfx('bossSlam')"));

// 6. v5.110 Pure-Code 100% Art & 60 FPS Mobile Guards
check('index.html has zero assets/ui/loading-v543.webp references', !html.includes('loading-v543.webp'));
check('005-core.js is pure-code procedural art (no base64 data:image)', !read('js/005-core.js').includes('data:image/png;base64'));
check('All art loaders are pureCode 100% stubs', ['js/011-item-art.js', 'js/012-core.js', 'js/012-town-floor.js', 'js/012-world-art.js', 'js/012-scene-art.js', 'js/130-fix98.js'].every(f => read(f).includes('pureCode:true')));
check('058-fix27 & 172-fix145 have ZERO live main-canvas ctx.filter', !read('js/058-fix27.js').includes('ctx.filter=') && !read('js/172-fix145.js').includes('ctx.filter='));
check('031-core caches mob nameplates (MOBLBL_SPR)', f031.includes('MOBLBL_SPR') && f031.includes('getMobLblSpr'));

// 7. v5.118 รูปไอเท็ม/ชุด/มอน/ชาวเมือง/เมือง วาดด้วยโค้ดล้วน และไฟล์รูปชุดเก่า (203) ไม่ถูกโหลดแล้ว
check('203-realistic-icons is retired (not loaded)', !html.includes('203-realistic-icons.js'));
for (const f of ['024-item-icons', '024-gear-icons', '024-monster-art', '024-npc-art', '012-town-deco', '205-combo-chain', '206-voice', '207-quests']) {
  check('index.html loads ' + f, new RegExp('js/' + f + '\\.js\\?v=\\d+').test(html));
  check(f + ' has no bitmap/data:image', !read('js/' + f + '.js').includes('data:image'));
}
check('voice packs are fetched on demand, never at boot', !/js\/voice-/.test(html));

console.log(`ALL ${passed} v5.110 pure-code 100%, 60fps & realistic 128px icon checks PASSED!`);
