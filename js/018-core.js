// ---- ตัวละคร (สไตล์บล็อกแบบในรูปอ้างอิง) ----
function sword(hx,hy,ang){ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);ctx.translate(0,-4);
 ctx.fillStyle='rgba(47,139,255,.32)';ctx.fillRect(-4,-32,8,30);
 ctx.fillStyle='#1b1d29';ctx.fillRect(-2.5,-30,5,28);
 ctx.beginPath();ctx.moveTo(-2.5,-30);ctx.lineTo(0,-37);ctx.lineTo(2.5,-30);ctx.fill();
 ctx.fillStyle='#8fc6ff';ctx.fillRect(-.8,-30,1.6,27);
 ctx.fillStyle='#6d7280';ctx.fillRect(-7,-3,14,3);
 ctx.fillStyle='#0e0e14';ctx.fillRect(-1.5,0,3,8);
 ctx.fillStyle='#5db0ff';ctx.fillRect(-2,8,4,4);ctx.restore()}
let DPOSE=false; // true = วาดท่าพุ่ง (ใช้กับตัวจริงและภาพเงา)
/* ---------- จังหวะก้าว (v5.117 เจ้าของสั่ง 2027-01-01 "ท่าเดินมันจืดมาก และเวลาวิ่งก็เหมือนเดินเร็ว") ----------
   a = กำลังเดินแค่ไหน 0..1 (ค่อย ๆ ขึ้นตอนออกตัว ค่อย ๆ ลงตอนหยุด ไม่ดีดกลับท่ายืนทันที) · r = ความเป็นวิ่ง 0..1 · t = มุมก้าว
   แขนแกว่งสวนกับขาเสมอ · เดิน: ตัวสูงสุดตอนขาชิดกัน เท้าติดพื้น · วิ่ง: ตัวลอยตอนขากาง เท้าพ้นพื้นทั้งสองข้าง ลำตัวโน้ม */
const GAIT={a:0,r:0,t:0,at:0};
function gait(){const mv=P.mv&&P.dash<=0?1:0,run=mv&&isRun()?1:0;if(window.__IN_OTHER8||window._drawingOther||ctx.canvas!==cv)return{a:mv,r:run,t:P.t};
 const n=performance.now(),d=Math.min(.1,(n-GAIT.at)/1000);GAIT.at=n;if(d>0){GAIT.a+=(mv-GAIT.a)*(1-Math.exp(-d*(mv?16:11)));GAIT.r+=(run-GAIT.r)*(1-Math.exp(-d*9));if(mv)GAIT.t=P.t;if(GAIT.a<.01&&!mv)GAIT.a=0}return GAIT}
const mix=(a,b,u)=>a+(b-a)*u;
function heroBody(){/* v5.117 ภาพทุกชิ้นมาจาก HEROART (024-hero-art) ที่นี่เป็นเจ้าของท่ายืน เดิน วิ่ง พุ่ง และลำดับหน้า-หลัง */
 const posed=!!window.SKPOSE57,at=P.at>=0,DP=DPOSE&&!at&&!posed,G=at||posed||DP?{a:posed||DP?0:P.mv?1:0,r:0,t:P.t}:gait(),A=G.a,R=G.r,s=Math.sin(G.t)*A,c=Math.abs(Math.cos(G.t));
 const lg=at&&!posed?Math.sin(Math.PI*P.at)*4:0,x=Math.round(P.x+DIRV[P.dir][0]*lg),y=Math.round(P.y+DIRV[P.dir][1]*lg),d=P.dir,side=d==='l'||d==='r',f=d==='l'?-1:1;
 /* hip = ความสูงสะโพก (ขาอยู่กับค่านี้) · by = ลำตัวขึ้นไป หายใจตอนยืน */
 const hip=y+A*mix(1.7*(1-c),-4.6*Math.pow(Math.abs(Math.sin(G.t)),1.3)+.9,R)+(posed?0:atkCrouch()),by=hip-(1-A)*(Math.sin(performance.now()/420)*.5+.5)*.9;
 const bowIdle=!posed&&!at&&!DPOSE&&window.Grip145&&Grip145.canIdle(),rng=at&&window.RNGARM7&&RNGARM7(),fist=P.draw&&P.tool==='sword'&&holdsKnuckles(),staff=!at&&!posed&&P.draw&&P.tool==='sword'&&wKind()==='staff'&&!!P.armor.sword;
 const EC=EQCOL(),LGA=EC.BLK,LGB=EC.LEG2,TOP=EC.TOP,COL=EC.COLLAR,H=HEROART,fash=window._fashOn,ninja=R>.02&&P.cls==='ninja'&&!staff&&!bowIdle;
 const held=(hx,hy,ang)=>{if(posed||bowIdle)return;const on=P.draw&&(P.tool!=='sword'||P.armor.sword);if(fist)H.hand(hx,hy);if(on)toolSpr(hx,hy,ang);if(!fist)H.hand(hx,hy)};
 const fistB=(hx,hy)=>{H.weapon('cw_monk',weaponTier(),0,hx,hy);fist151(hx,hy)};/* สนับมือข้างที่ไม่ได้ถือผ่าน toolSpr */
 const slash=()=>{if(!posed)slashFx(x,by,d,side,f,TOP,held)};
 ctx.fillStyle='rgba(0,0,0,'+(.27-.1*A*R*Math.abs(Math.sin(G.t)))+')';ctx.beginPath();ctx.ellipse(x,y+1,11-2*A*R*Math.abs(Math.sin(G.t)),4,0,0,7);ctx.fill();
 if(DP){ctx.save();ctx.translate(x,y);if(side)ctx.rotate(f*.42);else ctx.scale(1,.9);ctx.translate(-x,-y)}
 /* โน้มตัวจากสะโพก: ข้าง = เอนไปข้างหน้า · หน้า/หลัง = ถ่ายน้ำหนักซ้ายขวาตามก้าว */
 const lean=DP||posed||at?0:side?f*A*mix(.05,ninja?.46:.27,R):A*Math.sin(G.t)*mix(.05,.075,R),sway=side||DP||posed||at?0:A*Math.sin(G.t)*mix(1.5,1.8,R);
 const up=fn=>{if(!lean&&!sway)return fn();ctx.save();ctx.translate(x+sway,hip-12);ctx.rotate(lean);ctx.translate(-x,-(hip-12));try{fn()}finally{ctx.restore()}};
 const face=()=>{if(side&&lean){ctx.save();ctx.translate(x,by-28);ctx.rotate(-lean*(ninja?.72:.6));ctx.translate(-x,-(by-28))}const hy=side?by:by+A*R*(d==='d'?1.8:-.6);H.head(x,hy,d);if(fash)fashHat(x,hy,side,f,d);if(side&&lean)ctx.restore()};
 if(bowIdle&&d==='u')up(()=>Grip145.idle(x,by,d,TOP));
 if(at&&d==='u')slash();
 if(!posed&&(d==='d'||side))up(()=>backSword(x,by,side,f,d));
 if(!side)up(()=>H.hairBack(x,by,d));
 if(side){ // มองข้าง
  /* แขน o=0 ใกล้ o=1 ไกล · แกว่งสวนกับขาข้างเดียวกัน · วิ่ง: ศอกงอ 90 องศา · นินจาวิ่ง: แขนเหยียดไปหลัง · ชักดาบวิ่ง: ลากดาบไว้ข้างหลัง */
  const drag=P.draw&&P.tool==='sword'&&P.armor.sword&&!staff&&!fist&&R>.02;
  const swing=o=>{const q=-Math.sin(G.t)*A*(o?-1:1),fw=Math.max(0,q),sx=x+(o?f*2:0),sy=by-26;let t1=-q*mix(.62,.98,R)*f,t2=t1-f*(mix(.14+.12*A+.42*fw,1.35+.35*fw,R));
   if(ninja||(drag&&!o)){const k=Math.sin(G.t*2+o*1.7)*.07,u1=f*((ninja?1.28:.95)+k),u2=f*((ninja?1.44:.72)+k*1.6);t1=mix(t1,u1,R);t2=mix(t2,u2,R)}
   if(staff&&!o){t1=mix(-.42*f,-.62*f,R)+s*.08;t2=t1-f*.95}
   const ex=sx-6.4*Math.sin(t1),ey=sy+6.4*Math.cos(t1),hx=ex-7*Math.sin(t2),hy=ey+7*Math.cos(t2);H.arm(sx,sy,ex,ey,hx,hy,TOP,d,o?{far:1}:null);return[hx,hy,t2]};
  if(!posed&&!bowIdle&&!at&&!DP)up(()=>{const h=swing(1);H.hand(h[0],h[1]);if(fist)fistB(h[0],h[1])});
  if(DP){const leg=(a,col,far)=>{ctx.save();ctx.translate(x,by-12);ctx.rotate(a);H.thigh(col,far);ctx.translate(0,6);H.shin(col,far,f);ctx.restore()};leg(f*.95,LGB,1);leg(-f*.7,LGA,0)}else sideLegs(x,hip,f,LGA,LGB,G);
  up(()=>{H.torso(x,by,d,TOP,COL);if(fash)fashBody(x,by,side,f,d);face();
   if(DP){H.arm(x,by-25,x-f*6,by-23,x-f*10,by-19,TOP,d);held(x-f*10,by-19,-f*1.35)}
   else if(!posed&&!bowIdle&&!rng){const h=swing(0);if(fash)fashCuff(h[0]-3,h[1]-8);if(!at){held(h[0],h[1],drag||ninja?mix(f*.9,-f*(ninja?1.72:1.95),R):f*mix(.9,.62,R)-h[2]*.25*A);H.ring(h[0],h[1])}else H.hand(h[0],h[1])}})
 }else{ // มองหน้า/หลัง
  const wd=at&&!DP&&window.stance201?Math.round(3.4*stance201()):0,dn=d==='d'?1:-1;
  /* ขา q=-1 ซ้ายจอ q=1 ขวาจอ · k>0 ก้าวไปข้างหน้า (หันหน้า=ต่ำลงและใหญ่ขึ้น) · lift ยกเท้าตอนเหวี่ยงขา */
  const leg=q=>{const X=x+q*(4+wd);if(DP)return H.legF(X,by-(q<0?7:0),LGA,q);if(at||posed){const l=wd?((P.cmb===1)===(q>0)?wd*.9:0):0;return H.legF(X,hip-l,LGA,q)}
   const k=-q*Math.sin(G.t)*A*dn,lift=Math.max(0,-q*Math.cos(G.t)*dn)*A*mix(2.8,5.6,R),z=1+.05*k*mix(1,1.7,R);ctx.save();ctx.translate(X+sway*.4,y);ctx.scale(z,z*(1-lift*.028));H.legF(0,k*mix(1.8,2.4,R)-lift-Math.max(0,y-hip),LGA,q,k<-.2?1:0);ctx.restore()};
  const first=Math.sin(G.t)*dn>0?1:-1;leg(first);leg(-first);
  /* แขน w>0 = แกว่งไปข้างหน้า */
  const armF=(q,w)=>{if(DP){H.arm(x+q*9,by-25,x+q*14,by-21,x+q*16,by-15,TOP,d);return[x+q*16,by-15]}
   const fw=Math.max(0,w),bk=Math.max(0,-w);let hx=x+q*(11-fw*mix(1.6,4,R)+bk*mix(.6,1.8,R)),hy=by-13-fw*mix(4.4,7.4,R)-bk*mix(1.4,3.4,R)-R*2.2*A,ex=x+q*(11.9+mix(0,1.9,R)*A),ey=by-19.4-fw*1.2-R*A*.6;
   if(ninja){hx=mix(hx,x+q*14.5,R);hy=mix(hy,by-19+Math.sin(G.t*2+q)*.7,R);ex=mix(ex,x+q*13.6,R);ey=mix(ey,by-22,R)}
   H.arm(x+q*11,by-25.8,ex,ey,hx,hy,TOP,d);return[hx,hy]};
  const fin=(q,h)=>{H.hand(h[0],h[1]);if(fist&&!(q===-dn&&!at))fistB(h[0],h[1]);if(fash)fashCuff(h[0]-3,h[1]-8);if(q>0)H.ring(h[0],h[1])};
  const on=q=>!posed&&!bowIdle&&!(at&&(q<0?d==='d'||rng:d==='u'||(d==='d'&&window.CHOP6&&CHOP6())||rng));
  const wl=Math.sin(G.t)*A*dn,Wq=q=>q*wl,main=-dn;/* มือที่ถืออาวุธ: หันหน้า=ซ้ายจอ หันหลัง=ขวาจอ */
  let mh=null;
  /* แขนที่แกว่งไปด้านไกลกล้องวาดก่อนลำตัว */
  const back=q=>(DP?false:d==='d'?Wq(q)<-.25&&R>.3:Wq(q)>.15);
  up(()=>{for(const q of [-1,1])if(on(q)&&back(q)){const h=armF(q,Wq(q));if(q===main)mh=h;else fin(q,h)}
   if(d==='u'&&!at){if(!mh&&on(main)){mh=armF(main,Wq(main))}if(mh)held(mh[0],mh[1],mix(.5,.95,R))}
   H.torso(x,by,d,TOP,COL);if(fash)fashBody(x,by,side,f,d);
   for(const q of [-1,1])if(on(q)&&!back(q)&&!(d==='u'&&!at&&q===main)){const h=armF(q,Wq(q));if(q===main&&!at)mh=h;else fin(q,h)}
   if(!posed&&d==='u')backSword(x,by,side,f,d);
   face();
   if(d==='d'&&!at&&mh)held(mh[0],mh[1],DP?-1.25:mix(-.5,-.95,R))})
 }
 eqGlitter(x,by,d,f);
 if(at&&d!=='u')slash();
 if(bowIdle&&d!=='u')up(()=>Grip145.idle(x,by,d,TOP));
 if(DP)ctx.restore();
}
function dashStreaks(){const [vx,vy]=P.dv,px=-vy,py=vx,a=Math.min(1,P.dash/DASH.time*1.6);ctx.save();ctx.lineCap='round';ctx.lineWidth=1.6;
 for(let i=0;i<5;i++){const o=(i-2)*6,len=24+((i*37)%5)*7,sx=P.x-vx*8+px*o,sy=P.y-24+py*o*.6;ctx.strokeStyle='rgba(235,245,255,'+(.55*a)+')';ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-vx*len,sy-vy*len*.7);ctx.stroke()}ctx.restore()}
const HERO_PIPE={
 base:null,/* 031 เป็นเจ้าของ (ยืน เดิน ฟัน ขี่ นั่ง) */
 /* v5.117 ตัวคนทั้งตัว: ชุดที่ใส่ทับ ผ้าคลุม ปีก หมวก ใช้ทั้งเราและเพื่อน ตอนยืน ขี่ นั่ง (เดิมเป็นชั้นนอก ขี่สัตว์แล้วผ้าคลุมกับปีกค้างอยู่ที่พื้น และเพื่อนไม่เห็นชุดกัน) */
 deco:[],addDeco(id,o){const i=this.deco.findIndex(q=>q.id===id),e=Object.assign({id},o);if(i>=0)this.deco[i]=e;else this.deco.push(e)},
 body(){const F=!P.dead&&typeof FASH!=='undefined'&&FASH.body&&OUTFIT[FASH.body]||null,a=P.armor,sv=F?{helm:a.helm,chest:a.chest,pants:a.pants,arm:a.arm}:null,r0=window.REALARM,D=this.deco;
  if(F){window.REALARM=sv;window._fashOn=1;a.helm=a.chest=a.pants=a.arm=null}
  try{for(const q of D)if(q.back)q.back(F);heroBody();for(const q of D)if(q.front)q.front(F)}finally{if(F){Object.assign(a,sv);window._fashOn=0;window.REALARM=r0}}},
 layers:[],
 setBase(fn){this.base=fn},
 add(id,spec){const e=typeof spec==='function'?{id,wrap:spec}:Object.assign({id},spec);const idx=this.layers.findIndex(l=>l.id===id);if(idx>=0)this.layers[idx]=e;else this.layers.push(e)},
 remove(id){const idx=this.layers.findIndex(l=>l.id===id);if(idx>=0)this.layers.splice(idx,1)},
 run(){
  const layers=this.layers;let i=layers.length;
  const step=()=>{
   const afters=[];let res;
   try{
    while(i>0){
     const L=layers[--i];
     if(L.when&&!L.when())continue;
     if(L.wrap){res=L.wrap(step);return res}
     if(L.before)L.before();
     if(L.after)afters.push(L.after);
    }
    res=this.base?this.base():undefined;
    return res;
   }finally{
    for(let k=afters.length-1;k>=0;k--)afters[k]();
   }
  };
  return step();
 }
};
window.HERO_PIPE=HERO_PIPE;
function hero(){return HERO_PIPE.run()}
window.hero=hero;
function drawGhosts(){if(!ghosts.length)return;const q=[P.x,P.y,P.dir,P.mv];for(const g of ghosts){P.x=g.x;P.y=g.y;P.dir=g.dir;P.mv=true;DPOSE=true;ctx.globalAlpha=Math.min(.26,g.l*1.4);heroBody()}DPOSE=false;ctx.globalAlpha=1;[P.x,P.y,P.dir,P.mv]=q}
