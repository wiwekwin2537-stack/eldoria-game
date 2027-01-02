// =====================================================================
// 024-hero-art (v5.117) — ภาพตัวละครผู้เล่น ชุดที่ใส่ และอาวุธในมือ (เจ้าของสั่ง 2027-01-01 "โมตัวละครให้ผมหน่อย มันเหมือนคนละเกมอะ")
//   ลายเส้นเดียวกับชาวเมือง (NPCART) · ชุดและอาวุธใช้แบบเดียวกับรูปในกระเป๋า (GEARICO.SET/G) ใส่เซ็ตไหนบนตัวก็เป็นเซ็ตนั้น
//   ไฟล์นี้เป็นเจ้าของ "ภาพของแต่ละชิ้นส่วน" ที่เดียว ท่าทางยังเป็นของเดิม: 018 ยืน/เดิน/พุ่ง · 031 ฟัน ยิง ร่าย · 089 สกิล · 172 สะพายหลัง
//   หน่วย: 1 = 1 จุดในแมพ เท้าอยู่ที่ by หัวถึงราว by-49 · วาดชิ้นละครั้งเก็บเป็นแผ่นเล็กแล้วแปะ ไม่ลากเส้นใหม่ทุกเฟรม
//   เพิ่มเซ็ตใหม่: เพิ่มแถวใน GEARICO.SET อย่างเดียว ตัวละครได้ชุดเองทุกมุม · เทส tests/hero_art_test.js
// =====================================================================
const HEROART=(()=>{
const {lg,rg,P:PL,S:P2,at,add,glow,sh,ln,dot}=SKICO.kit,{SET,G,CH,MT,PUMP,raw,kit:{OR,EM,PT,plate,gem,orn,emb,clip,mg}}=GEARICO,NK=NPCART.kit;
const OUT='rgba(26,14,24,.88)',PI=Math.PI,TAU=PI*2,SKIN='#f1d2b0',shc=(c,a)=>shadeC(c,a);
/* ---------- คลังแผ่นภาพ ----------
   ความละเอียดตามที่จะแปะ (จอเกม หน้าตัวละคร รูปตัวอย่าง) · ชิ้นชุดเกราะสร้างได้ไม่เกิน 2 ชิ้นต่อเฟรมในจอเกม ระหว่างรอใช้ชิ้นตัวเปล่าแทน จอไม่สะดุดตอนเปลี่ยนชุดหรือมีคนเดินเข้ามา */
const M=new Map(),MAX=520;let CX=null,ZR=-1,B=4,fr=-1,left=2,miss=0;
const live=()=>ctx.canvas===cv||SPR.busy;
function res(){const z=live()?Z*RES:0;if(ctx===CX&&z===ZR)return;CX=ctx;ZR=z;let s=z;if(!z){const m=ctx.getTransform();s=Math.hypot(m.a,m.b)}B=s<=2.4?3:s<=3.3?4:s<=5?6:s<=7?8:12}
function get(key,x,y,w,h,paint,heavy){res();const q=B+key;let s=M.get(q);if(s){s.u=last;return s}
 if(heavy&&live()){if(fr!==last){fr=last;left=2}if(left<=0){for(const b of [3,4,6,8,12]){const o=M.get(b+key);if(o){o.u=last;return o}}/* ซูมจอ: ใช้แผ่นความละเอียดเดิมไปก่อน */miss++;return null}left--}
 const c=document.createElement('canvas');c.width=Math.ceil(w*B);c.height=Math.ceil(h*B);const k=c.getContext('2d'),sv=ctx;k.setTransform(B,0,0,B,-x*B,-y*B);k.lineJoin=k.lineCap='round';ctx=k;try{paint(k)}finally{ctx=sv}
 if(M.size>=MAX){for(const [i,v] of M)if(last-v.u>8000)M.delete(i);if(M.size>=MAX)M.delete(M.keys().next().value)}
 M.set(q,s={c,x,y,w:c.width/B,h:c.height/B,u:last});return s}
/* v5.123 หันไปทิศใหม่ครั้งแรกต้องไม่เห็นตัวเปล่าแวบหนึ่ง: เฟรมที่ว่าง ทำชิ้นส่วนของทิศที่ยังไม่ได้หันไว้ก่อน (ยืนและก้าวขา) · เริ่มใหม่เมื่อเปลี่ยนชุด คอสตูม หรือความละเอียด */
const WM={k:'',d:[],x:null};
function warm(){const A=P.armor,L=P.look8||0,k=[A.helm,A.chest,A.pants,A.arm,A.neck,FASH.body,L.g,L.hair,B].join();if(k!==WM.k){WM.k=k;WM.d=['r','u','d']}
 if(!WM.d.length||P.dead||fr===last&&left<2)return;if(!WM.x){const c=document.createElement('canvas');c.width=c.height=2;WM.x=c.getContext('2d')}
 const sv={dir:P.dir,mv:P.mv,t:P.t,at:P.at,dash:P.dash,draw:P.draw,tip:P.tip},c=ctx,n=RFX.length,lb=window.__lbav65,b=SPR.busy;miss=0;
 try{ctx=WM.x;SPR.busy=1;window.__lbav65=1;Object.assign(P,{dir:WM.d[0],mv:true,t:.7,at:-1,dash:0,draw:false});HERO_PIPE.body()}catch(e){miss=0}finally{ctx=c;SPR.busy=b;window.__lbav65=lb;Object.assign(P,sv);RFX.length=Math.min(RFX.length,n)}
 if(!miss)WM.d.shift()}
const put=(s,x,y,f)=>{if(f<0){ctx.save();ctx.translate(x,y);ctx.scale(-1,1);ctx.drawImage(s.c,s.x,s.y,s.w,s.h);ctx.restore()}else ctx.drawImage(s.c,x+s.x,y+s.y,s.w,s.h)};
/* ---------- เครื่องมือวาด ---------- */
/* ผ้า หนัง ผิว: ขอบเข้มแบบชาวเมือง แสงบนซ้าย เงาล่างขวา */
const cl=(k,d,c,b,o={})=>{const p=typeof d==='string'?P2(d):d;if(!o.n){k.strokeStyle=o.o||OUT;k.lineWidth=o.w||1.7;k.stroke(p)}k.fillStyle=c;k.fill(p);if(o.f)return;k.save();k.clip(p);const g=k.createLinearGradient(b[0],b[1],b[2],b[3]);g.addColorStop(0,'rgba(255,255,255,.3)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(12,4,26,.34)');k.fillStyle=g;k.fillRect(b[0]-6,b[1]-6,b[2]-b[0]+12,b[3]-b[1]+12);k.restore()};
const box=(x,y,w,h,r=.7)=>'M'+(x+r)+' '+y+'L'+(x+w-r)+' '+y+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r)+'L'+(x+w)+' '+(y+h-r)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+'L'+(x+r)+' '+(y+h)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r)+'L'+x+' '+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Z';
const bx=(k,c,x,y,w,h,r)=>cl(k,box(x,y,w,h,r),c,[x,y,x+w,y+h]);
const fl=(k,c,x,y,w,h)=>{k.fillStyle=c;k.fillRect(x,y,w,h)};
/* พื้นที่วาดแบบไอคอน 128: จุด (64,Y) ของไอคอน มาอยู่ที่ (ox,oy) ของตัวละคร */
const ic=(k,ox,oy,Y,sx,sy,f)=>{k.save();k.translate(ox,oy);k.scale(sx,sy===undefined?sx:sy);k.translate(-64,-Y);raw(()=>f(k));k.restore()};
const far=(k,x,y,w,h)=>{k.save();k.globalCompositeOperation='source-atop';k.fillStyle='rgba(10,4,26,.36)';k.fillRect(x,y,w,h);k.restore()};
const S=t=>SET[t]||SET[0];
/* ---------- ลำตัว ---------- */
const scarf=top=>/^#(7a2a2a|c0507a|a82a1a|c83a0a|a81a1a|c83a2a)$/i.test(top)?'#f0d8a0':'#b8322e';
function bodyBare(k,v,top,col,pt,plain){const s=v==='s',b=v==='b',x=s?-4.8:-8,w=s?9.6:16,sk=top===SKIN,hc=shc(top,-14);
 if(pt<0)cl(k,s?'M-4.8 -14L4.8 -14L5.6 -9.4L-5.6 -9.4Z':'M-8 -14L8 -14L8.8 -9.4L-8.8 -9.4Z',sk?shc(top,-30):hc,[x,-14,x+w,-9]);
 bx(k,top,x,-28,w,15.4);
 if(!sk&&!plain){if(!b){if(s){fl(k,col,2.6,-28,1.5,13)}else{k.strokeStyle=col;k.lineWidth=1.9;k.lineCap='butt';k.beginPath();k.moveTo(-4.4,-28);k.lineTo(.6,-21.6);k.moveTo(4.6,-28);k.lineTo(-4.6,-15);k.stroke();k.fillStyle=SKIN;k.beginPath();k.moveTo(-3.2,-28);k.lineTo(3.2,-28);k.lineTo(.3,-23.6);k.closePath();k.fill();k.lineCap='round'}}else fl(k,'rgba(0,0,0,.2)',-.4,-26,.8,11)}
 if(pt>=0){const q=S(pt);cl(k,box(x-.3,-15.8,w+.6,3.2),q.c[0],[x,-16,x+w,-12],{o:q.o});fl(k,q.t[1],x,-13.5,w,.7);if(!b){const c=s?2.6:0;cl(k,box(c-2,-16.4,4,4.2),q.t[1],[c-2,-16,c+2,-12],{o:q.o,w:1.2});k.fillStyle=q.e[1];k.beginPath();k.arc(c,-14.3,1,0,TAU);k.fill()}}
 else if(!plain){cl(k,box(x-.2,-15.6,w+.4,2.6,.4),'#5a3a24',[x,-16,x+w,-13]);if(!b){const c=s?2.8:0;cl(k,box(c-1.7,-16,3.4,3.4,.4),'#e8b83a',[c-2,-16,c+2,-12],{w:1.2});fl(k,'#7a4a10',c-.7,-15,1.4,1.4)}}
 if(!sk&&!plain){const c=scarf(top);if(b){cl(k,'M1 -27L4.4 -27L7 -18.6L4.2 -17.4L3.4 -19Z',shc(c,-14),[1,-27,7,-17]);cl(k,'M-.6 -27L2.4 -27L2.2 -16.4L.4 -18L-1.2 -16.8Z',c,[-1,-27,3,-16])}
  cl(k,box(s?-4.9:-6.6,-29.8,s?9.8:13.2,3.5,1.1),c,[-6,-30,6,-26]);if(!b)fl(k,shc(c,-26),s?-3:-4.4,-28,s?6:7,.7);if(s)cl(k,'M-4.4 -28.4L-5 -26L-11.4 -21.4L-9.8 -25L-12 -26.6Z',c,[-12,-28,-4,-22])}}
function pendant(k,v,t){const s=S(t);if(v==='b'){ln(k,'M-4.6 -28.6L4.6 -28.6',s.o,1.9);ln(k,'M-4.6 -28.6L4.6 -28.6',s.t[1],1);return}const q=v==='s'?'M-3 -28.8Q2 -27 4.2 -24.6':'M-5.2 -28.8Q-3.8 -24.8 0 -24.2Q3.8 -24.8 5.2 -28.8',x=v==='s'?3.8:0;ln(k,q,s.o,1.9);ln(k,q,s.t[0],1);at(k,x,-23.9,0,.1,()=>{sh(k,'M0 -18L14 -6L10 12L0 20L-10 12L-14 -6Z',mg(k,-12,-16,12,18,s.t),{w:5,o:s.o,g:'rgba('+s.g+',.9)',gb:10});sh(k,'M0 -9L7 -2L0 11L-7 -2Z',mg(k,-6,-8,6,10,s.e),{w:1.6,o:s.o})})}
function bodyGear(k,v,t){const s=S(t),sy=.204;
 cl(k,v==='s'?'M-4.6 -13L4.6 -13L5.6 -9.2L-5.6 -9.2Z':'M-7.4 -13L7.4 -13L8.6 -9.2L-8.6 -9.2Z',s.c[0],[-8,-14,8,-9],{o:s.o});fl(k,s.t[1],v==='s'?-5.2:-8.2,-10.3,v==='s'?10.4:16.4,.7);
 ic(k,0,-28.7,28,.232,sy,k=>{
  if(v==='f'){CH.body(k,s);CH.belt(k,s);CH.mark(k,s);return}
  if(v==='b'){CH.body(k,{...s,t:s.m});sh(k,'M60 42L68 42L70 92L58 92Z',mg(k,57,0,71,0,[s.t[2],s.t[0],s.t[2]]),{w:2.4,o:s.o});ln(k,'M36 54Q50 62 58 60M92 54Q78 62 70 60','rgba(0,0,0,.4)',3);emb(k,s,64,62,.66);sh(k,'M36 86Q64 100 92 86L91 98Q64 112 37 98Z',mg(k,36,0,92,0,[s.t[2],s.t[0],s.t[1],s.t[2]]),{w:2.6,o:s.o});return}
  const p='M46 30Q64 38 80 30L87 46L86 70L82 101Q64 113 47 101L43 68L41 44Z';plate(k,p,s,[44,28,86,110]);ln(k,'M44 66Q66 76 86 64','rgba(0,0,0,.35)',3);
  sh(k,'M46 29Q64 38 80 29L85 36Q66 50 42 38Z',mg(k,42,28,86,48,s.t),{w:2.4,o:s.o,r:'rgba(255,255,255,.8)',rw:2});clip(k,p,()=>at(k,83,62,0,[.55,1],()=>EM[s.em](k,s)));
  sh(k,'M43 86Q66 98 85 85L83 97Q66 109 45 98Z',mg(k,43,0,85,0,[s.t[2],s.t[0],s.t[1],s.t[2]]),{w:2.6,o:s.o});gem(k,79,95,5,s)})}
/* x,by = จุดกลางเท้า · d ทิศ · top/col สีเสื้อ */
function torso(x,by,d,top,col){const f=d==='l'?-1:1,v=d==='u'?'b':d==='d'?'f':'s',c=lv('chest'),n=lv('neck'),pt=c<0?lv('pants'):-1,plain=window._fashOn?1:0;
 let s=c>=0?get('T'+v+c,-10,-31.5,20,23.5,k=>bodyGear(k,v,c),1):null;if(!s)s=get('t'+v+top+col+pt+plain,-12.6,-31,25.2,23,k=>bodyBare(k,v,top,col,pt,plain));put(s,x,by,f);
 if(n>=0){s=get('N'+v+n,-7,-31,14,12,k=>pendant(k,v,n),1);if(s)put(s,x,by,f)}}
/* ---------- ขา ---------- */
/* ขาหน้าตรงทั้งท่อน: เข่า หน้าแข้ง รองเท้า · กลางขา x=0 พื้น y=0 · ด้านนอกอยู่ +x */
function legBare(k,c,bt){bx(k,c,-3,-12.8,6,9.6,.4);fl(k,'rgba(255,255,255,.14)',-2.2,-12,1.1,8);fl(k,'rgba(0,0,0,.22)',-2.6,-7.3,5.2,.7);cl(k,'M-3.2 -4L3.2 -4L3.7 -1.2Q3.7 0 2.6 0L-2.8 0Q-3.6 0 -3.5 -1.2Z',bt,[-3,-4,4,0]);cl(k,box(-3.5,-5.2,7,1.8,.5),shc(bt,26),[-3,-5,3,-3],{w:1.3})}
const LG=.163;
function legGear(k,t){const s=S(t);ic(k,0,0,111,LG,LG,k=>{plate(k,'M44 30L84 30L82 62L46 62Z',s,[44,28,84,64]);plate(k,'M47 62L81 62L79 98L49 98Z',s,[46,62,82,100]);
  sh(k,'M43 92L85 92L88 104Q88 111 80 111L48 111Q40 111 40 104Z',mg(k,42,92,86,112,[s.m[1],s.m[2],s.m[3]]),{w:3.2,o:s.o,r:'rgba(255,255,255,.5)',rw:3});sh(k,'M42 88L86 88L86 97L42 97Z',mg(k,42,0,86,0,[s.t[2],s.t[0],s.t[2]]),{w:2.6,o:s.o});
  sh(k,'M42 58Q64 46 86 58L84 76Q64 87 44 76Z',mg(k,43,50,85,82,s.t),{w:3,o:s.o,r:'rgba(255,255,255,.85)',rw:2.6});emb(k,s,64,66,.7);
  at(k,80,40,-.14,1,()=>{const p='M-15 -12L11 -12L9 20Q0 27 -11 20Z';plate(k,p,s,[-12,-10,12,24],{w:3});ln(k,'M-9 15Q0 21 8 15',s.t[0],3)})})}
function legF(x,by,c,out,fr){const t=lv('pants'),q=fr?'~':'';let s=t>=0?get('L'+t+q,-5.6,-14.4,11.8,15.4,k=>{legGear(k,t);if(fr)far(k,-7,-16,15,18)},1):null;if(!s)s=get('l'+c+q,-5,-14,10,15,k=>{legBare(k,c,boot(c));if(fr)far(k,-6,-15,12,17)});put(s,x,by,out)}
const boot=c=>/^#(3a2a1a|4a3c30)$/i.test(c)?'#6a4a30':'#4a3222';
/* ขาด้านข้างแยกต้นขา/หน้าแข้ง: วาดที่จุดหมุนปัจจุบัน (สะโพก / เข่า) ปลายเท้าไปทาง +x */
function thigh(c,fr){const t=lv('pants');let s=t>=0?get('H'+t+fr,-5,-3,10,12,k=>{const q=S(t);ic(k,0,0,30,LG,LG,k=>{plate(k,'M44 24Q64 16 84 24L81 72Q64 80 47 72Z',q,[44,20,84,76]);at(k,62,34,0,1,()=>{const p='M-15 -12L15 -12L12 18Q0 26 -12 18Z';plate(k,p,q,[-12,-10,12,24],{w:3});ln(k,'M-10 13Q0 20 10 13',q.t[0],3)})});if(fr)far(k,-6,-4,12,14)},1):null;
 if(!s)s=get('h'+c+fr,-5,-3,10,12,k=>{cl(k,'M-3 -1Q0 -2 3 -1L2.9 7Q0 8.2 -2.9 7Z',c,[-3,-1,3,8]);if(fr)far(k,-6,-4,12,14)});ctx.drawImage(s.c,s.x,s.y,s.w,s.h)}
function shin(c,fr,f){const t=lv('pants');let s=t>=0?get('K'+t+fr,-6,-4,14.4,13,k=>{const q=S(t);ic(k,0,0,30,LG,LG,k=>{plate(k,'M46 28L82 28L79 58L49 58Z',q,[46,28,82,60]);
   sh(k,'M44 50L84 50L85 58Q103 60 104 68Q104 73 98 73L48 73Q42 73 42 67Z',mg(k,44,50,100,74,[q.m[1],q.m[2],q.m[3]]),{w:3.2,o:q.o,r:'rgba(255,255,255,.5)',rw:3});sh(k,'M43 46L85 46L85 54L43 54Z',mg(k,43,0,85,0,[q.t[2],q.t[0],q.t[2]]),{w:2.6,o:q.o});
   sh(k,'M46 18Q66 8 88 20L86 36Q66 46 48 36Z',mg(k,46,12,88,42,q.t),{w:3,o:q.o,r:'rgba(255,255,255,.85)',rw:2.6});emb(k,q,68,26,.58)});if(fr)far(k,-7,-5,17,16)},1):null;
 if(!s)s=get('k'+c+fr,-6,-4,14.4,13,k=>{const b=boot(c);cl(k,'M-2.9 -.6Q0 -2.4 2.9 -.6L2.7 4.4L-2.7 4.4Z',c,[-3,-1,3,5]);cl(k,'M-3.1 2.8L3 2.8L3.2 4.1Q6 4.3 6.1 6.1Q6.1 7 5.3 7L-2.5 7Q-3.4 7 -3.4 6.2Z',b,[-3,3,6,7]);cl(k,box(-3.4,1.7,6.8,1.8,.5),shc(b,26),[-3,2,3,3],{w:1.3});if(fr)far(k,-7,-5,17,16)});put(s,0,0,f)}
/* ---------- แขน ---------- */
const AL=8;
function upArm(k,c,t){const q=t>=0?S(t):null;k.save();k.beginPath();k.rect(-6,-4,12,AL+3.4);k.clip();cl(k,'M-3 -.6Q0 -3.4 3 -.6L2.9 '+(AL+1)+'L-2.9 '+(AL+1)+'Z',q?lg(k,-3,0,3,AL,q.c[0],q.c[1]):c,[-3,-2,3,AL],q?{o:q.o}:{});k.restore()}
function foreArm(k,c,cf,t,a){/* a = ระดับเกราะแขน */const q=t>=0?S(t):null,z=AL;
 if(a>=0){const s=S(a);ic(k,0,0,30,LG,LG,k=>{plate(k,'M41 32Q64 22 87 32L84 58L79 82L49 82L44 58Z',s,[42,26,86,82]);sh(k,'M40 29Q64 18 88 29L87 42Q64 33 41 42Z',mg(k,40,0,88,0,[s.t[2],s.t[0],s.t[1],s.t[2]]),{w:2.8,o:s.o});sh(k,'M47 73L81 73L80 84L48 84Z',mg(k,47,0,81,0,[s.t[2],s.t[0],s.t[2]]),{w:2.6,o:s.o});emb(k,s,64,57,.74)});return}
 k.save();k.beginPath();k.rect(-6,.9,12,z+4);k.clip();cl(k,'M-2.9 -1Q0 -3 2.9 -1L2.7 '+z+'L-2.7 '+z+'Z',q?lg(k,-3,0,3,z,q.c[0],q.c[1]):c,[-3,-1,3,z],q?{o:q.o}:{});k.restore();k.fillStyle=q?q.c[0]:c;k.beginPath();k.ellipse(0,.9,2.8,1.5,0,0,TAU);k.fill();
 if(cf)cl(k,box(-3.2,z-2.7,6.4,2.2,.5),q?q.t[1]:cf,[-3,z-3,3,z],{w:1.3,o:q?q.o:OUT})}
function handP(k,a){if(a>=0){const s=S(a);cl(k,box(-2.9,-2.6,5.8,5.3,1.5),s.c[0],[-3,-3,3,3],{o:s.o});for(const x of [-1.7,0,1.7]){dot(k,x,-.9,.95,s.o);dot(k,x,-.9,.6,s.t[0])}return}cl(k,box(-2.6,-2.4,5.2,4.8,1.3),SKIN,[-3,-3,3,3],{w:1.5});k.fillStyle='rgba(120,60,40,.35)';for(const x of [-.9,.7])k.fillRect(x,.1,.5,1.8)}
/* แผ่นบ่า: front = มองหน้า/หลัง (ด้านนอก +x) · side = มองข้าง */
function pauldP(k,t,v){const s=S(t);k.save();k.scale(.25,.25);if(v==='s'){raw(()=>{orn(k,s,-2,-15,s.or==='wing'?-.7:s.or==='bull'?-.2:-.34,s.or==='bull'?.74:.92,s.or==='bull'||s.or==='horn'?-1:1);const p='M-17 15C-20 -8 -12 -19 0 -19C12 -19 20 -8 17 15Q0 25 -17 15Z';k.translate(-64,-64);const q=P2('M47 79C44 56 52 45 64 45C76 45 84 56 81 79Q64 89 47 79Z');plate(k,q,s,[46,44,82,86]);ln(k,'M50 72Q64 81 78 72',s.t[0],3.4);emb(k,s,64,60,.62)})}
 else{k.translate(-105,-47);raw(()=>{CH.orn(k,s,1);CH.pauld(k,s,1)})}k.restore()}
function pauld(x,y,a,d,sg){const t=lv('chest');if(t<0)return;const v=d==='l'||d==='r'?'s':'f',s=get('S'+v+t,-13,-15,26,22,k=>pauldP(k,t,v),1);if(!s)return;const q=Math.max(-.7,Math.min(.7,a*.36));ctx.save();ctx.translate(x,y);ctx.rotate(q);if(sg<0)ctx.scale(-1,1);ctx.drawImage(s.c,s.x,s.y,s.w,s.h);ctx.restore()}
const seg=(s,x,y,a,L)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1,L/AL);ctx.drawImage(s.c,s.x,s.y,s.w,s.h);ctx.restore()};
/* ไหล่ (sx,sy) → ศอก → มือ · dir ทิศที่ตัวละครหัน · สีแขนเสื้อ col */
function arm(sx,sy,ex,ey,hx,hy,col,dir,o){const t=lv('chest'),a=lv('arm'),d=dir||P.dir,a1=Math.atan2(ey-sy,ex-sx)-PI/2,a2=Math.atan2(hy-ey,hx-ex)-PI/2,L1=Math.hypot(ex-sx,ey-sy),L2=Math.hypot(hx-ex,hy-ey),fr=o&&o.far?1:0,cf=window._fashOn?'':shc(col,-26);
 const u=get('U'+(t>=0?t:col)+fr,-5,-5,10,15,k=>{upArm(k,col,t);if(fr)far(k,-6,-6,12,18)}),w=(a>=0?get('G'+a+fr,-6,-4,12,15,k=>{foreArm(k,col,cf,t,a);if(fr)far(k,-7,-5,14,18)},1):null)||get('F'+(t>=0?t:col+cf)+fr,-5,-4,10,15,k=>{foreArm(k,col,cf,t,-1);if(fr)far(k,-6,-5,12,18)});
 seg(u,sx,sy,a1,L1);if(!fr)pauld(sx,sy,Math.abs(a1)>PI?a1-Math.sign(a1)*TAU:a1,d,d==='l'||d==='r'?(d==='l'?-1:1):sx<P.x?-1:1);seg(w,ex,ey,a2,L2)}
function hand(x,y){const a=lv('arm'),s=get('A'+a,-4.4,-4.4,8.8,8.8,k=>handP(k,a));ctx.drawImage(s.c,x+s.x,y+s.y,s.w,s.h)}
function ring(x,y){const t=lv('ring');if(t<0)return;const s=get('R'+t,-2.4,-2.4,4.8,4.8,k=>{const q=S(t);dot(k,0,0,1.9,q.o);dot(k,0,0,1.35,q.t[0]);dot(k,0,0,.9,q.e[1]);dot(k,-.3,-.3,.35,'#fff')});ctx.drawImage(s.c,x+s.x,y+s.y,s.w,s.h)}
/* ---------- หัว ---------- */
/* ผมทรงของเรา (กรอบหัว x -6..6, y -12..0) */
const HAIR={m:{f:'M-7.5 -6.6L-7.8 -13L-9.6 -16.4L-6 -16.5L-5.6 -20.6L-2 -17.7L1.2 -21.8L3.4 -17.6L7.9 -19.4L7.2 -15.5L9.4 -12.6L7.6 -11.4L7.5 -6.6L5.7 -9.6L5 -11.4L2.9 -8.7L1.6 -11.5L-1.5 -8.3L-2.9 -11.5L-5 -8.7L-5.8 -10.4Z',s:'M-7.7 -1.4L-7.9 -12L-10.8 -14.4L-7.2 -15.5L-7.9 -19.6L-3.4 -17.5L-1.5 -21.8L1.5 -17.8L5.6 -19.8L5.8 -15.9L8.4 -13.3L7 -9L5 -11.3L3.2 -8.6L1.5 -11.2L-.4 -7.4L-2 -8.6L-2.6 -3.4L-5 -.8Z',b:'M-7.5 -1.4L-7.8 -13L-9.6 -16.4L-6 -16.5L-5.6 -20.6L-2 -17.7L1.2 -21.8L3.4 -17.6L7.9 -19.4L7.2 -15.5L9.4 -12.6L7.7 -11L7.5 -1.4L4.8 .2L2.4 -1.6L0 .9L-2.4 -1.6L-4.8 .2Z'},
 f:{f:'M-7.7 -2.6L-8 -12.6Q-7.4 -17.8 0 -18Q7.4 -17.8 8 -12.6L7.7 -2.6L5.8 -4.6L5.4 -10.2L3 -8.3L.8 -11.7L-2.4 -8L-4.4 -10.8L-5.8 -4.6Z',s:'M-8 2L-8.2 -12Q-7.4 -17.8 .4 -18Q7 -17.4 7.4 -12L6.6 -8.2L4.8 -10.8L2.8 -7.8L.8 -10.6L-.8 -6L-2.2 4Z',b:'M-7.7 -2L-8 -12.6Q-7.4 -17.8 0 -18Q7.4 -17.8 8 -12.6L7.7 -2Z'}};
const LONG={f:'M-8.4 -10L8.4 -10L9.2 9L6 10.6L-6 10.6L-9.2 9Z',s:'M-8.2 -10L-1.6 -10L-2 8.6L-5.4 11L-9.4 8.4Z',b:'M-8 -10L8 -10L9 8L5.6 11L2.6 8.6L0 11.4L-2.6 8.6L-5.6 11L-9 8Z'};
const hairG=(k,c,y0,y1)=>lg(k,-7,y0,7,y1,shc(c,52),shc(c,16),c,shc(c,-8));
function locks(k,v,c){k.save();k.strokeStyle=shc(c,70);k.globalAlpha=.75;k.lineWidth=.9;k.lineCap='round';k.beginPath();if(v==='s'){k.moveTo(-4.6,-15.6);k.quadraticCurveTo(-1,-17.4,2.6,-15.4);k.moveTo(-5.6,-12.4);k.lineTo(-5.8,-7)}else{k.moveTo(-5,-15.2);k.quadraticCurveTo(-1.6,-17,2,-15.6);k.moveTo(-5.9,-12.6);k.lineTo(-6.1,v==='b'?-5:-9)}k.stroke();k.globalAlpha=.5;k.strokeStyle='rgba(0,0,0,.6)';k.beginPath();if(v==='b'){k.moveTo(-2.4,-13);k.lineTo(-2.6,-3);k.moveTo(2.6,-13);k.lineTo(2.6,-3)}else if(v==='s'){k.moveTo(-3.2,-12);k.lineTo(-4.4,-3)}k.stroke();k.restore()}
function headBare(k,v,fem,hc,bl,hat){k.save();k.translate(v==='s'?.6:0,-28);NK.g(()=>NK.r(SKIN,-2.2,-1,4.4,3));
 if(fem&&v!=='f'&&!hat)cl(k,LONG[v],hairG(k,shc(hc,-12),-10,10),[-8,-10,8,10]);
 NK.g(()=>{NK.r(SKIN,-6,-12,12,12);if(v==='f'){NK.r(SKIN,-7.2,-7,1.6,2.8);NK.r(SKIN,5.6,-7,1.6,2.8)}else if(v==='s')NK.d(shc(SKIN,-24),-3.4,-6.6,2,2.6)});
 if(v!=='b'){k.save();k.globalAlpha=.16;k.fillStyle='#7a2a10';k.fillRect(-6,-1.6,12,1.6);k.restore();NK.g(()=>NK.face({talk:0,x:0,eye:fem?'#4a6ac0':'#2f5f8a'},{},v,bl?0:1,SKIN,fem,false,false,hc))}
 if(hat){NK.g(()=>{if(v==='b')NK.r(hc,-7,-12,14,11);else if(v==='s')NK.r(hc,-7,-12,5.6,10);else{NK.r(hc,-7,-11,2.2,6);NK.r(hc,4.8,-11,2.2,6)}})}
 else{const H=HAIR[fem?'f':'m'][v];cl(k,H,hairG(k,hc,-20,-4),[-8,-20,8,-2]);locks(k,v,hc);if(fem){const x=v==='s'?-5.4:5.6;cl(k,'M'+x+' -15.4L'+(x-5)+' -18.8L'+(x-4.4)+' -12.4ZM'+x+' -15.4L'+(x+4.6)+' -18.8L'+(x+4.6)+' -12.4Z','#ff7ab0',[x-5,-19,x+5,-12],{w:1.4});dot(k,x,-15.5,1.3,'#d8407e')}}
 k.restore()}
/* หมวก 3 มุม: หน้า = รูปในช่องเลย · ข้าง/หลัง วาดจากสี ลาย เครื่องประดับ ตราของเซ็ตเดียวกัน */
const HS=.213;
function eyeS(k,s,x,y){glow(k,x,y,13,s.g,1);k.fillStyle='#fff';k.fill(PL([x-7,y-1],[x+8,y-4],[x+7,y+4],[x-3,y+4]))}
function sideOrn(k,s,x,y,back){const o=s.or,top=o==='ice'||o==='crown';if(top){for(const [u,v,a,q] of [[36,40,-.9,.9],[48,28,-.5,1.05],[62,21,-.06,1.2],[76,24,.32,1],[88,33,.62,.8]])orn(k,s,u,v,a,q);return}if(['horn','antler','wing','bull','rock','fang','bone','shell','leaf','thorn','mush','moon','ear'].includes(o)){const a={wing:-.95,bull:-.1,horn:-.62,antler:-.3,ear:-.24}[o],w={wing:1.3,antler:1.2,horn:1.2,bull:1.1,ear:1.35}[o]||1.12;if(back)orn(k,s,x+12,y-4,(a===undefined?-.56:a)+.3,w*.86);else orn(k,s,x,y,a===undefined?-.56:a,w)}}
function helmSide(k,s){
 if(s.hb==='hood'){const p='M60 10C88 12 104 36 102 62L98 74L84 66L80 98L70 110Q44 116 18 108L24 70C22 40 34 14 60 10Z';sh(k,'M66 36L98 50L96 82L82 104L66 100Z','#0a0714',{w:3,o:s.o});eyeS(k,s,86,66);sh(k,'M64 78L96 78L90 98L68 106Z',mg(k,64,78,96,104,s.c),{w:2.4,o:s.o});sh(k,p,mg(k,24,14,98,112,s.m),{w:3.6,o:s.o,r:'rgba(255,255,255,.6)',rw:3.4});clip(k,p,()=>{for(const d of ['M62 12Q34 44 30 112','M70 14Q56 50 54 112','M80 18Q74 50 76 100'])ln(k,d,'rgba(0,0,0,.28)',4)});orn(k,s,40,30,-.7,1);emb(k,s,58,46,.62);return}
 if(s.hb==='nemes'){sh(k,'M60 40L96 44L98 70Q94 92 78 102L58 92Z',lg(k,60,40,98,100,'#ffe0a8','#e0a050','#8a5420'),{w:3,o:s.o});sh(k,'M80 62Q88 55 97 61Q88 68 80 62Z','#fff',{w:2.2,o:'#14204a'});dot(k,90,61.4,3.2,'#14204a');ln(k,'M86 84Q92 86 95 83','#5a2404',2.6);const p='M60 10C88 10 100 30 100 46L74 50L66 74L62 112L24 112L20 64C22 30 36 10 60 10Z';plate(k,p,s,[24,10,98,112]);sh(k,'M24 46Q62 22 101 42L99 51Q62 34 26 56Z',mg(k,26,0,102,0,[s.m[2],s.m[0],s.m[2]]),{w:2.6,o:s.o});emb(k,s,92,30,.8);return}
 if(s.hb==='cap'){sh(k,'M42 58L92 58L92 96Q74 112 46 100Z',mg(k,42,58,92,108,s.t),{w:3.2,o:s.o,r:'#fff',rw:3});sh(k,PL([68,70],[95,70],[94,82],[70,82]),'#140a1c',{w:1.6,o:s.o});eyeS(k,s,84,76);const p='M8 62C6 26 36 8 64 8C92 8 122 26 120 62Q92 74 64 72Q36 74 8 62Z';plate(k,p,s,[14,10,114,70]);at(k,34,106,0,.62,()=>OR.mush(k,s));return}
 sideOrn(k,s,50,44,1);sh(k,PL([66,56],[97,56],[96,92],[68,92]),'#0a0812',{w:2,o:s.o});eyeS(k,s,86,70);
 const p='M62 20C86 20 100 38 100 58L99 64L79 67L77 79L95 82L93 100L82 113L64 111L57 99L40 105L28 95L26 60C26 38 40 20 62 20Z';plate(k,p,s,[30,20,98,112]);ln(k,'M57 99L60 80L77 79','rgba(0,0,0,.4)',3);
 sh(k,'M26 54Q62 40 100 54L99 62Q62 49 26 63Z',mg(k,26,0,100,0,[s.t[2],s.t[1],s.t[0],s.t[1]]),{w:2.4,o:s.o});const c='M99 50C94 28 80 17 62 17C46 17 34 26 29 44';ln(k,c,s.o,12);ln(k,c,mg(k,30,0,99,0,[s.t[2],s.t[1],s.t[0]]),7);
 sh(k,'M28 86L50 90L44 104L28 95Z',mg(k,28,0,50,0,[s.t[2],s.t[0]]),{w:2.2,o:s.o});sideOrn(k,s,46,46,0);emb(k,s,58,76,.66)}
function helmBack(k,s){
 if(s.hb==='hood'){const p='M64 10C92 14 108 40 108 72L112 114Q88 106 64 116Q40 106 16 114L20 72C20 40 36 14 64 10Z';orn(k,s,30,30,-.6,1);orn(k,s,98,30,.6,1,-1);sh(k,p,mg(k,24,14,104,114,s.m),{w:3.6,o:s.o,r:'rgba(255,255,255,.6)',rw:3.4});clip(k,p,()=>{for(const d of ['M64 12Q34 40 26 112','M64 12Q94 40 102 112','M64 12L64 114','M64 12Q46 50 44 112','M64 12Q82 50 84 112'])ln(k,d,'rgba(0,0,0,.28)',4)});emb(k,s,64,54,.8);return}
 if(s.hb==='nemes'){const p='M64 10C94 10 104 34 104 54L114 104L84 108L78 116L50 116L44 108L14 104L24 54C24 34 34 10 64 10Z';plate(k,p,s,[24,10,104,112]);sh(k,'M50 96L78 96L74 120L54 120Z',mg(k,50,0,78,0,s.t),{w:2.4,o:s.o});return}
 if(s.hb==='cap'){sh(k,'M36 58L92 58L90 100Q64 116 38 100Z',mg(k,36,58,92,108,s.t),{w:3.2,o:s.o,r:'#fff',rw:3});const p='M8 62C6 26 36 8 64 8C92 8 122 26 120 62Q92 74 64 72Q36 74 8 62Z';plate(k,p,s,[14,10,114,70]);return}
 const o=s.or,top=o==='ice'||o==='crown';
 if(top)for(const [x,a,q] of [[36,-.42,.9],[92,.42,.9],[49,-.18,1.1],[79,.18,1.1],[64,0,1.3]])orn(k,s,x,x===64?31:36+Math.abs(x-64)*.16,a,q);
 const p='M64 20C90 20 101 40 101 62L100 92Q90 110 64 112Q38 110 28 92L27 62C27 40 38 20 64 20Z';plate(k,p,s,[30,20,98,112]);ln(k,'M30 76Q64 90 98 76','rgba(0,0,0,.4)',3);
 sh(k,'M28 52Q64 64 100 52L100 61Q64 73 28 61Z',mg(k,28,0,100,0,[s.t[2],s.t[0],s.t[1],s.t[2]]),{w:2.4,o:s.o});sh(k,PL([60,18],[68,18],[70,100],[58,100]),mg(k,58,0,70,0,[s.t[0],s.t[1],s.t[2]]),{w:2.2,o:s.o});sh(k,'M30 92Q64 108 98 92L95 104Q64 119 33 104Z',mg(k,30,0,98,0,[s.t[2],s.t[0],s.t[1],s.t[2]]),{w:2.4,o:s.o});
 if(!top){const w=o==='wing'?1.26:o==='antler'||o==='horn'?1.16:o==='bull'?1.1:o==='ear'?1.35:1.12,a=o==='wing'?-.56:o==='bull'?-.24:o==='horn'?-.3:o==='antler'?-.34:o==='ear'?-.3:-.46,x=o==='ear'?34:31,y=o==='ear'?34:46;orn(k,s,x,y,a,w,-1);orn(k,s,128-x,y,-a,w)}emb(k,s,64,44,.6)}
function helm(k,v,t,fem,hc){const s=S(t);k.save();k.translate(0,-28);NK.g(()=>NK.r(SKIN,-2.2,-1,4.4,3));if(fem&&v!=='f')cl(k,LONG[v],hairG(k,shc(hc,-12),-10,10),[-8,-10,8,10]);k.restore();
 ic(k,0,-26.7,114,HS,HS,k=>v==='f'?G.helm(k,s):v==='s'?helmSide(k,s):helmBack(k,s))}
const noHat={krabangpin:1,pin:1,flower:1,headband:1};
function look(){const L=P.look8||LOOKDEF8,F=window._fashOn&&FASH.body&&OUTFIT[FASH.body];return{fem:L.g==='f',hc:L.hair||'#14141a',hat:F&&F.hat&&!noHat[F.hat]?1:0}}
/* ผมยาวที่อยู่หลังลำตัวตอนหันหน้า ต้องวาดก่อนลำตัว */
function hairBack(x,by,d){if(d!=='d')return;const q=look();if(!q.fem||q.hat)return;put(get('B'+q.hc,-11,-40,22,23.5,k=>{k.translate(0,-28);cl(k,LONG.f,hairG(k,shc(q.hc,-12),-10,10),[-8,-10,8,10])}),x,by,1)}
function head(x,by,d){const q=look(),h=lv('helm'),v=d==='u'?'b':d==='d'?'f':'s',f=d==='l'?-1:1;let s=null;
 if(h>=0)s=get('E'+v+h+(q.fem&&v!=='f'?q.hc:''),-17.5,-61,35,45,k=>helm(k,v,h,q.fem,q.hc),1);
 if(!s){const bl=v!=='b'&&(performance.now()/1000*.9+(P.__bl||0))%3.7<.15;s=get('e'+v+(q.fem?1:0)+q.hc+(bl?1:0)+q.hat,-14,-52,28,36,k=>headBare(k,v,q.fem,q.hc,bl,q.hat))}put(s,x,by,f)}
/* ระดับของชิ้นที่ใส่ (-1 = ไม่ใส่) */
function lv(k){const id=P.armor[k];if(!id)return -1;const it=ITEMS[id];return it?it.tier|0:-1}
/* ---------- อาวุธและเครื่องมือในมือ ----------
   ใช้รูปในช่องกระเป๋าของชิ้นนั้นเลย หมุนให้ตั้งตรง จุดที่มือกำอยู่ที่ (0,0) ปลายชี้ขึ้น · ธนูกับปืนชี้ไปทาง +x
   WP[ชนิด] = [จุดกำบนไอคอน x,y · มุมของรูป · ขนาดต่อจุดไอคอน · กรอบ x0,y0,x1,y1] ความยาวเท่าอาวุธเดิมทุกชนิด รัศมีฟันและออร่าจึงยังตรง */
const WP={sword:[27.5,100.5,PI/4,.36,-16,-41,16,16],cw_sword:[27.2,100.8,PI/4,.35,-19,-42,19,15],cw_ninja:[25.3,102.7,PI/4,.34,-11,-41,13,18],cw_paladin:[26.8,101.2,PI/4,.35,-17,-41,17,14],cw_dragoon:[42.7,87.3,PI/4,.455,-23,-53,23,20],
 staff:[39,91,PI/4,.4,-25,-48,25,15],cw_mage:[37,93,PI/4,.4,-26,-48,26,15],cw_cleric:[39,91,PI/4,.4,-21,-48,21,15],cw_summoner:[38.5,92,PI/4,.4,-19,-48,19,15],cw_necro:[42,91,.61,.42,-36,-46,24,17],axe:[38.5,89.4,.632,.383,-20,-42,20,16],pick:[42,91,.606,.383,-26,-38,26,16]};
const isP=()=>{const it=ITEMS[P.armor.sword];return it&&it.extra7?'p':''};
function wspr(w,t,pk){const q=WP[w];return get('W'+w+t+pk,q[4],q[5],q[6]-q[4],q[7]-q[5],k=>{k.scale(q[3]*(w==='axe'?-1:1),q[3]);k.rotate(-q[2]);k.translate(-q[0],-q[1]);raw(()=>G[w](k,pk?PUMP:S(t),t))})}
/* วาดที่จุดหมุนปัจจุบันของ k (ไม่ส่ง = จอเกม) · sc = ย่อ/ขยายเฉพาะชิ้น */
const onto=(k,f)=>{if(!k||k===ctx)return f();const sv=ctx;ctx=k;try{return f()}finally{ctx=sv}};
/* x,y = จุดวางถ้าไม่ได้ย้ายจุดหมุนมาก่อน */
function weapon(w,t,k,x,y){if(x!==undefined){ctx.save();ctx.translate(x,y);weapon(w,t,k);ctx.restore();return}if(w==='cw_monk')return knuckle(t,k);onto(k,()=>{const s=wspr(WP[w]?w:'sword',t|0,w==='sword'?isP():'');ctx.drawImage(s.c,s.x,s.y,s.w,s.h)})}
/* สนับมือสวมทับกำปั้น */
function knuckle(t,k){onto(k,()=>{const s=get('Wcw_monk'+t,-9,-10,18,18,k=>{k.scale(.125,.125);k.rotate(.16);k.translate(-64,-69);raw(()=>G.cw_monk(k,S(t),t))});ctx.drawImage(s.c,s.x,s.y,s.w,s.h)})}
/* คันธนูไม่มีสาย · สายกับลูกธนูลากสดตามแรงง้าง ปลายคันอยู่ที่ x=-6 */
function bow(w,t,pull,arr,pal,k){onto(k,()=>{t|=0;const z=pal||S(t),s=get('W'+w+(pal?pal.key:t),-16,-31,30,62,k=>{k.translate(3.6,0);k.scale(.4,.4);k.rotate(PI/4-.02);k.translate(-74.1,-52.4);raw(()=>G.bow(k,z,t,w==='cw_archer'?1:0))}),sx=pull?-5-pull*11:-6.2;
 ctx.lineCap='round';ctx.lineJoin='round';const y=w==='cw_archer'?22.8:21.4;ctx.beginPath();ctx.moveTo(-6.2,-y);ctx.lineTo(sx,0);ctx.lineTo(-6.2,y);ctx.strokeStyle=z.o;ctx.lineWidth=1.7;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=.8;ctx.stroke();ctx.drawImage(s.c,s.x,s.y,s.w,s.h);if(arr){ctx.save();ctx.translate(sx,0);arrowAt(t,1,pal);ctx.restore()}})}
/* ลูกธนู: หางอยู่ที่ (0,0) ชี้ +x ยาว 24 */
function arrowAt(t,sc,pal){const s=get('Wa'+(pal?pal.key:t),-4,-4,36,8,k=>{const z=pal||S(t);ln(k,'M0 0L24 0',z.o,2.7);ln(k,'M0 0L24 0','#c99a5c',1.3);sh(k,PL([29.5,0],[22.6,-3],[24.2,0],[22.6,3]),mg(k,22,-3,29,3,z.e),{w:.8,o:z.o});for(const d of [-1,1])sh(k,PL([1,0],[-2.6,d*3],[2.4,d*3],[5,0]),z.t[1],{w:.7,o:z.o})});ctx.drawImage(s.c,s.x*sc,s.y,s.w*sc,s.h)}
/* กระบอกลูกธนู: ปากกระบอกอยู่ที่ (0,0) ก้นอยู่ล่าง */
function quiver(n){const t=Math.max(0,ITEMS[P.armor.sword]?ITEMS[P.armor.sword].tier|0:0),s=get('Wq'+t+'_'+n,-7,-12,14,34,k=>{const z=S(t);for(let i=0;i<n;i++){const x=-2.6+i*2.6;ln(k,'M'+x+' 3L'+x+' -6',z.o,2.2);ln(k,'M'+x+' 3L'+x+' -6','#c99a5c',1);sh(k,'M'+x+' -10L'+(x-1.7)+' -5L'+x+' -6L'+(x+1.7)+' -5Z',i===1?'#fff':z.t[1],{w:.7,o:z.o})}
  cl(k,'M-4 0L4 0L3.2 19Q0 20.6 -3.2 19Z',lg(k,-4,0,4,19,z.c[0],z.c[1]),[-4,0,4,19],{o:z.o});cl(k,box(-4.6,-1,9.2,3.2,.7),z.t[1],[-4,-1,4,2],{o:z.o,w:1.4});cl(k,box(-4.1,13,8.2,2.4,.6),z.t[1],[-4,13,4,15],{o:z.o,w:1.3});at(k,0,7.6,0,.16,()=>EM[z.em](k,z))});ctx.drawImage(s.c,s.x,s.y,s.w,s.h)}
/* ปืนซุ่มยิง: ไกอยู่ที่ (5.8,4.5) มือรองที่ (13,2) ปากกระบอกราว x=32 ตรงกับ rifleGrip7 ใน 031 */
function rifle(t,pal,k){onto(k,()=>{t|=0;const z=pal||S(t),s=get('Wcw_sniper'+(pal?pal.key:t),-25,-13,62,30,k=>{k.translate(5.8,4.5);k.scale(.41,.41);k.translate(-3,-13);k.scale(1/1.04,1/1.04);k.rotate(PI/4-.12);k.translate(-62,-68);raw(()=>G.cw_sniper(k,z,t))});ctx.drawImage(s.c,s.x,s.y,s.w,s.h)})}
/* ผืนภาพตั้งตรง 46x46 หน่วย (4 จุดต่อหน่วย) มือกำอยู่ที่ (23,36) สำหรับที่ที่ต้องใช้รูปทั้งใบ: ท่าตัดไม้ ขุดแร่ ตีเหล็ก ดาบวนรอบตัว */
const TC=new Map();function tool(w,t){t|=0;const key=w+t+(w==='sword'?isP():'');let c=TC.get(key);if(c)return c;if(!WP[w]&&w!=='bow'){TC.set(key,c=GEARICO.canvas(ITEMS[w+t]));return c}c=document.createElement('canvas');c.width=c.height=184;const k=c.getContext('2d');k.imageSmoothingQuality='high';k.setTransform(4,0,0,4,92,144);k.lineJoin=k.lineCap='round';
 if(w==='bow'){k.translate(0,-13);k.scale(.72,.72);bow('bow',t,0,false,null,k)}else weapon(w,t,k);TC.set(key,c);return c}
/* อาวุธที่สวมอยู่ = ชนิดรูปไหน (อาวุธอาชีพใช้รูปของอาชีพ) */
function kindOf(it){return !it?'sword':it.cls?'cw_'+it.cls:it.kind}
return{torso,hairBack,head,legF,thigh,shin,arm,hand,ring,weapon,bow,arrowAt,quiver,rifle,tool,kindOf,size:()=>M.size,warm,missed:()=>miss,clear:()=>{M.clear();TC.clear();WM.k=''},OUT,SKIN};
})();
window.HEROART=HEROART;
HERO_PIPE.add('hero_warm',{when:()=>ctx.canvas===cv&&!window.__IN_OTHER8,after(){HEROART.warm()}});
