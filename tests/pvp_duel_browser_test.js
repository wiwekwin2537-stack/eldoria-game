/* PvP สองคนจริง (v5.120): เริ่มดวลเลือดเต็มและเกจอัลติเท่ากันแม้เข้ามาตอนเจ็บ · ตัวเลขที่คนตีเห็น = เลือดที่อีกฝั่งลดจริง · ขี่สัตว์ในสังเวียนไม่ได้
   · น็อกแล้วมีผลและกลับเมือง · สนามประลองเกิดใหม่เลือด 60% · นอกสนามคนปาร์ตี้เดียวกันไม่โดนกันเอง · รัน: node tests/pvp_duel_browser_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process'),{chromium}=require('playwright');
(async()=>{const root=path.join(__dirname,'..'),port='8879',base='http://127.0.0.1:'+port,dir=fs.mkdtempSync(path.join(os.tmpdir(),'eld-pvp-'));let b;const PL=[];
const server=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,PORT:port,DATA_DIR:dir,DUEL_COUNT:'1500',PVP_ORB_MS:'1200',UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:['ignore','pipe','inherit']});
try{await new Promise(r=>server.stdout.once('data',r));const post=async(p,d)=>(await fetch(base+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)})).json();
 b=await chromium.launch({executablePath:process.env.ELD_CHROMIUM,args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
 for(const [i,name] of ['ต้น','ฟ้า'].entries()){const id='pvp_test'+i,reg=await post('/api/register',{id,pw:'Test1234',protocol:2,name});assert.equal(reg.ok,true);
  const main={v:1,t:0,name,lv:60,xp:0,sp:0,cls:'sword',stats:{str:90,vit:60,int:20,agi:10,end:10},hp:100,mp:50,fa:100,hu:100,armor:{sword:null,helm:null,chest:null,pants:null,arm:null,neck:null,ring:null},tier:{sword:0,axe:0,pick:0},tool:'sword',draw:false,bagLv:0,inv:{coin:500},gear:{},enh:{},sk:[],qs:[],day:0,buffs:[]};
  assert.equal((await post('/api/save',{id,token:reg.token,protocol:2,base:0,seq:1,lv:60,save:JSON.stringify({fm_save_v1:JSON.stringify(main),fm_name:name,fm_cc41:'1',fm_story:JSON.stringify({intro:1,tut:99,ch:0})})})).ok,true);
  const c=await b.newContext({viewport:{width:915,height:412},isMobile:true,hasTouch:true});await c.addInitScript(({t,id})=>{localStorage.setItem('cloud_tok_'+id,t);localStorage.setItem('fm_last_acct',id);localStorage.setItem('fm_remember','1');sessionStorage.setItem('fm_acct',id);sessionStorage.setItem('fm_go','1');if(!localStorage.getItem('fm_set'))localStorage.setItem('fm_set',JSON.stringify({gq:'low'}))},{t:reg.token,id});
  await c.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());const p=await c.newPage(),errors=[];p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));PL.push({p,errors,name})}
 await Promise.all(PL.map(async q=>{await q.p.goto(base+'/?server=ws://127.0.0.1:'+port,{waitUntil:'domcontentloaded'});await q.p.waitForFunction(()=>!window.FM_LOADING&&window.REG136&&!document.getElementById('boot106'));await q.p.waitForFunction(()=>ONL32.verified&&ON10.auth);
  await q.p.evaluate(()=>{titleEl.hidden=true;intro.hidden=true;CINE.L=null;cineEl.hidden=true;TUT.on=false;gid('tut').hidden=true;try{dlgClose(true)}catch(e){}PAUSED=false;P.cls='sword';P.lv=60;P.armor.sword='sword3';P.tier.sword=3;P.tool='sword';P.draw=true;try{saveCls()}catch(e){}recalcStats();P.hp=BAL.hp;P.mp=BAL.mp})}));
 const [A,B]=PL,all=f=>Promise.all(PL.map(q=>q.p.evaluate(f))),S=ms=>A.p.waitForTimeout(ms);await S(800);

 /* ---------- ดวล: เข้ามาตอนเลือดเหลือนิดเดียว เกจอัลติไม่เท่ากัน */
 await A.p.evaluate(()=>{P.hp=BAL.hp*.2;ULT.v=7});await B.p.evaluate(()=>{ULT.v=99});await A.p.evaluate(()=>pvDuel29('ฟ้า'));await B.p.waitForSelector('#dinv29 .y');await B.p.locator('#dinv29 .y').click();
 await Promise.all(PL.map(q=>q.p.waitForFunction(()=>D&&D.duel29)));await S(500);const st=await all(()=>({hp:P.hp/BAL.hp,ult:ULT.v}));assert.ok(st.every(x=>x.hp>.985),'เริ่มดวลเลือดต้องเต็มทั้งคู่ '+JSON.stringify(st));assert.equal(st[0].ult,st[1].ult,'เกจอัลติเริ่มเท่ากัน');
 assert.equal(await A.p.evaluate(()=>{const m=HOME.mount;HOME.mount='wolf';toggleMount();const on=MOUNT.on;HOME.mount=m;MOUNT.on=false;return on}),false,'ขี่สัตว์ในสังเวียนไม่ได้');
 await Promise.all(PL.map(q=>q.p.waitForFunction(()=>PV29.duel&&PV29.duel.st==='fight')));
 /* ตีทีละที: เทียบเลขบนจอคนตีกับเลือดที่หายจริง */
 await A.p.evaluate(()=>{window.__num=[];const _d=dmgTxt;dmgTxt=function(x,y,t){if(/^(\d+|ไม่เข้า)$/.test(String(t)))__num.push(String(t));return _d.apply(this,arguments)}});await B.p.evaluate(()=>{window.__lost=[];const _h=pvpHurt8;pvpHurt8=function(d){const h=P.hp,r=_h.apply(this,arguments);__lost.push(Math.round(h-P.hp));return r}});
 const hit=m=>A.p.evaluate(m=>{const o=[...NET.others.values()][0];P.x=o.x-30;P.y=o.y;P.dir='r';return hurtE(pvpTargets8()[0],m,{})},m);
 /* ตีหนึ่งที แล้วรอจนอีกฝั่งได้รับจริง (ไม่นับเวลาเอา) */
 const land=async m=>{const n=await B.p.evaluate(()=>__lost.length);await S(160);assert.ok(await hit(m)>0,'ตีต้องออก');await B.p.waitForFunction(n=>__lost.length>n,n)};
 /* เดินเข้าไปใกล้ก่อน เซิร์ฟเวอร์ไม่รับการตีไกลเกิน 450 */const near=async()=>{await A.p.evaluate(()=>{const o=[...NET.others.values()][0];P.x=o.x-30;P.y=o.y});await B.p.waitForFunction(()=>{const o=[...NET.others.values()][0];return o&&Math.hypot(o.x-P.x,o.y-P.y)<80});await S(300)};
 await near();await land(1);await A.p.waitForFunction(()=>PVP29NUM.of.size===1);for(const m of [1,2.5,.6,40])await land(m);
 const num=await A.p.evaluate(()=>__num.slice(1).map(Number)),lost=await B.p.evaluate(()=>__lost.slice(1));assert.equal(lost.length,4);assert.deepEqual(num,lost,'ตัวเลขบนจอคนตีต้องเท่ากับเลือดที่อีกฝั่งลด');assert.ok(lost[3]<=Math.ceil(await B.p.evaluate(()=>BAL.hp*.18)),'ไม่เกิน 18% ต่อที');
 /* อีกฝั่งตีไม่เข้า (ระหว่างอัลติ) ต้องไม่หลอกด้วยตัวเลข */
 await B.p.evaluate(()=>{window.INV73=performance.now()+6000});await land(1);await A.p.waitForFunction(()=>[...PVP29NUM.of.values()][0].safe>performance.now());await A.p.evaluate(()=>{__num.length=0});const h0=await B.p.evaluate(()=>P.hp);await S(400);await land(1);assert.deepEqual(await A.p.evaluate(()=>__num),['ไม่เข้า']);assert.ok(await B.p.evaluate(()=>P.hp)>=h0,'ช่วงตีไม่เข้า เลือดต้องไม่ลด');
 await B.p.evaluate(()=>{window.INV73=0});await A.p.evaluate(()=>{for(const q of PVP29NUM.of.values())q.safe=0});
 for(let i=0;i<40&&!(await B.p.evaluate(()=>PV29.duel.ko));i++){await hit(40);await S(170)}
 await Promise.all(PL.map(q=>q.p.waitForSelector('#dend29')));const res=await all(()=>document.getElementById('dend29').innerText);assert.match(res[0],/ชนะ/);assert.match(res[1],/แพ้/);await Promise.all(PL.map(q=>q.p.waitForFunction(()=>D&&D.town&&!D.duel29)));
 assert.deepEqual(await all(()=>Math.round(ULT.v)>=7&&Math.round(ULT.v)<100),[true,true]);assert.ok(await A.p.evaluate(()=>ULT.v<40),'จบดวลได้เกจอัลติเดิมคืน');

 /* ---------- สนามประลอง: ล้มแล้วเกิดใหม่ 60% */
 await B.p.evaluate(()=>{P.hp=BAL.hp*.3});await all(()=>enterArena8());await Promise.all(PL.map(q=>q.p.waitForFunction(()=>D&&D.arena8&&NET.others.size)));await S(700);assert.ok(await B.p.evaluate(()=>P.hp/BAL.hp)>.985,'เข้าสนามเลือดเต็ม');await near();
 await B.p.evaluate(()=>{window.__re=0;const _p=playerTick;playerTick=function(){const r=_p.apply(this,arguments);if(window.__ko&&!__re)__re=P.hp/BAL.hp;return r};const _n=netSend;netSend=function(o){if(o&&o.t==='pvpko')setTimeout(()=>{window.__ko=1},60);return _n.apply(this,arguments)}});
 for(let i=0;i<40&&!(await B.p.evaluate(()=>window.__ko));i++){await hit(40);await S(170)}await S(300);const re=await B.p.evaluate(()=>__re);assert.ok(re>.57&&re<.66,'เกิดใหม่ต้องเหลือราว 60% ได้ '+re.toFixed(2));
 /* เกิดใหม่ไกลจากคนที่ล้มเรา · กันตี 3 วิ แต่ถ้าเราตีเขาก่อน กันตีหมดทันที */
 const ar=await B.p.evaluate(()=>{const o=[...NET.others.values()][0];return{d:Math.hypot(o.x-P.x,o.y-P.y)}});assert.ok(ar.d>350,'ต้องเกิดไกลจากคนตี '+Math.round(ar.d));
 const g=await B.p.evaluate(()=>{PVP8.hitT=performance.now()+3000;PVP8.last={};const a=PVP8.hitT>performance.now();hurtE(pvpTargets8()[0],1,{});return{a,b:PVP8.hitT>performance.now()+5}});assert.deepEqual(g,{a:true,b:false},'ตีเขาแล้วช่วงกันเกิดต้องหมด');
 /* ลูกพลัง: เดินไปทับแล้วได้ */
 await B.p.evaluate(()=>{window.__orb=null;const _m=netMsg;netMsg=function(d){if(d&&d.t==='aorbgot'&&d.by===NET.id)window.__orb=d.k;return _m.apply(this,arguments)}});await B.p.waitForFunction(()=>PV29.orbs.length>0);
 await B.p.evaluate(()=>{const o=PV29.orbs[0];P.x=o.x;P.y=o.y});await B.p.waitForFunction(()=>window.__orb);const orb=await B.p.evaluate(()=>__orb);
 await all(()=>leaveArena8());await Promise.all(PL.map(q=>q.p.waitForFunction(()=>D&&D.town)));await S(600);

 /* ---------- นอกสนาม: เปิด PvP ทั้งคู่ คนปาร์ตี้เดียวกันไม่ใช่เป้า */
 await all(()=>{exitD();PVP8.tog=-9e9;togglePvp8()});await A.p.waitForFunction(()=>[...NET.others.values()].some(o=>o.pvp));assert.equal(await A.p.evaluate(()=>pvpTargets8().length),1);assert.equal(await A.p.evaluate(()=>{const o=[...NET.others.values()][0],m=PTY35.mem;PTY35.mem=[{id:NET.id},{id:o.id}];const n=pvpTargets8().length;PTY35.mem=m;return n}),0,'คนในปาร์ตี้ต้องไม่โดนกันเอง');
 assert.deepEqual(PL.map(q=>q.errors),[[],[]]);console.log('PVP DUEL PASS · เลขตรงกัน',num.join(','),'· เกิดใหม่',Math.round(re*100)+'% ห่าง',Math.round(ar.d),'· ลูกพลัง',orb);
}finally{await b?.close();server.kill();await new Promise(r=>server.exitCode!==null?r():server.once('exit',r));fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exit(1)});
