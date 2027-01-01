// ===== v2.1 : 6 ระดับ หิน→เหล็ก→ทองแดง→เงิน→ทอง→เพชร · ชุดอัศวินทรงเดียวกันทุกระดับ (เปลี่ยนแค่วัสดุ/สี) =====
// ภาพไอคอน (ร้าน/กระเป๋า/ช่องลัด/ในมือ) และชุดที่สวมบนตัวละคร ใช้ชุดสีเดียวกันและทรงเดียวกัน
const TIERS=[
 {k:'stone',  hi:'#d9dbe0',mid:'#9a9da5',lo:'#5c5f67',dk:'#2b2d33',gl:'#aab4c0',gd:'#6e727b',gr:'#5a3b22',pm:'#8a8d96',cloth:'#8a8d95',pants:'#666a72',tr:'rgba(200,205,215,.5)'},
 {k:'iron',   hi:'#f2f5fa',mid:'#aab4c5',lo:'#5d6779',dk:'#262b38',gl:'#c8d6ee',gd:'#7a8090',gr:'#2a1e14',pm:'#9aa3b5',cloth:'#8a909c',pants:'#5e6470',tr:'rgba(200,215,240,.55)'},
 {k:'copper', hi:'#ffd9b0',mid:'#d98443',lo:'#7a3b16',dk:'#3a1a08',gl:'#e0803a',gd:'#a0612f',gr:'#2a1608',pm:'#f0a56a',cloth:'#c0743a',pants:'#8a4f26',tr:'rgba(240,140,70,.55)'},
 {k:'silver', hi:'#ffffff',mid:'#cfd7e6',lo:'#7d869b',dk:'#30364a',gl:'#d6e2ff',gd:'#b8c0d0',gr:'#22242c',pm:'#eaf0ff',cloth:'#c8d0e0',pants:'#8f98ab',tr:'rgba(225,235,255,.55)'},
 {k:'gold',   hi:'#fff6b8',mid:'#f2c230',lo:'#9a6f0e',dk:'#4a3406',gl:'#ffd23a',gd:'#d6a82a',gr:'#2a1d08',pm:'#ffd23a',cloth:'#f2c230',pants:'#b8901e',tr:'rgba(255,215,70,.55)'},
 {k:'diamond',hi:'#e6fbff',mid:'#5ec8ff',lo:'#1f5fc4',dk:'#0e2a5c',gl:'#2f8bff',gd:'#7fb8ee',gr:'#10182c',pm:'#5db0ff',cloth:'#5ec8ff',pants:'#2f7fd6',tr:'rgba(90,170,255,.55)'}];
const KINDS={sword:'ดาบ',axe:'ขวาน',pick:'ที่ขุดแร่',helm:'หมวก',chest:'เสื้อเกราะ',pants:'กางเกง',arm:'เกราะแขน',neck:'สร้อย',ring:'แหวน'};
const TNAMES=['หินธรรมดา','เหล็ก','ทองแดง','เงิน','ทอง','เพชร'];
const SWATK=[0,2,3,5,8,12],ADEF={helm:[1,2,3,4,5,7],chest:[2,3,5,6,8,11],pants:[1,2,3,4,5,7],arm:[1,1,2,3,4,6]},NECKHP=[6,12,20,30,45,70],RINGATK=[0,1,2,3,4,6];
const MATKEY=['ingSt','ingot','ingCu','ingAg','ingAu','ingDm'],MATN=['แท่งหิน','แท่งเหล็ก','แท่งทองแดง','แท่งเงิน','แท่งทอง','แท่งเพชร'];
const RECIPE={sword:{m:3,wood:1},axe:{m:3,wood:2},pick:{m:3,wood:2},helm:{m:3,wood:0},chest:{m:5,wood:0},pants:{m:4,wood:0},arm:{m:3,wood:0},neck:{m:2,wood:0},ring:{m:1,wood:0}};
const RMULT=[1,1,1,1,1,1];
const need_m=(k,t)=>RECIPE[k].m*RMULT[t];
const BESTORE=['เหล็ก','ทองแดง','เงิน','ทอง','เพชร','เพชร'];
const ITEMS={},GEAR={},ENH={};
for(let t=0;t<6;t++)for(const k in KINDS){const tool=k==='sword'||k==='axe'||k==='pick',id=k+t;
 ITEMS[id]={id,kind:k,tier:t,tool,name:KINDS[k]+TNAMES[t],
  stat:k==='sword'?'โจมตี +'+SWATK[t]:k==='axe'?'ตัดไม้แรงขึ้น (ตีต้นไม้ '+(1+(t>>1))+' หน่วย/ที)':k==='pick'?'ขุดแร่ได้ถึงแร่'+BESTORE[t]+' · แรงขุด '+(1+(t>>1)):k==='neck'?'เลือดสูงสุด +'+NECKHP[t]:k==='ring'?'โจมตี +'+RINGATK[t]:'ป้องกัน +'+ADEF[k][t]}}
Object.assign(inv,{stone:0,iron:0,copper:0,silver:0,gold:0,ingSt:0,ingCu:0,ingAg:0,ingAu:0,ingDm:0,coal:0,bread:0,apple:0});
Object.assign(P,{tier:{sword:0,axe:0,pick:0},armor:{sword:null,helm:null,chest:null,pants:null,arm:null,neck:null,ring:null},draw:false,bagLv:0,fa:100,hu:100,sp:0,stats:{str:0,vit:0,int:0,agi:0,end:0}});
const DROPMAP={gem:'ore'};
// ชุดเริ่มต้นสำหรับทดสอบ (ดาบ/ขวาน/ที่ขุดแร่หินธรรมดา) · เปิดเกมจริงให้ใส่ ?real=1 ท้าย URL → ตัวละครไม่มีอะไรเลย
const TESTKIT=/[?&]devtest=1(&|$)/.test(location.search);
if(TESTKIT){P.armor.sword='sword0';GEAR.axe0=1;GEAR.pick0=1}
const syncSword=()=>{P.tier.sword=P.armor.sword?ITEMS[P.armor.sword].tier:0};
const ringAtk=()=>{const id=P.armor.ring;return id?RINGATK[ITEMS[id].tier]+(window.enhX7?enhX7(id):0)+(window.AWK211?AWK211.add(id):0):0},neckHp=()=>{const id=P.armor.neck;return id?NECKHP[ITEMS[id].tier]+(window.enhX7?enhX7(id):0)+(window.AWK211?AWK211.add(id):0):0};
const armorDef=()=>{let d=0;for(const k of ['helm','chest','pants','arm']){const id=P.armor[k];if(id){const it=ITEMS[id];d+=ADEF[k][it.tier]+(window.enhDef?enhDef(ENH[id]||0):(ENH[id]||0)>>1)+(window.AWK211?AWK211.add(id):0)}}return d};/* AWK211 = ปลุกพลัง (211) */
const PICKDMG=()=>1+(P.tier.pick>>1)+(window.enhT7?enhT7('pick'):0),AXEDMG=()=>1+(P.tier.axe>>1)+(window.enhT7?enhT7('axe'):0);
function EQCOL(){const a=P.armor,ch=a.chest&&ITEMS[a.chest],pa=a.pants&&ITEMS[a.pants];
 return{BLK:pa?TIERS[pa.tier].pants:'#14141a',LEG2:pa?TIERS[pa.tier].lo:'#0b0b10',TOP:ch?TIERS[ch.tier].cloth:'#262631',COLLAR:ch?TIERS[ch.tier].lo:'#0b0b10',HAIR:'#14141a'}}
/* ภาพชุดบนตัว: 024-hero-art (HEROART) เจ้าของเดียว · ชุดแฟชั่นวางทับด้วย fashBody / fashHat / fashCuff (042, 049) */
/* อาวุธบนหลังทุกชนิดทุกทิศ: back145 ใน 172 */
function backSword(x,by,side,f,d){if(window.Grip145)Grip145.back(x,by,side,f,d)}
/* รูปอาวุธ/เครื่องมือตั้งตรง (46x46 หน่วย มือกำที่ 23,36): 024-hero-art */
function toolIcon(type,tier){return HEROART.tool(type,tier)}

// ✨ ประกายวิบวับบนชุด/อาวุธระดับเงินขึ้นไป (เฉพาะของหายาก) — ยิ่งระดับสูงยิ่งแวววาวและถี่
function eqGlitter(x,by,d,f){const L=[];
 for(const k of ['helm','chest','pants','arm','neck','ring']){const id=P.armor[k];if(id&&ITEMS[id]&&ITEMS[id].tier>=3&&((ENH&&ENH[id])|0)>=3)L.push([ITEMS[id].tier,k])} /* fix127: ชุดที่ยังไม่ตีบวก (+0–2) ไม่วิบวับ */
 const tt=P.tier[P.tool],sw=P.armor&&P.armor.sword;if(tt>=3&&sw&&((ENH&&ENH[sw])|0)>=3)L.push([tt,'tool']);if(!L.length)return;
 const hx=d==='d'?-12:d==='u'?12:f*9;
 const A={helm:[[-6,-50],[6,-45],[0,-55],[-8,-42]],chest:[[-10,-30],[10,-29],[0,-22],[-4,-17],[5,-26]],pants:[[-4,-8],[4,-6],[-3,-3],[5,-10]],tool:[[hx,-36],[hx+2,-27],[hx-1,-45],[hx,-19]],arm:[[-14,-19],[14,-19],[-13,-24]],neck:[[0,-26],[1,-21]],ring:[[11,-13]]};
 const T0=performance.now()/1000;ctx.save();ctx.globalCompositeOperation='lighter';
 const dens=L.length>2?.34:.5;/* fix127: ประกายน้อยลง ไม่บังตัวละคร */
 for(const [tier0,k] of L){const Q=TIERS[tier0]||TIERS[5],pts=A[k],tier=Math.min(5,tier0);/* fix127: ขนาด/ความถี่ไม่เกินระดับเพชร — ชุดบอสเคยประกายใหญ่จนบังตัว */
  pts.forEach(([ax,ay],j)=>{if(dens<.4?j%3:j%2)return;const per=1.5+hash(j,tier)*1.3-(tier-3)*.18,ph=((T0+hash(j+3,tier*7)*9)/per)%1,a=Math.pow(Math.max(0,Math.sin(ph*Math.PI*1.25)),7);if(a<.06)return;
   const r=(.7+(Math.min(tier,4)-2)*.2)*(.45+a*.6),px=x+ax,py=by+ay;
   const g=ctx.createRadialGradient(px,py,0,px,py,r*2);g.addColorStop(0,'rgba(255,255,255,'+(.5*a)+')');g.addColorStop(1,'rgba(255,255,255,0)');
   ctx.fillStyle=g;ctx.fillRect(px-r*2,py-r*2,r*4,r*4);
   ctx.fillStyle='rgba(255,255,255,'+a+')';ctx.beginPath();ctx.moveTo(px,py-r*2.2);ctx.lineTo(px+r*.3,py-r*.3);ctx.lineTo(px+r*2.2,py);ctx.lineTo(px+r*.3,py+r*.3);ctx.lineTo(px,py+r*2.2);ctx.lineTo(px-r*.3,py+r*.3);ctx.lineTo(px-r*2.2,py);ctx.lineTo(px-r*.3,py-r*.3);ctx.closePath();ctx.fill();
   if(tier>=4){ctx.fillStyle=Q.gl.startsWith('#')?Q.gl:'#fff';ctx.globalAlpha=.55*a;ctx.beginPath();ctx.arc(px,py,r*.9,0,7);ctx.fill();ctx.globalAlpha=1}})}
 ctx.restore()}

// ================= น้ำหนักแบก · ช่องกระเป๋า =================
const WT={wood:.8,coal:.4,stone:1.2,iron:1.5,copper:1.5,silver:1.6,gold:2,ore:.4,ingSt:2,ingot:2.4,ingCu:2.2,ingAg:2.4,ingAu:3.5,ingDm:1,gel:.2,bottle:.3,hpp:.4,mpp:.4,bread:.3,apple:.2,scroll:.1};
const GWB={sword:2,axe:2.4,pick:2.4,helm:2,chest:5,pants:3,arm:1.5,neck:.3,ring:.1},GWT=[1.3,1.1,1,.95,1.2,.6];
const gearW=id=>{const it=ITEMS[id];return Math.round(GWB[it.kind]*GWT[it.tier]*10)/10};
const BAGSLOT=[20,26,32,40],BAGCAP=[40,55,70,90];
const bagSlotsMax=()=>BAGSLOT[P.bagLv|0],bagCapMax=()=>BAGCAP[P.bagLv|0]+P.stats.str*2+P.stats.end;
function bagCells(){const L=[];if(P.armor.sword)L.push({t:'gear',k:P.armor.sword,n:1,eq:1});for(const id of Object.keys(GEAR).sort())for(let q=0;q<GEAR[id];q++)L.push({t:'gear',k:id,n:1});
 for(const k of INVORDER){if(k==='coin')continue;let n=inv[k]||0;while(n>0){const m=Math.min(99,n);L.push({t:'mat',k,n:m});n-=m}}return L}
function bagWeight(){let w=0;const g=id=>{let v=NaN;try{v=ITEMS[id]?gearW(id):NaN}catch(e){}return Number.isFinite(v)?v:1};for(const k in WT){const v=(inv[k]||0)*WT[k];if(Number.isFinite(v))w+=v}for(const id in GEAR){const n=+GEAR[id]||0;w+=n*g(id)}for(const k in P.armor)if(P.armor[k])w+=g(P.armor[k]);return Math.round(w*10)/10}
window.bagWeight=bagWeight;
function canTake(k){if(k==='coin')return true;if(bagWeight()+(WT[k]||0)>bagCapMax())return 'weight';if((inv[k]||0)%99!==0)return true;return bagCells().length<bagSlotsMax()?true:'slot'}
function canTakeGear(id){if(bagWeight()+gearW(id)>bagCapMax())return 'weight';return bagCells().length<bagSlotsMax()?true:'slot'}
let _ctMsg=0;function noRoom(why){const n=performance.now();if(n-_ctMsg>1500){_ctMsg=n;say(why==='weight'?'⚖️ แบกหนักเกินไป — ขายหรือทิ้งของก่อน':'🎒 กระเป๋าเต็ม — ขายของหรือซื้อกระเป๋าใหญ่ขึ้น (ร้านชำป้าแดง)');sfx('thud')}}
let CARRY_SPD=1;setInterval(()=>{const w=bagWeight(),m=bagCapMax();CARRY_SPD=w<=m?1:Math.max(.5,1-(w-m)/m*1.2)},250);

// ---- แร่ในแมพ: หินธรรมดา · ทองแดง · เงิน · ทอง · เพชรใช้สไปรต์ assets/ores/diamond.png ----
const OREK={
 stone:{n:'หินธรรมดา',req:0,hp:6,drop:'stone',cnt:[1,2],xp:2,fx:'190,195,205'},
 iron:{n:'แร่เหล็ก',req:0,hp:7,drop:'iron',cnt:[1,2],xp:3,fx:'200,150,120'},
 copper:{n:'แร่ทองแดง',req:1,hp:8,drop:'copper',cnt:[1,2],xp:4,fx:'240,150,80'},
 silver:{n:'แร่เงิน',req:2,hp:10,drop:'silver',cnt:[1,2],xp:7,fx:'225,235,255'},
 gold:{n:'แร่ทอง',req:3,hp:12,drop:'gold',cnt:[1,2],xp:12,fx:'255,215,80'},
 diamond:{n:'แร่เพชร',req:4,hp:14,drop:'gem',cnt:[2,3],xp:20,fx:'170,235,255'}};
function paintOre(k,kind,size){const Q={copper:TIERS[2],silver:TIERS[3],gold:TIERS[4],diamond:TIERS[5]}[kind];k.save();k.scale(size/42,size/42);k.lineJoin='round';
 k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(21,36,15,4,0,0,7);k.fill();
 const g=k.createLinearGradient(0,8,0,38);g.addColorStop(0,'#9a9da6');g.addColorStop(.55,'#6b6e77');g.addColorStop(1,'#43454c');
 k.fillStyle=g;k.strokeStyle='#1f2025';k.lineWidth=1.4;
 k.beginPath();k.moveTo(4,35);k.lineTo(3,24);k.lineTo(9,13);k.lineTo(19,7);k.lineTo(30,9);k.lineTo(38,19);k.lineTo(39,34);k.quadraticCurveTo(21,40,4,35);k.closePath();k.fill();k.stroke();
 k.fillStyle='rgba(255,255,255,.10)';k.beginPath();k.moveTo(9,13);k.lineTo(19,7);k.lineTo(21,20);k.lineTo(8,24);k.closePath();k.fill();
 k.fillStyle='rgba(0,0,10,.18)';k.beginPath();k.moveTo(30,9);k.lineTo(38,19);k.lineTo(39,34);k.lineTo(26,32);k.closePath();k.fill();
 if(Q){if(kind==='gold'){k.shadowColor=Q.gl;k.shadowBlur=5}
  for(const [x,y,w,h] of [[12,24,6,10],[22,17,7,14],[31,27,5,9],[16,32,5,6],[27,15,4,7]]){const gg=k.createLinearGradient(x-w/2,y,x+w/2,y+h);gg.addColorStop(0,Q.hi);gg.addColorStop(1,Q.mid);k.fillStyle=gg;k.strokeStyle=Q.lo;k.lineWidth=1;
   k.beginPath();k.moveTo(x,y+h);k.lineTo(x-w/2,y+h*.45);k.lineTo(x-w*.15,y);k.lineTo(x+w/2,y+h*.4);k.closePath();k.fill();k.stroke()}k.shadowBlur=0}
 else if(kind==='iron'){k.strokeStyle='rgba(15,15,20,.5)';k.lineWidth=1;k.beginPath();k.moveTo(14,12);k.lineTo(17,20);k.lineTo(13,27);k.stroke();
  for(const [x,y,w,h] of [[11,23,7,11],[23,17,8,15],[32,27,6,9],[17,32,6,6],[28,14,4,7]]){const gg=k.createLinearGradient(x-w/2,y,x+w/2,y+h);gg.addColorStop(0,'#c98a5a');gg.addColorStop(.5,'#8a4f2a');gg.addColorStop(1,'#4a2a18');k.fillStyle=gg;k.strokeStyle='#2a1810';k.lineWidth=1;
   k.beginPath();k.moveTo(x,y+h);k.lineTo(x-w/2,y+h*.45);k.lineTo(x-w*.15,y);k.lineTo(x+w/2,y+h*.4);k.closePath();k.fill();k.stroke();k.fillStyle='rgba(255,255,255,.35)';k.fillRect(x-w*.2,y+1,1.6,h*.4)}
  k.fillStyle='rgba(60,60,70,.55)';k.beginPath();k.arc(36,22,2,0,7);k.arc(8,30,1.8,0,7);k.fill()}
 else{k.strokeStyle='rgba(15,15,20,.55)';k.lineWidth=1;k.beginPath();k.moveTo(14,12);k.lineTo(17,20);k.lineTo(13,27);k.moveTo(29,13);k.lineTo(26,22);k.lineTo(31,30);k.stroke();
  k.fillStyle='rgba(120,160,100,.55)';k.beginPath();k.arc(10,32,3,0,7);k.arc(35,31,2.6,0,7);k.fill()}
 k.restore()}
// ---- ไอคอนวัสดุในกระเป๋า ----
function paintIngot(k,t){const Q=TIERS[t],g=k.createLinearGradient(8,20,40,36);g.addColorStop(0,Q.hi);g.addColorStop(.5,Q.mid);g.addColorStop(1,Q.lo);k.lineJoin='round';
 k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,38,17,4,0,0,7);k.fill();
 if(t>=4){k.shadowColor=Q.gl;k.shadowBlur=5}
 k.fillStyle=g;k.strokeStyle='#1d222c';k.lineWidth=1.6;k.beginPath();k.moveTo(6,35);k.lineTo(13,19);k.lineTo(36,19);k.lineTo(43,35);k.closePath();k.fill();k.stroke();k.shadowBlur=0;
 k.fillStyle=Q.hi;k.beginPath();k.moveTo(13,19);k.lineTo(36,19);k.lineTo(34,24);k.lineTo(15,24);k.closePath();k.fill();
 k.fillStyle='rgba(255,255,255,.5)';k.fillRect(16,26,9,2)}
function matIcon(key){const c=document.createElement('canvas');c.width=c.height=48;const k=c.getContext('2d',{willReadFrequently:true});k.lineJoin='round';
 const ING={ingSt:0,ingot:1,ingCu:2,ingAg:3,ingAu:4,ingDm:5};
 if(key==='stone'||key==='iron'||key==='copper'||key==='silver'||key==='gold'){const im=OREIMGS[key];if(im&&im.complete&&im.naturalWidth)k.drawImage(im,0,0,48,48);else paintOre(k,key,48)}
 else if(key==='ore')k.drawImage(gemIcon(),0,0,48,48);
 else if(key in ING)paintIngot(k,ING[key]);
 else if(key==='wood'){k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,38,17,4,0,0,7);k.fill();
  const g=k.createLinearGradient(0,14,0,34);g.addColorStop(0,'#a8744a');g.addColorStop(1,'#5a3a1e');k.fillStyle=g;k.strokeStyle='#2a1808';k.lineWidth=1.5;
  k.beginPath();k.moveTo(9,16);k.lineTo(36,16);k.lineTo(36,34);k.lineTo(9,34);k.closePath();k.fill();k.stroke();
  k.strokeStyle='rgba(40,20,8,.45)';k.lineWidth=1;for(const y of [21,26,30]){k.beginPath();k.moveTo(10,y);k.lineTo(35,y);k.stroke()}
  k.fillStyle='#d9b27a';k.beginPath();k.ellipse(36,25,6,9,0,0,7);k.fill();k.strokeStyle='#2a1808';k.lineWidth=1.4;k.stroke();
  k.strokeStyle='#a97c4a';k.lineWidth=1;for(const r of [2.2,4.6]){k.beginPath();k.ellipse(36,25,r*.7,r*1.5,0,0,7);k.stroke()}}
 else if(key==='gel'){const g=k.createRadialGradient(19,18,2,24,28,18);g.addColorStop(0,'#d6eeff');g.addColorStop(.5,'#4aa8ff');g.addColorStop(1,'#2a5fc4');k.fillStyle=g;k.strokeStyle='#0f2d6e';k.lineWidth=1.6;
  k.beginPath();k.moveTo(8,36);k.bezierCurveTo(5,22,16,10,24,10);k.bezierCurveTo(32,10,43,22,40,36);k.quadraticCurveTo(24,41,8,36);k.fill();k.stroke();
  k.fillStyle='rgba(255,255,255,.7)';k.beginPath();k.ellipse(17,20,4,2.5,-.5,0,7);k.fill()}
 else if(key==='coin'){const g=k.createRadialGradient(19,18,2,24,24,18);g.addColorStop(0,'#fff3a0');g.addColorStop(1,'#d9a21a');k.fillStyle=g;k.strokeStyle='#8a5a0a';k.lineWidth=1.8;k.beginPath();k.arc(24,24,16,0,7);k.fill();k.stroke();
  k.strokeStyle='#a8741a';k.lineWidth=1.4;k.beginPath();k.arc(24,24,11,0,7);k.stroke();k.fillStyle='#a8741a';k.fillRect(22,16,4,16)}
 else if(key==='scroll')return scrollIcon(48);
 else if(key==='hpp'||key==='mpp'||key==='bottle'){k.save();IT.bottle(k,24,42,1.5,0,key==='hpp'?'#ff5c7a':key==='mpp'?'#4fd6ff':'rgba(0,0,0,0)',key==='bottle'?1:0);k.restore()}
 else if(key==='coal'){k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,39,17,4,0,0,7);k.fill();
  for(const [x,y,s,r] of [[14,30,10,.1],[27,27,12,-.2],[20,19,9,.3],[32,35,8,.5]]){k.save();k.translate(x,y);k.rotate(r);const g=k.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'#4a4a52');g.addColorStop(.5,'#1e1e24');g.addColorStop(1,'#0a0a0e');k.fillStyle=g;k.strokeStyle='#000';k.lineWidth=1.3;
   k.beginPath();k.moveTo(-s*.9,s*.3);k.lineTo(-s*.55,-s*.7);k.lineTo(s*.2,-s*.95);k.lineTo(s*.95,-s*.2);k.lineTo(s*.7,s*.7);k.lineTo(-s*.2,s*.85);k.closePath();k.fill();k.stroke();
   k.fillStyle='rgba(255,255,255,.22)';k.fillRect(-s*.4,-s*.6,s*.5,2);k.fillStyle='rgba(255,110,40,.55)';k.fillRect(s*.1,s*.1,2.2,2.2);k.restore()}}
 else if(key==='bread'){k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,36,16,4,0,0,7);k.fill();const g=k.createLinearGradient(0,16,0,36);g.addColorStop(0,'#e8b068');g.addColorStop(1,'#a8672a');k.fillStyle=g;k.strokeStyle='#5a3410';k.lineWidth=1.6;
  k.beginPath();k.ellipse(24,27,17,10,0,0,7);k.fill();k.stroke();k.strokeStyle='rgba(90,52,16,.6)';k.lineWidth=1.4;for(const x of [15,22,29]){k.beginPath();k.moveTo(x,20);k.lineTo(x+4,31);k.stroke()}}
 else if(key==='apple'){k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,38,12,3.5,0,0,7);k.fill();const g=k.createRadialGradient(19,22,2,24,27,15);g.addColorStop(0,'#ff8a7a');g.addColorStop(1,'#b3231f');k.fillStyle=g;k.strokeStyle='#5a0f0c';k.lineWidth=1.5;
  k.beginPath();k.moveTo(24,16);k.bezierCurveTo(16,11,7,17,9,28);k.bezierCurveTo(11,38,20,40,24,37);k.bezierCurveTo(28,40,37,38,39,28);k.bezierCurveTo(41,17,32,11,24,16);k.fill();k.stroke();
  k.strokeStyle='#5a3a1e';k.lineWidth=2;k.beginPath();k.moveTo(24,16);k.lineTo(26,8);k.stroke();k.fillStyle='#4fae3a';k.beginPath();k.ellipse(31,10,5,2.6,-.4,0,7);k.fill()}
 else if(key==='soup'){k.fillStyle='rgba(0,0,0,.25)';k.beginPath();k.ellipse(24,38,16,4,0,0,7);k.fill();const g=k.createLinearGradient(0,24,0,38);g.addColorStop(0,'#c9b07a');g.addColorStop(1,'#8a6a3a');k.fillStyle=g;k.strokeStyle='#4a3010';k.lineWidth=1.6;
  k.beginPath();k.moveTo(8,25);k.lineTo(40,25);k.quadraticCurveTo(38,38,24,38);k.quadraticCurveTo(10,38,8,25);k.closePath();k.fill();k.stroke();
  k.fillStyle='#d9a45a';k.beginPath();k.ellipse(24,25,16,4,0,0,7);k.fill();k.stroke();k.strokeStyle='rgba(255,255,255,.5)';k.lineWidth=1.4;for(const x of [18,24,30]){k.beginPath();k.moveTo(x,20);k.quadraticCurveTo(x+3,15,x,10);k.stroke()}}
 return c}

function oreKind(x,y){const p=x/W,h=hash(x*2.1+7,y*3.3+1),w=[.5*(1-p)+.1,.26,.26,.1+.12*p,.03+.2*p,.005+.17*p*p],s=w.reduce((a,b)=>a+b,0);let r=h*s;
 const K=['stone','iron','copper','silver','gold','diamond'];for(let i=0;i<6;i++){if(r<w[i])return K[i];r-=w[i]}return 'stone'}
