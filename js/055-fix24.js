// fix24.js (v4.32) — ข้อ 68 ส่วนที่ 1: เลเวลสูงสุด 150 · แมพใหม่ 2 แมพ (Lv.100–150) · เซ็ตใหม่ระดับ 10–11 · วัตถุดิบใหม่
// =====================================================================
CROWN.push({lv:100,n:'เพชรรุ้ง',a:'#e8fbff',b:'#7ad8ff',c:'#2a4a8a',gem:'#ff7ad8'},{lv:130,n:'เทพ',a:'#fffbe0',b:'#ff9ad8',c:'#5a1a6a',gem:'#7affd8'});
// ---------- วัตถุดิบใหม่ ----------
const MAT24={woodH:['ไม้สวรรค์','ตัดได้ใน "ทุ่งเมฆสวรรค์" · ทำด้ามอาวุธระดับสวรรค์','#f4f0d8','#ffe08a','wood'],
 woodG:['ไม้ทวยเทพ','ตัดได้ใน "บัลลังก์ทวยเทพ" · ทำด้ามอาวุธระดับเทพ','#3a2a5a','#ff9ad8','wood'],
 starc:['ผลึกดารา','ดรอปจากมอนใน "ทุ่งเมฆสวรรค์"','#fffbe0','#7ad8ff','gem'],
 godc:['แก่นทวยเทพ','ดรอปจากมอนใน "บัลลังก์ทวยเทพ"','#ffe8f8','#c84aff','gem']};
for(const k in MAT24){MAPMAT14[k]=MAT24[k];INVMETA[k]=[MAT24[k][0],MAT24[k][1]];if(!INVORDER.includes(k))INVORDER.splice(INVORDER.indexOf('ingSt'),0,k);WT[k]=k.startsWith('wood')?.6:.2;if(inv[k]===undefined)inv[k]=0;}
// ---------- ต้นไม้ใหม่ ----------
OREK.treeH={n:'ต้นไม้สวรรค์',req:4,hp:20,drop:'woodH',cnt:[1,3],xp:40,fx:'255,240,180',tree:1};
OREK.treeG={n:'ต้นไม้ทวยเทพ',req:5,hp:24,drop:'woodG',cnt:[1,3],xp:60,fx:'255,150,230',tree:1};
TREEPAL15.treeH=['#e8e0c0','#fff6d8','#ffe08a','rgba(255,240,170,.4)'];TREEPAL15.treeG=['#3a2a5a','#c84aff','#ff9ad8','rgba(255,150,230,.45)'];
// ---------- แมพใหม่ (ธรรมชาติ) ----------
NAT16.heaven={g:[[214,226,236],[226,236,244],[196,210,226],[240,244,250]],path:'#e8d8a8',pathD:'#c8b888',liq:['#9ad8ff','#6ab8f0','#ffffff'],shore:'#ffffff',forest:.58,rockMix:.25,river:1,ponds:3,lava:0,
 spr:'heaven',dec:'heaven'};
NAT16.throne={g:[[52,40,70],[64,48,84],[40,30,58],[80,60,100]],path:'#8a6ab8',pathD:'#5a4088',liq:['#ff7ad8','#a03ab8','#ffe0ff'],shore:'#2a1a40',forest:.58,rockMix:.4,river:1,ponds:3,lava:1,
 spr:'throne',dec:'shadow'};
// ของประดับพื้นสวรรค์: ก้อนเมฆ ดอกไม้ขาว ขนนก
{const _np=natPaint16;natPaint16=function(Zm,R,S){if(S.dec!=='heaven')return _np(Zm,R,S);const S2=Object.assign({},S,{dec:'mist'});_np(Zm,R,S2);try{const k=Zm.cv.getContext('2d');
  for(let i=0;i<70;i++){const [x,y]=Zm.floor[Math.floor(R()*Zm.floor.length)],px=x*T+R()*T,py=y*T+R()*T;k.fillStyle='rgba(255,255,255,.55)';for(let j=0;j<4;j++){k.beginPath();k.arc(px+j*7-10,py+(j%2)*3,6+R()*4,0,7);k.fill()}}
  for(let i=0;i<60;i++){const [x,y]=Zm.floor[Math.floor(R()*Zm.floor.length)],px=x*T+R()*T,py=y*T+R()*T;k.strokeStyle='rgba(255,240,180,.8)';k.lineWidth=1;k.beginPath();k.moveTo(px,py);k.quadraticCurveTo(px+4,py-6,px+2,py-12);k.stroke()}
  k.fillStyle='rgba(255,250,220,.08)';for(let i=0;i<30;i++){k.beginPath();k.ellipse(R()*Zm.cv.width,R()*Zm.cv.height,90+R()*80,20+R()*20,0,0,7);k.fill()}}catch(e){}}}
const NZ24=[
 {id:'heaven',n:'ทุ่งเมฆสวรรค์',e:'☁️',lv:[100,125],gateIn:NZI15.shadow,ulv:100,ores:[['treeH',.75],['treeS',.25]],raw:'woodH',ing:'starc',amb:'mote',dark:0,
  pal:{fl:['#d8e4ee','#cfdce8','#c4d4e2'],top:'#a8bccc',face:'#7a8ea0',edge:'#4a5a6a',ac:'#fff6c0',vd:'#e8f0f8'},
  mobs:[['wisp','ภูตเมฆา',['#ffffff','#9ad8ff','#fff6c0']],['wolf','สิงห์ขาวสวรรค์',['#f4f0e0','#c8b888','#ffd23a']],['dragon','วิหคเทวะ',['#fff6d8','#e8c060','#ffffff']]],
  boss:{f:'dragon',n:'ราชันมังกรสวรรค์',lv:130,c:['#ffffff','#e8c060','#7ad8ff']}},
 {id:'throne',n:'บัลลังก์ทวยเทพ',e:'🌌',lv:[125,150],gateIn:-2,ulv:125,ores:[['treeG',.75],['treeH',.25]],raw:'woodG',ing:'godc',amb:'mote',dark:1,
  pal:{fl:['#40305a','#3a2a52','#34264a'],top:'#2a1e40',face:'#1a1228',edge:'#0a0614',ac:'#ff9ad8',vd:'#0a0614'},
  mobs:[['golem','อสูรผลึกเทพ',['#c84aff','#3a1a6a','#ff9ad8']],['wisp','วิญญาณทวยเทพ',['#ffd8f8','#a03ab8','#ffffff']],['skeleton','อัศวินเทพพิทักษ์',['#e8d8ff','#5a3a8a','#ffd23a']]],
  boss:{f:'dragon',n:'จ้าวแห่งทวยเทพ',lv:155,c:['#ff9ad8','#3a1a6a','#ffe060']}}];
for(const z of NZ24){if(!ZONES.some(q=>q.id===z.id))ZONES.push(z);NZI15[z.id]=ZONES.findIndex(q=>q.id===z.id);NZ15.push(z)}
NZ24[1].gateIn=NZI15.heaven;
for(const id of ['heaven','throne'])delete ZCACHE[NZI15[id]];
// mob family fallback: skeleton อาจไม่มีใน FAM บางรุ่น
if(!FAM.skeleton)FAM.skeleton=FAM.wolf;
// ---------- อุปกรณ์ระดับ 10–11 ----------
const NEWSET24=[['ประกายสวรรค์','ศักดิ์สิทธิ์','#fff6a0','starc','woodH'],['ทวยเทพนิรันดร์','เทพเจ้า','#ff7ad8','godc','woodG']];
const NEWPAL24=[{k:'heav',hi:'#ffffff',mid:'#cfe4f4',lo:'#7a9ab8',dk:'#2a3a52',gl:'#fff6c0',gd:'#ffe08a',gr:'#2a3a52',pm:'#bfe8ff',cloth:'#e8f0f8',pants:'#a8bccc',tr:'rgba(255,250,200,.75)'},
 {k:'god',hi:'#ffe8ff',mid:'#b05ad8',lo:'#4a1a7a',dk:'#1a0a2a',gl:'#ff9ad8',gd:'#ffe060',gr:'#1a0a2a',pm:'#ff9ad8',cloth:'#5a2a8a',pants:'#3a1a5a',tr:'rgba(255,150,230,.8)'}];
SWATK.push(34,42);ADEF.helm.push(16,20);ADEF.chest.push(26,32);ADEF.pants.push(16,20);ADEF.arm.push(15,18);NECKHP.push(250,330);RINGATK.push(20,26);
MATKEY.push('ingDm','ingDm');MATN.push('แท่งเพชร','แท่งเพชร');
for(let i=0;i<2;i++){TIERS.push(NEWPAL24[i]);TNAMES.push(NEWSET24[i][0]);SETN12.push(NEWSET24[i][0]);RARE12.push([NEWSET24[i][1],NEWSET24[i][2]]);PARTS12.push(['scale','core']);ING12.push('ingDm')}
ARMC.push('255,250,200','255,150,230');
SETB.push([{st:{vit:12,int:8}},{st:{str:20,vit:20,agi:14,int:14},x:'ผู้ได้รับพรสวรรค์'}],[{st:{str:14,int:14}},{st:{str:26,vit:24,agi:18,int:22},x:'ทายาททวยเทพ'}]);
for(let t=9;t<11;t++)for(const k in KINDS){if(k==='axe'||k==='pick')continue;const id=k+t;if(ITEMS[id])continue;
 ITEMS[id]={id,kind:k,tier:t,tool:k==='sword'||k==='staff'||k==='bow',name:KINDS[k]+TNAMES[t],
  stat:k==='sword'?'โจมตี +'+SWATK[t]:k==='staff'?'โจมตีเวท +'+SWATK[t]+' · ยิงลูกเวท (INT)':k==='bow'?'โจมตีธนู +'+SWATK[t]+' · ยิงธนู (AGI)':k==='neck'?'เลือดสูงสุด +'+NECKHP[t]:k==='ring'?'โจมตี +'+RINGATK[t]:'ป้องกัน +'+ADEF[k][t]}}
try{SMQ.push({lv:110,n:'ตำราช่าง: เซ็ต'+TNAMES[9],need:{starc:16,woodH:24,ingDm:20},w:'ผลึกดาราและไม้สวรรค์ หาได้ใน "ทุ่งเมฆสวรรค์" (ทางขึ้นในถ้ำเงามืด)'},
 {lv:130,n:'ตำราช่าง: เซ็ต'+TNAMES[10],need:{godc:20,woodG:24,ingDm:26},w:'แก่นทวยเทพและไม้ทวยเทพ หาได้ใน "บัลลังก์ทวยเทพ" (ทางขึ้นในทุ่งเมฆสวรรค์)'})}catch(e){}
{const _rc=recipe12;recipe12=function(id){const it=ITEMS[id];if(!it||it.tier<9)return _rc(id);const t=it.tier,S=NEWSET24[t-9],m=(RECIPE[it.kind]||{m:3}).m,w=WEAP12.includes(it.kind);
  const R={ingDm:m*3,ess:m+10+(t-9)*3,[S[3]]:m*2+4+(t-9)*3,scale:m+1,dust:m+1,core:2};if(w)R[S[4]]=8+(t-9)*2;else R[S[4]]=3;R.coin=60*(t+1)*m*2;return R}}
window.recipe12=recipe12;
/* equipItem tier>=9 level check consolidated into js/031-core.js */

// ชื่อไอเท็มซ้ำ (ตัวตรวจระบบแจ้ง): ดาบฟักทองอีเวนต์ใช้ชื่อเดียวกับดาบระดับ 3
try{for(const id in ITEMS){if(id!=='sword3'&&ITEMS[id].name===ITEMS.sword3.name)ITEMS[id].name+=' (อีเวนต์)'}}catch(e){}

// =====================================================================
