/* v5.117 หอระฆังเมือง: เซิร์ฟเวอร์ (bell.js) นับของร่วมกัน + เครื่อง (212) หักของ/คืนของไม่หาย · รัน: node tests/bell_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const root=path.join(__dirname,'..'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'bell-'));process.env.DATA_DIR=dir;delete process.env.BELL_FREE;
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),num=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):a},clean=(s,n)=>String(s==null?'':s).slice(0,n);
const fresh=()=>{delete require.cache[require.resolve(path.join(root,'bell.js'))];return require(path.join(root,'bell.js'))};
const host=(kv,players)=>({players,num,clean,send:(p,o)=>p.got.push(o),broadcast:o=>{for(const p of players.values())if(p.joined)p.got.push(o)},ACC:kv});
const pl=(id,acct)=>({id,acct,name:'ผู้เล่น'+id,joined:true,got:[]}),last=(p,t)=>p.got.filter(o=>o.t===t).pop();
(async()=>{
 /* 1) อ่านของเดิมไม่สำเร็จ = ยังไม่รับของ และไม่เขียนทับ */
 {let saved=0;const P=new Map([[1,pl(1,'a')]]),B=fresh();let ok=false;B.init(host({kvRead:async()=>ok?{ok:true,v:{lv:3,w:5,s:6,c:0,don:{z:{n:'เก่า',p:9}},t:Date.now()+1e6}}:{ok:false},kvSet:async()=>{saved++}},P));await sleep(20);const p=P.get(1);B.onMsg(p,{t:'bd',k:'w',n:10,op:'x'},1e6);assert.equal(last(p,'bk').n,0,'ยังโหลดไม่เสร็จต้องไม่รับของ');assert.equal(saved,0,'ห้ามเขียนทับของเดิม');ok=true;await sleep(1300);assert.ok(B.isReady());assert.equal(B.B.lv,3,'ต้องได้ความคืบหน้าเดิมกลับมา');assert.equal(B.B.w,5)}
 fs.rmSync(path.join(dir,'bell.json'),{force:true});
 /* 2) บริจาค 2 คน ขั้นเสร็จพร้อมกันทั้งเซิร์ฟ */
 let kv=null;const A=pl(1,'aa'),C=pl(2,'bb'),G=pl(3,null),P=new Map([[1,A],[2,C],[3,G]]),B=fresh();B.init(host({kvRead:async()=>({ok:true,v:null}),kvSet:async(k,v)=>{kv=v}},P));await sleep(20);let t=1e9;const go=(p,o)=>{t+=1000;assert.equal(B.onMsg(p,Object.assign({op:'o'+t},o),t),true)};
 const [w,s]=B.STEP[0];go(A,{t:'bq'});assert.deepEqual(last(A,'bs').need,B.STEP[0]);assert.equal(last(A,'bs').lv,0);
 go(G,{t:'bd',k:'w',n:5});assert.equal(last(G,'bk').n,0,'ไม่มีบัญชีออนไลน์ต้องไม่รับ');go(A,{t:'bd',k:'x',n:5});assert.equal(last(A,'bk').n,0);go(A,{t:'bd',k:'c',n:5});assert.equal(last(A,'bk').n,0,'ขั้นแรกไม่ใช้แก่น');go(A,{t:'br',n:1});assert.equal(last(A,'bk').n,0,'ยังไม่มีขั้นแรก ตีระฆังไม่ได้');
 go(A,{t:'bd',k:'w',n:w+50});assert.equal(last(A,'bk').n,w,'รับเท่าที่ขาด ที่เหลือต้องบอกให้คืน');go(C,{t:'bd',k:'s',n:-5});assert.equal(last(C,'bk').n,0);go(C,{t:'bd',k:'s',n:s});
 assert.equal(B.B.lv,1);for(const p of [A,C,G])assert.equal(last(p,'bu').lv,1,'ทุกคนต้องรู้ว่าขั้นเสร็จ');assert.equal(last(A,'bu').d,w);assert.equal(last(C,'bu').d,s);assert.equal(last(G,'bu').d,0);assert.deepEqual([B.B.w,B.B.s,B.B.c],[0,0,0]);
 /* ส่งถี่เกินไปไม่รับ */{const n=B.B.w;B.onMsg(A,{t:'bd',k:'w',n:5,op:'q1'},t+=1000);B.onMsg(A,{t:'bd',k:'w',n:5,op:'q2'},t+10);assert.equal(B.B.w,n+5)}
 /* 3) ระฆัง: ต่อเวลาได้ ไม่เกินเพดาน ทุกคนได้ยิน */
 go(C,{t:'br',n:1});assert.equal(last(C,'bk').n,1);assert.ok(last(A,'bg')&&last(A,'bg').by===C.name);assert.equal(B.B.fire,t+B.RING.ms);go(C,{t:'br',n:1});assert.ok(B.B.fire>t+B.RING.ms);for(let i=0;i<4;i++)go(C,{t:'br',n:36});assert.ok(B.B.fire<=t+B.RING.cap,'เกินเพดาน 6 ชั่วโมง');
 /* 4) เพดานต่อชั่วโมง */let sum=0;for(let i=0;i<40&&B.B.lv<9;i++){for(const k of ['w','s','c']){const nd=B.STEP[B.B.lv][['w','s','c'].indexOf(k)]-B.B[k];if(nd>0){go(A,{t:'bd',k,n:5000});if(k==='w')sum+=last(A,'bk').n}}}assert.ok(sum+w+5<=3000,'ไม้เกินเพดานต่อชั่วโมง '+sum);
 /* 5) เก็บและโหลดกลับครบ */await sleep(1700);assert.ok(kv&&kv.lv===B.B.lv);const B2=fresh();B2.init(host({kvRead:async()=>({ok:true,v:null}),kvSet(){}},new Map()));await sleep(20);assert.deepEqual([B2.B.lv,B2.B.w,B2.B.fire],[B.B.lv,B.B.w,B.B.fire],'ไฟล์ต้องเก็บความคืบหน้าครบ');
 /* ---------- ฝั่งเครื่อง ---------- */
 const sent=[],said=[];let saves=0,now=5e6;const el=()=>({style:{},classList:{add(){},remove(){}},appendChild(){},addEventListener(){},querySelector:()=>null,hidden:true,getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})});
 const sb={console,Math,JSON,Object,Array,Number,String,Map,Set,Date,Path2D:class{},performance:{now:()=>now},srvNow:()=>now,setInterval(){},setTimeout,clearTimeout,document:{createElement:el,head:el()},NET:{on:true,id:1},netSend:o=>sent.push(o),netMsg(){},inv:{wood:100,stone:40,hwood:3,score:5,coin:0,estone:0},refreshInv(){},saveGame(){saves++},say:m=>said.push(m),sysSay(){},sfx(){},gainXp(){},flash(){},banner(){},P:{x:0,y:0,lv:10},D:null,PM7:[['a','อัปดาว']],pmRender7(){},p6open(){},mk6:el,gid:()=>null,iconURL:()=>'',SKSND209:{load:async()=>1,play:()=>true},VXB:{add(){}},GATHER210:{glow(){}}};
 sb.window=sb;vm.createContext(sb);vm.runInContext(fs.readFileSync(path.join(root,'js/212-bell-tower.js'),'utf8')+';this.B=BELL212',sb);const X=sb.B;
 X.render=()=>{};X.onMsg({t:'bs',lv:2,max:10,w:0,s:0,c:0,need:[30,80,6],fire:0,ring:20,ok:1});assert.ok(Math.abs(X.xp()-1.06)<1e-9&&Math.abs(X.atk()-1.03)<1e-9);
 X.give('w','all');assert.equal(sb.inv.wood,70,'หักเท่าที่ขั้นนี้ขาด');const op=sent.at(-1).op;assert.equal(sent.at(-1).n,30);X.give('w',10);assert.equal(sb.inv.wood,70,'รอผลก่อนหน้าอยู่ ห้ามหักซ้ำ');X.onMsg({t:'bk',op,k:'w',n:12});assert.equal(sb.inv.wood,88,'ส่วนที่เซิร์ฟเวอร์ไม่รับต้องได้คืน');X.onMsg({t:'bk',op,k:'w',n:12});assert.equal(sb.inv.wood,88,'ตอบซ้ำต้องไม่คืนซ้ำ');
 X.give('c','all');assert.equal(sb.inv.hwood+sb.inv.score,2,'แก่นใช้ได้ทั้งสองอย่าง');X.back(sent.at(-1).op,0,'ทดสอบ');assert.deepEqual([sb.inv.hwood,sb.inv.score],[3,5],'คืนแก่นให้ถูกชนิด');
 X.ring(9);assert.equal(sb.inv.wood,8,'ตีได้เท่าที่ไม้พอ');X.onMsg({t:'bk',op:sent.at(-1).op,k:'r',n:4});assert.equal(sb.inv.wood,8);X.onMsg({t:'bg',by:'ก',n:4,fire:now+600e3});assert.ok(Math.abs(X.xp()-1.26)<1e-9);now+=601e3;assert.ok(Math.abs(X.xp()-1.06)<1e-9,'หมดเวลาแล้วต้องเลิกบวก');
 const c0=sb.inv.coin;X.onMsg({t:'bu',lv:3,d:100});assert.ok(sb.inv.coin>c0&&sb.inv.hwood===5&&sb.inv.estone===1);assert.ok(saves>0);
 /* จุดต่อกับเกม */const rd=f=>fs.readFileSync(path.join(root,f),'utf8');assert.ok(rd('js/030-core.js').includes('BELL212.atk()')&&(rd('js/030-core.js').match(/BELL212\.xp\(\)/g)||[]).length===2);assert.ok(rd('js/031-core.js').includes('BELL212.place()')&&rd('js/020-core.js').includes('BELL212.near()')&&rd('js/086-fix54.js').includes('BELL212.live(s)'));assert.ok(/BELL\.onMsg\(p, d, now\)/.test(rd('server.js')));assert.ok(X.TILES.every(([x,y])=>x>=15&&x<=17&&y>=14&&y<=15),'ฐานหอต้องไม่ล้ำถนนใหญ่แถว 16');
 fs.rmSync(dir,{recursive:true,force:true});console.log('BELL PASS · ขั้นทั้งหมด '+B.STEP.length);process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
