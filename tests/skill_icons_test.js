/* v5.114 รูปสกิลบนปุ่มต้องเป็นของใครของมัน (เจ้าของแจ้ง 2026-12-31: รูปสกิลเหมือนกันหมด)
   ต้นเหตุเดิม: ไฟล์ 203 เลือกรูปจากคำในชื่อสกิล และมีคนห่อ skillIcon ซ้อนกัน 4 ชั้น
   รัน: node tests/skill_icons_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),files=fs.readdirSync(J).filter(f=>f.endsWith('.js'));
/* 1) โหลดตารางรูปจริง (ไม่ต้องมีเบราว์เซอร์ ยังไม่วาด) */
const sb={window:{},console};vm.runInNewContext(rd('024-skill-icons.js')+';this.S=SKICO',sb);const ART=sb.S.ART,has=n=>Object.prototype.hasOwnProperty.call(ART,n);
/* 2) ชื่อสกิลทุกอาชีพที่ประกาศในโค้ด: 3 ท่าแรกอยู่ 031/056 · ท่า 4-6 อยู่ 073 (มังค์) และ PLAN46 ใน 078 (อาชีพอื่น) */
const names=new Set();for(const f of ['031-core.js','056-fix25.js','073-fix41.js'])for(const m of rd(f).matchAll(/\{n:'([^']+)',e:'[^']*',lv:\d+,(?:price:\d+,)?mp:/g))names.add(m[1]);
{const s=rd('078-fix46.js'),i=s.indexOf('const PLAN46=')+13,plan=JSON.parse(s.slice(i,s.indexOf('};\n',i)+1));for(const c in plan)for(const q of plan[c].newSkills||[])names.add(q.n)}
assert.ok(names.size>=69,'อ่านชื่อสกิลได้แค่ '+names.size+' (ต้องมีอย่างน้อย 11 อาชีพ x 6 + ผู้ฝึกหัด 3)');const miss=[...names].filter(n=>!has(n));assert.deepEqual(miss,[],'สกิลที่ยังไม่มีรูปของตัวเอง');
const ult=['none','sword','mage','archer','ninja','sniper','paladin','cleric','necro','monk','dragoon','summoner'].filter(c=>!has('ULT_'+c));assert.deepEqual(ult,[],'อัลติเมทที่ไม่มีรูป');
/* 3) คนวาดไม่ซ้ำกัน (ยกเว้น ฟันหมุน = ชื่อเดิมของ ฟันวงพายุ) */
const seen=new Map();for(const n in ART){const s=String(ART[n]);if(seen.has(s))assert.ok([n,seen.get(s)].sort().join()===['ฟันวงพายุ','ฟันหมุน'].sort().join(),n+' ใช้รูปเดียวกับ '+seen.get(s));seen.set(s,n)}
/* 4) เจ้าของเดียว: ห้ามห่อ/ทับ skillIcon ที่อื่น */
const wrap=files.filter(f=>/(^|[^.\w])skillIcon\s*=\s*function|const\s+_\w+\s*=\s*skillIcon\b/.test(rd(f)));assert.deepEqual(wrap,[],'มีไฟล์ห่อ skillIcon ซ้ำ');
assert.equal((rd('031-core.js').match(/function skillIcon\(/g)||[]).length,1);
console.log('SKILL ICONS PASS · สกิล '+names.size+' ท่า + อัลติเมท 12 · รูปทั้งหมด '+Object.keys(ART).length);
