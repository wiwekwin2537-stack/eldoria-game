/* ชุดของขวัญ +15 ทางจดหมาย (v5.124) เจ้าของสั่ง 2027-01-02 "ชุดเวล 100,150,200 เต็ม +15 ส่งทางจดหมาย" "ให้เฉพาะไอดีที่มีอยู่ตอนนี้"
   · ไอดีเก่าได้ 3 ฉบับ ไอดีใหม่ไม่ได้ · รับได้คนละครั้ง หลุดกลางทางของไม่หาย · ขายหรือเทรดไม่ได้ ชิ้นที่หามาเองไม่ได้บวกติดไป
   · เปลี่ยนอาชีพแล้วอาวุธเปลี่ยนตาม · รัน: node tests/gift_set_browser_test.js */
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),J=x=>JSON.stringify(x);
(async()=>{const port='8891',base='http://127.0.0.1:'+port,dir=fs.mkdtempSync(path.join(os.tmpdir(),'eld-gift-'));let b;
const server=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,PORT:port,DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:['ignore','pipe','inherit']});
const file=id=>path.join(dir,'acct',crypto.createHash('sha256').update(id).digest('hex').slice(0,40)+'.json'),rec=id=>JSON.parse(fs.readFileSync(file(id),'utf8')),edit=(id,f)=>{const r=rec(id);f(r);fs.writeFileSync(file(id),JSON.stringify(r))};
try{await new Promise(r=>server.stdout.once('data',r));const post=async(p,d)=>(await fetch(base+p,{method:'POST',headers:{'content-type':'application/json'},body:J(d)})).json();
 const acc=async(id,o)=>{const reg=await post('/api/register',{id,pw:'Test1234',protocol:2,name:id});assert.equal(reg.ok,true);const main=Object.assign({v:1,t:0,name:id,lv:200,xp:0,sp:0,stats:{str:1,vit:1,int:1,agi:1,end:1},hp:100,mp:50,fa:100,hu:100,armor:{sword:'cw_sword3',helm:'helm3',chest:'chest3',pants:'pants3',arm:'arm3',neck:'neck3',ring:'ring3'},tier:{sword:3,axe:0,pick:0},tool:'sword',draw:false,bagLv:3,inv:{coin:90000},gear:{},enh:{},sk:[],qs:[],day:0,buffs:[]},o);
  assert.equal((await post('/api/save',{id,token:reg.token,protocol:2,base:0,seq:1,lv:main.lv,cls:'sword',name:id,save:J({fm_save_v1:J(main),fm_name:id,fm_cls:J({cls:'sword'}),fm_cc41:'1',fm_story:J({intro:1,tut:99,ch:0})})})).ok,true);return reg.token};
 const T={gift_old:await acc('gift_old'),gift_low:await acc('gift_low',{lv:30}),gift_new:await acc('gift_new')};
 /* สมัครก่อนเจ้าของสั่ง = ได้ · มีจดหมายเหรียญค้างอยู่ด้วยต้องรับพร้อมกันได้ */
 edit('gift_old',r=>{r.created=Date.parse('2026-12-20');r.mail=[{id:'c1',ts:Date.now(),k:'coin',n:500,why:'ทดสอบ'}]});edit('gift_low',r=>{r.created=Date.parse('2027-01-02T19:52:59+07:00')});
 b=await chromium.launch({executablePath:process.env.ELD_CHROMIUM,args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});const errors=[];
 const play=async id=>{const c=await b.newContext({viewport:{width:853,height:384},isMobile:true,hasTouch:true});await c.addInitScript(({t,id})=>{localStorage.setItem('cloud_tok_'+id,t);localStorage.setItem('fm_last_acct',id);localStorage.setItem('fm_remember','1');sessionStorage.setItem('fm_acct',id);sessionStorage.setItem('fm_go','1');localStorage.setItem('fm_tip66',JSON.stringify(Array.from({length:200},(_,i)=>i+1)));if(!localStorage.getItem('fm_set'))localStorage.setItem('fm_set',JSON.stringify({gq:'low'}))},{t:T[id],id});
  await c.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());const p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(id+' '+e.message));await p.goto(base+'/?server=ws://127.0.0.1:'+port,{waitUntil:'domcontentloaded'});await ready(p);return p};
 const ready=async p=>{await p.waitForFunction(()=>!window.FM_LOADING&&window.REG136&&!document.getElementById('boot106'));await p.waitForFunction(()=>ONL32.verified&&ON10.auth&&NET.on);await p.evaluate(()=>{document.head.insertAdjacentHTML('beforeend','<style>#kann129{display:none!important}</style>');/* ประกาศบอสโลกขึ้นตามนาฬิกาจริง บังปุ่มที่เทสแตะ */titleEl.hidden=true;intro.hidden=true;CINE.L=null;cineEl.hidden=true;TUT.on=false;gid('tut').hidden=true;try{dlgClose(true)}catch(e){}PAUSED=false});await p.waitForTimeout(400)};
 const letters=p=>p.evaluate(()=>MB81.list.map(m=>m.id).sort()),saved=(id,f)=>new Promise((ok,no)=>{const t0=Date.now(),go=()=>{let r;try{r=rec(id)}catch(e){}if(r&&f(r))return ok(r);if(Date.now()-t0>15000)return no(new Error('เซฟไม่ถึงเซิร์ฟเวอร์ '+id));setTimeout(go,150)};go()});
 const tap=async(p,s)=>{const q=await p.evaluate(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return[x,y,h===e||e.contains(h)?'':(h&&(h.id||h.className||h.tagName))+' '+(h&&h.textContent||'').slice(0,60)]},s);assert.equal(q[2],'','มีอย่างอื่นบังปุ่ม '+s);await p.touchscreen.tap(q[0],q[1]);await p.waitForTimeout(350)};

 /* 1. ไอดีใหม่ไม่ได้ */
 let p=await play('gift_new');assert.deepEqual(await letters(p),[],'ไอดีที่สมัครหลังเจ้าของสั่งต้องไม่ได้');await p.context().close();

 /* 2. เลเวลต่ำ: รับเก็บไว้ได้ ยังใส่ไม่ได้ · กระเป๋าไม่ว่างพอ จดหมายต้องค้างอยู่ ไม่หาย */
 p=await play('gift_low');assert.deepEqual(await letters(p),['gift100','gift150','gift200']);
 let r=await p.evaluate(()=>{for(let i=0;i<50;i++)GEAR.helm0=i;openMail81();claim81('gift100');const o={left:MB81.list.length,got:{...GIFT214.S.got},has:GEAR.helm15|0};delete GEAR.helm0;claim81('gift100');o.left2=MB81.list.length;o.has2=GEAR.helm15|0;o.ask=!gid('cf130').hidden;equipItem('helm15');o.worn=P.armor.helm;return o});
 assert.deepEqual(r,{left:3,got:{},has:0,left2:2,has2:1,ask:false,worn:'helm3'},J(r));await p.context().close();

 /* 3. เปิดกล่องด้วยนิ้ว กดรับชุดเวล 200 กดใส่ */
 p=await play('gift_old');assert.deepEqual(await letters(p),['c1','gift100','gift150','gift200']);await p.evaluate(()=>{enterTown(1);PAUSED=false;openMail81()});await p.waitForTimeout(400);
 const row=await p.evaluate(()=>{const it=[...document.querySelectorAll('#mb81 .it')],w=document.querySelector('#mb81 .w').getBoundingClientRect();return{n:it.length,first:it[0].textContent,pics:it[0].querySelectorAll('.gi214 img').length,inside:w.left>=0&&w.top>=0&&w.right<=innerWidth&&w.bottom<=innerHeight}});
 assert.equal(row.n,4);assert.match(row.first,/ชุดเวล 200 · เทพดาราร่วง \+15 ครบ 7 ชิ้น/);assert.deepEqual([row.pics,row.inside],[7,true]);
 const atk0=await p.evaluate(()=>ATK());await tap(p,'#mb81 .it button');assert.equal(await p.evaluate(()=>gid('cf130').hidden),false,'ต้องถามว่าจะใส่เลยไหม');await tap(p,'#cfy130');
 const SET=t=>({sword:'cw_sword'+t,helm:'helm'+t,chest:'chest'+t,pants:'pants'+t,arm:'arm'+t,neck:'neck'+t,ring:'ring'+t});
 r=await p.evaluate(()=>({armor:P.armor,enh:Object.values(P.armor).map(i=>ENH[i]),atk:ATK(),box:mbW81.hidden,paused:PAUSED,aura:info60().a}));assert.deepEqual(r.armor,SET(21));assert.deepEqual(r.enh,Array(7).fill(15));assert.ok(r.atk>atk0*1.5,'พลังต้องขึ้นจริง '+atk0+' > '+r.atk);assert.deepEqual([r.box,r.paused,r.aura],[true,false,15]);
 await saved('gift_old',r=>r.gset&&r.gset[200]);assert.deepEqual(Object.keys(rec('gift_old').gset),['200']);

 /* 4. ขอรับผ่านทางเดิม (mclaim) ของขวัญต้องไม่หาย · รับทั้งหมดได้ทั้งของขวัญกับเหรียญ */
 await p.waitForTimeout(800);await p.evaluate(()=>ws10({t:'mclaim',ids:['gift100','gift150']}));await p.waitForTimeout(900);await p.evaluate(()=>ws10({t:'mlist'}));await p.waitForTimeout(500);assert.deepEqual(await letters(p),['c1','gift100','gift150'],'จดหมายของขวัญหายทั้งที่ยังไม่ได้ของ');
 const coin=await p.evaluate(()=>{const c=inv.coin;claim81('all');return c});await p.waitForTimeout(1200);r=await p.evaluate(()=>{gid('cf130').hidden=true;return{coin:inv.coin,g:[GEAR.cw_sword15,GEAR.ring17],e:[ENH.cw_sword15,ENH.ring17],left:MB81.list.length}});assert.deepEqual(r,{coin:coin+500,g:[1,1],e:[15,15],left:0},J(r));
 await saved('gift_old',r=>r.gset&&r.gset[100]&&r.gset[150]);

 /* 5. เข้าเกมใหม่: ของอยู่ครบ ไม่ได้ซ้ำ */
 await p.reload({waitUntil:'domcontentloaded'});await ready(p);assert.deepEqual(await letters(p),[]);r=await p.evaluate(()=>({a:P.armor.sword,g:GEAR.helm15,e:[ENH.helm15,ENH.cw_sword21],k:Object.keys(GIFT214.S.keep).length}));assert.deepEqual(r,{a:'cw_sword21',g:1,e:[15,15],k:21},J(r));

 /* 6. ขายหรือเทรดไม่ได้ · ชิ้นที่หามาเองปล่อยได้แต่ไม่ได้ +15 ติดไป ของขวัญยัง +15 (รวมตอนฝากคลังไว้) */
 r=await p.evaluate(()=>{const M=MKK130.gear,o={list:M.list().map(x=>x.id),take:M.take({id:'helm15'}),have:M.have({id:'helm15'})};GEAR.helm15=2;o.free=GIFT214.free('helm15');o.peek=M.peek({id:'helm15'}).e;o.sold=M.take({id:'helm15'});o.left=[GEAR.helm15,ENH.helm15,GIFT214.free('helm15')];
  delete GEAR.helm15;VAULT8.gear.helm15=1;GEAR.helm15=1;o.v=M.take({id:'helm15'});o.v2=[GEAR.helm15|0,VAULT8.gear.helm15,ENH.helm15];VAULT8.gear={};GEAR.helm15=1;return o});
 assert.deepEqual(r.list.filter(i=>/(15|17|21)$/.test(i)),[],'ของขวัญโผล่ในรายการขาย');assert.deepEqual([r.take,r.have,r.free,r.peek],[null,false,1,0]);assert.equal(r.sold.e,0);assert.deepEqual(r.left,[1,15,0]);assert.equal(r.v.e,0);assert.deepEqual(r.v2,[0,1,15]);

 /* 7. เปลี่ยนอาชีพ: อาวุธของขวัญเปลี่ยนตาม ทั้งที่ถืออยู่ ในกระเป๋า ในคลัง · ดาวปลุกพลังกับรูนไปด้วย · ดาบที่หามาเองกลับไปบวกเท่าเดิม */
 r=await p.evaluate(()=>{const o={};ENH.aw_cw_sword21=4;RUNES.cw_sword21='r_fire1';delete GEAR.cw_sword17;VAULT8.gear.cw_sword17=1;GEAR.cw_sword15=2;GIFT214.S.keep.cw_sword15.e=3;const chg=k=>{inv.coin=9e6;pickClass(k);pickClass(k)/* แตะยืนยันครั้งที่สอง */};chg('mage');const st=()=>({cls:P.cls,w:P.armor.sword,e:ENH[P.armor.sword],aw:ENH['aw_'+P.armor.sword]|0,ru:RUNES[P.armor.sword]||''});
  o.mage=st();o.m2=[GEAR.cw_mage15,ENH.cw_mage15,GEAR.cw_sword15,ENH.cw_sword15,VAULT8.gear.cw_mage17,VAULT8.gear.cw_sword17|0,ENH.cw_mage17,ENH.cw_sword21|0,ENH.aw_cw_sword21|0,GIFT214.free('cw_mage15'),GIFT214.free('cw_sword15')];ENH.aw_cw_mage21=5;chg('archer');o.archer=st();chg('sword');o.sword=st();o.n=Object.keys(GIFT214.S.keep).length;return o});
 assert.deepEqual(r.mage,{cls:'mage',w:'cw_mage21',e:15,aw:4,ru:'r_fire1'},J(r.mage));assert.deepEqual(r.m2,[1,15,1,3,1,0,15,0,0,0,1],J(r.m2));assert.deepEqual(r.archer,{cls:'archer',w:'cw_archer21',e:15,aw:5,ru:'r_fire1'});assert.deepEqual(r.sword,{cls:'sword',w:'cw_sword21',e:15,aw:5,ru:'r_fire1'});assert.equal(r.n,21);

 /* 8. ทิ้งของขวัญได้ แล้วชิ้นที่หาได้ทีหลังต้องไม่กลายเป็น +15 */
 r=await p.evaluate(()=>{DROP9('gear','chest17',0,1);GEAR.chest17=1;return[ENH.chest17|0,GIFT214.free('chest17'),!!GIFT214.S.keep.chest17]});assert.deepEqual(r,[0,1,false],J(r));
 assert.match(await p.evaluate(()=>gearLines('helm21')),/ของขวัญ ใส่ได้อย่างเดียว/);assert.doesNotMatch(await p.evaluate(()=>gearLines('chest17')),/ของขวัญ/);

 /* 9. กู้เซฟเก่าก่อนกดรับ: จดหมายต้องกลับมา (ของในเซฟนั้นยังไม่มี) */
 await p.evaluate(()=>safeSync123());await p.context().close();const old=JSON.parse(fs.readFileSync(file('gift_old').replace('.json','.history.json'),'utf8')).filter(h=>!/fm_gift214/.test(h.save)).pop();assert.ok(old,'ไม่มีเซฟเก่าให้กู้');
 edit('gift_new',r=>{r.gm=true});const tk=(await post('/api/login',{id:'gift_new',pw:'Test1234',protocol:2})).token,hist=await post('/api/save-history',{id:'gift_new',token:tk,to:'gift_old',op:'restore',rev:old.rev,base:rec('gift_old').rev});assert.equal(hist.ok,true,J(hist));assert.equal(rec('gift_old').gset,undefined,'กู้เซฟแล้วต้องรับใหม่ได้');
 assert.deepEqual(errors,[]);console.log('PASS gift set: 3 letters for old ids only, claim once, no loss on old claim path, full bag keeps letter, wear at once, cannot sell or trade, no +15 copy, class change keeps weapon, drop clears, restore gives letters back');
}finally{if(b)await b.close();server.kill();fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exit(1)});
