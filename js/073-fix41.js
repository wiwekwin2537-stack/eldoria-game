// fix41 (v4.46) — ระบบ 6 สกิลต่ออาชีพ + ผังปุ่มมือถือวงคู่ + สกิล/พาสซีฟใหม่ของมังค์
// ใช้ช่องสกิล 3–5 ของระบบเดิม (NEWSK + คูลดาวน์ CS.cd[3..5] จากยุค v4.6) · เซฟเก่าใช้ได้ (สกิลอาชีพปลดล็อกตามเลเวล ไม่ได้เก็บในเซฟ)
try{
// ---------- ข้อมูลสกิลใหม่ (อาชีพที่ทำเสร็จแล้ว) ----------
const SK41={
 monk:[
  {n:'ก้าวเมฆา',e:'☁️',lv:50,price:5000,mp:14,cd:6,new:1,d:'พุ่งไปหาศัตรูใกล้สุด (ระยะ 220) เตะลงพื้นเกิดคลื่นกระแทก ×1.8 ทุกตัวรอบจุดตก (วง 110) · ถ้าฆ่าได้ คูลดาวน์รีเซ็ตทันที'},
  {n:'กายวัชระ',e:'🔶',lv:75,price:12000,mp:30,cd:20,new:1,d:'6 วิ: ลดดาเมจที่รับ 35% · ทุกครั้งที่โดนตี สวนกลับรอบตัว ×0.8 (วง 110)'},
  {n:'หมัดเทพสังหาร',e:'✊',lv:100,price:30000,mp:65,cd:28,new:1,d:'ชาร์จ 0.5 วิ ปล่อยหมัดพลังมังกรเป็นแนวตรง ทะลุทุกตัว ×5.0 (ยาว 280) ปลายทางระเบิดเป็นวง ×2.0 (วง 120)'}]};
const PAS41={
 monk:[{lv:40,n:'⚡ คอมโบลมปราณ',d:'ตีโดน +1 คอมโบ (สูงสุด 30) · คอมโบละดาเมจ +1% · ไม่ตี 3 วิ คอมโบหาย',sk41:1},
  {lv:70,n:'⚡ จังหวะไหลเวียน',d:'ใช้สกิลต่างกัน 3 ท่าภายใน 5 วิ ฟื้นมานา 15%',sk41:1},
  {lv:110,n:'⚡ ใจอรหันต์',d:'คอมโบครบ 30 → สกิลถัดไปแรง ×2 (1.5 วิ) แล้วคอมโบเริ่มใหม่',sk41:1}]};
const B41={combo:0,comboT:0,ready:0,dbl:0,vajra:null,charge:null,lastHp:null,casts:[],reset:-1};window.B41=B41;
const E41=[];const ef41=o=>{o.t=0;E41.push(o);return o};
const six41=()=>{const L=CSKILLS[P.cls];return !!(L&&L.length>3)};
for(const k in SK41){if(!CSKILLS[k])continue;CSKILLS[k].length=3;CSKILLS[k].push(...SK41[k])}
for(const k in PAS41){if(!PASSIVE[k])continue;PASSIVE[k]=PASSIVE[k].filter(p=>!p.sk41).concat(PAS41[k]).sort((a,b)=>a.lv-b.lv)}
for(let i=0;i<6;i++)CS.cd[i]=CS.cd[i]||0;
for(const k in CSKILLS)if(k!=='none'&&CSKILLS[k].length>3)SKBAR[k]=[0,1,2,3,4,5].map((v,s)=>{const b=SKBAR[k]||[];return (b.length===6&&b[s]!=null)?b[s]:v});
try{saveBar()}catch(e){}
const hitAll41=(x,y,r,mult,o)=>{let k=0;eachIn(x,y-6,r,m=>{if(m.dead)return;const d=hurtE(m,mult,Object.assign({},o));if(d>0&&(m.dead||m.hp<=0))k++});return k};
// ---------- สกิลมังค์ (ช่อง 4–6 = ดัชนี 3–5) ----------
NEWSK.monk=[
 ()=>{const e=near25(220);if(!e){say('☁️ ไม่มีศัตรูในระยะ');sfx('thud');return false}
  ef41({k:'cloud',x:P.x,y:P.y,l:.7});blink25(e,'3');P.iframe=Math.max(P.iframe||0,.3);P.at=0;P.cmb=2;P.draw=true;
  const k=hitAll41(e.x,e.y,110,1.8,{kb:170,col:'#ffe0a0'});ef41({k:'kick',x:e.x,y:e.y,l:.5,r:110});shake(3,.15);if(!SKSND209.has('3')){sfx('swing2');sfx('thud')}
  if(k>0){B41.reset=3;setTimeout(()=>{try{say('☁️ ก้าวเมฆา: รีเซ็ตคูลดาวน์!')}catch(_){}},10)}},
 ()=>{B41.vajra={t:0,l:6,cd:0};B41.lastHp=P.hp;ring25(P.x,P.y,'255,200,100',90,.5);pt25(P.x,P.y-16,18,'255,210,120',90,2.4,'spark');sks('4','warp')},
 ()=>{B41.charge={t:0,l:.5,dv:(window.SKILLAIM46&&SKILLAIM46.cast)?SKILLAIM46.cast.dv.slice():null};P.cast=.55;sks('5','warp');ring25(P.x,P.y,'255,170,80',50,.5)}];
function fist41(dv0){const dv=dv0||aimDir(280),L=280,sx=P.x,sy=P.y-12;P.at=0;P.cmb=2;P.draw=true;
 line25(dv,L,34,e=>hurtE(e,5.0,{kb:260,col:'#ffb46a'}));
 let ex=sx,ey=sy;for(let d=0;d<=L;d+=12){const nx=sx+dv[0]*d,ny=sy+dv[1]*d;if(typeof hit==='function'&&hit(nx,ny+12))break;ex=nx;ey=ny}
 ef41({k:'dfist',x:sx,y:sy,dx:dv[0],dy:dv[1],ex,ey,l:.65,boom:0});shake(6,.3);try{flash('#ffb46a',.18)}catch(_){}sks('5h','swing2,warp')}
// ---------- ทุกเฟรม ----------
{const _st=skTick;skTick=function(dt){_st(dt);try{
 if(B41.comboT>0){B41.comboT-=dt;if(B41.comboT<=0){B41.combo=0;B41.ready=0}}
 if(B41.dbl>0)B41.dbl-=dt;
 const V=B41.vajra;if(V){V.t+=dt;V.cd-=dt;if(B41.lastHp!=null&&P.hp<B41.lastHp&&!P.dead){const loss=B41.lastHp-P.hp;P.hp=Math.min(BAL.hp,P.hp+loss*.35);
   if(V.cd<=0){V.cd=.4;hitAll41(P.x,P.y,110,.8,{kb:140,col:'#ffd27a'});ring25(P.x,P.y,'255,210,120',110,.35);sks('4h','swing')}}
  if(V.t>=V.l||P.dead)B41.vajra=null}
 const C=B41.charge;if(C){C.t+=dt;if(P.dead||P.stun>0){B41.charge=null}else if(C.t>=C.l){B41.charge=null;fist41(C.dv)}}
 for(let i=E41.length-1;i>=0;i--){const e=E41[i];e.t+=dt;
  if(e.k==='dfist'&&!e.boom&&e.t>=.3){e.boom=1;hitAll41(e.ex,e.ey+12,120,2.0,{kb:220,stun:.5,col:'#ffcf7a'});ring25(e.ex,e.ey+12,'255,180,90',120,.5);pt25(e.ex,e.ey,26,'255,190,100',170,3,'spark');shake(7,.3);sks('5k','thud,crumble',{x:e.ex,y:e.ey})}
  if(e.t>=e.l)E41.splice(i,1)}
 B41.lastHp=P.hp}catch(e){}}}
// ---------- พาสซีฟเสริมสกิล: ดาเมจ ----------
const pas41=lv=>P.cls==='monk'&&P.lv>=lv;
{const _he=hurtE;hurtE=function(e,mult,o){let m=mult;try{if(pas41(40))m*=1+B41.combo*.01;if(B41.dbl>0&&P.cls==='monk')m*=2}catch(_){}
 const d=_he(e,m,o);try{if(d>0&&pas41(40)){B41.combo=Math.min(30,B41.combo+1);B41.comboT=3;if(B41.combo>=30&&pas41(110)&&!B41.ready){B41.ready=1;say('☸️ ใจอรหันต์พร้อม! สกิลถัดไปแรง ×2')}}}catch(_){}return d}}
// ---------- ใช้สกิล: รีเซ็ตคูลดาวน์ / จังหวะไหลเวียน / ใจอรหันต์ ----------
{const _us=useSkill;useSkill=function(i){const cd0=CS.cd.slice(),mp0=P.mp;B41.reset=-1;const r=_us(i);try{
 const cast=P.mp<mp0-.01||CS.cd.some((v,k)=>v>(cd0[k]||0)+.05);
 if(cast&&B41.reset===i){CS.cd[i]=0;B41.reset=-1}
 if(cast&&P.cls==='monk'){const now=performance.now();
  if(pas41(110)&&B41.ready){B41.ready=0;B41.combo=0;B41.dbl=1.5;ring25(P.x,P.y,'255,220,120',80,.5);dmgTxt(P.x,P.y-56,'×2!','#ffd27a',true)}
  if(pas41(70)){B41.casts=B41.casts.filter(c=>now-c.t<5000&&c.i!==i);B41.casts.push({i,t:now});if(B41.casts.length>=3){B41.casts=[];const g=Math.round(BAL.mp*.15);P.mp=Math.min(BAL.mp,P.mp+g);dmgTxt(P.x,P.y-48,'+'+g+' MP','#7ab8ff',true)}}}
 }catch(_){}return r}}
// ---------- วาดเอฟเฟกต์ ----------
function draw41(){for(const e of E41)SKFX.e41(e);if(B41.vajra)SKFX.vajra(B41.vajra);if(B41.charge)SKFX.fistCharge(B41.charge);
 // ตัวนับคอมโบ
 if(P.cls==='monk'&&B41.combo>=3&&!P.dead){ctx.save();ctx.font='bold 11px system-ui,"Noto Sans Thai",sans-serif';ctx.textAlign='center';const c=B41.ready?'#ffe27a':'#ffb46a',txt=(B41.ready?'☸ ':'')+B41.combo+' คอมโบ';
  ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(txt,P.x,P.y-62);ctx.fillStyle=c;ctx.fillText(txt,P.x,P.y-62);ctx.restore()}}
window.draw41=draw41;
HERO_PIPE.add('fix41_fx',{after(){try{draw41()}catch(e){}}});
// ---------- ปุ่มสกิล 6 ช่อง ----------
const acts41=gid('acts'),wrap41=gid('wrap');
const mkBtn41=id=>{const b=document.createElement('button');b.className='sk';b.id=id;b.innerHTML='<span class="ic"></span><i class="cd"></i><b class="n"></b><small></small>';acts41.appendChild(b);return b};
const sk6=mkBtn41('sk6'),sk7=mkBtn41('sk7');SBTN.push(sk6,sk7);
[sk6,sk7].forEach((b,j)=>bindSkillPointer(b,4+j));
addEventListener('keydown',e=>{if(e.repeat||(typeof DLG!=='undefined'&&DLG.open))return;const s='90'.indexOf(e.key);if(s<0||document.activeElement.tagName==='INPUT')return;if(!six41())return;e.stopImmediatePropagation();useSkill(barOf()[4+s])},true);
const pg41=document.createElement('button');pg41.id='skpg41';pg41.textContent='⇄';pg41.setAttribute('aria-label','สลับหน้าสกิล');acts41.appendChild(pg41);
let page41=0;pg41.onpointerdown=e=>{e.preventDefault();page41^=1;sfx('ui');lay41()};
const short41=matchMedia('(max-height:379px)');
function lay41(){const on=six41();acts41.classList.toggle('six',on);wrap41.classList.toggle('six41',on);const pg=false;/* v5.14: ล็อคผังปุ่ม 6 สกิลเป็นหน้าเดียวโชว์ครบทุกจอ — ไม่มีลูกศรสลับหน้า (เจ้าของสั่ง) */page41=0;acts41.classList.toggle('pg',pg);acts41.classList.toggle('p2',false)}
try{short41.addEventListener('change',lay41)}catch(e){}
{const _u=updSkBar;updSkBar=function(){_u();try{const on=six41();if(on!==acts41.classList.contains('six'))lay41();uiSty(sk6,'display',on?'':'none');uiSty(sk7,'display',on?'':'none')}catch(e){}}}
lay41();
// หน้าต่างสกิล: ปุ่มเลือกช่อง 5–6
{const _r=renderSkw;renderSkw=function(){_r();try{if(skwEl.hidden||SKW.tab!=='sk'||!six41())return;const L=CSKILLS[P.cls],bar=barOf();
 [...skwEl.querySelectorAll('.list .card.sk')].slice(0,L.length).forEach((c,i)=>{const row=c.lastElementChild&&c.lastElementChild.lastElementChild;if(!row||!skOwned(i)||!/ช่อง/.test(row.textContent))return;
  for(const s of [4,5]){const b=document.createElement('button');b.className='bt'+(bar[s]===i?'':' gr');b.style.cssText='width:34px;padding:3px';b.textContent=s+1;b.onclick=()=>setBar(s,i);row.appendChild(b)}})}catch(e){}}}
// ---------- CSS ผังวงคู่ (คิดจากจุดกลางปุ่มโจมตี) ----------
{const st=document.createElement('style');st.textContent=`
#wrap #acts.six{width:220px!important;height:236px!important}
#wrap #acts.six .sk{width:48px!important;height:48px!important;font-size:23px!important;background-size:cover;background-position:center}
#wrap #acts.six #sk1{right:80px!important;bottom:61px!important}
#wrap #acts.six #sk2{right:54px!important;bottom:112px!important}
#wrap #acts.six #sk3{right:2px!important;bottom:78px!important}
#wrap #acts.six #sk5{display:block!important;right:166px!important;bottom:60px!important}
#wrap #acts.six #sk6{right:137px!important;bottom:111px!important}
#wrap #acts.six #sk7{right:103px!important;bottom:163px!important}
#wrap #acts.six #ultb{width:44px!important;height:44px!important;right:2px!important;bottom:164px!important}
#wrap #acts.six #dashb{width:44px!important;height:44px!important;right:83px!important;bottom:6px!important}
#wrap #acts.six #sk4{width:44px!important;height:44px!important;right:137px!important;bottom:6px!important}
#wrap #acts.six #atk{width:68px!important;height:68px!important;right:2px!important;bottom:2px!important;font-size:32px!important}#wrap #acts.six .sk .n{font-size:16px!important}#wrap #acts.six .sk.new::after{top:-4px}
#acts #skpg41{display:none;position:absolute;width:48px;height:48px;border-radius:50%;border:2px solid #f2c95a;background:rgba(30,24,50,.85);color:#f2c95a;font:700 22px system-ui;right:139px;bottom:64px;z-index:3;box-shadow:0 3px 10px rgba(0,0,0,.55)}
#wrap #acts.six.pg{height:200px!important}
#wrap #acts.six.pg #skpg41{display:block}
#wrap #acts.six.pg #sk5,#wrap #acts.six.pg #sk6,#wrap #acts.six.pg #sk7{display:none!important}
#wrap #acts.six.pg #ultb{right:164px!important;bottom:116px!important;width:44px!important;height:44px!important}
#wrap #acts.six.pg.p2 #sk1,#wrap #acts.six.pg.p2 #sk2,#wrap #acts.six.pg.p2 #sk3{display:none!important}
#wrap #acts.six.pg.p2 #sk5{display:block!important;right:80px!important;bottom:61px!important}
#wrap #acts.six.pg.p2 #sk6{display:block!important;right:54px!important;bottom:112px!important}
#wrap #acts.six.pg.p2 #sk7{display:block!important;right:2px!important;bottom:78px!important}
#wrap.six41 #chatTg{left:calc(84px + var(--sl,0px))!important;top:calc(98px + var(--st,0px))!important;bottom:auto!important}
@media (max-width:1100px){#wrap.six41 #bar{left:auto!important;right:calc(230px + var(--sr,0px))!important;transform:none!important}}
@media (max-width:759px){#wrap.six41 #bar{transform:scale(.8)!important;transform-origin:right bottom}}
@media (max-width:639px){#wrap.six41 #bar{right:auto!important;left:calc(8px + var(--sl,0px))!important;bottom:calc(178px + var(--sb,0px))!important;transform:scale(.8)!important;transform-origin:left bottom}}
`;document.head.appendChild(st)}
}catch(e){console.warn('fix41',e)}
