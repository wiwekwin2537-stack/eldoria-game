/* v5.114 มอนทุกตัวมีหน้าตาของตัวเอง · รัน: node tests/monster_art_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),files=fs.readdirSync(J).filter(f=>f.endsWith('.js'));
const sb={console,document:{createElement:()=>({getContext:()=>({})})}};sb.window=sb;vm.createContext(sb);vm.runInContext(rd('024-skill-icons.js')+'\n'+rd('024-monster-art.js')+';this.M=MONART',sb);const M=sb.M;
/* ชื่อมอนจากข้อมูลแมพ: mobs:[['wolf','ชื่อ',['#..' */
const FAM='bat|beetle|skel|wolf|flamey|frosty|sandy|golem|ghost|dragon|drake|zombie|leafy|cloudy|starry|jelly|boggy|knight|treant|crab|shark|iceq|mushk|fgen|serp|starg',names=new Map();
for(const f of files)for(const m of rd(f).matchAll(new RegExp("\\['("+FAM+")','([ก-๙ ]+)',\\[?'?#","g")))names.set(m[2],m[1]);
assert.ok(names.size>=35,'อ่านชื่อมอนได้แค่ '+names.size);const own=['iceq','mushk','fgen','serp','starg'];
const miss=[...names].filter(([n,f])=>!own.includes(f)&&!M.KIND[n]).map(q=>q.join(' '));assert.deepEqual(miss,[],'มอนที่ยังไม่มีหน้าตาของตัวเอง');
/* ทรง+ของตกแต่งไม่ซ้ำกันทั้งเกม (ไม่นับที่ต่างแค่ขนาด/สี) */
const by=new Map();for(const [n] of names){const k=M.KIND[n];if(!k)continue;const id=k.s+JSON.stringify(k.o);by.set(id,(by.get(id)||[]).concat(n))}const same=[...by.values()].filter(a=>a.length>2);assert.deepEqual(same,[],'มีมอนเกิน 2 ตัวที่หน้าตาเหมือนกัน');
for(const n in M.KIND)assert.ok(M.SP[M.KIND[n].s],n+' ใช้ทรงที่ไม่มีจริง');
/* ปีกมังกร (เจ้าของแจ้ง 2026-12-31 "ทำไมปีกมังกรเป็นแบบนั้น"): ต้องมีปีกครบสองข้าง มีแขนปีกและนิ้วขึงพังผืด */
const src=rd('024-monster-art.js');assert.ok(/function skinWing\(/.test(src)&&/fingerD\(/.test(src));const L=[];M.SP.dragon.pose((n)=>L.push(n),'i',.2,{});assert.ok(L.includes('wing')&&L.includes('~wing'),'มังกรต้องมีปีกใกล้และปีกไกล');assert.ok(L.indexOf('neck')<L.indexOf('head'),'คอต้องอยู่หลังหัว');
console.log('MONSTER ART PASS · มอน '+names.size+' ชื่อ · ทรง '+Object.keys(M.SP).length);
