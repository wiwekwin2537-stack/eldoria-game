// =====================================================================
// 012-arena-art (v5.120) — ภาพสนามประลองกับสังเวียนดวล ลายเส้นเดียวกับเมือง ต้นไม้ ตัวละคร
//   arena(k,S) / duel(k,S) = วาดทั้งสนามลงแผ่น MAPCV ครั้งเดียวตอนเข้าครั้งแรก ตอนเล่นแปะแผ่นเดียวเท่าเดิม ไม่เพิ่มภาระ
//   ARENA / DUEL = ขนาดและรูปพื้น ใช้ทั้งวาดและกันเดิน (floorA/floorD) แก้รูปสนามที่นี่ที่เดียว
//   จุดลูกพลังอยู่ที่เซิร์ฟเวอร์ (pvp.js SPOTS) จุดเกิดอยู่ใน 031 (AR8SP) ต้องเป็นพื้นเดินได้ · เทส tests/arena_art_test.js
// =====================================================================
const ARENART=(()=>{
const TAU=Math.PI*2,OUT='#2a1a1c';
const rnd=(a,b)=>hash(a*1.37+9.1,b*2.11+4.7);
const ell=(k,c,x,y,a,b,r)=>{k.fillStyle=c;k.beginPath();k.ellipse(x,y,a,b,r||0,0,TAU);k.fill()};
const poly=(k,c,P,o,lw)=>{k.beginPath();P.forEach((p,i)=>i?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1]));k.closePath();if(c){k.fillStyle=c;k.fill()}if(o){k.strokeStyle=o;k.lineWidth=lw||1.6;k.stroke()}};
/* ---------- รูปพื้น ---------- */
const ARENA={W:36,H:26,cx:576,cy:432,rx:524,ry:334,n:4,face:27,post:[[6,6],[29,6],[6,20],[29,20]]};
const DUEL={W:34,H:22,cx:544,cy:352,rx:384,ry:256,gap:272};
const sup=(S,g,t)=>{const c=Math.cos(t),s=Math.sin(t),r=Math.pow(Math.pow(Math.abs(c)/(S.rx+g),S.n)+Math.pow(Math.abs(s)/(S.ry+g),S.n),-1/S.n);return [S.cx+c*r,S.cy+s*r]};
function ring(k,S,g,dy){k.beginPath();for(let i=0;i<=180;i++){const p=sup(S,g,i/180*TAU);i?k.lineTo(p[0],p[1]+(dy||0)):k.moveTo(p[0],p[1]+(dy||0))}k.closePath()}
const inSup=(S,x,y,g,dy)=>Math.pow(Math.abs(x-S.cx)/(S.rx+g),S.n)+Math.pow(Math.abs(y-(dy||0)-S.cy)/(S.ry+g),S.n)<=1;
const floorA=(x,y)=>{const S=ARENA,px=x*32+16,py=y*32+16;return inSup(S,px,py,-9)&&inSup(S,px,py,-5,S.face)&&!S.post.some(p=>p[0]===x&&p[1]===y)};
const floorD=(x,y)=>{const S=DUEL,a=(x*32+16-S.cx)/S.rx,b=(y*32+16-S.cy)/S.ry;return a*a+b*b<=1};
/* ---------- ชิ้นส่วน ---------- */
const SKIN=['#f6cfa4','#eab98a','#d39a68','#a8714a','#f9dcc0'],HAIR=['#3a2418','#6a3c1c','#1c1a24','#c8862c','#8a2c20','#e6dcc8','#4a4a62'],CLOTH=['#c8423a','#2f78c4','#3f9a54','#e0a32e','#8a52b8','#d8703a','#4aa6a8','#d8d2c4','#b83a6a','#5a6ad0'];
/* คนดู 1 คน (ภาพเล็กทำครั้งเดียวแล้วแปะซ้ำ) f=หันหน้า */
function fan(i,f){const c=document.createElement('canvas');c.width=26;c.height=32;const k=c.getContext('2d',{willReadFrequently:true}),sk=SKIN[i%5],hr=HAIR[(i*3+1)%7],cl=CLOTH[(i*7+(f?0:3))%10],up=i%3===0,hat=i%5;k.translate(13,0);
 const body=(g,col)=>{k.fillStyle=col;k.beginPath();k.moveTo(-8-g,32);k.quadraticCurveTo(-8.4-g,20-g,-3.4,18.6-g);k.lineTo(3.4,18.6-g);k.quadraticCurveTo(8.4+g,20-g,8+g,32);k.closePath();k.fill()};
 const arm=(g,col)=>{k.strokeStyle=col;k.lineWidth=3.6+g*2;k.lineCap='round';k.beginPath();k.moveTo(-7,22);k.lineTo(-10,13);k.moveTo(7,22);k.lineTo(10,12);k.stroke()};
 if(up){arm(1.2,OUT);arm(0,cl)}body(1.4,OUT);body(0,cl);k.fillStyle='rgba(255,255,255,.2)';k.beginPath();k.ellipse(-3,23,3,5,0,0,TAU);k.fill();
 if(up){for(const [a,b] of [[-10.4,11.4],[10.4,10.4]]){ell(k,OUT,a,b,3.3,3.3);ell(k,sk,a,b,2.2,2.2)}}
 ell(k,OUT,0,11,7.6,7.7);ell(k,f?sk:hr,0,11,6.3,6.4);
 if(f){k.fillStyle=hr;k.beginPath();k.arc(0,10.6,6.4,Math.PI*1.02,-.06);k.quadraticCurveTo(3,7.4,0,8);k.quadraticCurveTo(-4,7.2,-6.3,10.4);k.fill();k.fillStyle='#2a1a1c';k.fillRect(-3.1,11,1.7,2.3);k.fillRect(1.5,11,1.7,2.3);if(i%2){ell(k,'#8a2c2c',0,15,1.7,1.5)}else{k.strokeStyle='#7a3a2c';k.lineWidth=1;k.beginPath();k.arc(0,13.6,1.9,.3,Math.PI-.3);k.stroke()}ell(k,'rgba(255,110,90,.35)',-4.2,13.8,1.4,1);ell(k,'rgba(255,110,90,.35)',4.2,13.8,1.4,1)}
 else{k.fillStyle='rgba(255,255,255,.18)';k.beginPath();k.ellipse(-2,8,2.6,2,-.5,0,TAU);k.fill()}
 if(hat===1){k.fillStyle=OUT;k.beginPath();k.ellipse(0,7.4,9.6,2.9,0,0,TAU);k.fill();k.beginPath();k.arc(0,6.8,5.8,Math.PI,0);k.fill();ell(k,'#e2bd6a',0,7.2,8.4,1.9);k.fillStyle='#d0a550';k.beginPath();k.arc(0,6.6,4.6,Math.PI,0);k.fill();k.fillStyle='#a83a2c';k.fillRect(-4.6,5.4,9.2,1.5)}
 else if(hat===3){k.fillStyle=OUT;k.beginPath();k.arc(0,9.6,7.9,Math.PI,0);k.fill();k.fillStyle='#9aa6b8';k.beginPath();k.arc(0,9.4,6.5,Math.PI,0);k.fill();k.fillStyle='rgba(255,255,255,.45)';k.fillRect(-3.6,4.6,2,4)}
 return c}
let FAN=null;const fans=()=>FAN||(FAN={f:Array.from({length:20},(_,i)=>fan(i,1)),b:Array.from({length:14},(_,i)=>fan(i,0))});
/* เปลวไฟนิ่ง + แสง */
function flame(k,x,y,s){k.save();k.globalCompositeOperation='lighter';const g=k.createRadialGradient(x,y-8*s,1,x,y-8*s,46*s);g.addColorStop(0,'rgba(255,170,70,.5)');g.addColorStop(1,'rgba(255,120,30,0)');k.fillStyle=g;k.fillRect(x-46*s,y-54*s,92*s,92*s);k.restore();
 const f=(c,w,h,d)=>{k.fillStyle=c;k.beginPath();k.moveTo(x-w,y);k.quadraticCurveTo(x-w*1.25,y-h*.45,x-w*.3+d,y-h*.72);k.quadraticCurveTo(x-w*.1+d,y-h*.9,x+d*1.5,y-h);k.quadraticCurveTo(x+w*.5+d,y-h*.66,x+w*.72,y-h*.46);k.quadraticCurveTo(x+w*1.3,y-h*.2,x+w,y);k.quadraticCurveTo(x,y+w*.5,x-w,y);k.fill()};
 f('#7a1c10',8.6*s,22*s,1);f('#f0641e',7.2*s,19*s,1);f('#ffb43a',5*s,13.4*s,.6);f('#fff2b0',2.7*s,8*s,0)}
/* เตาไฟบนเสาเตี้ย กันเดิน 1 ช่อง */
function brazier(k,x,y,c){ell(k,'rgba(40,20,10,.34)',x+3,y+3,21,7.5);
 poly(k,c[1],[[x-16,y-8],[x+16,y-8],[x+16,y+2],[x-16,y+2]],OUT,2);k.fillStyle=c[0];k.fillRect(x-15,y-11,30,5);k.strokeStyle=OUT;k.lineWidth=1.6;k.strokeRect(x-16,y-12,32,6);
 const g=k.createLinearGradient(x-11,0,x+11,0);g.addColorStop(0,c[0]);g.addColorStop(.55,c[1]);g.addColorStop(1,c[2]);poly(k,g,[[x-10,y-12],[x-9,y-27],[x+9,y-27],[x+10,y-12]],OUT,2);k.strokeStyle='rgba(30,16,16,.5)';k.lineWidth=1.1;k.beginPath();k.moveTo(x-9.4,y-19);k.lineTo(x+9.4,y-19);k.moveTo(x+2,y-27);k.lineTo(x-1,y-22);k.lineTo(x+3,y-17);k.stroke();
 poly(k,'#4a4450',[[x-14,y-36],[x+14,y-36],[x+9,y-27],[x-9,y-27]],OUT,2);k.fillStyle='#c8963c';k.fillRect(x-14,y-37.5,28,3);k.strokeRect(x-14.6,y-38,29.2,4);flame(k,x,y-37,1.12)}
/* ธงแขวนบนกำแพง */
function banner(k,x,y,w,h,A,B,i){k.fillStyle=OUT;k.fillRect(x-w/2-4,y-3.4,w+8,4.6);k.fillStyle='#d8a848';k.fillRect(x-w/2-3,y-2.5,w+6,2.6);const P=[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x,y+h-6],[x-w/2,y+h]];poly(k,A,P,OUT,2);k.fillStyle='rgba(0,0,0,.16)';k.fillRect(x+w/2-4,y+1,3,h-4);k.fillStyle='rgba(255,255,255,.16)';k.fillRect(x-w/2+1,y+1,3,h-4);k.strokeStyle=B;k.lineWidth=1.3;k.beginPath();k.moveTo(x-w/2+2.6,y+2);k.lineTo(x-w/2+2.6,y+h-4);k.lineTo(x,y+h-9);k.lineTo(x+w/2-2.6,y+h-4);k.lineTo(x+w/2-2.6,y+2);k.stroke();
 if(i%2)star(k,x,y+h*.42,w*.24,B);else{k.fillStyle=B;k.fillRect(x-1.2,y+h*.16,2.4,h*.5);k.fillRect(x-w*.22,y+h*.5,w*.44,2)}}
function star(k,x,y,r,c){k.fillStyle=c;k.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.44:r;k.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}k.closePath();k.fill()}
/* ดาบในตราพื้น */
function sword(k,x,y,L,a,c){k.save();k.translate(x,y);k.rotate(a);const W=L*.075;poly(k,c[0],[[-W,-L*.42],[0,-L*.56],[W,-L*.42],[W,L*.2],[-W,L*.2]],OUT,2);k.fillStyle=c[1];k.fillRect(0,-L*.42,W-.6,L*.61);poly(k,c[2],[[-L*.17,L*.2],[L*.17,L*.2],[L*.15,L*.26],[-L*.15,L*.26]],OUT,1.8);poly(k,c[3],[[-W*.7,L*.26],[W*.7,L*.26],[W*.6,L*.42],[-W*.6,L*.42]],OUT,1.8);ell(k,OUT,0,L*.455,W*1.25,W*1.25);ell(k,c[2],0,L*.455,W*.8,W*.8);k.restore()}
/* แผ่นหินเรียงเป็นวง r0-r1 (อัตราส่วนแกน) */
function slabs(k,cx,cy,rx,ry,r0,r1,n,cols,seed,gap){for(let i=0;i<n;i++){const a0=(i+gap)/n*TAU+seed,a1=(i+1-gap)/n*TAU+seed,P=[];for(let j=0;j<=3;j++){const a=a0+(a1-a0)*j/3;P.push([cx+Math.cos(a)*rx*r1,cy+Math.sin(a)*ry*r1])}for(let j=3;j>=0;j--){const a=a0+(a1-a0)*j/3;P.push([cx+Math.cos(a)*rx*r0,cy+Math.sin(a)*ry*r0])}poly(k,cols[Math.floor(rnd(i,seed*9+n)*cols.length)],P);
  k.strokeStyle='rgba(255,255,255,.17)';k.lineWidth=1.2;k.beginPath();P.slice(0,4).forEach((p,j)=>j?k.lineTo(p[0],p[1]+(Math.sin(a0)<0?1.2:-1.2)):k.moveTo(p[0],p[1]+(Math.sin(a0)<0?1.2:-1.2)));k.stroke();
  if(rnd(i+5,n)>.8){const m=(a0+a1)/2,q=(r0+r1)/2;k.strokeStyle='rgba(20,12,16,.36)';k.lineWidth=1.1;k.beginPath();k.moveTo(cx+Math.cos(m-.02)*rx*r1,cy+Math.sin(m-.02)*ry*r1);k.lineTo(cx+Math.cos(m+.012)*rx*q,cy+Math.sin(m+.012)*ry*q);k.lineTo(cx+Math.cos(m-.008)*rx*(r0+(q-r0)*.4),cy+Math.sin(m-.008)*ry*(r0+(q-r0)*.4));k.stroke()}}}
function emblem(k,x,y,r,sq,dark){const C=dark?['#57506a','#453e58','#8a7440','#3a2c4a']:['#b9ab92','#a08f74','#a5762c','#6a4024'];k.save();k.translate(x,y);k.scale(1,sq);ell(k,OUT,0,0,r+3,r+3);ell(k,C[0],0,0,r,r);k.lineWidth=7;k.strokeStyle=C[2];k.beginPath();k.arc(0,0,r-8,0,TAU);k.stroke();k.lineWidth=1.6;k.strokeStyle=OUT;for(const q of [r-4.4,r-11.6]){k.beginPath();k.arc(0,0,q,0,TAU);k.stroke()}ell(k,C[1],0,0,r-13,r-13);for(let i=0;i<16;i++){const a=i/16*TAU;ell(k,OUT,Math.cos(a)*(r-8),Math.sin(a)*(r-8),2.5,2.5);ell(k,dark?'#e0b860':'#f0d080',Math.cos(a)*(r-8),Math.sin(a)*(r-8),1.5,1.5)}
 k.strokeStyle=dark?'rgba(255,170,90,.24)':'rgba(255,240,200,.34)';k.lineWidth=1.4;for(let i=0;i<24;i++){const a=i/24*TAU;k.beginPath();k.moveTo(Math.cos(a)*(r*.52),Math.sin(a)*(r*.52));k.lineTo(Math.cos(a)*(r-16),Math.sin(a)*(r-16));k.stroke()}
 const S=dark?['#a8a4c4','#7c789c','#c89a44','#5a2a34']:['#dfe3ea','#aab2c0','#d8a23c','#7a3422'];sword(k,0,r*.02,r*1.42,.82,S);sword(k,0,r*.02,r*1.42,-.82,S);k.restore()}
/* คนดูเรียงตามวงรอบสนาม pts=[x,y,หันหน้า] วาดจากไกลมาใกล้ */
function crowd(k,pts){const F=fans();pts.sort((a,b)=>a[1]-b[1]);pts.forEach(([x,y,f],i)=>{const q=Math.floor(rnd(x,y)*997),s=f?F.f[q%20]:F.b[q%14];k.drawImage(s,Math.round(x-13),Math.round(y-27+(rnd(y,x)*3-1.5)))})}
const shade=(k,c,w,p)=>{k.save();p();k.clip();for(let i=14;i>0;i--){p();k.strokeStyle=c;k.lineWidth=w*i/14*2;k.stroke()}k.restore()};
/* ลดแสงคนดูให้นักสู้เด่น */const dusk=(k,W,H,c)=>{k.fillStyle=c;k.fillRect(0,0,W,H)};
function front(k,W,H,P,c){const y0=Math.floor(Math.min(H-1,...P.map(p=>p[1]))-34),n=document.createElement('canvas');n.width=W;n.height=H-y0;const q=n.getContext('2d',{willReadFrequently:true});q.translate(0,-y0);crowd(q,P);q.globalCompositeOperation='source-atop';dusk(q,W,H,c);k.drawImage(n,0,y0);n.width=n.height=0}/* คนดูแถวหน้า วาดแยกแล้วลดแสงเฉพาะตัวคน */
/* ---------- สนามประลอง: ทราย อัฒจันทร์คนดูเต็ม ---------- */
function arena(k){const S=ARENA,W=S.W*32,H=S.H*32;k.save();k.lineJoin='round';k.fillStyle='#35241f';k.fillRect(0,0,W,H);
 /* ขั้นอัฒจันทร์ */const TIER=[198,176,154,132,110,88,66,44,22];TIER.forEach((g,i)=>{ring(k,S,g+13);k.fillStyle=i%2?'#7d6350':'#6b5344';k.fill();k.strokeStyle='rgba(30,16,14,.75)';k.lineWidth=2;k.stroke();ring(k,S,g+10);k.strokeStyle='rgba(255,226,180,.2)';k.lineWidth=2;k.stroke()});
 const P=[];for(const [i,g] of [21,43,65,87,109,131,153,175,197].entries()){const n=460;let px=-99,py=-99;for(let j=0;j<n;j++){const t=j/n*TAU,p=sup(S,g,t),d=Math.hypot(p[0]-px,p[1]-py);if(d<17.5+rnd(j,i)*3)continue;px=p[0];py=p[1];if(px<-8||px>W+8||py<4||py>H+22)continue;if(Math.abs(px-S.cx)<74&&py<S.cy)continue;if(rnd(j*3,i)>.93)continue;P.push([px,py+(py<S.cy?6:14),py<S.cy+150])}}
 crowd(k,P.filter(p=>p[1]<S.cy+150));dusk(k,W,H,'rgba(52,26,30,.2)');
 /* กำแพงด้านใน + พื้นทราย */ring(k,S,0);k.fillStyle='#8c7258';k.fill();k.save();ring(k,S,0);k.clip();
 k.strokeStyle='rgba(50,28,20,.5)';k.lineWidth=1.2;for(let r=1;r<3;r++){ring(k,S,0,r*9);k.stroke()}for(let i=0;i<150;i++){const t=Math.PI+i/150*Math.PI,a=sup(S,0,t),r=i%3;k.beginPath();k.moveTo(a[0],a[1]+r*9);k.lineTo(a[0],a[1]+r*9+9);k.stroke()}
 ring(k,S,0,S.face);const g0=k.createRadialGradient(S.cx,S.cy-20,60,S.cx,S.cy,560);g0.addColorStop(0,'#eed29a');g0.addColorStop(.55,'#dfbd80');g0.addColorStop(1,'#bd935c');k.fillStyle=g0;k.fill();k.save();ring(k,S,0,S.face);k.clip();
 for(let i=0;i<80;i++){const x=rnd(i,1)*W,y=rnd(2,i)*H,a=44+rnd(i,3)*80,l=rnd(i,i)>.5?'255,242,204':'136,86,42';k.save();k.translate(x,y);k.scale(1,.42);const g=k.createRadialGradient(0,0,0,0,0,a);g.addColorStop(0,'rgba('+l+',.2)');g.addColorStop(1,'rgba('+l+',0)');k.fillStyle=g;k.fillRect(-a,-a,a*2,a*2);k.restore()}
 k.lineWidth=1.3;for(let r=0;r<13;r++){k.strokeStyle=r%2?'rgba(140,92,48,.13)':'rgba(255,244,212,.2)';ring(k,S,-30-r*21,12);k.stroke()}
 for(let i=0;i<1500;i++){k.fillStyle=i%3?'rgba(120,78,40,.2)':'rgba(255,248,222,.34)';k.fillRect(rnd(i,7)*W,rnd(8,i)*H,1.4,1.2)}
 /* รอยฟัน รอยเท้า กรวด */for(let i=0;i<26;i++){const x=150+rnd(i,21)*850,y=170+rnd(22,i)*560,a=rnd(i,23)*3.1,L=12+rnd(i,24)*22;k.lineCap='round';k.strokeStyle='rgba(110,68,34,.4)';k.lineWidth=2.4;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L*.6);k.stroke();k.strokeStyle='rgba(255,244,210,.5)';k.lineWidth=1;k.beginPath();k.moveTo(x,y+1.9);k.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L*.6+1.9);k.stroke()}
 for(let i=0;i<46;i++){const x=120+rnd(i,31)*910,y=160+rnd(32,i)*580;ell(k,'rgba(120,76,40,.24)',x,y,3.4,2);ell(k,'rgba(120,76,40,.24)',x+7,y+4,3.4,2)}
 for(let i=0;i<54;i++){const x=90+rnd(i,41)*970,y=150+rnd(42,i)*600,a=2+rnd(i,43)*3.4;ell(k,'rgba(70,40,22,.35)',x+1,y+1.6,a+.8,a*.66);ell(k,OUT,x,y,a+1,a*.7+1);ell(k,'#a89a86',x,y,a,a*.7);ell(k,'#d0c4ae',x-a*.2,y-a*.2,a*.55,a*.34)}
 /* วงหินกลางสนาม + ตรา */k.lineWidth=5;k.strokeStyle='rgba(90,56,30,.34)';k.beginPath();k.ellipse(S.cx,S.cy+3,338,214,0,0,TAU);k.stroke();ell(k,'rgba(255,246,214,.16)',S.cx,S.cy,322,202);
 for(const [a,b] of [[334,211],[309,189]]){k.strokeStyle=OUT;k.lineWidth=2;k.beginPath();k.ellipse(S.cx,S.cy,a,b,0,0,TAU);k.stroke()}k.save();k.beginPath();k.ellipse(S.cx,S.cy,334,211,0,0,TAU);k.ellipse(S.cx,S.cy,309,189,0,0,TAU,true);k.fillStyle='#6a5a4a';k.fill();k.restore();slabs(k,S.cx,S.cy,322,200,.963,1.035,58,['#b8aa92','#a99a82','#c6b9a0','#9c8e78'],.03,.045);
 emblem(k,S.cx,S.cy,88,.68);
 shade(k,'rgba(70,38,20,.034)',64,()=>ring(k,S,0,S.face));k.restore();k.restore();
 /* ขอบกำแพง */capRing(k,S,0,14,['#cdbb9c','#bba888','#d8c8aa','#ae9b7c'],104);
 /* ธง คบไฟ ประตู */const top=x=>S.cy-Math.pow(1-Math.pow(Math.abs(x-S.cx)/S.rx,S.n),1/S.n)*S.ry;[[-390,0],[-290,1],[-190,0],[190,0],[290,1],[390,0]].forEach(([d,i])=>{const x=S.cx+d;banner(k,x,top(x)-3,26,30,i?'#2f5fa8':'#b0302a','#f0c860',i)});
 for(const d of [-340,-240,-140,140,240,340]){const x=S.cx+d,y=top(x)+13;poly(k,'#5a4038',[[x-3,y-2],[x+3,y-2],[x+1.6,y+8],[x-1.6,y+8]],OUT,1.6);flame(k,x,y-2,.62)}
 gate(k,S.cx,top(S.cx)+S.face);
 front(k,W,H,P.filter(p=>p[1]>=S.cy+150),'rgba(52,26,30,.2)');for(const [x,y] of S.post)brazier(k,x*32+16,y*32+27,['#d0c2aa','#a8977c','#7c6a56']);
 const v=k.createRadialGradient(S.cx,S.cy,360,S.cx,S.cy,720);v.addColorStop(0,'rgba(40,16,10,0)');v.addColorStop(1,'rgba(40,16,10,.5)');k.fillStyle=v;k.fillRect(0,0,W,H);k.restore()}
/* หินครอบขอบกำแพงเป็นก้อนๆ ตามแนววง */
function capRing(k,S,g0,g1,cols,n){const N=n*4,A=[],B=[];let L=0;const q=[];for(let i=0;i<=1440;i++){const t=i/1440*TAU,p=sup(S,g0,t);if(i)L+=Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]);q.push([p[0],p[1],L,t])}let j=0;for(let i=0;i<=N;i++){const w=L*i/N;while(j<1440&&q[j][2]<w)j++;A.push(sup(S,g0,q[j][3]));B.push(sup(S,g1,q[j][3]))}
 k.fillStyle=OUT;k.beginPath();for(let i=0;i<=N;i++){const p=B[i];i?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1])}k.closePath();for(let i=N;i>=0;i--){const p=A[i];i===N?k.moveTo(p[0],p[1]):k.lineTo(p[0],p[1])}k.closePath();k.fill('evenodd');k.strokeStyle=OUT;k.lineWidth=3.4;k.stroke();
 for(let i=0;i<n;i++){const P=[];for(let m=0;m<=4;m++)P.push(mix(A[i*4+m],B[i*4+m],.93));for(let m=4;m>=0;m--)P.push(mix(A[i*4+m],B[i*4+m],.07));const c=[0,0];P.forEach(p=>{c[0]+=p[0]/10;c[1]+=p[1]/10});const Q=P.map(p=>[c[0]+(p[0]-c[0])*.95,c[1]+(p[1]-c[1])*.95]);poly(k,cols[Math.floor(rnd(i,n)*cols.length)],Q);k.strokeStyle='rgba(255,255,255,.32)';k.lineWidth=1.3;k.beginPath();const up=c[1]<S.cy?Q.slice(0,5):Q.slice(5);up.forEach((p,m)=>m?k.lineTo(p[0],p[1]+1.3):k.moveTo(p[0],p[1]+1.3));k.stroke()}}
const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function gate(k,x,y){/* ซุ้มประตูบน */poly(k,'#a8957a',[[x-62,y],[x-62,y-76],[x-50,y-88],[x+50,y-88],[x+62,y-76],[x+62,y]],OUT,2.6);k.fillStyle='rgba(255,246,220,.22)';k.fillRect(x-58,y-76,5,74);k.fillStyle='rgba(50,26,18,.2)';k.fillRect(x+50,y-76,10,75);k.strokeStyle='rgba(60,34,24,.45)';k.lineWidth=1.2;for(let j=0;j<8;j++){k.beginPath();k.moveTo(x-61,y-10-j*10);k.lineTo(x+61,y-10-j*10);k.stroke();for(let i=0;i<7;i++){const a=x-60+i*20+(j%2)*10;if(Math.abs(a-x)>61)continue;k.beginPath();k.moveTo(a,y-10-j*10);k.lineTo(a,y-j*10);k.stroke()}}
 for(const d of [-44,-22,0,22,44])poly(k,'#bfae92',[[x+d-7,y-88],[x+d-7,y-98],[x+d+7,y-98],[x+d+7,y-88]],OUT,2);
 const arc=(r,c,o)=>{k.beginPath();k.moveTo(x-r,y);k.lineTo(x-r,y-36);k.arc(x,y-36,r,Math.PI,0);k.lineTo(x+r,y);k.closePath();k.fillStyle=c;k.fill();if(o){k.strokeStyle=OUT;k.lineWidth=2.4;k.stroke()}};arc(33,'#d9c8a6',1);arc(26,'#1c1216',1);k.save();arc(26,'#1c1216');k.clip();const g=k.createLinearGradient(0,y-60,0,y);g.addColorStop(0,'rgba(255,150,60,0)');g.addColorStop(1,'rgba(255,150,60,.3)');k.fillStyle=g;k.fillRect(x-26,y-62,52,62);k.strokeStyle='#6a6e7c';k.lineWidth=3;k.beginPath();for(const d of [-18,-9,0,9,18]){k.moveTo(x+d,y-64);k.lineTo(x+d,y-20)}for(const d of [-52,-40,-28]){k.moveTo(x-27,y+d);k.lineTo(x+27,y+d)}k.stroke();k.fillStyle='#8c92a2';for(const d of [-18,-9,0,9,18])poly(k,'#8c92a2',[[x+d-2.4,y-20],[x+d+2.4,y-20],[x+d,y-13]]);k.restore();
 banner(k,x-47,y-70,18,42,'#b0302a','#f0c860',0);banner(k,x+47,y-70,18,42,'#b0302a','#f0c860',0);ell(k,OUT,x,y-77,11.4,11.4);ell(k,'#d8a23c',x,y-77,9.4,9.4);ell(k,'#8a2420',x,y-77,7,7);star(k,x,y-77,5.6,'#ffe08a')}
/* ---------- สังเวียนดวล: แท่นหินกลม กลางคืน คนดูล้อม ---------- */
function duel(k){const S=DUEL,W=S.W*32,H=S.H*32,cx=S.cx,cy=S.cy;k.save();k.lineJoin='round';const bg=k.createRadialGradient(cx,cy,300,cx,cy,660);bg.addColorStop(0,'#3a2c44');bg.addColorStop(1,'#120c1a');k.fillStyle=bg;k.fillRect(0,0,W,H);
 k.strokeStyle='rgba(0,0,0,.3)';k.lineWidth=1.6;for(let y=0;y<H;y+=32)for(let x=-(y/32%2)*32;x<W;x+=64){k.strokeRect(x,y,64,32)}
 const P=[];for(const [i,g] of [34,58,82,106,130,154,178].entries()){let px=-99,py=-99;for(let j=0;j<560;j++){const t=j/560*TAU,x=cx+Math.cos(t)*(S.rx+g),y=cy+Math.sin(t)*(S.ry+g*.86)+(Math.sin(t)>0?30:0);if(Math.hypot(x-px,y-py)<18+rnd(j,i)*4)continue;px=x;py=y;if(x<-10||x>W+10||y<6||y>H+24)continue;if(rnd(j,i*3+1)>.9)continue;if(Math.abs(Math.abs(x-cx)-372)<30&&Math.abs(Math.abs(y-cy)-236)<46)continue;P.push([x,y,Math.sin(t)<.55])}}
 const NIGHT='rgba(26,12,44,.6)';
 crowd(k,P.filter(p=>p[1]<cy+120));dusk(k,W,H,NIGHT);
 /* ข้างแท่น */const side=26;k.beginPath();k.ellipse(cx,cy+side,S.rx+20,S.ry+18,0,0,TAU);k.fillStyle=OUT;k.fill();k.beginPath();k.ellipse(cx,cy+side-2,S.rx+17.6,S.ry+15.6,0,0,TAU);k.fillStyle='#4a4058';k.fill();k.strokeStyle='rgba(16,8,20,.6)';k.lineWidth=1.4;k.beginPath();k.ellipse(cx,cy+side-14,S.rx+18,S.ry+16,0,.05,Math.PI-.05);k.stroke();for(let i=0;i<64;i++){const t=(i+.5)/64*Math.PI,x=cx+Math.cos(t)*(S.rx+18),y=cy+Math.sin(t)*(S.ry+16);k.beginPath();k.moveTo(x,y+(i%2?0:12));k.lineTo(x,y+(i%2?12:25));k.stroke()}
 ell(k,OUT,cx,cy,S.rx+20,S.ry+18);ell(k,'#37304a',cx,cy,S.rx+17,S.ry+15);
 slabs(k,cx,cy,S.rx,S.ry,1.005,1.042,76,['#8d85a4','#7e7696','#9a92b0','#736b8a'],.02,.05);
 ell(k,'#3a334a',cx,cy,S.rx+1,S.ry+1);const C=['#6d6582','#655d7a','#756d8b','#5d5672'];slabs(k,cx,cy,S.rx,S.ry,.855,.985,44,C,.1,.018);slabs(k,cx,cy,S.rx,S.ry,.66,.79,34,C,.32,.02);slabs(k,cx,cy,S.rx,S.ry,.47,.645,24,C,.05,.022);slabs(k,cx,cy,S.rx,S.ry,.27,.455,15,C,.4,.026);
 /* ร่องไฟ อักขระ */k.save();k.globalCompositeOperation='lighter';for(const [w,a] of [[16,.07],[9,.13],[4,.5]]){k.strokeStyle='rgba(255,110,50,'+a+')';k.lineWidth=w;k.beginPath();k.ellipse(cx,cy,S.rx*.822,S.ry*.822,0,0,TAU);k.stroke()}k.restore();k.strokeStyle='#ffd08a';k.lineWidth=1.3;k.beginPath();k.ellipse(cx,cy,S.rx*.822,S.ry*.822,0,0,TAU);k.stroke();
 for(let i=0;i<28;i++){const a=(i+.5)/28*TAU,x=cx+Math.cos(a)*S.rx*.725,y=cy+Math.sin(a)*S.ry*.725;k.save();k.translate(x,y);k.scale(1,.8);k.rotate(a+Math.PI/2);rune(k,i);k.restore()}
 ell(k,'#4d4660',cx,cy,S.rx*.262,S.ry*.262*1.02);emblem(k,cx,cy,84,.7,1);
 const gl=k.createRadialGradient(cx,cy,20,cx,cy,S.rx);gl.addColorStop(0,'rgba(255,190,120,.2)');gl.addColorStop(.6,'rgba(255,120,70,.07)');gl.addColorStop(1,'rgba(20,6,30,.22)');k.save();k.beginPath();k.ellipse(cx,cy,S.rx,S.ry,0,0,TAU);k.clip();k.fillStyle=gl;k.fillRect(0,0,W,H);k.restore();
 /* เสาเตี้ย โซ่ */const Q=[];for(let i=0;i<20;i++){const a=(i+.5)/20*TAU;Q.push([cx+Math.cos(a)*(S.rx+10),cy+Math.sin(a)*(S.ry+9)])}for(let i=0;i<20;i++){const a=Q[i],b=Q[(i+1)%20];for(const [c,w] of [[OUT,4.6],['#a89878',2]]){k.strokeStyle=c;k.lineWidth=w;k.setLineDash(c===OUT?[]:[4,2.4]);k.beginPath();k.moveTo(a[0],a[1]-15);k.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-2,b[0],b[1]-15);k.stroke()}k.setLineDash([])}Q.sort((a,b)=>a[1]-b[1]).forEach(([x,y])=>{ell(k,'rgba(10,4,16,.4)',x+2,y+2,8,3);poly(k,'#8a82a0',[[x-5,y+1],[x-4.4,y-17],[x+4.4,y-17],[x+5,y+1]],OUT,2);k.fillStyle='rgba(255,255,255,.25)';k.fillRect(x-3.4,y-16,2,15);ell(k,OUT,x,y-19,6.2,5);ell(k,'#d8a848',x,y-19.4,4.6,3.4);ell(k,'#fff0b8',x-1.4,y-20.6,1.5,1)});
 for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]])brazier(k,cx+sx*372,cy+sy*236+(sy>0?38:16),['#9a90b2','#766c90','#4c4464']);
 front(k,W,H,P.filter(p=>p[1]>=cy+120),NIGHT);
 const v=k.createRadialGradient(cx,cy,380,cx,cy,680);v.addColorStop(0,'rgba(10,4,18,0)');v.addColorStop(1,'rgba(10,4,18,.72)');k.fillStyle=v;k.fillRect(0,0,W,H);k.restore()}
function rune(k,i){const L=[[[-4,7,-4,-7],[-4,-7,4,-1],[4,-1,-4,3]],[[0,8,0,-8],[-5,-3,0,-8],[5,-3,0,-8]],[[-4,7,0,-7],[0,-7,4,7],[-3,2,3,2]],[[-4,-7,4,7],[4,-7,-4,7]],[[0,8,0,-8],[0,-2,5,-7],[0,3,5,-2]],[[-4,7,-4,-7],[4,7,4,-7],[-4,-2,4,2]],[[0,-8,5,0],[5,0,0,8],[0,8,-5,0],[-5,0,0,-8]]][i%7];for(const [c,w] of [['rgba(20,8,20,.75)',4.4],['#ff9a4a',1.9]]){k.strokeStyle=c;k.lineWidth=w;k.lineCap='round';k.beginPath();for(const s of L){k.moveTo(s[0],s[1]);k.lineTo(s[2],s[3])}k.stroke()}}
return {ARENA,DUEL,floorA,floorD,arena,duel};
})();
window.ARENART=ARENART;
