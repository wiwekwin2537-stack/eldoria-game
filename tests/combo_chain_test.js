/* v5.114 ระบบต่อท่า (205): นับท่า สูตรคอมโบ ท่าปิด และไม่ทำงานใน PvP · รัน: node tests/combo_chain_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8');
let now=1000,timers=[],banners=[],hits=[],pvp=false,emitted=[];const evs={};
const el=()=>({style:{},classList:{toggle(){},add(){},remove(){},contains:()=>false},setAttribute(){},appendChild(){},querySelector:()=>el(),querySelectorAll:()=>[1,2,3,4,5].map(el),animate:()=>({cancel(){}})});
const steps=[0,1,2,3,4,5].map(i=>({n:'s'+i,lv:1,mp:10,cd:10,steps:i===1?3:0}));
const sb={console,Math,JSON,Object,Array,Number,String,performance:{now:()=>now},setInterval(){},clearTimeout(){},setTimeout:(f,ms)=>timers.push([now+ms,f]),localStorage:{getItem:()=>null,setItem(){}},document:{createElement:el,head:{appendChild(){}}},
 D:{zone:1},P:{cls:'sword',dir:'r',x:0,y:0,mp:10,dead:false},BAL:{mp:100,hp:100},CS:{cd:[0,0,0,0,0,0],step:0},CSKILLS:{sword:steps,none:steps.slice(0,3)},DIRV:{r:[1,0]},VXB:{CLSC:{sword:'1,2,3',none:'1,1,1'},add(){}},EV:{SKILL_CAST:'SKILL_CAST'},
 EventBus:{on:(e,f)=>evs[e]=f,emit:(e,d)=>emitted.push([e,d])},SKSND209:{play:()=>true,ready:()=>true,has:()=>true,load:async()=>1},sks:()=>true,pvpOn8:()=>pvp,isRng:()=>false,enemies:()=>[{x:20,y:0}],eachIn:(x,y,r,f)=>f({x,y}),hurtE:(e,m)=>hits.push(m),castBanner:t=>banners.push(t),dmgTxt(){},tone(){},sfx(){},shake(){},feedback(){},say(){},skillIcon:()=>'',skOwned:()=>true,bought56:()=>true,barOf:()=>[0,1,2,3,4,5],SBTN:[el(),el()],uiCls(){},uiTxt(){},gid:()=>el(),cskMp:s=>s.mp,atkId:0,PAUSED:false};
sb.window=sb;vm.createContext(sb);vm.runInContext(rd('205-combo-chain.js')+';this.C=COMBO205',sb);const C=sb.C;
const run=()=>{for(const t of timers.splice(0))if(t[0]<=now+2000)t[1]()},cast=(i,step=0)=>{sb.CS.step=step;sb.CS.cd[i]=10;C.cast({i});now+=400};
/* 1) ต่อท่าเพิ่มทีละ 1 และแรงขึ้น สูงสุดไม่เกินเพดาน */
cast(3);assert.equal(C.n,1);assert.equal(C.dmg(),0,'ท่าแรกยังไม่มีโบนัส');cast(1,1);cast(1,2);assert.equal(C.n,3);assert.ok(Math.abs(C.dmg()-3*C.PER)<1e-9);assert.ok(sb.CS.cd[3]<10,'ตั้งแต่ท่าที่ 3 สกิลอื่นคูลดาวน์ลด');
cast(1,0);assert.equal(banners.length,0,'3 แล้ว 1 ยังไม่เป็นสูตร');cast(0);assert.equal(banners.at(-1),'ราชสีห์ทะยาน');assert.ok(C.fin,'ครบ 5 ท่าแล้วท่าปิดพร้อม');run();assert.ok(hits.length>0,'สูตรคอมโบต้องมีคลื่นปิดท่า');
/* 2) ท่าปิดใช้ได้ครั้งเดียว แล้วเริ่มนับใหม่ */
hits=[];C.finish();assert.equal(C.n,0);assert.equal(C.fin,false);run();assert.equal(hits.length,1);assert.ok(hits[0]>2);C.finish();run();assert.equal(hits.length,1);assert.ok(emitted.some(e=>e[0]==='COMBO_FINISH')&&emitted.some(e=>e[0]==='COMBO_NAMED'));
/* 3) สูตรยาวชนะสูตรสั้น · เกินเวลา = เริ่มใหม่ */
now+=9000;cast(0);cast(1,1);cast(1,2);cast(1,0);assert.equal(banners.at(-1),'คลื่นดาบปฐพี');now+=9000;assert.equal(C.live(),false);cast(0);assert.equal(C.n,1);
/* 4) เปลี่ยนฉาก = เริ่มใหม่ · PvP ไม่มีผลเลย */
sb.D={zone:2};cast(3);assert.equal(C.n,1);pvp=true;const n=C.n;cast(1,1);assert.equal(C.n,n);assert.equal(C.dmg(),0);pvp=false;
/* 5) เกมบอกท่าถัดไปของสูตร */
now+=9000;C.reset();sb.CS.cd=[0,0,0,0,0,0];sb.CS.step=0;assert.ok([3,0].includes(C.next()),'ต้องแนะนำท่าเปิด');cast(3);assert.equal(C.next(),0,'ทุกสกิลพร้อม ต้องพาไปสูตรใหญ่ 3-0-5');sb.CS.cd[5]=9;assert.equal(C.next(),1,'ท่า 5 ยังไม่พร้อม ต้องพาไปสูตร 3-1-0');
/* 6) ทุกอาชีพมีสูตร ใช้สกิลที่มีจริง และไม่ซ้ำชื่อ */
const cls=['sword','mage','archer','ninja','sniper','paladin','cleric','necro','monk','dragoon','summoner'];for(const c of cls){assert.equal(C.RC[c].length,3,c);for(const [s] of C.RC[c])assert.ok(s.every(i=>i>=0&&i<6)&&new Set(s).size===s.length,c)}const nm=Object.values(C.RC).flat().map(q=>q[1]);assert.equal(new Set(nm).size,nm.length,'ชื่อคอมโบซ้ำ');
/* 7) จุดต่อกับเกม: ดาเมจ ท่าปิด การ์ดในหน้าสกิล และการจองปุ่ม */
const f31=rd('031-core.js');assert.ok(/function atkMul\(\)\{[^}]*COMBO205\.dmg\(\)/.test(f31)&&f31.includes('COMBO205.finish()')&&f31.includes('COMBO205.card()'));assert.ok(rd('032-fix1.js').includes('window.SKLOCK32')&&rd('123-fix91.js').includes('SKLOCK32.until'));
const wrap=fs.readdirSync(J).filter(f=>/^20[4-9]-/.test(f)&&/useSkill\s*=\s*function/.test(rd(f)));assert.deepEqual(wrap,[],'ห้ามห่อ useSkill เพิ่ม');
console.log('COMBO CHAIN PASS · สูตร '+nm.length+' แบบ');
