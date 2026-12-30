// =====================================================================
// combat-feel-vfx (v5.107) — Pillar 3: Action Combat Game Feel & 3-Layer Skill VFX
//   1) Unified tiered feedback(tier, x, y, opts): Trauma-squared directional shake +
//      capped real-time Hit-Stop (never breaks hitboxes/scene switches) + shockwaves + sparks
//   2) Popping back-out damage numbers (DMGT) with crit starburst + crisp dark stroke
//   3) Impact Hit-Flash & enemy squash-stretch + crit audio hook on hurtE
//   4) 3-Layer Class Signature Skill VFX (ground 2.5D rune telegraph -> dual-layer core ->
//      lingering embers/petals/ground cracks) with particle caps & scene-switch cleanup
// =====================================================================
try{
const reduced201=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Trauma-Squared Directional Camera Shake + Safe Hit-Stop ---------- */
const FB201={trauma:0,kx:0,ky:0,ang:0,lastScene:null,decals:[],sparks:[],rings:[],bolts:[]};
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
 FB201.trauma=Math.min(1,FB201.trauma+(amt||0));
 if(dx||dy){
  const d=Math.hypot(dx,dy)||1;
  FB201.kx=Math.max(-9,Math.min(9,FB201.kx+(dx/d)*amt*9));
  FB201.ky=Math.max(-9,Math.min(9,FB201.ky+(dy/d)*amt*9));
 }
}

/* Route legacy shake(a,t) cleanly into trauma system too */
if(typeof shake==='function'){
 const _sh201=shake;
 shake=function(a,t){
  addTrauma201(Math.min(.9,(a||3)/11));
  try{_sh201(Math.min(a||0,4),Math.min(t||.12,.14))}catch(e){}
 };
 window.shake=shake;
}

if(typeof cam==='function'){
 const _cam201=cam;
 cam=function(a,b,c){
  const r=_cam201.apply(this,arguments);
  const dt=Math.min(.05,typeof DT==='number'&&DT>0?DT:.016);
  if(FB201.trauma>0||Math.abs(FB201.kx)+Math.abs(FB201.ky)>.05){
   const sq=FB201.trauma*FB201.trauma*11;
   const t=performance.now()*.055;
   const ox=(Math.sin(t*1.7)+Math.cos(t*2.9))*.5*sq+FB201.kx;
   const oy=(Math.cos(t*2.1)-Math.sin(t*3.3))*.5*sq+FB201.ky;
   FB201.trauma=Math.max(0,FB201.trauma-dt*2.4);
   FB201.kx*=Math.pow(.004,dt);FB201.ky*=Math.pow(.004,dt);
   if(Math.abs(FB201.kx)<.05)FB201.kx=0;
   if(Math.abs(FB201.ky)<.05)FB201.ky=0;
   return [r[0]+ox,r[1]+oy];
  }
  return r;
 };
 window.cam=cam;
}

const CLS_PAL201={
 sword:{rgb:'140,210,255',core:'#f0fbff',edge:'#3898ff',kind:'slash'},
 paladin:{rgb:'255,222,120',core:'#fffbe0',edge:'#f2a820',kind:'holy'},
 ninja:{rgb:'255,82,138',core:'#ffe8f2',edge:'#9224b8',kind:'shadow'},
 mage:{rgb:'160,126,255',core:'#f4ecff',edge:'#6a38ff',kind:'arcane'},
 cleric:{rgb:'170,242,255',core:'#ffffff',edge:'#52c8ff',kind:'holy'},
 necro:{rgb:'96,255,168',core:'#e6fff2',edge:'#169c5c',kind:'soul'},
 archer:{rgb:'255,212,96',core:'#fff8d6',edge:'#e08c18',kind:'wind'},
 sniper:{rgb:'104,236,255',core:'#f0ffff',edge:'#1898e0',kind:'rail'},
 monk:{rgb:'255,168,74',core:'#fff2d0',edge:'#e85814',kind:'chi'},
 dragoon:{rgb:'255,96,72',core:'#fff0dc',edge:'#d42218',kind:'flame'},
 summoner:{rgb:'152,235,108',core:'#f2ffe0',edge:'#3aa828',kind:'nature'},
 none:{rgb:'240,224,180',core:'#ffffff',edge:'#d4a840',kind:'slash'}
};

function spawnRing201(x,y,rMax,rgb,l,lw){
 if(FB201.rings.length>36)FB201.rings.shift();
 FB201.rings.push({x,y,rMax:rMax||36,rgb:rgb||'255,240,180',t:0,l:l||.32,lw:lw||3});
}
function spawnSpark201(x,y,n,rgb,spd,up){
 const cap=reduced201()?28:110;
 for(let i=0;i<n;i++){
  if(FB201.sparks.length>=cap)FB201.sparks.shift();
  const a=Math.random()*6.283,v=(spd||110)*(.45+Math.random()*.85);
  FB201.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.65-(up||45)*Math.random(),t:0,l:.28+Math.random()*.32,rgb:rgb||'255,235,170',sz:1.6+Math.random()*2.2});
 }
}
function spawnDecal201(x,y,r,kind,rgb,l){
 if(FB201.decals.length>14)FB201.decals.shift();
 FB201.decals.push({x,y,r:r||28,kind:kind||'crack',rgb:rgb||'255,180,90',t:0,l:l||2.0,seed:Math.random()*10});
}
function spawnBolt201(x0,y0,x1,y1,rgb,l){
 if(FB201.bolts.length>14)FB201.bolts.shift();
 const pts=[[x0,y0]];const seg=5;
 for(let i=1;i<seg;i++){
  const u=i/seg;
  pts.push([x0+(x1-x0)*u+(Math.random()-.5)*18,y0+(y1-y0)*u+(Math.random()-.5)*14]);
 }
 pts.push([x1,y1]);
 FB201.bolts.push({pts,rgb:rgb||'170,225,255',t:0,l:l||.24});
}

function feedback(tier,x,y,o){
 o=o||{};
 const px=x==null?P.x:x,py=y==null?P.y-14:y;
 const pal=CLS_PAL201[o.cls||P.cls]||CLS_PAL201.none;
 const rgb=o.rgb||pal.rgb;
 if(tier==='subtle'){
  spawnSpark201(px,py,3,rgb,65,25);
 }else if(tier==='light'){
  addTrauma201(.18,o.dx,o.dy);
  spawnSpark201(px,py,6,rgb,115,40);
  spawnRing201(px,py+8,22,rgb,.22,2.2);
 }else if(tier==='medium'){
  addTrauma201(.42,o.dx,o.dy);
  hitStop201(.032);
  spawnSpark201(px,py,12,rgb,160,65);
  spawnRing201(px,py+8,38,rgb,.30,3.2);
 }else if(tier==='heavy'){
  addTrauma201(.78,o.dx,o.dy);
  hitStop201(.058);
  spawnSpark201(px,py,22,rgb,220,90);
  spawnRing201(px,py+10,64,rgb,.44,4.5);
  spawnDecal201(px,py+12,34,o.decal||'crack',rgb,2.2);
 }
}
window.feedback=feedback;
FB201.trigger=feedback;
FB201.spawnRing=spawnRing201;
FB201.spawnSpark=spawnSpark201;
FB201.spawnDecal=spawnDecal201;
FB201.spawnBolt=spawnBolt201;

/* ---------- 2. Popping Back-Out Damage Numbers (Zero-Alloc Bitmap Digit Atlas) ---------- */
const DMG_CHARS201='0123456789-+,.!KM';
const DMG_ATLAS201={cv:null,cw:28,ch:36,adv:{},rows:{w:0,g:1,h:2,r:3}};
function ensureDmgAtlas201(){
 if(DMG_ATLAS201.cv)return DMG_ATLAS201;
 const cw=DMG_ATLAS201.cw,ch=DMG_ATLAS201.ch,cols=DMG_CHARS201.length;
 const pal=['#ffffff','#ffeb6b','#7dff9e','#ff6868'];
 const cv=document.createElement('canvas');
 cv.width=cw*cols;cv.height=ch*pal.length;
 const k=cv.getContext('2d');
 k.font='900 24px system-ui,sans-serif';k.textAlign='center';k.textBaseline='middle';k.lineJoin='round';k.lineWidth=6;k.strokeStyle='#0d0814';
 for(let ci=0;ci<cols;ci++){
  const chStr=DMG_CHARS201[ci];
  DMG_ATLAS201.adv[chStr]=Math.max(8,Math.ceil(k.measureText(chStr).width*.54)+1);
  for(let ri=0;ri<pal.length;ri++){
   const cx=ci*cw+cw*.5,cy=ri*ch+ch*.5;
   k.strokeText(chStr,cx,cy);
   k.fillStyle=pal[ri];
   k.fillText(chStr,cx,cy);
  }
 }
 DMG_ATLAS201.cv=cv;
 return DMG_ATLAS201;
}
function dmgRow201(c,big){
 if(big)return 1;
 const s=String(c||'').toLowerCase();
 if(s.includes('ffd')||s.includes('ffe')||s.includes('ff0')||s.includes('fb'))return 1;
 if(s.includes('6f')||s.includes('7f')||s.includes('8f')||s.includes('4f')||s.includes('0f0')||s.includes('5e'))return 2;
 if(s.includes('ff4')||s.includes('ff5')||s.includes('ff6')||s.includes('f44')||s.includes('e44')||s.includes('e04'))return 3;
 return 0;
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
  _dt201(x,y,txt,c,big);
  const last=DMGT[DMGT.length-1];
  if(last){
   last.vx=(Math.random()-.5)*(big?28:18);last.vy=big?-52:-38;
   const st=String(last.txt);
   if(isAtlasStr201(st)){
    const A=ensureDmgAtlas201();
    let tw=0;for(let i=0;i<st.length;i++)tw+=A.adv[st[i]]||9;
    last._at=st;last._row=dmgRow201(last.c,last.big);last._tw=tw;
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
   if(d.big){
    ctx.fillStyle='rgba(255,214,74,.24)';
    ctx.beginPath();ctx.ellipse(xx,yy,18*sc,9*sc,0,0,7);ctx.fill();
   }
   if(d._at){
    const s=d._at,sz=sc*(d.big?.72:.55),sy=d._row*A.ch;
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

/* Hook skill casts & ultimates for signature 3-layer VFX + elemental SFX */
if(typeof useSkill==='function'){
 const _us201=useSkill;
 useSkill=function(i){
  const mp0=P.mp,c0=(CS.cd&&CS.cd[i])||0;
  const r=_us201.apply(this,arguments);
  try{
   if(!P.dead&&(((CS.cd&&CS.cd[i])||0)>c0+.01||P.mp<mp0-.01)){
    const pal=CLS_PAL201[P.cls]||CLS_PAL201.none;
    const v=DIRV[P.dir]||[1,0];
    const tx=P.x+v[0]*42,ty=P.y-12+v[1]*28;
    spawnRing201(P.x,P.y+2,i>=2?52:34,pal.rgb,.42,i>=2?3.8:2.6);
    spawnSpark201(P.x,P.y-14,i>=2?16:9,pal.rgb,145,75);
    if(i>=2)spawnDecal201(P.x,P.y+2,32,pal.kind==='holy'?'rune':pal.kind==='flame'?'scorch':'crack',pal.rgb,2.4);
    if(pal.kind==='arcane'||pal.kind==='holy'){
     sfx(P.cls==='mage'?(i===0?'fire':i===1?'thunder':'fire'):'magic');
     if(P.cls==='mage'||P.cls==='cleric')spawnBolt201(tx,ty-54,tx,ty+10,pal.rgb,.28);
    }else if(pal.kind==='soul'){
     sfx('magic');spawnBolt201(P.x,P.y-16,tx,ty,pal.rgb,.26);
    }else if(pal.kind==='slash'||pal.kind==='shadow'||pal.kind==='chi'||pal.kind==='flame'){
     sfx(i>=2?'slashHeavy':'swing2');
    }else if(pal.kind==='wind'){sfx('bow')}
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
    const pal=CLS_PAL201[P.cls]||CLS_PAL201.none;
    sfx('ult');
    feedback('heavy',P.x,P.y-14,{rgb:pal.rgb,decal:'rune'});
    spawnRing201(P.x,P.y+2,92,pal.rgb,.65,5.5);
    for(let k=0;k<4;k++){
     const a=k*Math.PI/2+.4;
     spawnBolt201(P.x+Math.cos(a)*60,P.y-75,P.x+Math.cos(a)*46,P.y+Math.sin(a)*20,pal.rgb,.42);
    }
   }
  }catch(e){}
  return r;
 };
 window.castUlt=castUlt;
}

/* ---------- 4. 3-Layer World VFX Renderer (Zero-Work Fast Path when Idle) ---------- */
function tickAndDrawVfx201(dt){
 /* Idempotent cleanup on scene change or player death */
 if(FB201.lastScene!==D||P.dead){
  FB201.lastScene=D;
  FB201.decals.length=0;FB201.sparks.length=0;FB201.rings.length=0;FB201.bolts.length=0;
  window.HITSTOP201=0;FB201.trauma=0;FB201.kx=0;FB201.ky=0;
  return;
 }
 if(!FB201.decals.length&&!FB201.rings.length&&!FB201.bolts.length&&!FB201.sparks.length)return;
 const d=Math.min(.05,dt||.016);
 /* Layer 3: Ground decals (scorch / cracks / rune echoes in 2.5D perspective — zero gradient allocs!) */
 for(let i=FB201.decals.length-1;i>=0;i--){
  const g=FB201.decals[i];g.t+=d;
  if(g.t>=g.l){FB201.decals.splice(i,1);continue}
  const a=Math.min(1,(g.l-g.t)/.6)*.52;
  ctx.save();ctx.translate(g.x,g.y);ctx.scale(1,.46);ctx.globalAlpha=a;
  if(g.kind==='rune'){
   ctx.strokeStyle='rgba('+g.rgb+',.9)';ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(0,0,g.r,0,7);ctx.stroke();
   ctx.beginPath();ctx.arc(0,0,g.r*.68,0,7);ctx.stroke();
  }else{
   ctx.fillStyle='rgba(12,6,4,.48)';ctx.beginPath();ctx.arc(0,0,g.r*.8,0,7);ctx.fill();
   ctx.strokeStyle='rgba(16,8,4,.75)';ctx.lineWidth=1.8;ctx.beginPath();
   for(let k=0;k<5;k++){
    const ang=g.seed+k*1.256;
    ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*g.r*.55,Math.sin(ang)*g.r*.55);
    ctx.lineTo(Math.cos(ang+.22)*g.r*.95,Math.sin(ang+.22)*g.r*.95);
   }
   ctx.stroke();
  }
  ctx.restore();
 }
 /* Layer 2: 2.5D Perspective Shockwave Rings (dark contrast rim + bright white core) */
 for(let i=FB201.rings.length-1;i>=0;i--){
  const r=FB201.rings[i];r.t+=d;
  if(r.t>=r.l){FB201.rings.splice(i,1);continue}
  const u=r.t/r.l,e=1-Math.pow(1-u,3),rad=6+r.rMax*e,a=1-u;
  ctx.save();ctx.translate(r.x,r.y);ctx.scale(1,.48);
  ctx.strokeStyle='rgba(10,6,18,'+(a*.32)+')';ctx.lineWidth=r.lw*(1-u)+4;
  ctx.beginPath();ctx.arc(0,0,rad,0,7);ctx.stroke();
  ctx.globalCompositeOperation='lighter';
  ctx.strokeStyle='rgba('+r.rgb+','+(a*.85)+')';ctx.lineWidth=r.lw*(1-u)+1.8;
  ctx.beginPath();ctx.arc(0,0,rad,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,'+(a*.9)+')';ctx.lineWidth=Math.max(.8,(r.lw*(1-u))*.45);
  ctx.beginPath();ctx.arc(0,0,rad,0,7);ctx.stroke();
  ctx.restore();
 }
 /* Layer 2B: Crisp Jagged Energy / Lightning Bolts with Forked Crackle */
 for(let i=FB201.bolts.length-1;i>=0;i--){
  const b=FB201.bolts[i];b.t+=d;
  if(b.t>=b.l){FB201.bolts.splice(i,1);continue}
  const a=1-b.t/b.l;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(b.pts[0][0],b.pts[0][1]);
  for(let k=1;k<b.pts.length;k++)ctx.lineTo(b.pts[k][0],b.pts[k][1]);
  ctx.strokeStyle='rgba('+b.rgb+','+(a*.75)+')';ctx.lineWidth=3.6*a+1.4;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,'+a+')';ctx.lineWidth=1.4*a+.5;ctx.stroke();
  if(b.pts.length>=4){
   const mp=b.pts[2];
   ctx.beginPath();ctx.moveTo(mp[0],mp[1]);ctx.lineTo(mp[0]+11,mp[1]+9);ctx.moveTo(mp[0],mp[1]);ctx.lineTo(mp[0]-10,mp[1]+12);
   ctx.strokeStyle='rgba('+b.rgb+','+(a*.65)+')';ctx.lineWidth=1.8*a+.6;ctx.stroke();
  }
  ctx.restore();
 }
 /* Layer 3B: Rising Directional Sparks & Embers */
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let i=FB201.sparks.length-1;i>=0;i--){
  const s=FB201.sparks[i];s.t+=d;
  if(s.t>=s.l){FB201.sparks.splice(i,1);continue}
  s.x+=s.vx*d;s.y+=s.vy*d;s.vx*=Math.pow(.08,d);s.vy+=120*d;
  const a=1-s.t/s.l,sz=s.sz*(.4+.6*a);
  ctx.fillStyle='rgba('+s.rgb+','+(a*.88)+')';
  ctx.beginPath();ctx.arc(s.x,s.y,sz*1.3,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,'+a+')';
  ctx.beginPath();ctx.arc(s.x,s.y,sz*.55,0,7);ctx.fill();
 }
 ctx.restore();
}
FB201.render=tickAndDrawVfx201;

if(typeof HERO_PIPE!=='undefined'&&HERO_PIPE.add){
 HERO_PIPE.add('vfx201_world',{
  when:()=>!window.__IN_OTHER8&&!(ctx&&ctx.canvas&&!ctx.canvas.isConnected),
  after(){try{tickAndDrawVfx201(typeof DT==='number'?DT:.016)}catch(e){}}
 });
}

/* ---------- 5. AAA 5-Phase Melee Slash Choreography & Tapered Crescent VFX (v5.110) ---------- */
const SLASH_PAL201={
 sword:{dark:'rgba(10,22,58,.58)',outer:'#1d78ff',mid:'#66e2ff',core:'#ffffff',rgb:'102,226,255'},
 paladin:{dark:'rgba(66,28,4,.58)',outer:'#e68a10',mid:'#ffe36e',core:'#fffef2',rgb:'255,227,110'},
 ninja:{dark:'rgba(34,4,46,.68)',outer:'#9e18cf',mid:'#ff3b82',core:'#fff2f8',rgb:'255,66,138'},
 dragoon:{dark:'rgba(56,8,4,.62)',outer:'#dc2614',mid:'#ff8c2c',core:'#fff6dc',rgb:'255,118,52'},
 monk:{dark:'rgba(60,18,4,.58)',outer:'#e85a10',mid:'#ffc040',core:'#fff9e0',rgb:'255,180,64'},
 none:{dark:'rgba(18,18,46,.56)',outer:'#489cff',mid:'#ffe288',core:'#ffffff',rgb:'255,226,136'}
};

function slashPal201(){
 const base=SLASH_PAL201[P.cls]||SLASH_PAL201.none;
 try{
  const skin=typeof window.weaponSkin145==='function'&&window.weaponSkin145();
  if(skin&&typeof FWPN!=='undefined'&&FWPN[skin]&&FWPN[skin].glow){
   const rgb=FWPN[skin].glow;
   return {dark:base.dark,outer:'rgb('+rgb+')',mid:base.mid,core:base.core,rgb};
  }
  if(typeof wAura==='function'){
   const wa=wAura();
   if(wa&&wa.rgb){
    return {dark:base.dark,outer:'rgb('+wa.rgb+')',mid:wa.rgb2?'rgb('+wa.rgb2+')':base.mid,core:base.core,rgb:wa.rgb};
   }
  }
 }catch(e){}
 return base;
}

const eo4_201=u=>{u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,4)};
const eo3_201=u=>{u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,3)};
const eio3_201=u=>{u=Math.max(0,Math.min(1,u));return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};

/* Smooth tapered multi-layer anime crescent in (sin(a), -cos(a)) blade coordinates */
function drawCrescent201(cx,cy,aTail,aHead,R,thick,pal,al,opts){
 if(al<=.01||Math.abs(aHead-aTail)<.08)return;
 opts=opts||{};
 const N=opts.segs||20,span=aHead-aTail;
 const ox=new Float32Array(N+1),oy=new Float32Array(N+1);
 const ix=new Float32Array(N+1),iy=new Float32Array(N+1);
 const mx=new Float32Array(N+1),my=new Float32Array(N+1);
 const cx2=new Float32Array(N+1),cy2=new Float32Array(N+1);
 const dx2=new Float32Array(N+1),dy2=new Float32Array(N+1);
 for(let k=0;k<=N;k++){
  const u=k/N,a=aTail+span*u,sa=Math.sin(a),ca=-Math.cos(a);
  const bulge=1+.08*Math.sin(u*Math.PI);
  const rOut=R*bulge;
  const w=thick*Math.pow(u,.62)*Math.sin(Math.pow(u,.82)*Math.PI);
  ox[k]=cx+sa*rOut;oy[k]=cy+ca*rOut;
  ix[k]=cx+sa*Math.max(4,rOut-w);iy[k]=cy+ca*Math.max(4,rOut-w);
  mx[k]=cx+sa*Math.max(4,rOut-w*.64);my[k]=cy+ca*Math.max(4,rOut-w*.64);
  cx2[k]=cx+sa*Math.max(4,rOut-w*.24);cy2[k]=cy+ca*Math.max(4,rOut-w*.24);
  dx2[k]=cx+sa*Math.max(2,rOut-w-3.5);dy2[k]=cy+ca*Math.max(2,rOut-w-3.5);
 }
 const fillBand=(ax,ay,bx,by,fromK)=>{
  ctx.beginPath();
  ctx.moveTo(ax[fromK],ay[fromK]);
  for(let k=fromK+1;k<=N;k++)ctx.lineTo(ax[k],ay[k]);
  for(let k=N;k>=fromK;k--)ctx.lineTo(bx[k],by[k]);
  ctx.closePath();ctx.fill();
 };
 ctx.save();
 /* Layer 1: Dark contrast silhouette rim so bright blade pops on grass, sand, stone & dark maps */
 ctx.globalCompositeOperation='source-over';
 ctx.globalAlpha=al*.92;ctx.fillStyle=pal.dark;
 fillBand(ox,oy,dx2,dy2,0);
 /* Layer 2: Outer energy crescent glow */
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=al*.72;ctx.fillStyle=pal.outer;
 fillBand(ox,oy,ix,iy,0);
 /* Layer 3: Vibrant mid crescent body */
 ctx.globalCompositeOperation='source-over';
 ctx.globalAlpha=al*.88;ctx.fillStyle=pal.mid;
 fillBand(ox,oy,mx,my,2);
 /* Layer 4: Razor-white pure core hugging the leading edge */
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=al*.98;ctx.fillStyle=pal.core;
 fillBand(ox,oy,cx2,cy2,Math.floor(N*.25));
 /* Layer 5: Sharp outer wind-shear speed arcs */
 if(!opts.noWind){
  ctx.lineCap='round';
  for(let s=0;s<2;s++){
   const rr=R+(s===0?4.5:9),k0=Math.floor(N*(s===0?.38:.58)),k1=Math.min(N,N-s);
   ctx.globalAlpha=al*(s===0?.65:.42);
   ctx.strokeStyle=s===0?pal.core:pal.mid;
   ctx.lineWidth=s===0?1.4:1.0;
   ctx.beginPath();
   for(let k=k0;k<=k1;k++){
    const a=aTail+span*(k/N),px=cx+Math.sin(a)*rr,py=cy-Math.cos(a)*rr;
    k===k0?ctx.moveTo(px,py):ctx.lineTo(px,py);
   }
   ctx.stroke();
  }
 }
 /* Layer 6: Directional leading-edge sparks */
 if(!opts.noSparks&&al>.22){
  const sg=Math.sign(span)||1,tx=Math.cos(aHead)*sg,ty=Math.sin(aHead)*sg;
  for(let i=0;i<3;i++){
   const back=aHead-span*(.05+i*.11),rr=R-2+(i-1)*5;
   const sx=cx+Math.sin(back)*rr,sy=cy-Math.cos(back)*rr;
   const len=(6+i*2.5)*al;
   ctx.globalAlpha=al*(.85-i*.18);
   ctx.strokeStyle=i===0?'#ffffff':pal.mid;
   ctx.lineWidth=i===0?1.6:1.1;
   ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-tx*len,sy-ty*len);ctx.stroke();
  }
 }
 ctx.restore();
}

/* Crisp 4-point anime glint (anticipation charge & peak impact flash) */
function drawStarGlint201(px,py,sz,al,pal,rot,cross){
 if(al<=.01||sz<=.5)return;
 ctx.save();ctx.translate(px,py);if(rot)ctx.rotate(rot);
 ctx.globalCompositeOperation='lighter';
 /* Soft outer ring */
 ctx.globalAlpha=al*.52;ctx.strokeStyle=pal.outer;ctx.lineWidth=2.2;
 ctx.beginPath();ctx.arc(0,0,sz*.72,0,7);ctx.stroke();
 /* Asymmetric 4-point starburst */
 const rx=sz*(cross?1.75:1.35),ry=sz*(cross?1.75:1.05),inR=sz*.22;
 ctx.globalAlpha=al*.78;ctx.fillStyle=pal.mid;
 ctx.beginPath();
 ctx.moveTo(0,-ry*1.25);ctx.lineTo(inR*1.2,-inR*1.2);ctx.lineTo(rx*1.25,0);ctx.lineTo(inR*1.2,inR*1.2);
 ctx.lineTo(0,ry*1.25);ctx.lineTo(-inR*1.2,inR*1.2);ctx.lineTo(-rx*1.25,0);ctx.lineTo(-inR*1.2,-inR*1.2);
 ctx.closePath();ctx.fill();
 ctx.globalAlpha=al*.98;ctx.fillStyle='#ffffff';
 ctx.beginPath();
 ctx.moveTo(0,-ry*.88);ctx.lineTo(inR*.7,-inR*.7);ctx.lineTo(rx*.88,0);ctx.lineTo(inR*.7,inR*.7);
 ctx.lineTo(0,ry*.88);ctx.lineTo(-inR*.7,inR*.7);ctx.lineTo(-rx*.88,0);ctx.lineTo(-inR*.7,-inR*.7);
 ctx.closePath();ctx.fill();
 ctx.restore();
}

/* Stylized foot-kick dust puffs behind planted foot on strike launch */
function drawFootDust201(x,y,dx,dy,u){
 if(u<=0||u>=1)return;
 const a=(1-u)*.62,e=eo3_201(u);
 ctx.save();ctx.fillStyle='rgba(235,226,204,'+a+')';
 for(let i=0;i<3;i++){
  const dist=(5+i*5)*e,ox=-dx*dist+(i-1)*3,oy=-dy*dist*.5-i*1.8*e;
  const r=(3.6-i*.7)*(1-.35*u);
  ctx.beginPath();ctx.ellipse(x+ox,y+oy,r*1.3,r*.75,0,0,7);ctx.fill();
 }
 ctx.restore();
}

/* Dragoon Hit 1: Blazing Piercing Dragon-Spear Lunge Thrust */
function drawDragoonThrust201(x,by,d,f,TOP,held,p,pal){
 const v=DIRV[d]||[f,0],vx=v[0],vy=v[1],side=d==='l'||d==='r';
 const [sx,sy]=typeof swShoulder6==='function'?swShoulder6(x,by,d,f):[x+f,by-24];
 const offSh=side?[x-f*2,by-24]:d==='d'?[x+9,by-24]:[x-9,by-24];
 let reach=0;
 if(p<.17){reach=-9*eo3_201(p/.17)}
 else if(p<.30){reach=-9+26*eo4_201((p-.17)/.13)}
 else if(p<.46){const j=Math.sin((p-.30)*90)*(1-(p-.30)/.16)*.9;reach=17+j}
 else if(p<.70){reach=17-5*eo3_201((p-.46)/.24)}
 else{reach=12*(1-eio3_201((p-.70)/.30))}
 const ang=Math.atan2(vx,-vy);
 const hx=sx+vx*(3+reach),hy=sy+5+vy*(reach*.72);
 const ox=offSh[0]+vx*(reach*.45-2),oy=offSh[1]+5+vy*(reach*.35);
 /* Charge glint on spear tip during anticipation */
 if(p<.17){
  const tipX=hx+vx*46,tipY=hy+vy*46;
  drawStarGlint201(tipX,tipY,4+6*(p/.17),.85,pal,p*8,false);
 }
 /* Off-hand braces the rear of the spear shaft */
 if(typeof swArm6==='function'){
  swArm6(offSh[0],offSh[1],ox,oy,TOP,side?-f:d==='d'?1:-1);
  swArm6(sx,sy,hx,hy,TOP,side?f:d==='d'?-1:1);
 }
 held(hx,hy,ang);
 /* 3-Layer Fiery Piercing Lance Cone + Shock Rings wrapped tightly around spearhead */
 if(p>=.17&&p<.66){
  const u=(p-.17)/.49,al=p<.36?1:Math.max(0,1-(p-.36)/.30);
  const len=24+24*eo4_201(Math.min(1,u*2.1));
  const bx=hx+vx*4,by2=hy+vy*4;
  ctx.save();ctx.translate(bx,by2);ctx.rotate(Math.atan2(vy,vx));
  /* Dark contrast rim cone */
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al*.68;ctx.fillStyle=pal.dark;
  ctx.beginPath();ctx.moveTo(len+6,0);ctx.lineTo(0,-12);ctx.lineTo(8,0);ctx.lineTo(0,12);ctx.closePath();ctx.fill();
  /* Outer flame cone */
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al*.82;ctx.fillStyle=pal.outer;
  ctx.beginPath();ctx.moveTo(len+4,0);ctx.lineTo(2,-9.5);ctx.lineTo(10,0);ctx.lineTo(2,9.5);ctx.closePath();ctx.fill();
  /* Mid blazing lance */
  ctx.globalAlpha=al*.92;ctx.fillStyle=pal.mid;
  ctx.beginPath();ctx.moveTo(len+2,0);ctx.lineTo(6,-5.2);ctx.lineTo(14,0);ctx.lineTo(6,5.2);ctx.closePath();ctx.fill();
  /* White-hot core spear beam */
  ctx.globalAlpha=al;ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.moveTo(len+4,0);ctx.lineTo(10,-2.1);ctx.lineTo(16,0);ctx.lineTo(10,2.1);ctx.closePath();ctx.fill();
  /* Twin tilted piercing shock rings along shaft */
  for(let r=0;r<2;r++){
   const rx=12+r*15+u*8,rad=(6.5+r*3.5)*(1+.42*u);
   ctx.globalAlpha=al*(.85-r*.22);ctx.strokeStyle=r===0?'#ffffff':pal.mid;ctx.lineWidth=r===0?2.1:1.5;
   ctx.beginPath();ctx.ellipse(rx,0,rad*.32,rad,0,0,7);ctx.stroke();
  }
  /* Speed lines */
  ctx.lineCap='round';ctx.lineWidth=1.2;
  for(const o of [-10,-4.5,4.5,10]){
   ctx.globalAlpha=al*.62;ctx.strokeStyle=Math.abs(o)<6?'#ffffff':pal.mid;
   ctx.beginPath();ctx.moveTo(-6,o);ctx.lineTo(len*.78,o*.42);ctx.stroke();
  }
  ctx.restore();
  if(p<.42)drawStarGlint201(bx+vx*len,by2+vy*len,8.5*(1-(p-.17)/.25),al,pal,u*4,true);
 }
}

/* Monk Hit 1 & Hit 2: Explosive Step-In Martial Arts Chi Punch */
function drawMonkPunch201(x,by,d,f,TOP,held,p,pal){
 const v=DIRV[d]||[f,0],vx=v[0],vy=v[1],side=d==='l'||d==='r';
 const c=P.cmb===1?1:0;
 const [sx,sy]=typeof swShoulder6==='function'?swShoulder6(x,by,d,f):[x+f,by-24];
 const offSh=side?[x-f*2,by-24]:d==='d'?[x+10,by-24]:[x-10,by-24];
 let reach=0,arcY=0;
 if(p<.15){reach=-7*eo3_201(p/.15);arcY=c?3:-2}
 else if(p<.27){const u=eo4_201((p-.15)/.12);reach=-7+27*u;arcY=c?(3-10*u):(-2+2*u)}
 else if(p<.42){reach=20;arcY=c?-7:0}
 else if(p<.68){const u=eo3_201((p-.42)/.26);reach=20-6*u;arcY=c?-7+3*u:0}
 else{const u=eio3_201((p-.68)/.32);reach=14*(1-u);arcY=(c?-4:0)*(1-u)}
 const hx=sx+vx*reach,hy=sy+5+vy*(reach*.75)+arcY;
 /* Off-hand chambers sharply back at hip for authentic martial-arts silhouette */
 const ox=offSh[0]-vx*(3+Math.max(0,reach)*.28),oy=offSh[1]+8-vy*(Math.max(0,reach)*.15);
 if(typeof swArm6==='function'){
  swArm6(offSh[0],offSh[1],ox,oy,TOP,side?-f:d==='d'?1:-1);
  swArm6(sx,sy,hx,hy,TOP,side?f:d==='d'?-1:1);
 }
 held(hx,hy,Math.atan2(vx,-vy));
 if(p<.15)drawStarGlint201(hx,hy,3+4*(p/.15),.75,pal,p*7,false);
 /* 3-Layer Directional Chi Blast Cone + Air Shockwave Ring + Speed Lines */
 if(p>=.16&&p<.64){
  const u=(p-.16)/.48,al=p<.34?1:Math.max(0,1-(p-.34)/.30);
  const punchA=Math.atan2(vy+(c?-.22:0),vx);
  const coneLen=20+24*eo4_201(Math.min(1,u*2.2));
  const fx0=hx+vx*4,fy0=hy+vy*4;
  ctx.save();ctx.translate(fx0,fy0);ctx.rotate(punchA);
  /* Dark rim shock cone */
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al*.62;ctx.fillStyle=pal.dark;
  ctx.beginPath();ctx.moveTo(coneLen+5,0);ctx.quadraticCurveTo(coneLen*.45,-17,-4,-9);ctx.lineTo(4,0);ctx.lineTo(-4,9);ctx.quadraticCurveTo(coneLen*.45,17,coneLen+5,0);ctx.closePath();ctx.fill();
  /* Golden-orange chi blast */
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al*.84;ctx.fillStyle=pal.outer;
  ctx.beginPath();ctx.moveTo(coneLen+3,0);ctx.quadraticCurveTo(coneLen*.5,-13,-2,-6);ctx.lineTo(5,0);ctx.lineTo(-2,6);ctx.quadraticCurveTo(coneLen*.5,13,coneLen+3,0);ctx.closePath();ctx.fill();
  /* Bright chi core */
  ctx.globalAlpha=al*.96;ctx.fillStyle=pal.core;
  ctx.beginPath();ctx.moveTo(coneLen*.85,0);ctx.quadraticCurveTo(coneLen*.45,-6,3,-3);ctx.lineTo(6,0);ctx.lineTo(3,3);ctx.quadraticCurveTo(coneLen*.45,6,coneLen*.85,0);ctx.closePath();ctx.fill();
  /* Twin sonic air-rings around punch */
  for(let r=0;r<2;r++){
   const rx=6+r*14+u*8,rad=(8+r*5)*(1+.4*u);
   ctx.globalAlpha=al*(.85-r*.25);ctx.strokeStyle=r===0?'#ffffff':pal.mid;ctx.lineWidth=r===0?2.2:1.5;
   ctx.beginPath();ctx.ellipse(rx,0,rad*.34,rad,0,0,7);ctx.stroke();
  }
  /* 5 martial arts punch speed lines */
  ctx.lineCap='round';ctx.lineWidth=1.4;
  for(const o of [-11,-6,0,6,11]){
   ctx.globalAlpha=al*(o===0?.9:.55);ctx.strokeStyle=o===0?'#ffffff':pal.mid;
   ctx.beginPath();ctx.moveTo(-12,o);ctx.lineTo(coneLen*.65,o*.4);ctx.stroke();
  }
  ctx.restore();
  if(p<.42)drawStarGlint201(fx0+vx*14,fy0+vy*14,8.5*(1-(p-.16)/.26),al,pal,u*5,c===1);
 }
}

/* Upgrade base 3-hit melee choreography poses (wider, punchier 5-phase arcs!) */
if(typeof SWC6==='object'&&SWC6.s){
 SWC6.s=[
  {I:[4,-16,.9],  W:[-8,-42,-1.25],S:[16,-16,2.38],F:[13,-11,2.85],R:[6,-18,1.55], b:{W:[-7,4,0],S:[9,-2,0],F:[4,1,0]}},
  {I:[6,-18,1.55],W:[-9,-11,3.95], S:[14,-40,-.45],F:[8,-43,-.92], R:[5,-22,.58],  b:{W:[-6,5,0],S:[8,-3,0],F:[3,-1,0]}}
 ];
 SWC6.d=[
  {I:[-11,-13,-.5],W:[-15,-43,-1.10],S:[6,-9,2.85],  F:[9,-6,3.25],  R:[0,-12,2.3],   b:{W:[0,-2,-5],S:[0,5,5],F:[0,2,2]}},
  {I:[0,-12,2.3],  W:[13,-21,1.05],  S:[-15,-13,4.65],F:[-17,-16,5.10],R:[-11,-14,5.5],b:{W:[0,3,6], S:[0,4,-6],F:[0,1,-3]}}
 ];
 SWC6.u=[
  {I:[11,-13,.5],  W:[15,-41,1.38],  S:[-10,-28,-1.65],F:[-12,-24,-2.15],R:[-4,-28,-1.0],b:{W:[0,-2,5],S:[0,3,-6],F:[0,1,-3]}},
  {I:[-4,-28,-1.0],W:[-13,-21,-2.30],S:[14,-38,1.55],  F:[16,-34,2.05],  R:[11,-20,.8],  b:{W:[0,3,-6],S:[0,-3,6],F:[0,0,3]}}
 ];
}

/* Snappy whip strike easing in swPose6 so blade & crescent whip together in lockstep */
if(typeof swPose6==='function'&&typeof SWC6==='object'&&typeof SWPH!=='undefined'){
 swPose6=function(c,d,p){
  const K=SWC6[swKey6(d)][c],f=d==='l'?-1:1,sd=d==='l'||d==='r';
  const L=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];
  let v;
  if(p<SWPH[1])v=L(K.I,K.W,eo3_201(p/SWPH[1]));
  else if(p<SWPH[2]){const u=(p-SWPH[1])/(SWPH[2]-SWPH[1]);v=L(K.W,K.S,u<.35?2.2*u*u:eo3_201((u-.12)/.88))}
  else if(p<SWPH[3]){v=L(K.S,K.F,.22*((p-SWPH[2])/(SWPH[3]-SWPH[2])))}
  else if(p<SWPH[4])v=L(K.S,K.F,.22+.78*eo3_201((p-SWPH[3])/(SWPH[4]-SWPH[3])));
  else v=L(K.F,K.R,eio3_201((p-SWPH[4])/(SWPH[5]-SWPH[4])));
  if(sd){v[0]*=f;v[2]*=f}
  return v;
 };
 window.swPose6=swPose6;
}

/* Override swRibbon6 & swFlash6 with smooth tapered 3-layer anime crescent locked to live blade angle */
if(typeof swRibbon6==='function'){
 swRibbon6=function(x,by,c,d,p,tier){
  const pal=slashPal201();
  const isDragoon=P.cls==='dragoon',isNinja=P.cls==='ninja',isPaladin=P.cls==='paladin';
  const R=isDragoon?50:isPaladin?44:40;
  /* Phase 1: Charge glint on blade tip during anticipation */
  if(p>=.03&&p<.16){
   const v0=swPose6(c,d,p),tipX=x+v0[0]+Math.sin(v0[2])*R*.82,tipY=by+v0[1]-Math.cos(v0[2])*R*.82;
   drawStarGlint201(tipX,tipY,3.5+4.5*((p-.03)/.13),.8,pal,p*9,isPaladin);
   return;
  }
  if(p<.16||p>.62)return;
  const K=SWC6[swKey6(d)][c],f=d==='l'?-1:1,sd=d==='l'||d==='r';
  const a0=K.W[2]*(sd?f:1),a1=K.F[2]*(sd?f:1);
  /* Lock leading tip of crescent directly to the live sword angle! */
  const livePose=swPose6(c,d,Math.min(SWPH[4],p));
  const aHead=livePose[2];
  const sweep=aHead-a0;
  const tailFrac=p<.26?0:eo3_201(Math.min(1,(p-.26)/.36))*.88;
  const aTail=a0+sweep*tailFrac;
  const al=p<.38?1:Math.max(0,1-(p-.38)/.24);
  /* Pivot blends gently between shoulder center and hand so blade edge stays welded to crescent */
  const pivotX=x+livePose[0]*.45+(sd?f*2:0),pivotY=by-21+(livePose[1]+21)*.38;
  const thick=(c===1?19:16)+(isPaladin?4:isDragoon?4:0);
  drawCrescent201(pivotX,pivotY,aTail,aHead,R,thick,pal,al,{segs:22});
  /* Hit 2 & Ninja get a razor-sharp twin inner echo crescent for combo escalation */
  if(c===1||isNinja){
   const echoTail=a0+sweep*Math.max(0,tailFrac-.05);
   const echoHead=a0+sweep*Math.max(0,.92);
   drawCrescent201(pivotX,pivotY,echoTail,echoHead,R-10,thick*.55,pal,al*.78,{segs:16,noWind:true,noSparks:true});
  }
  /* Ninja shadow X-cross accent at peak impact */
  if(isNinja&&p>=.22&&p<.46){
   const u=(p-.22)/.24,xa=(1-u)*.85,vx=DIRV[d]?DIRV[d][0]:f,vy=DIRV[d]?DIRV[d][1]:0;
   const cx=x+vx*26,cy=by-18+vy*18,len=16+10*eo3_201(u);
   ctx.save();ctx.translate(cx,cy);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
   for(const s of [-1,1]){
    ctx.globalAlpha=xa*.7;ctx.strokeStyle=pal.outer;ctx.lineWidth=4*(1-u)+1.5;
    ctx.beginPath();ctx.moveTo(-len*.8,s*len*.55);ctx.lineTo(len*.8,-s*len*.55);ctx.stroke();
    ctx.globalAlpha=xa;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.5*(1-u)+.6;
    ctx.beginPath();ctx.moveTo(-len*.75,s*len*.5);ctx.lineTo(len*.75,-s*len*.5);ctx.stroke();
   }
   ctx.restore();
  }
 };
 window.swRibbon6=swRibbon6;
}

if(typeof swFlash6==='function'){
 swFlash6=function(px,py,u,tier){
  if(u<0||u>1)return;
  const pal=slashPal201();
  const sz=(5+11*eo3_201(u))*(1-.25*u);
  drawStarGlint201(px,py,sz,(1-u)*.95,pal,u*1.8,P.cls==='paladin'||P.cmb===1);
 };
 window.swFlash6=swFlash6;
}

/* Upgrade slashTrail for Hit 3 360° Whirlwind Finisher (smooth 2.5D vortex crescents!) */
if(typeof slashTrail==='function'){
 const _st201=slashTrail;
 slashTrail=function(cx,cy,from,to,r,tier,al){
  if(Math.abs(to-from)<.06||al<=.01)return;
  const pal=slashPal201();
  if(P.cls==='monk'&&!(typeof isRng==='function'&&isRng())){
   /* Monk Hit 3: 360° Golden Dragon-Chi Hurricane */
   drawCrescent201(cx,cy,from,to,r+4,19,pal,al,{segs:24});
   drawCrescent201(cx,cy,from+(to-from)*.15,to,r-11,11,pal,al*.75,{segs:16,noWind:true,noSparks:true});
   return;
  }
  const rad=P.cls==='dragoon'?r+10:r+4;
  drawCrescent201(cx,cy,from,to,rad,21,pal,al,{segs:24});
  drawCrescent201(cx,cy,from+(to-from)*.22,to,rad-12,11,pal,al*.75,{segs:18,noWind:true,noSparks:true});
 };
 window.slashTrail=slashTrail;
}

/* Upgrade slashFx: Dragoon Hit 1 thrust, Monk Chi Punch, Hit 3 telegraph/finisher, & foot dust */
if(typeof slashFx==='function'){
 const _sf201=slashFx;
 slashFx=function(x,by,d,side,f,TOP,held){
  if(typeof swOn6==='function'&&swOn6()&&!P.skAt){
   const p=P.at,pal=slashPal201(),v=DIRV[d]||[f,0];
   /* Foot-kick dust burst on launch of Hit 1 & Hit 2 */
   if(P.cmb!==2&&p>=.16&&p<.44)drawFootDust201(x,by+2,v[0],v[1],(p-.16)/.28);
   /* Hit 3 Spin: Phase 1 ground telegraph ring + Phase 4 double ground shockwave */
   if(P.cmb===2){
    if(p<.18){
     const u=p/.18,rad=36-18*eo3_201(u);
     ctx.save();ctx.translate(x,by+1);ctx.scale(1,.46);
     ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+.5*u;
     ctx.strokeStyle=pal.mid;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,rad,0,7);ctx.stroke();
     ctx.strokeStyle='#ffffff';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,rad*.72,0,7);ctx.stroke();
     ctx.restore();
    }else if(p>.66&&p<.94){
     const u=(p-.66)/.28,e=eo3_201(u),al=1-u;
     ctx.save();ctx.translate(x,by+2);ctx.scale(1,.45);
     ctx.strokeStyle=pal.dark;ctx.globalAlpha=al*.5;ctx.lineWidth=6*(1-u)+2;
     ctx.beginPath();ctx.arc(0,0,16+42*e,0,7);ctx.stroke();
     ctx.globalCompositeOperation='lighter';
     ctx.strokeStyle=pal.outer;ctx.globalAlpha=al*.85;ctx.lineWidth=3.5*(1-u)+1.2;
     ctx.beginPath();ctx.arc(0,0,16+42*e,0,7);ctx.stroke();
     ctx.strokeStyle='#ffffff';ctx.globalAlpha=al*.9;ctx.lineWidth=1.6*(1-u)+.5;
     ctx.beginPath();ctx.arc(0,0,10+30*e,0,7);ctx.stroke();
     ctx.restore();
    }
    return _sf201.apply(this,arguments);
   }
   /* Monk Hit 1 & Hit 2: upgraded Chi Blast Punch */
   if(P.cls==='monk'){drawMonkPunch201(x,by,d,f,TOP,held,p,pal);return}
   /* Dragoon Hit 1: upgraded Fiery Piercing Dragon-Spear Thrust */
   if(P.cls==='dragoon'&&P.cmb===0){drawDragoonThrust201(x,by,d,f,TOP,held,p,pal);return}
  }
  return _sf201.apply(this,arguments);
 };
 window.slashFx=slashFx;
}

/* Full-body visual forward lunge + dynamic squash-and-stretch anchored at planted feet (NEVER changes hitbox!) */
if(typeof heroBody==='function'){
 const _hb201=heroBody;
 heroBody=function(){
  if(typeof swOn6!=='function'||!swOn6()||window.SKPOSE57||window.GHOST143||window.__lbav65)return _hb201.apply(this,arguments);
  const p=P.at,d=P.dir,v=DIRV[d]||[1,0];
  let lunge=0,sx=1,sy=1;
  if(P.cmb===2){
   if(p<.16){const u=eo3_201(p/.16);sx=1+.11*u;sy=1-.12*u}
   else if(p<.70){const u=Math.sin(((p-.16)/.54)*Math.PI);sx=1-.06*u;sy=1+.08*u}
   else{const u=1-eio3_201((p-.70)/.30);sx=1+.06*u;sy=1-.06*u}
  }else{
   const mul=P.cls==='dragoon'&&P.cmb===0?1.35:P.cls==='monk'?1.2:1;
   if(p<.16){const u=eo3_201(p/.16);lunge=-4.5*u*mul;sx=1+.08*u;sy=1-.09*u}
   else if(p<.29){const u=eo4_201((p-.16)/.13);lunge=(-4.5+13*u)*mul;sx=1-.06*Math.sin(u*Math.PI);sy=1+.07*Math.sin(u*Math.PI)}
   else if(p<.44){const u=(p-.29)/.15;lunge=(8.5-.8*u)*mul;sx=1+.04*(1-u);sy=1-.04*(1-u)}
   else if(p<.68){const u=eo3_201((p-.44)/.24);lunge=(7.7-4.5*u)*mul}
   else{const u=eio3_201((p-.68)/.32);lunge=3.2*(1-u)*mul}
  }
  ctx.save();
  ctx.translate(P.x+v[0]*lunge,P.y+v[1]*lunge*.55);
  ctx.scale(sx,sy);
  ctx.translate(-P.x,-P.y);
  try{return _hb201.apply(this,arguments)}finally{ctx.restore()}
 };
 window.heroBody=heroBody;
}
window.SLASH201={drawCrescent:drawCrescent201,drawDragoonThrust:drawDragoonThrust201,drawMonkPunch:drawMonkPunch201,drawStarGlint:drawStarGlint201,palette:slashPal201};
}catch(e){console.warn('vfx201',e)}
