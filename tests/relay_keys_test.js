/* ข้อความที่เกมส่งหากันในฉาก (sx) ทุกชนิดต้องอยู่ในรายการที่เซิร์ฟเวอร์ยอมส่งต่อ ไม่งั้นหายเงียบ
   (v5.117 ผีต้นไม้ gsp ไม่อยู่ในรายการ คนที่ไม่ได้คุมมอนตัดไม้เท่าไรก็ไม่เจอผี) */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const root=path.join(__dirname,'..');
const src=fs.readdirSync(path.join(root,'js')).filter(f=>f.endsWith('.js')&&!f.startsWith('voice-')).map(f=>[f,fs.readFileSync(path.join(root,'js',f),'utf8')]);
const allow=new Set(fs.readFileSync(path.join(root,'party.js'),'utf8').match(/RELAY_K = new Set\(\[(.*?)\]\)/)[1].match(/'(\w+)'/g).map(s=>s.slice(1,-1)));
const used=new Map();for(const [f,t] of src)for(const m of t.matchAll(/t:'sx',k:'(\w+)'/g))used.set(m[1],f);assert.ok(used.size>=10,'หาข้อความ sx ไม่เจอ');
for(const [k,f] of used)assert.ok(allow.has(k),'เซิร์ฟเวอร์ไม่ส่งต่อข้อความ '+k+' (js/'+f+') เพิ่มใน RELAY_K ของ party.js');
/* ข้อความชนิดอื่นต้องมีคนรับฝั่งเซิร์ฟเวอร์ */
const server=fs.readdirSync(root).filter(f=>f.endsWith('.js')&&f!=='sw.js').map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),types=new Set();for(const [,t] of src)for(const m of t.matchAll(/netSend\(\{t:'(\w+)'/g))types.add(m[1]);
for(const t of types)assert.ok(new RegExp("['\"]"+t+"['\"]").test(server),'เซิร์ฟเวอร์ไม่รู้จักข้อความ '+t);
console.log('RELAY KEYS PASS',[...used.keys()].sort().join(' '),'·',types.size,'ชนิด');
