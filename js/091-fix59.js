// fix59 (v4.58) — ชุด+อาวุธดรอปจากบอส 6 เซ็ต (ไม่ต้องคราฟ) ระดับทั่วไป→ตำนาน · tier 11–16
//   11 หนามพงไพร(ทั่วไป Lv10) · 12 เกล็ดอสรพิษ(ไม่ธรรมดา Lv25) · 13 เขี้ยวเหมันต์(หายาก Lv45) · 14 ฟาโรห์สุริยัน(ฮีโร่ Lv65) · 15 มังกรโลหิต(ตำนาน Lv85) · 16 จักรพรรดิเงา(ตำนาน Lv110)
//   บอสตาย → สุ่มได้ 1 ชิ้นของเซ็ตตามเลเวลบอส (เข้ากระเป๋าทันที) — v4.59 ลดเหลือ 2–5% (บอสโลก 50%) แหล่งหลักย้ายไปบอสตำนาน fix62 · คราฟไม่ได้ (โต๊ะคราฟแสดงแค่ 11 เซ็ตเดิม)
try{
const B59=[
 {n:'หนามพงไพร',r:['ทั่วไป','#c8c8d8'],lv:10,pal:{k:'thorn',hi:'#c8e8a0',mid:'#5a8a3a',lo:'#2a4a1a',dk:'#142410',gl:'#9aff6a',gd:'#c8a060',gr:'#3a2a14',pm:'#7ab84a',cloth:'#4a6a2a',pants:'#3a2a14',tr:'rgba(150,255,100,.5)'},
  st:[4,3,5,3,2,22,2],arm:'150,255,110',sb:[{st:{vit:3}},{st:{vit:5,str:3},x:'ผู้พิทักษ์ป่า'}]},
 {n:'เกล็ดอสรพิษ',r:['ไม่ธรรมดา','#7ad86a'],lv:25,pal:{k:'serp',hi:'#bff0d8',mid:'#2a9a7a',lo:'#0e4a3a',dk:'#06201a',gl:'#6affc8',gd:'#e8c860',gr:'#0e2a20',pm:'#3ad8a8',cloth:'#1a6a5a',pants:'#0e3a30',tr:'rgba(80,255,200,.55)'},
  st:[9,5,8,5,4,50,5],arm:'80,255,200',sb:[{st:{agi:5}},{st:{agi:8,str:5},x:'พิษอสรพิษ'}]},
 {n:'เขี้ยวเหมันต์',r:['หายาก','#5ab4ff'],lv:45,pal:{k:'frost',hi:'#ffffff',mid:'#a8d8f0',lo:'#4a7aa0',dk:'#1a2a40',gl:'#bfe8ff',gd:'#e8f4ff',gr:'#2a3a50',pm:'#d8f0ff',cloth:'#e8f0f8',pants:'#5a7a98',tr:'rgba(190,235,255,.7)'},
  st:[15,8,13,8,7,95,8],arm:'120,190,240',sb:[{st:{vit:6,int:4}},{st:{vit:10,str:6,agi:6},x:'ราชันย์หมาป่าน้ำแข็ง'}]},
 {n:'ฟาโรห์สุริยัน',r:['ฮีโร่','#c88aff'],lv:65,pal:{k:'phar',hi:'#fff6c0',mid:'#e0b030',lo:'#7a5a10',dk:'#2a1e04',gl:'#ffe880',gd:'#2a5ac8',gr:'#2a1e04',pm:'#2a5ac8',cloth:'#f0e8d0',pants:'#2a5ac8',tr:'rgba(255,230,120,.75)'},
  st:[22,11,18,11,10,150,12],arm:'255,220,110',sb:[{st:{int:8,vit:6}},{st:{int:14,str:10,vit:10},x:'บุตรแห่งดวงอาทิตย์'}]},
 {n:'มังกรโลหิต',r:['ตำนาน','#ffb03a'],lv:85,pal:{k:'blood',hi:'#ffb0a0',mid:'#c81a2a',lo:'#5a0610',dk:'#1a0204',gl:'#ff5a3a',gd:'#ffc040',gr:'#1a0204',pm:'#ff3a3a',cloth:'#7a0a14',pants:'#2a0608',tr:'rgba(255,80,60,.8)'},
  st:[30,14,23,14,13,210,17],arm:'255,90,60',sb:[{st:{str:12,vit:8}},{st:{str:20,vit:16,agi:10},x:'เลือดมังกรเดือด'}]},
 {n:'จักรพรรดิเงา',r:['ตำนาน','#ffb03a'],lv:110,pal:{k:'void',hi:'#d8c8ff',mid:'#3a2a5a',lo:'#120a22',dk:'#06020c',gl:'#b07aff',gd:'#e8e8ff',gr:'#06020c',pm:'#9a5aff',cloth:'#1a1028',pants:'#0e0818',tr:'rgba(180,120,255,.85)'},
  st:[40,19,30,19,17,310,24],arm:'180,120,255',sb:[{st:{str:14,int:14}},{st:{str:24,vit:22,agi:16,int:20},x:'ผู้ครองห้วงเงา'}]}];
const T0_59=TIERS.length;window.T0_59=T0_59;window.B59=B59;window.CRAFTN59=SETN12.length;
B59.forEach((S,i)=>{const t=T0_59+i;S.t=t;
 TIERS.push(S.pal);TNAMES.push(S.n);SETN12.push(S.n);RARE12.push(S.r);PARTS12.push(['scale','core']);ING12.push('ingDm');MATKEY.push('ingDm');MATN.push('แท่งเพชร');
 SWATK.push(S.st[0]);ADEF.helm.push(S.st[1]);ADEF.chest.push(S.st[2]);ADEF.pants.push(S.st[3]);ADEF.arm.push(S.st[4]);NECKHP.push(S.st[5]);RINGATK.push(S.st[6]);
 ARMC.push(S.arm);SETB.push(S.sb);GWT[t]=1;
 for(const k in KINDS){if(k==='axe'||k==='pick')continue;const id=k+t;if(ITEMS[id])continue;
  ITEMS[id]={id,kind:k,tier:t,tool:k==='sword'||k==='staff'||k==='bow',boss59:1,name:KINDS[k]+S.n,
   stat:(k==='sword'?'โจมตี +'+SWATK[t]:k==='staff'?'โจมตีเวท +'+SWATK[t]+' · ยิงลูกเวท (INT)':k==='bow'?'โจมตีธนู +'+SWATK[t]+' · ยิงธนู (AGI)':k==='neck'?'เลือดสูงสุด +'+NECKHP[t]:k==='ring'?'โจมตี +'+RINGATK[t]:'ป้องกัน +'+ADEF[k][t])+' · 👑 ดรอปจากบอส · ต้อง Lv.'+S.lv}}
 if(typeof window.registerCwTier27==='function')window.registerCwTier27(t)});
/* boss59 level requirement helper used by canonical equipItem in js/031-core.js */
window.boss59ReqLv=it=>{const S=it&&B59[it.tier-T0_59];return S?(S.lv|0):0};
// ---------- ดรอปจากบอส ----------
function pick59(m){if(m&&m.wb10)return 5;let L=m&&(m.L||m.lv)||P.lv;if(D&&D.dg)L=Math.max(L,Math.min(150,D.dg));return L<20?0:L<40?1:L<60?2:L<80?3:L<100?4:5}
const PIECES59=['sword','helm','chest','pants','arm','neck','ring'];
function drop59(m){const si=pick59(m),S=B59[si],kind=PIECES59[Math.random()*PIECES59.length|0],id=typeof window.classDropId==='function'?window.classDropId(kind,S.t):kind+S.t;if(!ITEMS[id])return;
 GEAR[id]=(GEAR[id]|0)+1;try{refreshInv();saveGame(true)}catch(e){}
 try{flash(S.r[1],.3);sfx('chest');banner('👑 ดรอปจากบอส!',ITEMS[id].name+' ['+S.r[0]+']','')}catch(e){try{say('👑 ได้ '+ITEMS[id].name+' ['+S.r[0]+'] จากบอส!')}catch(_){}}
 try{sysSay('👑 บอสดรอป '+ITEMS[id].name+' ['+S.r[0]+'] — เปิดกระเป๋า 🎒 เพื่อสวมใส่ (ต้อง Lv.'+S.lv+')')}catch(e){}
 try{if(si>=4&&typeof chatAnn==='function')chatAnn((P.name||'ผู้กล้า')+' ได้ '+ITEMS[id].name+' ['+S.r[0]+'] จากบอส!')}catch(e){}}
window.drop59=drop59;
// คราฟไม่ได้: สูตรว่าง (กันโค้ดเดิมที่เรียก recipe12 กับ tier ใหม่แล้วพัง)
{const _rc=recipe12;recipe12=function(id){const it=ITEMS[id];if(it&&it.boss59)return {coin:999999999};return _rc.apply(this,arguments)};window.recipe12=recipe12}
/* craftSet12 boss59 block consolidated into js/043-fix12.js */
window.mobKill59=(m,was,boss)=>{try{if(was&&boss&&m.dead&&!m.d59&&!(m.pvp7)){m.d59=1;const ch=m.lb62?0:m.wb10?.5:D&&D.tower10?.05:D&&D.dg?.02:.03;if(Math.random()<ch)drop59(m)}}catch(e){}};
}catch(e){console.warn('fix59',e)}
