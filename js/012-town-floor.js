/* v5.110 Pure-Code Procedural Town Ground (zero PNG downloads).
   Pre-bakes 4 crisp tileable 128x128 canvases once: stone cobbles, lush grass, packed earth, temple marble. */
const TOWNFLOOR={state:'ready',image:null,pending:[],tiles:{},pureCode:true};
TOWNFLOOR.tile=function(kind){
 if(this.tiles[kind])return this.tiles[kind];
 const c=document.createElement('canvas');c.width=c.height=128;
 const q=c.getContext('2d');
 let seed=kind==='stone'?11:kind==='grass'?29:kind==='earth'?53:79;
 const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 if(kind==='stone'){
  q.fillStyle='#6c6458';q.fillRect(0,0,128,128);
  const pals=['#b8ae99','#a89e89','#c2b8a3','#9b917d','#afa590'];
  const cell=32;
  for(let gy=0;gy<4;gy++)for(let gx=0;gx<4;gx++){
   const ox=(gy%2)*16,x=gx*cell+ox,y=gy*cell,col=pals[(R()*pals.length)|0];
   for(const dx of [0,-128]){
    const xx=x+dx+1.5,yy=y+1.5,w=cell-3,h=cell-3;
    q.fillStyle=col;q.beginPath();if(q.roundRect)q.roundRect(xx,yy,w,h,6);else q.rect(xx,yy,w,h);q.fill();
    q.fillStyle='rgba(255,250,235,.22)';q.fillRect(xx+4,yy+2,w-8,2);
    q.fillStyle='rgba(30,24,18,.2)';q.fillRect(xx+4,yy+h-2,w-8,2);
   }
  }
 }else if(kind==='grass'){
  q.fillStyle='#5ba846';q.fillRect(0,0,128,128);
  for(let i=0;i<24;i++){q.fillStyle=R()>.5?'rgba(130,205,92,.18)':'rgba(36,96,36,.16)';q.beginPath();q.arc(R()*128,R()*128,8+R()*14,0,7);q.fill()}
  const cols=['#3f8830','#4d9c3b','#77c258','#8dd068','#2f7026'];
  q.lineWidth=1.1;
  for(let i=0;i<160;i++){const bx=R()*128,by=6+R()*120,len=4+R()*5,lean=(R()-.5)*4;q.strokeStyle=cols[(R()*5)|0];q.beginPath();q.moveTo(bx,by);q.lineTo(bx+lean,by-len);q.stroke()}
  for(let i=0;i<6;i++){const fx=8+R()*112,fy=8+R()*112;q.fillStyle=i%2?'#fff6b0':'#ffd8e8';q.fillRect(fx-1,fy,3,1);q.fillRect(fx,fy-1,1,3);q.fillStyle='#f0a800';q.fillRect(fx,fy,1,1)}
 }else if(kind==='earth'){
  q.fillStyle='#9b764e';q.fillRect(0,0,128,128);
  for(let i=0;i<30;i++){q.fillStyle=R()>.5?'rgba(210,175,130,.15)':'rgba(70,46,24,.16)';q.beginPath();q.arc(R()*128,R()*128,6+R()*14,0,7);q.fill()}
  for(let i=0;i<45;i++){q.fillStyle=R()>.5?'#7a5a38':'#b89268';q.fillRect(R()*124,R()*124,2+R()*3,2)}
 }else{
  /* Temple marble */
  q.fillStyle='#e8e2d4';q.fillRect(0,0,128,128);
  for(let gy=0;gy<4;gy++)for(let gx=0;gx<4;gx++){
   q.fillStyle=(gx+gy)%2?'#ebe5d8':'#ddd6c6';q.fillRect(gx*32,gy*32,32,32);
   q.strokeStyle='rgba(176,158,122,.45)';q.lineWidth=1;q.strokeRect(gx*32+.5,gy*32+.5,31,31);
  }
  q.strokeStyle='rgba(216,184,74,.22)';q.lineWidth=1.2;
  for(let i=0;i<8;i++){const x=R()*128,y=R()*128;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+14,y+6,x+24,y+16);q.stroke()}
 }
 return this.tiles[kind]=c;
};
TOWNFLOOR.paint=function(k,rd){
 if(typeof TOWN111!=='undefined'&&k===TOWN111.pen)return true;/* v5.112 เมืองมีภาพอยู่แล้ว */
 const floor=document.createElement('canvas');floor.width=TW*T;floor.height=TH*T;
 const q=floor.getContext('2d'),patterns={};
 for(const kind of ['stone','grass','earth','marble'])patterns[kind]=q.createPattern(this.tile(kind),'repeat');
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){q.fillStyle=patterns[rd.has(y*TW+x)?'stone':'grass'];q.fillRect(x*T,y*T,T,T)}
 q.fillStyle=patterns.earth;q.fillRect(30*T,19*T,11*T,5*T);
 q.fillStyle=patterns.marble;q.fillRect(3*T,18*T,9*T,9*T);
 q.fillStyle='rgba(240,223,179,.6)';
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++)if(rd.has(y*TW+x))for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){
  if(x+dx<0||y+dy<0||x+dx>=TW||y+dy>=TH||rd.has((y+dy)*TW+x+dx))continue;
  dx?q.fillRect(x*T+(dx>0?T-2:0),y*T,2,T):q.fillRect(x*T,y*T+(dy>0?T-2:0),T,2);
 }
 k.save();k.drawImage(floor,0,0);k.restore();
 return true;
};
window.TOWNFLOOR=TOWNFLOOR;
