// =====================================================================
// 024-minion-art (v5.111) — ภาพสัตว์/นักรบที่อัญเชิญ (เนโครแมนเซอร์ · นักอัญเชิญ) วาดด้วยโค้ดล้วน
//   เดิมเอาตัววาดมอนธรรมดามาย้อมสี: ราชสีห์คือหมาป่าสีเหลือง เต่าคือด้วง หมีคือโกเลม อัศวินมรณะคือโครงกระดูกขยาย
//   ตอนนี้มีภาพของตัวเอง เก็บเป็นเฟรมใน VXB.DEF (วาดครั้งเดียว แล้วแปะ) · minDraw ใน 031 เรียก MINART.draw
//   ค่าพลัง ระยะ เวลาอยู่ ของสัตว์แต่ละตัวอยู่ที่ MSPEC เหมือนเดิม ไฟล์นี้เป็นภาพล้วน
// =====================================================================
const MINART=(()=>{
const TAU=Math.PI*2,GY=36;/* พื้นอยู่ที่ y=36 ของกรอบภาพ */
const shape=(k,fn,fill,line,w)=>{k.beginPath();fn(k);if(fill){k.fillStyle=fill;k.fill()}if(line){k.strokeStyle=line;k.lineWidth=w||1.8;k.lineJoin='round';k.stroke()}};
const lin=(k,x0,y0,x1,y1,...c)=>{const g=k.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g};
const eye=(k,x,y,r,c,dark)=>{k.save();if(dark){k.fillStyle=dark;k.beginPath();k.ellipse(x,y,r*1.9,r*1.55,-.2,0,TAU);k.fill()}k.shadowColor=c;k.shadowBlur=6*k.__s;k.fillStyle=c;k.beginPath();k.ellipse(x,y,r*1.25,r,-.25,0,TAU);k.fill();k.shadowBlur=0;k.fillStyle='#fff';k.beginPath();k.arc(x+r*.25,y-r*.15,r*.45,0,TAU);k.fill();k.restore()};
const aura=(k,x,y,rx,ry,c,a)=>{k.save();k.translate(x,y);k.scale(1,ry/rx);const g=k.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');k.fillStyle=g;k.fillRect(-rx,-rx,rx*2,rx*2);k.restore()};
/* ขา 2 ท่อน วิ่งสลับคู่ */
function leg(k,x,y,ph,A,w,c,ln,run,back){const fx=x+(run?Math.sin(ph)*A:0),fy=GY-(run?Math.max(0,Math.cos(ph))*A*.62:0),kx=(x+fx)/2+(back?-w*.75:w*.35),ky=(y+fy)/2+1;for(const [col,lw] of [[ln,w+3],[c,w]]){k.strokeStyle=col;k.lineWidth=lw;k.lineCap='round';k.lineJoin='round';k.beginPath();k.moveTo(x,y);k.lineTo(kx,ky);k.lineTo(fx,fy-w*.45);k.stroke();k.lineWidth=lw*.92;k.beginPath();k.moveTo(fx-.5,fy-w*.42);k.lineTo(fx+w*.62,fy-w*.42);k.stroke()}}
/* สัตว์สี่ขา: หมาป่า ราชสีห์ หมี */
function quad(k,u,run,o){const ph=u*TAU,T=o.T,L=o.L,b=GY-o.H+(run?-Math.abs(Math.sin(ph))*2.4:Math.sin(ph)*.7),ln=o.ln,C=lin(k,0,b-T*1.2,0,b+T*.9,o.c1,o.c2),far=o.c3,A=run?o.A:0;
 aura(k,0,b,L*.95,T*2.6,o.gl,.34);
 leg(k,-L*.34,b+T*.2,ph+Math.PI,A,o.w,far,ln,run,true);leg(k,L*.3,b+T*.25,ph+.35,A,o.w,far,ln,run,false);
 const tw=Math.sin(ph*(run?1:1)+.6)*(run?4:2.4);
 if(o.kind==='wolf')shape(k,q=>{q.moveTo(-L*.44,b-T*.55);q.quadraticCurveTo(-L*.72,b-T*1.5+tw,-L*1.02,b-T*.9+tw);q.quadraticCurveTo(-L*.86,b-T*.62+tw,-L*.94,b-T*.18+tw);q.quadraticCurveTo(-L*.68,b-T*.1,-L*.42,b+T*.18);q.closePath()},C,ln);
 else if(o.kind==='lion'){for(const [c,w] of [[ln,5.4],[o.c2,2.8]]){k.strokeStyle=c;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(-L*.42,b-T*.35);k.bezierCurveTo(-L*.72,b-T*.2,-L*.7,b-T*1.6,-L*.92,b-T*1.5+tw);k.stroke()}shape(k,q=>{q.moveTo(-L*.86,b-T*1.5+tw);q.quadraticCurveTo(-L*1.0,b-T*2.1+tw,-L*1.12,b-T*1.62+tw);q.quadraticCurveTo(-L*1.02,b-T*1.2+tw,-L*.86,b-T*1.5+tw)},o.mane,ln)}
 else shape(k,q=>q.arc(-L*.48,b-T*.5,T*.28,0,TAU),o.c2,ln);
 shape(k,q=>{q.moveTo(-L*.5,b-T*.25);q.quadraticCurveTo(-L*.46,b-T*(o.kind==='bear'?1.25:1.02),-L*.16,b-T*(o.kind==='bear'?1.15:.86));q.quadraticCurveTo(L*.1,b-T*(o.kind==='bear'?1.3:.92),L*.34,b-T*1.12);q.quadraticCurveTo(L*.54,b-T*1.0,L*.5,b-T*.1);q.quadraticCurveTo(L*.44,b+T*.78,L*.2,b+T*.62);q.quadraticCurveTo(-L*.08,b+T*.36,-L*.3,b+T*.62);q.quadraticCurveTo(-L*.52,b+T*.5,-L*.5,b-T*.25)},C,ln);
 shape(k,q=>{q.moveTo(-L*.4,b-T*.62);q.quadraticCurveTo(-L*.1,b-T*.98,L*.3,b-T*.96);q.quadraticCurveTo(0,b-T*.62,-L*.4,b-T*.62)},'rgba(255,255,255,.38)');
 leg(k,-L*.38,b+T*.25,ph,A,o.w,o.c2,ln,run,true);leg(k,L*.36,b+T*.3,ph+Math.PI+.35,A,o.w,o.c2,ln,run,false);
 const hx=L*.62,hy=b-T*(o.kind==='wolf'?1.32:1.12)+(run?Math.sin(ph*2)*.8:0);
 if(o.kind==='lion'){shape(k,q=>{for(let i=0;i<=26;i++){const a=i/26*TAU,r=(i%2?20.5:15.5)+Math.sin(i*3.7+ph)*.9;q.lineTo(hx-4+Math.cos(a)*r,hy+1+Math.sin(a)*r*1.02)}q.closePath()},lin(k,hx-18,hy-18,hx+10,hy+20,o.mane,o.mane2),ln);shape(k,q=>{for(let i=0;i<=20;i++){const a=i/20*TAU,r=i%2?14:11;q.lineTo(hx-2+Math.cos(a)*r,hy+1+Math.sin(a)*r)}q.closePath()},'rgba(255,240,190,.35)')}
 if(o.kind==='wolf'){shape(k,q=>{q.moveTo(L*.3,b-T*.9);q.lineTo(hx-9,hy-3);q.lineTo(hx+3,hy+8);q.lineTo(L*.5,b+T*.1);q.closePath()},C,null);
  shape(k,q=>{q.moveTo(hx-9,hy+2);q.lineTo(hx-8,hy-15);q.lineTo(hx-2,hy-7);q.lineTo(hx+1,hy-16);q.lineTo(hx+5,hy-6);q.lineTo(hx+19,hy);q.lineTo(hx+20,hy+4);q.lineTo(hx+8,hy+5.5);q.lineTo(hx+14,hy+8.5);q.lineTo(hx+4,hy+10);q.lineTo(hx-6,hy+9);q.closePath()},C,ln);shape(k,q=>{q.moveTo(hx+19,hy);q.lineTo(hx+21,hy+2);q.lineTo(hx+17,hy+3)},ln);shape(k,q=>{for(let i=0;i<5;i++){q.moveTo(L*.32+i*4,b-T*(.98+i*.07));q.lineTo(L*.25+i*4,b-T*(1.4+i*.1));q.lineTo(L*.4+i*4,b-T*(1.1+i*.07))}},o.c1);eye(k,hx+5.5,hy-1.6,1.9,o.eye,ln)}
 else if(o.kind==='lion'){shape(k,q=>q.ellipse(hx+2,hy,9.5,9,0,0,TAU),C,ln);shape(k,q=>q.ellipse(hx+9.5,hy+3.6,5.6,4.4,0,0,TAU),'#fff4d8',ln,1.3);shape(k,q=>{q.moveTo(hx+11,hy+.4);q.lineTo(hx+15.4,hy+.8);q.lineTo(hx+13,hy+3.4);q.closePath()},'#5a2a1a');shape(k,q=>{q.arc(hx-4,hy-9.5,3.6,0,TAU)},o.c1,ln,1.3);eye(k,hx+5,hy-2.4,1.7,o.eye,ln)}
 else{shape(k,q=>q.arc(hx-7,hy-9.5,4.6,0,TAU),o.c2,ln,1.5);shape(k,q=>q.arc(hx+5,hy-9.5,4.2,0,TAU),o.c2,ln,1.5);shape(k,q=>q.ellipse(hx-1,hy,12.5,11.5,0,0,TAU),C,ln);shape(k,q=>q.ellipse(hx+9,hy+4,6.6,5,0,0,TAU),'#e8caa0',ln,1.3);shape(k,q=>q.ellipse(hx+13.4,hy+2,2.4,1.9,0,0,TAU),'#2a160c');eye(k,hx+3.6,hy-2.4,1.7,o.eye,ln)}}
const W={kind:'wolf',L:50,H:20,T:11,A:12,w:4.4,c1:'#f2fff0',c2:'#8fd07a',c3:'#4f8a4c',ln:'#17361e',eye:'#eaff5a',gl:'150,255,120'},LI={kind:'lion',L:56,H:23,T:13,A:12,w:5.8,c1:'#fff3c4',c2:'#f0b63c',c3:'#a87420',ln:'#4a2a0a',mane:'#c8641e',mane2:'#7a2f10',eye:'#fff27a',gl:'255,214,90'},BE={kind:'bear',L:54,H:25,T:16,A:9,w:7.6,c1:'#c99a68',c2:'#7a4c28',c3:'#4e2f18',ln:'#22120a',eye:'#ffcf5a',gl:'255,200,120'};
/* เหยี่ยว: กระพือปีก */
function hawk(k,u){const f=Math.sin(u*TAU),ln='#2c1808',y=-14+f*-2;aura(k,0,y,34,22,'255,220,140',.3);
 const wing=(s,c1,c2)=>shape(k,q=>{q.moveTo(-6,y-1);q.quadraticCurveTo(-10,y-(18*f+6)*1,-30*s,y-22*f-4);q.lineTo(-34*s,y-16*f+1);q.lineTo(-27*s,y-14*f+3);q.lineTo(-29*s,y-9*f+6);q.lineTo(-20*s,y-7*f+6);q.lineTo(-19*s,y-2*f+8);q.quadraticCurveTo(-6,y+8,8,y+3);q.closePath()},lin(k,-30,y,8,y,c1,c2),ln,1.6);
 wing(.82,'#6a4426','#8a5a30');shape(k,q=>{q.moveTo(-12,y+1);q.lineTo(-31,y+3);q.lineTo(-28,y+7);q.lineTo(-32,y+10);q.lineTo(-12,y+8);q.closePath()},'#b07a40',ln,1.5);
 shape(k,q=>{q.moveTo(-15,y+5);q.quadraticCurveTo(-4,y-7,14,y-6);q.quadraticCurveTo(25,y-5,24,y+1);q.quadraticCurveTo(14,y+11,-4,y+10);q.closePath()},lin(k,0,y-8,0,y+10,'#c08a50','#fff0d2'),ln,1.6);
 wing(1.08,'#8a5a30','#d8a868');shape(k,q=>q.arc(20,y-4,6.6,0,TAU),'#fff6e4',ln,1.6);shape(k,q=>{q.moveTo(25,y-6);q.quadraticCurveTo(34,y-5,31.5,y+2.4);q.quadraticCurveTo(28,y-1,25,y-.6);q.closePath()},'#ffb52e',ln,1.3);eye(k,21.5,y-5,1.5,'#ffd23a',ln)}
/* เต่าผู้พิทักษ์: กระดองหินมีอักขระ */
function turtle(k,u,run){const ph=u*TAU,s=run?Math.sin(ph):0,ln='#142a10',b=GY-15+(run?-Math.abs(s)*1.2:Math.sin(ph)*.6);aura(k,0,b,56,30,'160,255,120',.32);
 const ft=(x,d,c)=>shape(k,q=>q.ellipse(x+s*4*d,GY-4-Math.max(0,s*d)*2.4,8.5,6.4,0,0,TAU),c,ln);ft(-20,-1,'#4f7a38');ft(24,1,'#4f7a38');
 shape(k,q=>{q.moveTo(-34,b+4);q.lineTo(-45,b+8+s);q.lineTo(-32,b+11)},'#7fb45a',ln);
 const hy=b-5+Math.sin(ph)*1.1;shape(k,q=>{q.moveTo(24,b-3);q.quadraticCurveTo(36,hy-6,40,hy-10);q.quadraticCurveTo(54,hy-13,55,hy-2);q.quadraticCurveTo(54,hy+6,42,hy+6);q.quadraticCurveTo(34,b+10,24,b+9);q.closePath()},lin(k,0,hy-12,0,hy+8,'#c4ec94','#6aa04a'),ln);shape(k,q=>{q.moveTo(52,hy+1);q.quadraticCurveTo(47,hy+4,43,hy+2)},null,ln,1.4);eye(k,47,hy-5,2,'#eaff6a',ln);
 shape(k,q=>{q.moveTo(-37,b+9);q.quadraticCurveTo(-36,b-29,-2,b-31);q.quadraticCurveTo(31,b-29,32,b+9);q.quadraticCurveTo(-2,b+15,-37,b+9)},lin(k,-20,b-30,16,b+12,'#a9c48e','#5a7a4a','#2f4a2a'),ln,2.4);
 k.save();k.beginPath();k.moveTo(-37,b+9);k.quadraticCurveTo(-36,b-29,-2,b-31);k.quadraticCurveTo(31,b-29,32,b+9);k.closePath();k.clip();k.strokeStyle='rgba(20,42,16,.75)';k.lineWidth=1.8;const hex=(x,y,r)=>{k.beginPath();for(let i=0;i<7;i++){const a=i*TAU/6+.52;k.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.9)}k.stroke()};hex(-3,b-16,11);hex(-23,b-10,10);hex(17,b-10,10);hex(-13,b+4,10);hex(7,b+4,10);hex(27,b+4,9);hex(-33,b+5,9);
 const gl='rgba(190,255,120,'+(.65+.3*Math.sin(ph)).toFixed(2)+')';k.shadowColor='#b8ff6a';k.shadowBlur=6*k.__s;k.strokeStyle=gl;k.lineWidth=2;k.beginPath();k.moveTo(-3,b-23);k.lineTo(-3,b-9);k.moveTo(-8,b-18);k.lineTo(2,b-14);k.moveTo(2,b-18);k.lineTo(-8,b-14);k.stroke();k.restore();
 shape(k,q=>{for(const [x,y,h] of [[-20,-27,8],[-3,-31,10],[14,-27,8]]){q.moveTo(x-5,b+y+4);q.lineTo(x,b+y-h);q.lineTo(x+5,b+y+4);q.closePath()}},'#d8e8c4',ln,1.6);ft(-28,1,'#7fb45a');ft(16,-1,'#7fb45a')}
/* อัศวินมรณะ: เกราะดำ ผ้าคลุมขาด ดาบใหญ่ */
function knight(k,u,run){const ph=u*TAU,s=run?Math.sin(ph):0,bob=run?-Math.abs(s)*1.8:Math.sin(ph)*.8,ln='#06100a',G='#5aff9a',y=GY-40+bob;aura(k,0,GY-34,40,48,'60,230,130',.34);
 shape(k,q=>{q.moveTo(-9,y-9);q.quadraticCurveTo(-24-s*3,y+12,-23-Math.sin(ph)*4,GY-6);q.lineTo(-17,GY-12);q.lineTo(-13-Math.sin(ph)*3,GY-3);q.lineTo(-7,GY-11);q.lineTo(-2,GY-5);q.lineTo(6,y-8);q.closePath()},lin(k,0,y-8,0,GY,'#5a1430','#1c0610'),ln);
 const lg=(x,d)=>{for(const [c,w] of [[ln,10],['#38424a',7]]){k.strokeStyle=c;k.lineWidth=w;k.lineCap='round';k.beginPath();k.moveTo(x,y+19);k.lineTo(x+1+s*d*4,y+29);k.lineTo(x+s*d*8,GY-4);k.stroke()}shape(k,q=>{q.moveTo(x-4+s*d*8,GY-6);q.lineTo(x+8+s*d*8,GY-5);q.lineTo(x+9+s*d*8,GY);q.lineTo(x-4+s*d*8,GY);q.closePath()},'#5a6670',ln,1.4)};lg(-5,-1);lg(5,1);
 shape(k,q=>{q.moveTo(-12,y-9);q.lineTo(12,y-9);q.lineTo(9,y+15);q.lineTo(0,y+22);q.lineTo(-9,y+15);q.closePath()},lin(k,-12,y-9,12,y+20,'#8a98a4','#3a444c','#161c20'),ln);k.save();k.shadowColor=G;k.shadowBlur=7*k.__s;k.fillStyle=G;k.beginPath();k.moveTo(0,y-4);k.lineTo(3.4,y+2);k.lineTo(0,y+8);k.lineTo(-3.4,y+2);k.closePath();k.fill();k.restore();
 k.save();k.translate(13,y-2);k.rotate(run?.35+s*.12:.2+Math.sin(ph)*.05);k.save();k.shadowColor=G;k.shadowBlur=8*k.__s;shape(k,q=>{q.moveTo(-4.6,-6);q.lineTo(-5.4,-42);q.lineTo(0,-54);q.lineTo(5.4,-42);q.lineTo(4.6,-6);q.closePath()},lin(k,-5,0,5,0,'#d8ffe8','#6adf9a','#1c5a3a'),ln);k.restore();shape(k,q=>q.rect(-10,-8,20,4.4),'#c8a03a',ln,1.4);shape(k,q=>q.rect(-1.8,-4,3.6,11),'#3a2418',ln,1.2);k.restore();
 for(const x of [-13,13])shape(k,q=>{q.moveTo(x-8,y-5);q.quadraticCurveTo(x,y-19,x+8,y-5);q.lineTo(x+5,y+1);q.lineTo(x-5,y+1);q.closePath()},lin(k,x-6,y-15,x+6,y,'#a8b6c0','#38424a'),ln);
 shape(k,q=>{q.moveTo(9,y+1);q.lineTo(16,y+3);q.lineTo(15,y+9);q.lineTo(8,y+8);q.closePath()},'#5a6670',ln,1.4);
 shape(k,q=>{q.moveTo(-9,y-11);q.quadraticCurveTo(-11,y-29,0,y-31);q.quadraticCurveTo(11,y-29,9,y-11);q.lineTo(0,y-7);q.closePath()},lin(k,-9,y-30,9,y-8,'#b8c6d0','#4a565e','#20282e'),ln);for(const d of [-1,1])shape(k,q=>{q.moveTo(d*8,y-23);q.quadraticCurveTo(d*19,y-26,d*17,y-40);q.quadraticCurveTo(d*10,y-34,d*5,y-29);q.closePath()},'#e8dcc4',ln,1.5);
 shape(k,q=>{q.moveTo(-6.5,y-20);q.lineTo(6.5,y-20);q.lineTo(3.4,y-14.5);q.lineTo(-3.4,y-14.5);q.closePath()},'#050a07');eye(k,-3,y-18,1.6,G);eye(k,3.4,y-18,1.6,G)}
/* พญานาคราช: ลำตัวขดเป็นคลื่น หงอนทอง */
function naga(k,u){const ph=u*TAU,ln='#04262c';aura(k,0,6,62,46,'90,240,240',.36);const P=[];for(let i=0;i<=22;i++){const q=i/22;P.push([-52+q*78+Math.sin(q*5.2+ph)*3,GY-9-Math.sin(q*7.4-ph)*10*(1-q*.35)-Math.pow(Math.max(0,q-.62)/.38,1.4)*38,4+Math.sin(Math.min(1,q*1.12)*2.5)*9.5])}
 const tube=(d,c)=>{k.strokeStyle=c;k.lineCap='round';k.lineJoin='round';for(let i=1;i<P.length;i++){k.lineWidth=Math.max(1,(P[i][2]+d)*1.15);k.beginPath();k.moveTo(P[i-1][0],P[i-1][1]);k.lineTo(P[i][0],P[i][1]);k.stroke()}};tube(3.4,ln);tube(0,lin(k,0,-34,0,GY,'#6af0e6','#1e9a9e','#0c5a66'));
 k.strokeStyle='rgba(230,255,240,.75)';k.lineCap='round';for(let i=3;i<P.length-1;i++){const [x,y,w]=P[i],[a,b]=P[i-1],an=Math.atan2(y-b,x-a)+Math.PI/2;k.lineWidth=1.5;k.beginPath();k.arc(x,y,w*.42,an-.9,an+.9);k.stroke()}
 shape(k,q=>{for(let i=5;i<P.length-1;i+=2){const [x,y,w]=P[i];q.moveTo(x-4,y-w*.5);q.lineTo(x-1,y-w*.5-7);q.lineTo(x+4,y-w*.5)}},'#ffcf4a',ln,1.2);
 const [hx,hy]=P[P.length-1];shape(k,q=>{q.moveTo(hx-13,hy+7);q.quadraticCurveTo(hx-19,hy-17,hx+2,hy-17);q.quadraticCurveTo(hx+13,hy-15,hx+27,hy-5);q.quadraticCurveTo(hx+29,hy,hx+22,hy+1);q.lineTo(hx+11,hy+1);q.lineTo(hx+22,hy+6);q.quadraticCurveTo(hx+8,hy+13,hx-13,hy+7)},lin(k,hx,hy-17,hx,hy+10,'#8afff2','#1e9a9e'),ln);
 shape(k,q=>{q.moveTo(hx+20,hy+1);q.lineTo(hx+18,hy+5.6);q.lineTo(hx+16,hy+1);q.moveTo(hx+15,hy+1);q.lineTo(hx+13.4,hy+4.6);q.lineTo(hx+12,hy+1)},'#fff');
 shape(k,q=>{q.moveTo(hx-12,hy-7);q.lineTo(hx-25,hy-23);q.lineTo(hx-13,hy-19);q.lineTo(hx-15,hy-35);q.lineTo(hx-3,hy-22);q.lineTo(hx+3,hy-35);q.lineTo(hx+7,hy-15);q.closePath()},lin(k,hx,hy-34,hx,hy-8,'#fff2a0','#e8951e'),ln,1.6);
 k.strokeStyle='#ffe89a';k.lineWidth=1.7;for(const d of [0,1]){k.beginPath();k.moveTo(hx+24,hy-3);k.quadraticCurveTo(hx+35,hy+4+d*4+Math.sin(ph)*3,hx+30-d*4,hy+15+Math.sin(ph+d)*3);k.stroke()}eye(k,hx+7,hy-8,2.2,'#ffe23a',ln)}
const D=VXB.DEF;
D.m_wolf=[6,126,84,.42,(k,u)=>quad(k,u,1,W)];D.m_wolf0=[4,126,84,1.6,(k,u)=>quad(k,u,0,W)];D.m_lion=[6,150,104,.5,(k,u)=>quad(k,u,1,LI)];D.m_lion0=[4,150,104,1.7,(k,u)=>quad(k,u,0,LI)];D.m_bear=[6,140,104,.62,(k,u)=>quad(k,u,1,BE)];D.m_bear0=[4,140,104,1.8,(k,u)=>quad(k,u,0,BE)];
D.m_hawk=[6,84,92,.4,(k,u)=>hawk(k,u)];D.m_turtle=[6,126,92,.8,(k,u)=>turtle(k,u,1)];D.m_turtle0=[4,126,92,1.9,(k,u)=>turtle(k,u,0)];D.m_knight=[6,104,150,.6,(k,u)=>knight(k,u,1)];D.m_knight0=[4,104,150,1.7,(k,u)=>knight(k,u,0)];D.m_naga=[8,150,128,1.1,(k,u)=>naga(k,u)];
/* ชนิดใน MSPEC → [ภาพ, ขนาด, มีท่ายืนแยกไหม] */
const MAP={wolf:['m_wolf',.62,1],lion:['m_lion',.6,1],bear:['m_bear',.72,1],hawk:['m_hawk',.7,0],turtle46:['m_turtle',.52,1],dk46:['m_knight',.5,1],naga46:['m_naga',.66,0]};
/* วาดที่จุดเท้า 0,0 ของตัวมัน (minDraw เลื่อนพิกัดและย่อขยาย/กลับข้างให้แล้ว) คืน true = วาดแล้ว */
function draw(o,t){const M=MAP[o.k];if(!M)return false;const strike=o.st==='strike',ty=M[0]+(M[2]&&!o.mv&&!strike?'0':''),l=D[ty][3],u=((t+(o.ph||0))%l)/l,s=M[1],lift=strike?-3:0;ctx.save();ctx.translate(strike?7:0,-GY*s+lift);if(strike)ctx.rotate(-.07);VXB.blit(ty,'255,200,90',u,0,0,0,s,s,1);if(o.hurt>0)VXB.blit(ty,'255,200,90',u,0,0,0,s,s,.75,true);ctx.restore();return true}
return {draw,MAP,TOP:{dk46:64,naga46:60,lion:46,bear:46,wolf:40}}})();
window.MINART=MINART;
