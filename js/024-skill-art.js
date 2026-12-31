// =====================================================================
// 024-skill-art (v5.111) — หน้าตาสกิลทุกอาชีพ: ท่าไหนใช้ภาพอะไร สีอะไร ใหญ่แค่ไหน (ตัวภาพอยู่ใน 024-vfx-book)
//   ตัววาดเดิมของแต่ละระบบ (031 056 073 078 105) เรียกมาที่นี่ แล้วที่นี่คืน true = วาดให้แล้ว
//   ขนาดภาพอิงรัศมีดาเมจจริงของท่านั้น (e.r) เห็นวงเท่าไหร่ โดนเท่านั้น · ไม่มีค่าดาเมจ/คูลดาวน์ในไฟล์นี้
// =====================================================================
const SKFX=(()=>{
const C=VXB.CLSC,B=VXB.blit,{eo,ei,eio}=VXB.ease,TAU=Math.PI*2,now=()=>performance.now()/1000,cl=u=>u<0?0:u>1?1:u;
const FIRE='255,96,20',ICEC='70,180,255',GOLD='255,186,48',POIS='120,220,40',BLOOD='255,40,70',WIND='70,235,190',DARK='110,90,190';
/* รัศมีของลายในภาพ ใช้แปลงเป็นขนาดจริง */
const BR={glyph:66,glyphH:66,glyphN:66,glyphS:66,nova:80,spin:56,slash:50,slash2:50,dome:50,boom:52};
const GLY={mage:'glyph',cleric:'glyphH',paladin:'glyphH',summoner:'glyphN',necro:'glyphS',ninja:'glyphS',archer:'glyphN',sword:'glyph',monk:'glyphH',dragoon:'glyphS',sniper:'glyph',none:'glyph'};
const lp=(type,rate)=>{const l=VXB.DEF[type][3]/(rate||1);return (now()%l)/l};
/* วางราบกับพื้น (มองเฉียง) */
function flat(type,pal,u,x,y,r,rot,a,sq){ctx.save();ctx.translate(x,y);ctx.scale(1,sq||.52);const s=r/(BR[type]||60);B(type,pal,u,0,0,rot||0,s,s,a);ctx.restore()}
/* ครึ่งหลัง/หน้าของวงรอบตัว ให้ดูโอบตัวจริง */
function half(front,x,y,w,fn){ctx.save();ctx.beginPath();if(front)ctx.rect(x-w,y,w*2,w);else ctx.rect(x-w,y-w,w*2,w);ctx.clip();fn();ctx.restore()}
const line=(type,pal,u,x0,y0,x1,y1,w,a,base,h0)=>{const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1;B(type,pal,u,(x0+x1)/2,(y0+y1)/2,Math.atan2(dy,dx),d/base,w/(h0||1),a)};
const flames=(x,y,r,n,front,s,a,pal)=>{const t=now();for(let i=0;i<n;i++){const an=i/n*TAU+t*.7,sn=Math.sin(an);if((sn>0)!==front)continue;B('flame',pal||FIRE,(t*2.4+i*.37)%1,x+Math.cos(an)*r,y+sn*r*.55-14*s,0,s,s,a)}};
/* ---------- VFX พื้นฐาน (031) ---------- */
function ground(v){const u=v.t/v.l;switch(v.k){
 case'tele':flat('glyph',FIRE,0,v.x,v.y,v.r,now()*1.3,.4+.5*u);flat('glyph',FIRE,0,v.x,v.y,Math.max(4,v.r*u),-now()*2,.55);return true;
 case'shock':B('quake',P.cls==='dragoon'?C.dragoon:C[P.cls]||C.sword,u,v.x,v.y,0,v.r/84,v.r/84,1);return true;
 case'boom':B('quake',FIRE,u,v.x,v.y,0,v.r/112,v.r/112,.95);return true}return false}
function air(v){const u=v.t/v.l;switch(v.k){
 case'boom':B('boom',FIRE,u,v.x,v.y-12,0,v.r/56,v.r/56,1);return true;
 case'bolt':{const dx=v.x2-v.x,dy=v.y2-v.y,d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx)-Math.PI/2;ctx.save();ctx.translate(v.x,v.y);ctx.rotate(a);const s=d/194;B('bolt',v.c||'90,150,255',u,0,108*s,0,Math.max(.6,Math.min(1.1,s*1.3)),s,1);ctx.restore();return true}
 case'slashline':B('dash',C[P.cls]||C.sword,u,v.x+v.dx*62,v.y-14+v.dy*62,Math.atan2(v.dy,v.dx),1.05,1.15,1);return true;
 case'upper':{const f=v.dir==='l'?-1:1;B('slash',C[P.cls]||C.sword,u,v.x+f*8,v.y-26,f>0?2.35:Math.PI-2.35,1.16*1,-1.16*f,1);return true}
 case'puff':B('puff',v.c||'210,200,180',u,v.x,v.y,0,1,1,1);return true}return false}
/* ---------- เอฟเฟกต์ต่อเนื่อง (PERS) ---------- */
function persG(e){if(e.k==='firering'){const a=Math.min(1,e.t/.25)*(e.t>e.l-.4?(e.l-e.t)/.4:1);flat('glyph',FIRE,0,P.x,P.y,e.r*1.04,now()*.9,.75*a);flames(P.x,P.y,e.r,16,false,.95,a);return true}
 if(e.k==='arrowrain'){flat('glyphN',C.archer,0,e.x,e.y,e.r,now()*.6,.75*Math.min(1,e.t*4)*Math.min(1,(e.l-e.t)*3));return true}return false}
function persA(e){const t=now();
 if(e.k==='firering'){const a=Math.min(1,e.t/.25)*(e.t>e.l-.4?(e.l-e.t)/.4:1);flames(P.x,P.y,e.r,16,true,.95,a*.94);return true}
 if(e.k==='meteor'){if(e.t<e.l){const u=e.t/e.l,s=e.big?2.3:1.5;B('fire',FIRE,lp('fire'),e.x+(1-u)*84,e.y-6-(1-u)*270,Math.atan2(270,-84),s,s,1)}return true}
 if(e.k==='arrowrain'){for(let i=0;i<9;i++){const c=t*2.6+i*.37,s=c%1,n=Math.floor(c),x=e.x+Math.sin(i*12.9+n*7)*e.r*.9,y=e.y+Math.cos(i*7.3+n*3)*e.r*.48;if(s<.8){const k=1-s/.8;B('arrow',C.archer,0,x+k*22,y-k*190,Math.PI/2+.12,1.05,1.1,1)}else B('hit',C.archer,(s-.8)/.2,x,y,-Math.PI/2,.5,.5,1)}return true}return false}
/* ---------- กระสุน (คืน true = วาดแล้ว) ---------- */
function proj(p){const a=Math.atan2(p.vy,p.vx),x=p.x,y=p.y,t=now();if(p.gun)return false;switch(p.k){
 case'arrow':B('arrow',C.archer,0,x-8,y,a,1,1,1);return true;
 case'spirit':B('ray',WIND,lp('ray'),x-14,y,a,1.35,1.9,1);B('arrow',WIND,0,x,y,a,1.1,1.1,1);return true;
 case'bomb':B('fire',FIRE,lp('fire'),x-12,y,a,.85,.8,1);B('arrow',FIRE,0,x-4,y,a,1,1,1);return true;
 case'wave':{const k=Math.min(1,p.t*9);B('wave',C[P.cls]||C.sword,lp('wave'),x-6,y,a,.95*k,(.95+.2*Math.min(1,p.t*2))*k,1);return true}
 case'ice':B('ice',ICEC,0,x,y,a,1.1,1.1,1);return true;
 case'shuri25':B('shuri',C.ninja,0,x,y,t*24,1,1,1);return true;
 case'holy25':B('orb',GOLD,lp('orb'),x-8,y,a,.95,.95,1);return true;
 case'soul25':B('orb',C.necro,lp('orb'),x-14,y,a,1.15,1.2,1);B('skull',C.necro,0,x+3,y+1,0,p.vx<0?-.78:.78,.78,1);return true;
 case'bone25':B('bone',C.necro,0,x-10,y,a,1.15,1.2,1);return true;
 case'palm25':B('palm',C.monk,0,x,y,a+Math.PI/2,.5,.56,1);B('wave',C.monk,lp('wave'),x-20,y,a,.5,.62,.75);return true;
 case'dragonfist25':B('drake',C.monk,lp('drake'),x-14,y,a,Math.abs(a)>Math.PI/2?.95:.95,Math.abs(a)>Math.PI/2?-.95:.95,1);return true;
 case'bolt':case'fireball':if(p.fire||p.k==='fireball')B('fire',FIRE,lp('fire'),x-8,y,a,.8,.8,1);else B('orb',p.ice?ICEC:C[P.cls]&&P.cls!=='sword'?C[P.cls]:C.mage,lp('orb'),x-8,y,a,.95,.95,1);return true}return false}
/* ---------- สกิลช่อง 1-3 ของอาชีพใหม่ (056) ---------- */
function e25(e){const u=cl(e.t/e.l),t=now();switch(e.k){
 case'slashX':B('hitbig',C.ninja,u,e.x,e.y,0,.85,.85,1);return true;
 case'clones':flat('spin',C.ninja,u,e.x,e.y-6,96,0,1,.55);for(let i=0;i<4;i++){const a=i*TAU/4+u*3;B('slash',C.ninja,cl(u*1.6-i*.12),e.x+Math.cos(a)*40,e.y-16+Math.sin(a)*22,a,.7,i%2?-.7:.7,1)}return true;
 case'smoke':for(let i=0;i<7;i++){const a=i*.9,r=8+u*34;B('puff',DARK,cl(u*.9),e.x+Math.cos(a)*r,e.y-12+Math.sin(a)*r*.5,0,2.1,2,.95)}return true;
 case'muzzle':B('hit','255,170,50',u,e.x,e.y,0,.42,.42,1);return true;
 case'barrage':{const a=Math.min(1,e.t*4)*Math.min(1,(e.l-e.t)*3);flat('glyph',C.archer,0,e.x,e.y,e.r,t*.8,.6*a);for(let i=0;i<7;i++){const c=t*5+i*.31,s=c%1,n=Math.floor(c),x=e.x+Math.sin(i*9.7+n*5)*e.r*.85,y=e.y+Math.cos(i*5.1+n*3)*e.r*.46;if(s<.35)B('ray','255,190,70',0,x,y-150*(1-s/.35),Math.PI/2,.8,.6,a);else B('hit','255,170,50',(s-.35)/.65,x,y-4,-Math.PI/2,.55,.55,a)}return true}
 case'hammer':{const f=cl(u/.3);if(u<.85)B('hammer',GOLD,0,e.x,e.y-150*(1-ei(f))-44,(1-f)*-.7,.92,.92,u>.6?(.85-u)/.25:Math.min(1,u*8));if(u>=.28){const v=(u-.28)/.72;B('quake',GOLD,v,e.x,e.y,0,1.05,1.05,1);flat('nova',GOLD,v,e.x,e.y-4,98,0,1)}return true}
 case'holyburst':flat('glyphH',GOLD,0,e.x,e.y,84*eo(u*2),t,1-ei(u));flat('nova',GOLD,u,e.x,e.y-8,90,0,1);B('pillar',GOLD,u,e.x,e.y-74,0,.95,.95,.8);return true;
 case'halo':flat('nova',GOLD,u,e.x,e.y-8,114,0,1);flat('glyphH',GOLD,0,e.x,e.y,100*eo(u*2),-t,1-ei(u));return true;
 case'deathnova':flat('glyphS',C.necro,0,e.x,e.y,136*eo(u*2),t,1-ei(u));flat('nova',C.necro,u,e.x,e.y-6,146,0,1);for(let i=0;i<6;i++){const a=i*TAU/6;B('skull',C.necro,0,e.x+Math.cos(a)*(30+u*70),e.y-16+Math.sin(a)*(18+u*34)-u*26,0,.8,.8,1-ei(u))}return true;
 case'sweep':flat('spin',C.dragoon,u,e.x,e.y-10,94,-1.6,1,.56);return true;
 case'bash':B('hitbig',GOLD,u,e.x,e.y-14,.3,.95,.95,1);flat('nova',GOLD,u,e.x,e.y,50,0,.8);return true;
 case'pillar':case'beam':{const g=e.k==='beam'?C.cleric:GOLD;if(u<.55){flat('glyphH',g,0,e.x,e.y,e.r*eo(u/.4),t*1.6,.5+.5*u);flat('glyphH',g,0,e.x,e.y,e.r*(1-u/.55)+4,-t*2,.6)}else{const v=(u-.55)/.45,s=e.r/42;flat('glyphH',g,0,e.x,e.y,e.r*1.08,t*1.6,1-v);B('pillar',g,v,e.x,e.y-78*1.5,0,s,1.5,1);flat('nova',g,v,e.x,e.y,e.r*1.1,0,1)}return true}
 case'grave':flat('glyphS',C.necro,0,e.x,e.y,52,t*1.4,1-ei(u));flames(e.x,e.y,44,8,true,.8,1-ei(u),C.necro);flames(e.x,e.y,44,8,false,.8,1-ei(u),C.necro);return true;
 case'curse':{const a=Math.min(1,e.t*4)*Math.min(1,(e.l-e.t)*2.5);flat('glyphS',C.necro,0,e.x,e.y,e.r,t*.7,.85*a);for(let i=0;i<4;i++){const q=(t*.45+i/4)%1,an=i*1.7+t*.5;B('skull',C.necro,0,e.x+Math.cos(an)*e.r*.55,e.y+Math.sin(an)*e.r*.3-q*46,0,.72,.72,a*Math.sin(Math.PI*q))}return true}
 case'fist':{const v=DIRV[P.dir]||[1,0];B('fist',C.monk,0,e.x-v[0]*8*(1-u),e.y-v[1]*8*(1-u),Math.atan2(v[1],v[0]),.5,v[0]<0?-.5:.5,1-ei(u));B('hit',C.monk,u,e.x+v[0]*12,e.y+v[1]*12,0,.5,.5,1);return true}
 case'thrust':B('thrust',C.dragoon,u,e.x+e.dx*74,e.y+e.dy*74,Math.atan2(e.dy,e.dx),1.12,1.35,1);return true;
 case'breath':{const an=Math.atan2(e.dy,e.dx),a=Math.min(1,e.t*6)*(1-ei((u-.6)/.4));for(let i=0;i<11;i++){const q=((t*1.7+i/11)%1),d=18+q*150,sp=Math.sin(i*7.1)*.42*q,s=.3+q*.72;B('boom',FIRE,.18+q*.5,e.x+Math.cos(an+sp)*d,e.y+Math.sin(an+sp)*d,i,s,s,a*(1-q*.35))}B('drake',C.dragoon,lp('drake'),e.x+e.dx*10,e.y+e.dy*10,an,.5,e.dx<0?-.5:.5,a*.95);return true}
 case'dragondive':{const f=cl(u/.55);if(u<.55){flat('glyphS',C.dragoon,0,e.x,e.y,e.r*.9,t*1.5,.35+.55*f);const x=e.x+(1-ei(f))*150,y=e.y-20-(1-ei(f))*330;B('fire',FIRE,lp('fire'),x+16,y-36,Math.atan2(330,-150),3,3,1);B('drake',C.dragoon,lp('drake'),x,y,Math.atan2(330,-150),1.15,-1.15,1)}else{const v=(u-.55)/.45;B('quake',C.dragoon,v,e.x,e.y,0,e.r/92,e.r/92,1);B('boom',FIRE,v,e.x,e.y-24,0,e.r/58,e.r/58,1);flat('nova',FIRE,v,e.x,e.y,e.r*1.1,0,1)}return true}
 case'roar':{const c=e.c==='200,160,100'?'220,140,50':e.c==='255,230,140'?GOLD:C.summoner,R=e.big?150:72;flat('nova',c,u,e.x,e.y-6,R,0,1);flat('glyphN',c,0,e.x,e.y,R*.8*eo(u*2),t,.9*(1-ei(u)));B('claw',c,cl(u*1.5),e.x,e.y-18,0,e.big?1.15:.9,e.big?1.15:.9,1);return true}
 }return false}
/* ---------- สกิลช่อง 4-6 (078) ---------- */
function e46(e){const u=cl(e.t/e.l),t=now(),me=C[P.cls]||C.sword;switch(e.k){
 case'streak':line('dash',P.cls==='cleric'?GOLD:me,u,e.x,e.y-14,e.x2,e.y2-14,1.35,1,232);if(P.cls==='sword'||P.cls==='paladin')B('slash',me,cl(u*1.2),e.x2,e.y2-20,Math.atan2(e.y2-e.y,e.x2-e.x)-2.2,1,1,1);return true;
 case'fan':{const a=Math.atan2(e.dy,e.dx),s=e.r/64*(.55+.45*eo(u*1.6));ctx.save();ctx.translate(e.x,e.y);ctx.scale(1,.86);B('wave',C.sword,lp('wave'),e.dx*e.r*(.28+.46*eo(u*1.4)),e.dy*e.r*(.28+.46*eo(u*1.4)),a,s*.62,s*.72,1-ei(u));B('slash',C.sword,cl(u*1.1),0,0,a-2.2,s*1.02,s*1.02,.95);ctx.restore();return true}
 case'charge':flat('glyph',me,0,P.x,P.y,16+44*eo(u),t*3,.9);B('gather',me,lp('gather'),P.x,P.y-20,0,.95,.95,1);B('star',me,lp('star'),P.x,P.y-20,t*2,.35+u*.8,.35+u*.8,1);return true;
 case'ice':{const s=e.r/100;flat('glyph',ICEC,0,e.x,e.y,e.r*eo(u*3),t*.5,.8*(1-ei(u)));for(let i=0;i<10;i++){const an=i*2.399,q=Math.sqrt((i+.6)/10)*.9,x=e.x+Math.cos(an)*e.r*q,y=e.y+Math.sin(an)*e.r*q*.52,k=(.62+.3*((i*7)%5)/4)*Math.min(1.25,Math.max(.8,s)),v=u*1.12-q*.12;if(v<=0||(Math.abs(x-P.x)<30&&y>P.y-14&&y<P.y+56))continue;B('spikes',ICEC,cl(v),x,y-28*k,0,i%2?-k:k,k,1)}return true}
 case'trap':if(e.boom){flat('nova',GOLD,cl((e.t-e.l+.4)/.4),e.x,e.y-4,92,0,1);return true}flat('glyphN',C.archer,0,e.x,e.y,18,t,.55);return false;
 case'zone':{const a=Math.min(1,e.t*4)*Math.min(1,(e.l-e.t)*2),c=e.bell?GOLD:e.burn>=3?FIRE:POIS;flat(e.bell?'glyphH':e.burn>=3?'glyphS':'glyphN',c,0,e.x,e.y,e.r,t*.5,.8*a);if(e.burn>=3){flames(e.x,e.y,e.r*.72,12,false,1,a);flames(e.x,e.y,e.r*.72,12,true,1.1,a)}else if(!e.bell)for(let i=0;i<5;i++){const q=(t*.6+i/5)%1,an=i*2.4;B('puff',POIS,q*.95,e.x+Math.cos(an)*e.r*.6,e.y+Math.sin(an)*e.r*.32-q*24,0,1.5,1.5,a)}else if(e.t%1<.35)flat('nova',GOLD,(e.t%1)/.35,e.x,e.y,e.r,0,a);return !e.bell}
 case'vortex':if(e.cx!=null){if(e.boom)flat('nova',WIND,cl((e.t-e.l+.4)/.4),e.cx,e.cy+12,164,0,1);else B('vortex',WIND,lp('vortex'),e.cx,e.cy-14,0,1.25,1.25,1)}return true;
 case'slash':B('hitbig',C.ninja,u,e.x,e.y,0,1.2,1.2,1);B('slash',C.ninja,u,e.x,e.y,.6,1,1,1);return true;
 case'moon':{flat('spin',BLOOD,cl(u*1.05),e.x,e.y-10,e.r,-2.2,1,.6);flat('spin',C.ninja,cl(u*1.05-.05),e.x,e.y-10,e.r*.72,.8,.9,.6);return true}
 case'rail':{const w=1-ei(u),L=e.len,c=e.c?GOLD:C.sniper,a=Math.atan2(e.dy,e.dx);ctx.save();ctx.translate(e.x,e.y);ctx.rotate(a);const n=Math.ceil(L/210);for(let i=0;i<n;i++)B('beam',c,lp('beam',1+i*.1),i*L/n+L/n/2,0,0,L/n/214,.25+.9*w,w);ctx.restore();B('hitbig',c,u,e.x+e.dx*L,e.y+e.dy*L,a,.9,.9,1);B('hit',c,u,e.x+e.dx*18,e.y+e.dy*18,a,1,1,1);return true}
 case'pillar46':B('pillar',GOLD,u,e.x,e.y-78*1.9,0,e.r/58,1.9,1);flat('glyphH',GOLD,0,e.x,e.y,e.r*eo(u*2.4),t,1-ei(u));flat('nova',GOLD,u,e.x,e.y,e.r,0,1);B('quake',GOLD,u,e.x,e.y,0,e.r/130,e.r/130,1);return true;
 case'spear':{const back=u>.5,q=back?(1-u)*2:u*2,x=e.x+e.dx*e.len*q,y=e.y+e.dy*e.len*q,a=Math.atan2(e.dy,e.dx)+(back?Math.PI:0);B('thrust',C.dragoon,.2,x,y,a,.95,1.1,1);B('ray',C.dragoon,lp('ray'),x,y,a,1.3,1.4,1);return true}
 case'water':{const a=Math.atan2(e.dy,e.dx),r=220*(.25+.7*eo(u));for(const o of [-.45,0,.45])B('wave','40,170,220',lp('wave'),e.x+Math.cos(a+o)*r,e.y+Math.sin(a+o)*r,a+o,.8,1,1-ei(u));return true}
 }return false}
/* ออร่ารอบตัวระหว่างบัฟ */
function dome(pal,s,a){B('dome',pal,0,P.x,P.y-20,0,s,s*1.08,a)}
function buffs46(buf){const t=now(),pu=.75+.25*Math.sin(t*5);if(buf('guard')){dome(C.sword,.72,.85*pu);flat('glyph',C.sword,0,P.x,P.y,34,t,.7)}
 if(buf('aura'))flat('glyphH',GOLD,0,P.x,P.y,160,t*.35,.55*pu);if(buf('scale')){dome(C.dragoon,.74,.8*pu);flames(P.x,P.y,30,7,false,.55,.9);flames(P.x,P.y,30,7,true,.55,.9)}
 if(buf('snipe'))flat('glyph',GOLD,0,P.x,P.y,28,t*.6,.8);if(buf('shield46'))dome(C.cleric,.68,.8*pu);
 if(buf('wings'))wings(C.cleric,.62,1);if(buf('bats'))for(let i=0;i<8;i++){const a=t*4.4+i*TAU/8;B('bat',BLOOD,(t*4+i*.2)%1,P.x+Math.cos(a)*(52+(i%2)*16),P.y-22+Math.sin(a)*(26+(i%2)*8),0,.95,.95,1)}
 const BM=buf('beam');if(BM&&BM.dv){const a=Math.atan2(BM.dv[1],BM.dv[0]);ctx.save();ctx.translate(P.x,P.y-16);ctx.rotate(a);for(let i=0;i<2;i++)B('beam',C.mage,lp('beam',1+i*.2),16+i*205+102,0,0,205/214,.95+.1*Math.sin(t*30),1);ctx.restore();B('hitbig',C.mage,(t*3)%1,P.x+BM.dv[0]*426,P.y-16+BM.dv[1]*426,a,.7,.7,1);flat('glyph',C.mage,0,P.x,P.y,46,t*2,.9)}}
function wings(pal,s,a){const f=Math.sin(now()*5)*.09;for(const d of [-1,1]){ctx.save();ctx.translate(P.x+d*4,P.y-28);ctx.scale(d,1);ctx.rotate(-.12+f);B('wing',pal,0,52*s,-34*s,0,s,s,a);ctx.restore()}}
function buffs25(B25){const t=now(),pu=.75+.25*Math.sin(t*5);if(B25.shieldT>0)dome(GOLD,.76,.95*pu);if(B25.blessT>0){flat('glyphH',GOLD,0,P.x,P.y,34,t*.8,.75);if(Math.random()<.06)VXB.add('feather',P.x+(Math.random()-.5)*44,P.y-64,{pal:GOLD,l:1.5,vy:26,vx:(Math.random()-.5)*16,vr:1.4,k:'hold'})}if(B25.zen){flat('glyphH',C.monk,0,P.x,P.y,74,t*1.2,.85*pu);dome(C.monk,.7,.8*pu)}}
/* ---------- มังค์ (073) ---------- */
function e41(e){const u=cl(e.t/e.l);switch(e.k){
 case'cloud':for(let i=0;i<6;i++){const a=i*TAU/6,r=6+u*24;B('puff','220,230,255',u,e.x+Math.cos(a)*r,e.y-6+Math.sin(a)*r*.45,0,1.7,1.6,1)}return true;
 case'kick':flat('nova',C.monk,u,e.x,e.y-4,e.r,0,1);B('quake',C.monk,u,e.x,e.y,0,e.r/98,e.r/98,1);B('hitbig',C.monk,u,e.x,e.y-16,.4,1,1,1);return true;
 case'dfist':{const q=eo(e.t/.3),x=e.x+(e.ex-e.x)*q,y=e.y+(e.ey-e.y)*q,a=Math.atan2(e.dy,e.dx);if(!e.boom){B('drake',C.monk,lp('drake'),x-e.dx*16,y-e.dy*16,a,1.35,e.dx<0?-1.35:1.35,1);line('dash',C.monk,cl(u*1.4),e.x,e.y,x,y,1.5,.9,232)}else{const v=cl((e.t-.3)/(e.l-.3));B('boom',C.monk,v,e.ex,e.ey,0,2,2,1);B('quake',C.monk,v,e.ex,e.ey+12,0,1.25,1.25,1);flat('nova',C.monk,v,e.ex,e.ey+12,122,0,1)}return true}}return false}
function vajra(V){const f=Math.min(1,(V.l-V.t)*2);dome(C.monk,.76,(.8+.15*Math.sin(now()*7))*f);flat('glyphH',C.monk,0,P.x,P.y,40,now()*1.4,.8*f)}
function fistCharge(c){const u=cl(c.t/c.l);flat('glyphH',C.monk,0,P.x,P.y,14+38*u,now()*4,.9);B('gather',C.monk,lp('gather'),P.x,P.y-18,0,1,1,1);B('star',C.monk,lp('star'),P.x,P.y-18,now()*2,.4+u*.9,.4+u*.9,1)}
/* ---------- อัลติเมท (031 / 105) ---------- */
function ultCast(U,d,under){if(!under||U.t>=1.25)return;const a=Math.min(1,U.t*3)*(U.t>1.1?Math.max(0,1-(U.t-1.1)*7):1),t=now(),c=C[U.k]||GOLD;flat(GLY[U.k]||'glyph',c,0,P.x,P.y,78,t*1.6,a,.46);flat(GLY[U.k]||'glyph',c,0,P.x,P.y,44+4*Math.sin(t*6),-t*2.4,a*.9,.46);B('pillar',c,.2+.25*((t*2)%1),P.x,P.y-84,0,.9,1.1,a*.6)}
function ultFx(f){const u=cl(f.t/f.l),t=now();switch(f.k){
 case'fsword':{const big=f.s>1,L=big?.4:.28,q=cl(f.t/L),y=f.y-(1-ei(q))*(big?440:280),s=big?1.55:.52,al=u>.75?(1-u)*4:1;if(q>=1&&!f.q1){f.q1=1;VXB.add('quake',f.x,f.y,{pal:C.sword,g:1,sx:big?2.1:.62,sy:big?2.1:.62});VXB.add(big?'hitbig':'hit',f.x,f.y-10,{pal:C.sword,rot:big?0:1.57,sx:big?1.7:.95,sy:big?1.7:.95});if(big)VXB.add('pillar',f.x,f.y-150,{pal:C.sword,sx:2.4,sy:2})}B('bigsword',C.sword,0,f.x,y-88*s,0,s,s,al);return true}
 case'meteor':if(f.t<.9){const q=ei(f.t/.9),s=2.6+q*1.6;flat('glyphS',FIRE,0,f.x,f.y,236,t,.35+.5*q,.4);B('fire',FIRE,lp('fire'),f.x+270*(1-q)+20,f.y-20-380*(1-q),Math.atan2(380,-270),s,s,1)}else{const v=cl((f.t-.9)/.7);B('quake',FIRE,v,f.x,f.y,0,2.5,2.3,1);B('boom',FIRE,v,f.x,f.y-40,0,2.9,2.6,.95);flat('nova',FIRE,v,f.x,f.y,250,0,1,.42)}return true;
 case'phoenix':if(f.cx!=null&&f.t<.85){const a=Math.atan2(f.dy,f.dx||1e-6);line('dash',FIRE,.1,f.cx-f.dx*170,f.cy-f.dy*170,f.cx,f.cy,2.6,.9,232);B('phoenix',FIRE,lp('phoenix'),f.cx,f.cy,a,1.15,1.15,1)}return true}return false}
function u73(f){const u=cl(f.t/f.l),t=now();switch(f.k){
 case'nslash':if(f.x!=null)B('slash',C.ninja,u,f.x,f.y,f.a*2,1,f.i%2?-1:1,1);return true;
 case'nx':B('hitbig',C.ninja,u,P.x,P.y-16,0,2.3,2.1,1);flat('nova',C.ninja,u,P.x,P.y,176,0,1);return true;
 case'beam':if(f.x!=null){const w=1-ei(u),a=Math.atan2(f.v[1],f.v[0]);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(a);for(let i=0;i<4;i++)B('beam',C.sniper,lp('beam',1+i*.12),i*180+90,0,0,180/214,.4+1.9*w,w);ctx.restore();B('hitbig',C.sniper,u,f.x+f.v[0]*20,f.y+f.v[1]*20,a,1.4,1.4,1)}return true;
 case'pop':B('boom','255,150,40',u,f.x,f.y,0,1.9,1.9,1);flat('nova',GOLD,u,f.x,f.y+10,108,0,1);return true;
 case'hammer':{const q=cl(f.t/.5);if(u<.9)B('hammer',GOLD,0,f.x,f.y-96-280*(1-ei(q)),(1-q)*-.8,2,2,u>.7?(.9-u)/.2:1);if(q<1)flat('glyphH',GOLD,0,f.x,f.y,200*eo(q),t*2,.4+.5*q);else{const v=cl((f.t-.5)/.5);B('quake',GOLD,v,f.x,f.y,0,2.2,2.1,1);flat('nova',GOLD,v,f.x,f.y,214,0,1);B('pillar',GOLD,v,f.x,f.y-150,0,3,2,1)}return true}
 case'cross':flat('glyphH',GOLD,0,f.x,f.y,150,t*.6,Math.min(1,f.t*5)*Math.min(1,(f.l-f.t)*2),.45);return true;
 case'wings':{const al=Math.min(1,f.t*3)*Math.min(1,(f.l-f.t)*2);flat('glyphH',C.cleric,0,P.x,P.y,120,t*.5,.7*al);wings(C.cleric,1.15,al);if(Math.random()<.3)VXB.add('feather',P.x+(Math.random()-.5)*220,P.y-110,{pal:C.cleric,l:1.6,vy:52,vx:(Math.random()-.5)*20,vr:1.6,k:'hold'});return true}
 case'rain':if(!f.L)f.L=[0,1,2,3].map(()=>[P.x+(Math.random()-.5)*380,P.y+(Math.random()-.5)*200]);for(const [x,y] of f.L)B('pillar',C.cleric,u,x,y-60,0,.7,.8,1);return true;
 case'nova':flat('nova',C.cleric,u,P.x,P.y,244,0,1);flat('glyphH',C.cleric,0,P.x,P.y,200*eo(u*2),t,1-ei(u));return true;
 case'gate':{const al=Math.min(1,f.t*3)*Math.min(1,(f.l-f.t)*3);ctx.save();ctx.globalAlpha=.7*al;ctx.fillStyle='#04120a';ctx.beginPath();ctx.ellipse(f.x,f.y,170,74,0,0,TAU);ctx.fill();ctx.restore();flat('glyphS',C.necro,0,f.x,f.y,176,t*1.2,al,.44);flat('glyphS',C.necro,0,f.x,f.y,110,-t*1.8,al*.9,.44);flames(f.x,f.y,150,14,false,1.2,al,C.necro);for(let i=0;i<7;i++){const q=(t*.6+i/7)%1,an=i*2.3;B('skull',C.necro,0,f.x+Math.cos(an)*100,f.y+Math.sin(an)*36-q*120,Math.sin(t*3+i)*.3,1.05,1.05,al*Math.sin(Math.PI*q))}flames(f.x,f.y,150,14,true,1.2,al,C.necro);return true}
 case'fist':if(f.x!=null){const s=f.x<P.x?-1:1;B('fist',C.monk,0,f.x-s*14*(1-u),f.y,s<0?Math.PI:0,.72,s*.72,1-ei(u));B('hit',C.monk,u,f.x+s*14,f.y,0,.8,.8,1)}return true;
 case'palm':{const q=eo(u*2.4);B('palm',C.monk,0,f.x,f.y-50*(1-q)-20,0,1.2+.5*q,1.2+.5*q,1-ei((u-.45)/.55));if(f.t>.14){const v=cl((f.t-.14)/(f.l-.14));B('quake',C.monk,v,f.x,f.y+14,0,1.7,1.7,1);flat('nova',C.monk,v,f.x,f.y+10,176,0,1)}return true}
 case'dragon':{const q=ei(cl(f.t/.75));if(f.t<.75){flat('glyphS',C.dragoon,0,f.x,f.y,200,t*1.4,.35+.6*q,.44);const x=f.x+190*(1-q),y=f.y-20-330*(1-q),a=Math.atan2(330,-190);B('fire',FIRE,lp('fire'),x+40,y-64,a,4.2,4,1);B('drake',C.dragoon,lp('drake'),x,y,a,1.9,-1.9,1)}else{const v=cl((f.t-.75)/.75);B('quake',C.dragoon,v,f.x,f.y,0,2.4,2.2,1);B('boom',FIRE,v,f.x,f.y-36,0,2.8,2.5,.95);flat('nova',C.dragoon,v,f.x,f.y,230,0,1,.44)}return true}
 case'flame':{const a=Math.min(1,f.t*4)*Math.min(1,(f.l-f.t)*2);flat('glyphS',C.dragoon,0,f.x,f.y,166,t*.6,.6*a,.44);flames(f.x,f.y,150,18,false,1.25,a);flames(f.x,f.y,90,9,true,1.1,a);flames(f.x,f.y,150,18,true,1.35,a);return true}
 case'beast':if(f.x!=null){const s=f.v[0]<0?-1:1;B('beast',C.summoner,(t*3.4+f.i*.17)%1,f.x,f.y-14,f.v[0]?0:f.v[1]*.5,s*1.15,1.15,Math.min(1,(1-u)*2.4))}return true}return false}
/* พายุดาบรอบตัว (P.ww) */
function whirl(){const t=now(),a=Math.min(1,P.ww.t*6)*Math.min(1,(P.ww.l-P.ww.t)*5);B('vortex',C[P.cls]||C.sword,lp('vortex',1.3),P.x,P.y-30,0,.98,.84,.92*a)}
function whirlG(){const t=now(),a=Math.min(1,P.ww.t*6)*Math.min(1,(P.ww.l-P.ww.t)*5);flat('spin',C[P.cls]||C.sword,.3,P.x,P.y,74,-t*13,a,.46)}
/* ภาพที่แต่ละอาชีพใช้ (เรียงตามที่ใช้บ่อย) ให้ตัวอุ่นเครื่องวาดเก็บไว้ก่อน */
const BK={sword:'slash slash2 spin hit hitbig quake dash glyph vortex wave dome gather star',paladin:'slash slash2 spin hit hitbig quake dash glyphH dome hammer nova beam',ninja:'slash slash2 spin hit hitbig shuri glyphS dash nova',mage:'gather star ring orb hit hitbig glyph beam',archer:'star hit arrow hitbig glyphN nova ray',sniper:'hit hitbig ray glyph gather star beam',
 cleric:'gather star ring orb hit hitbig glyphH pillar wing dome nova',necro:'gather star ring orb hit hitbig glyphS flame skull bone nova',monk:'fist thrust spin hit hitbig quake nova palm drake dome glyphH gather star wave',dragoon:'thrust slash2 spin hit hitbig quake dash glyphS drake ray dome slash',summoner:'gather star ring orb hit hitbig glyphN claw nova',none:'slash slash2 spin hit hitbig quake'};
const EXTRA={sword:[],mage:[['glyph',FIRE],['flame',FIRE],['fire',FIRE],['boom',FIRE],['quake',FIRE],['spikes',ICEC],['ice',ICEC]],archer:[['fire',FIRE],['boom',FIRE],['vortex',WIND],['ray',WIND]],sniper:[['hitbig',GOLD],['hit',GOLD],['ray',GOLD]],cleric:[['pillar',GOLD],['nova',GOLD],['glyphH',GOLD]],necro:[['bat',BLOOD],['m_knight',C.none],['m_knight0',C.none]],ninja:[['spin',BLOOD],['slash2',C.sniper]],dragoon:[['boom',FIRE],['flame',FIRE],['fire',FIRE],['nova',FIRE]],paladin:[],monk:[],summoner:[['claw',GOLD],['nova',GOLD],['m_wolf',C.none],['m_wolf0',C.none],['m_lion',C.none],['m_lion0',C.none],['m_turtle',C.none],['m_turtle0',C.none],['m_naga',C.none]],none:[['fire',FIRE],['boom',FIRE]]};
function book(cls,atkRgb){const c=C[cls]||C.none,L=(BK[cls]||BK.none).split(' '),out=[];for(const t of L.slice(0,5))out.push([t,atkRgb||c]);out.push(['hitbig',GOLD],['puff','214,206,190']);for(const t of L)out.push([t,c]);return out.concat(EXTRA[cls]||[])}
return {ground,air,persG,persA,proj,e25,e46,e41,buffs46,buffs25,vajra,fistCharge,ultCast,ultFx,u73,whirl,whirlG,flat,half,flames,wings,dome,GLY,book}})();
window.SKFX=SKFX;
