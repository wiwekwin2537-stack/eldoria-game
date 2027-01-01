// fix76 (v4.68) — เจ้าของสั่ง: (1) สัตว์ขี่ทุกมุมต้องเป็นตัวเดียวกัน: มังกร 2 ตัวมีท่าหันหน้า (ลง) / หันหลัง (ขึ้น) ของตัวเอง ไม่ยืมม้า · กิเลนมีเขาทุกมุม
//  (2) ตลาดเป็นธรรมชาติ: เอาซุ้มลอย (fix74) ออก → เปิด "ประตูใต้" ในกำแพงเมือง (ช่อง 32–33) มีทางหินจากถนนล่างเดินลงไป ป้ายตลาดนัด ธงทิว ลังของ
//      เดินชนประตู/กดโต้ตอบที่ประตู = เข้าตลาด · ออกจากตลาดกลับมายืนหน้าประตู
try{
// ---------- (2) ตลาด: ประตูใต้ของเมือง ----------
try{MKG74.x=-1e7;MKG74.y=-1e7}catch(e){}
const SG76={x0:32,x1:33,y:33};window.SG76=SG76;
function paintSouthGate76(){if(!(D&&D.town)||typeof dcv==='undefined')return;const k=dcv.getContext('2d'),X=SG76.x0*T,W=(SG76.x1-SG76.x0+1)*T,Y=SG76.y*T;
 for(let y=30;y<=32;y++)for(let x=SG76.x0;x<=SG76.x1;x++){TOWNFLOOR.state==='ready'?(k.fillStyle=k.createPattern(TOWNFLOOR.tile('stone'),'repeat'),k.fillRect(x*T,y*T,T,T)):k.drawImage(ART.cobble,(x%4)*64,(y%4)*64,64,64,x*T,y*T,T,T)}
 k.fillStyle='rgba(40,32,22,.45)';k.fillRect(X-3,30*T,3,3*T);k.fillRect(X+W,30*T,3,3*T);
 // ช่องประตูในกำแพง
 const og=k.createLinearGradient(0,Y,0,Y+T);og.addColorStop(0,'#2a1a10');og.addColorStop(1,'#0e0806');k.fillStyle=og;k.fillRect(X,Y,W,T);
 k.fillStyle='#e8c070';k.globalAlpha=.25;k.fillRect(X+4,Y+T-6,W-8,6);k.globalAlpha=1;
 for(const s of [0,1]){const px=s?X+W:X-10;k.fillStyle='#8a7a6a';k.fillRect(px,Y-26,10,T+26);k.fillStyle='#5a4a3e';k.fillRect(px,Y-26,10,4);k.fillStyle='#6a5a4a';k.fillRect(px+2,Y-8,6,3)}
 k.fillStyle='#7a6a5a';k.beginPath();k.moveTo(X-10,Y-22);k.quadraticCurveTo(X+W/2,Y-46,X+W+10,Y-22);k.lineTo(X+W+10,Y-14);k.quadraticCurveTo(X+W/2,Y-36,X-10,Y-14);k.closePath();k.fill();
 k.fillStyle='#f4e0b0';k.strokeStyle='#5a3a1a';k.lineWidth=2;k.fillRect(X-6,Y-52,W+12,16);k.strokeRect(X-6,Y-52,W+12,16);k.font='bold 10px system-ui,"Noto Sans Thai",sans-serif';k.textAlign='center';k.fillStyle='#5a2a10';k.fillText('🏪 ตลาดนัด ↓',X+W/2,Y-40);k.textAlign='left';
 // ลังของ + ตะกร้าข้างทาง
 const crate=(cx,cy)=>{k.fillStyle='#8a5a2a';k.fillRect(cx,cy,14,12);k.strokeStyle='#4a2a10';k.lineWidth=1;k.strokeRect(cx,cy,14,12);k.beginPath();k.moveTo(cx,cy);k.lineTo(cx+14,cy+12);k.stroke()};
 crate(X-28,31.9*T);crate(X-24,31.5*T);k.fillStyle='#c84a3a';k.beginPath();k.arc(X-22,31.48*T,3,0,7);k.arc(X-18,31.5*T,3,0,7);k.fill();
 crate(X+W+12,31.9*T);k.fillStyle='#e0b040';k.beginPath();k.ellipse(X+W+26,32.3*T,7,4,0,0,7);k.fill();k.fillStyle='#7ac83a';k.beginPath();k.arc(X+W+24,32.1*T,2.4,0,7);k.arc(X+W+28,32.1*T,2.4,0,7);k.fill();
 for(let y=30;y<=32;y++)for(let x=SG76.x0;x<=SG76.x1;x++)if(dm[y])dm[y][x]=0}
{const _bt=buildTown;buildTown=function(){const r=_bt.apply(this,arguments);try{paintSouthGate76()}catch(e){console.warn('sg76',e)}return r};window.buildTown=buildTown}
try{if(D&&D.town&&!D.shop){paintSouthGate76();try{mkMini(dcv,TW,TH,2.6)}catch(e){}}}catch(e){}
// ธงทิวเหนือประตู (ขยับตามลม)
HERO_PIPE.add('fix76_flags',{when:()=>{try{return !!(D&&D.town&&!D.shop&&!window.__IN_OTHER8&&ctx.canvas.isConnected&&Math.abs(P.y-SG76.y*T)<700)}catch(e){return false}},before(){try{const X=SG76.x0*T,W=(SG76.x1-SG76.x0+1)*T,Y=SG76.y*T,t=performance.now()/1000;ctx.save();for(let i=0;i<7;i++){const px=X-18+i*((W+36)/6),py=Y-30+Math.sin(i*.9)*2+Math.sin(t*2+i)*1.5;ctx.fillStyle=['#e04a3a','#f4c040','#4aa0e0','#5ac86a'][i%4];ctx.beginPath();ctx.moveTo(px-4,py);ctx.lineTo(px+4,py);ctx.lineTo(px,py+8+Math.sin(t*3+i));ctx.closePath();ctx.fill()}ctx.restore()}catch(e){}}});
const inGate76=()=>D&&D.town&&!D.shop&&P.x>=SG76.x0*T-4&&P.x<=(SG76.x1+1)*T+4&&P.y>=32.35*T;
{const _it=interact;interact=function(){try{if(D&&D.town&&!D.shop&&P.x>=SG76.x0*T-10&&P.x<=(SG76.x1+1)*T+10&&P.y>=31.3*T&&!(D.npcs||[]).some(n=>n.vis!==false&&Math.hypot(n.x-P.x,n.y-P.y)<56)){window.__mk76=1;enterMk10();return true}}catch(e){}return _it.apply(this,arguments)};window.interact=interact}
let gT76=0;setInterval(()=>{try{if(PAUSED||P.dead)return;if(inGate76()&&P.dir==='d'&&P.mv){if(++gT76>=2){gT76=0;window.__mk76=1;enterMk10()}}else gT76=0}catch(e){}},200);
setInterval(()=>{try{if(window.__mk76&&D&&D.town&&!D.shop&&!(typeof inMk10==='function'&&inMk10())){window.__mk76=0;P.x=(SG76.x0+1)*T;P.y=31*T;P.dir='u'}}catch(e){}},150);
}catch(e){console.warn('fix76',e)}
