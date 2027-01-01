// =====================================================================
// 012-tree-art (v5.117) — เจ้าของภาพต้นไม้ทั้งเกม (เจ้าของสั่ง 2027-01-01 "ต้นไม้ โมให้ผมหน่อยคับ")
//   ลายเส้นเดียวกับตัวละคร ไอคอน และชาวเมือง: เส้นขอบเข้ม ลงสีเป็นชั้น แสงมาจากซ้ายบน · วาดด้วยโค้ดล้วน ไม่มีไฟล์ภาพ
//   แต่ละแมพมีพันธุ์ของตัวเอง ไม่ใช่ต้นเดียวย้อมสี: ทุ่ง=oak · เมืองเอลโดเรีย=town · นครวารี=palm · ป่าละเมาะ=grove · ลำธาร=creek · ป่าสน=pine · ป่าหมอก=mist · ภูเขาไฟ=volcano · ถ้ำเงา=shadow · สวรรค์=heaven · บัลลังก์=throne
//   ต้นที่ตัดได้ในแมพ (treeN E F S H G) มีรอยขวานที่โคนให้รู้ว่าตัดได้ · gold=ต้นไม้ทอง
//   กรอบภาพ 80x100 หน่วยเกม โคนต้นอยู่ที่ (40,94) แผ่นจริงละเอียดกว่า Q เท่า ผู้เรียกต้องบอกขนาดปลายทางเสมอ
// =====================================================================
const TREEKIT=(()=>{
const Q=3,BW=80,BH=100,TAU=Math.PI*2,C=new Map(),S=new Map();
const rng=s=>{s=(s*2654435761>>>0)||7;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
const hs=(c,d=0)=>'hsl('+c[0]+','+c[1]+'%,'+Math.max(3,Math.min(97,c[2]+d))+'%)';
const lg=(k,x0,y0,x1,y1,...s)=>{const g=k.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const rg=(k,x,y,r,...s)=>{const g=k.createRadialGradient(x,y,0,x,y,r);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const el=(k,c,x,y,a,b,r)=>{k.fillStyle=c;k.beginPath();k.ellipse(x,y,a,b,r||0,0,TAU);k.fill()};
/* เส้นรอบพุ่มใบ: หยักเป็นลูกคลื่นเหมือนใบไม้ซ้อนกัน */
const cloud=(x,y,rx,ry,n,ph,amp)=>{const p=new Path2D();for(let i=0;i<=n;i++){const a=ph+i/n*TAU,X=x+Math.cos(a)*rx,Y=y+Math.sin(a)*ry;if(!i)p.moveTo(X,Y);else{const m=ph+(i-.5)/n*TAU;p.quadraticCurveTo(x+Math.cos(m)*rx*amp,y+Math.sin(m)*ry*amp,X,Y)}}p.closePath();return p};
const leafP=(x,y,a,l,w)=>{const c=Math.cos(a),s=Math.sin(a),p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo(x+c*l*.5-s*w,y+s*l*.5+c*w,x+c*l,y+s*l);p.quadraticCurveTo(x+c*l*.5+s*w,y+s*l*.5-c*w,x,y);return p};
const halo=(k,x,y,r,c,a=1)=>{k.save();k.globalCompositeOperation='lighter';k.globalAlpha=a;k.fillStyle=rg(k,x,y,r,'rgba('+c+',.95)','rgba('+c+',.38)','rgba('+c+',0)');k.fillRect(x-r,y-r,r*2,r*2);k.restore()};
const star=(k,x,y,r,c)=>{k.fillStyle=c;k.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.26:r;k.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}k.closePath();k.fill()};
/* เงาพื้น */
const shade=(k,x,y,sc=1)=>{k.save();k.translate(x+sc,y-sc);k.scale(28*sc,7.4*sc);k.fillStyle=rg(k,0,0,1,'rgba(0,0,0,.44)','rgba(0,0,0,.27)','rgba(0,0,0,0)');k.beginPath();k.arc(0,0,1,0,TAU);k.fill();k.restore()};
const tufts=(k,R,cols,n)=>{k.lineCap='round';for(let i=0;i<n;i++){const s=i%2?1:-1,x=40+s*(9+R()*11),y=93.5+R()*2.6;for(let j=-1;j<2;j++){k.strokeStyle=cols[(i+j+3)%cols.length];k.lineWidth=1.5;k.beginPath();k.moveTo(x+j*.9,y);k.quadraticCurveTo(x+j*1.4,y-3,x+j*3,y-4.6-R()*2);k.stroke()}}};
/* รอยแตกถ่านแดงและอักขระเรืองแสงบนลำต้น (พิกัดเทียบกลางต้น) */
const CRACK=['M-1 93L-3 86L.6 80L-1.8 72L1.6 66L0 58M-3 86L-6 82M.6 80L4.6 76M-1.8 72L-5 68M1.6 66L4.4 61M4 93L3 88L5.4 84','M2 93L.4 87L3.4 80L-.8 73L1.4 65L-1 57M.4 87L-4 84L-5.4 79M3.4 80L6 77M-.8 73L-4.4 70M1.4 65L4.6 62','M-3 93L-1 85L-4 78L1 71L-1.4 63L1 56M-1 85L3.4 82L5.6 84M1 71L5 68L5.6 63M-4 78L-6.4 75'],
 RUNE={leaf:'M0 9L0 -8M0 -2L-3.6 -6.4M0 -2L3.6 -6.4M0 4L-3 .6M0 4L3 .6',moon:'M2.6 -7.4Q-4 -4.6 -2.6 1.6Q-1.4 5 2.8 5.2Q-.6 2 0 -2Q.4 -5.4 2.6 -7.4ZM0 8.4L.01 8.4',sun:'M0 -3.2A2.6 2.6 0 1 0 .01 -3.2M0 -7.6L0 -5.6M0 4.4L0 6.4M-4.6 -.6L-3.6 -.6M3.6 -.6L4.6 -.6M-3.2 -4.4L-2.6 -3.6M3.2 -4.4L2.6 -3.6'};
/* ---------- ลำต้น ---------- */
function trunk(k,R,o){const t=o.tk||{},w=t.w||6,y0=t.y||50,b=94,L=t.lean||0,c=t.c||[[28,42,17],[28,44,32],[32,48,48],[36,52,62]],ink=t.ink||o.ink,rt=t.root==null?8:t.root;
 const p=new Path2D(),x=40,tx=x+L;p.moveTo(tx-w*.72,y0);p.bezierCurveTo(tx-w*.8+(t.bend||0),y0+14,x-w*.95,b-24,x-w*.98,b-13);p.quadraticCurveTo(x-w-1,b-4,x-w-rt,b-.6);p.quadraticCurveTo(x-w-rt*.3,b+1.6,x-w*.55,b-1.4);p.quadraticCurveTo(x-w*.1,b+3.4,x+w*.5,b-1);p.quadraticCurveTo(x+w+rt*.35,b+2,x+w+rt,b-.2);p.quadraticCurveTo(x+w+1,b-4.4,x+w*.98,b-13);p.bezierCurveTo(x+w*.95,b-24,tx+w*.8+(t.bend||0),y0+14,tx+w*.72,y0);p.closePath();
 k.lineJoin=k.lineCap='round';
 /* กิ่งใหญ่แยกเข้าพุ่ม */
 for(const [ax,ay,bx,by,bw] of t.br||[]){k.strokeStyle=ink;k.lineWidth=bw+3;k.beginPath();k.moveTo(ax,ay);k.quadraticCurveTo((ax+bx)/2,ay-2,bx,by);k.stroke();k.strokeStyle=hs(c[1]);k.lineWidth=bw;k.beginPath();k.moveTo(ax,ay);k.quadraticCurveTo((ax+bx)/2,ay-2,bx,by);k.stroke();k.strokeStyle=hs(c[2],4);k.lineWidth=bw*.35;k.beginPath();k.moveTo(ax-bw*.1,ay-bw*.24);k.quadraticCurveTo((ax+bx)/2,ay-2-bw*.24,bx,by);k.stroke()}
 k.strokeStyle=ink;k.lineWidth=3.2;k.stroke(p);k.fillStyle=lg(k,x-w-2,0,x+w+2,0,hs(c[1]),hs(c[3]),hs(c[2]),hs(c[1]),hs(c[0]));k.fill(p);
 k.save();k.clip(p);
 if(t.kind==='birch'){for(let i=0;i<9;i++){const y=y0+6+i*4.9+R()*2,s=R()<.5,l=3+R()*4.6;k.fillStyle='#2c2a33';k.beginPath();k.ellipse(s?x-w+l*.3:x+w-l*.4,y,l*.72,.85+R()*.5,0,0,TAU);k.fill()}k.fillStyle='rgba(60,70,110,.22)';k.fillRect(x+w*.35,y0,w,60)}
 else{/* ลายเปลือกไม้ */k.strokeStyle=hs(c[0],-2);k.globalAlpha=.62;k.lineWidth=1.1;for(let i=0;i<5;i++){const q=x-w*.7+i*w*.36+R()*1.2,a=y0+8+R()*12;k.beginPath();k.moveTo(q+L*.5,a);k.bezierCurveTo(q+(R()-.5)*3,a+10,q+(R()-.5)*3,b-16,q+(i-2)*1.1,b-3-R()*5);k.stroke()}k.globalAlpha=.55;k.strokeStyle=hs(c[3],8);k.lineWidth=.9;for(let i=0;i<3;i++){const q=x-w*.66+i*w*.3,a=y0+12+R()*10;k.beginPath();k.moveTo(q,a);k.quadraticCurveTo(q-.6,a+9,q+(i-1),a+15+R()*6);k.stroke()}k.globalAlpha=1;
  if(t.hole){el(k,hs(c[0],-7),x+w*.12,72,w*.36,w*.52);k.strokeStyle=hs(c[3]);k.lineWidth=.9;k.beginPath();k.ellipse(x+w*.12,72,w*.44,w*.6,0,2.2,5);k.stroke()}}
 /* เงาพุ่มใบตกลงบนลำต้น */if(!t.bare){k.fillStyle=lg(k,0,y0,0,y0+24,'rgba(8,10,24,.72)','rgba(8,10,24,0)');k.fillRect(0,y0-2,80,28)}
 if(t.glow){const g=new Path2D(t.rune?RUNE[t.rune]:CRACK[t.crack||0]);k.save();k.translate(x+(t.cut?-w*.34:0),t.cut?66:0);k.lineJoin='round';k.globalCompositeOperation='lighter';for(const [lw,a] of [[6,.14],[3.4,.3]]){k.strokeStyle='rgba('+t.glow+','+a+')';k.lineWidth=lw;k.stroke(g)}k.globalCompositeOperation='source-over';k.strokeStyle='rgb('+t.glow+')';k.lineWidth=1.7;k.stroke(g);k.strokeStyle='rgba(255,250,220,.9)';k.lineWidth=.7;k.stroke(g);k.restore()}
 if(t.moss){k.fillStyle=t.moss;k.beginPath();k.moveTo(x-w-9,b+2);k.quadraticCurveTo(x-w-3,b-9,x-w*.5,b-7);k.quadraticCurveTo(x-w*.1,b-4,x+w*.5,b-8);k.quadraticCurveTo(x+w+4,b-7,x+w+9,b+2);k.closePath();k.globalAlpha=.78;k.fill();k.globalAlpha=1}
 k.restore();
 /* รอยขวานบากเข้าเนื้อไม้: บอกว่าต้นนี้ตัดได้ */
 if(t.cut){const y=79,e=x+w+5,wedge=(a,b,c)=>{k.beginPath();k.moveTo(e,y-a*1.5);k.lineTo(x-w*.3+c,y+.4);k.lineTo(e,y+b*1.5);k.closePath()};k.save();k.clip(p);k.fillStyle=ink;wedge(6.6,5.8,-1.2);k.fill();k.fillStyle=t.cut[1];wedge(5.2,4.4,.9);k.fill();k.fillStyle=t.cut[0];k.beginPath();k.moveTo(e,y+.4);k.lineTo(x-w*.3+.9,y+.4);k.lineTo(e,y+6.6);k.closePath();k.fill();k.restore();k.save();k.globalCompositeOperation='destination-out';wedge(2.9,2.1,w*.95);k.fill();k.restore();k.strokeStyle=ink;k.lineWidth=1.3;k.beginPath();k.moveTo(x+w*1.06,y-3.3);k.lineTo(x+w*.66,y+.3);k.lineTo(x+w*1.06,y+2.6);k.stroke()}}
/* ---------- พุ่มใบ 1 ก้อน: 4 น้ำหนักสีเป็นชั้น ---------- */
function ball(k,R,x,y,rx,ry,o,u){const P=o.leaf,lf=o.lf||1,m=lf>1?9:5,n=Math.max(7,Math.round((rx+ry)/(o.bump||3.3))),ph=R()*TAU,d=(u-.5)*(o.sh||13),A=cloud(x,y,rx,ry,n,ph,1.22);
 k.fillStyle=hs(P[0],d);k.fill(A);k.save();k.clip(A);
 k.fillStyle=hs(P[1],d);k.fill(cloud(x-rx*.08,y-ry*.17,rx*.95,ry*.86,n,ph+.35,1.2));
 k.fillStyle=hs(P[2],d);k.fill(cloud(x-rx*.17,y-ry*.37,rx*.72,ry*.56,Math.max(6,n-2),ph+.8,1.24));
 k.fillStyle=hs(P[3],d*.6);for(let i=0;i<m;i++){const a=-2.75+i*2.2/m+R()*.22,q=.5+R()*.24;k.fill(leafP(x-rx*.12+Math.cos(a)*rx*q,y-ry*.16+Math.sin(a)*ry*q,a+1.35+R()*.4,(3.6+R()*1.6)*lf,1.25*lf))}
 k.fillStyle=hs(P[0],d-4);k.globalAlpha=.6;for(let i=0;i<m-1;i++){const a=.25+i*2.5/(m-1)+R()*.3,q=.5+R()*.24;k.fill(leafP(x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q,a+1.2,(3.8+R()*1.5)*lf,1.3*lf))}
 k.restore();k.strokeStyle=o.ln||o.ink;k.globalAlpha=.5;k.lineWidth=lf;k.stroke(A);k.globalAlpha=1}
function canopy(k,R,o){const L=o.lobes.map(l=>l.slice());k.lineJoin='round';k.strokeStyle=o.ink;k.fillStyle=o.ink;
 const e=1.7*(o.lf?1.5:1),P=L.map(([x,y,rx,ry])=>cloud(x,y,rx+e,ry+e,Math.max(7,Math.round((rx+ry)/(o.bump||3.3))),.4,1.2));for(const p of P)k.fill(p);
 /* ใบที่ยื่นพ้นพุ่ม */
 if(o.edge!==0)for(let i=0;i<(o.edge||12);i++){const [x,y,rx,ry]=L[Math.floor(R()*L.length)],a=R()*TAU,X=x+Math.cos(a)*rx,Y=y+Math.sin(a)*ry;if(Math.hypot((X-o.cx)/1.1,Y-o.cy)<o.cr)continue;const p=leafP(X,Y,a+(R()-.5)*.9,6.4*(o.lf||1),2.3*(o.lf||1));k.lineWidth=2.2;k.strokeStyle=o.ink;k.stroke(p);k.fillStyle=hs(o.leaf[Y<o.cy?2:1]);k.fill(p)}
 const ys=L.map(l=>l[1]),a=Math.min(...ys),b=Math.max(...ys);L.sort((m,n)=>(m[4]||0)-(n[4]||0)||m[1]-n[1]);for(const [x,y,rx,ry] of L)ball(k,R,x,y,rx,ry,o,1-(y-a)/Math.max(1,b-a))}
/* ของประดับบนพุ่ม */
function deco(k,R,o){const L=o.lobes,pick=()=>{const [x,y,rx,ry]=L[Math.floor(R()*L.length)],a=R()*TAU,q=Math.sqrt(R())*.74;return[x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q]};
 if(o.fruit)for(let i=0;i<o.fruit.n;i++){const [x,y]=pick(),r=o.fruit.r||2.7;el(k,o.ink,x,y,r+1.15,r+1.15);el(k,o.fruit.c[1],x,y,r,r);el(k,o.fruit.c[0],x-r*.16,y-r*.18,r*.72,r*.72);el(k,'rgba(255,255,255,.85)',x-r*.36,y-r*.4,r*.24,r*.24);k.strokeStyle=o.ink;k.lineWidth=.9;k.beginPath();k.moveTo(x,y-r);k.lineTo(x+1,y-r-1.8);k.stroke()}
 if(o.bloom)for(let i=0;i<o.bloom.n;i++){const [x,y]=pick(),r=o.bloom.r||1.5,c=o.bloom.c[i%o.bloom.c.length];el(k,o.ink,x,y+.5,r*2.1,r*2);for(let j=0;j<5;j++)el(k,c,x+Math.cos(j*1.257-1.57)*r,y+Math.sin(j*1.257-1.57)*r,r*.82,r*.82);el(k,o.bloom.m||'#ffe27a',x,y,r*.62,r*.62)}
 if(o.orb)for(let i=0;i<o.orb.n;i++){const [x,y]=pick(),r=1.5+R()*1.1;halo(k,x,y,r*3.7,o.orb.g,.55);el(k,o.orb.c,x,y,r,r);el(k,'#fff',x-r*.25,y-r*.3,r*.45,r*.45)}
 if(o.spark)for(let i=0;i<o.spark;i++){const [x,y]=pick();star(k,x,y,2.2+R()*2,'rgba(255,255,255,.92)')}}
/* เถาวัลย์ห้อย */
function vines(k,R,o){for(const [x,y,l,c] of o.vine||[]){k.lineCap='round';k.strokeStyle=o.ink;k.lineWidth=2.6;k.beginPath();k.moveTo(x,y);k.quadraticCurveTo(x+(R()-.5)*3,y+l*.5,x+(R()-.5)*3.4,y+l);k.stroke();k.strokeStyle=hs(c||o.leaf[1],4);k.lineWidth=1.1;k.stroke();for(let i=0;i<l/3.2;i++){const s=i%2?1:-1,Y=y+2+i*3.2;k.fillStyle=hs(c||o.leaf[i%3?2:1]);k.fill(leafP(x,Y,s>0?.7:2.4,3.7,1.35))}if(o.vineTip){halo(k,x,y+l+1,6,o.vineTip,.8);el(k,'#fff',x,y+l+1,1.1,1.1)}}}
const shrooms=(k,L,c,g)=>{for(const [x,y,s] of L){if(g)halo(k,x,y-4*s,9*s,g,.55);k.fillStyle='#1a1420';k.fillRect(x-1.9*s,y-4*s,3.8*s,4.8*s);k.fillStyle='#f4ecd8';k.fillRect(x-1.1*s,y-4*s,2.2*s,4*s);k.fillStyle='#1a1420';k.beginPath();k.ellipse(x,y-3.6*s,5*s,4.6*s,0,Math.PI,0);k.closePath();k.fill();k.fillStyle=c[1];k.beginPath();k.ellipse(x,y-4*s,4*s,3.6*s,0,Math.PI,0);k.closePath();k.fill();k.fillStyle=c[0];k.beginPath();k.ellipse(x-.5*s,y-4.3*s,2.9*s,2.5*s,0,Math.PI,0);k.closePath();k.fill();el(k,'#fff',x-1.4*s,y-5.6*s,.7*s,.6*s);el(k,'#fff',x+1.2*s,y-5.4*s,.55*s,.5*s)}};
/* ---------- ทรงพุ่มกว้าง ---------- */
function broad(k,R,o){o.cx=40;o.cy=34;o.cr=o.cr||20;if(o.behind)o.behind(k,R);trunk(k,R,o);canopy(k,R,o);vines(k,R,o);deco(k,R,o);if(o.after)o.after(k,R);if(o.grass)tufts(k,R,o.grass,o.gn||5)}
/* ---------- สน: ชั้นกิ่งปลายแหลม ---------- */
function pine(k,R,o){trunk(k,R,o);const P=o.leaf,N=o.tier,top=o.top||2,bot=o.bot||78,ink=o.ink;const T=[];for(let i=0;i<N;i++){const f=i/(N-1),w=o.w0+(o.w1-o.w0)*Math.pow(f,.92),yb=top+18+(bot-top-18)*f,yt=i?yb-(bot-top)/N*1.5-5:top;T.push([w,yt,yb])}
 const tier=([w,yt,yb],e)=>{const n=7,p=new Path2D(),x=40+(o.lean||0)*(1-yb/90);p.moveTo(x,yt-e);p.quadraticCurveTo(x-w*.34,yb-10,x-w-e,yb-1.4+e*.4);for(let i=1;i<=n;i++){const u=i/n,X=x-w+2*w*u,dip=Math.sin(u*Math.PI)*4.4,mx=x-w+2*w*(u-.5/n);p.quadraticCurveTo(mx-.6,yb+5.6+dip+e,X+(i===n?e:0),yb-1.4+dip*(i===n?0:.86)+e*.4)}p.quadraticCurveTo(x+w*.34,yb-10,x,yt-e);p.closePath();return p};
 k.fillStyle=ink;for(const t of T)k.fill(tier(t,1.9));
 for(let i=N-1;i>=0;i--){const t=T[i],[w,yt,yb]=t,x=40+(o.lean||0)*(1-yb/90),d=(1-i/(N-1)-.5)*9,p=tier(t,0);k.fillStyle=lg(k,x-w,0,x+w,0,hs(P[2],d),hs(P[1],d),hs(P[0],d));k.fill(p);k.save();k.clip(p);
  /* ด้านโดนแสง */k.fillStyle=hs(P[2],d+4);k.beginPath();k.moveTo(x-1,yt);k.quadraticCurveTo(x-w*.3,yb-9,x-w,yb+1);for(let j=0;j<4;j++){const X=x-w+(w*.86)*(j+1)/4;k.quadraticCurveTo(X-w*.13,yb+1+j*1.4,X,yb-4-j*1.1)}k.quadraticCurveTo(x-w*.06,yb-14,x-1,yt);k.fill();
  k.lineCap='round';k.lineWidth=1.25;for(let j=0;j<7;j++){const u=(j+.5)/7,X=x-w*.86+w*1.72*u,l=5+R()*4;k.strokeStyle=u<.45?hs(P[3],d):u<.7?hs(P[2],d):hs(P[1],d+3);k.beginPath();k.moveTo(x+(X-x)*.62,yb-8-R()*4-(1-Math.abs(u-.5)*2)*5);k.lineTo(X,yb-1+Math.sin(u*3.14)*2.6);k.stroke()}
  /* เงาที่ชั้นบนทับลงมา */if(i){const q=T[i-1];k.fillStyle=hs(P[0],-6);k.globalAlpha=.5;k.beginPath();k.ellipse(x+1.4,q[2]+4,q[0]*.84,6,0,0,TAU);k.fill();k.globalAlpha=1}
  if(o.snow){k.fillStyle=o.snow;k.globalAlpha=.92;k.beginPath();k.moveTo(x-w*.98,yb-.6);k.quadraticCurveTo(x-w*.44,yb-9,x-w*.12,yb-13);k.quadraticCurveTo(x-w*.3,yb-5,x-w*.5,yb-3.4);k.quadraticCurveTo(x-w*.7,yb+1,x-w*.98,yb-.6);k.fill();k.globalAlpha=1}
  k.restore();k.strokeStyle=ink;k.globalAlpha=.42;k.lineWidth=.9;k.stroke(p);k.globalAlpha=1}
 if(o.cone)for(const [x,y] of o.cone){el(k,ink,x,y,2.7,3.5);el(k,'#8a5426',x,y,1.8,2.6);k.strokeStyle='#d09a58';k.lineWidth=.7;k.beginPath();k.moveTo(x-1.5,y-.8);k.lineTo(x+1.2,y-.2);k.moveTo(x-1.5,y+.8);k.lineTo(x+1.2,y+1.3);k.stroke()}
 if(o.orb){for(const [x,y] of o.orb.at){halo(k,x,y,7,o.orb.g,.75);el(k,'#fff',x,y,1.2,1.2)}}
 if(o.grass)tufts(k,R,o.grass,o.gn||4)}
/* ---------- หลิว: สายใบห้อยลงมาเป็นม่าน ---------- */
function willow(k,R,o){o.cx=40;o.cy=26;o.cr=99;const P=o.leaf;
 const strand=(x,y,l,out,dk)=>{const L=[],n=Math.round(l/3.5);for(let i=0;i<=n;i++){const u=i/n,X=x+out*Math.sin(u*1.7)*1.05+Math.sin(u*5+x)*.8,Y=y+l*u,s=i%2?1:-1;L.push([leafP(X,Y,1.57-s*(.62-u*.3)+(out>0?-.1:.1),7.4-u*2.6,2.1-u*.7),u,s])}return{L,dk,x}};
 const ink=A=>{k.strokeStyle=o.ink;k.fillStyle=o.ink;k.lineWidth=2.9;k.lineJoin='round';for(const a of A)for(const [p] of a.L)k.stroke(p)},fill=A=>{for(const a of A)for(const [p,u,s] of a.L){const lit=a.x<34?3:a.x>58?-4:0;k.fillStyle=hs(a.dk?P[0]:P[s<0?2:1],(a.dk?2:lit)+(1-u)*-5+(u>.8?6:0));k.fill(p)}};
 const B=[],F=[];for(let i=0;i<11;i++){const u=i/10;B.push(strand(14+u*52,28,33+R()*9-(1-Math.abs(u-.5)*2)*9,(u-.5)*6,1))}
 for(let i=0;i<17;i++){const u=i/16,d=Math.abs(u-.5)*2;if(d<.24)continue;F.push(strand(11+u*58,26+d*3,(d<.45?22:30)+d*12+R()*9,(u-.5)*7,0))}
 ink(B);fill(B);trunk(k,R,o);ink(F);fill(F);canopy(k,R,o);vines(k,R,o);deco(k,R,o);if(o.grass)tufts(k,R,o.grass,5)}
/* ---------- ต้นไหม้/ต้นเปลือย ---------- */
function bare(k,R,o){const G=[],grow=(x,y,a,l,w,d)=>{const x2=x+Math.cos(a)*l*1.02,y2=y+Math.sin(a)*l*.94,mx=(x+x2)/2+(R()-.5)*l*.34,my=(y+y2)/2+(R()-.5)*3;G.push([x,y,mx,my,x2,y2,w,d]);if(d>3||l<6)return;const n=d<1?3:2;for(let i=0;i<n;i++){const s=n===3?i-1:i?.62:-.62;grow(x2,y2,a+s*(.66+R()*.3)+(R()-.5)*.24,l*(.7+R()*.12),w*.64,d+1)}};
 const t=Object.assign({w:6.4,y:56,root:10},o.tk);o.tk=t;grow(40+(t.lean||0),62,-Math.PI/2+(o.tilt||0),o.len||18.5,t.w*1.35,0);
 k.lineCap=k.lineJoin='round';const line=(s,w)=>{k.lineWidth=w;k.beginPath();k.moveTo(s[0],s[1]);k.quadraticCurveTo(s[2],s[3],s[4],s[5]);k.stroke()};
 t.bare=1;k.strokeStyle=o.ink;for(const s of G)line(s,s[6]+2.9);trunk(k,R,o);const c=t.c||[[14,26,10],[14,26,19],[16,24,30],[18,22,42]];for(const s of G){if(s[7])k.strokeStyle=hs(c[1],-s[7]);else{const h=s[6]/2;k.strokeStyle=lg(k,s[0]-h,0,s[0]+h,0,hs(c[1]),hs(c[3]),hs(c[2]),hs(c[1]),hs(c[0]))}line(s,s[6])}
 k.save();k.translate(-.6,-.6);for(const s of G){if(s[6]<1.6||!s[7])continue;k.strokeStyle=hs(c[2],3);line(s,s[6]*.34)}k.restore();
 if(o.ember){k.globalCompositeOperation='lighter';for(const s of G){if(s[7]<1||R()<.25)continue;k.strokeStyle='rgba('+o.ember+',.34)';line(s,Math.max(2.2,s[6]*.95));k.strokeStyle='rgba(255,214,120,.9)';line(s,Math.max(.7,s[6]*.26))}k.globalCompositeOperation='source-over';for(const s of G)if(s[7]>=3&&R()<.7){halo(k,s[4],s[5],6.5,o.ember,.75);el(k,'#fff3c0',s[4],s[5],1,1)}}
 if(o.tip)for(const s of G)if(s[7]>=3)o.tip(k,R,s[4],s[5],Math.atan2(s[5]-s[1],s[4]-s[0]));if(o.after)o.after(k,R);if(o.grass)tufts(k,R,o.grass,4)}
/* ---------- ต้นคริสตัล ---------- */
function gem(k,x,y,a,w,h,c,ink){k.save();k.translate(x,y);k.rotate(a);const p=new Path2D('M0 '+h*.16+'L'+-w+' '+-h*.3+'L'+-w*.5+' '+-h*.82+'L0 '+-h+'L'+w*.56+' '+-h*.78+'L'+w+' '+-h*.26+'Z');k.lineJoin='round';k.strokeStyle=ink;k.lineWidth=3;k.stroke(p);k.fillStyle=lg(k,-w,0,w,0,c[0],c[1],c[2]);k.fill(p);k.fillStyle='rgba(255,255,255,.5)';k.beginPath();k.moveTo(-w*.8,-h*.32);k.lineTo(-w*.42,-h*.76);k.lineTo(-w*.12,-h*.7);k.lineTo(-w*.3,-h*.1);k.closePath();k.fill();k.fillStyle='rgba(20,0,50,.26)';k.beginPath();k.moveTo(w*.22,-h*.7);k.lineTo(w*.52,-h*.74);k.lineTo(w*.94,-h*.26);k.lineTo(w*.1,h*.08);k.closePath();k.fill();k.restore()}
function crystal(k,R,o){trunk(k,R,o);for(const [x,y,a,w,h,c] of o.gems)gem(k,x,y,a,w,h,o.cols[c||0],o.ink);halo(k,38,34,30,o.glow,.34);for(let i=0;i<5;i++){const g=o.gems[Math.floor(R()*o.gems.length)];star(k,g[0]+(R()-.5)*8,g[1]-g[4]*.5*R()-4,2.6+R()*2.2,'rgba(255,255,255,.95)')}if(o.after)o.after(k,R)}
/* ---------- มะพร้าว ---------- */
function palm(k,R,o){const P=o.leaf,ink=o.ink,[tx,ty]=o.head,b=[o.foot||38,93],mx=(tx+b[0])/2+(o.bow||0),my=(ty+b[1])/2;k.lineCap=k.lineJoin='round';
 const at=u=>{const v=1-u;return[v*v*b[0]+2*v*u*mx+u*u*tx,v*v*b[1]+2*v*u*my+u*u*ty]},fr=(a,l,dr,w)=>{const c=Math.cos(a),s=Math.sin(a),q=u=>[tx+c*l*u,ty+s*l*u-Math.sin(u*Math.PI)*l*.16*(1-Math.abs(s)*.5)+dr*u*u],up=[],lo=[],n=9;for(let i=0;i<=n;i++){const u=i/n,[x,y]=q(u),[x2,y2]=q(Math.min(1,u+.04)),[x1,y1]=q(Math.max(0,u-.04)),L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L,f=c<0?-1:1,W=Math.sin(Math.PI*Math.min(1,u*.86+.12))*w;up.push([x-nx*f*W*.5,y-ny*f*W*.5]);lo.push([x+nx*f*W,y+ny*f*W,x,y])}
  const p=new Path2D();p.moveTo(tx,ty);for(const [x,y] of up)p.lineTo(x,y);for(let i=n;i>0;i--){const [x,y,cx,cy]=lo[i],[a2,b2,c2,d2]=lo[i-1];p.lineTo(x+(x-cx)*.25,y+(y-cy)*.25);p.lineTo((cx+c2)/2+(a2-c2)*.34,(cy+d2)/2+(b2-d2)*.34)}p.closePath();return[p,q,c]};
 const B=o.fr.filter(f=>f[4]).map(f=>fr(...f)),F=o.fr.filter(f=>!f[4]).map(f=>fr(...f)),put=(A,d)=>{k.strokeStyle=ink;k.lineWidth=3;for(const [p] of A)k.stroke(p);for(const [p,q,c] of A){k.fillStyle=lg(k,tx+(c<0?-26:-4),ty-14,tx+(c<0?4:30),ty+16,hs(P[c<0?3:2],d-4),hs(P[c<0?2:1],d),hs(P[c<0?1:0],d));k.fill(p);k.strokeStyle=hs(P[3],d+4);k.lineWidth=.9;k.beginPath();for(let i=0;i<=8;i++){const [x,y]=q(i/8.6);i?k.lineTo(x,y):k.moveTo(x,y)}k.stroke()}};
 put(B,-7);
 el(k,ink,b[0],b[1],8.4,3);k.lineCap='butt';k.strokeStyle=ink;for(let i=0;i<=22;i++){const [x,y]=at(i/22),[x2,y2]=at(Math.min(1,i/22+.06));k.lineWidth=(6.2-2.4*i/22)*1.5+3;k.beginPath();k.moveTo(x,y);k.lineTo(x2,y2);k.stroke()}
 const N=13;for(let i=0;i<N;i++){const u=i/N,[x,y]=at(u),[x2,y2]=at((i+1)/N),w=(6.2-2.4*u)*.82;k.fillStyle=lg(k,x-w,0,x+w,0,'#8a5a30','#e0b078','#b8814a','#6a4020');k.beginPath();k.moveTo(x-w*1.12,y);k.lineTo(x2-w*.86,y2);k.lineTo(x2+w*.86,y2);k.lineTo(x+w*1.12,y);k.quadraticCurveTo(x,y+2,x-w*1.12,y);k.fill();k.strokeStyle='rgba(50,24,8,.6)';k.lineWidth=.9;k.beginPath();k.moveTo(x-w*1.1,y);k.quadraticCurveTo(x,y+2,x+w*1.1,y);k.stroke()}
 el(k,'#8a5a30',b[0],b[1]-.2,6.6,1.9);k.lineCap='round';put(F,0);for(const [x,y] of [[-4,4.6],[3.6,5.4],[-.2,7.6]]){el(k,ink,tx+x,ty+y,4.3,4.3);el(k,'#7a4a22',tx+x,ty+y,3.1,3.1);el(k,'#b8783c',tx+x-.8,ty+y-.9,1.7,1.5)}if(o.grass)tufts(k,R,o.grass,5)}
/* ---------- ต้นไม้ยักษ์พันปี (กรอบ 240x290 โคนอยู่ที่ 120,280) ---------- */
function giant(k){const R=rng(77),O='#1a0e06',leaf=G([136,56,15],[122,52,28],[98,58,43],[72,86,64]);k.lineJoin=k.lineCap='round';const P2=(d,f,w)=>{const p=new Path2D(d);k.lineWidth=w*2;k.strokeStyle=O;k.stroke(p);k.fillStyle=f;k.fill(p);return p};
 /* ม่านใบหลังลำต้น */canopy(k,R,{leaf:leaf.map(c=>[c[0]+6,c[1],c[2]*.72]),ink:'#0b1e10',lobes:[[60,128,36,24],[180,128,36,24],[120,132,44,24]],cx:120,cy:90,cr:999,edge:0,bump:7,lf:2.1});
 const T0=P2('M90 284C66 287 40 284 24 274C46 273 66 260 77 240Q84 200 82 130L158 130Q156 200 163 240C174 260 194 273 216 274C200 284 174 287 150 284C140 291 100 291 90 284Z',lg(k,70,0,172,0,'#4a2a14','#b57a44','#d8a264','#8e5a2c','#3c2110'),3.2);
 k.save();k.clip(T0);k.strokeStyle='rgba(44,22,8,.62)';k.lineWidth=2.2;for(const d of ['M96 138Q92 190 80 256','M108 136Q108 176 98 268','M136 136Q138 190 146 268','M149 138Q148 196 162 254','M120 226Q119 254 122 282'])k.stroke(new Path2D(d));k.strokeStyle='rgba(255,224,160,.5)';k.lineWidth=1.6;for(const d of ['M91 150Q88 196 77 246','M103 150Q102 190 94 250','M131 250Q134 264 140 276'])k.stroke(new Path2D(d));
 k.fillStyle=lg(k,0,128,0,178,'rgba(6,12,10,.78)','rgba(6,12,10,0)');k.fillRect(60,126,120,56);k.fillStyle='#4f8f38';k.beginPath();k.moveTo(20,290);k.lineTo(26,268);k.quadraticCurveTo(56,272,76,250);k.quadraticCurveTo(90,262,98,256);k.quadraticCurveTo(112,274,124,264);k.quadraticCurveTo(140,272,148,256);k.quadraticCurveTo(160,262,166,252);k.quadraticCurveTo(184,272,216,268);k.lineTo(222,290);k.closePath();k.globalAlpha=.85;k.fill();k.fillStyle='#86c24e';k.globalAlpha=.9;k.beginPath();for(const [x,y,w] of [[50,272,15],[90,264,11],[126,271,12],[156,262,10],[190,273,15]])k.ellipse(x,y,w,3.4,0,0,TAU);k.fill();k.restore();
 /* หน้าต้นไม้เฒ่า: ตาเรืองแสง คิ้วหนา หนวดมอส */
 for(const q of [-1,1]){k.fillStyle=O;k.beginPath();k.ellipse(120+q*18,196,10.6,8,q*.2,0,TAU);k.fill();halo(k,120+q*18,196,15,'255,206,90',.5);k.fillStyle=lg(k,0,189,0,203,'#fffde0','#ffd25a','#f08a1a');k.beginPath();k.ellipse(120+q*18,196.6,7,5.1,q*.2,0,TAU);k.fill();k.fillStyle='#4a1c04';k.beginPath();k.ellipse(120+q*17,197,2,3.4,0,0,TAU);k.fill();P2('M'+(120+q*33)+' 186Q'+(120+q*20)+' 174 '+(120+q*6)+' 186Q'+(120+q*20)+' 184 '+(120+q*33)+' 191Z','#7ab84a',1.7)}
 P2('M112 203Q106 218 113 220Q120 224 127 220Q134 218 128 203Q120 199 112 203Z',lg(k,108,0,132,0,'#d8a264','#8e5a2c'),1.7);P2('M98 226Q120 242 142 226Q138 244 120 245Q102 244 98 226Z','#2a1006',1.6);P2('M104 230L109 236L114 233L113 230.6ZM136 230L131 236L126 233L127 230.6Z','#fff4d8',.7);
 P2('M92 222Q104 216 119 222Q110 236 96 254Q97 238 92 222ZM148 222Q136 216 121 222Q130 236 144 254Q143 238 148 222Z',lg(k,0,218,0,254,'#a4d862','#4f8f38'),1.7);
 const o={leaf,ink:'#0b1e10',lobes:[[120,36,50,30],[74,54,40,27],[166,54,40,27],[38,84,32,24],[202,84,32,24],[120,76,52,32],[70,100,38,26],[170,100,38,26],[120,116,42,24]],cx:120,cy:76,cr:52,edge:34,bump:7,lf:2.1,sh:15};canopy(k,R,o);
 for(const [x,y,l] of [[34,106,30],[56,122,22],[186,122,24],[208,106,32]]){k.strokeStyle='#0b1e10';k.lineWidth=4.4;k.beginPath();k.moveTo(x,y);k.quadraticCurveTo(x+3,y+l*.5,x,y+l);k.stroke();for(let i=0;i<l/5;i++){k.fillStyle=hs(leaf[i%2?2:1]);k.fill(leafP(x+1,y+2+i*5,i%2?.6:2.5,7.5,2.6))}halo(k,x,y+l+3,13,'255,220,110',.7);el(k,'#3a2404',x,y+l+3,5,5);el(k,'#ffd23a',x,y+l+3,3.7,3.7);el(k,'#fffbe0',x-1,y+l+2,1.4,1.4)}
 for(const [x,y] of [[88,40],[140,34],[60,72],[108,74],[158,78],[190,76],[84,104],[132,108],[172,106],[40,90]]){halo(k,x,y,17,'255,214,90',.45);el(k,'#3a2404',x,y,8.6,8.6);k.fillStyle=rg(k,x-2.4,y-2.8,10,'#fffbe0','#ffd23a','#c87a08');k.beginPath();k.arc(x,y,6.7,0,TAU);k.fill();k.strokeStyle='#3a2404';k.lineWidth=2;k.beginPath();k.moveTo(x,y-7.4);k.lineTo(x+2,y-12);k.stroke()}
 shrooms(k,[[40,280,2.1],[58,285,1.4],[196,281,1.9]],['#ff9a7a','#d8402c'])}
/* ---------- ทรงพุ่ม ---------- */
const DOME=[[40,20,19,15],[24,28,15,12.5],[57,28,15,12.5],[40,33,20,15],[17,41,12.5,10.5],[63,41,12.5,10.5],[31,46,14.5,11],[50,46,14.5,11]],
 TALL=[[40,15,14.5,12.5],[29,25,14,12],[52,25,14,12],[40,31,16.5,13],[22,38,13,11],[58,38,13,11],[33,46,14.5,11],[49,47,14,10.5]],
 WIDE=[[40,22,17,12.5],[22,28,14.5,11.5],[59,27,14.5,11.5],[13.4,39,9.8,9],[66.6,38,9.8,9],[28,39,15,11.5],[52,39,15,11.5],[40,46,15,10]],
 BALL=[[40,22,20,16],[25,33,15.5,14],[55,33,15.5,14],[40,42,20,14]],
 UMB=[[40,16,20,11.5],[20,22,15,10],[61,22,15,10],[11.4,31,8,7],[68.6,31,8,7],[30,31,15,10.5],[52,31,15,10.5],[41,36,13,8.6]],
 PUFF=[[40,18,17.5,15],[20,32,14.5,12.5],[60,31,14.5,12.5],[40,35,18,14],[27,45,13,10],[53,45,13,10]];
const G=(a,b,c,d)=>[a,b,c,d],GRASS=['#2f7a34','#58a83e','#8ed052'],DRY=['#241814','#3a2620','#5a3626'],VIO=['#2c2050','#4c3a86','#7a62c8'],WHT=['#b8c4e0','#e2eaf8','#ffffff'],MAG=['#3c1c56','#7a3a98','#c86ad0'];
const WOOD=[[24,44,15],[26,46,30],[30,50,45],[34,56,60]],PALE=[[30,24,30],[34,28,46],[38,34,64],[42,46,78]],WHITE=[[228,18,44],[224,22,68],[220,34,86],[216,40,95]],BIRCH=[[226,12,52],[40,12,74],[44,20,90],[48,30,96]],DARKV=[[262,34,11],[264,32,21],[266,32,33],[268,36,48]],COAL=[[14,26,7],[14,26,15],[16,22,25],[18,22,38]],GOLDW=[[34,64,22],[38,72,38],[44,86,54],[50,96,72]];
const gr=G([142,54,18],[126,48,30],[100,54,43],[74,76,62]);
const SP={
 /* ทุ่งหญ้าและเมือง */
 oak:[{f:broad,ink:'#0d2415',leaf:gr,lobes:DOME,tk:{w:6.4,y:48,c:WOOD,hole:1,br:[[38,62,26,50,4],[43,60,55,50,4]]},grass:GRASS},
  {f:broad,ink:'#0d2417',leaf:G([150,50,17],[140,44,29],[118,46,42],[88,66,60]),lobes:TALL,tk:{w:5.8,y:50,c:WOOD,br:[[41,64,54,51,3.6]]},grass:GRASS,bloom:{n:9,c:['#ffffff','#fff2f6'],r:1.5}},
  {f:broad,ink:'#14240e',leaf:G([124,54,19],[104,52,31],[84,58,44],[64,82,63]),lobes:WIDE,tk:{w:7,y:47,c:WOOD,br:[[37,61,24,48,4.4],[44,60,59,48,4.4]]},grass:GRASS,fruit:{n:8,c:['#ff7a5a','#d8262c'],r:2.5}}],
 /* เมืองเอลโดเรีย: โอ๊ก ซากุระ แอปเปิล · นครวารี: มะพร้าว */
 town:null,
 palm:[{f:palm,ink:'#0c2a18',leaf:G([150,54,18],[136,52,31],[106,56,45],[76,78,62]),head:[45,34],foot:35,bow:-6,fr:[[-2.5,30,10,7.5,1],[-1.35,26,4,7.5,1],[-.35,31,12,7.5,1],[-2.85,33,24,8],[-2.05,30,7,7.5],[-.95,29,8,7.5],[-.12,32,22,8]],grass:GRASS},
  {f:palm,ink:'#122c10',leaf:G([134,52,18],[118,50,32],[90,58,46],[64,82,63]),head:[35,30],foot:44,bow:7,fr:[[-2.6,29,12,7.5,1],[-1.75,25,3,7.5,1],[-.5,30,10,7.5,1],[-3,31,22,8],[-2.15,29,7,7.5],[-1.1,29,7,7.5],[-.2,33,24,8]],grass:GRASS}],
 /* ป่าละเมาะ: โปร่ง สดใส มีเบิร์ช */
 grove:[{f:broad,ink:'#16280e',leaf:G([104,52,22],[88,54,35],[74,62,48],[60,88,67]),lobes:TALL,tk:{w:4.6,y:44,kind:'birch',c:BIRCH,root:6,br:[[41,60,53,48,2.6]]},grass:GRASS},
  {f:broad,ink:'#0f2614',leaf:G([134,52,20],[118,50,33],[96,56,46],[72,80,65]),lobes:BALL,tk:{w:6.2,y:50,c:WOOD},grass:GRASS,cr:22},
  {f:broad,ink:'#2a2208',leaf:G([56,60,24],[52,68,38],[48,84,53],[52,100,72]),lobes:DOME,tk:{w:4.8,y:46,kind:'birch',c:BIRCH,root:6,br:[[39,62,27,50,2.6],[42,60,55,49,2.6]]},grass:GRASS},
  {f:broad,ink:'#102818',leaf:G([146,46,20],[130,44,33],[108,48,46],[84,70,65]),lobes:PUFF,tk:{w:6,y:50,c:WOOD,hole:1},grass:GRASS,bloom:{n:13,c:['#ffe86a','#ffffff'],m:'#ff9a3a',r:1.6}}],
 /* ลำธารใบไม้: หลิวกับเมเปิลใบแดง */
 creek:[{f:willow,ink:'#0c2a22',leaf:G([162,48,17],[150,44,30],[128,44,44],[92,62,63]),lobes:[[40,18,20,13],[24,24,14,10.5],[57,24,14,10.5],[40,28,19,10]],tk:{w:6.4,y:34,c:WOOD,hole:1},grass:GRASS,edge:0},
  {f:broad,ink:'#2c0e0a',leaf:G([4,66,24],[12,74,38],[26,86,52],[42,98,66]),lobes:DOME,tk:{w:6,y:48,c:WOOD,br:[[38,62,26,50,3.8],[43,60,55,50,3.8]]},grass:GRASS},
  {f:willow,ink:'#16280e',leaf:G([126,46,19],[108,46,32],[88,54,46],[66,78,64]),lobes:[[38,17,19,12.5],[23,24,13,10],[55,23,15,11],[40,28,19,10]],tk:{w:6,y:34,lean:-2,c:WOOD},grass:GRASS,edge:0},
  {f:broad,ink:'#0c2a1c',leaf:G([156,50,18],[146,46,30],[132,46,43],[100,62,62]),lobes:BALL,tk:{w:6.2,y:50,c:WOOD},grass:GRASS,bloom:{n:8,c:['#bff0ff','#ffffff'],r:1.5},cr:22}],
 /* ป่าสนสูง */
 pine:[{f:pine,ink:'#08211e',leaf:G([168,52,15],[164,46,25],[156,40,37],[140,50,58]),tier:5,w0:10,w1:28,tk:{w:4.6,y:62,c:WOOD,root:7},grass:GRASS},
  {f:pine,ink:'#0c2414',leaf:G([150,48,16],[144,44,27],[132,42,40],[104,58,60]),tier:4,w0:12,w1:31,top:8,tk:{w:5.4,y:62,c:WOOD,root:8},grass:GRASS,cone:[[28,55],[51,60],[38,74]]},
  {f:pine,ink:'#0a2030',leaf:G([196,42,19],[190,38,31],[182,38,46],[176,60,70]),tier:6,w0:8,w1:24,top:-1,tk:{w:4.2,y:64,c:WOOD,root:6},grass:GRASS},
  {f:pine,ink:'#182208',leaf:G([92,46,18],[84,46,30],[74,52,44],[62,76,64]),tier:5,w0:10,w1:26,top:4,tk:{w:4.8,y:62,c:WOOD,root:7},grass:GRASS}],
 /* ป่าหมอกโบราณ: ต้นเฒ่ากิ่งแผ่ มีเถาวัลย์กับเห็ดเรืองแสง */
 mist:[{f:broad,ink:'#06231f',leaf:G([172,54,15],[164,46,25],[152,42,37],[130,54,58]),lobes:UMB,tk:{w:8.4,y:36,root:11,c:WOOD,hole:1,moss:'#4e8a3e',br:[[36,56,16,36,5],[44,54,64,36,5]]},grass:GRASS,vine:[[13,36,20],[24,40,15],[66,36,22],[56,40,14]],cr:17,after:k=>shrooms(k,[[24,94,1],[30,96,.7],[59,95,.9]],['#8af4ff','#2aa4c8'],'90,230,255')},
  {f:broad,ink:'#0a2618',leaf:G([156,50,16],[148,44,27],[136,42,39],[112,56,58]),lobes:DOME,tk:{w:8,y:48,root:11,c:WOOD,moss:'#5a9a44',br:[[37,62,24,50,4.6],[44,60,57,50,4.6]]},grass:GRASS,vine:[[16,48,17],[64,48,19],[30,54,11]]},
  {f:broad,ink:'#08242c',leaf:G([186,48,17],[180,42,28],[170,40,41],[156,54,62]),lobes:UMB,tk:{w:7.6,y:36,lean:2,root:10,c:WOOD,moss:'#3e8a5e',br:[[37,57,18,37,4.6],[45,55,64,37,4.6]]},grass:GRASS,vine:[[10,34,18],[30,40,17],[70,34,17]],cr:17,orb:{n:5,c:'#d8ffff',g:'110,240,230'}},
  {f:broad,ink:'#102408',leaf:G([128,44,17],[116,42,28],[100,46,41],[82,62,60]),lobes:TALL,tk:{w:8,y:50,root:11,c:WOOD,hole:1,moss:'#6aa044'},grass:GRASS,vine:[[21,47,18],[60,47,15]],after:k=>shrooms(k,[[57,95,1],[63,96.5,.65]],['#ffb27a','#d8542c'])}],
 /* หุบเขาภูเขาไฟ: ต้นไหม้มีถ่านแดง กับต้นเพลิง */
 volcano:[{f:bare,ink:'#0c0605',tk:{c:COAL,glow:'255,110,30',crack:0},ember:'255,110,30',grass:DRY},
  {f:bare,ink:'#0c0605',tilt:-.1,len:19,tk:{c:COAL,w:5.8,glow:'255,90,20',crack:1},ember:'255,90,20',grass:DRY},
  {f:bare,ink:'#0c0605',tilt:.08,len:16.5,tk:{c:COAL,w:7.4,glow:'255,130,40',crack:2},ember:'255,140,40',grass:DRY},
  {f:broad,ink:'#240806',leaf:G([356,72,19],[6,78,31],[18,90,45],[38,100,62]),lobes:TALL,tk:{w:6.4,y:50,c:COAL,glow:'255,110,30'},grass:DRY,orb:{n:7,c:'#fff0a8',g:'255,160,50'}}],
 /* ถ้ำเงามืด */
 shadow:[{f:broad,ink:'#120a2a',leaf:G([262,48,16],[266,44,27],[274,46,42],[288,70,68]),lobes:UMB,tk:{w:6.8,y:36,root:10,c:DARKV,glow:'190,120,255',rune:'moon',br:[[37,57,18,37,4.2],[44,55,64,37,4.2]]},grass:VIO,cr:17,vine:[[14,36,18],[68,36,16],[52,40,13]],vineTip:'200,150,255',orb:{n:6,c:'#f0d8ff',g:'200,130,255'}},
  {f:broad,ink:'#08122e',leaf:G([232,48,17],[226,46,29],[216,52,44],[196,80,68]),lobes:DOME,tk:{w:6.6,y:48,root:10,c:DARKV,br:[[38,62,26,50,4],[43,60,55,50,4]]},grass:VIO,orb:{n:9,c:'#e0faff',g:'110,200,255'},after:k=>shrooms(k,[[25,94.5,1],[57,95.5,.8]],['#a0c8ff','#4a5ad0'],'120,170,255')},
  {f:bare,ink:'#0e0820',len:18,tk:{c:DARKV,w:6.8,glow:'170,110,255',crack:1},grass:VIO,tip:(k,R,x,y,a)=>{if(R()<.66)gem(k,x,y+2,a+1.57,2.3,8.6,R()<.5?['#f4dcff','#b06aff','#5a2aa8']:['#d8f4ff','#5ab4f0','#2a4aa8'],'#160a30')}}],
 /* ทุ่งเมฆสวรรค์ */
 heaven:[{f:broad,ink:'#5a3a10',leaf:G([38,70,42],[42,84,56],[48,96,70],[54,100,88]),lobes:DOME,tk:{w:6.2,y:48,c:WHITE,ink:'#4a4a78',br:[[38,62,26,50,4],[43,60,55,50,4]]},grass:WHT,spark:5,sh:9},
  {f:broad,ink:'#3c5690',leaf:G([214,58,70],[210,70,83],[206,80,93],[200,100,98]),lobes:PUFF,tk:{w:6,y:48,c:WHITE,ink:'#3c4c80'},grass:WHT,bump:5.4,edge:0,spark:4,sh:5},
  {f:broad,ink:'#7a2a4e',leaf:G([334,54,56],[338,70,70],[342,86,82],[346,100,93]),lobes:WIDE,tk:{w:6.4,y:47,c:WHITE,ink:'#54407a',br:[[37,61,24,48,4.2],[44,60,59,48,4.2]]},grass:WHT,bloom:{n:12,c:['#ffffff','#ffdcec'],m:'#ff6a9a',r:1.5},sh:8,after:(k,R)=>{for(let i=0;i<7;i++){k.fillStyle=i%2?'#ffd0e2':'#ff9ec2';k.fill(leafP(14+R()*52,66+R()*30,R()*6,3.4,1.3))}}}],
 /* บัลลังก์ทวยเทพ */
 throne:[{f:broad,ink:'#2c0830',leaf:G([304,58,22],[310,62,37],[318,76,54],[330,100,76]),lobes:DOME,tk:{w:6.4,y:48,c:GOLDW,ink:'#341404',br:[[38,62,26,50,4],[43,60,55,50,4]]},grass:MAG,orb:{n:6,c:'#fff0fa',g:'255,140,230'},spark:3},
  {f:crystal,ink:'#1c0838',tk:{w:6.2,y:44,c:GOLDW,ink:'#341404'},cols:[['#ffe0ff','#e86af0','#8a1eb0'],['#e8dcff','#a078ff','#4a22b8']],glow:'230,130,255',gems:[[16,46,-.95,6,25,1],[64,46,.95,6,25,0],[26,44,-.55,7.4,33,0],[55,44,.55,7.4,33,1],[33,48,-.22,8,42,1],[49,48,.24,8,40,0],[40,52,0,9.6,50,0]]},
  {f:broad,ink:'#160a38',leaf:G([262,52,23],[264,56,38],[268,72,56],[276,100,78]),lobes:TALL,tk:{w:6,y:50,c:GOLDW,ink:'#341404'},grass:MAG,orb:{n:7,c:'#fff8d8',g:'255,214,120'},spark:3}],
 /* ต้นที่ตัดได้ */
 treeN:[{f:broad,ink:'#10240e',leaf:G([118,54,20],[100,52,33],[82,60,46],[62,88,66]),lobes:BALL,tk:{w:7.6,y:50,c:WOOD,cut:['#f6d79a','#c8924e']},grass:GRASS,cr:22,fruit:{n:5,c:['#f8c85a','#b87a24'],r:2.1}}],
 treeE:[{f:broad,ink:'#05281a',leaf:G([158,64,17],[150,62,30],[140,66,44],[104,90,66]),lobes:DOME,tk:{w:7.6,y:48,c:WOOD,glow:'150,255,150',rune:'leaf',cut:['#eaffb8','#8ecc5a'],br:[[37,62,25,50,4.2],[44,60,56,50,4.2]]},grass:GRASS,orb:{n:9,c:'#f4ffd0',g:'170,255,120'}}],
 treeF:[{f:broad,ink:'#2a0805',leaf:G([2,80,21],[14,88,35],[28,98,50],[46,100,66]),lobes:TALL,tk:{w:7.4,y:50,c:COAL,glow:'255,120,40',rune:'leaf',cut:['#ffe08a','#ff8a2a']},grass:DRY,orb:{n:8,c:'#fffad0',g:'255,190,70'},after:(k,R)=>{for(const [x,y,h,w] of [[40,7,11,5],[28,14,9,4],[53,14,9,4],[17,29,8,3.4],[64,29,8,3.4]]){const p=new Path2D('M'+(x-w)+' '+y+'Q'+(x-w*1.1)+' '+(y-h*.5)+' '+(x+w*.2)+' '+(y-h)+'Q'+(x-w*.1)+' '+(y-h*.5)+' '+(x+w*.7)+' '+(y-h*.62)+'Q'+(x+w*1.2)+' '+(y-h*.2)+' '+(x+w)+' '+y+'Q'+x+' '+(y+4)+' '+(x-w)+' '+y+'Z');k.lineJoin='round';k.strokeStyle='#2a0805';k.lineWidth=2.8;k.stroke(p);k.fillStyle=lg(k,0,y-h,0,y+3,'#ff5a1a','#ffa02a','#fff0a0');k.fill(p)}}}],
 treeS:[{f:broad,ink:'#1a0a38',leaf:G([268,56,23],[272,58,38],[280,72,56],[292,100,80]),lobes:DOME,tk:{w:7.2,y:48,root:10,c:DARKV,glow:'210,150,255',rune:'moon',cut:['#f4e0ff','#b88af0'],br:[[38,62,26,50,4],[43,60,55,50,4]]},grass:VIO,orb:{n:10,c:'#ffffff',g:'220,170,255'},vine:[[15,48,14],[65,48,15]],vineTip:'225,180,255'}],
 treeH:[{f:broad,ink:'#5c3606',leaf:G([40,86,44],[44,98,56],[49,100,68],[55,100,88]),lobes:WIDE,tk:{w:7.2,y:47,c:WHITE,ink:'#4a4a78',glow:'255,190,70',rune:'sun',cut:['#fff6d0','#e8c05a'],br:[[37,61,24,48,4.2],[44,60,59,48,4.2]]},grass:WHT,orb:{n:7,c:'#ffffff',g:'255,236,150'},spark:6,sh:8}],
 treeG:[{f:crystal,ink:'#2a0636',tk:{w:7.4,y:44,c:GOLDW,ink:'#341404',cut:['#ffe8fa','#ff9ae8']},cols:[['#fff0fb','#ff8ae0','#c82aa8'],['#f4e4ff','#c07aff','#6a24c8'],['#fff6d0','#ffc84a','#c87a10']],glow:'255,160,235',gems:[[14,46,-1,6.4,26,1],[66,46,1,6.4,26,1],[25,44,-.58,7.8,34,2],[56,44,.58,7.8,34,2],[32,48,-.24,8.4,43,0],[50,48,.25,8.4,42,1],[40,52,0,10.4,52,0]]}],
 gold:[{f:broad,ink:'#4a2404',leaf:G([32,92,34],[38,100,48],[46,100,60],[54,100,84]),lobes:DOME,tk:{w:7.4,y:48,c:GOLDW,ink:'#3a1c04',cut:['#fffbe0','#ffd24a'],br:[[38,62,26,50,4.2],[43,60,55,50,4.2]]},grass:['#8a5a10','#d8a02a','#ffe27a'],fruit:{n:8,c:['#fff6b0','#ffc02a'],r:3},spark:8,sh:9}]};
SP.town=[SP.oak[0],Object.assign({},SP.heaven[2],{tk:Object.assign({},SP.heaven[2].tk,{c:WOOD,ink:'#2c140c',w:6.2}),ink:'#6a2242',grass:GRASS}),SP.oak[2]];
/* ---------- ตอไม้ ท่อนซุง พุ่มเตี้ย ---------- */
function stump(k){k.save();k.lineJoin=k.lineCap='round';el(k,'rgba(0,0,0,.3)',17,22,14,3.8);const O='#1c0f08',p=new Path2D('M8 9L7.6 15Q7 19 2.6 21.4Q7 23.4 10.4 21.4Q13 24.4 17 22.2Q21 24.4 23.6 21.4Q27 23 30 21Q25.6 19 25 15L24.6 9Z');k.strokeStyle=O;k.lineWidth=2.8;k.stroke(p);k.fillStyle=lg(k,6,0,27,0,'#6a4224','#b07c48','#8a5a30','#4a2c16');k.fill(p);k.strokeStyle='rgba(40,20,8,.6)';k.lineWidth=.9;k.beginPath();k.moveTo(12,12);k.lineTo(11,19);k.moveTo(16,13);k.lineTo(16,20);k.moveTo(21,12);k.lineTo(22,18);k.stroke();
 k.fillStyle=O;k.beginPath();k.ellipse(16.3,8.6,9.8,5.2,0,0,TAU);k.fill();k.fillStyle=lg(k,8,4,25,13,'#ffe6b4','#e4b878','#c08a4c');k.beginPath();k.ellipse(16.3,8.6,8.4,4,0,0,TAU);k.fill();k.strokeStyle='#a06c34';k.lineWidth=.8;for(const r of [.72,.46,.2]){k.beginPath();k.ellipse(16,8.6,8.4*r,4*r,0,0,TAU);k.stroke()}k.beginPath();k.moveTo(16,8.6);k.lineTo(22.6,10.4);k.stroke();el(k,'#4f8a3c',6.6,20.6,3.4,1.7);el(k,'#7ab84e',6,20.1,2,1);k.restore()}
function log(k){k.save();k.lineJoin=k.lineCap='round';el(k,'rgba(0,0,0,.28)',24,14.6,21,3.6);const O='#1c0f08',p=new Path2D('M6 4L39 5.4Q43 9 39 13.4L6 13.6Q2 9 6 4Z');k.strokeStyle=O;k.lineWidth=2.6;k.stroke(p);k.fillStyle=lg(k,0,4,0,14,'#b88650','#8a5a30','#4a2c16');k.fill(p);k.strokeStyle='rgba(40,20,8,.55)';k.lineWidth=.9;k.beginPath();k.moveTo(12,6.6);k.lineTo(25,7);k.moveTo(16,10);k.lineTo(33,10.4);k.stroke();k.fillStyle=O;k.beginPath();k.ellipse(40,9.4,3.8,5,0,0,TAU);k.fill();el(k,'#e8c084',40,9.4,2.6,3.8);k.strokeStyle='#a06c34';k.lineWidth=.7;k.beginPath();k.ellipse(40,9.4,1.3,2,0,0,TAU);k.stroke();el(k,'#4f8a3c',16,4.6,6,2);el(k,'#7ab84e',14.6,4,3.6,1.1);k.restore()}
function shrub(k,R,c,ink,fl){el(k,'rgba(0,0,0,.28)',15,18.6,13,3.4);const o={leaf:c,ink,lobes:[[15,8.4,8,6.6],[7.4,12.4,5.6,5],[22.6,12.4,5.6,5],[15,14,8,4.8]],cx:15,cy:11,cr:99,edge:0,bump:2.5};canopy(k,R,o);if(fl)for(let i=0;i<5;i++){const x=5+R()*20,y=5+R()*11;el(k,ink,x,y,2.1,2);el(k,fl,x,y,1.4,1.3);el(k,'#fff6c8',x,y,.55,.5)}}
/* กระถางหินริมถนนนครวารี: ไม้พุ่มตัดกลม กับดอกไม้ */
function urn(k,x,y){const O='#1c1712';k.lineJoin='round';el(k,'rgba(0,0,0,.3)',x+2,y+1,17,4.6);const p=new Path2D('M'+(x-13)+' '+(y-12)+'L'+(x-10)+' '+(y-1)+'Q'+x+' '+(y+4)+' '+(x+10)+' '+(y-1)+'L'+(x+13)+' '+(y-12)+'Z');k.strokeStyle=O;k.lineWidth=2.8;k.stroke(p);k.fillStyle=lg(k,x-13,0,x+13,0,'#c9c2b2','#f2ecdc','#b4ab98','#7c7466');k.fill(p);k.fillStyle=O;k.beginPath();k.ellipse(x,y-12.4,15.6,5.6,0,0,TAU);k.fill();k.fillStyle=lg(k,x-14,0,x+14,0,'#e4ddcb','#fffaf0','#a89f8c');k.beginPath();k.ellipse(x,y-12.6,14.2,4.4,0,0,TAU);k.fill();el(k,'#3a2818',x,y-12.4,11.4,3);k.strokeStyle='rgba(80,70,56,.5)';k.lineWidth=1;k.beginPath();k.moveTo(x-10.6,y-5.4);k.quadraticCurveTo(x,y-1.6,x+10.6,y-5.4);k.stroke()}
const potTree=(k,R)=>{urn(k,22,68);k.lineCap='round';k.strokeStyle='#1c0f08';k.lineWidth=6.4;k.beginPath();k.moveTo(22,56);k.lineTo(22,34);k.stroke();k.strokeStyle=lg(k,19,0,25,0,'#d09a58','#7a4a24');k.lineWidth=3.8;k.stroke();const o={leaf:gr,ink:'#0d2415',lobes:[[22,15,13,11],[12,25,9.6,8.6],[32,25,9.6,8.6],[22,31,13,8.6]],cx:22,cy:22,cr:15,edge:8,bump:3};canopy(k,R,o);o.bloom={n:6,c:['#ffffff','#ffd6e6'],r:1.3};deco(k,R,o)},
 potFlower=(k,R)=>{urn(k,18,30);canopy(k,R,{leaf:gr,ink:'#0d2415',lobes:[[10,13,7.4,6],[26,13,7.4,6],[18,10,8.6,7.4],[18,15.4,9,5]],cx:18,cy:12,cr:99,edge:0,bump:2.5});const C2=['#ff6a8a','#ffd84a','#ffffff','#c88aff'];for(let i=0;i<8;i++){const x=6+i*3.5,y=7+(i%3)*4.2-(Math.abs(i-3.5)<2?2:0);el(k,'#2a1020',x,y,3,2.9);el(k,C2[i%4],x,y,2.2,2.1);el(k,'#fff3b0',x,y,.8,.8)}};
const MINI={potTree:[44,74,potTree],potFlower:[36,36,potFlower],stump:[32,26,stump],log:[48,18,log],bushG:[30,22,(k,R)=>shrub(k,R,gr,'#0d2415')],bushF:[30,22,(k,R)=>shrub(k,R,SP.grove[3].leaf,'#102818','#ff9ac0')],bushW:[30,22,(k,R)=>shrub(k,R,SP.heaven[1].leaf,'#3c5690','#ffd27a')],bushV:[30,22,(k,R)=>shrub(k,R,SP.shadow[0].leaf,'#120a2a','#8ae4ff')],bushR:[30,22,(k,R)=>shrub(k,R,SP.volcano[3].leaf,'#240806')]};
/* ---------- ไม้ผลในที่ดินผู้กล้า: กล้า > ต้นอ่อน > ต้นรุ่น > ออกดอก > ติดผล (ผลดิบเขียว / ผลสุก) ---------- */
const FR={ft_apple:{ink:'#0f2614',leaf:G([126,54,19],[108,52,31],[86,58,44],[66,82,63]),b:['#ffffff','#ffd6e2'],f:['#ff7a5a','#d8262c',3.1],lobes:DOME},
 ft_orange:{ink:'#0c2a14',leaf:G([144,56,17],[132,54,28],[112,56,41],[84,76,61]),b:['#ffffff','#fff6d8'],f:['#ffc05a','#f07a12',3.3],lobes:BALL},
 ft_peach:{ink:'#1c2c0e',leaf:G([104,46,21],[92,48,34],[78,54,47],[62,78,66]),b:['#ffb0cc','#ff86b0'],f:['#ffd0b0','#f27a70',3.4],lobes:WIDE},
 ft_mango:{ink:'#0a2416',leaf:G([154,54,15],[146,50,25],[130,48,37],[98,62,58]),b:['#ffe9a0','#fff6d0'],f:['#ffe67a','#f0a018',3.6],lobes:TALL},
 ft_cherry:{ink:'#301024',leaf:G([128,42,19],[116,42,31],[96,46,45],[76,66,64]),b:['#ffc4dc','#ff9cc4'],f:['#ff6a7a','#b80e2a',2.3],lobes:DOME}};
function fruitTree(k,R,id,st,ripe){const F=FR[id],X=q=>v=>40+(v-40)*q,Y=q=>v=>92-(92-v)*q,base={ink:F.ink,leaf:F.leaf,grass:GRASS};
 if(!st){/* กล้าในเนินดิน */k.lineJoin=k.lineCap='round';el(k,F.ink,40,92,10.4,4.6);el(k,'#8a5a30',40,91.6,9,3.5);el(k,'#b88450',38,90.6,5.4,1.7);k.strokeStyle=F.ink;k.lineWidth=4;k.beginPath();k.moveTo(40,91);k.quadraticCurveTo(39,82,40.6,76);k.stroke();k.strokeStyle='#8a6a34';k.lineWidth=2;k.stroke();for(const [a,l,c] of [[-2.5,12,1],[-.6,13,2],[-1.7,11,3]]){const p=leafP(40.4,78,a,l,4.4);k.strokeStyle=F.ink;k.lineWidth=2.4;k.stroke(p);k.fillStyle=hs(F.leaf[c]);k.fill(p)}return}
 const q=[0,.46,.7,.9,1][st],x=X(q),y=Y(q),L=st===1?[[40,62,11,9.6],[34,69,7,6],[46,69,7,6]]:F.lobes.map(([a,b,c,d])=>[x(a),y(b),c*q,d*q]);
 const o=Object.assign(base,{lobes:L,cr:st>2?20:14*q,edge:st>2?12:6,bump:st===1?2.6:3.3,tk:{w:[0,2,3.6,5.4,6.2][st],y:y(50),root:[0,3,5,7,8][st],c:WOOD}});if(st>2)o.tk.br=[[38,y(62),x(26),y(50),3.8],[43,y(60),x(55),y(50),3.8]];
 if(st===3||st===4&&!ripe)o.bloom={n:st===3?15:7,c:F.b,m:'#ffd24a',r:1.7};if(st===4)o.fruit=ripe?{n:id==='ft_cherry'?20:13,c:[F.f[0],F.f[1]],r:F.f[2]}:{n:8,c:['#c8e87a','#6aa838'],r:F.f[2]*.72};o.cx=40;o.cy=y(34);broad(k,R,o)}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*Q);c.height=Math.ceil(h*Q);c._cpu=1;const k=c.getContext('2d',{willReadFrequently:true});k.scale(Q,Q);return[c,k]};
return{SP,BW,BH,Q,shade,
 /* วางต้นไม้ 1 ต้นพร้อมเงาลงแผ่นภาพ: โคนอยู่ที่ (x,y) */
 put(k,src,x,y,sc=1){shade(k,x,y,sc);k.imageSmoothingQuality='high';k.drawImage(src,x-40*sc,y-94*sc,BW*sc,BH*sc)},
 /* ของเตี้ย (ตอ ท่อนซุง พุ่ม): ฐานอยู่ที่ (x,y) */
 low(k,id,x,y,sc=1){const m=this.mini(id);k.imageSmoothingQuality='high';k.drawImage(m,x-m.w0*sc/2,y-m.h0*sc*.84,m.w0*sc,m.h0*sc)},
 /* แผ่นภาพเต็มของพันธุ์ kind แบบที่ i (วาดครั้งแรกที่ใช้ แล้วเก็บไว้) */
 get(kind,i=0){const L=SP[kind]||SP.oak,n=((i|0)%L.length+L.length)%L.length,key=kind+n;let c=C.get(key);if(!c){const[m,k]=mk(BW,BH),o=L[n];k.translate(0,0);o.f(k,rng(n*97+kind.length*31+kind.charCodeAt(kind.length-1)),Object.assign({},o,{tk:Object.assign({},o.tk)}));C.set(key,c=m)}return c},
 list(kind){return(SP[kind]||SP.oak).map((_,i)=>this.get(kind,i))},
 /* ไม้ผล id ขั้น st (0-4) สุกหรือยัง */
 fruit(id,st,ripe){const key='fr'+id+st+(ripe?1:0);let c=C.get(key);if(!c){const [m,k]=mk(BW,BH);m._cpu=0;fruitTree(k,rng(id.length*53+id.charCodeAt(4)+st*7),id,st,ripe);C.set(key,c=m)}return c},
 mini(id){let c=C.get('m'+id);if(!c){const [w,h,f]=MINI[id],[m,k]=mk(w,h);f(k,rng(id.length*71+id.charCodeAt(id.length-1)));m.w0=w;m.h0=h;C.set('m'+id,c=m)}return c},
 /* วางลงแผ่นแมพ 1 เท่า จำนวนมาก: ใช้ภาพย่อสำเร็จ */
 spot(k,kind,i,x,y,sc=1,flip){shade(k,x,y,sc);k.drawImage(this.at(this.get(kind,i),sc,flip,1,true),Math.round(x-40*sc),Math.round(y-94*sc))},
 giant(){let c=C.get('giant');if(!c){const [m,k]=mk(240,290);giant(k);m._cpu=0;C.set('giant',c=m)}return c},
 /* ภาพย่อสำเร็จที่ขนาดจอจริง s: วาดลงจุดเดิม (-40,-94) ของต้น · แปะแบบไม่ย่อขยายซ้ำ */
 at(src,sc,flip,s,cpu){let M=S.get(s);if(!M){if(S.size>2)S.delete(S.keys().next().value);S.set(s,M=new Map())}let m=M.get(src);if(!m)M.set(src,m={});const key=(cpu?'c':'')+(flip?'f':'')+sc;let c=m[key];if(!c){c=document.createElement('canvas');c.width=Math.ceil(BW*sc*s);c.height=Math.ceil(BH*sc*s);const k=c.getContext('2d',cpu?{willReadFrequently:true}:undefined);if(cpu)c._cpu=1;k.imageSmoothingQuality='high';if(flip){k.translate(c.width,0);k.scale(-1,1)}k.drawImage(src,0,0,c.width,c.height);m[key]=c}return c},
 clear(){S.clear()}}})();
window.TREEKIT=TREEKIT;
