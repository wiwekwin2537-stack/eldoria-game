/* v5.114 ต่อท่า — ระบบคอมโบสกิล (เจ้าของสั่ง 2026-12-31 "ปรับสมดุลการออกสกิล คอมโบมันๆ")
   1) ใช้สกิลคนละท่าต่อกันก่อนวงแสงรอบปุ่มตีหมด นับ 1-2-3… ยิ่งต่อยิ่งแรง ท่าละ +2.5% (สูงสุด 8 ท่า +20%) · ตั้งแต่ท่าที่ 3 สกิลอื่นคูลดาวน์เร็วขึ้น 0.3 วิ และคืนมานา
   2) ต่อครบ 5 ท่า ปุ่มตีเรืองแสง กดตีธรรมดา = ฟันปิดคอมโบ โดนทุกตัวรอบเป้า แล้วเริ่มนับใหม่
   3) เรียงสกิลถูกสูตรของอาชีพ = ท่าคอมโบมีชื่อ อาชีพละ 3 สูตร (Lv.15 / 50 / 100) ปุ่มที่ควรกดต่อจะเรืองแสงบอก กดตามแสงได้เลย
   ไม่ทำงานในโหมดสู้กันเอง (PvP) เพราะสมดุลดวลตั้งไว้แล้ว · ไม่แจกเหรียญ ของ หรือ XP
   ฟังจาก EventBus SKILL_CAST ที่เดียว (ไม่ห่อ useSkill เพิ่ม) · ดาเมจเพิ่มผ่าน atkMul ใน 031 · ท่าปิดเรียกจาก attack ใน 031 · เทส tests/combo_chain_test.js */
try{
const COMBO205={WIN:3.4,PER:.025,MAX:8,FIN:5,KEY:'fm_combo205',n:0,end:0,last:-1,seq:[],fin:false,pow:0,powT:0,nx:-1,D:null,aid:0,seen:{},
 /* สูตร: [ลำดับสกิล, ชื่อท่า] · 1 = สกิลกด 3 จังหวะ นับเมื่อกดครบ */
 RC:{
  sword:[[[0,1],'คลื่นดาบปฐพี'],[[3,1,0],'ราชสีห์ทะยาน'],[[3,0,5],'ผ่าฟ้าสะท้านดิน']],
  mage:[[[0,1],'เพลิงสามธาตุ'],[[4,1,3],'น้ำแข็งฟ้าผ่า'],[[4,2,5],'อวสานดวงดาว']],
  archer:[[[1,0],'เหยี่ยวสยายปีก'],[[3,4,0],'ดงหนามอสรพิษ'],[[4,2,5],'พายุหมื่นศร']],
  ninja:[[[1,0],'เงาดาวกระจาย'],[[3,1,0],'ไร้เงาไร้เสียง'],[[4,3,5],'จันทร์เลือดพันร่าง']],
  sniper:[[[1,0],'นัดปิดบัญชี'],[[3,1,0],'แสงลวงมัจจุราช'],[[4,0,5],'กระสุนผ่าสวรรค์']],
  paladin:[[[0,1],'ค้อนแสงอรุณ'],[[3,0,1],'ศรัทธาไม่ถอย'],[[4,3,5],'วันพิพากษา']],
  cleric:[[[1,0],'แสงโอบอุ้ม'],[[4,1,0],'ระฆังเรียกสวรรค์'],[[2,4,5],'เทวดาโปรดโลก']],
  necro:[[[0,1],'คำสาปหลุมศพ'],[[0,3,1],'ระเบิดสุสาน'],[[2,3,5],'ราตรีมรณะ']],
  monk:[[[1,0],'มังกรพันหมัด'],[[3,1,0],'เมฆาถล่มเขา'],[[4,3,5],'อรหันต์สะเทือนฟ้า']],
  dragoon:[[[0,1],'เขี้ยวมังกร'],[[3,0,1],'ทวนไล่ดารา'],[[4,3,5],'มังกรถล่มนภา']],
  summoner:[[[0,1],'ฝูงล่าเหยื่อ'],[[0,3,1],'แตรเรียกพงไพร'],[[2,3,5],'สัตว์เทพรวมพล']],
  none:[[[0,1],'ก้าวแรกของผู้กล้า']]},
 /* แรงของสูตรตามขั้น: พลังเพิ่มชั่วคราว · ดาเมจคลื่นปิดสูตร · ลดคูลดาวน์สกิลอื่น · คืนมานา */
 TIER:[{pow:.12,hit:1.2,cd:.8,mp:.06,r:112},{pow:.2,hit:2,cd:1.2,mp:.09,r:128},{pow:.3,hit:3,cd:1.8,mp:.12,r:150}],
 off(){return typeof pvpOn8==='function'&&pvpOn8()},
 live(){return this.n>0&&performance.now()<this.end},
 dmg(){const t=performance.now();return(this.n>1&&t<this.end||t<this.powT)&&!this.off()?(t<this.end?Math.min(this.MAX,this.n)*this.PER:0)+(t<this.powT?this.pow:0):0},
 reset(){this.n=0;this.end=0;this.last=-1;this.seq.length=0;this.fin=false;this.powT=0;this.paint()},
 cut(sec,keep){for(let j=0;j<CS.cd.length;j++)if(j!==keep&&CS.cd[j]>0)CS.cd[j]=Math.max(0,CS.cd[j]-sec)},
 mana(q){P.mp=Math.min(BAL.mp,P.mp+BAL.mp*q)},
 /* เป้าใกล้สุด: จุดที่ท่าปิดและท่าสูตรลงมือ */
 target(range){let b=null,bd=range;for(const e of enemies()){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd){bd=d;b=e}}return b},
 spot(){const rng=typeof isRng==='function'&&isRng(),b=this.target(rng?340:150);if(b)return rng?[b.x,b.y]:[P.x+(b.x-P.x)*.6,P.y+(b.y-P.y)*.6];const v=DIRV[P.dir],k=rng?130:34;return[P.x+v[0]*k,P.y+v[1]*k]},
 later(ms,fn){const d0=D;setTimeout(()=>{try{if(D===d0&&!P.dead)fn()}catch(e){}},ms)},
 cast(d){if(!d||P.dead||this.off())return;const i=d.ult?9:d.i,multi=!d.ult&&!!((CSKILLS[P.cls]||[])[i]||{}).steps;
  if(this.D!==D||!this.live()){this.n=0;this.seq.length=0;this.last=-1;this.fin=false;this.D=D}
  if(i!==this.last||multi)this.n+=d.ult?2:1;this.last=i;this.end=performance.now()+this.WIN*1000;
  if(this.n>=3){this.cut(.3,i);this.mana(.03)}
  if(!d.ult&&!(multi&&CS.step!==0)){this.seq.push(i);if(this.seq.length>3)this.seq.shift();this.check()}
  if(this.n>1&&!P.dead)dmgTxt(P.x+(P.dir==='l'?-40:40),P.y-34,'ต่อท่า ×'+this.n,this.n>=this.FIN?'#ff9a3a':'#ffe28a',this.n>=this.FIN);
  try{tone(420*Math.pow(2,Math.min(this.n,8)/6),0,.12,'triangle',.05)}catch(e){}
  if(this.n>=this.FIN&&!this.fin){this.fin=true;try{sfx('gem')}catch(e){}}
  this.paint()},
 check(){const R=this.RC[P.cls];if(!R)return;let best=-1,len=0;R.forEach(([s],k)=>{const L=s.length;if(L>len&&this.seq.length>=L&&s.every((v,j)=>this.seq[this.seq.length-L+j]===v)){best=k;len=L}});if(best>=0){this.seq.length=0;this.named(best)}},
 named(k){const [s,name]=this.RC[P.cls][k],t=this.TIER[Math.min(k,2)],c=VXB.CLSC[P.cls]||VXB.CLSC.none;this.pow=t.pow;this.powT=performance.now()+1900;this.cut(t.cd,s[s.length-1]);this.mana(t.mp);
  castBanner(name,'#ffd84a',true);if(!SKSND209.play('cb',{},'base'))sfx('ult');if(window.EventBus)EventBus.emit('COMBO_NAMED',{k,name,cls:P.cls});
  VXB.add('ring',P.x,P.y,{g:1,on:P,pal:c,sx:1.3,sy:.6});
  this.later(300,()=>{const [x,y]=this.spot();VXB.add('quake',x,y,{g:1,pal:c,sx:.8+k*.2,sy:.8+k*.2});VXB.add('nova',x,y-14,{pal:c,sx:.7+k*.22,sy:.7+k*.22});if(k>1)VXB.add('pillar',x,y-60,{pal:c,sx:1.1,sy:1.1});eachIn(x,y,t.r,e=>hurtE(e,t.hit,{kb:140,stun:.5}));shake(4+k*2,.22+k*.05);feedback('heavy',x,y-14,{rgb:c})});
  const id=P.cls+k,fresh=!this.seen[id];this.seen[id]=(this.seen[id]|0)+1;this.dirty=true;if(fresh)say('⚡ เจอท่าคอมโบใหม่: '+name+' (ดูสูตรทั้งหมดได้ที่ 🌟 สกิล)')},
 /* ท่าปิด: เรียกจาก attack ใน 031 ตอนเริ่มฟันธรรมดา */
 finish(){if(!this.fin||this.off()||!this.live()){this.fin=false;return}const n=Math.min(this.MAX,this.n),c=VXB.CLSC[P.cls]||VXB.CLSC.none,m=1.3+n*.3,r=96+n*6;this.fin=false;
  this.later(210,()=>{const [x,y]=this.spot();VXB.add('slash2',x,y-14,{pal:c,sx:1.7,sy:1.5,rot:P.dir==='l'?Math.PI:0});VXB.add('nova',x,y-14,{pal:c,sx:.95,sy:.95});VXB.add('quake',x,y,{g:1,pal:c,sx:.95,sy:.95});VXB.add('star',x,y-18,{pal:c,sx:1.5,sy:1.5});eachIn(x,y,r,e=>hurtE(e,m,{kb:200,stun:.7}));shake(7,.28);feedback('heavy',x,y-14,{rgb:c});if(!SKSND209.play('cf',{x,y},'base')){sfx('slashHeavy');sfx('bossSlam')}});
  castBanner('ปิดคอมโบ ×'+this.n+'!','#ff9a3a',true);this.cut(.7);this.mana(.05);if(window.EventBus)EventBus.emit('COMBO_FINISH',{n:this.n,cls:P.cls});this.n=0;this.end=0;this.last=-1;this.paint()},
 /* สกิลที่ควรกดต่อ: กำลังต่อสูตรอยู่ = ท่าถัดไปของสูตร · ยังไม่เริ่ม = ท่าเปิดของสูตรยาวสุดที่ทุกสกิลพร้อม (soft) · -1 = ไม่มี */
 next(){this.soft=false;const R=this.RC[P.cls];if(!R)return -1;if(CS.step>0&&P.cls!=='none')return 1;const ready=(j,w)=>(CS.cd[j]||0)<=w,L0=CSKILLS[P.cls]||[];
  if(this.live()&&this.seq.length)for(const all of [1,0]){/* รอบแรกเอาสูตรที่ท่าที่เหลือพร้อมครบ ไม่มีค่อยเอาแค่ท่าถัดไปพร้อม */let best=-1,bl=0;for(const [s] of R){if(!s.every(j=>this.own(j)))continue;for(let L=Math.min(s.length-1,this.seq.length);L>0;L--)if(s.slice(0,L).every((v,j)=>this.seq[this.seq.length-L+j]===v)){if(ready(s[L],.4)&&L>=bl&&(!all||s.slice(L+1).every((j,q)=>ready(j,1.2+q*.8)))){bl=L;best=s[L]}break}}if(best>=0)return best}
  if(this.fin||!this.target(280))return -1;for(let k=R.length-1;k>=0;k--){const s=R[k][0];if(s.every((j,q)=>this.own(j)&&ready(j,q?.6+q*.8:0))&&P.mp>=s.reduce((m,j)=>m+(L0[j]?[].concat(L0[j].mp).reduce((x,y)=>x+y,0):0),0)*.8){this.soft=true;return s[0]}}return -1},
 own(i){return P.cls==='none'?true:skOwned(i)&&(i<3||bought56(i))},
 tick(dt){if(PAUSED){if(this.end)this.end+=dt*1000;if(this.powT)this.powT+=dt*1000;return}
  if(this.n>0){const now=performance.now();if(P.dead||this.D!==D||now>=this.end){this.reset();return}
   /* ตีธรรมดาระหว่างรอคูลดาวน์ช่วยเลี้ยงคอมโบไม่ให้ขาด */
   if(atkId!==this.aid){this.aid=atkId;if(this.end-now<1500&&this.target((typeof isRng==='function'&&isRng())?330:90)){this.end=now+1500;this.bar(1.5)}}}
  this.look()
  if(this.dirty&&(this.sv=(this.sv||0)+dt)>5){this.sv=0;this.dirty=false;try{localStorage.setItem(this.KEY,JSON.stringify(this.seen))}catch(e){}}},
 look(){const j=this.next(),k=j<0?-1:j+(this.soft?100:0);if(k!==this.nx){this.nx=k;this.hint()}},
 hint(){const j=this.nx<0?-1:this.nx%100,bar=P.cls==='none'?[0,1,2]:barOf();SBTN.forEach((b,s)=>{const on=j>=0&&bar[s]===j;uiCls(b,'cb205',on);uiCls(b,'cb205s',on&&this.nx>=100)})},
 bar(sec){try{if(this.an)this.an.cancel();this.an=this.eG.animate([{opacity:1},{opacity:.22}],{duration:sec*1000,fill:'forwards'})}catch(e){}},
 paint(){if(!this.el)return;const n=this.n;uiCls(this.el,'on',n>0);uiCls(this.el,'fin',this.fin);if(n>0){uiTxt(this.eN,'×'+n);this.arcs.forEach((a,j)=>uiCls(a,'l',j<n));this.bar(Math.max(.1,(this.end-performance.now())/1000))}this.look()},
 /* การ์ดในหน้าสกิล */
 card(){const R=this.RC[P.cls],L=CSKILLS[P.cls]||[];if(!R)return'';const ic=j=>{const s=L[j],u=s&&typeof skillIcon==='function'?skillIcon(s.n):null;return'<i style="display:inline-block;width:30px;height:30px;border-radius:50%;vertical-align:middle;'+(u?'background:url('+u+') center/cover':'')+'">'+(u?'':(s?s.e:''))+'</i>'};
  return'<div class="card" style="display:block;grid-column:1/-1"><b>⚡ ต่อท่าให้เป็นคอมโบ</b><small>กดสกิลต่อกันตามปุ่มที่ขอบเรืองทอง ยิ่งต่อยิ่งแรง · ครบ 5 ท่ากดตีธรรมดา = ฟันปิดคอมโบ</small><div style="display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center">'+R.map(([s,name],k)=>{const ok=s.every(j=>this.own(j)),lv=Math.max(...s.map(j=>L[j]?L[j].lv:1)),c=this.seen[P.cls+k]|0;return'<div style="display:flex;align-items:center;gap:8px;margin-top:7px;text-align:left;'+(ok?'':'opacity:.5')+'"><span style="white-space:nowrap">'+s.map(ic).join('<span style="opacity:.7;margin:0 2px">›</span>')+'</span><span><b style="color:#ffd84a">'+name+'</b><small style="display:block">'+(ok?(c?'ใช้แล้ว '+c+' ครั้ง':'ยังไม่เคยลอง'):'🔒 ครบที่ Lv.'+lv)+' · แรง +'+Math.round(this.TIER[Math.min(k,2)].pow*100)+'%</small></span></div>'}).join('')+'</div></div>'},
 init(){try{const d=JSON.parse(localStorage.getItem(this.KEY)||'null');if(d&&typeof d==='object')for(const k in d)if(d[k]>0&&d[k]<1e7)this.seen[k]=d[k]|0}catch(e){}
  const a=gid('atk');if(!a)return;const e=document.createElement('span');e.id='cb205';e.setAttribute('aria-hidden','true');const TAU=Math.PI*2,p=(q,r)=>(50+Math.cos(q)*r).toFixed(1)+' '+(50+Math.sin(q)*r).toFixed(1);let s='';for(let j=0;j<5;j++){const q0=-Math.PI/2+j*TAU/5+.12,q1=q0+TAU/5-.24;s+='<path d="M'+p(q0,46)+'A46 46 0 0 1 '+p(q1,46)+'"/>'}
  e.innerHTML='<svg viewBox="0 0 100 100"><g>'+s+'</g></svg><u></u><b></b>';a.appendChild(e);this.el=e;this.eG=e.querySelector('g');this.eN=e.querySelector('b');this.arcs=[...e.querySelectorAll('path')];
  const st=document.createElement('style');st.textContent='#cb205{position:absolute;inset:-5px;pointer-events:none;opacity:0;transition:opacity .15s;display:block}#cb205.on{opacity:1}#cb205 svg{position:absolute;inset:0;width:100%;height:100%}#cb205 path{fill:none;stroke:rgba(12,8,20,.6);stroke-width:7;stroke-linecap:round}#cb205 path.l{stroke:#ffd84a}#cb205.fin path.l{stroke:#ff8a2a}#cb205 b{position:absolute;left:-8px;top:-10px;min-width:26px;padding:1px 5px;border-radius:9px;background:#1a1226;border:1.5px solid #ffd84a;color:#ffe9a0;font:900 14px/18px system-ui,sans-serif;text-align:center;text-shadow:none}#cb205.fin b{background:#7a2206;border-color:#ffb05a;color:#fff}#cb205 u{position:absolute;inset:3px;border-radius:50%;opacity:0;background:radial-gradient(circle,rgba(255,200,90,.0) 45%,rgba(255,170,60,.95) 70%,rgba(255,120,30,0) 74%)}#cb205.fin u{animation:cb205f .42s ease-in-out infinite alternate}@keyframes cb205f{from{opacity:.25;transform:scale(.94)}to{opacity:1;transform:scale(1.08)}}#wrap #acts .sk.cb205::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:3px solid #ffe07a;box-shadow:0 0 10px 2px rgba(255,200,80,.85);pointer-events:none;z-index:6;animation:cb205n .5s ease-in-out infinite alternate}#wrap #acts .sk.cb205s::before{border-width:2px;border-color:#ffe9b0;box-shadow:none;animation-duration:1.1s}@keyframes cb205n{from{opacity:.35;transform:scale(.97)}to{opacity:1;transform:scale(1.05)}}';document.head.appendChild(st)}};
window.COMBO205=COMBO205;COMBO205.init();
EventBus.on(EV.SKILL_CAST,d=>COMBO205.cast(d),'combo205');
let lt=performance.now();setInterval(()=>{const n=performance.now(),d=Math.min(.5,(n-lt)/1000);lt=n;try{COMBO205.tick(d)}catch(e){}},100);
}catch(e){console.warn('[combo205]',e)}
