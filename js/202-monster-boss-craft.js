// =====================================================================
// monster-boss-craft (v5.107) — Pillar 4: Monster Visuals & Tactical Multi-Phase Bosses
//   1) Ornate Dark Fantasy Top-Center Boss HP Bar (#bossbar202) with Delayed Ghost Bar,
//      60% / 30% Phase Markers, Enrage Fiery Pulse & Punish Window indicator
//   2) Enhanced Monster & Boss Rendering around drawMob (organic breathing, impact squash-stretch,
//      white hit-flash halo, glowing eyes, multi-ring Phase 2 / Enrage boss aura, punish cue)
//      — 100% procedural Canvas, preserves MOBDRAW/drawWolf/drawGolem/drawBat & REG136!
//   3) Fair Counterplay Punish Window (+20% damage bonus when hitting a staggered boss)
// =====================================================================
try{
const BOSS202={ghost:100,hold:0,lastHp:-1,lastBoss:null,el:null};
window.BOSSHUD202=BOSS202;

/* ---------- 1. Ornate Dark Fantasy Boss HP Bar CSS + DOM ---------- */
{const st=document.createElement('style');st.id='boss202-style';st.textContent=`
#bossbar202{
 position:absolute;left:50%;top:calc(8px + var(--st,0px));transform:translateX(-50%);
 width:min(380px,58vw);z-index:6;pointer-events:none;
 background:linear-gradient(180deg,rgba(26,12,24,.94),rgba(12,6,14,.95));
 border:1.5px solid #e8c14a;border-radius:11px;padding:5px 10px 6px;
 box-shadow:0 6px 22px rgba(0,0,0,.78),0 0 0 2px rgba(20,8,6,.85),inset 0 1px 0 rgba(255,238,180,.28);
 font-family:system-ui,"Noto Sans Thai",sans-serif;color:#fff;
 transition:border-color .25s ease,box-shadow .25s ease;
}
#bossbar202[hidden]{display:none!important}
#bossbar202.ph2{
 border-color:#ffad3a;
 box-shadow:0 6px 24px rgba(0,0,0,.8),0 0 14px rgba(255,156,42,.38),inset 0 1px 0 rgba(255,236,170,.35);
}
#bossbar202.enr{
 border-color:#ff4242;
 animation:bossEnr202 .85s ease-in-out infinite alternate;
}
@keyframes bossEnr202{
 from{box-shadow:0 6px 22px rgba(0,0,0,.82),0 0 10px rgba(255,48,48,.5)}
 to{box-shadow:0 6px 26px rgba(0,0,0,.86),0 0 24px rgba(255,64,40,.95)}
}
#bossbar202 .bh{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px}
#bossbar202 .bn{font:900 12.5px/1.15 system-ui,"Noto Sans Thai",sans-serif;color:#ffe692;text-shadow:0 1px 3px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bossbar202.enr .bn{color:#ff9488}
#bossbar202 .btag{
 flex:none;font:900 9.5px/1.1 system-ui,"Noto Sans Thai",sans-serif;padding:2px 6px;border-radius:6px;
 background:rgba(232,193,74,.18);border:1px solid rgba(232,193,74,.65);color:#ffe9a0;
 text-shadow:0 1px 2px #000;
}
#bossbar202.ph2 .btag{background:rgba(255,148,40,.24);border-color:#ffad3a;color:#ffd89a}
#bossbar202.enr .btag{background:rgba(255,48,48,.32);border-color:#ff5454;color:#ffc4c0}
#bossbar202.pun .btag{background:rgba(92,224,255,.26);border-color:#7ce8ff;color:#e0fbff}
#bossbar202 .btrk{
 position:relative;height:12px;border-radius:6px;overflow:hidden;
 background:linear-gradient(180deg,#1a090d,#2a0d12);
 border:1px solid rgba(255,212,130,.32);
 box-shadow:inset 0 2px 5px rgba(0,0,0,.85);
}
#bossbar202 .bgh{
 position:absolute;left:0;top:0;bottom:0;width:100%;z-index:0;
 background:linear-gradient(180deg,#fff2b8,#ffaa38);transition:width .08s linear;
}
#bossbar202 .bfill{
 position:absolute;left:0;top:0;bottom:0;width:100%;z-index:1;
 background:linear-gradient(180deg,#ff5c5c 0%,#d21f28 55%,#860e16 100%);
 transition:width .12s ease-out;
}
#bossbar202.ph2 .bfill{background:linear-gradient(180deg,#ff7a42 0%,#d82a1e 55%,#881210 100%)}
#bossbar202.enr .bfill{background:linear-gradient(180deg,#ff4a6a 0%,#d91026 50%,#700614 100%)}
#bossbar202 .btrk::after{
 content:"";position:absolute;left:1px;right:1px;top:1px;height:44%;z-index:2;
 background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,0));border-radius:5px 5px 1px 1px;
}
/* Phase 2 (60%) & Enrage (30%) markers */
#bossbar202 .bmk{position:absolute;top:0;bottom:0;width:1.5px;background:rgba(255,238,170,.75);z-index:3;box-shadow:0 0 3px #000}
#bossbar202 .bmk.m60{left:60%}
#bossbar202 .bmk.m30{left:30%;background:rgba(255,110,90,.92)}
#bossbar202 .btxt{
 position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;
 font:900 9.5px/1 system-ui;color:#fff;text-shadow:0 1px 2px #000,0 0 4px #000;letter-spacing:.3px;
}
@media (max-height:520px){
 #bossbar202{width:min(300px,46vw);padding:3px 7px 4px;top:calc(4px + var(--st,0px))}
 #bossbar202 .bn{font-size:10.5px}#bossbar202 .btrk{height:10px}#bossbar202 .btxt{font-size:8.5px}
}
`;document.head.appendChild(st)}

function ensureBossBar202(){
 if(BOSS202.el&&BOSS202.el.isConnected)return BOSS202.el;
 const wrap=document.getElementById('wrap');if(!wrap)return null;
 const el=document.createElement('div');el.id='bossbar202';el.hidden=true;
 el.innerHTML='<div class="bh"><span class="bn"></span><span class="btag"></span></div>'
  +'<div class="btrk"><i class="bgh"></i><i class="bfill"></i><span class="bmk m60"></span><span class="bmk m30"></span><span class="btxt"></span></div>';
 wrap.appendChild(el);
 BOSS202.el=el;
 BOSS202.bn=el.querySelector('.bn');
 BOSS202.btag=el.querySelector('.btag');
 BOSS202.bgh=el.querySelector('.bgh');
 BOSS202.bfill=el.querySelector('.bfill');
 BOSS202.btxt=el.querySelector('.btxt');
 return el;
}
ensureBossBar202();

function activeBoss202(){
 if(!D||!D.boss||D.boss.dead||!(D.boss.hp>0))return null;
 const b=D.boss;
 if((typeof in62==='function'&&in62())||b.aggro||Math.hypot(b.x-P.x,b.y-P.y)<420)return b;
 return null;
}

function tickBossHud202(dt){
 const el=ensureBossBar202();if(!el)return;
 const b=activeBoss202();
 if(!b){
  if(!el.hidden){el.hidden=true;BOSS202.lastBoss=null;BOSS202.lastHp=-1}
  return;
 }
 const d=Math.min(.1,Math.max(0,dt||.016));
 if(b.punish202>0)b.punish202=Math.max(0,b.punish202-d);
 /* Track Zone Boss transitions out of slam/charge into a fair punish window */
 if(b._prevSt202&&(b._prevSt202==='slam'||b._prevSt202==='charge')&&b.st!==b._prevSt202&&!b.dead){
  b.punish202=Math.max(b.punish202||0,1.25);
 }
 b._prevSt202=b.st;

 const pct=Math.max(0,Math.min(100,(b.hp/(b.max||1))*100));
 if(BOSS202.lastBoss!==b){BOSS202.lastBoss=b;BOSS202.ghost=pct;BOSS202.lastHp=pct;BOSS202.hold=0}
 if(pct<BOSS202.lastHp-.2)BOSS202.hold=.24;
 if(pct>BOSS202.ghost)BOSS202.ghost=pct;
 else if(BOSS202.hold>0)BOSS202.hold-=d;
 else BOSS202.ghost=Math.max(pct,BOSS202.ghost-d*48);
 BOSS202.lastHp=pct;

 const enr=!!(b.rage62||pct<30),ph2=!enr&&!!(b.ph2_202||pct<60),pun=(b.punish202||0)>0;
 /* Zone boss Phase 2 & Enrage banner/SFX triggers too */
 if(!b.ph2_202&&pct<60&&!(typeof in62==='function'&&in62())){
  b.ph2_202=1;try{sfx('bossPhase');if(window.feedback)feedback('medium',b.x,b.y-18,{rgb:'255,190,60'})}catch(e){}
 }
 if(!b.enr202&&pct<30&&!(typeof in62==='function'&&in62())){
  b.enr202=1;try{sfx('bossPhase');if(window.feedback)feedback('heavy',b.x,b.y-18,{rgb:'255,58,48',decal:'crack'})}catch(e){}
 }

 if(el.hidden)el.hidden=false;
 el.classList.toggle('enr',enr);
 el.classList.toggle('ph2',ph2);
 el.classList.toggle('pun',pun);

 const title=(enr?'🔥👑 ':ph2?'⚡👑 ':'👑 ')+(b.nm||'บอส')+' · Lv.'+(b.L||1);
 if(BOSS202.bn._t!==title){BOSS202.bn._t=title;BOSS202.bn.textContent=title}
 const tag=pun?'⚡ ช่องว่าง +20%':enr?'🔥 คลั่ง!':ph2?'⚡ เฟส 2':'เฟส 1';
 if(BOSS202.btag._t!==tag){BOSS202.btag._t=tag;BOSS202.btag.textContent=tag}
 const fw=pct.toFixed(1)+'%',gw=BOSS202.ghost.toFixed(1)+'%';
 if(BOSS202.bfill._w!==fw){BOSS202.bfill._w=fw;BOSS202.bfill.style.width=fw}
 if(BOSS202.bgh._w!==gw){BOSS202.bgh._w=gw;BOSS202.bgh.style.width=gw}
 const htxt=Math.ceil(b.hp).toLocaleString('en-US')+' / '+Math.ceil(b.max).toLocaleString('en-US');
 if(BOSS202.btxt._t!==htxt){BOSS202.btxt._t=htxt;BOSS202.btxt.textContent=htxt}
}
BOSS202.tick=tickBossHud202;

if(typeof playerTick==='function'){
 const _pt202=playerTick;
 playerTick=function(dt){const r=_pt202.apply(this,arguments);try{tickBossHud202(dt)}catch(e){}return r};
 window.playerTick=playerTick;
}

/* ---------- 2. Fair Counterplay Punish Bonus (+20% damage on staggered boss) ---------- */
if(typeof hurtE==='function'){
 const _he202=hurtE;
 hurtE=function(e,mult,o){
  if(e&&e.boss&&(e.punish202||0)>0){
   mult=(mult||1)*1.2;
   o=Object.assign({},o,{col:'#7ce8ff'});
  }
  return _he202.call(this,e,mult,o);
 };
 window.hurtE=hurtE;
}

/* ---------- 3. Enhanced Monster & Boss Layered Visuals (Non-Destructive drawMob Wrapper) ---------- */
if(typeof drawMob==='function'){
 const _dm202=drawMob;
 drawMob=function(m,t){
  const dt=Math.min(.05,typeof DT==='number'&&DT>0?DT:.016);
  if(m.hitFlash201>0)m.hitFlash201=Math.max(0,m.hitFlash201-dt);
  if(m.hitSq201>0)m.hitSq201=Math.max(0,m.hitSq201-dt*5.5);

  const s=m.sc||1,r=(m.F&&m.F.r||14)*s;
  const hpR=m.max>0?m.hp/m.max:1;
  const isBoss=!!m.boss,enr=isBoss&&(m.rage62||hpR<.3),ph2=isBoss&&!enr&&(m.ph2_202||hpR<.6);

  /* Layered Boss Arcane Ground Ring (Phase 1 Gold -> Phase 2 Amber -> Enrage Fiery Crimson) */
  if(isBoss&&!m.dead){
   ctx.save();ctx.translate(m.x,m.y+2);ctx.scale(1,.44);
   const col=enr?'255,54,48':ph2?'255,176,54':'232,193,74';
   const pulse=.75+.25*Math.sin(t*(enr?9:4));
   const g=ctx.createRadialGradient(0,0,r*.2,0,0,r*1.45);
   g.addColorStop(0,'rgba('+col+','+(enr?.28:.14)*pulse+')');
   g.addColorStop(.75,'rgba('+col+','+(enr?.16:.06)+')');
   g.addColorStop(1,'rgba('+col+',0)');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*1.45,0,7);ctx.fill();
   ctx.strokeStyle='rgba('+col+','+(enr?.85:.55)*pulse+')';ctx.lineWidth=enr?2.8:1.8;
   ctx.beginPath();ctx.arc(0,0,r*1.12,0,7);ctx.stroke();
   /* Rotating danger ticks */
   const rot=t*(enr?2.6:ph2?1.5:.8),cnt=enr?8:6;
   for(let i=0;i<cnt;i++){
    const a=rot+i*6.283/cnt;
    ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.92,Math.sin(a)*r*.92);ctx.lineTo(Math.cos(a)*r*1.24,Math.sin(a)*r*1.24);ctx.stroke();
   }
   ctx.restore();
  }

  /* Organic Breathing + Wind-Up Crouch + Impact Squash-Stretch pivoted cleanly at feet (m.x, m.y) */
  const sq=m.hitSq201||0;
  const wu=m.st==='wu'||m.st==='slamWU'||m.st==='chargeWU'||m.st==='volleyWU';
  const br=Math.sin((t||0)*(isBoss?3.2:4.1))*0.028;
  const sx=1+sq*.16+(wu?Math.sin(t*36)*.05:0)-br*.5;
  const sy=1-sq*.13+(wu?-.05:0)+br;

  ctx.save();
  ctx.translate(m.x,m.y);ctx.scale(sx,sy);ctx.translate(-m.x,-m.y);
  _dm202.apply(this,arguments);

  /* Crisp Impact Hit-Flash Halo + Slash Cross on Hit */
  if((m.hitFlash201||0)>0){
   const fa=Math.min(1,m.hitFlash201/.12);
   const cy=m.y-(m.F&&m.F.fly?22:16)*s;
   ctx.save();ctx.globalCompositeOperation='lighter';
   const hg=ctx.createRadialGradient(m.x,cy,2,m.x,cy,r*1.15);
   hg.addColorStop(0,'rgba(255,255,255,'+(fa*.88)+')');
   hg.addColorStop(.45,'rgba(255,228,150,'+(fa*.48)+')');
   hg.addColorStop(1,'rgba(255,160,60,0)');
   ctx.fillStyle=hg;ctx.beginPath();ctx.arc(m.x,cy,r*1.15,0,7);ctx.fill();
   ctx.strokeStyle='rgba(255,255,255,'+(fa*.95)+')';ctx.lineWidth=2.2;
   ctx.beginPath();ctx.moveTo(m.x-r*.55,cy-r*.45);ctx.lineTo(m.x+r*.55,cy+r*.45);
   ctx.moveTo(m.x+r*.45,cy-r*.35);ctx.lineTo(m.x-r*.45,cy+r*.35);ctx.stroke();
   ctx.restore();
  }

  /* Boss Enrage Fiery Eye Glow & Dark Flame Wisps */
  if(enr&&!m.dead){
   const ey=m.y-24*s;
   ctx.save();ctx.globalCompositeOperation='lighter';
   const eg=ctx.createRadialGradient(m.x,ey,2,m.x,ey,r*1.3);
   eg.addColorStop(0,'rgba(255,90,40,.28)');eg.addColorStop(1,'rgba(255,20,10,0)');
   ctx.fillStyle=eg;ctx.beginPath();ctx.arc(m.x,ey,r*1.3,0,7);ctx.fill();
   ctx.restore();
  }
  ctx.restore();

  /* Punish Recovery Indicator above staggered boss */
  if(isBoss&&(m.punish202||0)>0&&!m.dead){
   const top=m.y-50*s-Math.sin(t*6)*2;
   ctx.save();ctx.textAlign='center';ctx.font='900 10px system-ui,"Noto Sans Thai",sans-serif';
   ctx.lineWidth=3;ctx.strokeStyle='#0a0612';
   ctx.strokeText('⚡ อ่อนแรง!',m.x,top);ctx.fillStyle='#7ce8ff';ctx.fillText('⚡ อ่อนแรง!',m.x,top);
   ctx.restore();
  }
 };
 window.drawMob=drawMob;
}
}catch(e){console.warn('boss202',e)}
