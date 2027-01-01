/* v5.119 ส่งข้อความถี่: คนเล่นปกติ (สกิลหมู่ตอนมอนเยอะ) ต้องไม่ถูกตัดสายและไม่โดนกันไอพี · ถล่มจริงถึงตัด · ตัดครบ 3 ครั้งถึงกัน
   เดิมเกิน 90 ครั้งในวิเดียวแค่ 3 ข้อความก็กันทั้งไอพี 10 นาที · รัน: node tests/msg_rate_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process');
let WS;try{WS=require('ws')}catch(e){for(const p of (process.env.NODE_PATH||'').split(path.delimiter))try{WS=require(path.join(p,'ws'));break}catch(e2){}}if(!WS){console.log('SKIP: ไม่พบแพ็กเกจ ws');process.exit(0)}
(async()=>{const port=21000+process.pid%9000,dir=fs.mkdtempSync(path.join(os.tmpdir(),'eld-rate-')),server=spawn(process.execPath,['server.js'],{cwd:path.join(__dirname,'..'),env:{...process.env,NODE_OPTIONS:'',PORT:String(port),DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:['ignore','pipe','inherit']}),wait=ms=>new Promise(r=>setTimeout(r,ms));
 const join=()=>new Promise((res,rej)=>{const ws=new WS('ws://127.0.0.1:'+port),c={ws,code:0,got:[]};ws.on('open',()=>{ws.send(JSON.stringify({t:'hi',name:'เทส'}));ws.send(JSON.stringify({t:'st',sc:'z:10',x:10,y:10,dir:'d',lv:10}));res(c)});ws.on('message',m=>{const d=JSON.parse(m);if(d.t==='welcome')c.id=d.id;if(d.t==='sx')c.got.push(d)});ws.on('close',code=>c.code=code);ws.on('unexpected-response',(q,r)=>rej(Error('HTTP '+r.statusCode)));ws.on('error',rej)});
 const burst=(c,n,o)=>{const s=JSON.stringify(o);for(let i=0;i<n&&c.ws.readyState===1;i++)c.ws.send(s)};
 try{await new Promise(r=>server.stdout.once('data',r));
  const a=await join(),b=await join();await wait(300);
  /* เครื่องรุ่นเก่ายังส่งทีละตัว: 200 ครั้งในวิเดียวต้องถึงครบ */
  burst(a,200,{t:'sx',k:'md',to:b.id,uid:1,dmg:5});await wait(700);assert.equal(a.code,0,'200 ข้อความในวิเดียวต้องไม่ถูกตัดสาย');assert.equal(b.got.filter(d=>d.k==='md').length,200);
  /* แบบชุด */
  await wait(700);b.got.length=0;burst(a,1,{t:'sx',k:'md',to:b.id,v:[[1,5,0,0],[2,7,1,0]]});await wait(200);assert.deepEqual(b.got[0]?.v,[[1,5,0,0],[2,7,1,0]],'เซิร์ฟเวอร์ส่งต่อแบบชุด');
  /* ล้นชั่วครู่: ทิ้งส่วนเกิน ไม่ตัด */
  await wait(1100);b.got.length=0;burst(a,700,{t:'sx',k:'md',to:b.id,uid:1,dmg:5});await wait(500);assert.equal(a.code,0,'ล้นชั่วครู่ต้องไม่ตัดสาย');assert.ok(b.got.length>=200&&b.got.length<=245,'ทิ้งเฉพาะส่วนเกิน ได้ '+b.got.length);
  await wait(1100);b.got.length=0;burst(a,3,{t:'sx',k:'md',to:b.id,uid:1,dmg:5});await wait(200);assert.equal(b.got.length,3,'วิถัดไปเล่นต่อได้ปกติ');
  /* ถล่มจริง */
  let c=a;for(let k=1;k<=3;k++){await wait(1100);burst(c,4000,{t:'who'});await wait(900);assert.equal(c.code,1008,'ถล่มครั้งที่ '+k+' ต้องถูกตัด');if(k<3)c=await join()}
  await assert.rejects(join(),/HTTP 403/,'ถล่มครบ 3 ครั้งต้องถูกกัน');assert.equal(b.code,0,'คนอื่นที่ต่ออยู่ไม่หลุดตาม');
  console.log('MSG RATE PASS');
 }finally{server.kill();await new Promise(r=>server.exitCode!==null?r():server.once('exit',r));fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exit(1)});
