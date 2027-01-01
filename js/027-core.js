// ---- รถม้า / เกวียนวัว: วาดมุมข้าง ม้าก้าวขาแบบเดินจริง ล้อหมุนตามระยะทาง ----
// ข้อมูลรถ (ตำแหน่ง ความเร็ว สีขน สิ่งของที่บรรทุก) อยู่ที่ data/town.js
const mkCart=c=>({...c,y:c.lane*T,hw:74,ph:Math.random()*6,amp:1,moving:true,ht:0});

// กันตัวละครติดรถ/NPC/กำแพง: ถ้าจุดที่ยืนอยู่ชนอะไร ให้ขยับออกไปจุดว่างที่ใกล้สุด
function unstick(){if(!dhit(P.x,P.y))return;
 for(let r=10;r<=160;r+=8)for(let a=0;a<12;a++){const nx=P.x+Math.cos(a*.5236)*r,ny=P.y+Math.sin(a*.5236)*r;if(!dhit(nx,ny)){P.x=nx;P.y=ny;P.kx=P.ky=0;return}}}
function updCarts(dt){if(!DOORA.k)unstick();
 for(const c of D.carts){let go=true;const ahead=(x,y,w)=>{const dx=(x-c.x)*c.dir;return dx>-24&&dx<c.hw+w&&Math.abs(y-c.y)<24};
  for(const o of D.carts)if(o!==c&&Math.abs(o.y-c.y)<8&&(o.x-c.x)*c.dir>0&&(o.x-c.x)*c.dir<c.hw*2+16)go=false;
  c.moving=go;c.amp+=((go?1:0)-c.amp)*Math.min(1,dt*6);
  if(go){c.x+=c.dir*c.v*dt;c.ph+=c.v*dt/12.6;c.ht-=dt;const dp=Math.hypot(P.x-c.x,P.y-c.y);if(c.ht<=0&&dp<320){c.ht=Math.max(.22,16.5/c.v);sfx('hoof')}}
  if(c.x>TW*T+130)c.x=-130;if(c.x<-130)c.x=TW*T+130}}

/* v5.117 ม้า วัว เกวียน คนขับ วาดที่ PETART.cart (024-pet-art) */
function drawCart(c,t){PETART.cart(c,t)}
