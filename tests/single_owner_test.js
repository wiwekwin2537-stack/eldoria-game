/* ฟังก์ชันที่รวมให้เหลือเจ้าของเดียวแล้ว ต้องไม่มีใครห่อหรือเขียนทับกลับมาอีก
   (แทนเทสต์เทียบกับโค้ดก่อนรวมของ mobKill และ addDrop ซึ่งงานรวมขึ้นเกมจริงไปนานแล้ว) */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'..','js'),files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!f.startsWith('voice-')).sort(),src=new Map(files.map(f=>[f,fs.readFileSync(path.join(dir,f),'utf8')]));
const OWNER={mobKill:'031-core.js',addDrop:null,dropLoot:null,bagWeight:null};
for(const [fn,home] of Object.entries(OWNER)){const at=[];for(const [f,t] of src){assert.ok(!new RegExp('\\b'+fn+'\\s*=\\s*function\\b').test(t),fn+' ถูกห่อหรือเขียนทับใน js/'+f);const n=(t.match(new RegExp('\\bfunction\\s+'+fn+'\\s*\\(','g'))||[]).length;for(let i=0;i<n;i++)at.push(f)}
 assert.equal(at.length,1,fn+' ต้องมีเจ้าของเดียว เจอ '+at.join(','));if(home)assert.equal(at[0],home)}
/* ร่ายติดไหมดูที่ CS.n ที่เดียว (v5.118): เดิมแต่ละชั้นเดาจากมานาที่ลด พอคอมโบคืนมานามากกว่าที่จ่าย ตัวละครเลยไม่ออกท่า */
for(const [f,t] of src){assert.ok(!/P\.mp\s*<\s*mp0\s*-\s*\.\d/.test(t),'js/'+f+' เดาว่าร่ายสกิลจากมานาที่ลด ให้ใช้ CS.n');assert.ok(!/P\.mp\s*>=\s*mp0/.test(t),'js/'+f+' เดาว่าร่ายสกิลไม่ติดจากมานา ให้ใช้ CS.n')}
assert.equal([...src.values()].reduce((n,t)=>n+(t.match(/\bCS\.n\+\+/g)||[]).length,0),2,'นับการร่ายที่จุดจ่ายมานาสองที่ (ช่อง 1-3 กับช่อง 4-6)');
/* เพชรที่ดรอปลงกระเป๋าต้องเป็นรหัสเดิมในเซฟ */
assert.match([...src.values()].join('\n'),/DROPMAP\s*=\s*\{[^}]*\bgem:'ore'/);
console.log('SINGLE OWNER PASS');
