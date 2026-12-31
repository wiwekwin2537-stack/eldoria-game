// fix73 (v4.65) — รอบ 3 สกิลและสมดุล (HANDOFF ข้อ 7, 19, 22)
//  A) 📘 พาสซีฟเสริมสกิลใหม่ (ช่อง 4–6) ทุกอาชีพ: ปลดล็อกตามเลเวลหลังเรียนสกิล (+5 / +15 / +30 เลเวล)
//     ขั้น I ดาเมจสกิล +15% · ขั้น II คูลดาวน์ −15% · ขั้น III ดาเมจ +15% (รวม +30%) และมานา −20% · สมุนที่เรียกจากสกิลนั้นเลือดเพิ่มตามดาเมจ
//  B) ⚖️ สมดุล PvP (วัดด้วย tools/scenarios/pvpdps.js แยกทีละอาชีพ): สายประชิดเป้า ~520 · สายไกล/เวท ~450 · นักบวช ~430 (มีฮีล) — คูณเพิ่มใน PVPCB29
//  C) 🌟 อัลติเมทไม่ซ้ำกันทุกอาชีพ: 8 อาชีพที่เคยยืมท่าดาบ/ธนู/เวท (fix28) ได้ท่าใหม่ของตัวเอง + ไอคอนใหม่
/* D) อัลติทั่วไปมีอมตะ ~3.6 วิ; v5.33 อัลติฮีลพระ/พาลาดินไม่มีอมตะแถม ทุกโหมด */
try{
// ---------- A) พาสซีฟเสริมสกิลใหม่ ----------
const SSP73=[{d:5,n:'I',t:'ดาเมจสกิล +15%'},{d:15,n:'II',t:'คูลดาวน์ −15%'},{d:30,n:'III',t:'ดาเมจ +15% · มานา −20%'}];window.SSP73=SSP73;
const learned73=i=>{try{return i<3||(window.bought56?bought56(i):true)}catch(e){return true}};
function sspTier73(i){const S=(CSKILLS[P.cls]||[])[i];if(!S||i<3||!learned73(i))return 0;let t=0;for(let k=0;k<3;k++)if(P.lv>=Math.min(150,S.lv+SSP73[k].d))t=k+1;return t}
window.sspTier73=sspTier73;window.SKM73=1;
{const _us=useSkill;useSkill=function(i){const t=(i>=3&&P.cls!=='none'&&!P.dead)?sspTier73(i):0;if(!t)return _us.apply(this,arguments);
  const cd0=CS.cd[i]||0,mp0=P.mp,m=1+(t>=1?.15:0)+(t>=3?.15:0),o0=window.SKM73;window.SKM73=m;let r;try{r=_us.apply(this,arguments)}finally{window.SKM73=o0}
  try{const cast=(CS.cd[i]||0)>cd0+.01;if(cast){if(t>=2)CS.cd[i]*=.85;if(t>=3&&P.mp<mp0)P.mp=Math.min(BAL.mp,P.mp+(mp0-P.mp)*.2)}}catch(e){}return r};window.useSkill=useSkill}
{const _h=hurtE;hurtE=function(e,mult,o){if(window.SKM73!==1&&!(o&&o.ult)&&isFinite(mult))mult*=window.SKM73;return _h.call(this,e,mult,o)};window.hurtE=hurtE}
{const _sh=shoot;shoot=function(kind,o){if(window.SKM73!==1&&o&&isFinite(o.mult))o=Object.assign({},o,{mult:o.mult*window.SKM73});return _sh.apply(this,[kind,o])};window.shoot=shoot}
{const _sm=summon;summon=function(k,n){const n0=MIN.length,r=_sm.apply(this,arguments);try{if(window.SKM73!==1)for(let j=n0;j<MIN.length;j++){const m=MIN[j];if(m&&m.hp){m.hp=Math.round(m.hp*window.SKM73);if(m.mhp)m.mhp=Math.round(m.mhp*window.SKM73)}}}catch(e){}return r};window.summon=summon}
{const _r=renderSkw;renderSkw=function(){const r=_r.apply(this,arguments);try{if(skwEl.hidden||P.cls==='none'||skwEl.querySelector('.ssp73'))return r;const card=[...skwEl.querySelectorAll('.card')].find(c=>/พาสซีฟอาชีพ/.test((c.querySelector('b')||{}).textContent||''));if(!card)return r;
  const L=CSKILLS[P.cls]||[];let h='<div class="card ssp73"><b>📘 พาสซีฟเสริมสกิลใหม่ (ช่อง 4–6)</b><small style="display:block;opacity:.75;margin:2px 0 6px">ปลดล็อกเองตามเลเวลหลังเรียนสกิลที่ร้านสกิล</small>';
  for(let i=3;i<Math.min(6,L.length);i++){const S=L[i],ok=learned73(i);h+='<div style="margin:6px 0 2px;font-weight:800">'+(S.e||'')+' '+S.n+(ok?'':' <span style="color:#ff9a7a;font-size:11px">🔒 ยังไม่ได้เรียน</span>')+'</div>';
   SSP73.forEach((T,k)=>{const lv=Math.min(150,S.lv+T.d),on=ok&&P.lv>=lv;h+='<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:3px 8px;margin:2px 0;border-radius:8px;background:'+(on?'rgba(122,255,154,.12)':'rgba(255,255,255,.04)')+'"><span>'+(on?'✅':'🔒')+' ขั้น '+T.n+' · '+T.t+'</span><span style="opacity:.8">Lv.'+lv+'</span></div>'})}
  card.insertAdjacentHTML('afterend',h+'</div>')}catch(e){}return r};window.renderSkw=renderSkw}
// ---------- B) สมดุล PvP ----------
const PVPB73={sword:.82,monk:.71,ninja:1.08,dragoon:1.13,paladin:1.26,mage:.77,archer:1.48,sniper:1.05,cleric:.59,necro:.87,summoner:1.24}; // วัด 3 รอบ/อาชีพ หลังพาสซีฟเสริมสกิล → ปรับครึ่งทางเข้าหาเป้าwindow.PVPB73=PVPB73;
try{for(const c in PVPB73)if(PVPCB29[c]!=null)PVPCB29[c]=Math.round(PVPCB29[c]*PVPB73[c]*100)/100}catch(e){}
/* อมตะระหว่างอัลติ ยกเว้นพาลาดิน/นักบวชซึ่งมีฮีลในอัลติ (v5.33 ทุกโหมด) */
window.INV73=0;
{const _cu=castUlt;castUlt=function(){const was=!!ULT.cast;const r=_cu.apply(this,arguments);try{if(!was&&ULT.cast&&P.cls!=='paladin'&&P.cls!=='cleric')window.INV73=performance.now()+3600}catch(e){}return r};window.castUlt=castUlt}
const inv73=()=>performance.now()<window.INV73&&!P.dead;
{const _z=zHurt;zHurt=function(src,dmg,kbm,msg){try{if(inv73()&&!(typeof W33!=='undefined'&&W33.swap)){if(Math.random()<.25)dmgTxt(P.x,P.y-46,'ไม่ระคาย','#ffe9a0');return}}catch(e){}return _z.apply(this,arguments)};window.zHurt=zHurt}
{const _hp=hurtPlayer;hurtPlayer=function(){if(inv73())return;return _hp.apply(this,arguments)};window.hurtPlayer=hurtPlayer}
{const _pv=pvpHurt8;pvpHurt8=function(d){if(inv73())return;return _pv.apply(this,arguments)};window.pvpHurt8=pvpHurt8}
// ---------- C) อัลติเมทใหม่ 8 อาชีพ ----------
const FX73=[];window.FX73=FX73;
const fx73=(o)=>{o.t=0;o.dl=o.dl||0;FX73.push(o);return o};
const ring73=(x,y,rgb,s,l)=>{try{RFX.push({k:'ring',x,y,t:0,l:l||.5,rgb,s})}catch(e){}};
const sp73=(x,y,n,rgb,sp,up)=>{for(let j=0;j<n;j++){const a=Math.random()*6.28,s=(sp||120)*(.4+Math.random());try{rfxP(x,y,Math.cos(a)*s,Math.sin(a)*s*.55-(up||40),.7,rgb,1.8+Math.random()*1.6,'spark')}catch(e){}}};
const foes73=r=>enemies().filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.y-P.y)<r).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));
const dv73=()=>{const v=DIRV[(ULT.cast&&ULT.cast.dir)||P.dir]||[1,0];return [v[0],v[1]]};
function gst73(x,y,a,col,dir){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);if(dir<0)ctx.scale(-1,1);ctx.fillStyle=col;ctx.fillRect(-5,-30,10,10);ctx.fillRect(-7,-20,14,14);ctx.fillRect(-6,-6,5,8);ctx.fillRect(1,-6,5,8);ctx.fillRect(7,-18,14,3);ctx.restore()}
const NEWU73={
 ninja(){const L=foes73(300),n=10;for(let i=0;i<n;i++){fx73({k:'nslash',dl:i*.09,l:.32,i,tick:f=>{if(f.hit)return;f.hit=1;const e=L.length?L[i%L.length]:null;f.x=e?e.x:P.x+(Math.random()-.5)*200;f.y=e?e.y-10:P.y-10+(Math.random()-.5)*120;f.a=Math.random()*3.14;
   if(e)hurtE(e,2.2,{kb:60,ult:1,col:'#c8d0ff'});ULTSND208.hit();sp73(f.x,f.y,6,'150,160,255',140)}})}
  fx73({k:'nx',dl:1.0,l:.6,tick:f=>{if(f.hit)return;f.hit=1;eachIn(P.x,P.y,170,e=>hurtE(e,6,{kb:300,stun:1,ult:1,col:'#ffffff'}));shake(7,.4);ULTSND208.end();ring73(P.x,P.y,'140,150,255',180,.6);sp73(P.x,P.y,40,'200,200,255',260)}})},
 sniper(){const v=dv73();fx73({k:'laser',l:.55,v,x:P.x,y:P.y-12});
  fx73({k:'beam',dl:.55,l:.7,v,tick:f=>{f.x=P.x;f.y=P.y-12;if(f.hit)return;f.hit=1;line25(v,720,60,e=>hurtE(e,18,{kb:340,ult:1,col:'#bff8ff'}));shake(9,.5);ULTSND208.end();FADE.a=.35;FADE.c='#e0ffff';
   for(let k=1;k<=3;k++){const bx=P.x+v[0]*k*190,by=P.y-12+v[1]*k*190;fx73({k:'pop',dl:.12*k,l:.5,x:bx,y:by,tick:g=>{if(g.hit)return;g.hit=1;ULTSND208.hit();eachIn(g.x,g.y,110,e=>hurtE(e,6,{kb:160,ult:1,col:'#ffe08a'}));ring73(g.x,g.y,'255,220,120',100,.45);sp73(g.x,g.y,20,'255,220,120',200)}})}}})},
 paladin(){const e=foeNear(320),tx=e?e.x:P.x+dv73()[0]*120,ty=e?e.y:P.y+dv73()[1]*90;
  fx73({k:'hammer',l:1.0,x:tx,y:ty,tick:f=>{if(f.hit||f.t<.5)return;f.hit=1;eachIn(f.x,f.y,200,q=>hurtE(q,10,{kb:380,stun:1.5,ult:1,col:'#fff6c0'}));shake(11,.6);ULTSND208.end();FADE.a=.5;FADE.c='#fff8d8';ring73(f.x,f.y,'255,240,170',220,.8);ring73(f.x,f.y,'255,255,255',140,.5);sp73(f.x,f.y,60,'255,235,160',300,80);
   P.hp=Math.min(BAL.hp,P.hp+BAL.hp*.3);dmgTxt(P.x,P.y-50,'+'+Math.round(BAL.hp*.3),'#8fff9a');
   fx73({k:'cross',l:2.2,x:f.x,y:f.y,tk:0,tick:g=>{g.tk-=DT||.016;if(g.tk<=0){g.tk=.4;eachIn(g.x,g.y,150,q=>hurtE(q,1.2,{ult:1,col:'#fff6c0'}))}}})}})},
 cleric(){fx73({k:'wings',l:2.6});P.hp=Math.min(BAL.hp,P.hp+BAL.hp*.5);dmgTxt(P.x,P.y-50,'+'+Math.round(BAL.hp*.5),'#8fff9a');
  for(let i=0;i<8;i++)fx73({k:'rain',dl:.2+i*.25,l:.4,tick:f=>{if(f.hit)return;f.hit=1;eachIn(P.x,P.y,220,e=>{hurtE(e,1.6,{ult:1,col:'#bff0ff'});sp73(e.x,e.y-20,5,'190,240,255',80,60)});ULTSND208.hit()}});
  fx73({k:'nova',dl:2.3,l:.6,tick:f=>{if(f.hit)return;f.hit=1;eachIn(P.x,P.y,240,e=>hurtE(e,5,{kb:300,ult:1,col:'#ffffff'}));shake(6,.4);ULTSND208.end();ring73(P.x,P.y,'190,240,255',240,.7);sp73(P.x,P.y,50,'220,250,255',260)}})},
 necro(){const e=foeNear(320),tx=e?e.x:P.x+dv73()[0]*130,ty=e?e.y:P.y+dv73()[1]*90;try{summon('skel',3)}catch(er){}
  fx73({k:'gate',l:2.4,x:tx,y:ty,tk:.3,n:0,tick:f=>{f.tk-=DT||.016;if(f.tk<=0&&f.n<5){f.tk=.35;f.n++;ULTSND208.hit();eachIn(f.x,f.y,190,q=>hurtE(q,2.4,{ult:1,col:'#7affb0'}));sp73(f.x,f.y,12,'120,255,170',120,80)}
   if(!f.hit&&f.t>2){f.hit=1;eachIn(f.x,f.y,210,q=>hurtE(q,8,{kb:360,stun:1.2,ult:1,col:'#c8ffd8'}));shake(9,.5);ULTSND208.end();ring73(f.x,f.y,'120,255,170',230,.8);sp73(f.x,f.y,60,'160,90,255',280,90)}}})},
 monk(){const e=foeNear(220);for(let i=0;i<12;i++)fx73({k:'fist',dl:i*.07,l:.25,tick:f=>{if(f.hit)return;f.hit=1;const q=e&&!e.dead?e:foeNear(220);f.x=(q?q.x:P.x+dv73()[0]*60)+(Math.random()-.5)*26;f.y=(q?q.y-14:P.y-14)+(Math.random()-.5)*22;if(q)hurtE(q,1.3,{kb:20,ult:1,col:'#ffd8a0'});ULTSND208.hit();sp73(f.x,f.y,4,'255,190,110',90)}});
  const v=dv73();fx73({k:'palm',dl:.95,l:.7,x:P.x+v[0]*80,y:P.y+v[1]*60-6,tick:f=>{if(f.hit||f.t<.15)return;f.hit=1;eachIn(f.x,f.y,170,q=>hurtE(q,9,{kb:420,stun:1.2,ult:1,col:'#ffffff'}));shake(10,.5);ULTSND208.end();ring73(f.x,f.y,'255,190,110',200,.7);sp73(f.x,f.y,50,'255,210,140',300)}})},
 dragoon(){const e=foeNear(320),tx=e?e.x:P.x+dv73()[0]*130,ty=e?e.y:P.y+dv73()[1]*90;
  fx73({k:'dragon',l:1.5,x:tx,y:ty,tick:f=>{if(f.hit||f.t<.75)return;f.hit=1;eachIn(f.x,f.y,220,q=>hurtE(q,11,{kb:420,stun:1.3,ult:1,burn:3,col:'#ffb0a0'}));shake(12,.7);ULTSND208.end();FADE.a=.45;FADE.c='#ffd0c0';ring73(f.x,f.y,'255,110,90',240,.8);sp73(f.x,f.y,70,'255,140,90',320,90);
   fx73({k:'flame',l:2,x:f.x,y:f.y,tk:0,tick:g=>{g.tk-=DT||.016;if(g.tk<=0){g.tk=.5;eachIn(g.x,g.y,170,q=>hurtE(q,1.5,{ult:1,col:'#ff9a6a'}))}}})}})},
 summoner(){const v=dv73(),hit=new Set();try{summon('lion',1)}catch(er){}
  for(let i=0;i<7;i++){const off=(i-3)*22;fx73({k:'beast',dl:i*.08,l:1.1,v,off,i,tick:f=>{const s=Math.min(1,f.t/1.0)*620-80;f.x=P.x+v[0]*s-v[1]*off;f.y=P.y-6+v[1]*s+v[0]*off*.6;eachIn(f.x,f.y,48,q=>{const key=q;if(!f.hs)f.hs=new Set();if(f.hs.has(key))return;f.hs.add(key);ULTSND208.hit();hurtE(q,2.4,{kb:120,ult:1,col:'#c8ff9a'});sp73(q.x,q.y-10,6,'160,225,110',120)})}})}
  shake(5,.8)}};
window.NEWU73=NEWU73;
{const _uf=ultFire;ultFire=function(k){if(NEWU73[k]){try{NEWU73[k]()}catch(e){console.warn('ult73',k,e)}return}return _uf.apply(this,arguments)};window.ultFire=ultFire}
{const _pt=playerTick;playerTick=function(dt){_pt.apply(this,arguments);try{for(let i=FX73.length-1;i>=0;i--){const f=FX73[i];if(f.dl>0){f.dl-=dt;continue}f.t+=dt;if(f.tick)f.tick(f,dt);if(f.t>=f.l)FX73.splice(i,1)}}catch(e){}};window.playerTick=playerTick}
function draw73(){const t=performance.now()/1000;for(const f of FX73){if(f.dl>0||SKFX.u73(f))continue;
 if(f.k==='laser'){ctx.save();ctx.strokeStyle='rgba(255,60,60,'+(.4+.5*Math.sin(t*40))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(P.x,P.y-12);ctx.lineTo(P.x+f.v[0]*720,P.y-12+f.v[1]*720);ctx.stroke();ctx.restore();VXB.blit('orb',VXB.CLSC.sniper,(t*3)%1,P.x+f.v[0]*24,P.y-12+f.v[1]*24,Math.atan2(f.v[1],f.v[0]),.5+f.t,.5+f.t,1)}}}
HERO_PIPE.add('fix73_fx',{when:()=>FX73.length>0&&!window.__IN_OTHER8&&!(ctx&&ctx.canvas&&!ctx.canvas.isConnected),after(){try{draw73()}catch(e){}}});
}catch(e){console.warn('fix73',e)}
