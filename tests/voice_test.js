/* v5.115 เสียงพากย์เควส: สารบัญตรงกับชุดเสียง ทุกคลิปเป็นไฟล์เสียงจริง และพูดเฉพาะบทภารกิจ · รัน: node tests/voice_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),html=fs.readFileSync(path.join(J,'..','index.html'),'utf8');
const src=rd('206-voice.js'),sb={console,Math,Object,JSON,Map,setInterval(){},setTimeout(){},EventBus:{on(){}},EV:{},speechSynthesis:{getVoices:()=>[]},P:{},BAL:{}};sb.window=sb;vm.createContext(sb);vm.runInContext(src+';this.V=VOICE206',sb);const V=sb.V;
const packs={};for(const f of fs.readdirSync(J).filter(f=>/^voice-/.test(f))){const s={};s.window=s;vm.runInNewContext(rd(f),s);Object.assign(packs,s.VPACK);assert.ok(fs.statSync(path.join(J,f)).size<1.6e6,f+' ใหญ่เกินไปสำหรับเน็ตมือถือ')}
/* 1) สารบัญ ↔ ชุดเสียง */
let n=0;for(const h in V.IDX){const [p,vs]=V.IDX[h];assert.ok(packs[p],'ไม่มีชุด '+p);for(const v of vs.split(',')){assert.ok(packs[p][h+'.'+v],'ไม่มีคลิป '+h+'.'+v);n++}}
/* 2) ทุกคลิปเป็น Ogg Opus และไม่ว่าง */
let clips=0;for(const p in packs)for(const k in packs[p]){const b=Buffer.from(packs[p][k],'base64');assert.equal(b.subarray(0,4).toString(),'OggS',p+'/'+k);assert.ok(b.includes('OpusHead')&&b.length>900,p+'/'+k+' สั้นผิดปกติ');clips++}
/* 3) เจ้าของสั่งให้พูดเฉพาะเควส: ไม่มีคำร่ายสกิล ไม่มีเสียงอ่านของเครื่อง ไม่มีชุดเสียงอื่นค้าง */
assert.ok(!/SKILL_CAST|COMBO_|LEVEL_UP|speechSynthesis|chant/.test(src),'206 ต้องไม่ผูกกับสกิลหรือเสียงอ่านของเครื่อง');assert.ok(!/chant/.test(rd('010-core.js')+rd('025-core.js').replace(/merchant/g,'')),'ตัวเลือกคำร่ายยังค้าง');
for(const p in packs)assert.ok(/^(s[0-6]|side|ult-[a-z]+|sk-[a-z]+)$/.test(p),'ชุดเสียงที่ไม่ใช่เควส: '+p);
/* ชุดที่ไม่มีจริงต้องไม่ถูกขอจากเซิร์ฟเวอร์ (เคยได้หน้าข้อความกลับมาแล้วรันเป็นโค้ดจนขึ้น error) */
assert.ok(/if\(!this\.HV\[p\]\)return Promise\.resolve\(false\)/.test(src));for(const p in packs)assert.ok(V.HV[p],'ไม่มีลายเซ็นชุด '+p);
/* 4) บทเควสหลักและเควสชาวเมืองมีเสียง: ดึงข้อความจากโค้ดแล้วหาในสารบัญด้วยฟังก์ชันจริงของเกม */
const T=[];for(const m of rd('031-core.js').matchAll(/intro:'([^'\\]+)'/g))T.push(m[1]);for(const f of ['031-core.js','207-quests.js'])for(const m of rd(f).matchAll(/,a:'([^'\\]+)',b:'([^'\\]+)'/g))if(/[ก-ฮ]/.test(m[1]))T.push(m[1],m[2]);assert.ok(T.length>=30,'อ่านบทได้แค่ '+T.length);
const no=T.filter(t=>V.parts(t,'king').f<.9);/* บางบทถูกเขียนทับภายหลังใน 117/133 จึงไม่ได้ใช้จริง */assert.ok(no.length<=T.length*.22,'บทที่ไม่มีเสียง: '+no.map(s=>s.slice(0,40)).join(' | '));
/* 4.1) ตัวละครละเสียง: คนละคนต้องไม่ใช้เสียงเดียวกัน และทักทายต้องไม่มีเสียง */
const who=new Set(Object.values(V.NAME));assert.equal(who.size,Object.keys(V.NAME).length,'มีตัวละครใช้เสียงซ้ำกัน');assert.ok(who.size>=16&&V.who(null)==='narr'&&V.who({name:'ยามโรแลนด์'})==='');assert.equal(V.parts('สวัสดีนักเดินทาง ยินดีต้อนรับสู่เมือง','king').L.length,0);
/* 5) จุดต่อกับเกมและการตั้งค่า */
const c=rd('031-core.js');assert.ok(c.includes('VOICE206.say(DLG.txt,n)')&&c.includes('VOICE206.stop()')&&c.includes('VOICE206.say(CINE.L[CINE.i].t,null)'));assert.ok(rd('010-core.js').includes('voice:.9,')&&rd('025-core.js').includes("['voice','เสียงพากย์เควส']")&&rd('011-core.js').includes('AU.vo=C.createGain()'));assert.ok(html.includes('js/206-voice.js?v=')&&!/voice-s0\.js/.test(html),'ชุดเสียงต้องโหลดตอนใช้ ไม่ใช่ตอนเปิดเกม');
/* 6) ชุดเสียงโหลดครั้งเดียวต่อเครื่อง: ที่อยู่ไฟล์มีลายเซ็นเนื้อหา และ sw.js เก็บไว้ ไม่ดึงซ้ำแม้เกมขึ้นรุ่นใหม่ */
const crypto=require('node:crypto'),srt=o=>'{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+': '+JSON.stringify(o[k])).join(', ')+'}';
for(const q in packs)assert.equal(V.HV[q],crypto.createHash('md5').update(srt(packs[q])).digest('hex').slice(0,8),'ลายเซ็นชุด '+q+' ไม่ตรง ต้องรัน pack.py ใหม่');
(async()=>{const ev={},st=new Map(),mk=n=>{if(!st.has(n))st.set(n,new Map());const d=st.get(n);return{match:async r=>d.get(r.url||r)?.clone(),put:async(r,v)=>{d.set(r.url||r,v)},keys:async()=>[...d.keys()].map(url=>({url})),delete:async r=>d.delete(r.url||r),add:async()=>{}}};let calls=0,type='text/javascript';
 vm.runInNewContext(fs.readFileSync(path.join(J,'..','sw.js'),'utf8'),{self:{addEventListener:(k,f)=>ev[k]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},location:{origin:'https://g.test'},caches:{open:async n=>mk(n),keys:async()=>[...st.keys()],delete:async n=>st.delete(n),match:async()=>null},URL,Request,Response,Promise,fetch:async()=>{calls++;return new Response('x',{headers:{'content-type':type}})}});
 const get=async u=>{let r;const w=[];ev.fetch({request:new Request('https://g.test'+u),respondWith:q=>r=q,waitUntil:q=>w.push(q)});r=await r;await Promise.all(w);return r};
 await get('/js/voice-s0.js?h=aa');await get('/js/voice-s0.js?h=aa');assert.equal(calls,1,'โหลดชุดเสียงซ้ำ');let done;ev.activate({waitUntil:q=>done=q});await done;await get('/js/voice-s0.js?h=aa');assert.equal(calls,1,'ขึ้นรุ่นใหม่แล้วเสียงหาย');await get('/js/voice-s0.js?h=bb');assert.equal(calls,2);assert.equal([...st.values()].reduce((a,m)=>a+[...m.keys()].filter(k=>/voice-s0/.test(k)).length,0),1,'ของเก่าต้องถูกแทน');
 type='text/plain';await get('/js/voice-s1.js?h=cc');type='text/javascript';await get('/js/voice-s1.js?h=cc');assert.equal(calls,4,'คำตอบที่ไม่ใช่ไฟล์เสียงต้องไม่ถูกเก็บ');
console.log('VOICE PASS · บทพูด '+n+' คลิป · รวมทั้งหมด '+clips+' คลิป · บทเควสที่ตรวจ '+T.length+' (ไม่มีเสียง '+no.length+')');
})().catch(e=>{console.error(e);process.exit(1)});
