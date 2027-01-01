// fix101 (v4.86) — ⚔️ ชุด+อาวุธใหม่ 5 เซ็ต ดรอปในดันเจี้ยนนครวารี (เจ้าของสั่ง 2026-10-14 15:33: ดีไซน์ใหม่ ไม่ใช่เปลี่ยนสี · อาวุธทุกอาชีพไม่ซ้ำกัน · สเตตัสลงตัวกับพาสซีฟ)
//  ต่อท้ายระดับเดิมแบบ fix59 (TIERS/SWATK/ADEF/…) · tier T0_101..T0_101+4 · หน้าตาอยู่ที่ GEARICO.SET (024-gear-icons)
//  เซ็ต (ธีมตามดันเจี้ยน): ❄️ ราชินีหิมะ Lv150 · 🍄 ราชันเห็ดพิษ Lv160 · 🔥 แม่ทัพอสูรเพลิง Lv170 · 🌊 ผู้พิทักษ์สมุทร Lv180 · 🌠 เทพดาราร่วง Lv190
//  - ชุด 4 ชิ้น + ดาบ/คทา/ธนู วาดใหม่ทั้งหมดตามธีม · อาวุธประจำอาชีพ 8 อาชีพ (นินจา ทวน พาลาดิน มังค์ นักบวช เนโคร ซัมมอนเนอร์ สไนเปอร์) ทรงใหม่ต่างกันทุกธีม (ห่อ wpn25 / drawBow6)
//  - ใส่ครบ 4 ชิ้น: พลังพิเศษผ่าน PTX (เข้ากับต้นไม้พาสซีฟ: dmg/crit/hp/dr/cdr/mpr) + โบนัสสเตตัส 2/4 ชิ้น (SETB)
//  - ดรอป: ดันเจี้ยนนครวารีแต่ละแห่ง → เซ็ตธีมเดียวกัน (บอส 40% · หัวหน้า 4% · มอน 0.5%) · ต้องเลเวลตามเซ็ต
try{
const B101=[
 {n:'ราชินีหิมะ',r:['ตำนาน','#ffb03a'],lv:150,dg:'dg96a',pal:{k:'ice101',hi:'#ffffff',mid:'#9ad8f0',lo:'#3a6a90',dk:'#10203a',gl:'#c8f4ff',gd:'#e8f8ff',gr:'#1a2a40',pm:'#bfeaff',cloth:'#dceefa',pants:'#4a6a8a',tr:'rgba(190,240,255,.8)'},
  st:[55,26,41,26,23,430,33],arm:'170,235,255',sb:[{st:{vit:12,int:8}},{st:{vit:22,int:16,str:12},x:'ใจราชินีน้ำแข็ง'}],fx:{dr:.06,hp:.08},fxd:'ลดดาเมจที่โดน +6% · เลือด +8%'},
 {n:'ราชันเห็ดพิษ',r:['ตำนาน','#ffb03a'],lv:160,dg:'dg96b',pal:{k:'mush101',hi:'#f0c8ff',mid:'#8a3ab8',lo:'#3a1050',dk:'#1a0624',gl:'#b0ff6a',gd:'#f4ead0',gr:'#2a1a10',pm:'#c86aff',cloth:'#5a2a6a',pants:'#2a3a14',tr:'rgba(176,255,106,.7)'},
  st:[62,29,46,29,26,480,37],arm:'176,255,106',sb:[{st:{agi:12,vit:8}},{st:{agi:22,vit:14,str:12},x:'สปอร์มรณะ'}],fx:{dmg:.05,hpr:.004,crit:.02},fxd:'ดาเมจ +5% · คริ +2% · ฟื้นเลือดต่อเนื่อง'},
 {n:'แม่ทัพอสูรเพลิง',r:['เทพนิยาย','#ff6ad8'],lv:170,dg:'dg96c',pal:{k:'fire101',hi:'#ffb070',mid:'#4a2420',lo:'#140808',dk:'#060202',gl:'#ff5a1a',gd:'#ffcc40',gr:'#0a0404',pm:'#ff3a1a',cloth:'#4a0a08',pants:'#1a0606',tr:'rgba(255,90,30,.85)'},
  st:[70,32,51,32,29,540,41],arm:'255,90,30',sb:[{st:{str:14,vit:8}},{st:{str:26,vit:16,agi:12},x:'โลหิตอสูรเดือด'}],fx:{dmg:.08,crit:.03},fxd:'ดาเมจ +8% · คริ +3%'},
 {n:'ผู้พิทักษ์สมุทร',r:['เทพนิยาย','#ff6ad8'],lv:180,dg:'dg96d',pal:{k:'sea101',hi:'#c8fff4',mid:'#1a8a8a',lo:'#0a3a4a',dk:'#04161e',gl:'#6affe0',gd:'#ffd86a',gr:'#0a2028',pm:'#3ad8c8',cloth:'#e8e0c8',pants:'#0e4a5a',tr:'rgba(90,255,220,.75)'},
  st:[78,36,57,36,32,600,46],arm:'90,255,220',sb:[{st:{vit:14,int:12}},{st:{vit:26,int:20,str:14},x:'สายเลือดสมุทร'}],fx:{hp:.10,mpr:.3,dr:.04},fxd:'เลือด +10% · ลดดาเมจ +4% · ฟื้นมานาเร็ว'},
 {n:'เทพดาราร่วง',r:['อมตะ','#6affff'],lv:190,dg:'dg96e',pal:{k:'star101',hi:'#ffffff',mid:'#f0e0a0',lo:'#3a3a8a',dk:'#0a0a2a',gl:'#ffe88a',gd:'#9ad8ff',gr:'#14143a',pm:'#c8b0ff',cloth:'#1a1a4a',pants:'#14143a',tr:'rgba(255,240,170,.9)'},
  st:[88,40,64,40,36,680,52],arm:'255,240,170',sb:[{st:{str:16,int:16}},{st:{str:28,int:28,agi:18,vit:18},x:'ผู้ร่วงจากดารา'}],fx:{dmg:.07,crit:.04,cdr:.06},fxd:'ดาเมจ +7% · คริ +4% · คูลดาวน์ -6%'}];
const T0_101=TIERS.length;window.T0_101=T0_101;window.B101=B101;
B101.forEach((S,i)=>{const t=T0_101+i;S.t=t;
 TIERS.push(S.pal);TNAMES.push(S.n);SETN12.push(S.n);RARE12.push(S.r);PARTS12.push(['scale','core']);ING12.push('ingDm');MATKEY.push('ingDm');MATN.push('แท่งเพชร');
 SWATK.push(S.st[0]);ADEF.helm.push(S.st[1]);ADEF.chest.push(S.st[2]);ADEF.pants.push(S.st[3]);ADEF.arm.push(S.st[4]);NECKHP.push(S.st[5]);RINGATK.push(S.st[6]);
 ARMC.push(S.arm);SETB.push(S.sb);GWT[t]=1;
 for(const k in KINDS){if(k==='axe'||k==='pick')continue;const id=k+t;if(ITEMS[id])continue;
  ITEMS[id]={id,kind:k,tier:t,tool:k==='sword'||k==='staff'||k==='bow',boss59:1,c2101:1,name:KINDS[k]+S.n,
   stat:(k==='sword'?'โจมตี +'+SWATK[t]:k==='staff'?'โจมตีเวท +'+SWATK[t]+' · ยิงลูกเวท (INT)':k==='bow'?'โจมตีธนู +'+SWATK[t]+' · ยิงธนู (AGI)':k==='neck'?'เลือดสูงสุด +'+NECKHP[t]:k==='ring'?'โจมตี +'+RINGATK[t]:'ป้องกัน +'+ADEF[k][t])+' · 🌀 ดรอปในดันเจี้ยนนครวารี · ต้อง Lv.'+S.lv+' · ครบ 4 ชิ้น: '+S.fxd}}
 if(typeof window.registerCwTier27==='function')window.registerCwTier27(t)});
/* c2101 level requirement helper used by canonical equipItem in js/031-core.js */
window.c2101ReqLv=it=>{const S=it&&B101[it.tier-T0_101];return S?(S.lv|0):0};
// ---------- โบนัสครบ 4 ชิ้น → PTX ----------
let ver101=0,key101='';
function bonus101(){let c={};try{c=setCount()}catch(e){}for(let i=0;i<5;i++)if((c[T0_101+i]|0)>=4)return i;return -1}
{const _p=PTX;PTX=function(){const o=_p.apply(this,arguments);try{const i=bonus101(),key=String(i);if(o&&o.__k101!==key){const old=o.__a101||{};for(const k in old)o[k]=(o[k]||0)-old[k];const add=i>=0?B101[i].fx:{};for(const k in add)o[k]=(o[k]||0)+add[k];o.__a101=add;o.__k101=key}}catch(e){}return o};window.PTX=PTX}
setInterval(()=>{try{const k=String(bonus101());if(k!==key101){key101=k;try{ptDirty()}catch(e){}try{recalcStats()}catch(e){}}}catch(e){}},700);
// ---------- ดรอปในดันเจี้ยนนครวารี ----------
const PCS101=['sword','helm','chest','pants','arm','neck','ring'];
function drop101(si,m){const S=B101[si],kind=PCS101[Math.random()*PCS101.length|0],id=typeof window.classDropId==='function'?window.classDropId(kind,S.t):kind+S.t;if(!ITEMS[id])return;GEAR[id]=(GEAR[id]|0)+1;try{refreshInv();saveGame(true)}catch(e){}
 try{flash(S.r[1],.3);sfx('chest');banner('🌀 ดรอปของเซ็ตใหม่!',ITEMS[id].name+' ['+S.r[0]+']','')}catch(e){}try{sysSay('🌀 ได้ '+ITEMS[id].name+' ['+S.r[0]+'] — เปิดกระเป๋า 🎒 เพื่อสวมใส่ (ต้อง Lv.'+S.lv+')')}catch(e){}
 try{if(typeof chatAnn==='function')chatAnn((P.name||'ผู้กล้า')+' ได้ '+ITEMS[id].name+' ['+S.r[0]+'] ในดันเจี้ยนนครวารี!')}catch(e){}}
window.drop101=drop101;
window.mobKill101=(m,was)=>{try{const d=window.dgOf96&&dgOf96();if(d&&m&&!was&&m.dead&&!m.d101&&(W33.mode==='solo'||m.my33>0)){m.d101=1;const si=B101.findIndex(S=>S.dg===d.id);
 if(si>=0){const ch=m.boss?.4:m.elite?.04:.005;if(Math.random()<ch)drop101(si,m)}}}catch(e){console.warn('drop101',e)}};
// ที่มาของไอเท็ม
{const _s=src7;src7=function(key){let S=[];try{S=_s(key)}catch(e){}try{const id=String(key).replace(/^item:/,''),it=ITEMS[id];if(it&&it.c2101){const B=B101[it.tier-T0_101],d=(window.DG96||[]).find(q=>q.id===B.dg);
   S=S.filter(q=>!/บอส|ยังไม่มีข้อมูล|โต๊ะคราฟ/.test(q[1]));S.unshift(['🌀',(d?d.e+' '+d.n:'ดันเจี้ยน')+' (นครวารี) — บอส 40% · มอนหัวหน้า 4% · มอนทั่วไป 0.5% · ต้อง Lv.'+B.lv])}}catch(e){}return S};window.src7=src7}
}catch(e){console.warn('fix101',e)}
