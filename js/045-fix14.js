// fix14.js (v4.23) — คทา/ธนู 9 ทรงตามเซ็ต · เซ็ตใหม่ 3 เซ็ต (ระดับ 7–9) · ด้ามอาวุธใช้ไม้ประจำแมพ
// =====================================================================
// ---------- วัตถุดิบจากแมพใหม่ ----------
const MAPMAT14={woodE:['ไม้โบราณ','ตัดได้ใน "ป่าหมอกโบราณ" · ทำด้ามอาวุธระดับต้น–กลาง','#8a6a3a','#3a2a14','wood'],
 woodF:['ไม้ทนไฟ','ตัดได้ใน "หุบเขาภูเขาไฟ" · ทำด้ามอาวุธระดับสูง','#3a2a2a','#ff6a2a','wood'],
 woodS:['ไม้วิญญาณ','ตัดได้ใน "ถ้ำเงามืด" · ทำคทาและธนู','#4a3a6a','#c8a8ff','wood'],
 mistc:['ผลึกหมอก','ดรอปจากมอนใน "ป่าหมอกโบราณ"','#bff0e8','#3aa890','gem'],
 obsid:['หินออบซิเดียน','ดรอปจากมอนใน "หุบเขาภูเขาไฟ"','#2a2230','#ff5a1a','gem'],
 soulc:['ผลึกวิญญาณ','ดรอปจากมอนใน "ถ้ำเงามืด"','#e8d8ff','#7a3ad8','gem']};
for(const k in MAPMAT14){INVMETA[k]=[MAPMAT14[k][0],MAPMAT14[k][1]];if(!INVORDER.includes(k))INVORDER.splice(INVORDER.indexOf('ingSt'),0,k);WT[k]=k.startsWith('wood')?.6:.2;if(inv[k]===undefined)inv[k]=0}
{const _mi=matIcon;matIcon=function(key){const M=MAPMAT14[key];if(!M)return _mi(key);const c=document.createElement('canvas');c.width=c.height=48;const k=c.getContext('2d',{willReadFrequently:true});k.lineJoin='round';k.strokeStyle='rgba(15,10,5,.8)';k.lineWidth=1.6;
  if(M[4]==='wood'){for(const [y,s] of [[30,1],[20,.9]]){const g=k.createLinearGradient(0,y-6,0,y+6);g.addColorStop(0,M[2]);g.addColorStop(1,M[3]==='#ff6a2a'?'#1a1010':'#2a1a0a');k.fillStyle=g;k.beginPath();k.rect(8,y-6*s,30,12*s);k.fill();k.stroke();
    k.fillStyle=M[2];k.beginPath();k.ellipse(38,y,4*s,6*s,0,0,7);k.fill();k.stroke();k.strokeStyle=M[3];k.lineWidth=1;k.beginPath();k.ellipse(38,y,2*s,3.4*s,0,0,7);k.stroke();k.strokeStyle='rgba(15,10,5,.8)';k.lineWidth=1.6}
   if(key==='woodF'){k.fillStyle='rgba(255,120,30,.8)';for(const x of [14,22,30])k.fillRect(x,28,4,1.6)}if(key==='woodS'){const g=k.createRadialGradient(24,24,0,24,24,22);g.addColorStop(0,'rgba(200,170,255,.45)');g.addColorStop(1,'rgba(200,170,255,0)');k.fillStyle=g;k.fillRect(0,0,48,48)}return c}
  const g=k.createRadialGradient(20,18,1,24,24,18);g.addColorStop(0,'#ffffff');g.addColorStop(.4,M[2]);g.addColorStop(1,M[3]);k.fillStyle=g;k.beginPath();k.moveTo(24,6);k.lineTo(36,18);k.lineTo(32,40);k.lineTo(16,40);k.lineTo(12,18);k.closePath();k.fill();k.stroke();
  k.strokeStyle='rgba(255,255,255,.6)';k.lineWidth=1;k.beginPath();k.moveTo(24,6);k.lineTo(22,22);k.lineTo(16,40);k.moveTo(22,22);k.lineTo(32,40);k.stroke();return c}}
// ---------- ขยายระดับอุปกรณ์เป็น 9 ระดับ (เซ็ตใหม่ 7–9) ----------
const NEWSET14=[['พิทักษ์พงไพร','ลึกลับ','#3affc8','mistc','woodE'],['อัคคีภูผา','อมตะ','#ff3a2a','obsid','woodF'],['วิญญาณอนธการ','ปฐมกาล','#e8e0ff','soulc','woodS']];
const NEWPAL14=[
 {k:'mist',hi:'#d8fff4',mid:'#4ab89a',lo:'#1e5a4a',dk:'#0a2a22',gl:'#6affd8',gd:'#c8e8a0',gr:'#1a2a1a',pm:'#8af0d0',cloth:'#2a6a58',pants:'#1e4a3e',tr:'rgba(110,255,216,.6)'},
 {k:'lava',hi:'#ff9a5a',mid:'#3a2a30',lo:'#1a1014',dk:'#0a0608',gl:'#ff5a1a',gd:'#ffb030',gr:'#1a0a06',pm:'#ff7a3a',cloth:'#2a1a1e',pants:'#1a1014',tr:'rgba(255,100,30,.7)'},
 {k:'soul',hi:'#f0e8ff',mid:'#5a4a8a',lo:'#241a40',dk:'#0c0818',gl:'#c8a0ff',gd:'#b8f0ff',gr:'#0c0818',pm:'#a888ff',cloth:'#2a2048',pants:'#181030',tr:'rgba(200,160,255,.7)'}];
SWATK.push(16,21,27);ADEF.helm.push(9,11,13);ADEF.chest.push(14,17,21);ADEF.pants.push(9,11,13);ADEF.arm.push(8,10,12);NECKHP.push(100,140,190);RINGATK.push(8,11,15);
MATKEY.push('ingDm','ingDm','ingDm');MATN.push('แท่งเพชร','แท่งเพชร','แท่งเพชร');
for(let i=0;i<3;i++){TIERS.push(NEWPAL14[i]);TNAMES.push(NEWSET14[i][0]);SETN12.push(NEWSET14[i][0]);RARE12.push([NEWSET14[i][1],NEWSET14[i][2]]);PARTS12.push(['scale','core']);ING12.push('ingDm')}
ARMC.push('110,255,216','255,100,30','200,160,255');
SETB.push([{st:{vit:8}},{st:{str:12,vit:12,agi:8,int:8},x:'ผู้พิทักษ์พงไพร'}],[{st:{str:8}},{st:{str:16,vit:12,end:10},x:'เปลวไฟนิรันดร์'}],[{st:{int:10}},{st:{int:16,agi:14,str:10,vit:10},x:'จ้าวแห่งวิญญาณ'}]);
for(let t=6;t<9;t++)for(const k in KINDS){if(k==='axe'||k==='pick')continue;const id=k+t;if(ITEMS[id])continue;
 ITEMS[id]={id,kind:k,tier:t,tool:k==='sword'||k==='staff'||k==='bow',name:KINDS[k]+TNAMES[t],
  stat:k==='sword'?'โจมตี +'+SWATK[t]:k==='staff'?'โจมตีเวท +'+SWATK[t]+' · ยิงลูกเวท (INT)':k==='bow'?'โจมตีธนู +'+SWATK[t]+' · ยิงธนู (AGI)':k==='neck'?'เลือดสูงสุด +'+NECKHP[t]:k==='ring'?'โจมตี +'+RINGATK[t]:'ป้องกัน +'+ADEF[k][t]}}
try{SMQ.push({lv:85,n:'ตำราช่าง: เซ็ต'+TNAMES[6],need:{mistc:12,woodE:20,ingDm:10},w:'ผลึกหมอกและไม้โบราณ หาได้ใน "ป่าหมอกโบราณ" (ประตูมิติในเหมืองเหล็กร้าง)'},
 {lv:92,n:'ตำราช่าง: เซ็ต'+TNAMES[7],need:{obsid:14,woodF:20,ingDm:14},w:'หินออบซิเดียนและไม้ทนไฟ หาได้ใน "หุบเขาภูเขาไฟ" (ประตูมิติในถ้ำทองแดงลาวา)'},
 {lv:98,n:'ตำราช่าง: เซ็ต'+TNAMES[8],need:{soulc:16,woodS:20,ingDm:18},w:'ผลึกวิญญาณและไม้วิญญาณ หาได้ใน "ถ้ำเงามืด" (ประตูมิติในห้วงลึกเพชร)'})}catch(e){}
// ---------- สูตร: ด้ามอาวุธใช้ไม้ประจำแมพ · เซ็ต 7–9 ใช้วัตถุดิบหายาก ----------
{const _rc=recipe12;recipe12=function(id){const it=ITEMS[id],t=it.tier,m=(RECIPE[it.kind]||{m:3}).m,w=WEAP12.includes(it.kind);
  if(t>=6){const S=NEWSET14[t-6],R={ingDm:m*2,ess:m+4+(t-6)*2,[S[3]]:m*2+(t-6)*2,scale:m,dust:m};if(w)R[it.kind==='sword'?'woodF':'woodS']=4+(t-6)*2;R[S[4]]=(R[S[4]]||0)+(w?6:3);R.coin=50*(t+1)*m*2;return R}
  const R=_rc(id);if(w&&t>0){const n=R.wood||0;delete R.wood;const wk=(it.kind!=='sword'&&t>=2)?'woodS':t>=3?'woodF':'woodE';R[wk]=Math.max(2,n-1)}return R}}
window.recipe12=recipe12;
/* หน้าตาเซ็ต 7–9: GEARICO.SET[6..8] ใน 024-gear-icons ใช้ทั้งรูปในกระเป๋าและบนตัว */

// =====================================================================
