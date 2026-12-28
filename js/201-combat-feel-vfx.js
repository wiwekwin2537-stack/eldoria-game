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

/* ---------- 2. Popping Back-Out Damage Numbers (DMGT) ---------- */
if(typeof dmgTxt==='function'){
 const _dt201=dmgTxt;
 dmgTxt=function(x,y,txt,c,big){
  _dt201(x,y,txt,c,big);
  const last=DMGT[DMGT.length-1];
  if(last){last.vx=(Math.random()-.5)*(big?28:18);last.vy=big?-52:-38}
 };
 window.dmgTxt=dmgTxt;
}
if(typeof drawDmgTxt==='function'){
 drawDmgTxt=function(dt){
  const d0=Math.min(.05,dt||.016);
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=DMGT.length-1;i>=0;i--){
   const d=DMGT[i];d.t+=d0;
   const dur=d.big?1.05:.88;
   if(d.t>dur){DMGT.splice(i,1);continue}
   const u=d.t/dur;
   /* Back-out pop scale during first 18% of lifetime */
   let sc=1;
   if(u<.18){const k=u/.18-1;sc=1+2.2*k*k*k+1.2*k*k;sc=Math.max(.35,sc*(d.big?1.34:1.15))}
   else if(u<.35){const k=(u-.18)/.17;sc=(d.big?1.24:1.08)-(d.big?.16:.08)*k}
   else sc=d.big?1.08:1;
   const a=u<.65?1:Math.max(0,1-(u-.65)/.35);
   const xx=d.x+(d.vx||0)*d.t*.65;
   const yy=d.y+(d.vy||-38)*d.t*(1-.35*u);
   ctx.save();ctx.translate(xx,yy);ctx.scale(sc,sc);ctx.globalAlpha=a;
   if(d.big){
    /* Subtle golden crit burst behind crit numbers */
    ctx.fillStyle='rgba(255,214,74,.26)';
    ctx.beginPath();ctx.ellipse(0,0,18,10,0,0,7);ctx.fill();
   }
   ctx.font='900 '+(d.big?16:12)+'px system-ui,"Noto Sans Thai",sans-serif';
   ctx.lineJoin='round';ctx.lineWidth=d.big?4:3;ctx.strokeStyle='#0d0814';
   ctx.strokeText(d.txt,0,0);
   ctx.fillStyle=d.c||'#fff';
   ctx.fillText(d.txt,0,0);
   ctx.restore();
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

/* ---------- 4. 3-Layer World VFX Renderer (Decals -> Core Rings/Bolts -> Sparks) ---------- */
function tickAndDrawVfx201(dt){
 /* Idempotent cleanup on scene change or player death */
 if(FB201.lastScene!==D||P.dead){
  FB201.lastScene=D;
  FB201.decals.length=0;FB201.sparks.length=0;FB201.rings.length=0;FB201.bolts.length=0;
  window.HITSTOP201=0;FB201.trauma=0;FB201.kx=0;FB201.ky=0;
  return;
 }
 const d=Math.min(.05,dt||.016);
 /* Layer 3: Ground decals (scorch / cracks / rune echoes in 2.5D perspective) */
 for(let i=FB201.decals.length-1;i>=0;i--){
  const g=FB201.decals[i];g.t+=d;
  if(g.t>=g.l){FB201.decals.splice(i,1);continue}
  const a=Math.min(1,(g.l-g.t)/.6)*.55;
  ctx.save();ctx.translate(g.x,g.y);ctx.scale(1,.46);ctx.globalAlpha=a;
  if(g.kind==='rune'){
   ctx.strokeStyle='rgba('+g.rgb+',.9)';ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(0,0,g.r,0,7);ctx.stroke();
   ctx.beginPath();ctx.arc(0,0,g.r*.68,0,7);ctx.stroke();
   for(let k=0;k<6;k++){const ang=g.seed+k*1.047;ctx.beginPath();ctx.moveTo(Math.cos(ang)*g.r*.68,Math.sin(ang)*g.r*.68);ctx.lineTo(Math.cos(ang)*g.r,Math.sin(ang)*g.r);ctx.stroke()}
  }else{
   const rg=ctx.createRadialGradient(0,0,2,0,0,g.r);
   rg.addColorStop(0,'rgba(12,6,4,.65)');rg.addColorStop(.6,'rgba('+g.rgb+',.22)');rg.addColorStop(1,'rgba(0,0,0,0)');
   ctx.fillStyle=rg;ctx.beginPath();ctx.arc(0,0,g.r,0,7);ctx.fill();
   ctx.strokeStyle='rgba(16,8,4,.75)';ctx.lineWidth=1.8;
   for(let k=0;k<5;k++){
    const ang=g.seed+k*1.256;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ang)*g.r*.55,Math.sin(ang)*g.r*.55);
    ctx.lineTo(Math.cos(ang+.22)*g.r*.95,Math.sin(ang+.22)*g.r*.95);ctx.stroke();
   }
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
}catch(e){console.warn('vfx201',e)}
