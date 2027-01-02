// =====================================================================
// 024-aura-art (v5.123) — ออร่าตีบวกชุดและอาวุธ แบบโหด ลายเส้นเดียวกับตัวละคร มอน และไอคอน (เจ้าของสั่ง 2027-01-02 "ออล่าสวยๆ โหดๆ ดุๆ")
//   ที่เดียวจริงของภาพออร่า: ชุด = draw (เรียกจาก fix60) · อาวุธ = blade
//   5 ขั้นตามตีบวกเฉลี่ยของชุด 4 ชิ้น: +4 ไฟลุกที่เท้า · +7 ไฟท่วมตัว · +10 ของประจำธาตุโคจร · +13 ปีก · +15 วงรัศมีคราสข้างหลัง+สายฟ้าแลบ (ห้ามใส่เงาสัตว์/เงาบอส เจ้าของไม่ชอบ)
//   เปลวไฟคำนวณเป็นสนามค่าแล้วย้อมสีเป็นแถบ เก็บเป็นแผ่นเฟรมวนรอบ (ทยอยทำทีละเฟรม) ตอนเล่นมีแต่วางภาพ ห้ามสร้างไล่สีทุกเฟรม
//   เพิ่มเซ็ตใหม่: เพิ่มแถวใน SETS · เทส tests/aura_art_browser_test.js
// =====================================================================
const AURAART=(()=>{
const {lg,rg,sh,ln,dot,at,P:PG,S,star,skull,cracks,glow}=SKICO.kit,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,O='#120a10';
/* ธาตุ: c=[ขอบเข้ม นอก กลาง ใน ขาวร้อน] · dark=ไฟดำ (ขอบสว่าง ไส้มืด) · g=สีแสง · ob=ของที่โคจร · gr=พื้น · w=ปีก
   f=ทรงเปลว {w กว้าง h สูง lean แผ่ออกข้าง sp หนาม am ความแรงเปลว} */
const E={
 shadow:{c:['#2a0a4a','#8a3cff','#3a1466','#160822','#05020a'],dark:1,g:'168,96,255',ob:'skull',gr:'pool',w:'rag',f:{w:25,h:90,lean:.9,sp:.5,am:1.1}},
 leaf:{c:['#0c3a14','#2fa83c','#8af04a','#eaffb0','#ffffff'],g:'140,255,90',ob:'leaf',gr:'thorn',w:'leaf',f:{w:24,h:84,lean:.8,sp:.2,am:1}},
 fire:{c:['#5a0a04','#e8300c','#ff9a1e','#ffe86a','#fffbe0'],g:'255,140,40',ob:'fire',gr:'lava',w:'drake',f:{w:25,h:92,lean:.9,sp:.35,am:1.15}},
 ice:{c:['#0c2c6a','#2c86f0','#8adcff','#e8fbff','#ffffff'],g:'130,215,255',ob:'ice',gr:'frost',w:'ice',f:{w:24,h:84,lean:.7,sp:.8,am:.9}},
 moon:{c:['#1c0a4a','#6a34e0','#c88aff','#ffe27a','#fffbe0'],g:'190,130,255',ob:'moon',gr:'moon',w:'moon',f:{w:24,h:90,lean:.8,sp:.3,am:1}},
 bolt:{c:['#0a1c6a','#1c6aff','#5ad8ff','#eaffff','#ffffff'],g:'110,210,255',ob:'bolt',gr:'volt',w:'bolt',arc:1,f:{w:23,h:94,lean:.5,sp:1.5,am:.8}},
 sun:{c:['#6a3a04','#f09a10','#ffd84a','#fff6b8','#ffffff'],g:'255,220,110',ob:'sun',gr:'sun',w:'gold',f:{w:24,h:92,lean:.6,sp:.9,am:.9}},
 blood:{c:['#2a0206','#b80c1c','#ff3a3a','#ff9a6a','#ffe8d0'],g:'255,60,60',ob:'blood',gr:'blood',w:'drake',f:{w:26,h:94,lean:1,sp:.6,am:1.25}},
 venom:{c:['#0a3a20','#22b04a','#a8f03a','#f0ffa0','#ffffff'],g:'150,255,90',ob:'venom',gr:'bog',w:'rag',f:{w:25,h:82,lean:.9,sp:.1,am:1.15}},
 sea:{c:['#04304a','#0c8ab8','#4ae8e0','#d8fff8','#ffffff'],g:'90,240,225',ob:'drop',gr:'wave',w:'fin',f:{w:25,h:84,lean:1.1,sp:.1,am:1.05}},
 star:{c:['#1c1a5a','#5a5ae8','#ffd86a','#fff8d0','#ffffff'],g:'255,230,150',ob:'star',gr:'star',w:'star',arc:0,f:{w:24,h:94,lean:.6,sp:.9,am:.95}}};
const mk=(k,o)=>Object.assign({k},E[k],o);
const SETS=[/* ลำดับตรงกับเซ็ตในเกม (SETN12) */
 mk('shadow'),
 mk('leaf',{}),
 mk('fire',{}),
 mk('ice',{}),
 mk('moon',{}),
 mk('bolt',{}),
 mk('leaf',{c:['#043a3a','#0fa08a','#5af0c0','#e0fff0','#ffffff'],g:'100,255,210'}),
 mk('fire',{c:['#3a0a04','#c83a08','#ff7a14','#ffd04a','#fff4c0']}),
 mk('shadow',{c:['#1c0a5a','#b06aff','#4a1c8a','#1a0a30','#08030f'],g:'200,150,255'}),
 mk('sun',{}),
 mk('sun',{c:['#5a0a4a','#e83aa8','#ff9ad8','#fff0b0','#ffffff'],g:'255,160,230'}),
 mk('leaf',{c:['#0c2a08','#4a9a14','#a8f02a','#f4ffa0','#ffffff'],g:'170,255,80'}),
 mk('venom',{c:['#04302a','#0fa07a','#4af0b0','#e0ffd8','#ffffff'],g:'80,255,200',w:'fin'}),
 mk('ice',{c:['#0a1c4a','#2a5ae0','#6ab4ff','#dcf0ff','#ffffff'],g:'120,180,255'}),
 mk('sun',{}),
 mk('blood',{}),
 mk('shadow'),
 mk('ice',{c:['#1c3a7a','#4ab0f0','#b8f0ff','#ffffff','#ffffff'],g:'190,240,255'}),
 mk('venom',{}),
 mk('blood',{c:['#2a0402','#d8240c','#ff6a14','#ffd04a','#fff4c0'],g:'255,100,40',gr:'lava',ob:'fire'}),
 mk('sea',{}),
 mk('star',{})];
SETS.forEach((d,i)=>{d.seed=[0,11.3,5.7,2.9,17.1,8.4,14.2,21.5,26.8,3.6,19.4,7.9,12.6,23.1,15.8,1.9,28.3,9.5,24.7,6.2,18.6,13.4][i]||i*3.7});
/* ความคม: จุดต่อหน่วยแมพ */
let R=2,RF=1.5;const C=new Map(),PJ=[],JOB=[],LIM=34e6;let MEM=0;/* PJ ชิ้นภาพนิ่งที่ค้างทำ (ทำก่อน) · JOB เฟรมเปลวที่ค้างทำ */
/* เกินเพดานแล้วทิ้งแผ่นที่ไม่ได้ใช้เกิน .7 วิ เก่าสุดก่อน (ที่กำลังใช้อยู่ถูกแตะทุกเฟรม) */
const keep=(key,s)=>{s.b=s.c.width*s.c.height*4;s.u=performance.now();MEM+=s.b;C.set(key,s);if(MEM>LIM){const old=[...C.entries()].filter(e=>e[1]!==s&&s.u-e[1].u>700).sort((a,b)=>a[1].u-b[1].u);for(const [k,v] of old){if(MEM<LIM*.8)break;C.delete(k);MEM-=v.b;v.dead=1}}return s};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=max(1,Math.ceil(w));c.height=max(1,Math.ceil(h));return c};
/* ชิ้นภาพนิ่ง 1 ชิ้น วาดครั้งเดียวเก็บไว้ · เข้าคิวทำทีละชิ้น ระหว่างรอเป็นแผ่นใส (ทำรวดเดียวทุกชิ้นในเฟรมแรกแล้วมือถือสะดุด) */
const part=(key,x,y,w,h,f)=>{const q=key+'|'+R;let s=C.get(q);if(s){s.u=performance.now();return s}const c=cv(w*R,h*R),r=R;s=keep(q,{c,x,y,w,h,ok:false});PJ.push(()=>{if(s.dead)return;const k=c.getContext('2d'),r0=R;R=r;try{k.scale(r,r);k.translate(-x,-y);f(k);s.ok=true}finally{R=r0}});return s};
/* ---------- สนามเปลวไฟ: ค่าสุ่มแบบวนรอบแนวตั้ง เลื่อนขึ้นครบหนึ่งรอบ = เฟรมสุดท้ายต่อเฟรมแรกสนิท ---------- */
const NZ=(()=>{const a=new Float32Array(4096);let s=7919;for(let i=0;i<4096;i++){s=(s*16807)%2147483647;a[i]=s/2147483647}return a})();
const vn=(u,v,pv)=>{const iu=Math.floor(u),iv=Math.floor(v),fu=u-iu,fv=v-iv,su=fu*fu*(3-2*fu),sv=fv*fv*(3-2*fv),a=((iv%pv)+pv)%pv,b=(a+1)%pv,x=iu&63,y=(iu+1)&63,p=NZ[a*64+x],q=NZ[a*64+y],r=NZ[b*64+x],t=NZ[b*64+y];return p+(q-p)*su+(r-p+(p-q-r+t)*su)*sv};
const FW=112,FH=136,FN=12,GY=12;/* กรอบเปลวท่วมตัว: เท้าอยู่เหนือขอบล่าง GY */
function field(D,ph,out){const q=D.f,W0=q.w,H0=q.h,sd=D.seed||0;let i=0;for(let j=0;j<FH;j++){const y=FH-GY-j-.5,up=max(0,y)/H0,bw=y<0?W0*Math.sqrt(max(0,1-(y/8)*(y/8))):W0*(1-Math.pow(up,1.8)),sw=(sin(TAU*(y/52-ph)+sd)*4.4+sin(TAU*(y/25-ph*2)+1.7+sd)*1.7)*up;
  for(let p=0;p<FW;p++){const x0=p-FW/2+.5,x=x0+sw,ax=abs(x),sg=x<0?-1:1,u=(ax-y*q.lean*.34)*sg,o=sg<0?31:0;
   const nn=vn(u/8.2+20+o+sd,y/25-ph*3,3)*.55+vn(u/4.4+40+o+sd,y/12.5-ph*6,6)*.31+vn(u/2.4+9+o,y/6.4-ph*12,12)*.14;
   const z=(u/11.5+nn*1.1+sd)%1,tip=1-abs((z<0?z+1:z)-.5)*2;
   let I=(bw-ax)/17+.3+(nn-.5)*(1.15+up*2)*q.am+(tip-.5)*(.28+up*1.15)*(.55+q.sp);
   if(y<0)I-=.25*(-y/8);I-=max(0,abs(x0)-FW/2+9)*.2+max(0,9-j)*.16;/* ไส้ร้อนเริ่มสูงต่ำตามลิ้นไฟ ริมช้ากว่ากลาง (ถ้าตัดตามความสูงอย่างเดียวจะเห็นเป็นกล่องสีตรงๆ ที่โคน) */const cap=min(.9,.34+max(0,y-ax*.55+(nn-.5)*46+(tip-.5)*13)*.03);out[i++]=I>cap?cap:I}}}
/* เปลวหน้าเท้า: แถวไฟเตี้ยโค้งตามพื้น อยู่หน้าตัว */
const LW=88,LH=48,LN=12,LG=14;
function low(D,ph,out){const q=D.f,sd=(D.seed||0)+13;let i=0;for(let j=0;j<LH;j++)for(let p=0;p<LW;p++){const x=p-LW/2+.5,ax=abs(x)/38,c=Math.sqrt(max(0,1-ax*ax)),y=LH-LG-j-.5+c*11,hh=(2.4+24*Math.pow(ax,1.45))*Math.pow(c,.55),u=x+y*.3*(x<0?-1:1);
  const nn=vn(u/6.2+5+sd,y/17-ph*2,2)*.56+vn(u/3.3+15+sd,y/8.5-ph*4,4)*.3+vn(u/1.9+25,y/4.25-ph*8,8)*.14,z=(u/8+nn+sd)%1,tip=1-abs((z<0?z+1:z)-.5)*2;
  out[i++]=ax>=1?-1:(hh-y)/8+.1+(nn-.5)*(1.25+y/16)*q.am+(tip-.5)*(.5+y/18)*(.55+q.sp)-max(0,3.4-y)*.32}}
/* เปลวบนอาวุธ: โคนที่ 0,0 ปลายขึ้นบน ยาว 44 กลางใบโปร่งให้เห็นอาวุธ */
const BW=34,BH=68,BN=10,BG=10;
function edge(D,ph,out){const q=D.f,sd=(D.seed||0)+41;let i=0;for(let j=0;j<BH;j++){const y=BH-BG-j-.5,w=y<0?5*Math.sqrt(max(0,1-(y/6)*(y/6))):y<36?5:5*max(-1.4,1-(y-36)/9);for(let p=0;p<BW;p++){const x=p-BW/2+.5,ax=abs(x),u=(ax-y*.3)*(x<0?-1:1)+(x<0?31:0);
  const nn=vn(u/5+3+sd,y/17-ph*3,3)*.58+vn(u/2.7+13+sd,y/8.5-ph*6,6)*.42,z=(u/6.5+nn+sd)%1,tip=1-abs((z<0?z+1:z)-.5)*2;out[i++]=(w-ax)/6.4+.34+(nn-.5)*(1.3+max(0,y)/34)*q.am+(tip-.5)*(.5+max(0,y)/60)*(.55+q.sp)-max(0,ax-BW/2+4)*.3}}}
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const lut=(D,fr,bl)=>{const L=new Uint8ClampedArray(1024*4),c=D.c.map(hx),put=(a,b,c0,c1,o0,o1)=>{for(let i=Math.round(a*512);i<Math.round(b*512)&&i<1024;i++){const t=(i/512-a)/(b-a),p=i*4;for(let k=0;k<3;k++)L[p+k]=c0[k]+(c1[k]-c0[k])*t;L[p+3]=(o0+(o1-o0)*t)*255}};
 if(D.dark){const h=hx('#ecd0ff');put(0,.07,c[1],c[1],0,.9);put(.07,.2,h,c[1],1,1);put(.2,.36,c[1],c[2],.97,.96);put(.36,2,c[2],c[4],.95,.92)}
 else{put(0,.04,c[0],c[0],0,.95);put(.04,.15,c[0],c[0],.96,.96);put(.15,.46,c[1],c[1],.97,.97);put(.46,.5,c[1],c[2],.97,.97);put(.5,.84,c[2],c[2],.97,.97);put(.84,.89,c[2],c[3],.97,.97);put(.89,2,c[3],c[4],.97,.92)}
 if(fr)for(let i=3;i<L.length;i+=4)L[i]*=.9;if(bl)for(let i=Math.round(.5*512);i<1024;i++)L[i*4+3]*=max(.16,1-(i/512-.5)*2.6);return L};
/* ย้อมสี: ขยายสนามแบบเกลี่ยแล้วค่อยตัดแถบ ขอบเลยคมแม้สนามหยาบ */
function paint(k,F,W,H,L,ox,rf){const w=Math.round(W*rf),h=Math.round(H*rf),im=k.createImageData(w,h),d=im.data;let p=0;for(let j=0;j<h;j++){const v=min(H-1.001,max(0,(j+.5)/rf-.5)),a=v|0,fv=v-a,r0=a*W,r1=r0+W;for(let i=0;i<w;i++){const u=min(W-1.001,max(0,(i+.5)/rf-.5)),b=u|0,fu=u-b,x=F[r0+b],y=F[r0+b+1],z=F[r1+b],t=F[r1+b+1],q=x+(y-x)*fu+(z-x+(x-y-z+t)*fu)*fv;if(q>0){const m=min(1023,q*512|0)*4;d[p]=L[m];d[p+1]=L[m+1];d[p+2]=L[m+2];d[p+3]=L[m+3]}p+=4}}k.putImageData(im,ox,0)}
const KEY=D=>D.key||(D.key=D.c.join('')+D.k+D.seed);
function sheet(D,kind){const fr=kind==='low',bl=kind==='bl',W=bl?BW:fr?LW:FW,H=bl?BH:fr?LH:FH,N=bl?BN:fr?LN:FN,rf=RF,key=kind+KEY(D)+'|'+rf;let s=C.get(key);if(s){s.u=performance.now();return s}const w=Math.round(W*rf),h=Math.round(H*rf),c=cv(w*N,h),k=c.getContext('2d');s=keep(key,{c,w,h,n:0,N,W,H});const F=new Float32Array(W*H);let L=null;
 for(let f=0;f<N;f++)JOB.push(()=>{if(s.dead)return;L=L||lut(D,fr,bl);(bl?edge:fr?low:field)(D,f/N,F);paint(k,F,W,H,L,f*w,rf);s.n=f+1});return s}
function work(ms){const t0=performance.now();while((PJ.length||JOB.length)&&performance.now()-t0<ms)(PJ.length?PJ:JOB).shift()()}
/* ---------- พื้นใต้เท้า (วาดแบบมองจากบน แล้วบี้ตอนวาง) ---------- */
const rim=(k,d,D,w=2.6)=>{ln(k,d,D.c[0],w+3);ln(k,d,D.c[1],w);ln(k,d,D.c[3],w*.38)};
const circ=r=>'M'+r+' 0A'+r+' '+r+' 0 1 1 '+-r+' 0A'+r+' '+r+' 0 1 1 '+r+' 0';
const scorch=(k,r,a=.72)=>{k.fillStyle=rg(k,0,0,r,'rgba(6,2,8,'+a+')','rgba(6,2,8,'+a*.8+')','rgba(6,2,8,0)');k.fillRect(-r,-r,r*2,r*2)};
const GR={
 lava(k,D){scorch(k,48);cracks(k,0,0,11,38,77,D.c[0],7,1);cracks(k,0,0,11,38,77,D.c[1],4,1);cracks(k,0,0,11,38,77,D.c[2],2.2,1);cracks(k,0,0,11,38,77,D.c[4],.9,1);glow(k,0,0,30,D.g,.5)},
 frost(k,D){scorch(k,46,.5);for(let i=0;i<12;i++)at(k,0,0,i*TAU/12,1,()=>{const l=i%2?30:43;sh(k,PG([8,0],[l*.62,-4.6],[l,0],[l*.62,4.6]),lg(k,0,-4,0,4,D.c[3],D.c[1]),{w:1.5,o:D.c[0]});if(!(i%2))for(const s of [-1,1])ln(k,'M26 0L33 '+s*7,D.c[2],1.8)});rim(k,circ(20),D,2)},
 pool(k,D){scorch(k,50,.92);for(let j=0;j<2;j++)for(let i=0;i<6;i++)at(k,0,0,i*TAU/6+j*.5,1,()=>{const d='M8 0C20 '+(j?-4:-12)+' 34 -10 '+(j?34:45)+' '+(j?8:6);ln(k,d,D.c[1],j?2.4:5);ln(k,d,j?'#ecd0ff':'#0a0412',j?.9:3)});rim(k,circ(15),{c:[D.c[4],D.c[1],0,'#ecd0ff']},2.2)},
 thorn(k,D){scorch(k,46,.5);for(const [r,n,p] of [[36,9,0],[27,7,.4]]){let d='';for(let i=0;i<=72;i++){const a=i/72*TAU,q=r+sin(a*n+p)*3.4;d+=(i?'L':'M')+(cos(a)*q).toFixed(1)+' '+(sin(a)*q).toFixed(1)}ln(k,d,O,5.4);ln(k,d,D.c[0],3.8);ln(k,d,D.c[1],2)
   for(let i=0;i<n*2;i++){const a=(i+.5)/(n*2)*TAU;at(k,cos(a)*(r+(i%2?3:-3)),sin(a)*(r+(i%2?3:-3)),a+(i%2?PI/2:-PI/2),1,()=>sh(k,PG([-3,0],[0,-8],[3,0]),D.c[3],{w:1.2,o:D.c[0]}))}}},
 volt(k,D){scorch(k,46,.6);const zig=(r,n,s)=>{let d='',q=s;for(let i=0;i<=n;i++){q=(q*16807)%2147483647;const a=i/n*TAU,z=r+(i%2?4:-4)+(q%5-2);d+=(i?'L':'M')+(cos(a)*z).toFixed(1)+' '+(sin(a)*z).toFixed(1)}return d+'Z'};rim(k,zig(38,26,7),D,2.6);rim(k,zig(25,16,77),D,1.8);for(let i=0;i<6;i++)at(k,0,0,i*TAU/6+.3,1,()=>{const d='M12 0L20 -4L19 2L30 -2';rim(k,d,D,1.8)})},
 moon(k,D){scorch(k,46,.62);rim(k,circ(41),D,2);rim(k,circ(33),D,1.2);for(let i=0;i<8;i++)at(k,0,0,i*TAU/8,1,()=>{at(k,37,0,0,1,()=>i%2?star(k,0,0,6,D.c[3]):sh(k,'M2 -4.4A4.6 4.6 0 1 0 2 4.4A5.4 5.4 0 0 1 2 -4.4Z',D.c[3],{w:1,o:D.c[0]}))});sh(k,'M8 -24A25 25 0 1 0 8 24A28 28 0 0 1 8 -24Z',lg(k,-20,-20,10,20,D.c[3],D.c[2]),{w:2,o:D.c[0]})},
 sun(k,D){scorch(k,44,.45);for(let i=0;i<16;i++)at(k,0,0,i*TAU/16,1,()=>sh(k,PG([22,-4.6],[i%2?36:45,0],[22,4.6]),lg(k,22,0,44,0,D.c[3],D.c[1]),{w:1.5,o:D.c[0]}));rim(k,circ(21),D,3);rim(k,circ(14),D,1.6);for(let i=0;i<8;i++)at(k,0,0,i*TAU/8,1,()=>ln(k,'M15.6 0L19.4 0',D.c[3],2))},
 blood(k,D){scorch(k,50,.9);let d='';for(let i=0;i<=8;i++){const a=i*3*TAU/8-PI/2;d+=(i?'L':'M')+(cos(a)*34).toFixed(1)+' '+(sin(a)*34).toFixed(1)}rim(k,d,D,2);rim(k,circ(36),D,3);rim(k,circ(44),D,1.2);for(let i=0;i<8;i++)at(k,0,0,i*TAU/8+.39,1,()=>sh(k,PG([37,-3.6],[49,0],[37,3.6]),D.c[2],{w:1.3,o:D.c[0]}))},
 bog(k,D){scorch(k,46,.6);sh(k,'M-38 4C-44 -14 -24 -20 -18 -30C-6 -42 14 -34 20 -28C38 -30 46 -12 38 2C46 16 30 30 18 28C8 42 -14 38 -20 28C-36 30 -42 16 -38 4Z',rg(k,0,0,44,D.c[2],D.c[1],D.c[0]),{w:2.6,o:O});for(const [x,y,r] of [[-16,-10,6],[10,-18,4.6],[20,6,6.4],[-6,14,5],[-26,10,3.4],[4,0,3]]){dot(k,x,y,r+1.3,D.c[0]);dot(k,x,y,r,D.c[2]);dot(k,x-r*.3,y-r*.35,r*.34,'#ffffff')}},
 wave(k,D){scorch(k,44,.4);for(const [r,n,w] of [[40,12,2.4],[30,9,2],[20,7,1.6]])for(let i=0;i<n;i++)at(k,0,0,i*TAU/n,1,()=>{const q=TAU/n*r*.5;at(k,r,0,0,1,()=>rim(k,'M0 '+-q+'Q7 '+-q*.3+' 0 0Q-3 '+q*.5+' 1 '+q,D,w))})},
 star(k,D){scorch(k,46,.62);for(const [n,r0,r1,rot] of [[8,12,30,0],[4,10,44,0],[4,10,36,PI/4]]){const q=[];for(let i=0;i<n*2;i++){const a=rot+i*PI/n,r=i%2?r0:r1;q.push([cos(a)*r,sin(a)*r])}sh(k,PG(...q),lg(k,-30,-30,30,30,D.c[3],D.c[2]),{w:1.8,o:D.c[0]})}rim(k,circ(38),D,1.4)}};
const SPIN={lava:0,bog:0,pool:-.5,frost:.25,thorn:.3,volt:1.6,moon:.45,sun:.5,blood:-.5,wave:.35,star:.4};
/* ใบหนามขอบเลื่อย: โคนที่ 0,0 ยาว l กว้างครึ่ง w */
const thornLeaf=(k,l,w,D)=>{const n=5,q=[[0,0]],e=t=>w*Math.pow(sin(PI*Math.pow(t,.72)),.8);for(let i=1;i<=n;i++){const t=i/(n+1);q.push([l*(t-.05),-e(t)*.8],[l*(t+.09),-e(t)-2.4])}q.push([l,0]);for(let i=n;i>=1;i--){const t=i/(n+1);q.push([l*(t+.09),e(t)+2.2],[l*(t-.05),e(t)*.78])}const m=PG(...q);sh(k,m,lg(k,0,-w,l*.3,w,D.c[2],D.c[1],D.c[0]),{w:1.7,o:O});k.fillStyle='rgba(0,16,4,.3)';k.fill(PG([0,0],...q.slice(n*2+1)));ln(k,'M1 0L'+(l-3)+' 0',D.c[3],1.5);for(let i=1;i<=n-1;i++){const t=i/(n+1);ln(k,'M'+l*t+' 0L'+l*(t+.11)+' '+-e(t)*.66+'M'+l*t+' 0L'+l*(t+.11)+' '+e(t)*.66,D.c[2],.9,.8)}};
/* ---------- ปีก (วาดข้างขวา โคนที่ไหล่ 0,0) ---------- */
const WG={
 drake(k,D){const T=[[70,-46],[74,-16],[60,12],[38,26]],m='M0 2L17 -30L36 -52Q54 -56 70 -46Q62 -32 74 -16Q58 -10 60 12Q46 6 38 26Q26 10 5 14Z';sh(k,m,lg(k,6,-10,72,-10,D.c[0],D.c[1],D.c[2]),{w:2.6,o:O});k.save();k.clip(S(m));for(const [x,y] of T){ln(k,'M36 -52Q'+(x*.62+10)+' '+(y*.5-14)+' '+x+' '+y,'rgba(0,0,0,.28)',7)}ln(k,'M4 12Q26 8 36 22M10 4Q36 -4 56 8',D.c[2],1.4,.7);k.restore();
  for(const [x,y] of T){const d='M36 -52Q'+(x*.62+10)+' '+(y*.5-14)+' '+x+' '+y;ln(k,d,O,5);ln(k,d,D.c[1],2.6);ln(k,d,D.c[3],.9)}const a='M0 4L17 -30L36 -52';ln(k,a,O,10);ln(k,a,D.c[0],6.6);ln(k,a,D.c[1],3.6);ln(k,a,D.c[3],1.1);sh(k,'M31 -50C28 -58 32 -66 40 -68C37 -62 38 -56 41 -52Z','#fff6e0',{w:1.7,o:O});for(const [x,y] of T)dot(k,x,y,2.2,D.c[3])},
 rag(k,D){const a0=D.dark?'#0a0414':'#04120a',a1=D.dark?'#1c0a34':'#0c3018',hi=D.dark?'#ecd0ff':D.c[3],m='M0 2L16 -30L34 -54Q54 -60 74 -48Q64 -42 70 -30L60 -30L68 -12L54 -16L60 4L46 -4L48 18L36 6L32 26L22 10L4 15Z';k.save();k.shadowColor='rgb('+D.g+')';k.shadowBlur=9*R;ln(k,m,D.c[1],3);k.restore();sh(k,m,lg(k,0,-20,72,-20,a0,a1,a0),{w:3,o:D.c[1]});for(const d of ['M34 -54Q58 -46 60 -30','M34 -54Q50 -34 54 -16','M34 -54Q40 -26 46 -4','M34 -54Q30 -20 32 8'])ln(k,d,a0,4),ln(k,d,D.c[1],1.3);k.globalCompositeOperation='destination-out';for(const [x,y,r] of [[56,-38,3.4],[46,-20,2.6],[38,-10,3],[26,-8,2.2]]){k.beginPath();k.ellipse(x,y,r,r*1.8,.5,0,TAU);k.fill()}k.globalCompositeOperation='source-over';const a='M0 4L16 -30L34 -54';ln(k,a,D.c[1],9);ln(k,a,a0,6.4);ln(k,a,hi,.9);sh(k,'M30 -52C26 -60 30 -70 39 -72C35 -65 37 -58 40 -54Z',D.c[1],{w:1.4,o:a0})},
 ice(k,D){for(const [a,l,w] of [[.5,30,7],[.16,44,8],[-1.28,46,7],[-.2,58,9],[-.98,62,9],[-.6,74,11]])at(k,0,-4,a,1,()=>{sh(k,PG([2,0],[l*.3,-w],[l*.8,-w*.55],[l,0],[l*.8,w*.5],[l*.3,w]),lg(k,0,-w,0,w,D.c[3],D.c[2],D.c[1]),{w:2.2,o:D.c[0]});k.fillStyle='rgba(255,255,255,.75)';k.fill(PG([4,0],[l*.3,-w*.8],[l*.78,-w*.42],[l*.96,0]));k.fillStyle=D.c[1];k.globalAlpha=.4;k.fill(PG([l*.3,w],[l*.8,w*.5],[l,0],[l*.5,0]));k.globalAlpha=1;ln(k,'M4 0L'+(l-2)+' 0','#ffffff',.8)});sh(k,PG([1,-13],[6,-4],[2,8],[-3,-3]),lg(k,-3,-10,6,8,D.c[2],D.c[1]),{w:1.8,o:D.c[0]})},
 leaf(k,D){const a='M0 4C12 -14 20 -34 40 -52';for(const [t,an,l,w] of [[.98,-.78,42,8],[.84,-.2,48,9],[.64,.2,46,9],[.43,.54,38,8],[.22,.9,28,7]]){const x=40*t*t+6*t,y=4-56*t;at(k,x,y,an,1,()=>thornLeaf(k,l,w,D))}ln(k,a,O,9);ln(k,a,'#4a2c12',6);ln(k,a,'#8a5a2a',2.4);for(const [x,y,r,z] of [[4,-5,-2.2,1],[10,-16,-1.9,1.2],[18,-29,-1.8,1.3],[29,-42,-1.6,1.4],[41,-53,-.9,1.8]])at(k,x,y,r,z,()=>sh(k,PG([0,-3],[11,0],[0,3]),'#fff6d0',{w:1.3,o:O}))},
 gold(k,D){for(const [n,l,y0,a0,a1] of [[6,40,6,-.3,.72],[7,58,-2,-1.2,.34],[6,34,-6,-1.35,-.2]])for(let i=0;i<n;i++){const t=i/(n-1),a=a0+(a1-a0)*t,q=l*(1.06-abs(t-.35)*.5);at(k,4+(1-t)*5,y0-(1-t)*10,a,1,()=>{sh(k,'M0 -4C'+q*.4+' -8 '+q*.85+' -6 '+q+' 1C'+q*.8+' 6 '+q*.35+' 6 0 4Z',lg(k,0,0,q,0,D.c[1],D.c[2],D.c[3]),{w:1.8,o:D.c[0]});ln(k,'M4 0Q'+q*.5+' -2 '+(q-5)+' .6','rgba(255,255,255,.85)',1.1)})}},
 bolt(k,D){for(const [a,l,w] of [[.5,34,6],[.1,52,7],[-1.16,54,7],[-.32,68,8],[-.76,78,9]])at(k,0,-2,a,1,()=>{const q=PG([0,-3],[l*.34,-w],[l*.3,-w*.2],[l*.66,-w*.9],[l*.6,-w*.1],[l,0],[l*.54,w*.8],[l*.6,w*.15],[l*.2,w],[l*.26,w*.2],[0,3]);k.save();k.shadowColor=D.c[1];k.shadowBlur=6*R;k.fillStyle=D.c[1];k.fill(q);k.restore();sh(k,q,lg(k,0,0,l,0,D.c[1],D.c[2],D.c[3]),{w:2,o:D.c[0]});ln(k,'M4 0L'+l*.34+' -2L'+l*.34+' 1L'+l*.9+' 0','#ffffff',1.3)})},
 moon(k,D){for(const [a,l,w] of [[.62,34,9],[.2,50,11],[-.24,64,13],[-.7,78,15]])at(k,0,-2,a,1,()=>{const d='M0 3Q'+l*.34+' '+-w*1.5+' '+l*.72+' '+-w*1.28+'Q'+l*.92+' '+-w*1.1+' '+l+' '+w*.55+'Q'+l*.8+' '+-w*.5+' '+l*.56+' '+-w*.42+'Q'+l*.26+' '+-w*.3+' 0 9Z';sh(k,d,lg(k,0,0,l,0,D.c[0],D.c[1],D.c[2],D.c[3]),{w:2.2,o:O});ln(k,'M5 0Q'+l*.36+' '+-w*1.28+' '+l*.72+' '+-w*1.1+'Q'+l*.88+' '+-w*.94+' '+(l-2)+' '+w*.16,D.c[4],1.2,.85)});
  const m='M0 4Q16 -18 14 -42';ln(k,m,O,8);ln(k,m,D.c[1],5);ln(k,m,D.c[3],1.1);sh(k,'M9 -38C2 -46 4 -62 20 -66C13 -58 14 -48 20 -40Z',D.c[3],{w:1.8,o:O})},
 fin(k,D){const T=[[58,-62],[76,-34],[72,-4],[54,20],[30,28]],m='M0 0Q20 -40 58 -62Q58 -48 76 -34Q64 -22 72 -4Q56 0 54 20Q40 14 30 28Q16 14 0 8Z';sh(k,m,lg(k,0,-10,74,-20,D.c[0],D.c[1],D.c[2]),{w:2.6,o:O});for(const [x,y] of T){const d='M0 2Q'+x*.5+' '+(y*.5-8)+' '+x+' '+y;ln(k,d,O,4.6);ln(k,d,D.c[2],2.4);ln(k,d,D.c[3],.9);dot(k,x,y,2.3,D.c[3])}k.save();k.clip(S(m));for(const r of [24,40,56])ln(k,'M'+r+' -60Q'+(r+14)+' -14 '+(r-10)+' 30','rgba(255,255,255,.35)',1.6);k.restore()},
 star(k,D){for(const [a,l,w] of [[.52,30,5],[.18,46,6],[-1.2,48,6],[-.2,60,7],[-.94,64,7],[-.58,78,9]])at(k,0,-3,a,1,()=>{sh(k,PG([0,0],[l*.24,-w],[l,0],[l*.24,w]),lg(k,0,0,l,0,D.c[1],D.c[2],D.c[3]),{w:2,o:D.c[0]});k.fillStyle='rgba(255,255,255,.7)';k.fill(PG([3,0],[l*.24,-w*.8],[l*.96,0]));star(k,l+3,0,7,D.c[3])})}};
/* ---------- ของที่โคจรรอบตัว (ศูนย์กลาง 0,0 กว้างราว 20) ---------- */
const OB={
 fire(k,D){const d='M0 -15C5 -9 11 -5 9.6 3C8.4 10 3.6 12.6 0 12.6C-4.6 12.6 -9.6 9 -9.4 2.4C-9.2 -3 -5.4 -5.6 -4.8 -11C-2.4 -9.4 -1.6 -7.2 -1.4 -4.8C.8 -7.6 1.4 -11 0 -15Z';sh(k,d,D.c[1],{w:1.8,o:D.c[0]});at(k,0,3,0,.72,()=>{k.fillStyle=D.c[2];k.fill(S(d))});at(k,0,5.4,0,.44,()=>{k.fillStyle=D.c[3];k.fill(S(d))});dot(k,0,7.4,2.2,D.c[4])},
 skull(k,D){SKICO.kit.flame(k,0,-1,16,0,['#1a0830',D.c[2],D.c[1],D.c[1]],1.3);skull(k,0,2,.4,{c:['#ffffff','#d8c8ec','#6a4a9a'],e:D.g})},
 leaf(k,D){at(k,0,0,-.7,1,()=>{sh(k,'M-11 0C-6 -8 6 -7 12 0C6 7 -6 7 -11 0Z',lg(k,0,-6,0,6,D.c[3],D.c[1]),{w:1.6,o:O});ln(k,'M-10 0L10 0',D.c[0],1.2)})},
 ice(k,D){sh(k,PG([0,-12],[5.4,-3],[3.4,10],[-3.4,10],[-5.4,-3]),lg(k,-5,0,5,0,'#ffffff',D.c[2],D.c[1]),{w:1.7,o:D.c[0]});ln(k,'M0 -10L0 8','#ffffff',1)},
 moon(k,D){sh(k,'M2 -10A10 10 0 1 0 2 10A12 12 0 0 1 2 -10Z',lg(k,-8,-8,4,8,'#ffffff',D.c[3],D.c[2]),{w:1.7,o:D.c[0]})},
 bolt(k,D){sh(k,PG([2,-13],[-6,2],[-1,2],[-3,12],[7,-3],[1.6,-3]),lg(k,0,-12,0,12,'#ffffff',D.c[2],D.c[1]),{w:1.9,o:D.c[0]})},
 sun(k,D){for(let i=0;i<8;i++)at(k,0,0,i*TAU/8,1,()=>sh(k,PG([5,-2.6],[11.4,0],[5,2.6]),D.c[2],{w:1.1,o:D.c[0]}));dot(k,0,0,6.8,D.c[0]);dot(k,0,0,5.4,D.c[2]);dot(k,-1,-1,3,D.c[4])},
 blood(k,D){sh(k,PG([0,-13],[4,-2],[2.6,7],[0,12],[-2.6,7],[-4,-2]),lg(k,-4,0,4,0,D.c[3],D.c[1],D.c[0]),{w:1.7,o:O});ln(k,'M0 -11L0 9',D.c[4],.9)},
 venom(k,D){skull(k,0,0,.42,{c:['#f4ffd8',D.c[2],D.c[1]],d:'#04180c',e:D.g})},
 drop(k,D){sh(k,'M0 -11C5 -4 8 0 7 5C6 10 -6 10 -7 5C-8 0 -5 -4 0 -11Z',lg(k,-5,-6,5,8,'#ffffff',D.c[2],D.c[1]),{w:1.7,o:D.c[0]});ln(k,'M-3.4 1Q-3.6 5 0 6','#ffffff',1.3)},
 star(k,D){sh(k,PG([0,-12],[2.6,-2.6],[12,0],[2.6,2.6],[0,12],[-2.6,2.6],[-12,0],[-2.6,-2.6]),lg(k,-8,-8,8,8,'#ffffff',D.c[2]),{w:1.6,o:D.c[0]})}};
/* ---------- วงรัศมีหลังตัว (+15): กลางมืดแบบคราส ขอบลุก ศูนย์กลาง 0,0 รัศมีราว 56 · เจ้าของไม่เอาเงาสัตว์/เงาบอส ---------- */
const dark=(k,r,D,a=.62)=>{k.fillStyle=rg(k,0,0,r,'rgba(6,2,12,'+a*.55+')','rgba(6,2,12,'+a*.8+')','rgba(6,2,12,'+a+')');k.beginPath();k.arc(0,0,r,0,TAU);k.fill()};
const teeth=(k,n,f)=>{for(let i=0;i<n;i++)at(k,0,0,i*TAU/n,1,()=>f(i))};
const HL={
 fire(k,D){dark(k,38,D);teeth(k,18,i=>{const l=i%2?52:61;sh(k,'M33 -6.4C42 -8 '+(l-10)+' -9 '+l+' -1C'+(l-9)+' -1 43 5 33 6.4Z',lg(k,33,0,l,0,D.c[3],D.c[2],D.c[1]),{w:1.9,o:D.c[0]})});rim(k,circ(36),D,4.6);rim(k,circ(28),D,1.4);teeth(k,12,()=>ln(k,'M30 0L33 0',D.c[3],2.2))},
 shadow(k,D){k.save();k.shadowColor='rgb('+D.g+')';k.shadowBlur=10*R;teeth(k,14,i=>{const l=i%2?50:63;k.fillStyle=D.c[1];k.fill(PG([32,-5.4],[l,1.6],[32,5.4]))});k.restore();teeth(k,14,i=>{const l=i%2?46:57;k.fillStyle='#0a0414';k.fill(PG([32,-3.6],[l,1.2],[32,3.6]))});dot(k,0,0,38,'#ecd0ff');dot(k,0,0,36.6,D.c[1]);dot(k,0,0,34.4,'#07030e');k.strokeStyle='rgba('+D.g+',.55)';k.lineWidth=1.3;for(const q of [24,15]){k.beginPath();k.arc(0,0,q,0,TAU);k.stroke()}teeth(k,6,()=>ln(k,'M15 0L24 0','rgba('+D.g+',.7)',1.6))},
 ice(k,D){dark(k,36,D,.5);teeth(k,16,i=>{const l=i%2?48:63,w=i%2?3.6:5.4;sh(k,PG([30,-w*.7],[l*.78,-w],[l,0],[l*.78,w],[30,w*.7]),lg(k,0,-w,0,w,'#ffffff',D.c[2],D.c[1]),{w:1.8,o:D.c[0]});ln(k,'M32 0L'+(l-3)+' 0','#ffffff',.9)});rim(k,circ(33),D,3.4);teeth(k,6,()=>{ln(k,'M0 0L29 0',D.c[2],1.5,.8);for(const q of [-1,1])ln(k,'M17 0L24 '+q*6,D.c[2],1.3,.8)})},
 leaf(k,D){dark(k,36,D,.5);teeth(k,14,i=>{const l=i%2?50:62;at(k,30,0,0,1,()=>thornLeaf(k,l-28,i%2?5:7,D))});let d='';for(let i=0;i<=90;i++){const a=i/90*TAU,q=32.5+sin(a*11)*2.6;d+=(i?'L':'M')+(cos(a)*q).toFixed(1)+' '+(sin(a)*q).toFixed(1)}ln(k,d,O,6.4);ln(k,d,D.c[0],4.6);ln(k,d,D.c[2],1.6);teeth(k,11,()=>at(k,35,0,PI/2,1,()=>sh(k,PG([-2.6,0],[0,-7],[2.6,0]),'#fff6d0',{w:1.2,o:O})))},
 moon(k,D){k.save();k.shadowColor='rgb('+D.g+')';k.shadowBlur=9*R;dot(k,0,0,50,D.c[2]);k.restore();dot(k,0,0,51.6,D.c[0]);dot(k,0,0,49.4,D.c[3]);k.save();k.beginPath();k.arc(0,0,49.4,0,TAU);k.clip();k.fillStyle=rg(k,-16,-16,78,'#fffbe0',D.c[3],D.c[2],D.c[1]);k.fillRect(-52,-52,104,104);for(const [x,y,q] of [[-22,-8,8],[-6,-30,5.4],[18,-24,7],[-30,16,4.6],[26,8,5],[-8,26,6.4]]){dot(k,x,y,q,'rgba(120,70,190,.3)');dot(k,x+1,y+1,q*.72,'rgba(90,40,160,.26)')}k.restore();dot(k,15,-7,42,'rgba(10,3,24,.9)');k.strokeStyle=D.c[2];k.lineWidth=1.4;k.beginPath();k.arc(15,-7,42,0,TAU);k.stroke()},
 bolt(k,D){dark(k,40,D);const zig=(q,n,s,A)=>{let d='',z=s;for(let i=0;i<n;i++){z=(z*16807)%2147483647;const a=i/n*TAU,w=q+(i%2?A:-A)+(z%5-2)*.7;d+=(i?'L':'M')+(cos(a)*w).toFixed(1)+' '+(sin(a)*w).toFixed(1)}return d+'Z'};rim(k,zig(33,30,7,2.4),D,2.4);teeth(k,8,i=>{const l=i%2?54:65;sh(k,PG([30,0],[39,-7.4],[l,0],[39,7.4]),lg(k,0,-7,0,7,'#ffffff',D.c[2],D.c[1]),{w:2.1,o:D.c[0]});ln(k,'M32 0L'+(l-4)+' 0','#ffffff',1.1);at(k,0,0,PI/8,1,()=>{ln(k,'M36 2L43 -3.4L44 1.6L55 -2',D.c[0],5);ln(k,'M36 2L43 -3.4L44 1.6L55 -2',D.c[2],2.8);ln(k,'M36 2L43 -3.4L44 1.6L55 -2','#ffffff',1.1)})})},
 sun(k,D){dark(k,34,D,.5);teeth(k,24,i=>{const l=i%3===0?64:i%3===1?50:55,w=i%3===0?5:3.4;sh(k,PG([31,-w],[l,0],[31,w]),lg(k,31,0,l,0,D.c[1],D.c[2],D.c[3]),{w:1.6,o:D.c[0]})});rim(k,circ(33),D,5);teeth(k,24,()=>dot(k,33,0,1.3,'#fff'));rim(k,circ(24),D,1.8);teeth(k,8,()=>sh(k,PG([16,-2],[22.6,0],[16,2]),D.c[2],{w:1,o:D.c[0]}))},
 blood(k,D){k.save();k.shadowColor='rgb('+D.g+')';k.shadowBlur=10*R;teeth(k,16,i=>{const l=i%2?51:64;k.fillStyle=D.c[1];k.fill(PG([32,-6],[l,2],[32,6]))});k.restore();teeth(k,16,i=>{const l=i%2?51:64;sh(k,PG([32,-5],[l,2],[32,5]),lg(k,32,0,l,0,D.c[2],D.c[1],D.c[0]),{w:1.8,o:O})});dot(k,0,0,38.4,O);dot(k,0,0,36.6,D.c[2]);k.save();k.beginPath();k.arc(0,0,35,0,TAU);k.clip();k.fillStyle=rg(k,-10,-12,58,D.c[2],D.c[1],D.c[0]);k.fillRect(-36,-36,72,72);for(const [x,y,q] of [[-14,-6,6],[6,-18,4.4],[14,8,6.6],[-8,16,4]])dot(k,x,y,q,'rgba(20,0,4,.3)');k.restore();cracks(k,4,-4,7,30,33,'rgba(20,0,4,.75)',2.6,1);cracks(k,4,-4,7,30,33,D.c[3],1,1)},
 venom(k,D){dark(k,36,D,.55);teeth(k,12,i=>{const l=i%2?50:61;sh(k,'M31 -6.6C42 -7.4 '+(l-6)+' -5 '+l+' 5C'+(l-12)+' 1.4 41 4.6 31 6.6Z',lg(k,31,0,l,0,'#ffffff','#f4ffd0',D.c[2]),{w:1.9,o:O})});rim(k,circ(33),D,5);teeth(k,9,i=>{const q=3+(i%3)*1.2;dot(k,33,0,q+1.3,D.c[0]);dot(k,33,0,q,D.c[2]);dot(k,32,-1,q*.35,'#fff')});rim(k,circ(23),D,1.6)},
 sea(k,D){dark(k,36,D,.5);teeth(k,11,()=>{sh(k,'M30 -10C42 -12 56 -8 60 2C61 8 54 11 50 6.6C52 6.8 54 5 52.6 2C49 -3 41 2 31 10Z',lg(k,31,-8,58,6,D.c[1],D.c[2],D.c[3]),{w:1.9,o:D.c[0]});ln(k,'M35 -6Q48 -8 55 0','#ffffff',1.2)});rim(k,circ(32),D,4);rim(k,circ(23),D,1.5)},
 star(k,D){dark(k,38,D);for(const [n,q0,q1,a] of [[16,30,48,PI/16],[8,22,63,0]]){const q=[];for(let i=0;i<n*2;i++){const b=a+i*PI/n,z=i%2?q0:q1;q.push([cos(b)*z,sin(b)*z])}sh(k,PG(...q),lg(k,-40,-40,40,40,D.c[3],D.c[2],D.c[1]),{w:1.9,o:D.c[0]})}dot(k,0,0,25,D.c[0]);dot(k,0,0,23,'rgba(20,16,70,1)');for(const [x,y,q] of [[-9,-7,5],[8,5,6],[5,-12,3.4],[-7,10,3.4]])star(k,x,y,q,D.c[3]);rim(k,circ(38),D,1.6)}};
const HSP={fire:.5,shadow:-.35,ice:.28,leaf:.3,moon:0,bolt:.7,sun:.4,blood:-.4,venom:.35,sea:.6,star:.4};
/* ---------- สายฟ้าแลบรอบตัว 6 แบบ ---------- */
function arcs(D){return part('ar'+KEY(D),0,0,6*70,90,k=>{let s=4241;const r=()=>(s=(s*16807)%2147483647)/2147483647,w=D.dark?'#ecd0ff':D.c[4];
 const bolt=(q,a)=>{for(const [c,z] of [[D.c[0],3.1],[D.c[1],2],[w,.8]])for(let j=1;j<q.length;j++)ln(k,'M'+q[j-1].map(v=>v.toFixed(1)).join(' ')+'L'+q[j].map(v=>v.toFixed(1)).join(' '),c,z*a*(1.15-j/q.length*.75))};
 for(let i=0;i<6;i++){const sd=i%2?1:-1,c=i*70+35,q=[[c+sd*(20+r()*8),8+r()*10]];let y=q[0][1];for(let j=0;y<84&&j<9;j++){const w=j%2?2+r()*9:10+r()*12;y=min(87,y+(j%3===1?3+r()*3:8+r()*9));q.push([c+sd*(13+w),y])}const n=2+(r()*2|0),b=[q[n]];for(let j=1;j<4;j++)b.push([q[n][0]+sd*(j*4+r()*2),q[n][1]+j*4*(j%2?-.4:1)]);bolt(b,.8);bolt(q,1)}})}
const soft=D=>part('gl'+D.g,-50,-50,100,100,k=>{k.fillStyle=rg(k,0,0,50,'rgba('+D.g+',.55)','rgba('+D.g+',.2)','rgba('+D.g+',0)');k.fillRect(-50,-50,100,100)});
const ground=D=>part('g'+KEY(D)+D.gr,-60,-60,120,120,k=>{k.fillStyle=rg(k,0,0,60,'rgba(4,0,8,.6)','rgba(4,0,8,.42)','rgba(4,0,8,0)');k.fillRect(-60,-60,120,120);GR[D.gr](k,D)});
/* ---------- ประกอบ ---------- */
const SC=[0,.42,.6,.68,.72,.76],SX=[0,.6,.86,.95,1,1.02],LVL=a=>a>=15?5:a>=13?4:a>=10?3:a>=7?2:a>=4?1:0;
/* ท่าตามทิศที่หัน: ปีกอยู่ด้านหลังตัวเสมอ · หันข้าง = ปีกสองข้างกางไปข้างหลัง วงรัศมีเห็นเป็นวงด้านข้าง · หันหลัง = ปีกทับแผ่นหลัง วงรัศมียังอยู่หลังหัว (วาดทับหน้าแล้วบังตัวกับปีกหมด)
   list=[ด้าน,ขนาด,ความทึบ] ของปีก · ox โคนปีก · hx,hs ตำแหน่งกับความกว้างของวงรัศมี */
const POSE={r:{ox:-7,list:[[-1,.62,.7],[-1,1,1]],front:false,rs:1,hx:-17,hs:.36,b:-1},l:{ox:7,list:[[1,.62,.7],[1,1,1]],front:false,rs:-1,hx:17,hs:.36,b:1},d:{ox:0,list:[[-1,1,1],[1,1,1]],front:false,rs:1,hx:0,hs:1,b:0},u:{ox:0,list:[[-1,1,1],[1,1,1]],front:true,rs:1,hx:0,hs:1,b:0}},pose=d=>POSE[d]||POSE.d;
const img=(s,x,y,sx=1,sy=sx)=>ctx.drawImage(s.c,x+s.x*sx,y+s.y*sy,s.w*sx,s.h*sy);
const frame=(s,i,x,y,w,h)=>{if(s.n)ctx.drawImage(s.c,(i%s.n)*s.w,0,s.w,s.h,x,y,w,h)};
function wings(D,x,y,t,po,sp,lite){const w=part('w'+KEY(D)+D.w,-10,-82,98,120,k=>WG[D.w](k,D)),f=sin(t*(2.8+sp*4))*(.13+sp*.05)+sp*.16;for(const [s,k,a] of po.list){if(lite&&a<1)continue;ctx.save();ctx.globalAlpha*=a;ctx.translate(x+po.ox+s*4,y-31);ctx.scale(s*k*.86,.86);ctx.rotate(f-.04);ctx.drawImage(w.c,w.x,w.y,w.w,w.h);ctx.restore()}}
/* วงรัศมี: แผ่นเดียวหมุนในระนาบของมันเอง แล้วบีบกว้างตามมุมที่หัน */
function halo(D,x,y,t,po){const s=part('h'+KEY(D)+D.k,-68,-68,136,136,k=>HL[D.k](k,D)),k=.86+sin(t*2.1)*.025;
 ctx.save();ctx.translate(x+po.hx,y-57);ctx.scale(k*po.hs,k);if(HSP[D.k])ctx.rotate(t*HSP[D.k]*(po.rs||1));ctx.drawImage(s.c,s.x,s.y,s.w,s.h);ctx.restore()}
function orbit(D,x,y,t,lv,front,lite){const o=part('o'+KEY(D)+D.ob,-16,-18,32,34,k=>OB[D.ob](k,D)),n=(lv>=5?4:3)-(lite?1:0);for(let i=0;i<n;i++){const a=t*2.1+i*TAU/n,d=sin(a);if(d>0!==front)continue;const ox=cos(a)*43,oy=d*17+sin(t*3+i*2)*2,s=(.58+.14*d)*(lv>=5?1.1:1);ctx.save();ctx.translate(x+ox,y-27+oy);ctx.scale(s,s);if(D.ob==='moon'||D.ob==='star'||D.ob==='sun')ctx.rotate(t*5+i);else if(D.ob==='blood'||D.ob==='ice')ctx.rotate(cos(a)*.5);else if(D.ob==='leaf')ctx.rotate(t*4+i);ctx.drawImage(o.c,o.x,o.y,o.w,o.h);ctx.restore()}}
/* I={a ตีบวกเฉลี่ย, tier เซ็ต} · o={dir ทิศที่หัน, lean เอนไปข้างหลังตอนวิ่ง, sp ความเร็ว 0-1, air อยู่บนสัตว์ขี่, q คุณภาพภาพ 0-2, lite แบบเบาสำหรับเพื่อน (ไม่วาดปีกข้างไกล ของโคจรน้อยลง)} */
function draw(front,I,x,y,t,o={}){const lv=LVL(I.a);if(!lv)return;const D=SETS[I.tier]||SETS[2],q=o.q==null?2:o.q,po=pose(o.dir),z=SC[lv],fi=t*14|0,sp=o.sp||0,ln=o.lean||0,bx=x-ln*9;
 fit();
 ctx.save();
 if(!front){
  if(!o.air){const g=ground(D),gs=.5+lv*.06;ctx.save();ctx.translate(x,y);ctx.scale(gs,gs*.42);if(SPIN[D.gr])ctx.rotate(t*SPIN[D.gr]);ctx.drawImage(g.c,g.x,g.y,g.w,g.h);ctx.restore()}
  if(lv>=5)halo(D,x,y,t,po);
  if(lv>=4&&!po.front)wings(D,x,y,t,po,sp,o.lite);
  if(q>1){const s=soft(D);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=.5+.1*sin(t*5);img(s,x,y-26,1.3*z);ctx.restore()}
  const s=sheet(D,'f'),h=z*(1+(o.dir==='d'?.1:o.dir==='u'?-.12:0)*sp);ctx.save();ctx.translate(bx,y);if(ln)ctx.transform(1,0,ln,1,0,0);frame(s,fi,-FW/2*SX[lv],-(FH-GY)*h+2,FW*SX[lv],FH*h);ctx.restore();
 }else{
  if(!o.air){const s=sheet(D,'low'),w=.38+z*.5;ctx.save();ctx.translate(bx,y+1);if(ln)ctx.transform(1,0,ln*.8,1,0,0);frame(s,fi+5,-LW/2*w,-(LH-LG)*w,LW*w,LH*w);ctx.restore()}
  if(lv>=4&&po.front)wings(D,x,y,t,po,sp,o.lite);
  if(q&&(lv>=5||D.arc&&lv>=2)&&(t*9|0)%(lv>=5?2:3)===0){const s=arcs(D),i=(t*9|0)*7%6;ctx.drawImage(s.c,i*70*R,0,70*R,90*R,x-35,y-76,70,90)}}
 if(lv>=3)orbit(D,x,y,t,lv,front,o.lite);ctx.restore()}
/* ความคมตามขนาดที่วาดจริง + ทยอยทำเฟรมเปลวที่ค้าง เฟรมเกมละไม่เกิน ~4 ms */
function fit(){const m=ctx.getTransform(),s=Math.hypot(m.a,m.b);R=s<1.3?1.25:s<1.9?1.75:s<2.6?2.25:3;RF=max(1,R*.72);if(PJ.length||JOB.length)tick()}
let wt=-99;function tick(){const n=performance.now();if(n-wt>12){wt=n;work(4)}}
const q0=()=>{try{const l=GQC.lvl;return l==='low'?0:l==='med'?1:2}catch(e){return 2}};
/* ตัวเรา: เรียกจากชั้นล่างสุด/บนสุดของตัวละคร (HERO_PIPE.deco) */
/* seat: 1 บนสัตว์ขี่ 2 นั่งเก้าอี้ (RIDE เรียกเองนอกกรอบตัดสะโพก รอบที่มากับตัวคนจึงข้าม) */
let lean=0,lt=0;
function self(front,seat){if(RIDE.on||window.__IN_OTHER8||window.__lbav65||P.dead||ctx.canvas&&!ctx.canvas.isConnected)return;const I=info60();if(!I)return;const t=performance.now()/1000,air=seat===1,sp=P.mv?isRun()?1:.5:0;
 if(!front){const dt=min(.05,max(0,t-lt));lt=t;const g=P.dir==='r'?.5*sp:P.dir==='l'?-.5*sp:0;lean+=(g-lean)*min(1,dt*7);if(abs(lean)<.004)lean=0}
 window.AURA60PH=front;try{draw(front,I,P.x,P.y,t,{dir:P.dir,lean:air?0:lean,sp,air,q:q0()})}finally{window.AURA60PH=false}
 if(front&&!air){const D=SETS[I.tier]||SETS[2],b=pose(P.dir).b;if(Math.random()<min(.42,I.a*.026))rfxP(P.x+b*8*sp+(Math.random()-.5)*34,P.y-4-Math.random()*40,(b*40*sp)+(Math.random()-.5)*12,-28-Math.random()*26,.75,D.g,1.5+Math.random(),'ember')}}
/* คนอื่น: วาดสดทุกเฟรมรอบแผ่นภาพของเขา (แผ่นภาพวาดแค่วิละ 3-15 ครั้ง ถ้าใส่ออร่าในแผ่นจะกระตุก) · เต็มแบบได้ 2/4/6 คนต่อเฟรมตามคุณภาพภาพ ที่เหลือเหลือแค่ไฟ */
function of(o){if(!o.armor||o.dead||!o.fx||!o.fx.e)return null;const I=auraSet60(o.armor,s=>o.fx.e[s]);return I.a>=4?I:null}
let bt=-1,bn=0;
function other(front,o,I){if(!I||window.__lbav65)return;const f=document.timeline?document.timeline.currentTime:0;if(f!==bt){bt=f;bn=0}const Q=q0();if(!front)bn++;if(bn>2+Q*2)I={a:min(I.a,9),tier:I.tier};const air=!!(o.fx&&o.fx.mo),sp=o.mv?o.run?1:.5:0,d=o.dir||'d';draw(front,I,o.x,o.y-(air?RIDE.up(o.fx.m):0),performance.now()/1000+(o.ph||0),{dir:d,lean:air?0:d==='r'?.5*sp:d==='l'?-.5*sp:0,sp,air,q:min(1,Q),lite:1})}
/* อาวุธ: โคน (x0,y0) ถึงปลาย (x1,y1) · D ธาตุ · L ระดับตีบวก · k ขนาด */
function blade(x0,y0,x1,y1,D,L,k=1){const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);if(len<1)return;fit();const s=sheet(D,'bl'),t=performance.now()/1000;const w=(L>=15?1.25:L>=10?1.08:L>=7?.92:.72)*k,sy=max(len/40,.34*k);ctx.save();ctx.translate(x0,y0);ctx.rotate(Math.atan2(dx,-dy));ctx.globalAlpha*=L>=7?1:.55+L*.05;frame(s,t*15|0,-BW/2*w,-(BH-BG)*sy,BW*w,BH*sy);
 if(L>=15&&(t*11|0)%2===0){const a=arcs(D),i=(t*11|0)*5%6;ctx.globalAlpha*=.9;ctx.drawImage(a.c,i*70*R,0,70*R,90*R,-15,-len-8,30,len+14)}ctx.restore()}
/* กำปั้น: เปลวก้อนสั้นห่อหมัด ฐานอยู่ใต้หมัดนิดเดียว · a=0 ลุกขึ้นบน */
function fist(x,y,a,D,L){fit();const s=sheet(D,'bl'),t=performance.now()/1000,w=L>=15?1.02:L>=10?.9:L>=7?.8:.66;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha*=L>=7?1:.55+L*.05;frame(s,(t*15|0)+(x|0)%5,-BW/2*w,-(BH-BG)*w*.5+5,BW*w,BH*w*.5);ctx.restore()}
let nb=0;const _b=blade;/* cnt: ให้ตัววาดอาวุธรู้ว่ารอบนี้มีเปลวแล้ว ไม่วาดซ้ำสองชั้น */
const RB={...E.bolt,k:'boltY',c:['#4a3000','#ffae00','#ffe24a','#fffbd0','#ffffff'],g:'255,226,80',seed:4.4},RD={};
const theme=(el,tier)=>el&&E[el]?(el==='bolt'?RB:RD[el]||(RD[el]=Object.assign({k:el,seed:6.6},E[el]))):SETS[tier]||SETS[2];
return{SETS,E,C,JOB,PJ,theme,blade:(...a)=>{nb++;_b(...a)},fist:(...a)=>{nb++;fist(...a)},cnt:()=>nb,sheet,work,part,draw,self,of,other,pose,LVL,GR,WG,OB,HL,arcs,FW,FH,FN,mem:()=>MEM,clear(){C.clear();PJ.length=JOB.length=0;MEM=0}}})();
window.AURAART=AURAART;
