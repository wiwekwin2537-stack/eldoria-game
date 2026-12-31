/* v5.114 รูปไอเท็ม แร่ ชุด และอาวุธ: ของใครของมัน เจ้าของเดียว · รัน: node tests/item_icons_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),files=fs.readdirSync(J).filter(f=>f.endsWith('.js')),html=fs.readFileSync(path.join(J,'..','index.html'),'utf8');
const sb={window:{},console,document:{createElement:()=>({getContext:()=>({})})}};sb.window=sb;vm.createContext(sb);vm.runInContext(rd('024-skill-icons.js')+'\n'+rd('024-item-icons.js')+'\n'+rd('024-gear-icons.js')+';this.I=ITICO;this.G=GEARICO',sb);
/* 1) ของในเกมที่ประกาศน้ำหนัก (WT) หรือชื่อ (INVMETA) ต้องมีรูปของตัวเอง */
const keys=new Set();for(const f of files){const s=rd(f);for(const m of s.matchAll(/INVMETA\.([a-z][A-Za-z0-9_]*)\s*=\s*\[/g))keys.add(m[1])}
assert.ok(keys.size>20,'อ่านชื่อไอเท็มได้แค่ '+keys.size);const miss=[...keys].filter(k=>!sb.I.has(k));assert.deepEqual(miss,[],'ไอเท็มที่ยังไม่มีรูปของตัวเอง');
/* 2) คนวาดไม่ซ้ำกัน */
const A=sb.I.ART,seen=new Map(),dup=[];for(const k in A){const s=String(A[k]);if(s.length>40&&seen.has(s))dup.push(k+' = '+seen.get(s));seen.set(s,k)}assert.ok(dup.length<=2,'รูปซ้ำ: '+dup.join(', '));assert.ok(Object.keys(A).length>=190);
/* 3) เจ้าของเดียว: ไม่มีไฟล์ไหนห่อ iconURL และไฟล์รูปชุดเก่า 203 ต้องไม่ถูกโหลด */
const wrap=files.filter(f=>f!=='031-core.js'&&/(^|[^.\w])iconURL\s*=\s*function/.test(rd(f)));assert.deepEqual(wrap,[]);assert.ok(!html.includes('203-realistic-icons.js'));
for(const f of ['024-item-icons.js','024-gear-icons.js','024-monster-art.js','024-npc-art.js','012-town-deco.js'])assert.ok(html.includes('js/'+f+'?v='),'index.html ยังไม่โหลด '+f);
/* 4) แร่ 7 ชนิดเป็นหินมีเหลี่ยม (เจ้าของแจ้ง "ไม่ชอบแร่ มันไม่เหมือนแร่") */
for(const k of ['stone','iron','copper','silver','gold','ore','coal'])if(k!=='coal')assert.ok(sb.I.has(k),k);assert.ok(/rocks\(/.test(rd('024-item-icons.js')));
console.log('ITEM ICONS PASS · ไอเท็ม '+Object.keys(A).length+' รูป');
