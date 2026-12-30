/* v5.110 Pure-Code Procedural Architecture & Terrain Sprites (replaces 996 KB base64 PNGs)
   Exposes ASSETS with canvas sprites (plus image-like naturalWidth/naturalHeight/complete) for:
   castle, house1, house2, market, inn, fountain, cobble, ore. Zero external image downloads. */
const ASSETS=(function(){
 function mk(w,h,fn){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const k=c.getContext('2d');k.lineJoin='round';k.lineCap='round';
  fn(k,w,h);
  c.naturalWidth=w;c.naturalHeight=h;c.complete=true;
  return c;
 }
 function rr(k,x,y,w,h,r){
  k.beginPath();
  if(k.roundRect)k.roundRect(x,y,w,h,r);
  else k.rect(x,y,w,h);
 }
 function sh(hex,a){
  const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
  const f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));
  return 'rgb('+f(r)+','+f(g)+','+f(b)+')';
 }
 function roof(k,x,y,w,h,col,slate){
  const tx0=x+w*.12,tx1=x+w*.88;
  /* Drop shadow */
  k.fillStyle='rgba(12,8,16,.38)';
  k.beginPath();k.moveTo(tx0,y+4);k.lineTo(tx1,y+4);k.lineTo(x+w+6,y+h+8);k.lineTo(x-6,y+h+8);k.closePath();k.fill();
  /* Shingle courses */
  const rows=Math.max(5,Math.round(h/10));
  for(let i=0;i<rows;i++){
   const t0=i/rows,t1=(i+1)/rows;
   const y0=y+h*t0,y1=y+h*t1;
   const xl0=tx0+(x-tx0)*t0,xr0=tx1+(x+w-tx1)*t0;
   const xl1=tx0+(x-tx0)*t1,xr1=tx1+(x+w-tx1)*t1;
   k.fillStyle=sh(col,.14-.30*t1);
   k.beginPath();k.moveTo(xl0,y0);k.lineTo(xr0,y0);k.lineTo(xr1,y1+1);k.lineTo(xl1,y1+1);k.closePath();k.fill();
   k.strokeStyle='rgba(18,10,8,.42)';k.lineWidth=1.2;
   if(slate){
    k.beginPath();k.moveTo(xl1,y1);k.lineTo(xr1,y1);k.stroke();
    for(let sx=xl1+((i%2)*8);sx<xr1-4;sx+=14){k.beginPath();k.moveTo(sx,y0+1);k.lineTo(sx,y1);k.stroke()}
   }else{
    for(let sx=xl1+((i%2)*6);sx<xr1-5;sx+=11){k.beginPath();k.arc(sx+5.5,y1-1,5.2,0,Math.PI);k.stroke()}
   }
  }
  /* Side sunlight & ridge beam */
  const lg=k.createLinearGradient(x,y,x+w,y);
  lg.addColorStop(0,'rgba(255,240,190,.16)');lg.addColorStop(.55,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(8,10,28,.28)');
  k.fillStyle=lg;k.beginPath();k.moveTo(tx0,y);k.lineTo(tx1,y);k.lineTo(x+w,y+h);k.lineTo(x,y+h);k.closePath();k.fill();
  k.strokeStyle='#24140d';k.lineWidth=2.4;k.stroke();
  k.fillStyle=sh(col,.36);k.fillRect(tx0-2,y-3,tx1-tx0+4,5);
  k.strokeStyle='#24140d';k.lineWidth=1.4;k.strokeRect(tx0-2,y-3,tx1-tx0+4,5);
 }
 function win(k,x,y,w,h,warm,shutCol){
  if(shutCol){
   k.fillStyle=shutCol;k.strokeStyle='#24150c';k.lineWidth=1.4;
   k.fillRect(x-7,y-2,7,h+4);k.strokeRect(x-7,y-2,7,h+4);
   k.fillRect(x+w,y-2,7,h+4);k.strokeRect(x+w,y-2,7,h+4);
  }
  k.fillStyle='#4a2e18';k.fillRect(x-3,y-3,w+6,h+6);
  const g=k.createLinearGradient(x,y,x,y+h);
  if(warm){g.addColorStop(0,'#fff2b2');g.addColorStop(.55,'#f4b84a');g.addColorStop(1,'#b5651d')}
  else{g.addColorStop(0,'#c6ecff');g.addColorStop(.6,'#5b8fc4');g.addColorStop(1,'#29486b')}
  k.fillStyle=g;k.fillRect(x,y,w,h);
  k.fillStyle='rgba(255,255,255,.35)';k.beginPath();k.moveTo(x+2,y+h-2);k.lineTo(x+w*.55,y+2);k.lineTo(x+w*.78,y+2);k.lineTo(x+4,y+h);k.fill();
  k.fillStyle='#4a2e18';k.fillRect(x+w/2-1,y,2,h);k.fillRect(x,y+h*.48,w,2);
  k.fillStyle='#5c381c';k.fillRect(x-4,y+h+2,w+8,4);
 }
 function archDoor(k,cx,bot,w,h,col){
  k.fillStyle='#787066';k.fillRect(cx-w/2-6,bot-5,w+12,5);
  k.fillStyle='#3b2414';k.beginPath();k.moveTo(cx-w/2-4,bot-5);k.lineTo(cx-w/2-4,bot-h+w/2);k.arc(cx,bot-h+w/2,w/2+4,Math.PI,0);k.lineTo(cx+w/2+4,bot-5);k.fill();
  k.fillStyle=col||'#6f4020';k.beginPath();k.moveTo(cx-w/2,bot-5);k.lineTo(cx-w/2,bot-h+w/2);k.arc(cx,bot-h+w/2,w/2,Math.PI,0);k.lineTo(cx+w/2,bot-5);k.fill();
  k.strokeStyle='#2a160a';k.lineWidth=1.4;
  for(let dx=-w*.25;dx<=w*.25+.1;dx+=w*.25){k.beginPath();k.moveTo(cx+dx,bot-h+6);k.lineTo(cx+dx,bot-5);k.stroke()}
  k.fillStyle='#e8c14a';k.beginPath();k.arc(cx+w*.24,bot-h*.42,3,0,7);k.fill();
 }
 function timberHouse(k,w,h,opt){
  const wallY=Math.round(h*.44),wallH=h-wallY-8,wx=14,ww=w-28;
  /* Ground shadow */
  k.fillStyle='rgba(0,0,0,.28)';rr(k,wx-4,h-14,ww+8,12,5);k.fill();
  /* Stone plinth */
  k.fillStyle='#6d6962';k.fillRect(wx,h-26,ww,18);
  k.strokeStyle='#34312c';k.lineWidth=1.4;k.strokeRect(wx,h-26,ww,18);
  /* Plaster wall */
  const wg=k.createLinearGradient(0,wallY,0,h-24);
  wg.addColorStop(0,opt.wallHi);wg.addColorStop(1,opt.wallLo);
  k.fillStyle=wg;k.fillRect(wx,wallY,ww,wallH-18);
  /* Timber frame beams */
  k.fillStyle='#4b2e18';
  k.fillRect(wx,wallY,6,wallH);k.fillRect(wx+ww-6,wallY,6,wallH);
  k.fillRect(wx,wallY,ww,6);k.fillRect(wx,wallY+Math.round(wallH*.46),ww,5);
  k.fillRect(wx+Math.round(ww*.32),wallY,5,wallH-18);
  k.fillRect(wx+Math.round(ww*.68)-5,wallY,5,wallH-18);
  /* Chimney */
  if(opt.chimney){
   const cx=wx+ww-34;k.fillStyle='#6a645e';k.fillRect(cx,10,18,44);
   k.strokeStyle='#2a2420';k.lineWidth=1.6;k.strokeRect(cx,10,18,44);
   k.fillStyle='#8c847a';k.fillRect(cx-3,8,24,6);k.strokeRect(cx-3,8,24,6);
  }
  /* Roof */
  roof(k,wx-8,12,ww+16,wallY-4,opt.roof,opt.slate);
  /* Door & Windows */
  archDoor(k,w/2,h-8,34,48,opt.door||'#6e3e1e');
  win(k,wx+18,wallY+18,22,24,opt.warm,opt.shut);
  win(k,wx+ww-40,wallY+18,22,24,opt.warm,opt.shut);
  /* Market awning */
  if(opt.awning){
   const ay=wallY+4,aw=ww-8,ax=wx+4,stripes=8,sw=aw/stripes;
   for(let i=0;i<stripes;i++){
    k.fillStyle=i%2?opt.awn2:opt.awn1;
    k.fillRect(ax+i*sw,ay,sw+.5,16);
    k.beginPath();k.arc(ax+i*sw+sw/2,ay+16,sw/2,0,Math.PI);k.fill();
   }
   k.strokeStyle='#2a160a';k.lineWidth=1.2;k.strokeRect(ax,ay,aw,16);
  }
 }
 const house1=mk(240,192,(k,w,h)=>timberHouse(k,w,h,{wallHi:'#f0e4cc',wallLo:'#d2bfa0',roof:'#b84830',slate:false,warm:true,shut:'#3c6848',chimney:true}));
 const house2=mk(240,192,(k,w,h)=>timberHouse(k,w,h,{wallHi:'#e6e0d4',wallLo:'#c2b8a8',roof:'#3a5e86',slate:true,warm:true,shut:'#7c3628',chimney:true}));
 const market=mk(240,192,(k,w,h)=>timberHouse(k,w,h,{wallHi:'#f2e2be',wallLo:'#d6bc8c',roof:'#c45a28',slate:false,warm:true,shut:'#2d5c48',awning:true,awn1:'#c93632',awn2:'#f7ead0'}));
 const inn=mk(240,192,(k,w,h)=>timberHouse(k,w,h,{wallHi:'#eddcc0',wallLo:'#c9ae82',roof:'#8e3232',slate:false,warm:true,shut:'#4a2e18',chimney:true,awning:true,awn1:'#2a6a4e',awn2:'#e8c14a'}));
 const castle=mk(448,256,(k,w,h)=>{
  k.fillStyle='rgba(0,0,0,.3)';rr(k,14,h-18,w-28,16,8);k.fill();
  /* Main stone curtain wall */
  const wg=k.createLinearGradient(0,68,0,h-12);wg.addColorStop(0,'#d4d2cc');wg.addColorStop(.5,'#aca9a2');wg.addColorStop(1,'#7d7a74');
  k.fillStyle=wg;k.fillRect(40,94,w-80,h-106);k.strokeStyle='#383632';k.lineWidth=2;k.strokeRect(40,94,w-80,h-106);
  /* Stone block seams */
  k.strokeStyle='rgba(45,42,38,.26)';k.lineWidth=1;
  for(let y=110;y<h-16;y+=16){k.beginPath();k.moveTo(42,y);k.lineTo(w-42,y);k.stroke();for(let x=52+((y/16)%2)*14;x<w-46;x+=28){k.beginPath();k.moveTo(x,y);k.lineTo(x,y+16);k.stroke()}}
  /* Battlements along curtain */
  for(let x=44;x<w-48;x+=22){k.fillStyle='#c8c5be';k.fillRect(x,82,14,14);k.strokeStyle='#383632';k.lineWidth=1.4;k.strokeRect(x,82,14,14)}
  /* Central royal keep */
  k.fillStyle=wg;k.fillRect(w/2-74,48,148,120);k.strokeStyle='#383632';k.lineWidth=2;k.strokeRect(w/2-74,48,148,120);
  /* Central royal spire */
  roof(k,w/2-82,10,164,46,'#2b4e8c',true);
  /* Twin flanking towers */
  for(const tx of [24,w-96]){
   k.fillStyle=wg;k.fillRect(tx,62,72,h-74);k.strokeStyle='#383632';k.lineWidth=2;k.strokeRect(tx,62,72,h-74);
   for(let bx=tx+2;bx<tx+68;bx+=18){k.fillStyle='#d4d2cc';k.fillRect(bx,52,12,12);k.strokeRect(bx,52,12,12)}
   k.fillStyle='#24447c';k.beginPath();k.moveTo(tx-6,54);k.lineTo(tx+36,6);k.lineTo(tx+78,54);k.closePath();k.fill();
   k.strokeStyle='#182640';k.lineWidth=2;k.stroke();
   k.fillStyle='#f3cd62';k.fillRect(tx+34,0,4,10);
   win(k,tx+26,102,20,26,true,null);
   win(k,tx+26,154,20,26,false,null);
  }
  /* Royal banners */
  for(const bx of [w/2-56,w/2+42]){
   k.fillStyle='#9e1e26';k.beginPath();k.moveTo(bx,104);k.lineTo(bx+14,104);k.lineTo(bx+14,148);k.lineTo(bx+7,138);k.lineTo(bx,148);k.closePath();k.fill();
   k.strokeStyle='#e8c14a';k.lineWidth=1.5;k.stroke();
  }
  /* Grand castle gate */
  archDoor(k,w/2,h-12,56,74,'#4a2812');
  k.strokeStyle='#e8c14a';k.lineWidth=2.5;
  k.beginPath();k.arc(w/2,h-56,30,Math.PI,0);k.stroke();
  win(k,w/2-12,68,24,28,true,null);
 });
 const fountain=mk(96,96,(k,w,h)=>{
  k.fillStyle='rgba(0,0,0,.26)';k.beginPath();k.ellipse(48,74,40,14,0,0,7);k.fill();
  /* Outer stone basin */
  k.fillStyle='#c4c0b6';k.strokeStyle='#48443e';k.lineWidth=2;
  k.beginPath();k.ellipse(48,64,38,18,0,0,7);k.fill();k.stroke();
  /* Sparkling pool water */
  const wg=k.createRadialGradient(48,62,4,48,62,32);wg.addColorStop(0,'#9cf0ff');wg.addColorStop(.65,'#3898d8');wg.addColorStop(1,'#1e5a92');
  k.fillStyle=wg;k.beginPath();k.ellipse(48,62,32,14,0,0,7);k.fill();
  /* Center pedestal + upper bowl */
  k.fillStyle='#dcd8ce';k.fillRect(42,32,12,30);k.strokeStyle='#524e46';k.lineWidth=1.5;k.strokeRect(42,32,12,30);
  k.beginPath();k.ellipse(48,36,20,8,0,0,7);k.fill();k.stroke();
  k.fillStyle='#72dcff';k.beginPath();k.ellipse(48,35,15,5,0,0,7);k.fill();
  /* Water jets */
  k.strokeStyle='rgba(215,248,255,.88)';k.lineWidth=2;
  for(const s of [-1,1]){k.beginPath();k.moveTo(48,26);k.quadraticCurveTo(48+s*14,14,48+s*22,56);k.stroke()}
  k.fillStyle='#e8fbff';k.beginPath();k.arc(48,24,5,0,7);k.fill();
 });
 const cobble=mk(256,256,(k,w,h)=>{
  k.fillStyle='#7a7062';k.fillRect(0,0,w,h);
  const pals=['#b8ad98','#a69a84','#c4ba9f','#968b77','#aea38e'];
  let seed=42;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const cell=32;
  for(let gy=0;gy<h/cell;gy++)for(let gx=0;gx<w/cell;gx++){
   const ox=(gy%2)*(cell/2),x=gx*cell+ox,y=gy*cell,cw=cell-3,ch=cell-3,col=pals[Math.floor(R()*pals.length)];
   for(const dx of [0,-w]){
    const xx=x+dx+1.5,yy=y+1.5;
    k.fillStyle=col;rr(k,xx,yy,cw,ch,7);k.fill();
    k.fillStyle='rgba(255,250,235,.22)';k.fillRect(xx+4,yy+2,cw-8,2);
    k.fillStyle='rgba(30,24,18,.22)';k.fillRect(xx+4,yy+ch-2,cw-8,2);
   }
  }
 });
 const ore=mk(48,48,(k)=>{
  k.fillStyle='rgba(0,0,0,.24)';k.beginPath();k.ellipse(24,40,16,4.5,0,0,7);k.fill();
  k.fillStyle='#6c707a';k.strokeStyle='#1f222a';k.lineWidth=1.6;
  k.beginPath();k.moveTo(6,38);k.lineTo(5,25);k.lineTo(13,13);k.lineTo(25,8);k.lineTo(38,14);k.lineTo(43,28);k.lineTo(40,38);k.closePath();k.fill();k.stroke();
  for(const [x,y,rw,rh] of [[15,24,7,11],[26,16,8,15],[34,26,6,9]]){
   k.fillStyle='#72e4ff';k.strokeStyle='#165884';k.lineWidth=1.2;
   k.beginPath();k.moveTo(x,y+rh);k.lineTo(x-rw/2,y+rh*.45);k.lineTo(x,y);k.lineTo(x+rw/2,y+rh*.45);k.closePath();k.fill();k.stroke();
  }
 });
 return {castle,house1,house2,market,inn,fountain,cobble,ore};
})();
// ค่าสมดุลเกม — ปรับตัวเลขตรงนี้ได้เลย
const BAL={hp:100,mp:50,slimeDmg:4,comboDmg:8,iframe:.8,comboWin:4,kb:55,kbHeavy:240,stun:.28,slimeCd:1.2,regenDelay:6,regen:1.5,mpRegen:2};
const RECALL={cast:2.2,price:25,start:0}; // ม้วนวาปกลับเมือง: เวลาร่าย(วิ) · ราคา(เหรียญ) · จำนวนตอนเริ่มเกม
const DASH={mp:6,time:.17,cd:.65,speed:430};
