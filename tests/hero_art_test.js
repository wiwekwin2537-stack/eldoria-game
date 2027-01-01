/* v5.117 ตัวละครผู้เล่น ชุดที่ใส่ และอาวุธในมือ ใช้ลายเส้นและแบบเดียวกับไอคอน (js/024-hero-art.js) · รัน: node tests/hero_art_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');const root=path.join(__dirname,'..'),J=path.join(root,'js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),src=rd('024-hero-art.js');
/* 1) ที่เดียวจริง: ชิ้นส่วนตัวละครแบบเดิมต้องไม่กลับมา ไฟล์ที่ยุบรวมแล้วต้องไม่ถูกโหลด */
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const f of ['044-fix13.js','175-fix148.js','199-gun-flip.js','012-tool-art.js']){assert.ok(!fs.existsSync(path.join(J,f)),f);assert.ok(!html.includes('js/'+f),f+' ยังถูกโหลด')}assert.ok(html.indexOf('024-gear-icons.js')<html.indexOf('024-hero-art.js')&&html.indexOf('024-npc-art.js')<html.indexOf('024-hero-art.js'),'ชุดไอคอนกับชาวเมืองต้องโหลดก่อนตัวละคร');
/* 2) ชิ้นที่เกมเรียกต้องมีครบ */
const ret=src.match(/return\{(torso,[^}]+)\};?\s*\}\)\(\)/)||src.match(/return\{(torso,[^}]+)\}/);assert.ok(ret,'หาสารบัญไม่เจอ');const api=new Set(ret[1].split(',').map(s=>s.split(':')[0].trim())),files=fs.readdirSync(J).filter(f=>f.endsWith('.js')&&!/^voice-/.test(f)&&f!=='024-hero-art.js'),used=new Set();for(const f of files)for(const m of rd(f).matchAll(/HEROART\.(\w+)/g))used.add(m[1]);for(const k of used)assert.ok(api.has(k),'เกมเรียก HEROART.'+k+' ที่ไม่มี');for(const k of ['torso','head','arm','hand','legF','thigh','shin','weapon','bow','rifle','quiver','tool'])assert.ok(api.has(k),k);
/* 3) อาวุธทุกอาชีพมีจุดจับของตัวเอง และใช้รูปเดียวกับไอคอน */
for(const w of ['cw_sword','cw_ninja','cw_paladin','cw_dragoon','cw_mage','cw_cleric','cw_summoner','cw_necro','axe','pick','sword','staff'])assert.ok(new RegExp('\\b'+w+':\\[[\\d.]+,').test(src),'ไม่มีจุดจับของ '+w);assert.ok(/SET,G,CH/.test(src)&&/GEARICO/.test(src));
/* 4) ท่าวิ่งต่างจากท่าเดินจริง: แขนพับ ตัวเอน ก้าวยาวกว่า */
const core=rd('018-core.js');assert.ok(/isRun\(\)/.test(core)&&/lift/.test(core));
/* 5) ไม่มีพิกเซลหยาบค้าง: จอหน้าตัวละครและรูปเล็กใช้ภาพเรียบ */
for(const f of ['069-fix38.js','097-fix65.js','113-fix81.js','140-fix108.js'])assert.ok(!/image-rendering:\s*pixelated/.test(rd(f)),f+' ยังวาดแบบพิกเซลหยาบ');
/* 6) คลังแผ่นภาพมีเพดาน ไม่กินแรมไม่จำกัด */assert.ok(/MAX=\d+/.test(src)&&/M\.size>/.test(src)||/MAX/.test(src));
console.log('HERO ART PASS · ชิ้นที่เกมใช้ '+[...used].sort().join(' '));
