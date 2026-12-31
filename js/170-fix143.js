// =====================================================================
// fix143 (v5.03) — 🎬 สกิลแบบ MMORPG 2D (เจ้าของ: "ใช้สกิลต้องมีท่าทาง · นินจาต้องเป็นเงาวับสับไปมา · วาปต้องมีเงาพุ่ง · แยกร่างต้องเป็นร่างนินจา ไม่ใช่กระดูก")
//  1) เงาตัวละคร (afterimage) วาดจากตัวละครจริง (ชุด/อาวุธที่ใส่) ย้อมสีตามอาชีพ
//  2) ทุกสกิลที่พุ่ง/วาป (ตัวละครย้ายตำแหน่งทันที) → เงาไล่ตามทาง + เส้นแสงพุ่ง
//  3) อัลตินินจา "พันเงาพิฆาต": ตัวจริงหายเป็นเงา วาบไปฟันศัตรูทีละตัว (เงาโผล่ข้างเป้า + รอยดาบเสี้ยวจันทร์) ปิดท้ายฟันกากบาท
//  4) ร่างแยกเงา (นินจา) = เงานินจาจริง แทนโครงกระดูก
//  5) ใช้สกิลทุกครั้ง: วงเวทหมุนใต้เท้า + แสงลอยขึ้น + ตัวลอยนิดหนึ่ง (ท่าร่าย) สีตามอาชีพ
//  6) กระสุนเวท (ฉีดเวท): หางแสงไล่ แกนสว่าง ประกายตอนยิง และระเบิดตอนโดน
// =====================================================================
try{
const now=()=>performance.now();
const CC=VXB.CLSC;/* v5.111 สีประจำอาชีพชุดเดียวกับภาพสกิล */
const rgbOf=()=>CC[P.cls]||CC.none;
const TINT={ninja:'brightness(.32) sepia(1) hue-rotate(210deg) saturate(2.4)',mage:'brightness(.9) sepia(1) hue-rotate(200deg) saturate(3)',sword:'brightness(.85) sepia(1) hue-rotate(175deg) saturate(2)',monk:'brightness(.95) sepia(1) hue-rotate(-5deg) saturate(2.5)',dragoon:'brightness(.8) sepia(1) hue-rotate(-30deg) saturate(3)',paladin:'brightness(1.1) sepia(1) hue-rotate(5deg) saturate(1.6)'};
const tintOf=c=>c||P.cls;
const FILT=(()=>{try{const k=document.createElement('canvas').getContext('2d');k.filter='blur(1px)';return k.filter==='blur(1px)'}catch(e){return false}})();
// ---------- 1) วาดเงาตัวละคร ----------
let HIDE=0;
const TCOL={ninja:'34,26,80',mage:'90,80,230',sword:'70,120,200',monk:'200,130,40',dragoon:'180,50,40',paladin:'220,190,90',cleric:'140,200,240',necro:'40,140,90',summoner:'80,150,60',archer:'200,150,40',sniper:'60,160,200'};
/* v5.111 เงาตัวละคร: เดิมวาดตัวละครใหม่ทั้งตัว (เกราะ อาวุธ แขนขา) ต่อเงาหนึ่งอัน ทุกเฟรม พุ่งทีเดียวมี 7 เงา = วาดตัว 7 รอบ
   ตอนนี้ท่าเดียวกันใช้ภาพใบเดียว วาดใหม่อย่างมากครึ่งวิครั้ง (เผื่อเปลี่ยนชุด) */
const GIMG=new Map();
function ghostImg(dir,at,col){const s=Math.max(1,Math.min(2,Z*RES)),key=dir+'|'+at+'|'+col+'|'+s,t=now();let q=GIMG.get(key);if(q&&t-q.t<500)return q.c;
 if(!q){q={c:document.createElement('canvas'),t:0};q.c.width=q.c.height=Math.ceil(128*s);if(GIMG.size>=16)GIMG.delete(GIMG.keys().next().value);GIMG.set(key,q)}q.t=t;
 const GK=q.c.getContext('2d'),sv={x:P.x,y:P.y,dir:P.dir,mv:P.mv,at:P.at,dash:P.dash,t:P.t,draw:P.draw,tool:P.tool,tip:P.tip},od=window._drawingOther,gh=window.GHOST143,hid=HIDE,sc=ctx;
 try{GK.setTransform(1,0,0,1,0,0);GK.globalCompositeOperation='source-over';GK.globalAlpha=1;GK.clearRect(0,0,q.c.width,q.c.height);GK.setTransform(s,0,0,s,0,0);ctx=GK;window._drawingOther=true;window.GHOST143=true;HIDE=0;P.x=64;P.y=100;P.dir=dir;P.mv=false;P.at=at;P.dash=0;P.draw=true;heroBody()}
 catch(e){}finally{ctx=sc;Object.assign(P,sv);window._drawingOther=od;window.GHOST143=gh;HIDE=hid}
 GK.setTransform(1,0,0,1,0,0);GK.globalCompositeOperation='source-atop';GK.fillStyle='rgba('+col+',.8)';GK.fillRect(0,0,q.c.width,q.c.height);GK.globalCompositeOperation='source-over';return q.c}
function ghost(x,y,dir,a,tint,at,glowRgb){if(a<=.02)return;const col=(typeof tint==='string'&&/^\d/.test(tint))?tint:(TCOL[tint]||TCOL[P.cls]||'40,30,90'),im=ghostImg(dir||P.dir,at==null?-1:at,col),o=ctx.globalAlpha;if(glowRgb)glow(x,y-18,34,36,glowRgb,.4*a);ctx.globalAlpha=o*a;ctx.drawImage(im,x-64,y-100,128,128);ctx.globalAlpha=o}
window.ghost143=ghost;
const G=[],ST=[];window.G143=G;
const addG=(x,y,dir,o)=>{o=o||{};G.push({x,y,dir,t:0,l:o.l||.42,a:o.a||.7,at:o.at,tint:o.tint||tintOf(P.cls),glow:o.glow||rgbOf(),dl:o.dl||0});if(G.length>40)G.shift()};
const addStreak=(x0,y0,x1,y1,rgb,l,w)=>{ST.push({x0,y0,x1,y1,rgb:rgb||rgbOf(),t:0,l:l||.3,w:w||10});if(ST.length>20)ST.shift()};
{const _hb=heroBody;heroBody=function(){if(HIDE&&!window._drawingOther&&!window.__IN_OTHER8)return;return _hb.apply(this,arguments)};window.heroBody=heroBody}
// ---------- 5) วงเวทตอนใช้สกิล ----------
const CAST={t:9,l:.65,rgb:'255,255,255',big:0,cls:'none',dir:'d',slot:0,x:0,y:0,scene:null};
const reduced143=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const phase143=(t,l,big)=>Math.max(0,big===2?(t<1.1?t/1.1*.28:.28+(t-1.1)/.4*.72):t/l);
let LASTSK=0;
{const _u=useSkill;useSkill=function(i){const c0=(CS.cd&&CS.cd[i])||0,mp0=P.mp,beforeShots=new Set(PROJ),beforeHP=enemies().map(e=>[e,e.hp]);const r=_u.apply(this,arguments);try{if(!P.dead&&(((CS.cd&&CS.cd[i])||0)>c0+.01||P.mp<mp0-.01)){LASTSK=now();const instant=PROJ.some(p=>!beforeShots.has(p))||beforeHP.some(([e,hp])=>e.hp<hp);if(instant&&window.SkillMotion57)SkillMotion57.release();const motion=window.SkillMotion57&&SkillMotion57.snapshot();if(P.cls==='sniper'&&i===0){CAST.t=CAST.l;return r}Object.assign(CAST,{t:instant&&motion?motion.l*.34:0,l:motion?motion.l:.65,rgb:rgbOf(),big:i>=2?1:0,cls:P.cls,dir:P.dir,slot:i,x:P.x,y:P.y,scene:D});
   for(let k=0;k<(reduced143()?3:i>=2?9:5);k++){const a=Math.random()*6.28,r0=16+Math.random()*18;rfxP(P.x+Math.cos(a)*r0,P.y+Math.sin(a)*r0*.4,0,-60-Math.random()*90,.55,CAST.rgb,1+Math.random()*.6,'spark')}}}catch(e){}return r};window.useSkill=useSkill}
{const _cu=castUlt;castUlt=function(){const was=!!ULT.cast;const r=_cu.apply(this,arguments);try{if(!was&&ULT.cast){LASTSK=now()+1500;if(window.SkillMotion57)SkillMotion57.start(P.cls==='monk'?'bigpunch':P.cls==='dragoon'?'dive':wKind()==='staff'?'castup':wKind()==='bow'?'shoot':'overhead',{ultimate:true});Object.assign(CAST,{t:0,l:1.5,rgb:rgbOf(),big:2,cls:P.cls,dir:P.dir,slot:6,x:P.x,y:P.y,scene:D})}}catch(e){}return r};window.castUlt=castUlt}
/* v5.111 วงเวท/แสงตอนร่ายย้ายไป 024-skill-art · ที่นี่เหลือจังหวะเวลาให้ท่าร่ายกับผู้เล่นอื่นใช้ */
function drawCast(){}
window.SKILLFX143={phase:phase143,state:()=>({...CAST}),active:()=>CAST.t<CAST.l&&CAST.scene===D&&!P.dead,draw:drawCast};
// ---------- 2) พุ่ง/วาป → เงาไล่ ----------
const LP={x:0,y:0,D:null,ok:false};
{const _pt=playerTick;playerTick=function(dt){const r=_pt.apply(this,arguments);try{const d=Math.min(.05,dt||.016);CAST.t+=d;if(LP.ok&&LP.D!==D){CAST.t=CAST.l;G.length=0;ST.length=0}
  for(let i=G.length-1;i>=0;i--){const g=G[i];if(g.dl>0){g.dl-=d;continue}g.t+=d;if(g.t>=g.l)G.splice(i,1)}for(let i=ST.length-1;i>=0;i--){ST[i].t+=d;if(ST[i].t>=ST[i].l)ST.splice(i,1)}
  if(LP.ok&&LP.D===D&&!P.dead&&P.cls!=='none'&&now()-LASTSK<1200){const dx=P.x-LP.x,dy=P.y-LP.y,dd=Math.hypot(dx,dy);
   if(dd>46&&dd<900){const n=Math.min(7,Math.max(3,Math.round(dd/26)));for(let k=0;k<n;k++){const u=k/n;addG(LP.x+dx*u,LP.y+dy*u,P.dir,{l:.28+u*.25,a:.25+u*.5,dl:0})}addStreak(LP.x,LP.y-16,P.x,P.y-16,rgbOf(),.32,14);
    for(let k=0;k<12;k++)rfxP(LP.x+dx*Math.random(),LP.y-16+dy*Math.random(),(Math.random()-.5)*40,-20-Math.random()*30,.5,rgbOf(),1.8,'spark')}}
  LP.x=P.x;LP.y=P.y;LP.D=D;LP.ok=true}catch(e){}return r};window.playerTick=playerTick}
// ---------- วาดทั้งหมด (โลก) ----------
function drawStreaks(){for(const s of ST){const dx=s.x1-s.x0,dy=s.y1-s.y0,d=Math.hypot(dx,dy)||1;VXB.blit('dash',s.rgb,s.t/s.l,(s.x0+s.x1)/2,(s.y0+s.y1)/2,Math.atan2(dy,dx),d/210,s.w/12,1)}}
function crescent(x,y,ang,u,rgb,R){const s=R/50,d=Math.cos(ang)<0?-1:1;VXB.blit('slash',rgb,u,x,y,ang-2.05*d,s,s*d,1)}
HERO_PIPE.add('fix143_ninja',{when:()=>!window.__IN_OTHER8&&!(ctx&&ctx.canvas&&!ctx.canvas.isConnected),before(){try{drawCast();for(const g of G){if(g.dl>0)continue;ghost(g.x,g.y,g.dir,g.a*(1-g.t/g.l),g.tint,g.at,g.glow)}drawStreaks()}catch(e){}},after(){try{for(const f of (window.FX73||[])){if(f.k!=='ns144'||f.dl>0||f.x==null)continue;const u=Math.min(1,f.t/f.l);crescent(f.x+(f.side||1)*4,f.y-18,f.ang,u,VXB.CLSC.ninja,52)}}catch(e){}}});
// ---------- 3) อัลตินินจา ----------
try{if(window.NEWU73){NEWU73.ninja=function(){const L=enemies().filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<300).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)),n=10,T0=now();
   HIDE=1;let px=P.x,py=P.y;setTimeout(()=>{HIDE=0},1150);
   for(let k=0;k<12;k++)rfxP(P.x+(Math.random()-.5)*20,P.y-10-Math.random()*30,(Math.random()-.5)*60,-30-Math.random()*40,.6,'90,80,160',3,'spark');
   for(let i=0;i<n;i++)FX73.push({k:'ns144',t:0,dl:i*.09,l:.3,i,tick:f=>{if(f.hit)return;f.hit=1;const e=L.length?L[i%L.length]:null,side=i%2?1:-1;f.side=side;
     f.x=e?e.x+side*24:P.x+(Math.random()-.5)*200;f.y=e?e.y:P.y+(Math.random()-.5)*120;f.ang=(side>0?Math.PI:0)+(Math.random()-.5)*1.2;
     if(e)hurtE(e,2.2,{kb:60,ult:1,col:'#c8d0ff'});tone(1500,500,.12,'square',.03);addStreak(px,py-16,f.x,f.y-16,'140,120,255',.25,12);
     addG(f.x,f.y,side>0?'l':'r',{l:.38,a:.95,at:.55,tint:tintOf('ninja'),glow:'140,120,255'});px=f.x;py=f.y;
     for(let k=0;k<8;k++)rfxP(f.x-side*10,f.y-18,(Math.random()-.5)*140,(Math.random()-.5)*90-20,.4,'190,180,255',2,'spark')}});
   FX73.push({k:'nx',t:0,dl:1.0,l:.6,tick:f=>{if(f.hit)return;f.hit=1;HIDE=0;addStreak(px,py-16,P.x,P.y-16,'140,120,255',.3,14);
     enemies().filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<170).forEach(e=>hurtE(e,6,{kb:300,stun:1,ult:1,col:'#ffffff'}));shake(7,.4);try{boom(1)}catch(e){}
     try{RFX.push({k:'ring',x:P.x,y:P.y,t:0,l:.6,rgb:'140,150,255',s:180})}catch(e){}for(let k=0;k<40;k++){const a=Math.random()*6.28,s=60+Math.random()*200;rfxP(P.x,P.y-14,Math.cos(a)*s,Math.sin(a)*s*.55-40,.7,'200,200,255',2.4,'spark')}}})}}}catch(e){console.warn('ult143',e)}
// ---------- 4) ร่างแยกเงา = เงานินจาจริง ----------
{const _md=minDraw;minDraw=function(o,t){try{const S=o&&o.S;if(S&&(S===MSPEC.shade46||S.n==='ร่างแยกเงา')){const fade=Math.min(1,(o.l-o.t)/1.5)*(1-(o.born||0)*.8);
   const dir=o.f<0?'l':o.f>0?'r':(o.vx<0?'l':'r'),atk=(o.cd!=null&&o.cd>(S.cd||.7)-.25)?.5:null;
   ctx.save();ctx.globalAlpha=.35*fade;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(o.x,o.y+2,10,4,0,0,7);ctx.fill();ctx.restore();
   ghost(o.x,o.y,dir,.82*fade,tintOf('ninja'),atk,'140,120,255');if(Math.random()<.25)rfxP(o.x+(Math.random()-.5)*14,o.y-8-Math.random()*24,0,-18,.6,'110,100,200',2.2,'spark');return}}catch(e){}return _md.apply(this,arguments)};window.minDraw=minDraw}
// ---------- 6) กระสุนเวท ----------
/* v5.111 กระสุนเวท หางแสง และระเบิดตอนโดน ใช้ภาพ orb/fire ใน 024-vfx-book */
{const _sh=shoot;shoot=function(kind,o){const r=_sh.apply(this,arguments);try{if(kind==='bolt'||kind==='fireball'){const dv=(o&&o.dv)||DIRV[P.dir]||[1,0],x=P.x+dv[0]*16,y=P.y-16+dv[1]*10,rgb=kind==='fireball'?'255,140,50':rgbOf();
   VXB.add('hit',x,y,{pal:rgb,rot:Math.atan2(dv[1],dv[0]),sx:.55,sy:.55})}}catch(e){}return r};window.shoot=shoot}
}catch(e){console.warn('fix143',e)}
