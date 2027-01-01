/* v5.117 ตัดไม้-ขุดแร่แบบมีจังหวะ (เจ้าของสั่ง 2027-01-01 "content ยังคิดไม่ออก อย่างการตัดต้นไม้ขุดแร่")
   1) จังหวะแม่น: วงหดรอบต้นไม้/แร่ กดตีตอนวงหดพอดี = แรง 2 เท่า ต่อเนื่องได้ของเพิ่ม · กดค้าง = ตีธรรมดาเหมือนเดิม
   2) ต้นไม้ทอง/แร่ดารา: ทุก 10 นาทีบางต้น/บางก้อนกลายเป็นของหายาก ทุกคนเห็นต้นเดียวกัน (แฮชจากฉาก+คีย์+เวลาเซิร์ฟเวอร์) ใครตัดไปแล้วรอบนั้นหมดสิทธิ์ (field.js ส่ง gu)
   3) ตัวอะไรโผล่: ตัดไม้ในแมพมอน มีโอกาสเจอผีต้นไม้/โกเลมแร่ ล้มได้หีบ
   4) ต้นไม้ยักษ์/แร่ยักษ์: โผล่กลางทุ่งทุกครึ่งชั่วโมง 12 นาที เลือดอยู่ที่เซิร์ฟเวอร์ (field.js gq/gh/gs/gd) ช่วยกันตี ทุกคนได้ของ
   ของที่ได้เฉพาะทางนี้: แก่นไม้ทอง (hwood) แก่นแร่ดารา (score) ใช้ปลุกพลังอุปกรณ์ (211)
   จุดเรียก: attack (031) press() · hitTree (016) hitOre/zMine (031) chop15 (046) dmg()/gone()/loot() · setDead/rewardOre/onSnap (185) · วาดก่อนตัวเลขดาเมจ (031)
   เทส tests/gather_test.js */
const GATHER210={
 PER:.72,WIN:.11,SLOT:600e3,RARE:{field:46,z:22},
 o:null,t0:0,last:0,n:0,sum:0,pf:0,best:0,used:new Map(),cache:{k:''},tip:0,
 POP:{t:['golem','ผีต้นไม้พันปี',['#6a8a3a','#2a3a14','#ffe27a']],o:['golem','โกเลมแร่คลั่ง',['#8a96b8','#2a3046','#7fe8ff']]},
 /* ---------- พื้นฐาน ---------- */
 tree(o){return o.giant?o.giant==='tree':o.wood!==undefined||!!(OREK[o.kind]&&OREK[o.kind].tree)},
 xy(o){return o.px!=null?[o.px,o.ty*T+26]:o.x!=null?[o.x,o.y+8]:[o.tx*T+16,o.ty*T+24]},
 alive(o){return o.giant?this.G.on&&this.G.hp>0:o.px!=null||o.x!=null?o.alive!==false:map[o.ty][o.tx]===ORE},
 sc(){try{return netScene()}catch(e){return ''}},
 slot(){return Math.floor(srvNow()/this.SLOT)},
 key(o){return (o.wood!==undefined&&o.size!==undefined?'t':'o')+o.tx+','+o.ty},
 snd(k,o,fb){const r=window.SKSND209&&SKSND209.play(k,Object.assign({v:.95},o),'gather');if(!r&&fb)sfx(fb);return r},
 /* ---------- 1) จังหวะ ---------- */
 press(){const t=performance.now()/1000,d=t-this.t0,p=d%this.PER,e=Math.min(p,this.PER-p);this.pf=this.o&&this.alive(this.o)&&t-this.last<3.4&&d>this.PER*.55&&e<this.WIN?1:0;this.t0=t},
 /* ตีโดนหนึ่งครั้ง: คืนดาเมจจริง · ย้ายไปต้นใหม่ภายใน 8 วิ คอมโบไม่หลุด */
 dmg(o,dm){const now=performance.now()/1000,first=this.o!==o;if(first){this.o=o;this.sum=0;if(now-this.last>8)this.n=0}this.last=now;const [x,y]=this.xy(o),h=o.giant?60:this.tree(o)?34:18;
  if(!this.pf){if(first&&this.n)return dm;if(this.n>1)dmgTxt(x,y-h-10,'หลุดจังหวะ','#aab4c4');this.n=0;if(!this.tip&&this.last){this.tip=1;if(!this.seen()){say('💡 กดตีตอนวงหดพอดี = ตีแรง 2 เท่า ต่อเนื่องได้ของเพิ่ม')}}return dm}
  this.pf=0;this.n++;this.sum++;this.best=Math.max(this.best,this.n);this.seen(1);
  this.snd(this.n>=5?'p3':this.n>=3?'p2':'pf',{cd:0});dmgTxt(x,y-h-12,this.n>1?'แม่น ×'+this.n:'แม่น!',this.n>=5?'#ff9a3a':'#ffe27a',true);
  const pal=this.tree(o)?['#f4ffd8','#c8f07a','#5ab03a']:['#ffffff','#bfe8ff','#5aa8ff'];VXB.add('hitbig',x,y-h*.5,{pal,sx:.5+.05*Math.min(6,this.n),sy:.5+.05*Math.min(6,this.n)});if(this.n>=3)VXB.add('star',x,y-h*.5,{pal,sx:.8,sy:.8});shake(3+Math.min(4,this.n*.6),.14);return dm*2},
 seen(v){try{if(v){if(!this._s){this._s=1;localStorage.setItem('fm_g210','1')}return true}return this._s||(this._s=localStorage.getItem('fm_g210')==='1')}catch(e){return !!this._s}},
 /* ---------- 2) ของหายาก ---------- */
 hash(s){let x=2166136261;for(let i=0;i<s.length;i++)x=Math.imul(x^s.charCodeAt(i),16777619)>>>0;x^=x>>>15;x=Math.imul(x,2246822507)>>>0;return (x^x>>>13)>>>0},
 pick(sc,key,slot){const n=sc==='field'?this.RARE.field:/^z:/.test(sc)?this.RARE.z:0;return n>0&&this.hash(sc+'|'+key+'|'+slot)%n===0},
 usedOf(sc){const s=this.slot();let u=this.used.get(sc);if(!u||u.slot!==s){u={slot:s,set:new Set()};this.used.set(sc,u)}return u},
 setUsed(sc,keys){const u=this.usedOf(sc);for(const k of keys||[])u.set.add(k);this.cache.k=''},
 isRare(o){if(o.giant)return false;if(o.r210!=null)return !!o.r210;const sc=this.sc(),k=this.key(o);return this.pick(sc,k,this.slot())&&!this.usedOf(sc).set.has(k)},
 /* ล้ม/แตกแล้ว (ใครตัดก็ตาม): จำว่ารอบนี้ใช้ไปแล้ว และจำไว้กับต้นว่าเป็นของหายากไหม ให้ loot ใช้ตอนต้นล้มถึงพื้น */
 gone(o){const r=this.isRare(o);o.r210=r?1:0;this.usedOf(this.sc()).set.add(this.key(o));this.cache.k='';return r},
 rares(){const C=this.cache,n=performance.now();if(C.k&&C.D===D&&n<C.t)return C.L;/* ถูกถามทุกต้นทุกเฟรม: ตรวจฉากกับเวลาแค่ 4 ครั้ง/วิ */C.t=n+250;C.D=D;const sc=this.sc(),s=this.slot(),Zm=D&&D.zone,L0=sc==='field'?0:Zm&&Zm.ores?1:2;if(L0===2||!/^(field|z:\d+)$/.test(sc)){C.k='-';return C.L=this.NONE}const k=sc+s+(Zm?Zm.ores.length:0);
  if(C.k!==k){C.k=k;C.L=(L0?Zm.ores:trees.concat(ores)).filter(o=>this.pick(sc,this.key(o),s)&&!this.usedOf(sc).set.has(this.key(o))&&!o.border)}return C.L},NONE:[],
 /* ---------- ของที่ได้ ---------- */
 loot(o,x,y){const tree=this.tree(o),rare=this.isRare(o),s=this.o===o?this.sum:0,n=this.o===o?this.n:0,K=OREK[o.kind],it=K?K.drop:'wood',core=(Math.random()<.06+.02*Math.min(12,n)+.02*s?1:0)+(rare?2+(Math.random()<.5?1:0):0),ex=(s>0?1:0)+(n>=5?1:0)+(n>=10?1:0)+(rare?2:0);
  for(let i=0;i<ex;i++)addDrop(it,x+(Math.random()-.5)*26,y+(Math.random()-.5)*12);for(let i=0;i<core;i++)addDrop(tree?'hwood':'score',x,y);if(!rare)this.snd(tree?'':'rb',{x,y});
  if(rare){for(let i=0;i<6;i++)addDrop('coin',x,y);this.snd('jk',{},'chest');banner(tree?'✨ ตัดต้นไม้ทองได้!':'✨ ขุดแร่ดาราได้!',(tree?'แก่นไม้ทอง':'แก่นแร่ดารา')+' ×'+core,'');VXB.add('pillar',x,y-46,{pal:['#fffbe0','#ffe27a','#ffb02a'],sx:1,sy:1});VXB.add('nova',x,y-10,{pal:['#fffbe0','#ffe27a','#ffb02a'],sx:.9,sy:.9});flash('#ffe9a0',.22)}
  else if(ex||core)dmgTxt(x,y-52,core?(tree?'🌟 แก่นไม้ทอง':'🌟 แก่นแร่ดารา'):'ของเพิ่ม +'+ex,'#ffe27a',true);
  o.r210=null;if(this.o===o){this.o=null;this.sum=0}if(D&&D.zone&&!D.dg&&Math.random()<(rare?.5:.035))this.pop(tree,x,y)},
 /* ---------- 3) ตัวอะไรโผล่ ---------- */
 pop(tree,x,y){if(W33.mode==='mirror')netSend({t:'sx',k:'gsp',to:W33.host,tr:tree?1:0,x:Math.round(x),y:Math.round(y)});else this.spawn(tree,x,y)},
 /* ที่ว่างใกล้จุดนั้นที่สุด: แร่ในซอกผนังก็ต้องมีที่ให้มันโผล่ */
 free(x,y){for(const r of [0,26,38,54,72,94,120])for(let i=0;i<(r?12:1);i++){const a=1.57+i*.5236,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(!zHit(X,Y))return[X,Y]}return null},
 spawn(tree,x,y){const q=D&&D.zone&&this.free(x,y);if(q){x=q[0];y=q[1]}if(!D||!D.zone||D.dg||!D.mobs||D.mobs.filter(m=>!m.dead&&this.isPop(m)).length>=3)return null;const [f,nm,c]=this.POP[tree?'t':'o'],lv=D.zone.Zd.lv,L=Math.max(lv[0],Math.min(lv[1],P.lv)),m=mkMob(f,nm,c,L,x,y,{elite:true});m.max=Math.round(m.max*1.8);m.hp=m.max;m.aggro=1;D.mobs.push(m);
  this.snd('po',{x,y},'roar');shake(6,.35);VXB.add('quake',x,y,{g:1,pal:tree?['#f4ffd8','#8ac04a','#3a5a1a']:['#ffffff','#9ab8e8','#3a4a7a'],sx:1.1,sy:1.1});chipBurst(x,y,tree?'wood':'rock',14);banner(tree?'👻 ผีต้นไม้โผล่มาแล้ว!':'🗿 โกเลมแร่ตื่นแล้ว!','ล้มมันให้ได้ ข้างในมีหีบสมบัติ','');return m},
 /* เลือกต้น/ก้อนที่จะตี: ใกล้สุดก่อน แต่ของหายากที่เอื้อมถึงได้สิทธิ์ก่อน */
 bias(o){return this.isRare(o)?26:0},
 isPop(m){return m.nm===this.POP.t[1]||m.nm===this.POP.o[1]},
 killed(m){if(!this.isPop(m)||W33.mode==='host'&&NET.others.size&&!(m.my33>0))return;const t=m.nm===this.POP.t[1],n=3+(Math.random()*3|0);for(let i=0;i<n;i++)addDrop(t?'hwood':'score',m.x,m.y);addDrop(t?'score':'hwood',m.x,m.y);for(let i=0;i<8;i++)addDrop('coin',m.x,m.y);if(Math.random()<.35)addDrop('estone',m.x,m.y);this.snd('jk',{},'chest');banner('🎁 เปิดหีบสมบัติ!',(t?'แก่นไม้ทอง':'แก่นแร่ดารา')+' ×'+n,'')},
 /* ---------- 4) ยักษ์ ---------- */
 G:{on:false,k:'tree',hp:0,max:1,n:0,end:0,srv:false,x:0,y:0,spot:null,ann:-1,shake:0,cv:{}},GMS:1800e3,GON:720e3,
 giantOf(){const n=srvNow(),s=Math.floor(n/this.GMS),t=n-s*this.GMS;return{s,k:s%2?'ore':'tree',open:t<this.GON,left:this.GON-t,next:this.GMS-t}},
 /* จุดกลางทุ่งใกล้ประตูเมือง: ลานโล่ง 7×6 ช่องที่ไม่เคยมีต้นไม้/แร่/น้ำ (คำนวณจากแผนที่ตั้งต้น ทุกเครื่องได้จุดเดียวกัน) */
 spot(){const G=this.G;if(G.spot)return G.spot;let gx=W>>1,gy=H>>1;const zx=ZG.x/T,zy=ZG.y/T;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map[y][x]===TOWNGATE){gx=x;gy=y;y=H;break}
  let b=null,bd=1e9;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){const d=Math.hypot(x-gx,(y-gy)*1.2);if(d<7||d>=bd||Math.hypot(x-zx,y-zy)<8)continue;let ok=true;for(let j=-4;j<=2&&ok;j++)for(let i=-3;i<=3;i++){const v=map[y+j][x+i];if(v!==GRASS&&v!==SAND){ok=false;break}}if(ok){b=[x,y];bd=d}}
  return G.spot=b?[b[0]*T+16,b[1]*T+24]:null},
 tick(){const G=this.G,g=this.giantOf(),sc=this.sc(),p=this.spot();if(p){G.x=p[0];G.y=p[1]}
  if(g.open&&G.ann!==g.s&&NET.on&&G.srv&&!window.FM_LOADING){G.ann=g.s;if(!G.dead)sysSay(g.k==='tree'?'🌳 ต้นไม้ยักษ์พันปีโผล่กลางทุ่งหญ้าหน้าเมืองแล้ว! ชวนเพื่อนถือขวานไปช่วยกันโค่น ทุกคนได้ของ':'💎 แร่ยักษ์ผุดกลางทุ่งหญ้าหน้าเมืองแล้ว! ชวนเพื่อนถือที่ขุดไปช่วยกันทุบ ทุกคนได้ของ')}
  if(!NET.on){G.on=false;G.srv=false;G.ask=0;return}const now=performance.now();if((sc==='field'||!G.srv)&&now-(G.ask||0)>(sc==='field'?5000:20000)){G.ask=now;netSend({t:'gq'})}
  if(!g.open||G.s!==g.s)G.on=false},
 onState(m){const G=this.G;G.srv=true;G.s=m.s;G.k=m.k;G.hp=m.hp;G.max=m.max;G.n=m.n|0;G.dead=!!m.dead;const was=G.on;G.on=!!m.open&&!m.dead;if(m.hb&&m.hb!==NET.id&&G.on)G.shake=.25;if(was&&m.dead)this.giantFall()},
 onDone(m){const t=m.k==='tree',sh=Math.max(0,Math.min(1,+m.share||0)),a=4+Math.round(6*sh)+(m.rank===1?2:0),b=2+Math.round(2*sh),x=P.x,y=P.y-10;for(let i=0;i<a;i++)addDrop(t?'hwood':'score',x,y);for(let i=0;i<b;i++)addDrop(t?'score':'hwood',x,y);for(let i=0;i<8;i++)addDrop(t?'wood':'iron',x,y);for(let i=0;i<12;i++)addDrop('coin',x,y);gainXp(Math.round(40+P.lv*P.lv*.35));
  this.snd('jk',{},'chest');banner(t?'🌳 โค่นต้นไม้ยักษ์สำเร็จ!':'💎 ทุบแร่ยักษ์สำเร็จ!','คุณช่วยไป '+Math.round(sh*100)+'% · '+(t?'แก่นไม้ทอง':'แก่นแร่ดารา')+' ×'+a,'')},
 giantFall(){const G=this.G;this.snd(G.k==='tree'?'tf':'rb',{x:G.x,y:G.y},'crumble');shake(9,.6);for(let i=0;i<4;i++)chipBurst(G.x+(i-1.5)*40,G.y-20,G.k==='tree'?'wood':'rock',10);VXB.add('quake',G.x,G.y,{g:1,pal:['#fffbe0','#ffe27a','#8a6a2a'],sx:1.8,sy:1.8})},
 GO:{giant:'tree',px:0,ty:0},
 giantHit(){const G=this.G;if(!G.on||Math.hypot(P.x-G.x,(P.y-G.y)*1.25)>78)return false;const t=G.k==='tree';if(P.tool!==(t?'axe':'pick')){say(t?'🌳 ต้นไม้ยักษ์ต้องใช้ขวาน (กด 2)':'💎 แร่ยักษ์ต้องใช้ที่ขุดแร่ (กด 3)');return true}
  const O=this.GO;O.giant=G.k;O.px=G.x;O.ty=(G.y-26)/T;const pf=this.pf,dm=this.dmg(O,t?AXEDMG():PICKDMG());netSend({t:'gh',dmg:dm,pf:pf?1:0});G.shake=.35;this.snd('gi',{cd:60},t?'chop':'mine');const sx=G.x+(P.x<G.x?-22:22);chipBurst(sx,G.y-14,t?'wood':'rock',9);if(!pf)dmgTxt(sx,G.y-50,'-'+dm,'#fff');shake(3,.12);return true},
 block(x,y){const G=this.G;return G.on&&Math.abs(x-G.x)<26&&y>G.y-16&&y<G.y+10},
 /* ---------- วาด ---------- */
 glow(c){const K='g'+c;if(this.G.cv[K])return this.G.cv[K];const q=document.createElement('canvas');q.width=q.height=96;const k=q.getContext('2d'),g=k.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'rgba('+c+',.75)');g.addColorStop(.45,'rgba('+c+',.28)');g.addColorStop(1,'rgba('+c+',0)');k.fillStyle=g;k.fillRect(0,0,96,96);return this.G.cv[K]=q},
 spk(){if(this.G.cv.s)return this.G.cv.s;const q=document.createElement('canvas');q.width=q.height=24;const k=q.getContext('2d');k.translate(12,12);k.fillStyle='#fff6c8';k.shadowColor='#ffcf4a';k.shadowBlur=4;k.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?2.1:9.5;k.lineTo(Math.cos(a)*r,Math.sin(a)*r)}k.closePath();k.fill();return this.G.cv.s=q},
 near(x,y,m){return Math.abs(x-P.x)<VW/2+m&&Math.abs(y-P.y)<VH/2+m},
 draw(){if(window.__IN_OTHER8||window.__lbav65)return;const t=performance.now()/1000,L=this.rares();
  let nl=null,nd=130;for(const o of L){if(!this.alive(o))continue;const [x,y]=this.xy(o);if(!this.near(x,y,80))continue;const tr=this.tree(o),h=tr?(o.px!=null?52*o.sc:34):12,s=(tr?96:62)*(1+.06*Math.sin(t*3+x));ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.8;ctx.drawImage(this.glow(tr?'255,205,80':'120,220,255'),x-s/2,y-h-s/2,s,s);for(let i=0;i<4;i++){const a=t*1.1+i*1.57+x,q=6+4*Math.sin(t*4+i*2);ctx.globalAlpha=.9;ctx.drawImage(this.spk(),x+Math.cos(a)*s*.3-q/2,y-h+Math.sin(a*1.3)*s*.26-q/2,q,q)}ctx.restore();
   const d=Math.hypot(x-P.x,y-P.y);if(d<nd){nd=d;nl=[tr?'✨ ต้นไม้ทอง':'✨ แร่ดารา',x,y-h-(tr?44:30)]}}if(nl)plate7(nl[0],nl[1],nl[2],'#ffe27a');/* ป้ายเฉพาะต้นที่ใกล้สุด ไม่ซ้อนกัน */
  this.drawGiantTag(t);const o=this.o;if(!o||t-this.last>3.2||!this.alive(o)||!P.draw||P.tool==='sword')return;const [x,y]=this.xy(o);if(Math.hypot(x-P.x,y-P.y)>110){this.o=null;return}
  const d=(t-this.t0)%this.PER,e=Math.min(d,this.PER-d),hot=t-this.t0>this.PER*.55&&e<this.WIN,cy=y-(o.giant?34:this.tree(o)?18:10),r0=o.giant?20:14,r=r0+34*(1-d/this.PER);
  ctx.save();ctx.lineWidth=hot?4:2.4;ctx.strokeStyle=hot?'#ffe27a':'rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(x,cy,r0,0,7);ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle=hot?'rgba(255,190,60,.95)':'rgba(140,225,255,.85)';ctx.beginPath();ctx.arc(x,cy,hot?r0+2:r,0,7);ctx.stroke();ctx.restore()},
 /* ตัวยักษ์: วาดก่อนเราเมื่อเรายืนหน้า วาดทีหลังเมื่อเรายืนหลัง (HERO_PIPE) */
 giantCv(k){const C=this.G.cv;if(C[k])return C[k];if(k==='tree')return C[k]=TREEKIT.giant();const c=document.createElement('canvas'),Q=3,q=c.getContext('2d');q.imageSmoothingQuality='high';
  const blob=(p,f,o,w)=>{const P2=new Path2D(p);q.lineJoin=q.lineCap='round';q.lineWidth=w*2;q.strokeStyle=o;q.stroke(P2);q.fillStyle=f;q.fill(P2)},lg=(x0,y0,x1,y1,...s)=>{const g=q.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
  {c.width=230*Q;c.height=200*Q;q.scale(Q,Q);const O='#0c1428',S=(x,y,a,w,h,hue)=>{q.save();q.translate(x,y);q.rotate(a);blob('M'+-w+' 0L'+-w+' '+-h*.68+'L'+-w*.15+' '+-h+'L'+w+' '+-h*.62+'L'+w+' 0Z',lg(-w,0,w,0,'hsl('+hue+',95%,88%)','hsl('+hue+',88%,64%)','hsl('+(hue+14)+',80%,40%)'),O,3);q.fillStyle='rgba(255,255,255,.55)';q.beginPath();q.moveTo(-w*.72,-4);q.lineTo(-w*.72,-h*.64);q.lineTo(-w*.28,-h*.84);q.lineTo(-w*.34,-4);q.closePath();q.fill();q.fillStyle='rgba(8,24,70,.25)';q.beginPath();q.moveTo(w*.3,-2);q.lineTo(w*.3,-h*.78);q.lineTo(w,-h*.6);q.lineTo(w,-2);q.closePath();q.fill();q.restore()};
   blob('M14 186C6 160 28 140 52 142C70 122 160 122 178 142C204 138 224 160 216 186C200 198 30 198 14 186Z',lg(0,130,0,196,'#9aa4b8','#5a6478','#2c3444'),O,3);S(58,160,-.5,13,74,205);S(172,160,.5,13,70,265);S(84,162,-.22,17,108,195);S(148,162,.24,17,104,250);S(116,166,0,22,150,200);S(36,176,-.72,9,40,215);S(194,176,.7,9,42,275);S(100,178,-.1,10,48,190);S(134,178,.14,10,44,230);
   blob('M20 190C22 170 44 168 56 178C70 166 92 170 98 182C112 172 132 174 138 184C152 170 176 172 182 182C196 172 212 178 210 190C190 200 40 200 20 190Z',lg(0,168,0,198,'#b0bace','#6a7488','#343c4e'),O,2.6)}
  return C[k]=c},
 drawGiant(){const G=this.G;if(!G.on||!this.near(G.x,G.y,170))return;const t=performance.now()/1000,c=this.giantCv(G.k),tr=G.k==='tree',w=tr?216:158,h=w*c.height/c.width;G.shake=Math.max(0,G.shake-DT);const sh=G.shake>0?Math.sin(t*70)*G.shake*12:0;
  ctx.save();ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(G.x,G.y+4,tr?52:58,tr?15:17,0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5+.12*Math.sin(t*2);const s=w*1.35;ctx.drawImage(this.glow(tr?'200,255,120':'120,220,255'),G.x-s/2,G.y-h*.55-s/2,s,s);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.drawImage(c,G.x-w/2+sh,G.y-h*(tr?.965:.93),w,h);ctx.restore()},
 drawGiantTag(t){const G=this.G;if(!G.on||D||!this.near(G.x,G.y,60))return;const y=Math.max(G.y-(G.k==='tree'?268:146),P.y-VH/2+64),w=120,q=Math.max(0,G.hp/G.max);ctx.save();ctx.fillStyle='rgba(10,12,20,.8)';ctx.fillRect(G.x-w/2-2,y-2,w+4,11);ctx.fillStyle=G.k==='tree'?'#8ae04a':'#6ad8ff';ctx.fillRect(G.x-w/2,y,w*q,7);ctx.restore();plate7((G.k==='tree'?'🌳 ต้นไม้ยักษ์พันปี':'💎 แร่ยักษ์')+(G.n?' · ช่วยกัน '+G.n+' คน':''),G.x,y-14,'#ffe27a')},
 init(){
  const R=(k,n,d)=>{INVMETA[k]=[n,d];if(!INVORDER.includes(k))INVORDER.splice(INVORDER.indexOf('ingSt'),0,k);WT[k]=.05;if(inv[k]===undefined)inv[k]=0};
  R('hwood','แก่นไม้ทอง','ได้จากการตัดไม้ให้ตรงจังหวะ ต้นไม้ทอง ต้นไม้ยักษ์ และผีต้นไม้ · ใช้ปลุกพลังอุปกรณ์ที่ทั่งตีเหล็ก');R('score','แก่นแร่ดารา','ได้จากการขุดแร่ให้ตรงจังหวะ แร่ดารา แร่ยักษ์ และโกเลมแร่ · ใช้ปลุกพลังอุปกรณ์ที่ทั่งตีเหล็ก');
  {const _nm=netMsg;netMsg=function(d){if(d&&d.t==='gs'){GATHER210.onState(d);return}if(d&&d.t==='gd'){GATHER210.onDone(d);return}return _nm.apply(this,arguments)};window.netMsg=netMsg}
  EventBus.on(EV.MONSTER_DIED,e=>{try{if(e&&e.m)GATHER210.killed(e.m)}catch(x){console.warn('gather210',x)}});
  HERO_PIPE.add('gather210',{when:()=>!D&&GATHER210.G.on&&!window.__IN_OTHER8,before(){if(P.y>=GATHER210.G.y)GATHER210.drawGiant()},after(){if(P.y<GATHER210.G.y)GATHER210.drawGiant()}});
  setInterval(()=>{try{GATHER210.tick();if(window.SKSND209&&SKSND209.on()&&!window.FM_LOADING&&(P.tool==='axe'||P.tool==='pick'))SKSND209.load('gather')}catch(e){}},600)}};
window.GATHER210=GATHER210;GATHER210.init();
