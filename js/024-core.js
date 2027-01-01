// ---- น้ำเคลื่อนไหว ----
const isW=(x,y)=>map[y]&&map[y][x]===WATER;
function water(x,y,t){const px=x*T,py=y*T,deep=[[0,1],[0,-1],[1,0],[-1,0]].every(([a,b])=>isW(x+a,y+b));
 ctx.fillStyle=deep?'#245f9f':'#3a86cc';ctx.fillRect(px,py,T,T);ctx.lineWidth=1.2;
 for(let i=0;i<3;i++){const yy=py+5+i*11;ctx.strokeStyle=`rgba(190,230,255,${.22+.12*Math.sin(t*1.5+i)})`;ctx.beginPath();
  for(let xx=0;xx<=T;xx+=4){const wx=px+xx,wy=yy+Math.sin(wx*.11+t*1.8+i*2.2+yy*.04)*2.2;xx?ctx.lineTo(wx,wy):ctx.moveTo(wx,wy)}ctx.stroke()}
 if(Math.sin(t*3+hash(x,y)*30)>.85){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(px+4+hash(y,x)*22,py+4+hash(x+1,y)*22,2,2)}
 ctx.fillStyle=`rgba(255,255,255,${.22+.14*Math.sin(t*2+x+y)})`;
 if(!isW(x,y-1))ctx.fillRect(px,py,T,3);if(!isW(x,y+1))ctx.fillRect(px,py+T-3,T,3);
 if(!isW(x-1,y))ctx.fillRect(px,py,3,T);if(!isW(x+1,y))ctx.fillRect(px+T-3,py,3,T)}
// ---- กล้อง / การแปลงภาพ / โทนสี ----
let CAMS={x:0,y:0,k:''};
const view=(cx,cy)=>{const s=Z*RES;ctx.setTransform(s,0,0,s,-cx*s,-cy*s)};
const ui=()=>ctx.setTransform(RES,0,0,RES,0,0);
function cam(mw,mh,oy){const vw=VW/Z,vh=VH/Z,tx=mw<=vw?(mw-vw)/2:Math.max(0,Math.min(mw-vw,P.x-vw/2)),ty=mh<=vh?(mh-vh)/2:Math.max(0,Math.min(mh-vh,P.y-vh*oy)),k=mw+','+mh+','+Z+','+VW+','+VH;
 if(CAMS.k!==k)CAMS={x:tx,y:ty,k};else{const a=1-Math.exp(-9*DT);CAMS.x+=(tx-CAMS.x)*a;CAMS.y+=(ty-CAMS.y)*a}
 const q=v=>Math.round(v*Z*RES)/(Z*RES);return[q(CAMS.x),q(CAMS.y)]}
const FADE={a:0,c:'#fff'};const fade=c=>{FADE.a=1;FADE.c=c};
const GRADE_C={};
function grade(t,k){if(!SET.grade)return;const cave=k==='cave',key=(cave?'c':'f')+'|'+VW+'|'+VH;
 let cv=GRADE_C[key];
 if(!cv){cv=document.createElement('canvas');const gw=Math.max(64,VW>>2),gh=Math.max(64,VH>>2);cv.width=gw;cv.height=gh;const q=cv.getContext('2d');
  const g=q.createRadialGradient(gw/2,gh/2,Math.min(gw,gh)*.28,gw/2,gh/2,Math.hypot(gw,gh)*.56);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,cave?'rgba(0,0,10,.55)':'rgba(8,16,30,.38)');
  q.fillStyle=g;q.fillRect(0,0,gw,gh);
  if(!cave){q.fillStyle='rgba(255,196,110,.05)';q.fillRect(0,0,gw,gh)}
  GRADE_C[key]=cv}
 ctx.drawImage(cv,0,0,VW,VH);
 if(!cave&&!COARSE&&typeof GQC!=='undefined'&&GQC.lvl==='ultra'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,230,160,.035)';for(let i=0;i<3;i++){const x=((i*260+t*7)%(VW+240))-120;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+44,0);ctx.lineTo(x-60,VH);ctx.lineTo(x-124,VH);ctx.fill()}ctx.restore()}}
// หญ้าโยกตามลม (ลมเป็นคลื่นพัดผ่านแมพ + ใบหญ้าหลบเมื่อตัวละครเดินผ่าน)
/* v5.111: เดิมลากเส้นหญ้าทีละใบทุกเฟรม (จอหนึ่งราว 70-100 เส้น) → กอหญ้า 8 แบบ × 12 จังหวะลม วาดเก็บไว้ครั้งเดียว ช่องหนึ่งแปะภาพครั้งเดียว · เฉพาะช่องที่ตัวละครยืนทับถึงลากเส้นสดให้หลบ */
const GRC=['#5fae3f','#7cc65a','#3f8a30','#8ed168'];let TUFTS=null,TUFTZ=0;
function grassBlade(k,bx,by,len,sw,c){k.strokeStyle=c;k.beginPath();k.moveTo(bx,by);k.quadraticCurveTo(bx+sw*.4,by-len*.6,bx+sw,by-len);k.stroke()}
function bakeTufts(){const s=Math.max(1,Math.min(2,Z*RES)),w=48,h=48,V=8,F=12,c=document.createElement('canvas');c.width=Math.ceil(w*s)*F;c.height=Math.ceil(h*s)*V;const k=c.getContext('2d'),W1=Math.ceil(w*s),H1=Math.ceil(h*s);k.lineCap='round';
 for(let v=0;v<V;v++)for(let f=0;f<F;f++){k.setTransform(s,0,0,s,f*W1+8*s,v*H1+14*s);k.lineWidth=1.4;const n=v<4?3:1,g=f/F*Math.PI*2;for(let i=0;i<n;i++){const bx=4+hash(v*7.3+i*3.1,2.7)*24,by=10+hash(v*3.9+i*2.3,6.1)*20,len=7+hash(i+v,v*5.7)*8;grassBlade(k,bx,by,len,(Math.sin(g+bx*.05)*.6+(Math.sin(g-.9)*.5+.5)*2.2)*len*.22,GRC[(i+v)&3])}}
 TUFTS={c,W1,H1,V,F,w,h};TUFTZ=Z*RES}
function tufts(x,y,t){const h=hash(x*2.3,y*1.9);if(h>.42)return;const X=x*T,Y=y*T,dx=X+16-P.x,dy=Y+16-P.y;
 if(dx*dx+dy*dy>40*40){if(!TUFTS||TUFTZ!==Z*RES)bakeTufts();const q=TUFTS,v=(h<.18?0:4)+(((x*7+y*13)%4+4)%4);let f=Math.floor(((t*1.7-x*.35-y*.18)/(Math.PI*2)%1+1)%1*q.F)%q.F;ctx.drawImage(q.c,f*q.W1,v*q.H1,q.W1,q.H1,X-8,Y-14,q.w,q.h);return}
 const n=h<.18?3:1,gust=Math.sin(x*.35+y*.18-t*1.5)*.5+.5;ctx.lineCap='round';ctx.lineWidth=1.4;
 for(let i=0;i<n;i++){const bx=X+4+hash(x+i*3.1,y*1.7)*24,by=Y+10+hash(y+i*2.3,x*.9)*20,len=7+hash(i,x*y)*8,ex=bx-P.x,ey=by-P.y,dd=Math.hypot(ex,ey),push=dd<28?(1-dd/28)*Math.sign(ex||1)*9:0;
  grassBlade(ctx,bx,by,len,(Math.sin(t*2.3+bx*.05)*.6+gust*2.2)*len*.22+push,GRC[(i+x+y)&3])}}
/* เงาพื้นวงรีนุ่ม ใช้ร่วมกันทุกอย่างที่วาดเงาทุกเฟรม */
let SHDW=null;
function shadowAt(x,y,rx,ry,a){if(!SHDW){SHDW=document.createElement('canvas');SHDW.width=96;SHDW.height=48;const k=SHDW.getContext('2d'),g=k.createRadialGradient(48,48,18,48,48,48);k.scale(1,.5);g.addColorStop(0,'rgba(12,30,18,1)');g.addColorStop(.7,'rgba(12,30,18,.92)');g.addColorStop(1,'rgba(12,30,18,0)');k.fillStyle=g;k.fillRect(0,0,96,96)}
 const o=ctx.globalAlpha;ctx.globalAlpha=o*a;ctx.drawImage(SHDW,x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=o}
window.shadowAt=shadowAt;
/* อยู่ในจอไหม (พิกัดโลก) ของที่อยู่นอกจอไม่ต้องวาด */
function inCam(x,y,w,h){const cx=CAMS.x,cy=CAMS.y;return x+w>=cx&&x<=cx+VW/Z&&y+h>=cy&&y<=cy+VH/Z}
window.inCam=inCam;
// World bounds are checked before submitting a draw. Extra space covers
// sprite overhang, effects and shadows near the edges of the screen.
function sceneView(cx,cy){
 const right=cx+VW/Z,bottom=cy+VH/Z;
 return (x,y,w,h,pad=0)=>x+w+pad>=cx&&x-pad<=right&&y+h+pad>=cy&&y-pad<=bottom;
}
/* แผ่นภาพต้นไม้ในทุ่ง: 3 แบบ × 4 ขนาด × 5 จังหวะลม (รวมเงาพื้น) ที่ความละเอียดจอจริง */
const TREESH={m:new Map(),z:0,left:0,
 draw(v,sc,sw,x,y){const s=Z*RES;if(this.z!==s){this.m.clear();this.z=s}const i=Math.max(0,Math.min(4,Math.round((sw+1)*2))),key=v+'|'+sc+'|'+i;let c=this.m.get(key);const bx=-44*sc,by=-97*sc,bw=100*sc,bh=109*sc;
  if(!c){c=document.createElement('canvas');c.width=Math.ceil(bw*s);c.height=Math.ceil(bh*s);const k=c.getContext('2d'),sv=ctx;k.imageSmoothingQuality='high';k.setTransform(s,0,0,s,-bx*s,-by*s);ctx=k;try{shadowAt(20*sc,2,34*sc,8*sc,.28)}finally{ctx=sv}k.rotate((i-2)*.006);k.drawImage(v>2?TREEKIT.get('gold'):treeSpr[v],-40*sc,-94*sc,80*sc,100*sc);this.m.set(key,c)}
  const m=ctx.getTransform();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c,Math.round(m.e+(x+bx)*s),Math.round(m.f+(y+by)*s));ctx.setTransform(m)}};
// ---- วาดฉากโลกภายนอก ----
function draw(){if(D)return drawD();
 const t=performance.now()/1000,[cx,cy]=cam(W*T,H*T,.58);view(cx,cy);
 const x0=Math.max(0,Math.floor(cx/T)),x1=Math.min(W-1,Math.floor((cx+VW/Z)/T)),y0=Math.max(0,Math.floor(cy/T)),y1=Math.min(H-1,Math.floor((cy+VH/Z)/T));
 if(window.fieldGround)fieldGround(x0,x1,y0,y1,t);
 drawGate(t);drawOres(x0,x1,y0,y1);
 const drawTree=(x,y,front)=>{const tr=treeAt[y*W+x],sc=tr.sc,v=GATHER210.rares().indexOf(tr)>=0?3/* ต้นไม้ทอง */:(x*7+y*13)%3,f=front?tr.fade:0,sh=tr.shake>0,o=ctx.globalAlpha;if(f>.02)ctx.globalAlpha=o*(1-.6*f);
  /* โดนฟันอยู่ = วาดสดให้ต้นสั่น · นอกนั้นแปะภาพที่หมุน/ย่อไว้แล้ว ตรงพิกเซลพอดี (เดิมทุกต้นหมุน+ย่อ+วาดเงาใหม่ทุกเฟรม เป็นตัวที่กินแรงสุดในทุ่ง) */
  if(sh){ctx.save();ctx.translate(x*T+16,y*T+28);shadowAt(20*sc,2,34*sc,8*sc,.28);ctx.rotate(Math.sin(tr.shake*55)*.05*(tr.shake/.35));ctx.drawImage(v>2?TREEKIT.get('gold'):treeSpr[v],-40*sc,-94*sc,80*sc,100*sc);ctx.restore()}
  else TREESH.draw(v,sc,Math.sin(t*1.25+x*.7+y*.4),x*T+16,y*T+28);ctx.globalAlpha=o};
 const pr=Math.floor(P.y/T),[tx,ty]=target();ctx.strokeStyle='#fff8';ctx.strokeRect(tx*T+1,ty*T+1,T-2,T-2);
 drawGhosts();drawDrops();const L=[];
 for(let y=y0;y<=Math.min(H-1,y1+3);y++)for(let x=Math.max(0,x0-2);x<=Math.min(W-1,x1+2);x++)if(map[y][x]===TREE&&treeAt[y*W+x])L.push([y*T+28,()=>drawTree(x,y,y>pr)]);
 const visible=sceneView(cx,cy);
 if(visible((W-7)*T,0,7*T,5*T,64))L.push([3*T+30,()=>drawCave(t)]);
 if(visible(SP.x,SP.y,0,0,180))L.push([SP.y+14,()=>drawSign(t)]);
 for(const s of slimes)if(visible(s.x,s.y-120,0,136,96))L.push([s.y,()=>drawSlime(s)]);
 L.push([P.y,()=>{ctx.globalAlpha=1;/* v5.14: เลิกกะพริบตัวตอนโดนโจมตี (เจ้าของสั่ง) — ช่วงอมตะหลังโดนยังทำงานเหมือนเดิม */hero();ctx.globalAlpha=1}]);
 L.sort((p,q)=>p[0]-q[0]);for(const o of L)o[1]();drawFalling();drawBars();
 if(dbg)for(const t2 of trees)if(t2.alive&&t2.tx>=x0-1&&t2.tx<=x1+1&&t2.ty>=y0&&t2.ty<=y1+3){ctx.strokeStyle='#ff0';ctx.strokeRect(t2.tx*T+.5,t2.ty*T+.5,T-1,T-1)}
 drawFx();
 ui();grade(t,'field');if(P.red>0){ctx.fillStyle='rgba(255,0,0,'+P.red+')';ctx.fillRect(0,0,VW,VH)}}
/* ---- v5.111 แผ่นภาพของตัวละครและของในฉาก ----
   เดิมมอน ชาวเมือง เกวียน แผงขาย ถูกลากเส้นใหม่ทุกตัวทุกเฟรม (400–800 คำสั่งต่อเฟรม)
   ตอนนี้วาดท่าลงแผ่นเล็กของแต่ละตัวราว 11 ครั้ง/วินาที แล้วแปะแผ่นนั้นทุกเฟรม ตำแหน่งยังขยับลื่นเท่าเดิม
   key เปลี่ยน (เปลี่ยนท่า หันข้าง โดนตี) = วาดใหม่ทันที · คืน false = ผู้เรียกวาดตรงแบบเดิม */
const SPR={on:true,hz:11,ren:0,fr:-1,left:2,busy:0,
 draw(o,slot,key,ox,oy,x0,y0,w,h,fn,hz){
  if(!this.on||ctx.canvas!==cv)return false;/* เฉพาะจอเกมหลัก ภาพในหน้าต่างอื่นวาดเต็มความละเอียดเหมือนเดิม */const s=Z*RES;if(!(s>0)||w*s>420||h*s>420)return false;
  const W=Math.ceil(w*s),H=Math.ceil(h*s),now=performance.now(),q='__spr'+slot;let c=o[q];
  if(!c||c.W!==W||c.H!==H||c.s!==s){const e=document.createElement('canvas');e.width=W;e.height=H;c={cv:e,k:e.getContext('2d'),W,H,s,key:null,t:0};Object.defineProperty(o,q,{value:c,writable:true,configurable:true,enumerable:false})}
  /* v5.114: แต่ละเฟรมวาดแผ่นใหม่ตามเวลาได้ไม่เกิน 2 แผ่น (เครื่องช้า 1 แผ่น) ที่เหลือรอเฟรมถัดไป คนเดินรอได้ .15 วิ คนยืนเฉยรอได้ .9 วิ คนเยอะก็ไม่หน่วงพร้อมกัน · เปลี่ยนท่าวาดทันทีเหมือนเดิม */if(this.fr!==last){this.fr=last;this.left=DT>.028?1:2}
  if(!(now<c.hold)&&(c.key!==key||now>=c.t&&(this.left>0||now>=c.t+(hz>=10?150:900)))){this.left--;const sv=ctx,k=c.k;c.key=key;c.t=now+1000/(hz||this.hz)*(.85+Math.random()*.3);this.ren++;
   k.setTransform(1,0,0,1,0,0);k.globalAlpha=1;k.globalCompositeOperation='source-over';k.clearRect(0,0,W,H);k.setTransform(s,0,0,s,-(ox+x0)*s,-(oy+y0)*s);
   ctx=k;this.busy=1;try{fn()}finally{ctx=sv;this.busy=0}}
  const m=ctx.getTransform();
  if(m.a===s&&m.d===s&&!m.b&&!m.c){ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c.cv,Math.round(m.e+(ox+x0)*s),Math.round(m.f+(oy+y0)*s));ctx.setTransform(m)}
  else ctx.drawImage(c.cv,ox+x0,oy+y0,W/s,H/s);
  return true}};
window.SPR=SPR;
/* แสงกลมนุ่ม 1 แผ่นต่อ 1 สี (เดิมสร้างไล่สีใหม่ทุกจุดทุกเฟรม) · ใช้กับโหมดผสมสีที่ผู้เรียกตั้งไว้ */
const GLOWS=new Map();
function glowSpr(rgb){let c=GLOWS.get(rgb);if(c)return c;c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');k.fillStyle=g;k.fillRect(0,0,64,64);
 if(GLOWS.size>=120)GLOWS.delete(GLOWS.keys().next().value);GLOWS.set(rgb,c);return c}
function glow(x,y,rx,ry,rgb,a){if(!(a>0))return;const o=ctx.globalAlpha;ctx.globalAlpha=o*Math.min(1,a);ctx.drawImage(glowSpr(rgb),x-rx,y-ry,rx*2,ry*2);ctx.globalAlpha=o}
window.glow=glow;
/* เศษกระเด็น (fx) ทุกฉากใช้ตัวนี้ตัวเดียว: สีดิน/ไม้/ใบ = ก้อนเศษมีเงา · สีสด = เม็ดแสง · ภาพละสี วาดครั้งเดียว */
const FXCH=new Map();
function fxChip(c){let q=FXCH.get(c);if(q)return q;let m=c[0]==='#'?[1,3,5].map(i=>parseInt(c.substr(i,2),16)):c.split(',').map(Number);if(m.length<3||m.some(v=>!(v>=0)))m=[90,170,255];
 const hi=Math.max(...m),lo=Math.min(...m),lit=hi>225,cn=document.createElement('canvas');cn.width=cn.height=32;const k=cn.getContext('2d');k.scale(2,2);
 if(lit){const g=k.createRadialGradient(8,8,0,8,8,8);g.addColorStop(0,'#fff');g.addColorStop(.28,'rgba('+m.map(v=>Math.round(v+(255-v)*.45))+',1)');g.addColorStop(.5,'rgba('+m+',.55)');g.addColorStop(1,'rgba('+m+',0)');k.fillStyle=g;k.fillRect(0,0,16,16)}
 else{k.translate(8,8);k.rotate(.5);k.fillStyle='rgba('+m.map(v=>Math.round(v*.45))+',1)';rr(k,-4.4,-3.6,8.8,7.2,2.2);k.fill();k.fillStyle='rgb('+m+')';rr(k,-3.5,-2.8,7,5.2,1.6);k.fill();k.fillStyle='rgba('+m.map(v=>Math.round(v+(255-v)*.4))+',.9)';k.fillRect(-2.6,-2.2,4,1.4)}
 q={cn,lit};if(FXCH.size>=90)FXCH.delete(FXCH.keys().next().value);FXCH.set(c,q);return q}
function drawFx(){if(!fx.length)return;const o=ctx.globalAlpha;for(const p of fx){const q=fxChip(p.c||'90,170,255'),r=q.lit?5.5*Math.min(1,.35+p.l*1.6):4.6*Math.min(1,.5+p.l*1.5);ctx.globalAlpha=o*Math.max(0,Math.min(1,p.l*3));ctx.drawImage(q.cn,p.x-r,p.y-r,r*2,r*2)}ctx.globalAlpha=o}
window.drawFx=drawFx;
/* ---- แผ่นท่ามอน ----
   มอนชนิดเดียวกัน สีเดียวกัน ท่าเดียวกัน ใช้เฟรมเดียวกันทั้งฝูง (รูปร่าง/ท่าทางอยู่ที่ 024-monster-art) ต่อชิ้นส่วนเป็นเฟรมแค่ครั้งแรกที่เจอ จากนั้นมอน 1 ตัว = แปะภาพ 1 ครั้ง
   หันซ้าย = เฟรมเดียวกันกลับด้าน · โดนตี = เฟรมเดิมทาขาว · อีลิท = มีวงทองที่เท้า · q = งานวาดชิ้นส่วนล่วงหน้า ทำทีละนิดหลังเข้าแมพ (warm/tick) */
const MOBSHEET={on:true,m:new Map(),made:0,left:0,max:96,q:[],scr:null,
 warm(Zd){this.q=[];if(!Zd||!Zd.mobs)return;const z=Z*RES,L=Zd.mobs.map(([f,nm,col])=>[{f,nm},col,z*(FAM[f].sz||1)]),B=Zd.boss;if(B&&FAM[B.f])L.push([{f:B.f,nm:B.n,boss:1},B.c,z*2.3*(FAM[B.f].sz||1)]);for(const [m,c,s] of L)this.q.push(...MONART.jobs(m,c,s))},
 tick(){this.left=4;const t=performance.now();while(this.q.length){this.q.shift()();if(performance.now()-t>3)break}},
 make(m,def,p,u,s,hurt,el){const B=MONART.SP[def.s].box,g=def.z||1,x0=Math.floor(B[0]*g*s)-1,y0=Math.floor(B[1]*g*s)-1,w=Math.ceil(B[2]*g*s)+3,h=Math.max(Math.ceil(B[3]*g*s)+3,Math.ceil(6*s)-y0);
  let S=this.scr;if(!S||S.width<w||S.height<h){S=this.scr=document.createElement('canvas');S.width=Math.max(256,w);S.height=Math.max(256,h);S.k=S.getContext('2d',{willReadFrequently:true})}
  const k=S.k;k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,S.width,S.height);k.imageSmoothingQuality='medium';k.setTransform(s/3,0,0,s/3,-x0,-y0);MONART.compose(k,def,MONART.pal(m.col),p,u,MONART.resOf(def,s));k.setTransform(1,0,0,1,0,0);
  if(hurt){k.globalCompositeOperation='source-atop';k.fillStyle='rgba(255,255,255,.62)';k.fillRect(0,0,w,h)}
  k.globalCompositeOperation='destination-over';k.setTransform(s,0,0,s,-x0,-y0);const r=(m.F&&m.F.r||12)+3;if(el){k.strokeStyle='rgba(255,206,70,.85)';k.lineWidth=1.5;k.beginPath();k.ellipse(0,1,r,4.4,0,0,7);k.stroke();k.fillStyle='rgba(255,190,40,.28)';k.fill()}k.fillStyle='rgba(0,0,0,.3)';k.beginPath();k.ellipse(0,1,r,4,0,0,7);k.fill();
  const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(S,0,0,w,h,0,0,w,h);return{c,x0,y0,w,h}},
 draw(m,t){if(!this.on||m.boss||ctx.canvas!==cv)return false;const def=MONART.defOf(m);if(!def)return false;const z=Z*RES,sc=m.sc;if(!(z>0)||z*sc>6)return false;
  const p=MONART.stOf(m),hurt=m.hurt>0,el=!!m.elite;let q=m.__sh;
  if(!q||q.p!==p||q.h!==hurt||q.z!==z||q.sc!==sc||q.col!==m.col||q.v!==this.m){const base=m.f+'|'+m.nm+(el?'*':'')+'|'+sc+'|'+z+'|'+m.col.join()+'|',key=base+p+(hurt?'h':'');let sh=this.m.get(key);
   if(!sh){if(this.m.size>=this.max)this.m.delete(this.m.keys().next().value);const L=MONART.SP[def.s].loop[p];sh={L,fr:new Array(L[1]).fill(null),n:0,base};this.m.set(key,sh)}
   q={p,h:hurt,z,sc,col:m.col,v:this.m,sh};Object.defineProperty(m,'__sh',{value:q,writable:true,configurable:true,enumerable:false})}
  const sh=q.sh,N=sh.L[1],T0=sh.L[0],i=N>1?Math.floor(((t%T0)+T0)%T0/T0*N)%N:0;let f=sh.fr[i];
  /* งบเฟรมนี้หมด: ยืมเฟรมข้างๆ หรือท่าอื่นของตัวเดียวกันไปก่อน */
  if(!f&&this.left<=0){for(let d=1;d<N&&!f;d++)f=sh.fr[(i+d)%N]||sh.fr[(i-d+N)%N];if(!f)for(const o of ['m','i','w']){const a=this.m.get(sh.base+o);if(a&&a.n){f=a.fr.find(Boolean);if(f)break}}}
  if(!f){this.left--;this.made++;sh.n++;f=sh.fr[i]=this.make(m,def,p,N>1?(i+.5)/N:.5,z*sc,hurt,el)}
  const M=ctx.getTransform(),jit=p==='w'?1+.05*Math.sin(t*40):1,fx=m.fx<0?-1:1;
  if(M.a===z&&M.d===z&&!M.b&&!M.c&&jit===1){ctx.setTransform(fx,0,0,1,Math.round(M.e+m.x*z),Math.round(M.f+m.y*z));ctx.drawImage(f.c,f.x0,f.y0);ctx.setTransform(M)}
  else{ctx.save();ctx.translate(Math.round(m.x),Math.round(m.y));ctx.scale(fx*jit/z,1/jit/z);ctx.drawImage(f.c,f.x0,f.y0);ctx.restore()}
  return true}};
window.MOBSHEET=MOBSHEET;
/* ข้อความกลางๆ ที่วาดซ้ำทุกเฟรม (ป้ายชื่อชาวเมือง ป้ายร้าน เครื่องหมายเควส) วาดครั้งเดียวเป็นภาพ · x กึ่งกลาง y เส้นฐานตัวหนังสือ เหมือน fillText */
const TXTS=new Map();
function txt111(str,x,y,font,fill,o){if(!str||/^[\s\u200b]*$/.test(str))return;o=o||{};
 /* หน้าต่างสนทนาขยายภาพ 2.7 เท่า เขียนตัวอักษรสดให้คม */
 if(!o.k&&typeof dlgK!=='undefined'&&ctx===dlgK){ctx.save();ctx.font=font;ctx.textAlign='center';if(o.sh){ctx.shadowColor=o.sh;ctx.shadowOffsetX=ctx.shadowOffsetY=2}if(o.st){ctx.lineJoin='round';ctx.lineWidth=o.lw||3;ctx.strokeStyle=o.st;ctx.strokeText(str,x,y)}ctx.fillStyle=fill;ctx.fillText(str,x,y);ctx.restore();return}
 const key=str+'|'+font+'|'+fill+'|'+(o.st||'')+(o.lw||0)+(o.sh||'')+(o.box||'');let q=TXTS.get(key);
 if(!q){const px=+(/(\d+(?:\.\d+)?)px/.exec(font)||[0,12])[1],c=document.createElement('canvas'),k=c.getContext('2d');k.font=font;const p=(o.lw||0)+3+(o.box?10:0),w=Math.ceil(k.measureText(str).width)+p*2,up=Math.ceil(px*1.35)+p,h=up+Math.ceil(px*.5)+p;c.width=w*2;c.height=h*2;k.scale(2,2);k.font=font;k.textAlign='center';
  if(o.box){const [bg,bd,bw,bh,by]=o.box;rr(k,w/2-bw/2,up+by,bw,bh,5);k.fillStyle=bg;k.fill();k.lineWidth=1.5;k.strokeStyle=bd;k.stroke()}
  if(o.sh){k.shadowColor=o.sh;k.shadowOffsetX=k.shadowOffsetY=2}if(o.st){k.lineJoin='round';k.lineWidth=o.lw||3;k.strokeStyle=o.st;k.strokeText(str,w/2,up)}k.fillStyle=fill;k.fillText(str,w/2,up);q={c,w,h,up};if(TXTS.size>=260)TXTS.delete(TXTS.keys().next().value);TXTS.set(key,q)}
 (o.k||ctx).drawImage(q.c,x-q.w/2,y-q.up,q.w,q.h)}
window.txt111=txt111;
