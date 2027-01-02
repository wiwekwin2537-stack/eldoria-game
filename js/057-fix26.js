// fix26.js (v4.34) — ข้อ 68 ส่วนที่ 3: ต้นไม้พาสซีฟแบบ POE
// 11 จุดเริ่มต้นตามอาชีพ (ผู้ฝึกหัดเริ่มกลางวง) · วงล้อ/โหนดเด่นมีภาพสกิลของแต่ละคลาส · คีย์สโตนประจำคลาส
// วงโคจรเชื่อมทุกสาย เดินข้ามไปสายอื่นได้ · ~250 จุด (แต้มสูงสุด ~89 ที่ Lv.150 = ต้องเลือกเส้นทาง)
// =====================================================================
const ORD26=['sword','paladin','dragoon','monk','ninja','archer','sniper','summoner','necro','mage','cleric'].filter(k=>CLS[k]);
const ATT26={sword:['str','vit'],paladin:['vit','str'],dragoon:['str','end'],monk:['str','agi'],ninja:['agi','str'],archer:['agi','end'],sniper:['agi','int'],summoner:['int','vit'],necro:['int','end'],mage:['int','agi'],cleric:['int','vit']};
// [โหนดเด่นวงล้อ, โหนดเด่นซ้าย, โหนดเด่นขวา, คีย์สโตน{n,fx,st}]
const NOT26={
 sword:[{dmg:.08,hp:.05},{aspd:.1,dmg:.05},{area:.2,skill:.08},{n:'ราชันย์แห่งดาบ',fx:{dmg:.18,dr:.06},st:{str:8}}],
 paladin:[{dr:.06,hp:.08},{hpr:.006,skill:.08},{dr:.05,cdr:.08},{n:'โล่สวรรค์',fx:{hp:.2,dr:.1},st:{vit:8}}],
 dragoon:[{dmg:.1},{area:.2,skill:.08},{spd:.06,crit:.04},{n:'วิญญาณมังกร',fx:{skill:.2,dmg:.08},st:{str:8}}],
 monk:[{aspd:.12},{crit:.05,dmg:.06},{hpr:.005,spd:.06},{n:'อรหันต์หมัดเหล็ก',fx:{aspd:.15,dmg:.1},st:{agi:8}}],
 ninja:[{crit:.06},{spd:.05,crit:.03},{dmg:.08},{n:'เงามรณะ',fx:{crit:.1,spd:.08},st:{agi:8}}],
 archer:[{proj:1},{crit:.05,skill:.06},{spd:.08,far:.2},{n:'เนตรเหยี่ยวเทพ',fx:{skill:.18,proj:1},st:{agi:8}}],
 sniper:[{crit:.06,dmg:.05},{skill:.12},{cdr:.1},{n:'นัดเดียวจอด',fx:{crit:.08,skill:.15},st:{agi:8}}],
 summoner:[{minion:1},{mdmg:.3},{mdur:.5,hp:.05},{n:'เจ้าป่าสรรพสัตว์',fx:{mdmg:.4,minion:1},st:{int:8}}],
 necro:[{minion:1},{mdmg:.25,mpc:.1},{hpr:.005,mdur:.4},{n:'ราชาแห่งความตาย',fx:{mdmg:.35,skill:.1},st:{int:8}}],
 mage:[{skill:.1},{area:.2},{mpr:.4,mpc:.1},{n:'ปราชญ์อาคม',fx:{skill:.22,cdr:.05},st:{int:8}}],
 cleric:[{hpr:.008},{skill:.1,mpr:.3},{cdr:.1,hp:.06},{n:'พรแห่งทวยเทพ',fx:{hp:.15,skill:.12,cdr:.08},st:{int:8}}]};
const GEN26=[['⚡','เร่งเร้า',{aspd:.1}],['⚔️','ใจนักสู้',{dmg:.06}],['🎯','สมาธิพราน',{skill:.06,aspd:.04}],['💧','ธารมานา',{mpc:.15,mpr:.2}],['🌀','วังวนพลัง',{area:.18}],
 ['💀','กองทัพเงา',{minion:1}],['🔥','สัญชาตญาณดิบ',{mdmg:.25}],['⏳','กาลเวลา',{mdur:.5,cdr:.05}],['⏱️','ร่ายไว',{cdr:.12}],['🎯','จุดตาย',{crit:.05,dmg:.04}],['❤️','หัวใจยักษ์',{hp:.1,hpr:.003}]];
const FXL26={dmg:['ดาเมจ +',1],crit:['คริติคอล +',1],spd:['ความเร็วเดิน +',1],mpr:['มานาฟื้น +',1],skill:['ดาเมจสกิล +',1],hpr:['ฟื้นเลือด ',2],hp:['เลือดสูงสุด +',1],dr:['ดาเมจที่ได้รับ -',1],far:['แรงฟื้น +',1],fac:['ใช้แรง -',1],chain:['วาป/โซ่ +',0],proj:['กระสุน +',0],mpc:['สกิลใช้มานา -',1],area:['พื้นที่สกิล +',1],minion:['สมุน +',0],mdmg:['ดาเมจสมุน +',1],mdur:['เวลาสมุน +',1],cdr:['คูลดาวน์ -',1],aspd:['ตีเร็ว +',1]};
function desc26(fx,st){const a=[];for(const k in st||{})a.push(STN_TH[k]+' +'+st[k]);for(const k in fx||{}){const L=FXL26[k];if(!L)continue;const v=fx[k];a.push(L[0]+(L[1]===1?Math.round(v*100)+'%':L[1]===2?(v*100).toFixed(1)+'%/วิ':v+(k==='minion'?' ตัว':k==='chain'?' ครั้ง':' ลูก')))}return a.join(' · ')}
const SPC26={};for(const s of PSPK)SPC26[s.k]=s;
// ---------- สร้างต้นไม้ใหม่ ----------
for(const k in PNODES)delete PNODES[k];
const ORB26={};
{const N=PNODES,TAU=Math.PI*2,K=ORD26.length,G=TAU/K,P2=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r];
 const add=(id,x,y,o)=>{N[id]=Object.assign({id,x,y,adj:[]},o);return N[id]};
 const lk=(a,b)=>{if(!N[a]||!N[b]||a===b||N[a].adj.includes(b))return;N[a].adj.push(b);N[b].adj.push(a)};
 const orb=(id,key,cx,cy,r)=>{N[id].orb=key;ORB26[key]={cx,cy,r}};
 const st1=(k,v)=>({sp:SPC26[k],n:SPC26[k].n+' +'+v,d:STN_TH[k]+' +'+v,st:{[k]:v}});
 const st2=(a,b,v)=>({sp:{c:'#c8b8ff',e:''},n:SPC26[a].n+'+'+SPC26[b].n,d:STN_TH[a]+' +'+v+' · '+STN_TH[b]+' +'+v,st:{[a]:v,[b]:v},mix:[SPC26[a].c,SPC26[b].c]});
 add('c0',0,0,{n:'จุดเริ่มต้นผู้ฝึกหัด',d:'ศูนย์กลางของทุกเส้นทาง (ผู้ฝึกหัดเริ่มที่นี่)',start:1,cls:'none',sp:{c:'#ffd84a',e:'🔰'}});
 ORD26.forEach((k,i)=>{const a=-Math.PI/2+i*G,C=CLS[k],[A,B]=ATT26[k],L=CSKILLS[k]||[],T=NOT26[k],col=C.col||'#ffd84a';
  // วงใน
  const [ix,iy]=P2(58,a);add('in'+i,ix,iy,st1(A,2));orb('in'+i,'inner',0,0,58);lk('c0','in'+i);
  // จุดเริ่มต้นคลาส
  const [sx,sy]=P2(110,a);add('S_'+k,sx,sy,{start:1,cls:k,sp:{c:col,e:C.e},n:'ประตู'+C.n,d:'จุดเริ่มต้นของ'+C.n+' · ถ้าเดินผ่านจากสายอื่น ได้ '+STN_TH[A]+' +4',st:{[A]:4},big:1});lk('in'+i,'S_'+k);
  const [p1x,p1y]=P2(148,a);add('p1_'+k,p1x,p1y,st1(A,3));lk('S_'+k,'p1_'+k);
  const [p2x,p2y]=P2(185,a);add('p2_'+k,p2x,p2y,st1(B,3));orb('p2_'+k,'mid',0,0,185);lk('p1_'+k,'p2_'+k);
  // วงล้อ + โหนดเด่น (สกิล 1)
  const [wx,wy]=P2(245,a),wk='w_'+k;for(let j=0;j<6;j++){const aa=a+Math.PI+j*Math.PI/3,o=j%2?st2(A,B,2):st1(j===0||j===3?A:B,3);add('w'+j+'_'+k,wx+Math.cos(aa)*30,wy+Math.sin(aa)*30,o);orb('w'+j+'_'+k,wk,wx,wy,30)}
  for(let j=0;j<6;j++)lk('w'+j+'_'+k,'w'+((j+1)%6)+'_'+k);lk('p2_'+k,'w0_'+k);
  const sk0=L[0];add('N0_'+k,wx,wy,{sp:{c:col},n:'แก่นแห่ง '+(sk0?sk0.n:C.n),d:desc26(T[0]),fx:T[0],st:{},big:1,ic:sk0&&sk0.n,cls:k});lk('N0_'+k,'w2_'+k);lk('N0_'+k,'w4_'+k);
  // ทางออกด้านนอก → ส้อม 3 ทาง
  const [p3x,p3y]=P2(305,a);add('p3_'+k,p3x,p3y,st1(A,4));orb('p3_'+k,'outer',0,0,305);lk('w3_'+k,'p3_'+k);
  [[-1,'L',1],[1,'R',2]].forEach(([s,t,ix2])=>{const [bx,by]=P2(345,a+s*.15);add('b'+t+'_'+k,bx,by,st1(s<0?A:B,3));lk('p3_'+k,'b'+t+'_'+k);
    const sk=L[ix2],[nx,ny]=P2(390,a+s*.17);add('N'+ix2+'_'+k,nx,ny,{sp:{c:col},n:'แก่นแห่ง '+(sk?sk.n:C.n),d:desc26(T[ix2]),fx:T[ix2],st:{},big:1,ic:sk&&sk.n,cls:k});lk('b'+t+'_'+k,'N'+ix2+'_'+k)});
  const [p4x,p4y]=P2(345,a);add('p4_'+k,p4x,p4y,st2(A,B,3));lk('p3_'+k,'p4_'+k);
  const Kd=T[3],ksk=L.length>3?L[L.length-1]:null,[kx,ky]=P2(396,a);add('K_'+k,kx,ky,{sp:{c:col,e:C.e},n:Kd.n,d:desc26(Kd.fx,Kd.st)+' (คีย์สโตนประจำ'+C.n+')',fx:Kd.fx,st:Kd.st,ks:1,big:1,ic:ksk&&ksk.n,cls:k});lk('p4_'+k,'K_'+k)});
 // วงโคจรเชื่อมระหว่างสาย
 ORD26.forEach((k,i)=>{const k2=ORD26[(i+1)%K],a=-Math.PI/2+i*G,A1=ATT26[k][0],A2=ATT26[k2][0],B1=ATT26[k][1],B2=ATT26[k2][1];
  lk('in'+i,'in'+((i+1)%K));
  let prev='p2_'+k;for(const f of [1/3,2/3]){const id='m'+i+'_'+Math.round(f*3),[x,y]=P2(185,a+G*f);add(id,x,y,f<.5?st2(A1,B1===A2?B2:A2,2):st2(A2,B2===A1?B1:B1,2));orb(id,'mid',0,0,185);lk(prev,id);prev=id}lk(prev,'p2_'+k2);
  prev='p3_'+k;[.25,.5,.75].forEach((f,j)=>{const id='o'+i+'_'+j,[x,y]=P2(305,a+G*f);
   if(j===1){const g=GEN26[i%GEN26.length];add(id,x,y,{sp:{c:'#5affd8',e:g[0]},n:g[1],d:desc26(g[2]),fx:g[2],st:{},big:1,gen:1})}
   else add(id,x,y,st1(j===0?A1:A2,4));orb(id,'outer',0,0,305);lk(prev,id);prev=id});lk(prev,'p3_'+k2)})}
// ---------- จุดเริ่ม / เปิดใช้งาน ----------
const ptStart26=()=>{const k=P.cls;return k&&k!=='none'&&PNODES['S_'+k]?'S_'+k:'c0'};
function ptLoad26(){let had=0,raw=null;try{raw=JSON.parse(localStorage.getItem('fm_pt')||'null')}catch(e){}
 const s=ptStart26();PT.a=new Set([s]);PT.sel=null;if(raw&&raw.a){had=raw.a.length;if(raw.v26&&raw.a.includes(s))for(const id of raw.a)if(PNODES[id]&&!(PNODES[id].start&&id!==s&&PNODES[id].cls===P.cls))PT.a.add(id)}
 _ptx=null;try{localStorage.setItem('fm_pt',JSON.stringify({a:[...PT.a],v26:1}))}catch(e){}
 if(had>1&&!(raw&&raw.v26))setTimeout(()=>{try{chatAnn('🌳 ต้นไม้พาสซีฟโฉมใหม่แบบ POE! คืนแต้มทั้งหมดให้แล้ว — เปิดเมนูสกิล > พาสซีฟ เพื่อวางเส้นทางใหม่')}catch(e){}},4000)}
ptLoad26();
// savePT เดิมไม่มีเวอร์ชัน → เขียนทับให้มี v26 เสมอ
setInterval(()=>{try{const s=ptStart26();
  if(!PT.a.has(s)){const used=PT.a.size>1&&![...PT.a].every(id=>id==='c0'||PNODES[id]&&PNODES[id].start);PT.a=new Set([s]);PT.sel=null;ptDirty();if(used)say('🌳 เปลี่ยนจุดเริ่มต้นต้นไม้พาสซีฟตามอาชีพใหม่ — คืนแต้มให้ทั้งหมดแล้ว');try{renderSkw()}catch(e){}}
  for(const id of PT.a)if(!PNODES[id]){PT.a.delete(id);_ptx=null}
  const raw=localStorage.getItem('fm_pt')||'';if(raw.indexOf('"v26"')<0||!raw)localStorage.setItem('fm_pt',JSON.stringify({a:[...PT.a],v26:1}))}catch(e){}},800);
{const _sv=()=>{try{localStorage.setItem('fm_pt',JSON.stringify({a:[...PT.a],v26:1}))}catch(e){}};
 const _al=ptAlloc;ptAlloc=function(id){_al(id);_sv()};
 ptReset=function(){const c=100+P.lv*20;if(ptUsed()===0)return;if(inv.coin<c){say('รีเซ็ตต้องใช้ '+c+' เหรียญ');sfx('thud');return}inv.coin-=c;PT.a=new Set([ptStart26()]);PT.sel=null;_sv();ptDirty();say('🔄 รีเซ็ตต้นไม้พาสซีฟแล้ว');sfx('ui');renderSkw()};
 window.ptReset=ptReset;window.ptAlloc=ptAlloc}
// ---------- ไอคอนสกิลขนาดเล็ก (แคช) ----------
const IC26={};
function ic26(name){if(IC26[name]!==undefined)return IC26[name];try{const c=SKICO.raw(name);if(!c)return IC26[name]=null;const d=document.createElement('canvas');d.width=d.height=80;const k=d.getContext('2d',{willReadFrequently:true});k.imageSmoothingQuality='high';k.drawImage(c,10,10,108,108,0,0,80,80);return IC26[name]=d.toDataURL('image/jpeg',.86)}catch(e){return IC26[name]=null}}
// ---------- วาดต้นไม้ (v5.121) ----------
// ทั้งผังวาดลงแผ่นเดียว (sheet) แล้วลาก/ซูมด้วยการแปะแผ่นนั้น · เดิมเป็น SVG เกือบสองพันชิ้น เบลอกับกะพริบทุกเฟรม มือถือเหลือ 6–10 เฟรมต่อวิ
// แผ่นวาดใหม่เฉพาะตอนอัปแต้ม เปลี่ยนอาชีพ หรือซูมเสร็จ · รูปสกิลทยอยวาดทีละนิดหลังเปิด · วงกะพริบ วงที่เลือก วาดทับตอนแปะ
// renderSkw (031) สร้างหน้าต่างแล้วเรียก PTREE.mount · skwView/skwZoom เรียก PTREE.view/zoom · นิ้วเดียวลาก สองนิ้วซูม แตะเลือก แตะซ้ำอัป
const PTREE=(()=>{const TAU=Math.PI*2,HALF=462,MAXS=2.5,ZMIN=.8,ZMAX=3,GOLD='#ffd36a',PALE='#e8d7a0';
 const STAR=(()=>{const L=[];let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<140;i++){const a=rnd()*TAU,d=Math.sqrt(rnd())*425;L.push([Math.cos(a)*d,Math.sin(a)*d,rnd()*1.2+.3,rnd()*.35+.08])}return L})();
 let box=null,cv=null,c=null,sh=null,q=null,s0=0,key='',W=1,H=1,D=1,raf=0,need=1,lt=0,pt=0,zt=0,zAt=0,can=[],todo=[],vx=0,vy=0,g=null;const ptr=new Map(),ICN=new Map();
 const K=()=>Math.min(W,H)*SKW.zoom/860,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),live=()=>!!box&&!skwEl.hidden&&SKW.tab==='pas'&&box.isConnected;
 const wake=()=>{need=1;if(!raf)raf=requestAnimationFrame(tick)};
 /* ---- รูปสกิลในจุดเด่น: [สี, เกือบขาวดำ] ---- */
 function mkIcon(n){const a=SKICO.raw(n);if(!a)return null;return [0,1].map(gr=>{const d=document.createElement('canvas');d.width=d.height=80;const k=d.getContext('2d');k.imageSmoothingQuality='high';k.drawImage(a,10,10,108,108,0,0,80,80);if(gr){k.globalCompositeOperation='saturation';k.globalAlpha=.88;k.fillStyle='#808080';k.fillRect(0,0,80,80)}return d})}
 /* ---- ชิ้นส่วนบนแผ่น ---- */
 const disc=(x,y,r,f,s,w,a)=>{q.globalAlpha=a==null?1:a;q.beginPath();q.arc(x,y,r,0,TAU);if(f){q.fillStyle=f;q.fill()}if(s){q.strokeStyle=s;q.lineWidth=w;q.stroke()}q.globalAlpha=1};
 const gem=(x,y,r)=>{const e=q.createRadialGradient(x-r*.2,y-r*.3,0,x-r*.2,y-r*.3,r*1.5);e.addColorStop(0,'#5a4e7e');e.addColorStop(.6,'#262036');e.addColorStop(1,'#0e0c16');return e};
 const glow=(x,y,r)=>{const e=q.createRadialGradient(x,y,r*.7,x,y,r*1.75);e.addColorStop(0,'rgba(255,211,106,.62)');e.addColorStop(.45,'rgba(255,190,80,.24)');e.addColorStop(1,'rgba(255,180,70,0)');q.fillStyle=e;q.beginPath();q.arc(x,y,r*1.75,0,TAU);q.fill()};
 const txt=(t,x,y,px,a,col,edge)=>{if(!t)return;q.globalAlpha=a;q.font='800 '+px+'px system-ui,"Noto Sans Thai",sans-serif';if(edge){q.lineWidth=3;q.strokeStyle='#0a0812';q.strokeText(t,x,y)}q.fillStyle=col||'#fff';q.fillText(t,x,y);q.globalAlpha=1};
 const own=id=>PT.a.has(id),rad=d=>d.ks?28:d.big||d.start?21:13;
 /* รูปในจุดเด่น 1 จุด ยังไม่มีรูป = เข้าคิวไว้ทยอยวาด */
 function pic(d){const R=d.ks?19:14,I=ICN.get(d.ic);if(I===undefined){todo.push(d);return}if(!I)return;const o=own(d.id);q.save();q.beginPath();q.arc(d.x,d.y,R,0,TAU);q.clip();q.globalAlpha=o?1:ptCan(d.id)?.9:.55;q.drawImage(I[o?0:1],d.x-R,d.y-R,R*2,R*2);q.restore()}
 function node(d,me,re){const o=own(d.id),cn=!o&&ptCan(d.id),x=d.x,y=d.y,col=d.sp&&d.sp.c||'#ffd84a',lit=o&&!re;
  if(d.start){const mine=d.id===me,R=d.id==='c0'?16:mine?20:16;if(lit)glow(x,y,R);q.setLineDash([3,3]);disc(x,y,R+7,null,col,1.5,mine?.9:.4);q.setLineDash([]);disc(x,y,R,gem(x,y,R),o?GOLD:col,mine?3.5:2.2);for(let j=0;j<8;j++)disc(x+Math.cos(j*TAU/8)*(R+3.5),y+Math.sin(j*TAU/8)*(R+3.5),1.6,o?'#ffe9a0':col);txt(d.sp.e,x,y+R*.36,R*1.05,o||mine||cn?1:.55)}
  else if(d.ks){const R=19;if(lit)glow(x,y,R+8);q.save();q.translate(x,y);q.rotate(Math.PI/4);q.beginPath();q.roundRect(-R-6,-R-6,R*2+12,R*2+12,5);q.fillStyle='#120e1c';q.fill();q.strokeStyle=o?GOLD:cn?PALE:'#6a5a3a';q.lineWidth=3;q.stroke();q.restore();disc(x,y,R,'#1a1426');if(d.ic)pic(d);else txt(d.sp.e||'👑',x,y+7,20,o?1:.6);disc(x,y,R,null,col,2);txt('👑',x,y-R-12,12,1)}
  else if(d.big){const R=d.gen?11:14;if(lit)glow(x,y,R+3.5);disc(x,y,R+3.5,'#120e1c',o?GOLD:cn?PALE:'#7a6a4a',2.6);if(d.ic)pic(d);else{disc(x,y,R,o?'#2a2440':'#1a1626');txt(d.sp.e||'⭐',x,y+R*.38,R*1.1,o?1:cn?.9:.5)}disc(x,y,R+3.5,null,col,.9,.8)}
  else{const R=6.5,cc=d.mix?d.mix[0]:col;if(lit)glow(x,y,R+1);disc(x,y,R,o?cc:gem(x,y,R),o?'#ffe9a0':cn?PALE:cc,o?2:1.6,o||cn?1:.8);if(d.mix){q.globalAlpha=o?1:.75;q.beginPath();q.arc(x,y,R-1.5,-Math.PI/2,Math.PI/2);q.closePath();if(o){q.fillStyle=d.mix[1];q.fill()}q.strokeStyle=d.mix[1];q.lineWidth=1;q.stroke();q.globalAlpha=1}}}
 const road=(p,A,B)=>{p.moveTo(A.x,A.y);if(A.orb&&A.orb===B.orb){const O=ORB26[A.orb];p.arc(O.cx,O.cy,O.r,Math.atan2(A.y-O.cy,A.x-O.cx),Math.atan2(B.y-O.cy,B.x-O.cx),(A.x-O.cx)*(B.y-O.cy)-(A.y-O.cy)*(B.x-O.cx)<0)}else p.lineTo(B.x,B.y)};
 const LINE=[[[2.4,'#3a3452',1],[.8,'#5a5276',.6]],[[3,'#a08a50',1],[.8,PALE,.7]],[[13,'#ffb850',.1],[8,'#ffc860',.2],[4,GOLD,1],[1.4,'#fff6c8',1]]];/* ยังไม่ถึง / เดินต่อได้ / อัปแล้ว */
 const lines=(p,n)=>{for(const [w,col,a] of LINE[n]){q.globalAlpha=a;q.lineWidth=w;q.strokeStyle=col;q.stroke(p)}q.globalAlpha=1};
 const label=(d,me)=>{if(!d.start||!d.cls||d.cls==='none')return;const m=d.id===me;txt(CLS[d.cls].n,d.x,d.y+(m?20:16)+17,m?11:9,m?1:.8,d.sp.c,1)};
 const scan=()=>{can=[];for(const id in PNODES)if(!own(id)&&ptCan(id))can.push(PNODES[id])};
 /* อัปทีละจุด: วาดทับเฉพาะเส้นกับจุดที่เปลี่ยน ไม่ต้องวาดทั้งผัง */
 function patch(id){const d=PNODES[id],me=ptStart26(),nb=d.adj.map(b=>PNODES[b]);for(const b of nb){const p=new Path2D();road(p,d,b);lines(p,own(b.id)?2:1)}for(const b of nb)node(b,me,1);node(d,me);for(const b of nb)label(b,me);label(d,me);scan()}
 /* ---- วาดทั้งผังลงแผ่น ---- */
 function paint(s){const N=PNODES,me=ptStart26(),sz=Math.ceil(HALF*2*s);if(!sh){sh=document.createElement('canvas');q=sh.getContext('2d')}sh.width=sh.height=sz;s0=s;todo=[];q.setTransform(s,0,0,s,sz/2,sz/2);q.textAlign='center';q.lineCap=q.lineJoin='round';q.imageSmoothingQuality='high';
  const bg=q.createRadialGradient(0,0,0,0,0,440);bg.addColorStop(0,'#2a2140');bg.addColorStop(.55,'#16121f');bg.addColorStop(1,'#0a0810');disc(0,0,440,bg);for(const [x,y,r,a] of STAR)disc(x,y,r,'#fff',null,0,a);
  for(const r of [58,110,148,185,305,345,396])disc(0,0,r,null,'rgba(170,150,255,.07)',r===185||r===305?10:1);
  for(const k of ORD26){const S=N['S_'+k];if(!S)continue;const r=k===P.cls?150:110,e=q.createRadialGradient(S.x,S.y,0,S.x,S.y,r),h=parseInt(CLS[k].col.slice(1),16),rgb=(h>>16)+','+(h>>8&255)+','+(h&255);e.addColorStop(0,'rgba('+rgb+','+(k===P.cls?.28:.13)+')');e.addColorStop(1,'rgba('+rgb+',0)');disc(S.x,S.y,r,e)}
  /* เส้นเชื่อม โค้งตามวงโคจร รวมเป็นสามกลุ่ม: ยังไม่ถึง / เดินต่อได้ / อัปแล้ว */
  const G=[new Path2D(),new Path2D(),new Path2D()],done=new Set();for(const id in N){const A=N[id];for(const b of A.adj){const k=id<b?id+'|'+b:b+'|'+id;if(done.has(k))continue;done.add(k);const oa=own(id),ob=own(b);road(G[oa&&ob?2:oa&&ptCan(b)||ob&&ptCan(id)?1:0],A,N[b])}}
  G.forEach(lines);for(const id in N)node(N[id],me);for(const id in N)label(N[id],me);scan();
  /* ของตัวเองกับจุดใกล้ตัวก่อน */const S=N[me]||N.c0;todo.sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y))}
 const want=()=>Math.min(MAXS,K()*D);
 function fit(){W=Math.max(1,box.clientWidth);H=Math.max(1,box.clientHeight);D=Math.min(devicePixelRatio||1,GQC.lvl==='low'?1.5:2.625);const w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
 /* ---- แปะแผ่น + วงกะพริบ ---- */
 function show(t){const S=K()*D,ox=cv.width/2-SKW.cx*S,oy=cv.height/2-SKW.cy*S,r=S/s0;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,cv.width,cv.height);
  if(Math.abs(r-1)<.002)c.drawImage(sh,Math.round(ox-sh.width/2),Math.round(oy-sh.height/2));else c.drawImage(sh,ox-sh.width/2*r,oy-sh.height/2*r,sh.width*r,sh.height*r);
  c.setTransform(S,0,0,S,ox,oy);const hw=W/2/K()+30,hh=H/2/K()+30,ring=(d,R,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(d.x,d.y,R,0,TAU);c.stroke()};
  c.globalAlpha=.35+.65*(.5+.5*Math.cos(t/207));for(const d of can)if(Math.abs(d.x-SKW.cx)<hw&&Math.abs(d.y-SKW.cy)<hh)ring(d,d.ks?28:d.big||d.start?20:11,'#fff3b0',1.6);c.globalAlpha=1;
  const s=PT.sel&&PNODES[PT.sel];if(s){c.setLineDash([4,3]);c.lineDashOffset=-t/95;ring(s,d2(s),'#fff',2);c.setLineDash([])}
  const f=PT.flash&&PNODES[PT.flash.id],u=f?(t-PT.flash.t)/900:1;if(u>=0&&u<1){c.globalAlpha=1-u;ring(f,10+u*34,GOLD,3);ring(f,6+u*20,'#fff',1.6);c.globalAlpha=1}}
 const d2=d=>d.ks?31:d.big||d.start?23:13;
 function tick(t){raf=0;if(!live()){ptr.clear();vx=vy=0;return}raf=requestAnimationFrame(tick);
  if(box.clientWidth!==W||box.clientHeight!==H){fit();need=1}
  if(Math.abs(zt-SKW.zoom)>.004){at(SKW.zoom+(zt-SKW.zoom)*(1-Math.exp(-Math.min(40,t-pt)/45)),W/2,H/2);if(Math.abs(zt-SKW.zoom)<=.01)at(zt,W/2,H/2)}
  const dt=Math.min(40,t-pt);pt=t;if(!ptr.size&&(vx||vy)){move(vx*dt,vy*dt);const f=Math.exp(-dt/150);vx*=f;vy*=f;if(Math.hypot(vx,vy)<.015)vx=vy=0}/* ปล่อยนิ้วแล้วไหลต่อ ความเร็วเป็นพิกเซลต่อ ms จอ 60 กับ 120 เท่ากัน */
  if(!s0||!ptr.size&&t-zAt>130&&Math.abs(want()/s0-1)>.015){paint(want());need=1}
  if(todo.length){const e=performance.now()+5;do{const d=todo.shift();if(ICN.get(d.ic)===undefined){let I=null;try{I=mkIcon(d.ic)}catch(x){console.warn('ptree',d.ic,x)}ICN.set(d.ic,I)}pic(d);if(d.ks)disc(d.x,d.y,19,null,d.sp.c,2)}while(todo.length&&performance.now()<e);need=1}
  if(need||t-lt>32){lt=t;need=0;show(t)}}
 /* ---- เลื่อน ซูม แตะ ---- */
 function move(dx,dy){const k=K();SKW.cx=clamp(SKW.cx-dx/k,-420,420);SKW.cy=clamp(SKW.cy-dy/k,-420,420);need=1}
 function at(z,x,y){const k=K(),wx=SKW.cx+(x-W/2)/k,wy=SKW.cy+(y-H/2)/k;SKW.zoom=clamp(z,ZMIN,ZMAX);const k2=K();SKW.cx=clamp(wx-(x-W/2)/k2,-420,420);SKW.cy=clamp(wy-(y-H/2)/k2,-420,420);zAt=performance.now();need=1}
 function hit(x,y){const k=K(),X=SKW.cx+(x-W/2)/k,Y=SKW.cy+(y-H/2)/k;let b=null,bd=1e9;for(const id in PNODES){const d=PNODES[id],r=rad(d),e=Math.hypot(d.x-X,d.y-Y);if(e<Math.max(r,20/k)&&e-r*.6<bd){bd=e-r*.6;b=id}}return b}
 function tap(id){if(!id)return;if(PT.sel===id&&ptCan(id)&&ptFree()>0){ptAlloc(id);return}PT.sel=id;sfx('ui');renderSkw()}
 const loc=e=>{const r=box.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 const two=()=>{const [a,b]=[...ptr.values()];return{d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
 function bind(){box.onpointerdown=e=>{if(e.target.closest('button'))return;const [x,y]=loc(e);ptr.set(e.pointerId,{x,y});try{box.setPointerCapture(e.pointerId)}catch(_){}vx=vy=0;if(ptr.size===1)g={x,y,t:performance.now(),moved:false};else{g.moved=true;const q2=two();g.d=q2.d;g.mx=q2.x;g.my=q2.y;g.z=SKW.zoom}wake()};
  box.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p||!g)return;const [x,y]=loc(e),dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
   if(ptr.size>=2){const n=two();move(n.x-g.mx,n.y-g.my);g.mx=n.x;g.my=n.y;at(g.z*n.d/g.d,n.x,n.y);zt=SKW.zoom;return}
   if(!g.moved){if(Math.hypot(x-g.x,y-g.y)<8)return;g.moved=true;move(x-g.x,y-g.y)}else move(dx,dy);const el=Math.max(4,e.timeStamp-(g.last||e.timeStamp-16));g.last=e.timeStamp;vx=vx*.45+dx/el*.55;vy=vy*.45+dy/el*.55};
  const up=e=>{if(!ptr.delete(e.pointerId))return;if(ptr.size){const r=[...ptr.values()][0];g={x:r.x,y:r.y,t:0,moved:true};vx=vy=0;return}if(g&&!g.moved&&e.type==='pointerup'){const [x,y]=loc(e);g=null;tap(hit(x,y));return}if(!g||!g.last||e.timeStamp-g.last>70)vx=vy=0;g=null};
  box.onpointerup=box.onpointercancel=up;box.onwheel=e=>{e.preventDefault();const [x,y]=loc(e);at(SKW.zoom*(e.deltaY<0?1.15:.87),x,y);zt=SKW.zoom;wake()}}
 return {
  /* เรียกทุกครั้งที่ renderSkw · ผังเดิม = ไม่ทำอะไร · อัปเพิ่ม 1 จุด = วาดทับจุดนั้น · นอกนั้นวาดทั้งผังในเฟรมถัดไป (หน้าต่างขึ้นก่อน) */
  mount(el){if(!cv){cv=document.createElement('canvas');cv.className='ptcv';c=cv.getContext('2d')}if(box!==el||!cv.isConnected){box=el;ptr.clear();g=null;box.prepend(cv);fit();bind()}if(!zt)zt=SKW.zoom;const k=P.cls+'|'+[...PT.a].join();
   if(k!==key||!s0){const add=s0&&key&&k.startsWith(key+',')?k.slice(key.length+1):'';key=k;if(add&&PNODES[add])patch(add);else s0=0}if(s0)show(performance.now());wake()},
  view(){zt=SKW.zoom;if(live())wake()},zoom(f){zt=clamp((zt||SKW.zoom)*f,ZMIN,ZMAX);if(live())wake();else SKW.zoom=zt},
  /* ไว้เทส: แผ่นผัง · วาดทั้งผังใหม่ */get sheet(){return sh},redo(){s0=0;wake()},
  hit,get s(){return{W,H,K:K(),sheet:s0,todo:todo.length,can:can.length,icons:ICN.size,size:sh?sh.width:0}}}
})();window.PTREE=PTREE;
// เปิดหน้าพาสซีฟครั้งแรก: ซูมไปที่จุดเริ่มของอาชีพตัวเอง
{const _o=openSkw;openSkw=function(tab){_o(tab);try{if((tab==='pas'||SKW.tab==='pas')&&!SKW._c26){SKW._c26=1;const S=PNODES[ptStart26()];SKW.cx=S.x*.85;SKW.cy=S.y*.85;SKW.zoom=Math.max(SKW.zoom,1.6);skwView()}}catch(e){}};window.openSkw=openSkw}
// การ์ดรายละเอียด: ใส่ภาพสกิลของโหนดเด่น
{const _r=renderSkw;renderSkw=function(){_r();try{if(skwEl.hidden||SKW.tab!=='pas')return;const s=PT.sel&&PNODES[PT.sel];if(!s)return;const im=s.ic&&ic26(s.ic),cd=skwEl.querySelector('.side .card.on');if(!cd)return;
  const tag=s.ks?'👑 คีย์สโตน':s.start?'🚪 จุดเริ่มต้น':s.gen?'💠 โหนดเด่นทั่วไป':s.big?'⭐ โหนดเด่น'+(s.cls&&CLS[s.cls]?' · '+CLS[s.cls].n:''):'◆ โหนดเล็ก';
  cd.insertAdjacentHTML('afterbegin','<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">'+(im?'<img src="'+im+'" style="width:40px;height:40px;border-radius:'+(s.ks?'8px':'50%')+';border:2px solid '+(s.sp&&s.sp.c||'#ffd36a')+';box-shadow:0 0 8px '+(s.sp&&s.sp.c||'#ffd36a')+'">':'')+'<small style="opacity:.8">'+tag+'</small></div>')}catch(e){}}}

// =====================================================================
