// =====================================================================
// ui-hud-craft (v5.107) — Pillar 1: Dark Fantasy Ornate RPG HUD & Skill Icons
//   1) Ornate dark-slate + antique gold bevel HUD (#hud, #mini, #bar, #padd, #acts, modals)
//   2) Delayed Damage Ghost Bar on HP & MP (#hpGhost, #mpGhost) + low-HP portrait warning
//   3) Radial Cooldown Sweep (conic-gradient) + Ready Pulse + readable Mana Pill on skill buttons
//   4) Upgraded 128px high-contrast metallic medallion skill icons (removes ugly double white ring)
//   5) Tidies #pmdot7 star badge so it never overlaps #vit6 vitality bars
// =====================================================================
try{
const UI200={ghostHp:100,ghostMp:100,hpHold:0,mpHold:0,lastHp:-1,lastMp:-1,prevCd:new WeakMap(),ready:true};
window.UI200=UI200;

/* ---------- 1. Dark Fantasy Ornate CSS Theme ---------- */
{const st=document.createElement('style');st.id='ui200-style';st.textContent=`
/* Top-left Character HUD */
#wrap #hud{
 background:linear-gradient(180deg,rgba(24,18,38,.94) 0%,rgba(11,9,20,.94) 100%)!important;
 border:1.5px solid rgba(232,193,74,.72)!important;
 box-shadow:0 3px 10px rgba(0,0,0,.58)!important;
 border-radius:12px!important;
 padding:5px 8px 5px 6px!important;
 gap:7px!important;
}
#wrap #face{
 border:2px solid #e8c14a!important;
 border-radius:10px!important;
 box-shadow:0 2px 5px rgba(0,0,0,.55)!important;
 background:linear-gradient(180deg,#2e2444,#100c18)!important;
}
#wrap #face.lowhp200{
 border-color:#ff4848!important;
 box-shadow:0 0 8px rgba(255,60,60,.85)!important;
}

/* HP / MP / XP Bars with Glass Sheen + Delayed Ghost Bar (no CSS transition fighting JS updates!) */
#wrap #hud .bar{
 background:linear-gradient(180deg,#120e1a,#1e1828)!important;
 border:1px solid rgba(255,224,140,.24)!important;
 box-shadow:inset 0 1px 3px rgba(0,0,0,.72)!important;
 border-radius:6px!important;
}
#wrap #hud .bar .gh200{
 position:absolute;left:0;top:0;bottom:0;width:100%;z-index:0;pointer-events:none;
 border-radius:5px;
}
#wrap #hud .bar .gh200.hp{background:linear-gradient(180deg,#fff4c2,#ffbc5a)}
#wrap #hud .bar .gh200.mp{background:linear-gradient(180deg,#d8f4ff,#6ad0ff)}
#wrap #hud .bar>i:not(.gh200){z-index:1;border-radius:5px}
#wrap #hud #hpb{
 background:linear-gradient(180deg,#ff6e6e 0%,#d92c34 52%,#9e161d 100%)!important;
}
#wrap #hud #mpb{
 background:linear-gradient(180deg,#6bc6ff 0%,#2872e8 52%,#1744a6 100%)!important;
}
#wrap #hud #xpb{
 background:linear-gradient(180deg,#ffe98a 0%,#e0a620 55%,#a66e0c 100%)!important;
}
#wrap #hud .bar::after{
 content:"";position:absolute;left:1px;right:1px;top:1px;height:44%;z-index:2;pointer-events:none;
 background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0));border-radius:5px 5px 2px 2px;
}
#wrap #hud .bar span{
 z-index:3;font-weight:800!important;letter-spacing:.2px;
 text-shadow:0 1px 2px #000!important;
}

/* Tidy star point badge (#pmdot7) under portrait bottom-left via pure CSS (zero JS reflow!) */
#wrap #pmdot7{
 left:3px!important;top:39px!important;right:auto!important;transform:none!important;
 font:900 9px/13px system-ui!important;
 padding:0 5px!important;height:14px!important;border-radius:7px!important;
 background:linear-gradient(180deg,#8b4ef6,#5524b8)!important;
 border:1px solid #f4d87a!important;color:#fff8d6!important;
 box-shadow:0 1px 4px rgba(0,0,0,.65)!important;
 white-space:nowrap!important;pointer-events:none;
}
@media (max-height:520px){#wrap #pmdot7{top:32px!important;left:2px!important}}

/* Coin pill & vitality */
#wrap #coinbox{
 background:linear-gradient(180deg,rgba(36,26,10,.92),rgba(18,12,6,.92))!important;
 border:1px solid rgba(232,193,74,.72)!important;
 box-shadow:0 2px 5px rgba(0,0,0,.5)!important;
 color:#ffe47a!important;
 text-shadow:0 1px 2px #000!important;
}
#wrap #zb button,#wrap #bagb,#wrap #setb,#wrap #muteb,#wrap #chatTg{
 background:linear-gradient(180deg,rgba(30,24,46,.90),rgba(14,11,24,.92))!important;
 border:1.5px solid rgba(232,193,74,.68)!important;
 box-shadow:0 2px 6px rgba(0,0,0,.55)!important;
}

/* Minimap Ornate Bezel */
#wrap #mini{
 border:2.5px solid #e8c14a!important;
 box-shadow:0 0 0 2px #261806,0 3px 10px rgba(0,0,0,.65)!important;
}

/* Quickslot Bar (#bar) — Crisp Dark Obsidian Tray (NO backdrop-filter blur -> 2x+ mobile FPS!) */
#wrap #bar{
 background:linear-gradient(180deg,rgba(20,16,32,.92),rgba(10,8,18,.95))!important;
 border:1px solid rgba(232,193,74,.58)!important;
 box-shadow:0 3px 10px rgba(0,0,0,.6)!important;
}
#wrap #bar .ts{
 background:linear-gradient(180deg,rgba(32,26,48,.94),rgba(14,11,22,.96))!important;
 border:1.5px solid rgba(176,144,74,.58)!important;
 box-shadow:inset 0 1px 4px rgba(0,0,0,.7)!important;
 border-radius:9px!important;
}
#wrap #bar .ts.on{
 border-color:#ffe074!important;
 box-shadow:0 0 8px rgba(255,216,90,.65)!important;
}
#wrap #bar .ts:active{transform:scale(.93)}
#wrap #bar .ts.q.empty{opacity:.82!important;border-style:solid!important;border-color:rgba(160,136,84,.38)!important}
#wrap #bar .ts b{
 left:3px!important;top:2px!important;
 font:900 9.5px/12px system-ui!important;color:#ffe699!important;
 background:rgba(8,6,14,.82);border-radius:4px;padding:0 3px;
 text-shadow:0 1px 1px #000!important;
}
#wrap #bar .ts em{
 right:3px!important;bottom:1px!important;
 font:900 11px/13px system-ui!important;
 text-shadow:0 1px 2px #000!important;
}

/* Left D-pad (#padd) */
#wrap #padd button{
 background:linear-gradient(180deg,rgba(26,22,40,.82),rgba(12,10,20,.86))!important;
 border:1.5px solid rgba(232,193,74,.45)!important;
 border-radius:11px!important;
 box-shadow:0 2px 6px rgba(0,0,0,.5)!important;
 color:#f4e8c4!important;
 text-shadow:0 1px 2px #000!important;
}
#wrap #padd button:active{
 background:linear-gradient(180deg,rgba(68,52,24,.92),rgba(34,24,10,.94))!important;
 border-color:#ffe074!important;transform:scale(.93);
}

/* Action & Skill Buttons (#acts) — Eliminate White Double-Ring Clutter */
#wrap #acts .sk.hasi{
 border:0!important;
 background-color:transparent!important;
 box-shadow:0 3px 8px rgba(0,0,0,.62)!important;
 overflow:visible!important;
}
#wrap #acts .sk.lock{filter:none!important;opacity:.52!important}
#wrap #bar img{filter:none!important}
#wrap #bar .sl.no img{opacity:.38!important}
#wrap #acts .sk.lock.hasi::after{
 content:"🔒"!important;position:absolute!important;left:50%!important;top:50%!important;
 transform:translate(-50%,-50%)!important;background:none!important;padding:0!important;
 border-radius:0!important;font-size:19px!important;line-height:1!important;z-index:4!important;
 text-shadow:0 2px 3px #000!important;filter:none!important;
}
#wrap #acts .sk.lock.hasi .ic{display:none!important}
#wrap #acts .sk.hasi:active{transform:scale(.92)!important}
#wrap #acts .sk:not(.hasi){
 border:2px solid #d4a640!important;
 background:radial-gradient(circle at 38% 32%,#34284c,#120d1e)!important;
 box-shadow:0 3px 8px rgba(0,0,0,.6)!important;
}
#wrap #acts #atk{
 border:2.5px solid #f4cb62!important;
 background:radial-gradient(circle at 36% 28%,#eb6646 0%,#b8241e 56%,#620d0c 100%)!important;
 box-shadow:0 3px 10px rgba(0,0,0,.68)!important;
 text-shadow:0 2px 3px rgba(0,0,0,.85)!important;
}
#wrap #acts #atk:active{transform:scale(.92)!important}
#wrap #acts #dashb{
 border:2px solid #7cd0ff!important;
 background:radial-gradient(circle at 35% 30%,#387cb8 0%,#183b66 60%,#0c1e38 100%)!important;
 box-shadow:0 3px 8px rgba(0,0,0,.62)!important;
}

/* Radial Cooldown Sweep on Skill Buttons (display:none when idle = zero paint cost!) */
#wrap #acts .sk .cd{
 display:none!important;
 inset:3px!important;left:3px!important;right:3px!important;top:3px!important;bottom:3px!important;
 width:auto!important;height:auto!important;border-radius:50%!important;
 background:conic-gradient(from 0deg,rgba(6,4,14,.80) calc(var(--cdp,0)*1%),rgba(255,224,120,.72) calc(var(--cdp,0)*1% + 1.4%),transparent calc(var(--cdp,0)*1% + 3%))!important;
 pointer-events:none;z-index:2;
}
#wrap #acts .sk.oncd200 .cd{display:block!important}
#wrap #acts .sk .n{
 z-index:3!important;font-weight:900!important;color:#fff8dc!important;
 text-shadow:0 1px 2px #000!important;pointer-events:none;
}
#wrap #acts .sk small{
 z-index:4!important;right:-2px!important;bottom:-2px!important;
 font:900 9.5px/12px system-ui!important;padding:1px 4px!important;
 border-radius:7px!important;
 background:rgba(10,12,24,.92)!important;
 border:1px solid rgba(116,204,255,.72)!important;
 color:#8ee8ff!important;
 text-shadow:0 1px 1px #000!important;
 pointer-events:none;
}
#wrap #acts .sk small:empty{display:none!important}
#wrap #acts .sk.nomp small{
 color:#ff8080!important;border-color:#ff5454!important;background:rgba(46,8,10,.94)!important;
}
#wrap #acts .sk.nomp.hasi{opacity:.72}
#wrap #acts .sk.ready200::before{
 content:"";position:absolute;inset:-4px;border-radius:50%;pointer-events:none;z-index:5;
 border:2.5px solid #ffe88a;
 animation:skReady200 .4s ease-out forwards;
}
@keyframes skReady200{0%{transform:scale(.88);opacity:1}100%{transform:scale(1.24);opacity:0}}

/* Modals Dark Fantasy Consistency */
#bag,#shop,#chp,#menu,#qpick{
 background:linear-gradient(180deg,rgba(24,19,36,.96),rgba(13,10,22,.97))!important;
 border:2px solid #e8c14a!important;
 box-shadow:0 10px 28px rgba(0,0,0,.75)!important;
}
#bag .slot,#shop .slot,#chp .slot,#qpick .slot{
 background:linear-gradient(180deg,#2b243c,#171324)!important;
 border-color:rgba(176,144,74,.48)!important;
}
`;document.head.appendChild(st)}

/* ---------- 2. Delayed Damage Ghost Bar (Zero Layout Reflow, Throttled Skill Sweep) ---------- */
let ghHp=null,ghMp=null,skCache200=null,cdAcc200=0;
function ensureGhostBars200(){
 if(!ghHp){const hb=document.getElementById('hpb');if(hb&&hb.parentNode){ghHp=document.getElementById('hpGhost200');if(!ghHp){ghHp=document.createElement('i');ghHp.id='hpGhost200';ghHp.className='gh200 hp';hb.parentNode.insertBefore(ghHp,hb)}}}
 if(!ghMp){const mb=document.getElementById('mpb');if(mb&&mb.parentNode){ghMp=document.getElementById('mpGhost200');if(!ghMp){ghMp=document.createElement('i');ghMp.id='mpGhost200';ghMp.className='gh200 mp';mb.parentNode.insertBefore(ghMp,mb)}}}
}
ensureGhostBars200();

function getSkBtns200(){
 if(!skCache200||!skCache200.length){
  skCache200=[...document.querySelectorAll('#acts .sk')].map(b=>({b,cd:b.querySelector('.cd')}));
 }
 return skCache200;
}

function tickHudCraft200(dt){
 const d=Math.min(.1,Math.max(0,dt||.016));
 if(!ghHp||!ghMp)ensureGhostBars200();
 const hpPct=Math.max(0,Math.min(100,(P.hp/(BAL.hp||1))*100));
 const mpPct=Math.max(0,Math.min(100,(P.mp/(BAL.mp||1))*100));
 if(UI200.lastHp<0){UI200.ghostHp=hpPct;UI200.lastHp=hpPct}
 if(UI200.lastMp<0){UI200.ghostMp=mpPct;UI200.lastMp=mpPct}
 if(hpPct<UI200.lastHp-.25)UI200.hpHold=.22;
 if(hpPct>UI200.ghostHp)UI200.ghostHp=hpPct;
 else if(UI200.hpHold>0)UI200.hpHold-=d;
 else UI200.ghostHp=Math.max(hpPct,UI200.ghostHp-d*52);
 UI200.lastHp=hpPct;

 if(mpPct<UI200.lastMp-.25)UI200.mpHold=.18;
 if(mpPct>UI200.ghostMp)UI200.ghostMp=mpPct;
 else if(UI200.mpHold>0)UI200.mpHold-=d;
 else UI200.ghostMp=Math.max(mpPct,UI200.ghostMp-d*60);
 UI200.lastMp=mpPct;

 if(ghHp){const w=(Math.round(UI200.ghostHp*2)/2)+'%';if(ghHp._w!==w){ghHp._w=w;ghHp.style.width=w}}
 if(ghMp){const w=(Math.round(UI200.ghostMp*2)/2)+'%';if(ghMp._w!==w){ghMp._w=w;ghMp.style.width=w}}
 if(typeof faceEl!=='undefined'&&faceEl){
  const low=P.hp>0&&hpPct<28;
  if(faceEl._l200!==low){faceEl._l200=low;faceEl.classList.toggle('lowhp200',low)}
 }

 /* Throttle radial cooldown DOM sync to ~10Hz (zero work when idle!) */
 cdAcc200+=d;
 if(cdAcc200<.095)return;
 cdAcc200=0;
 const list=getSkBtns200();
 for(let i=0;i<list.length;i++){
  const {b,cd}=list[i];if(!cd)continue;
  const raw=parseFloat(cd.style.height)||0;
  const pct=raw>0.2?Math.min(100,raw):0;
  const on=pct>0;
  const prev=UI200.prevCd.get(b)||0;
  if(b._on200!==on){b._on200=on;b.classList.toggle('oncd200',on)}
  if(on){
   const q=Math.round(pct/2)*2;
   if(cd._p200!==q){cd._p200=q;cd.style.setProperty('--cdp',q)}
  }else if(cd._p200){cd._p200=0;cd.style.setProperty('--cdp',0)}
  if(prev>1&&!on&&!b.classList.contains('lock')){
   b.classList.remove('ready200');b.classList.add('ready200');
   setTimeout(()=>b.classList.remove('ready200'),420);
  }
  UI200.prevCd.set(b,pct);
 }
}
UI200.tick=tickHudCraft200;

if(typeof playerTick==='function'){
 const _pt200=playerTick;
 playerTick=function(dt){const r=_pt200.apply(this,arguments);try{tickHudCraft200(dt)}catch(e){}return r};
 window.playerTick=playerTick;
}

/* ---------- 3. Upgraded 128px High-Contrast Medallion Skill Icons (Zero ctx.filter overhead) ---------- */
const SKI200={};
function frame200(src){
 const S=128,c=document.createElement('canvas');c.width=c.height=S;
 const q=c.getContext('2d'),cx=S/2,cy=S/2;
 q.fillStyle='rgba(0,0,0,.44)';q.beginPath();q.arc(cx+1,cy+3,60,0,7);q.fill();

 q.save();q.beginPath();q.arc(cx,cy,50,0,7);q.clip();
 q.fillStyle='#0c0916';q.fillRect(0,0,S,S);
 q.drawImage(src,cx-53,cy-53,106,106);
 const vg=q.createRadialGradient(cx,cy-6,18,cx,cy,52);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.74,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,2,10,.58)');
 q.fillStyle=vg;q.fillRect(0,0,S,S);
 q.strokeStyle='rgba(255,228,150,.48)';q.lineWidth=3;
 q.beginPath();q.arc(cx,cy,48.5,0,7);q.stroke();
 const gl=q.createLinearGradient(0,cy-50,0,cy-4);
 gl.addColorStop(0,'rgba(255,255,255,.30)');gl.addColorStop(.55,'rgba(255,255,255,.05)');gl.addColorStop(1,'rgba(255,255,255,0)');
 q.fillStyle=gl;q.beginPath();q.ellipse(cx,cy-26,38,20,0,0,7);q.fill();
 q.restore();

 const ring=(r,w,stops)=>{const g=q.createLinearGradient(cx-r*.4,cy-r,cx+r*.4,cy+r);stops.forEach(([o,cc])=>g.addColorStop(o,cc));q.strokeStyle=g;q.lineWidth=w;q.beginPath();q.arc(cx,cy,r,0,7);q.stroke()};
 ring(58.5,5.5,[[0,'#422806'],[.5,'#1d1103'],[1,'#0d0701']]);
 ring(55,6.8,[[0,'#fff6c8'],[.22,'#f6cf62'],[.5,'#a8741e'],[.78,'#ecc050'],[1,'#6a440c']]);
 ring(50.5,2.6,[[0,'#4e3008'],[1,'#241503']]);

 q.strokeStyle='rgba(255,252,226,.92)';q.lineWidth=1.8;
 q.beginPath();q.arc(cx,cy,56.8,Math.PI*1.12,Math.PI*1.58);q.stroke();
 q.strokeStyle='rgba(255,244,196,.48)';q.lineWidth=1.2;
 q.beginPath();q.arc(cx,cy,53.2,Math.PI*.12,Math.PI*.48);q.stroke();

 for(const a of [-Math.PI/2,0,Math.PI/2,Math.PI]){
  const x=cx+Math.cos(a)*55,y=cy+Math.sin(a)*55;
  q.fillStyle='#4a2c06';q.beginPath();q.arc(x,y,3.1,0,7);q.fill();
  q.fillStyle='#fff4be';q.beginPath();q.arc(x-.5,y-.5,1.8,0,7);q.fill();
 }
 return c.toDataURL();
}
UI200.frame=frame200;

if(typeof skillIcon==='function'){
 const _si200=skillIcon;
 skillIcon=function(name){
  if(SKI200[name]!==undefined)return SKI200[name];
  let u=null;
  try{
   const fn=typeof SKART!=='undefined'&&SKART[name];
   if(fn){
    const c=document.createElement('canvas');c.width=c.height=96;
    const q=c.getContext('2d');q.lineCap='round';q.lineJoin='round';
    try{fn(q,96)}catch(e){}
    u=frame200(c);
   }
  }catch(e){u=null}
  if(!u)u=_si200.apply(this,arguments);
  return SKI200[name]=u;
 };
 window.skillIcon=skillIcon;
 /* Force refresh any skill buttons already rendered before js/200 loaded */
 setTimeout(()=>{
  try{
   for(const b of document.querySelectorAll('#acts .sk')){
    const n=b.getAttribute('aria-label'),u=n?skillIcon(n):null;
    const want=u?'url('+u+')':'';
    b._ski=want;b.style.backgroundImage=want;b.classList.toggle('hasi',!!u);
   }
  }catch(e){}
 },120);
}
}catch(e){console.warn('ui200',e)}
