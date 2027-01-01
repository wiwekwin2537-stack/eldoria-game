// =====================================================================
// combat-feel-vfx — น้ำหนักการต่อสู้: แรงปะทะ จอสั่น ตัวเลขดาเมจ ท่าฟัน
//   v5.111 · ท่าฟันใหม่ทั้งชุด (ง้างสุดแขน ก้าวเท้า ฟันเต็มวง ตามน้ำหนัก) รอยฟันเป็นภาพพู่กันจาก 024-vfx-book
//          · ตีโดนไม่หยุดทั้งจอแล้ว จอสั่นเฉพาะคริ/ท่าหนัก
// =====================================================================
try{
const reduced201=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Trauma-Squared Directional Camera Shake + Safe Hit-Stop ---------- */
const FB201={trauma:0,kx:0,ky:0,ang:0,lastScene:null};
window.FEEDBACK=FB201;
window.HITSTOP201=0;

function hitStop201(sec){
 if(reduced201()||PAUSED||P.dead)return;
 const s=Math.max(0,Math.min(.065,sec||0));
 if(s>window.HITSTOP201)window.HITSTOP201=s;
}
window.hitStop=hitStop201;

function addTrauma201(amt,dx,dy){
 if(reduced201())return;
 /* v5.111 จอสั่นไม่สะสม: ตีโดนหลายตัวพร้อมกันนับแรงสุดครั้งเดียว (เดิมบวกทบทุกตัว ฟาร์มทีจอสั่นค้าง 55-70% ของเวลา ดูเหมือนแลค) */
 if(SET.noShake)return;
 FB201.trauma=Math.max(FB201.trauma,Math.min(1,amt||0));
 if(dx||dy){
  const d=Math.hypot(dx,dy)||1,k=Math.min(3,amt*4);
  FB201.kx=dx/d*k;FB201.ky=dy/d*k;
 }
}

/* Route legacy shake(a,t) cleanly into trauma system too */
if(typeof shake==='function'){
 shake=function(a,t){
  addTrauma201(Math.min(.62,(a||3)/14));
 };
 window.shake=shake;
}

if(typeof cam==='function'){
 const _cam201=cam;
 cam=function(a,b,c){
  const r=_cam201.apply(this,arguments);
  const dt=Math.min(.05,typeof DT==='number'&&DT>0?DT:.016);
  if(FB201.trauma>0||Math.abs(FB201.kx)+Math.abs(FB201.ky)>.05){
   const sq=FB201.trauma*FB201.trauma*8;
   const t=performance.now()*.055;
   const ox=(Math.sin(t*1.7)+Math.cos(t*2.9))*.5*sq+FB201.kx;
   const oy=(Math.cos(t*2.1)-Math.sin(t*3.3))*.5*sq+FB201.ky;
   FB201.trauma=Math.max(0,FB201.trauma-dt*3.4);
   FB201.kx*=Math.pow(.004,dt);FB201.ky*=Math.pow(.004,dt);
   if(Math.abs(FB201.kx)<.05)FB201.kx=0;
   if(Math.abs(FB201.ky)<.05)FB201.ky=0;
   return [r[0]+ox,r[1]+oy];
  }
  return r;
 };
 window.cam=cam;
}

/* สีของรอยฟัน/แรงปะทะ: สกินอาวุธ > ออร่าตีบวก/รูน > สีประจำอาชีพ */
function slashPal201(){try{const skin=typeof window.weaponSkin145==='function'&&window.weaponSkin145();if(skin&&typeof FWPN!=='undefined'&&FWPN[skin]&&FWPN[skin].glow)return FWPN[skin].glow;const a=typeof wAura==='function'&&!window.__IN_OTHER8?wAura():null;if(a&&a.rgb&&(a.el||a.L>=10))return a.rgb}catch(e){}return VXB.CLSC[P.cls]||VXB.CLSC.none}
const HITN201={t:0,n:0};
function feedback(tier,x,y,o){
 o=o||{};
 const px=x==null?P.x:x,py=y==null?P.y-14:y,pal=o.rgb||slashPal201(),t=performance.now();
 if(t-HITN201.t>70){HITN201.t=t;HITN201.n=0}
 const rot=o.dx||o.dy?Math.atan2(o.dy,o.dx)+(Math.random()-.5)*1.3:Math.random()*6.283,ix=++HITN201.n,many=ix>8,k=ix===1?1:.72;/* ตัวแรกเต็มแรง ตัวถัดไปประกายเล็กลง *//* ฟันโดนเป็นฝูง: ภาพแรงปะทะไม่เกิน 8 จุดต่อจังหวะ */
 if(tier==='subtle'){if(!many)VXB.add('hit',px,py,{pal,rot,sx:.45,sy:.45})}
 else if(tier==='light'){if(!many)VXB.add('hit',px,py,{pal,rot,sx:.74*k,sy:.74*k})}
 else if(tier==='medium'){
  if(t-(FB201.lastM||0)>420){FB201.lastM=t;addTrauma201(.3,o.dx,o.dy)}
  hitStop201(.032);
  if(!many)VXB.add(ix===1?'hitbig':'hit',px,py,{pal,rot:rot+.5,sx:ix===1?.52:.62,sy:ix===1?.52:.62});
 }else if(tier==='heavy'){
  addTrauma201(.7,o.dx,o.dy);
  hitStop201(.058);
  if(!many){VXB.add('hitbig',px,py,{pal,rot:rot+.5,sx:.95,sy:.95});VXB.add('quake',px,py+12,{pal,g:1,sx:.62,sy:.62})}
 }
}
window.feedback=feedback;
FB201.trigger=feedback;

/* ---------- 2. Popping Back-Out Damage Numbers (Zero-Alloc Bitmap Digit Atlas) ---------- */
const DMG_CHARS201='0123456789-+,.!KM';
const DMG_ATLAS201={cv:null,cw:28,ch:36,adv:{},rows:{w:0,g:1,h:2,r:3,crit:4,m:5,p:6}};
function ensureDmgAtlas201(){
 if(DMG_ATLAS201.cv)return DMG_ATLAS201;
 const cw=DMG_ATLAS201.cw,ch=DMG_ATLAS201.ch,cols=DMG_CHARS201.length;
 const pal=['#ffffff','#ffeb6b','#7dff9e','#ff6868','#ffb21a','#8fd0ff','#d2b4ff'];/* แถว 4 = คริ: ไล่เหลืองลงส้ม ขอบแดงเข้ม · 5 มานา · 6 ม่วง */
 const cv=document.createElement('canvas');
 cv.width=cw*cols;cv.height=ch*pal.length;
 const k=cv.getContext('2d');
 k.font='900 24px system-ui,sans-serif';k.textAlign='center';k.textBaseline='middle';k.lineJoin='round';k.lineWidth=6;k.strokeStyle='#0d0814';
 for(let ci=0;ci<cols;ci++){
  const chStr=DMG_CHARS201[ci];
  DMG_ATLAS201.adv[chStr]=Math.max(8,k.measureText(chStr).width*.98);/* ระยะห่างเท่าความกว้างจริง (เดิมคูณ .54 เลขทับกันอ่านไม่ออก) */
  for(let ri=0;ri<pal.length;ri++){
   const cx=ci*cw+cw*.5,cy=ri*ch+ch*.5;
   const cr=ri===4;k.lineWidth=cr?7:6;k.strokeStyle=cr?'#4a0a04':'#0d0814';
   k.strokeText(chStr,cx,cy);
   if(cr){const g=k.createLinearGradient(0,cy-10,0,cy+10);g.addColorStop(0,'#fffbd0');g.addColorStop(.45,'#ffd23c');g.addColorStop(1,'#ff6a12');k.fillStyle=g}else k.fillStyle=pal[ri];
   k.fillText(chStr,cx,cy);
  }
 }
 DMG_ATLAS201.cv=cv;
 return DMG_ATLAS201;
}
/* v5.111 เลือกแถวสีจากเฉดสีจริง (เดิมเดาจากตัวอักษรในรหัสสี ฟื้นเลือดเลยขึ้นเป็นเลขขาวเหมือนดาเมจ) */
const DMGROW201=new Map();
function dmgRow201(c,big){
 const s=String(c||'').toLowerCase();let r=DMGROW201.get(s);
 if(r===undefined){const m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(s);r=0;
  if(m){const h=m[1].length===3?m[1].replace(/./g,'$&$&'):m[1],a=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4),16),hi=Math.max(a,g,b),lo=Math.min(a,g,b),d=hi-lo;
   if(d>=60){const hue=((hi===a?(g-b)/d:hi===g?2+(b-a)/d:4+(a-g)/d)*60+360)%360;r=hue<20||hue>=330?3:hue<68?1:hue<170?2:hue<255?5:6}}
  if(DMGROW201.size<200)DMGROW201.set(s,r)}
 return big&&!r?1:r;
}
function isAtlasStr201(s){for(let i=0;i<s.length;i++)if(DMG_CHARS201.indexOf(s[i])<0)return false;return s.length>0}
const DMG_SPR201=new Map();
function getDmgSpr201(txt,c,big){
 const key=txt+'|'+(c||'#fff')+'|'+(big?1:0);
 let s=DMG_SPR201.get(key);if(s)return s;
 const fs=big?16:12,pad=big?16:8;
 const cv=document.createElement('canvas'),k=cv.getContext('2d');
 k.font='900 '+fs+'px system-ui,"Noto Sans Thai",sans-serif';
 const tw=Math.ceil(k.measureText(txt).width);
 const w=Math.max(32,tw+pad*2),h=big?30:22;
 cv.width=w*2;cv.height=h*2;k.scale(2,2);k.textAlign='center';k.textBaseline='middle';
 k.font='900 '+fs+'px system-ui,"Noto Sans Thai",sans-serif';
 k.lineJoin='round';k.lineWidth=big?4:3;k.strokeStyle='#0d0814';
 k.strokeText(txt,w/2,h/2);k.fillStyle=c||'#fff';k.fillText(txt,w/2,h/2);
 s={cv,w,h};
 if(DMG_SPR201.size>=48)DMG_SPR201.delete(DMG_SPR201.keys().next().value);
 DMG_SPR201.set(key,s);return s;
}
if(typeof dmgTxt==='function'){
 const _dt201=dmgTxt;
 dmgTxt=function(x,y,txt,c,big){
  /* คริ: เดิมเป็น 💥 + ตัวเลข ต้องสร้างภาพตัวอักษรใหม่ทุกครั้งที่ตี (กระตุก) และอีโมจิบังมอน → ตอนนี้เป็นตัวเลขทองไล่สีใบเดียวกันหมด */
  const crit=typeof txt==='string'&&txt.startsWith('💥')&&/^\d+$/.test(txt.slice(2));if(crit)txt=txt.slice(2);
  _dt201(x,y,txt,c,big);
  const last=DMGT[DMGT.length-1];
  if(last){
   last.crit=crit;
   last.vx=(Math.random()-.5)*(big?28:18);last.vy=big?-52:-38;
   const st=String(last.txt);
   if(isAtlasStr201(st)){
    const A=ensureDmgAtlas201();
    let tw=0;for(let i=0;i<st.length;i++)tw+=A.adv[st[i]]||9;
    last._at=st;last._row=crit?4:dmgRow201(last.c,last.big);last._tw=tw;
   }else{last._spr=getDmgSpr201(st,last.c,!!last.big)}
  }
  if(DMGT.length>28)DMGT.splice(0,DMGT.length-28);
 };
 window.dmgTxt=dmgTxt;
}
if(typeof drawDmgTxt==='function'){
 drawDmgTxt=function(dt){
  if(!DMGT.length)return;
  const d0=Math.min(.05,dt||.016);
  const A=ensureDmgAtlas201();
  ctx.save();
  for(let i=DMGT.length-1;i>=0;i--){
   const d=DMGT[i];d.t+=d0;
   const dur=d.big?1.05:.88;
   if(d.t>dur){DMGT.splice(i,1);continue}
   const u=d.t/dur;
   let sc=1;
   if(u<.18){const k=u/.18-1;sc=1+2.2*k*k*k+1.2*k*k;sc=Math.max(.35,sc*(d.big?1.34:1.15))}
   else if(u<.35){const k=(u-.18)/.17;sc=(d.big?1.24:1.08)-(d.big?.16:.08)*k}
   else sc=d.big?1.08:1;
   const a=u<.65?1:Math.max(0,1-(u-.65)/.35);
   const xx=d.x+(d.vx||0)*d.t*.65;
   const yy=d.y+(d.vy||-38)*d.t*(1-.35*u);
   ctx.globalAlpha=a;
   if(d.crit&&u<.5)glow(xx,yy,26*sc,15*sc,'255,150,30',.55*(1-u*2));
   if(d._at){
    const s=d._at,sz=sc*(d.crit?.86:d.big?.72:.55),sy=d._row*A.ch;
    const gw=A.cw*sz,gh=A.ch*sz;
    let cx=xx-d._tw*sz*.5;
    for(let j=0;j<s.length;j++){
     const ch=s[j],ci=DMG_CHARS201.indexOf(ch),adv=(A.adv[ch]||9)*sz;
     ctx.drawImage(A.cv,ci*A.cw,sy,A.cw,A.ch,cx+adv*.5-gw*.5,yy-gh*.5,gw,gh);
     cx+=adv;
    }
   }else{
    const spr=d._spr||(d._spr=getDmgSpr201(String(d.txt),d.c,!!d.big));
    const dw=spr.w*sc,dh=spr.h*sc;
    ctx.drawImage(spr.cv,xx-dw*.5,yy-dh*.5,dw,dh);
   }
  }
  ctx.restore();
 };
 window.drawDmgTxt=drawDmgTxt;
}

/* ---------- 3. Combat Hit-Flash, Enemy Squash-Stretch & Crit Audio Hook ---------- */
if(typeof hurtE==='function'){
 const _he201=hurtE;
 hurtE=function(e,mult,o){
  const prevHp=e?e.hp:0,wasDead=e?e.dead:true;
  const dmg=_he201.apply(this,arguments);
  try{
   if(dmg>0&&e){
    const lastD=DMGT[DMGT.length-1];
    const isCrit=!!(lastD&&lastD.big);
    e.hitFlash201=.12;
    e.hitSq201=1;
    const dx=e.x-P.x,dy=e.y-P.y;
    const ey=e.y-(e.F?16*e.sc:14);
    if(isCrit)sfx('crit');
    if(o&&o.ult){feedback('heavy',e.x,ey,{dx,dy,rgb:o.col&&/^#/.test(o.col)?null:undefined})}
    else if(isCrit||(mult||1)>=1.75||(!wasDead&&e.dead&&e.boss)){feedback('medium',e.x,ey,{dx,dy,rgb:isCrit?'255,222,110':undefined})}
    else{feedback('light',e.x,ey,{dx,dy})}
    if(!wasDead&&e.dead&&e.boss){feedback('heavy',e.x,ey,{dx,dy,rgb:'255,210,90',decal:'crack'});sfx('bossSlam')}
   }
  }catch(err){}
  return dmg;
 };
 window.hurtE=hurtE;
}

/* เสียงประจำธาตุตอนออกสกิล (ภาพของสกิลอยู่ใน 024-skill-art) */
const SND201={mage:'magic',cleric:'magic',necro:'magic',summoner:'magic',archer:'bow',sword:'slash',paladin:'slash',ninja:'slash',monk:'slash',dragoon:'slash'};
if(typeof useSkill==='function'){
 const _us201=useSkill;
 useSkill=function(i){
  const mp0=P.mp,c0=(CS.cd&&CS.cd[i])||0;
  const r=_us201.apply(this,arguments);
  try{
   if(!P.dead&&(((CS.cd&&CS.cd[i])||0)>c0+.01||P.mp<mp0-.01)){
    const k=SND201[P.cls];/* เสียงออกท่ารวม: ใช้เฉพาะตอนชุดเสียงของอาชีพ (209) ยังโหลดไม่เสร็จ */if(SKSND209.ready());else if(k==='slash')sfx(i>=2?'slashHeavy':'swing2');else if(k)sfx(P.cls==='mage'?(i===1?'thunder':'fire'):k);
    if(k==='magic'||i>=3)VXB.add(SKFX.GLY[P.cls]||'glyph',P.x,P.y,{g:1,on:P,pal:VXB.CLSC[P.cls],l:.55,sx:.42,sy:.2,gr:1.5,k:'hold'});
   }
  }catch(e){}
  return r;
 };
 window.useSkill=useSkill;
}

if(typeof castUlt==='function'){
 const _cu201=castUlt;
 castUlt=function(){
  const was=!!(typeof ULT!=='undefined'&&ULT.cast);
  const r=_cu201.apply(this,arguments);
  try{
   if(!was&&typeof ULT!=='undefined'&&ULT.cast){
    feedback('heavy',P.x,P.y-14,{rgb:VXB.CLSC[P.cls]});
   }
  }catch(e){}
  return r;
 };
 window.castUlt=castUlt;
}

/* ---------- 4. ชั้นเอฟเฟกต์เหนือหัวทุกตัว (ชั้นพื้นอยู่ใน skDraw js/031) ---------- */
function drawAir201(){if(FB201.lastScene!==D||P.dead){FB201.lastScene=D;window.HITSTOP201=0;FB201.trauma=0;FB201.kx=0;FB201.ky=0}VXB.draw(false)}
if(typeof drawDmgTxt==='function'){const _dt201b=drawDmgTxt;drawDmgTxt=function(dt){try{drawAir201()}catch(e){}return _dt201b.apply(this,arguments)};window.drawDmgTxt=drawDmgTxt}

/* ---------- 5. ท่าฟันใหม่ ----------
   จังหวะ (สัดส่วนของ atkDur ความเร็วตีเท่าเดิม ดาเมจออกที่ .42 เท่าเดิม):
   0-.20 ง้างจนสุดแขน ถ่ายน้ำหนักไปเท้าหลัง · .20-.34 ก้าวเท้าฟันเต็มวง · .34-.50 กระแทกค้าง · .50-.70 ดาบไหลตามแรง · .70-1 กลับท่าพร้อม
   ท่า 1 ฟันเฉียงจากหลังหัวลงหน้าเท้า · ท่า 2 ตวัดย้อนจากพื้นขึ้นเหนือหัว · ท่า 3 หมุนรอบตัว รอยฟันโอบหน้า-หลัง แล้วกระแทกพื้น
   ค่ามุม: 0 = ปลายดาบชี้ขึ้น บวก = ตามเข็ม · ข้างซ้ายสะท้อนจากข้างขวา · b = [เอนตัว, ย่อ, บิด] */
const eo4_201=u=>{u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,4)};
const eo3_201=u=>{u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,3)};
const eio3_201=u=>{u=Math.max(0,Math.min(1,u));return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
if(typeof SWC6==='object'&&SWC6.s&&typeof SWPH!=='undefined'){
 SWPH.splice(0,6,0,.20,.34,.50,.70,1);
 SWC6.s=[
  {I:[6,-17,.9], W:[-9,-39,-1.95],S:[17,-13,2.15],F:[13,-7,2.95],R:[7,-17,1.5], b:{W:[-9,3,0],S:[13,5,0],F:[8,4,0]}},
  {I:[7,-17,1.5],W:[-11,-9,3.95], S:[15,-37,-.15],F:[7,-43,-.95],R:[6,-20,.8],  b:{W:[-7,7,0],S:[10,-4,0],F:[4,-2,0]}}
 ];
 SWC6.d=[
  {I:[-11,-14,-.5],W:[-16,-41,-1.55],S:[9,-7,2.55],  F:[13,-6,3.15],  R:[0,-12,2.3],   b:{W:[0,-2,-8],S:[0,7,8],F:[0,4,4]}},
  {I:[0,-12,2.3],  W:[17,-19,1.05],  S:[-16,-12,5.15],F:[-18,-17,5.6],R:[-11,-14,5.6],b:{W:[0,4,9], S:[0,6,-9],F:[0,2,-4]}}
 ];
 SWC6.u=[
  {I:[11,-14,.5],  W:[16,-39,1.55],  S:[-11,-29,-2.55],F:[-14,-24,-3.0],R:[-5,-27,-1.1],b:{W:[0,-2,8],S:[0,5,-8],F:[0,2,-4]}},
  {I:[-5,-27,-1.1],W:[-15,-20,-2.35],S:[15,-38,1.75],  F:[18,-33,2.3],  R:[11,-20,.8],  b:{W:[0,4,-9],S:[0,-4,8],F:[0,0,4]}}
 ];
 swPose6=function(c,d,p){
  const K=SWC6[swKey6(d)][c],f=d==='l'?-1:1,sd=d==='l'||d==='r';
  const L=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
  let v;
  if(p<SWPH[1])v=L(K.I,K.W,eo3_201(p/SWPH[1]));
  else if(p<SWPH[2])v=L(K.W,K.S,eo3_201((p-SWPH[1])/(SWPH[2]-SWPH[1])));
  else if(p<SWPH[3])v=L(K.S,K.F,.16*((p-SWPH[2])/(SWPH[3]-SWPH[2])));
  else if(p<SWPH[4])v=L(K.S,K.F,.16+.84*eo3_201((p-SWPH[3])/(SWPH[4]-SWPH[3])));
  else v=L(K.F,K.R,eio3_201((p-SWPH[4])/(SWPH[5]-SWPH[4])));
  if(sd){v[0]*=f;v[2]*=f}
  return v;
 };
 window.swPose6=swPose6;
}
/* เท้าก้าวตอนฟัน: 0 = ยืนปกติ 1 = ก้าวกว้างสุด (ใช้ใน sideLegs และขาด้านหน้า/หลัง) */
window.stance201=function(){const p=P.at;if(p<0||P.tool!=='sword'||(typeof isRng==='function'&&isRng()))return 0;return p<SWPH[1]?.25*eo3_201(p/SWPH[1]):p<SWPH[2]?.25+.75*eo4_201((p-SWPH[1])/(SWPH[2]-SWPH[1])):p<.6?1:1-eio3_201((p-.6)/.4)};

/* รอยฟัน 1 ใบ: หัวรอยเกาะปลายดาบ เริ่มจากมุมง้าง */
const SLR201={sword:1,paladin:1.1,dragoon:1.16,ninja:.94,monk:.9,none:.96};
function drawCrescent201(cx,cy,a0,dir,s,u,pal,al,type){if(u<=0||u>=1)return;ctx.save();ctx.translate(cx,cy);ctx.scale(1,.9);VXB.blit(type||'slash',pal,u,0,0,a0-Math.PI/2,s,s*dir,al==null?1:al);ctx.restore()}
if(typeof swRibbon6==='function'){
 swRibbon6=function(x,by,c,d,p){
  const u=(p-SWPH[1])/.5;if(u<=0||u>=1)return;
  const K=SWC6[swKey6(d)][c],f=d==='l'?-1:1,sd=d==='l'||d==='r',a0=K.W[2]*(sd?f:1),a1=K.S[2]*(sd?f:1),dir=a1>a0?1:-1,s=SLR201[P.cls]||1,pal=slashPal201();
  const cx=x+(sd?f*7:c?-1:1),cy=by-(sd?21:d==='d'?17:27);
  drawCrescent201(cx,cy,a0,dir,s,u,pal,1,c?'slash2':'slash');
  if(P.cls==='ninja')drawCrescent201(cx,cy,a0+.5*dir,dir,s*.78,(u-.1)/.9,VXB.CLSC.sniper,.85,'slash2');
 };
 window.swRibbon6=swRibbon6;
}
if(typeof swFlash6==='function'){swFlash6=function(){};window.swFlash6=swFlash6}
/* ท่า 3: รอยหมุนรอบตัว วาดครึ่งหลังก่อนตัว ครึ่งหน้าหลังตัว (ดู heroBody ด้านล่าง) */
if(typeof slashTrail==='function'){const _st201=slashTrail;slashTrail=function(cx,cy,from,to,r,tier,al){if(typeof swOn6==='function'&&swOn6()&&P.cmb===2)return;return _st201.apply(this,arguments)};window.slashTrail=slashTrail}
if(typeof tipSpark==='function'){tipSpark=function(){}}
function spinArt201(front){const p=P.at,u=(p-.16)/.62;if(u<=0||u>=1)return;const sg=P.spinDir==='l'?-1:1,s=(SLR201[P.cls]||1)*1.12,pal=slashPal201(),x=P.x,y=P.y-13;
 SKFX.half(front,x,y,96,()=>{ctx.save();ctx.translate(x,y);ctx.scale(1,.5);VXB.blit('spin',pal,u,0,0,-Math.PI*.25*sg,s*sg,s,1);if(u>.12)VXB.blit('spin',pal,(u-.12)/.88,0,-26,Math.PI*.6*sg,s*.76*sg,s*.76,.75);ctx.restore()})}

/* หอกมังกรท่า 1: แทงทะลวง */
function drawDragoonThrust201(x,by,d,f,TOP,held,p,pal){
 const v=DIRV[d]||[f,0],vx=v[0],vy=v[1],side=d==='l'||d==='r';
 const [sx,sy]=typeof swShoulder6==='function'?swShoulder6(x,by,d,f):[x+f,by-24];
 const off=side?[x-f*2,by-24]:d==='d'?[x+9,by-24]:[x-9,by-24];
 let reach;
 if(p<.20)reach=-12*eo3_201(p/.20);else if(p<.32)reach=-12+32*eo4_201((p-.20)/.12);else if(p<.50)reach=20;else if(p<.72)reach=20-6*eo3_201((p-.50)/.22);else reach=14*(1-eio3_201((p-.72)/.28));
 const ang=Math.atan2(vx,-vy),hx=sx+vx*(3+reach),hy=sy+5+vy*(reach*.72),ox=off[0]+vx*(reach*.45-2),oy=off[1]+5+vy*(reach*.35);
 if(typeof swArm6==='function'){swArm6(off[0],off[1],ox,oy,TOP,side?-f:d==='d'?1:-1);swArm6(sx,sy,hx,hy,TOP,side?f:d==='d'?-1:1)}
 held(hx,hy,ang);
 VXB.blit('thrust',pal,(p-.20)/.5,hx+vx*52,hy+vy*52,Math.atan2(vy,vx),1.02,1.15,1);
}
/* หมัดมังค์ท่า 1-2 */
function drawMonkPunch201(x,by,d,f,TOP,held,p,pal){
 const v=DIRV[d]||[f,0],vx=v[0],vy=v[1],side=d==='l'||d==='r',c=P.cmb===1?1:0;
 const sh=typeof swShoulder6==='function'?swShoulder6(x,by,d,f):[x+f,by-24],ot=side?[x-f*2,by-24]:d==='d'?[x+10,by-24]:[x-10,by-24];
 const [sx,sy]=c?ot:sh,off=c?sh:ot;let reach,up=0;
 if(p<.18)reach=-9*eo3_201(p/.18);else if(p<.30)reach=-9+30*eo4_201((p-.18)/.12);else if(p<.46)reach=21;else if(p<.70)reach=21-7*eo3_201((p-.46)/.24);else reach=14*(1-eio3_201((p-.70)/.30));
 if(c)up=-6*Math.max(0,Math.min(1,(p-.18)/.12))*(1-eio3_201((p-.6)/.4));
 const hx=sx+vx*reach,hy=sy+5+vy*(reach*.75)+up,ox=off[0]-vx*(4+Math.max(0,reach)*.3),oy=off[1]+8-vy*(Math.max(0,reach)*.15);
 if(typeof swArm6==='function'){swArm6(off[0],off[1],ox,oy,TOP,side?-f:d==='d'?1:-1);swArm6(sx,sy,hx,hy,TOP,side?f:d==='d'?-1:1)}
 held(hx,hy,Math.atan2(vx,-vy));
 const u=(p-.18)/.5,a=Math.atan2(vy,vx);if(u>0&&u<1){VXB.blit('fist',pal,0,hx+vx*(10+22*eo4_201(u*1.6)),hy+vy*(10+22*eo4_201(u*1.6)),a,.6,(vx<0?-1:1)*.6,1-u*u);VXB.blit('thrust',pal,u,hx+vx*34,hy+vy*34,a,.66,.95,.8)}
}
if(typeof slashFx==='function'){
 const _sf201=slashFx;
 slashFx=function(x,by,d,side,f,TOP,held){
  if(typeof swOn6==='function'&&swOn6()&&!P.skAt){
   const p=P.at,pal=slashPal201(),grow=p>SWPH[1]*.7&&p<SWPH[4]?1.16:1;
   const H=grow===1?held:(hx,hy,a)=>{ctx.save();ctx.translate(hx,hy);ctx.scale(grow,grow);ctx.translate(-hx,-hy);held(hx,hy,a);ctx.restore()};/* ใบดาบใหญ่ขึ้นนิดตอนฟัน อ่านท่าง่ายบนจอเล็ก */
   if(P.cls==='monk'&&P.cmb!==2){drawMonkPunch201(x,by,d,f,TOP,held,p,pal);return}
   if(P.cls==='dragoon'&&P.cmb===0){drawDragoonThrust201(x,by,d,f,TOP,H,p,pal);return}
   return _sf201.call(this,x,by,d,side,f,TOP,H);
  }
  return _sf201.apply(this,arguments);
 };
 window.slashFx=slashFx;
}

/* ทั้งตัวพุ่งเข้าใส่: ถอยง้าง → ก้าวพรวด → ค้าง → กลับ (ภาพล้วน ไม่ย้ายตำแหน่งจริง ไม่เปลี่ยนระยะโดน) */
if(typeof heroBody==='function'){
 const _hb201=heroBody;
 heroBody=function(){
  if(typeof swOn6!=='function'||!swOn6()||window.SKPOSE57||window.GHOST143||window.__lbav65)return _hb201.apply(this,arguments);
  const p=P.at,d=P.dir,v=DIRV[d]||[1,0];let lunge=0,sx=1,sy=1,lift=0;
  if(P.cmb===2){
   if(p<.16){const u=eo3_201(p/.16);sx=1+.12*u;sy=1-.15*u}
   else if(p<.70){const u=Math.sin((p-.16)/.54*Math.PI);sx=1-.05*u;sy=1+.07*u;lift=7*u}
   else if(p<.80){const u=(p-.70)/.10;sx=1+.12*(1-u);sy=1-.13*(1-u)}
   if(!window._drawingOther&&!window.__IN_OTHER8){if(p>=.69&&!P._ld201){P._ld201=1;VXB.add('quake',P.x,P.y+1,{pal:slashPal201(),g:1,sx:.72,sy:.72});addTrauma201(.34)}else if(p<.5)P._ld201=0}
   spinArt201(false);
  }else{
   const mul=P.cls==='dragoon'&&P.cmb===0?1.3:P.cls==='monk'?1.15:1;
   if(p<SWPH[1]){const u=eo3_201(p/SWPH[1]);lunge=-6*u*mul;sx=1+.07*u;sy=1-.09*u}
   else if(p<SWPH[2]){const u=eo4_201((p-SWPH[1])/(SWPH[2]-SWPH[1]));lunge=(-6+18*u)*mul;sx=1-.05*Math.sin(u*Math.PI);sy=1+.08*Math.sin(u*Math.PI)}
   else if(p<SWPH[3])lunge=12*mul;
   else if(p<SWPH[4])lunge=(12-5*eo3_201((p-SWPH[3])/(SWPH[4]-SWPH[3])))*mul;
   else lunge=7*(1-eio3_201((p-SWPH[4])/(1-SWPH[4])))*mul;
   if(p>=SWPH[1]&&!P._ft201&&!window._drawingOther&&!window.__IN_OTHER8){P._ft201=1;VXB.add('puff',P.x-v[0]*8,P.y-v[1]*5+1,{pal:'205,190,160',g:1,sx:1,sy:.7})}else if(p<SWPH[1])P._ft201=0;
  }
  ctx.save();
  ctx.translate(P.x+v[0]*lunge,P.y+v[1]*lunge*.55-lift);
  ctx.scale(sx,sy);
  ctx.translate(-P.x,-P.y);
  try{_hb201.apply(this,arguments)}finally{ctx.restore()}
  if(P.cmb===2)spinArt201(true);
 };
 window.heroBody=heroBody;
}
/* วาดภาพรอยฟันของอาชีพที่เล่นเก็บไว้ตอนเครื่องว่าง ครั้งแรกที่ฟันจะได้ไม่สะดุด */
let WARM201='';setInterval(()=>{try{if(!P.armor.sword||PAUSED||typeof gameOn!=='undefined'&&!gameOn)return;const a=slashPal201(),k=P.cls+'|'+VXB.near(a)+'|'+(Z*RES).toFixed(2);if(k===WARM201)return;WARM201=k;VXB.warm(SKFX.book(P.cls,a))}catch(e){}},1500);
window.SLASH201={drawCrescent:drawCrescent201,drawDragoonThrust:drawDragoonThrust201,drawMonkPunch:drawMonkPunch201,spin:spinArt201,palette:slashPal201};
}catch(e){console.warn('vfx201',e)}
