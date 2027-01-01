// =====================================================================
// 024-npc-art (v5.114) — ชาวเมืองทุกคนแต่งตัวตามอาชีพของตัวเอง (เจ้าของสั่ง 2026-12-31 "โม ... เมือง npc")
//   ยังเป็นตัวบล็อกวาดด้วยโค้ดล้วนแบบเดียวกับตัวผู้เล่น (คำสั่ง v588) แต่มีขอบ แสงเงา ใบหน้า กระพริบตา ปากขยับตอนคุย และของประจำอาชีพ
//   LOOK[ชื่อ] = ชุดของคนนั้น · คนที่ไม่มีในตาราง ROLE เดาจากชื่อและหมวก · เรียกจาก drawNPCBody ใน 031 (SPR เก็บเป็นแผ่นภาพให้ ไม่วาดใหม่ทุกเฟรม)
//   หน่วย: 1 = 1 จุดในแมพ เท้าอยู่ที่ (0,0) สูงราว 43 หันขวาเป็นหลัก หันซ้ายคือกลับด้าน · เทส tests/npc_art_test.js
// =====================================================================
const NPCART=(()=>{
const OUT='rgba(26,14,24,.78)',TAU=Math.PI*2;let L=null;
const sh=(c,a)=>shadeC(c,a);
/* ---------- ชิ้นพื้นฐาน: r = กล่องมีขอบและเงา · d = รายละเอียดเรียบ · p = รูปหลายเหลี่ยม · o = วงรี ---------- */
const r=(c,x,y,w,h)=>L.push([0,c,x,y,w,h]),d=(c,x,y,w,h)=>L.push([1,c,x,y,w,h]),p=(c,pts,flat)=>L.push([flat?3:2,c,pts]),o=(c,x,y,a,b,flat)=>L.push([flat?5:4,c,x,y,a,b==null?a:b]);
const poly=q=>{ctx.beginPath();q.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()};
/* วาดเป็นกลุ่ม: ขอบเข้มทั้งกลุ่มก่อน แล้วค่อยลงสี ชิ้นในกลุ่มเดียวกันจึงต่อเนียน */
const g=fn=>{const old=L;L=[];fn();const q=L;L=old;ctx.fillStyle=ctx.strokeStyle=OUT;ctx.lineWidth=1.7;ctx.lineJoin='round';
 for(const e of q){if(e[0]===0)ctx.fillRect(e[2]-.85,e[3]-.85,e[4]+1.7,e[5]+1.7);else if(e[0]===2){poly(e[2]);ctx.stroke()}else if(e[0]===4){ctx.beginPath();ctx.ellipse(e[2],e[3],e[4],e[5],0,0,TAU);ctx.stroke()}}
 for(const e of q){const c=e[1];ctx.fillStyle=c;if(e[0]<2){ctx.fillRect(e[2],e[3],e[4],e[5]);if(e[0]===0&&e[4]>=3&&e[5]>=3){const s=Math.min(2.4,e[4]*.22);ctx.fillStyle='rgba(18,8,30,.16)';ctx.fillRect(e[2]+e[4]-s,e[3],s,e[5]);ctx.fillRect(e[2],e[3]+e[5]-1,e[4]-s,1);ctx.fillStyle='rgba(255,255,255,.16)';ctx.fillRect(e[2],e[3],e[4]-s,1)}}
  else if(e[0]<4){poly(e[2]);ctx.fill()}else{ctx.beginPath();ctx.ellipse(e[2],e[3],e[4],e[5],0,0,TAU);ctx.fill()}}};
const rot=(x,y,a,fn)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);fn();ctx.restore()};
const GOLD='#f0c040',WOOD='#7a5430',STEEL='#c4ccd8';
/* ---------- ชุดของแต่ละคน ----------
   t = เสื้อ · t2 = สีรอง · tr = ขลิบ · b = ส่วนล่าง (pants/skirt/robe) · bc = สีส่วนล่าง · st = ลายเสื้อ · hat · hs = ทรงผม · bd = เครา · it = ของในมือ · bk = ของข้างหลัง · ex = ของประดับ */
const LOOK={
 'ทหารยาม':{t:'#3f62a8',t2:'#dfe5ee',st:'plate',tr:GOLD,b:'pants',bc:'#2c3a5e',hat:'helm',hc:'#c0392b',it:'spear',bk:'cape',ck:'#a8283a'},
 'อัศวินหลวง':{t:'#7a1f34',t2:'#eef2f8',st:'plate',tr:GOLD,b:'pants',bc:'#3a1420',hat:'helm',hc:GOLD,it:'spear',bk:'cape',ck:'#6a1428'},
 'พ่อค้า':{t:'#b5482f',t2:'#f2dcae',st:'vest',tr:GOLD,b:'pants',bc:'#4a3426',hat:'turban',hc:'#e9d9b0',it:'pouch',bk:'pack',bd:'mu'},
 'นักดื่ม':{t:'#a5613c',t2:'#efe2c4',st:'open',tr:'#5a3820',b:'pants',bc:'#3a3040',hs:'messy',it:'mug',bd:'stub',ex:'red'},
 'ชาวบ้าน':{t:'#8a5fb0',t2:'#f0e6d8',st:'bodice',tr:'#f2d27a',b:'skirt',bc:'#6d4896',hs:'braid',it:'basket',hat:'kerchief',hc:'#f0e6d8'},
 'เด็กน้อย':{t:'#e8a62c',t2:'#f8f0dc',st:'stripe',tr:'#a86a10',b:'pants',bc:'#3f6a9a',hs:'spiky',it:'toysword',bk:'capelet',ck:'#d8483a'},
 'แม่ค้าผัก':{t:'#5f9a48',t2:'#fbf4e2',st:'apron',tr:'#d8483a',b:'skirt',bc:'#3f7434',hs:'bun',hat:'kerchief',hc:'#d8483a',it:'carrot'},
 'แม่ค้าผลไม้':{t:'#e58a2e',t2:'#fff4dc',st:'apron',tr:'#c03a4a',b:'skirt',bc:'#b85f18',hs:'pony',hat:'flower',hc:'#ff7aa0',it:'orange'},
 'คนขายขนมปัง':{t:'#f4efe4',t2:'#fffdf6',st:'chef',tr:'#c0392b',b:'pants',bc:'#7a6a58',hat:'chef',it:'bread',bd:'mu'},
 'ลุงขายผัก':{t:'#6a9a48',t2:'#e8dcc0',st:'overall',tr:'#8a6a3a',b:'pants',bc:'#5a7a9a',hat:'straw',it:'pumpkin',bd:'full',hs:'side'},
 'ชาวนา':{t:'#c86a4a',t2:'#e8dcc0',st:'overall',tr:'#8a6a3a',b:'pants',bc:'#4a6a9a',hat:'straw',it:'fork',hs:'short'},
 'หญิงสาว':{t:'#e8789e',t2:'#fff2f4',st:'bodice',tr:'#ffe08a',b:'skirt',bc:'#d25a86',hs:'long',hat:'ribbon',hc:'#fff2f4',it:'bouquet',ex:'neck'},
 'ช่างตีเหล็ก':{t:'#5a5a66',t2:'#7a4a2c',st:'leather',tr:'#3a2416',b:'pants',bc:'#2e2a34',hs:'short',hat:'band',hc:'#b8402a',it:'hammer',bd:'full',ex:'soot'},
 'นักเดินทาง':{t:'#3a8a96',t2:'#e8dcc0',st:'coat',tr:'#c89a4a',b:'pants',bc:'#4a3c30',hs:'side',it:'staffw',bk:'pack',ex:'scarf',ck:'#d86a3a'},
 'เด็กหญิง':{t:'#f08ab4',t2:'#ffffff',st:'bodice',tr:'#ffe08a',b:'skirt',bc:'#e06a9a',hs:'pigtails',it:'candy'},
 'คุณยาย':{t:'#8a6ab0',t2:'#f0e6f4',st:'shawl',tr:'#d8a8d8',b:'skirt',bc:'#6a4a8a',hs:'bun',it:'cane',ex:'glass'},
 'คุณตา':{t:'#74864e',t2:'#e8e0c8',st:'vest',tr:'#5a4a2a',b:'pants',bc:'#5a4c3c',hs:'bald',bd:'full',it:'cane',ex:'glass'},
 'นักบวชแห่งแสง':{t:'#fbf6ea',t2:'#f0c040',st:'priest',tr:GOLD,b:'robe',bc:'#f2ead6',hs:'bald',bd:'long',hat:'mitre',it:'book',ex:'halo'},
 'ปรมาจารย์อาชีพ':{t:'#4a2f86',t2:'#b48cff',st:'star',tr:GOLD,b:'robe',bc:'#3a2470',hs:'side',bd:'long',hat:'wizard',hc:'#3a2470',it:'orbstaff'},
 'อาร์เทน ผู้นำทาง':{t:'#2f7a5a',t2:'#e8dcc0',st:'coat',tr:GOLD,b:'pants',bc:'#4a3c30',hat:'ranger',hc:'#2f7a5a',hs:'short',it:'lantern',bk:'cape',ck:'#245c46',ex:'scarf'},
 'เอเดน ผู้นำทาง':{t:'#2f5f9a',t2:'#e8dcc0',st:'coat',tr:GOLD,b:'pants',bc:'#3a3c50',hat:'ranger',hc:'#2f5f9a',hs:'short',it:'lantern',bk:'cape',ck:'#24487a',ex:'scarf'},
 'บอริน "หนวดเหล็ก"':{t:'#8a4a34',t2:'#6a3e26',st:'leather',tr:'#c89a4a',b:'pants',bc:'#3a2c28',hs:'bald',bd:'braided',it:'hammer',ex:'soot',hat:'goggles',hc:'#c89a4a'},
 'เอลาร่า นักปรุงยา':{t:'#4a9a8a',t2:'#f4fbf4',st:'apron',tr:'#b48cff',b:'skirt',bc:'#347468',hs:'long',hat:'leafcrown',hc:'#7ad86a',it:'potion'},
 'โธมัส เจ้าของโรงเตี๊ยม':{t:'#b04a3a',t2:'#fbf4e2',st:'apron',tr:'#7a2a1e',b:'pants',bc:'#4a3426',hs:'short',bd:'mu',it:'mug'},
 'มาร์ธา (ป้าแดง)':{t:'#c8404a',t2:'#fbf4e2',st:'apron',tr:'#f0c040',b:'skirt',bc:'#96283a',hs:'bun',hat:'kerchief',hc:'#f6e2b0',it:'basket',ex:'glass'},
 'อาร์คเมจไซเรียน':{t:'#2f5fa8',t2:'#8ad8ff',st:'star',tr:GOLD,b:'robe',bc:'#234a88',hs:'side',bd:'long',hat:'wizard',hc:'#234a88',it:'book'},
 'ไอริส (พนักงานกิลด์)':{t:'#3f68b0',t2:'#f6f2e8',st:'uniform',tr:GOLD,b:'skirt',bc:'#2c4a86',hs:'bob',hat:'beret',hc:'#2c4a86',it:'clip',ex:'badge'},
 'พระราชาอัลดริค':{t:'#8a1a2e',t2:'#fff8ea',st:'royal',tr:GOLD,b:'robe',bc:'#6a1224',hs:'side',bd:'long',hat:'crown',it:'scepter',bk:'cape',ck:'#a81e34'},
 'มาดามโรส':{t:'#b03a78',t2:'#ffe4f0',st:'bodice',tr:GOLD,b:'skirt',bc:'#8a2a5e',hs:'updo',hat:'featherhat',hc:'#5a1a44',it:'fan',ex:'neck'},
 'คุณธนา (นายธนาคาร)':{t:'#2c2f48',t2:'#f6f2e8',st:'suit',tr:GOLD,b:'pants',bc:'#242640',hs:'side',bd:'mu',hat:'tophat',hc:'#1e2034',it:'ledger',ex:'mono'},
 'ป้าจันทร์ แม่บ้านประจำบ้านพัก':{t:'#5a7ab0',t2:'#ffffff',st:'apron',tr:'#ffffff',b:'skirt',bc:'#42608e',hs:'bun',hat:'maid',hc:'#ffffff',it:'broom'},
 'ผู้เฝ้าแท่นผนึก':{t:'#3a2a5e',t2:'#b48cff',st:'star',tr:'#b48cff',b:'robe',bc:'#2a1c48',hat:'hood',hc:'#2a1c48',it:'orbstaff',ex:'glow',bd:'long'},
 'ลุงบุญมี (คนเลี้ยงสัตว์)':{t:'#b86a3a',t2:'#e8dcc0',st:'overall',tr:'#8a6a3a',b:'pants',bc:'#4f6f94',hat:'straw',it:'fork',bd:'full',hs:'side',ex:'scarf',ck:'#d84a3a'},
 'กัปตันเรือวารี':{t:'#28406e',t2:'#f6f2e8',st:'captain',tr:GOLD,b:'pants',bc:'#f0ece0',hat:'captain',hc:'#28406e',bd:'full',it:'spy',hs:'side'},
 'กัปตันเมอร์ริน':{t:'#28406e',t2:'#f6f2e8',st:'captain',tr:GOLD,b:'pants',bc:'#f0ece0',hat:'captain',hc:'#28406e',bd:'full',it:'spy',hs:'side'},
 'ผู้บัญชาการไลอ้อส':{t:'#c89a3a',t2:'#f6f2e8',st:'plate',tr:'#7a2a2a',b:'pants',bc:'#3a3448',hs:'mane',bd:'full',it:'sword',bk:'cape',ck:'#a8283a'},
 'ผู้เฝ้าประตูมิติเซฟิรา':{t:'#5a2a9a',t2:'#d8c0ff',st:'star',tr:'#e0b0ff',b:'robe',bc:'#421e76',hs:'long',hat:'circlet',hc:'#e0b0ff',it:'orbstaff',ex:'glow'},
 'แม่ค้าผ้าไหมลิลาวดี':{t:'#d86a92',t2:'#ffe8f0',st:'bodice',tr:GOLD,b:'skirt',bc:'#b04a74',hs:'updo',hat:'flower',hc:'#fff0c0',it:'cloth'},
 'พ่อค้าเครื่องเทศฮาซาน':{t:'#c05a30',t2:'#f6e6c0',st:'vest',tr:GOLD,b:'pants',bc:'#7a4a8a',hat:'turban',hc:'#f4f0e4',it:'pouch',bd:'full'},
 'พ่อค้าอัญมณีโอปอล':{t:'#2a6a8a',t2:'#e8f6ff',st:'suit',tr:GOLD,b:'pants',bc:'#1e4a62',hs:'side',bd:'full',it:'gem',ex:'mono'},
 'แม่ค้าขนมปังเบลล่า':{t:'#e8a0be',t2:'#fffdf6',st:'apron',tr:'#c03a6a',b:'skirt',bc:'#cc7898',hs:'braid',hat:'chef',it:'bread'},
 'นักเดินทางเรย์':{t:'#4a9a62',t2:'#e8dcc0',st:'coat',tr:'#c89a4a',b:'pants',bc:'#4a3c30',hs:'messy',it:'staffw',bk:'pack',ex:'scarf',ck:'#e0b03a'},
 'ปราชญ์ชราเอลดริน':{t:'#6a6a92',t2:'#c8d0f0',st:'star',tr:'#c8d0f0',b:'robe',bc:'#52527a',hs:'side',bd:'long',it:'cane',ex:'glass'},
 'โรซาลีริมน้ำ':{t:'#9a5a86',t2:'#ffe8f4',st:'bodice',tr:'#ffd8a0',b:'skirt',bc:'#7a4268',hs:'long',hat:'ribbon',hc:'#ffd8a0',it:'parasol'},
 'ชาวประมงทอมัส':{t:'#4a7aa0',t2:'#e8dcc0',st:'stripe',tr:'#ffffff',b:'pants',bc:'#3a4a5a',hat:'bucket',hc:'#d8b84a',it:'rod',bd:'stub'},
 'นักดนตรีเร่ฟินน์':{t:'#8a42aa',t2:'#ffe08a',st:'bard',tr:GOLD,b:'pants',bc:'#5a2a72',hs:'pony',hat:'feathercap',hc:'#8a42aa',it:'lute'},
 'คนส่งของพิพ':{t:'#a87a4a',t2:'#efe2c4',st:'vest',tr:'#5a3820',b:'pants',bc:'#4a5a72',hs:'spiky',hat:'cap',hc:'#c8483a',it:'crate'},
 'พ่อค้าผ้าแพรอีวาน':{t:'#9a3a4a',t2:'#ffe8d0',st:'vest',tr:GOLD,b:'pants',bc:'#4a2a3a',hs:'side',bd:'mu',it:'cloth'},
 'คุณนายวิกตอเรีย':{t:'#d0a83a',t2:'#fff8e0',st:'royal',tr:'#ffffff',b:'skirt',bc:'#a8842a',hs:'updo',hat:'featherhat',hc:'#7a5a1a',it:'fan',ex:'neck'},
 'คนงานท่าเรือบรุก':{t:'#7a6a58',t2:'#e8dcc0',st:'stripe',tr:'#c03a3a',b:'pants',bc:'#3a4a62',hs:'bald',hat:'band',hc:'#c03a3a',it:'crate',bd:'stub'},
 'นักผจญภัยไอริส':{t:'#3f68b0',t2:'#dfe5ee',st:'plate',tr:GOLD,b:'pants',bc:'#4a3426',hs:'pony',it:'sword',bk:'cape',ck:'#d8483a'},
 'ลุงฮอลลิส':{t:'#5a7ab0',t2:'#e8dcc0',st:'vest',tr:'#5a4a2a',b:'pants',bc:'#4a4438',hs:'side',bd:'mu',hat:'cap',hc:'#5a4a3a',it:'basket'}};
const alias={'ลิลลี่':'หญิงสาว','มาลี':'แม่ค้าผลไม้','ไอริส':'ไอริส (พนักงานกิลด์)','เรน':'นักเดินทาง','สาวน้อยมิเรีย':'เด็กหญิง','เด็กชายโท':'เด็กน้อย','น้าเมย์':'ชาวบ้าน','คุณป้าเกรตา':'มาร์ธา (ป้าแดง)','ทหารยามปราสาท':'อัศวินหลวง'};
/* เดาชุดจากชื่อ/หมวก สำหรับคนที่ไม่มีในตาราง · เปลี่ยนสีเสื้อตามข้อมูลเดิมของคนนั้น */
function guess(n){const nm=n.name||'',f=n.g==='f',k=/ทหาร|ยาม|อัศวิน/.test(nm)||n.spear||n.hat==='helmet'?'ทหารยาม':/ช่าง|ตีเหล็ก/.test(nm)?'ช่างตีเหล็ก':/กัปตัน|เรือ/.test(nm)?'กัปตันเมอร์ริน':/ประมง|ตกปลา/.test(nm)?'ชาวประมงทอมัส':/นักบวช|พระ/.test(nm)?'นักบวชแห่งแสง':n.hat==='wizard'||/ปราชญ์|เวท|จารย์/.test(nm)?'อาร์คเมจไซเรียน':n.hat==='crown'?'พระราชาอัลดริค':n.hat==='chef'||/ขนมปัง|พ่อครัว|เชฟ/.test(nm)?(f?'แม่ค้าขนมปังเบลล่า':'คนขายขนมปัง'):n.hat==='straw'||/นา$|ไร่|สวน/.test(nm)?'ชาวนา':n.age==='child'?(f?'เด็กหญิง':'เด็กน้อย'):n.age==='elder'?(f?'คุณยาย':'คุณตา'):/แม่ค้า/.test(nm)?'แม่ค้าผัก':/พ่อค้า|ขาย/.test(nm)?'พ่อค้า':/เดินทาง|ผจญ/.test(nm)?'นักเดินทาง':f?'ชาวบ้าน':'ลุงฮอลลิส';
 const B=LOOK[k];if(!n.c||k==='พระราชาอัลดริค')return B;return Object.assign({},B,{t:B.st==='chef'||B.st==='priest'?B.t:n.c,bc:B.b==='pants'?B.bc:sh(n.c,-34)})}
const LK=new WeakMap(),lookOf=n=>{let v=LOOK[n.name]||LOOK[alias[n.name]]||LOOK[alias[n.dn]]||LK.get(n);if(!v)LK.set(n,v=guess(n));return v};
/* ---------- ของในมือ: จุดจับอยู่ที่ (0,0) ---------- */
const ITEM={
 spear(){g(()=>{r(WOOD,-1,-36,2,50);p(STEEL,[[0,-49],[3.4,-41],[0,-36],[-3.4,-41]]);r(GOLD,-2,-37,4,2)});g(()=>d('#fff',-.4,-46,.9,7))},
 sword(){rot(0,0,.42,()=>{g(()=>{p(STEEL,[[-2,-4],[-2,-22],[0,-26],[2,-22],[2,-4]]);r(GOLD,-5,-5,10,2.4);r('#5a2a1a',-1,-3,2,6)});g(()=>d('#fff',-1,-21,1,16))})},
 toysword(){rot(0,0,.5,()=>g(()=>{r('#d8a868',-1.2,-15,2.6,12);r('#a87a40',-3.6,-4,7.2,2)}))},
 hammer(){rot(0,0,.35,()=>{g(()=>{r(WOOD,-1.1,-13,2.4,17);r('#8a92a4',-5,-18,10,6.4)});g(()=>d('#dfe6f0',-4.2,-17.2,7,1.2))})},
 mug(){g(()=>{r('#b07a42',-3.4,-5,7,7.4);r('#8a5a2c',3.4,-3.6,2,4.4);o('#fff8e8',0,-5,3.8,1.8)});g(()=>{d('#e8b04a',-2.8,-3.6,1.2,5);d('#6a4420',-3.4,-2,7,.9)})},
 basket(){g(()=>{o('#c03a3a',-2.6,-1.6,2.4);o('#e8902a',2,-2,2.6);o('#6fbf45',0,-3,2.2);p('#b98a4c',[[-6,-1],[6,-1],[4.6,6],[-4.6,6]])});g(()=>{for(let i=0;i<3;i++)d('#8a6230',-5+i*.4,.6+i*2,10-i*.8,.8)})},
 carrot(){rot(0,0,-.3,()=>g(()=>{p('#f08a2c',[[-2.6,-6],[2.6,-6],[0,5]]);p('#58b045',[[-3.4,-11],[0,-6],[3.4,-11],[1,-6],[-1,-6]])}))},
 orange(){g(()=>{o('#ff9a2c',0,-3,4);p('#58b045',[[0,-7],[4,-9.6],[1.4,-5.8]])});g(()=>o('rgba(255,255,255,.6)',-1.4,-4.4,1.1,.8,1))},
 bread(){g(()=>{r('#a87a40',-8,-1,16,2.4);o('#e0a050',-3.6,-3,3.6,2.8);o('#d08a3a',3.4,-3,3.8,2.8)});g(()=>{d('#fbe0a8',-5,-4.4,2.6,.8);d('#fbe0a8',2,-4.4,2.6,.8)})},
 pumpkin(){g(()=>{o('#e8862a',0,-3,5.6,4.6);r('#4a8a34',-.8,-9,1.8,2.6)});g(()=>{o('rgba(150,70,10,.35)',0,-3,2,4.4,1);d('rgba(255,255,255,.4)',-3.6,-5.6,1.4,2)})},
 fork(){g(()=>{r(WOOD,-1,-32,2,46);r('#9aa2b0',-4.4,-34,8.8,2);r('#9aa2b0',-4.4,-42,1.6,9);r('#9aa2b0',-.8,-43,1.6,10);r('#9aa2b0',2.8,-42,1.6,9)})},
 bouquet(){g(()=>{p('#f6f0dc',[[-4,-3],[4,-3],[0,6]]);o('#ff6a8a',-3,-5,2.6);o('#ffd24a',2.8,-5,2.4);o('#b48cff',0,-7.4,2.6)});g(()=>{o('#fff',-3,-5,.8,.8,1);o('#fff',2.8,-5,.8,.8,1);o('#fff',0,-7.4,.8,.8,1)})},
 staffw(){g(()=>{r(WOOD,-1.1,-30,2.2,44);o('#8a6238',0,-31,2.8)});g(()=>d('#a87a48',-.6,-26,.8,36))},
 orbstaff(t){g(()=>{r('#5a3a7a',-1.2,-32,2.4,46);p(GOLD,[[-5,-34],[-2,-31],[2,-31],[5,-34],[3,-29],[-3,-29]])});const a=.65+.35*Math.sin(t*3);ctx.globalAlpha*=a;g(()=>o('#8ae0ff',0,-37,4.2));ctx.globalAlpha/=a;g(()=>o('#fff',-1.2,-38.4,1.3,1.3,1))},
 cane(){g(()=>{r(WOOD,-1,-2,2,16);r('#5a3a1c',-3.4,-3,5,2.2)})},
 candy(){g(()=>{r('#fff',-.6,-3,1.4,9);o('#ff6a9a',0,-6,3.8)});g(()=>{o('#fff',0,-6,2.2,2.2,1);o('#ff6a9a',0,-6,1.1,1.1,1)})},
 book(){g(()=>{r('#7a2a4a',-5,-5,10,7);r('#fff8e8',-4,-6,8,1.6)});g(()=>{d(GOLD,-1,-3.6,2,4);d(GOLD,-2.2,-2.4,4.4,1.4)})},
 potion(t){g(()=>{r('#e8f6ff',-1.4,-9,2.8,4);r('#a87a40',-1.6,-10.6,3.2,2);o('#c08cff',0,-2,4.4,4.2)});g(()=>{o('#fff',-1.6,-3.6,1.1,1.1,1);o('#f0d8ff',1.2,-1+Math.sin(t*4),.8,.8,1)})},
 clip(){g(()=>{r('#9a6a3a',-4,-7,8,10);r('#fffdf4',-3,-5.6,6,7.8)});g(()=>{d('#8a92a4',-1.6,-7.6,3.2,1.6);for(let i=0;i<3;i++)d('#9aa2c0',-2.2,-3.8+i*1.9,4.4,.8)})},
 scepter(t){g(()=>{r(GOLD,-1.2,-20,2.4,28);o(GOLD,0,-22,3.6);o('#e0304a',0,-22,2.2)});g(()=>o('#fff',-.8,-23,.8,.8,1))},
 fan(){g(()=>p('#ffd8ea',[[0,2],[-7,-6],[-4,-9],[0,-10],[4,-9],[7,-6]]));g(()=>{for(const x of [-4,-1.4,1.4,4])p('#d86a9a',[[0,2],[x-.4,-8.6],[x+.4,-8.6]],1)})},
 ledger(){g(()=>{r('#2f5a3a',-4.4,-7,9,10.4);r('#fffdf4',3.6,-6.2,1.4,8.8)});g(()=>{d(GOLD,-2.8,-4.8,5,1);d(GOLD,-2.8,-2.8,3.4,1)})},
 broom(){g(()=>{r(WOOD,-1,-26,2,32);p('#e0b860',[[-2.4,5],[2.4,5],[5,14],[-5,14]]);r('#c03a3a',-2.8,4,5.6,2)})},
 pouch(){g(()=>{o('#a8703a',0,1,4.4,4.6);r('#e8c14a',-2.4,-4,4.8,1.8)});g(()=>{o(GOLD,0,1,1.8,1.8,1);o('#fff',-.6,.4,.6,.6,1)})},
 lantern(t){const a=.55+.25*Math.sin(t*5);ctx.globalAlpha*=a;g(()=>o('rgba(255,210,110,.55)',0,4,9,9,1));ctx.globalAlpha/=a;g(()=>{r('#5a4630',-2,-3,4,2);r('#ffd86a',-3,-1,6,7);r('#5a4630',-3.6,6,7.2,2)});g(()=>d('#fff6c8',-1,1,2,3.4))},
 gem(t){g(()=>p('#7ae8ff',[[0,-9],[5,-5],[0,3],[-5,-5]]));g(()=>{p('#fff',[[0,-9],[1.6,-5],[0,3],[-1.6,-5]],1)})},
 cloth(){g(()=>{r('#e86a92',-7,-6,14,4);r('#8a6ad8',-7,-2,14,4);r('#f0c040',-7,2,14,4)});g(()=>{for(const y of [-5,-1,3])d('rgba(255,255,255,.4)',-6,y,8,1)})},
 parasol(){g(()=>{r('#fff',-.7,-28,1.4,32);p('#ffd8ea',[[-14,-26],[-8,-34],[0,-37],[8,-34],[14,-26],[7,-28],[0,-26],[-7,-28]])});g(()=>{p('#f08ab4',[[-5,-28],[-3,-35.6],[0,-37],[0,-26.4]],1);p('#f08ab4',[[7,-28],[6,-35],[8,-34],[14,-26]],1)})},
 rod(){rot(0,0,.5,()=>g(()=>{r(WOOD,-.8,-36,1.6,46)}));g(()=>d('#e8f0ff',17,-31,.5,22))},
 lute(){rot(-4,-4,-.9,()=>{g(()=>{r('#6a3e20',-1.4,-22,2.8,16);o('#c8863a',0,0,6.4,7.4)});g(()=>{o('#4a2a14',0,-1,2,2,1);for(const x of [-.9,0,.9])d('#fff4d0',x-.15,-20,.3,24)})})},
 crate(){g(()=>{r('#b98a4c',-9,-9,18,13)});g(()=>{d('#8a6230',-9,-5.4,18,1);d('#8a6230',-9,-.6,18,1);d('#d8b07a',-7.6,-9,1.6,13);d('#d8b07a',6,-9,1.6,13)})},
 spy(){rot(0,-2,-.9,()=>g(()=>{r('#b8862a',-1.8,-12,3.6,8);r('#7a5a1a',-2.4,-4,4.8,7);r(GOLD,-2.6,-4.4,5.2,1.6)}))}};
/* ---------- ทรงผม: กล่องหัว x -6..6 · y -12..0 (วาดในกรอบหัว) · v = หน้า f / หลัง b / ข้าง s ---------- */
function hairBack(H,v,c){const c2=sh(c,-26);if(H==='long')r(c2,v==='s'?-8:-8.2,-9,v==='s'?7:16.4,v==='b'?22:20);else if(H==='braid'&&v!=='f'){r(c2,-2.4,-3,4.8,16);d(sh(c,16),-2,1,4,1.2);d(sh(c,16),-2,5,4,1.2);d(sh(c,16),-2,9,4,1.2)}else if(H==='pony'){r(c2,v==='s'?-11:4.6,-9,4.6,14);}else if(H==='mane')r(c2,-9.4,-13,v==='s'?14:18.8,18)}
function hairTop(H,v,c){const hi=sh(c,34),c2=sh(c,-20),b=v==='b',s=v==='s';if(H==='bald'){return}
 if(b){r(c,-7,-15,14,H==='short'||H==='side'||H==='spiky'||H==='messy'?14:13);d(hi,-4.6,-13.6,4,1.6)}
 else if(s){r(c,-7,-15,13.4,5.4);r(c,-7,-10,5.6,H==='bob'?11:8);d(hi,-3,-13.8,5,1.4)}
 else{r(c,-7,-15,14,5.2);r(c,-7,-10.4,2.4,H==='bob'?10:H==='long'||H==='braid'?8:5);r(c,4.6,-10.4,2.4,H==='bob'?10:H==='long'||H==='braid'?8:5);d(hi,-4.4,-13.8,5,1.4)}
 if(H==='spiky'||H==='messy')for(const [x,h] of [[-6,4],[-2,5.4],[2,4.6],[5,3.4]])p(c,[[x-2.4,-14.4],[x+(H==='messy'?1.6:-.4),-15-h],[x+2.2,-14.4]]);
 if(H==='side'&&!b){p(c,[[-7,-10.4],[-7,-13],[4,-13],[-1,-8.6]])}
 if(H==='bun'){o(c,s?-6:0,-17.4,4.6,4);o(hi,s?-7.2:-1.4,-18.6,1.4,1,1)}
 if(H==='updo'){o(c,s?-3:0,-17.6,6,5);o(hi,s?-4.6:-1.8,-19.4,2,1.2,1)}
 if(H==='pigtails'&&!s){r(c,-11.4,-8,4,11);r(c,7.4,-8,4,11);r('#ff6a8a',-11.6,-9,4.2,2);r('#ff6a8a',7.4,-9,4.2,2)}else if(H==='pigtails'){r(c,-10,-8,4,11);r('#ff6a8a',-10.2,-9,4.2,2)}
 if(H==='braid'&&!s&&!b){r(c,4.8,-4,3.4,13);d(c2,5,-1,3,1);d(c2,5,3,3,1);r('#ff8aa4',4.8,8,3.4,1.8)}
 if(H==='mane')for(const [x,y] of [[-8,-12],[8,-12],[-8.6,-6],[8.6,-6],[0,-17],[-4.6,-16],[4.6,-16]])o(c,x,y,3.4)}
function hat(K,v,C,c){const c2=sh(c,-30),hi=sh(c,34),b=v==='b',s=v==='s';
 if(K==='helm'){r('#c4ccd8',-7.6,-16,15.2,9);r('#8a93a6',-8,-8.4,16,2.2);if(!b)r('#8a93a6',s?3.4:-1.2,-9,2.4,6.4);d('#f4f8ff',-5.6,-15,4,1.8);r(c,-1.8,-22,3.6,6.4);d(hi,-1.2,-21.4,1.2,5)}
 else if(K==='turban'){o(c,0,-14.4,9,5);o(sh(c,-14),1,-12.4,8.4,3.4);if(!b){o('#e0304a',s?4:0,-14.6,1.9);d('#fff',s?3.4:-.6,-15.4,.9,.9)}d(hi,-5.6,-17,4.6,1.2)}
 else if(K==='kerchief'){p(c,[[-7.8,-8.6],[-7,-15.4],[0,-17.4],[7,-15.4],[7.8,-8.6],[4,-11.4],[-4,-11.4]]);d(c2,-6.6,-12.4,13.2,1);if(b||s)p(c,[[-7.6,-9],[-3,-9],[-7,-3]])}
 else if(K==='chef'){r('#ffffff',-6.6,-13.6,13.2,4);o('#ffffff',-4,-17,4.4,4.2);o('#ffffff',4,-17,4.4,4.2);o('#ffffff',0,-19,5,4.4);d('#d8d4cc',-6,-11,12,1)}
 else if(K==='straw'){o('#d9b84e',0,-11.4,13,3.6);r('#e8cc6a',-6.6,-17.6,13.2,6.4);d(C.tr==='#8a6a3a'?'#a8452f':C.tr,-6.6,-13,13.2,1.8);d('#fbe8a0',-5,-16.8,5,1);d('#b8963a',-9.6,-11,19.2,.7)}
 else if(K==='ribbon'){const x=s?-5:5;p(c,[[x,-14],[x-6,-17.6],[x-5,-11]]);p(c,[[x,-14],[x+5,-17.6],[x+5,-11]]);o(c2,x,-14.2,1.5)}
 else if(K==='flower'){const x=s?1:-5.4;for(let i=0;i<5;i++)o(c,x+Math.cos(i*1.257)*2.4,-13.4+Math.sin(i*1.257)*2.4,1.6);o('#ffd84a',x,-13.4,1.4,1.4,1)}
 else if(K==='band'){r(c,-7.2,-12.2,14.4,3);d(hi,-5,-11.8,5,.9);if(b||s)p(c,[[-7,-11],[-11,-7],[-7.6,-8]])}
 else if(K==='mitre'){p(c==='#fbf6ea'?c:'#fbf6ea',[[-7,-10],[-7.6,-17],[0,-25],[7.6,-17],[7,-10]]);r(GOLD,-7.4,-12,14.8,2.6);if(!b){d(GOLD,s?2:-.8,-21,1.6,8);d(GOLD,s?.4:-2.6,-18.6,5.2,1.6)}}
 else if(K==='wizard'){p(c,[[-7,-12],[-3,-22],[-6,-30],[4,-22],[7,-12]]);o(c,0,-11.6,11.6,3);d(GOLD,-6.6,-14.4,13.2,2);if(!b){o('#ffe88a',1,-19,1.2,1.2,1);o('#ffe88a',-2.6,-16.6,.8,.8,1)}}
 else if(K==='ranger'){p(c,[[-7,-11],[-6,-17.4],[5,-17.4],[7,-11]]);o(c,0,-11,10.4,2.6);d(c2,-6.6,-13,13.2,1.6);p('#ff6a4a',[[-5,-13],[-11,-22],[-3,-15]])}
 else if(K==='goggles'){r('#5a3a24',-7,-12.4,14,2);if(!b){o(GOLD,s?3.6:-3,-11.6,2.8);o('#8ae0ff',s?3.6:-3,-11.6,1.7,1.7,1);if(!s){o(GOLD,3,-11.6,2.8);o('#8ae0ff',3,-11.6,1.7,1.7,1)}}}
 else if(K==='leafcrown'){for(let i=0;i<5;i++){const x=-6+i*3;p(i%2?c:sh(c,-24),[[x,-11.4],[x-1.4,-15.4],[x+2.2,-13]])}if(!b)o('#ffe88a',s?3:0,-13,1.4)}
 else if(K==='beret'){o(c,-1.4,-14,8.4,3.8);r(c2,-6.4,-11.8,12.8,1.8);if(!b)o(GOLD,s?4:3.8,-12.6,1.5);d(hi,-6,-16.4,5,1.2)}
 else if(K==='crown'){p(GOLD,[[-7.4,-11],[-8,-18.6],[-4,-15],[0,-21.4],[4,-15],[8,-18.6],[7.4,-11]]);o('#e0304a',0,-13.4,1.7);o('#5ec8ff',-4.6,-13,1.1,1.1,1);o('#5ec8ff',4.6,-13,1.1,1.1,1);d('#fff6c0',-6.4,-12,3,.9)}
 else if(K==='featherhat'){o(c,0,-11.6,11.4,2.8);r(c,-6,-17,12,5.4);d(C.tr,-6,-13.6,12,1.6);p('#ff9ac8',[[3,-13],[11,-24],[13,-19],[7,-13]]);p('#ffd8ea',[[4,-14],[10,-21],[10.6,-19]],1)}
 else if(K==='tophat'){r(c,-6,-23,12,12);o(c,0,-11.4,9.6,2.3);d('#a8283a',-6,-14.4,12,2);d(hi,-4.6,-22,2,7)}
 else if(K==='maid'){p('#fff',[[-7,-11.4],[-7,-14],[-4.6,-17],[-2.4,-14.8],[0,-17.8],[2.4,-14.8],[4.6,-17],[7,-14],[7,-11.4]]);d('#d8deea',-6.6,-12.6,13.2,1)}
 else if(K==='hood'){p(c,[[-8.6,2],[-8.6,-10],[-4,-17.4],[4,-17.4],[8.6,-10],[8.6,2],b?[0,3]:[6,2],b?[0,3]:[5.6,-8],b?[0,3]:[0,-12],b?[0,3]:[-5.6,-8],b?[0,3]:[-6,2]]);d(C.tr,-5.6,-12.4,11.2,1)}
 else if(K==='captain'){r('#fff',-7,-16.4,14,4.4);r(c,-7.4,-12.6,14.8,2.8);if(!b){r('#1a1a26',s?1:-6.6,-10,s?8:13.2,1.8);o(GOLD,s?4:0,-14,1.8)}}
 else if(K==='circlet'){r(c,-7,-11.8,14,1.6);if(!b){p('#8ae0ff',[[s?4:0,-14.6],[s?5.8:1.8,-11.4],[s?4:0,-8.6],[s?2.2:-1.8,-11.4]])}}
 else if(K==='bucket'){p(c,[[-6.6,-10.6],[-5.4,-16.6],[5.4,-16.6],[6.6,-10.6]]);p(c,[[-9.6,-8.4],[-6.6,-11],[6.6,-11],[9.6,-8.4]]);d(c2,-6.2,-12.4,12.4,1.2)}
 else if(K==='feathercap'){p(c,[[-7.4,-10.8],[-5,-16.4],[6,-15],[9.6,-10.8]]);d(GOLD,-7,-12.4,14.6,1.4);p('#ffe08a',[[-3,-14],[-12,-22],[-9.6,-15.4]])}
 else if(K==='cap'){r(c,-7,-15.6,14,5);if(!b)r(c2,s?1:-6.4,-11.4,s?9:12.8,2);d(hi,-4.6,-14.8,4,1)}}
/* ---------- ใบหน้า ---------- */
function face(n,C,v,t,SK,fem,el,ch,hc){if(v==='b')return;const s=v==='s',bl=((t*.9+(n.home&&n.home.x||n.x||0)*1.7)%3.7)<.16,ey=ch?-6.4:-7.4,eh=ch?3.4:3,xs=s?[2.6]:[-3.9,1.7],cl=n.eye||(fem?'#3a6a9a':'#3a2a22');
 for(const x of xs){if(bl)d('#2a1814',x,ey+1.4,2.4,.8);else{d('#ffffff',x,ey,2.4,eh);d(cl,x+(s?.9:.5),ey+.3,1.5,eh-.4);d('#0c0810',x+(s?1.1:.8),ey+.9,.9,eh-1.7);d('#ffffff',x+(s?.9:.6),ey+.4,.7,.8)}
  d(fem?'#2a1814':el?'#b8b4b0':sh(hc,-20),x-.2,ey-(el?1.8:1.5),2.8,fem?.7:1);if(fem&&!bl)d('#2a1814',s?x+2.4:(x<0?x-.6:x+2.4),ey,.6,.9)}
 d(sh(SK,-30),s?5.2:-.6,-4.6,1.2,1.3);
 if(fem||ch)for(const x of s?[2]:[-5.6,3.6])d('rgba(255,110,120,.42)',x,-3.8,2,1.2);if(C.ex==='red')for(const x of s?[2]:[-5.4,3.2])d('rgba(230,60,50,.5)',x,-4.4,2.4,1.6);
 if(el){for(const x of s?[2.4]:[-4,1.8])d('rgba(90,40,30,.28)',x,ey+eh+.4,2.4,.6)}
 const talk=n.talk>0,mx=s?3.4:-1.6;if(C.bd!=='full'&&C.bd!=='long'&&C.bd!=='braided'){if(talk){d('#5a141c',mx,-2.7,3.2,1.9);d('#ff8a94',mx+.6,-1.5,2,.7)}else d(fem?'#c0485a':'rgba(90,36,30,.75)',mx,-2.2,3,.8)}
 if(C.bd==='mu'){d(hc,s?2.6:-3.4,-3.4,s?3.6:6.8,1.5);d(hc,s?2:-4,-2.6,1.2,1.4);if(!s)d(hc,2.8,-2.6,1.2,1.4)}
 else if(C.bd==='stub')d('rgba(50,34,30,.3)',s?-1:-5.6,-3,s?6.8:11.2,2.8);
 if(C.ex==='soot'){d('rgba(40,34,40,.45)',s?1:2.4,-5,2.4,1.2);d('rgba(40,34,40,.35)',s?0:-5,-9.4,2,1)}
 if(C.ex==='glass'){for(const x of s?[2]:[-4.6,1])for(const q of [[x,ey-.5,3.9,.6],[x,ey+3.1,3.9,.6],[x,ey-.5,.6,4.2],[x+3.3,ey-.5,.6,4.2]])d('#e8c14a',...q);if(!s)d('#e8c14a',-.8,ey+.6,1.9,.6)}
 if(C.ex==='mono'){const x=s?2:1;for(const q of [[x,ey-.5,3.9,.6],[x,ey+3.1,3.9,.6],[x,ey-.5,.6,4.2],[x+3.3,ey-.5,.6,4.2],[x+3.4,ey+3,.5,5]])d(GOLD,...q)}}
function beard(C,v,hc,talk){if(v==='b'||!C.bd||C.bd==='mu'||C.bd==='stub')return;const s=v==='s',q=talk?1:0,x0=s?-1.4:-6;if(C.bd==='full'){r(hc,x0,-4,s?8:12,5.4+q*.5);r(hc,x0+1.4,1,s?5.6:9.2,2);d(sh(hc,30),x0+1.4,-3.2,3,1);d('#5a141c',s?3:-1.6,-2+0,3.2,.8+q*1.2)}
 else if(C.bd==='long'){p(hc,[[x0,-4.2],[x0+(s?8:12),-4.2],[x0+(s?6.4:9.6),6],[s?2.6:0,13+q],[x0+(s?1.4:2.4),6]]);d(sh(hc,-18),s?2:-2.6,0,.8,8);d(sh(hc,-18),s?4:1.8,0,.8,7);d('#5a141c',s?3:-1.6,-2.2,3.2,.8+q*1.2)}
 else if(C.bd==='braided'){r(hc,x0,-4,s?8:12,6);for(const x of s?[1.4]:[-4,1.4]){r(hc,x,2,2.8,7);d(GOLD,x-.1,6,3,1.6)}d('#5a141c',s?3:-1.6,-2,3.2,.8+q*1.2)}}
/* ---------- เสื้อ ---------- */
function torso(C,v,fem){const s=v==='s',b=v==='b',W=s?9.4:fem?13:16,x=-W/2,y=-27,H=fem?12:15,c=C.t,t2=C.t2,K=C.st,mid=s?x+W-3.4:-1;
 if(K==='plate'){r(t2,x,y,W,H);d(c,s?x+1.4:-3.6,y+2.6,s?6:7.2,H-3);d(C.tr,s?x+2:-1,y+4.6,s?1.6:2,5);if(!b&&!s){d(C.tr,-2.6,y+6,5.2,1.6)}d('#ffffff',x+1.2,y+1.4,3,1.2);r(C.tr,x,y+H-3.6,W,2.4);if(!s){r('#aeb8c8',x-2.4,y-1,5.6,4.6);r('#aeb8c8',-x-3.2,y-1,5.6,4.6)}else r('#aeb8c8',-3,y-1,6,4.6);return}
 if(K==='vest'||K==='open'){r(t2,x,y,W,H);if(b)d(c,x,y,W,H);else if(s)d(c,x,y,W-3,H);else{d(c,x,y,5,H);d(c,-x-5,y,5,H);d(C.tr,x+5,y,.9,H);d(C.tr,-x-5.9,y,.9,H)}if(K==='open'&&!b)d('rgba(200,140,110,.8)',s?x+W-3:-2,y,s?3:4,5);r('#4a3020',x,y+H-3,W,2.6);if(!b)d(GOLD,s?x+W-3.4:-1.4,y+H-3,2.8,2.6);return}
 if(K==='overall'){r(c,x,y,W,H);d(C.bc,s?x+1.4:x+3,y+5,s?W-2.8:W-6,H-5);if(!s){d(C.bc,x+3.4,y,2,6);d(C.bc,-x-5.4,y,2,6);if(!b){d(GOLD,x+3.6,y+5,1.6,1.6);d(GOLD,-x-5.2,y+5,1.6,1.6);d(sh(C.bc,20),-2.6,y+7.4,5.2,3.6)}}else d(C.bc,-1,y,2,6);return}
 if(K==='apron'||K==='leather'){r(c,x,y,W,H);if(!b){const a=s?x+3:x+2.4,w=s?W-3:W-4.8;r(t2,a,y+3.4,w,H-3);d(sh(t2,-26),a,y+H-1.6,w,1);d(sh(t2,-20),a+1.6,y+6.6,w-3.2,3);if(!s){d(t2,x+3,y,1.4,4);d(t2,-x-4.4,y,1.4,4)}if(K==='leather'){d('#c8ccd8',a+w-3,y+7,1,3);d('#c8a24a',a+w-5,y+7,1,2.6)}else d(C.tr,a+1.6,y+4.2,w-3.2,1)}else{d(t2,x,y+H-4,W,1.8);p(t2,[[0,y+H-3],[-4,y+H+1.6],[-1,y+H+3]],1);p(t2,[[0,y+H-3],[4,y+H+1.6],[1,y+H+3]],1)}return}
 r(c,x,y,W,H);
 if(K==='bodice'){if(!b){d(t2,s?x+W-4:-3,y,s?4:6,4.4);for(let i=0;i<3;i++)d(C.tr,s?x+W-3.6:-1.8,y+5.4+i*2,s?3:3.6,.8)}d(C.tr,x,y+H-1.6,W,1.4);d(sh(c,26),x,y,W,1.2)}
 else if(K==='stripe'){for(let i=0;i<3;i++)d(t2,x,y+2.4+i*4,W,1.8);d(C.tr,x,y+H-2.4,W,1.6)}
 else if(K==='chef'){d('#dcd4c8',x,y+H-2,W,1.4);if(!b){for(let i=0;i<3;i++){d('#b8a890',s?x+W-4:-3.4,y+3.6+i*3,1.3,1.3);if(!s)d('#b8a890',2.2,y+3.6+i*3,1.3,1.3)}p(C.tr,[[s?1:-3.6,y-.4],[s?5:3.6,y-.4],[s?3:0,y+4.4]],1)}}
 else if(K==='coat'){if(!b){d(t2,s?x+W-3:-2,y,s?3:4,H);d(C.tr,s?x+W-3.8:-2.8,y,.9,H);if(!s)d(C.tr,1.9,y,.9,H)}r('#5a3a22',x,y+H-4,W,2.4);if(!b)d(GOLD,s?x+W-3:-1.3,y+H-4,2.6,2.4);d('#5a3a22',x+(s?1:2),y+1,1.6,H-4)}
 else if(K==='shawl'){r(t2,x-1,y-1,W+2,6);d(C.tr,x-1,y+4,W+2,1.2);if(!b)p(t2,[[s?1:-3,y+4],[s?5:3,y+4],[s?3:0,y+10]]);for(let i=0;i<(s?3:5);i++)d(C.tr,x+1+i*3,y+5.2,.8,1.6)}
 else if(K==='priest'){d(C.tr,s?x+W-4:-2.6,y,1.4,H);if(!s)d(C.tr,1.2,y,1.4,H);if(!b){d(C.tr,s?x+W-3.6:-.9,y+4,1.8,6);d(C.tr,s?x+W-5:-2.8,y+5.4,s?4.2:5.6,1.7)}r(GOLD,x,y+H-3,W,2)}
 else if(K==='star'){d(C.tr,x,y,W,1.6);r(sh(c,-24),x,y+H-3.4,W,2.4);if(!b){d(C.tr,s?x+W-3:-1.2,y+H-3.4,2.4,2.4);for(const [q,w] of s?[[0,6]]:[[-5,5],[4,7],[-3,9]])d(C.t2,q,y+w,1.3,1.3);d(C.tr,s?x+W-1.6:-.5,y+1.6,1,H-5)}}
 else if(K==='uniform'){if(!b){d(t2,s?x+W-4:-2.4,y,s?4:4.8,6);p('#c03a4a',[[s?3:-1,y+1],[s?4.4:1,y+1],[s?4.6:1.4,y+7],[s?2.8:-1.4,y+7]],1);for(let i=0;i<2;i++)d(GOLD,s?0:-4.4,y+6+i*3,1.3,1.3)}d(C.tr,x,y,W,1);d(C.tr,x,y+H-1.6,W,1.2)}
 else if(K==='royal'){if(!b){r(t2,s?x+W-4.4:-3.6,y,s?4.4:7.2,H);for(let i=0;i<3;i++)d('#2a2030',s?x+W-3:-2+((i%2)*2.6),y+2+i*4,1,1.8)}d(C.tr,x,y,W,1.6);d(C.tr,x,y+H-2,W,1.6);r('#fff8ea',x-1.6,y-2,W+3.2,3.6)}
 else if(K==='suit'){if(!b){p(t2,[[s?1:-3.4,y],[s?4.7:3.4,y],[s?3.4:0,y+8]],1);d('#a8283a',s?3:-.8,y+1.4,1.6,5);if(!s)d(GOLD,-5.6,y+3.6,2,1)}for(let i=0;i<2;i++)d(GOLD,s?2.4:-.6,y+9+i*2.6,1.2,1.2)}
 else if(K==='captain'){if(!b){d(t2,s?x+W-3:-2,y,s?3:4,H-3);for(let i=0;i<3;i++){d(GOLD,s?0:-4.6,y+3+i*3.4,1.4,1.4);if(!s)d(GOLD,3.2,y+3+i*3.4,1.4,1.4)}}if(!s){r(GOLD,x-1.6,y-.6,5,2.6);r(GOLD,-x-3.4,y-.6,5,2.6)}r('#2a1a14',x,y+H-3,W,2.2);if(!b)d(GOLD,s?2:-1.4,y+H-3,2.8,2.2)}
 else if(K==='bard'){for(let i=0;i<4;i++)d(i%2?t2:c,x+i*W/4,y,W/4,H);r(sh(c,-30),x,y+H-3,W,2.2);if(!b)d(GOLD,s?2:-1.4,y+H-3,2.8,2.2);r(t2,x-1,y-1.4,W+2,2.6)}
 if(C.ex==='badge'&&!b)o(GOLD,s?1:4,y+4,1.5);if(C.ex==='neck'&&!b){d(GOLD,s?0:-2.6,y-.4,s?4:5.2,.9);o('#ff5a7a',s?3.6:0,y+1.2,1.1,1.1,1)}}
function lower(C,v,w,fem,ch){const s=v==='s',c=C.bc,sw=w*(s?4.6:3),bt='#3a2418';
 if(C.b==='robe'||C.b==='skirt'){const rb=C.b==='robe',top=fem?-16:-13,a=s?5:fem?6.4:8,z=s?7.6:rb?10:11,yb=rb?-1:-4.6;if(!rb){r('#f0d6bc',(s?-3:-4.6)+sw*.5,-6,3,4);r('#f0d6bc',(s?0:1.6)-sw*.5,-6,3,4);r(bt,(s?-3.4:-5)+sw*.5,-2.6,3.8,2.6);r(bt,(s?-.4:1.2)-sw*.5,-2.6,3.8,2.6)}else{r(bt,(s?-3:-5.4)+sw*.6,-2,4.4,2);r(bt,(s?0:1)-sw*.6,-2,4.4,2)}
  p(c,[[-a,top],[a,top],[z+w*.8,yb],[-z+w*.8,yb]]);p(sh(c,-18),[[a*.4,top],[a,top],[z+w*.8,yb],[z*.35+w*.8,yb]],1);d('rgba(255,255,255,.16)',-a*.6,top+2,1,yb-top-4);d(C.tr,-z*.94+w*.8,yb-2.2,z*1.88,1.4);if(C.st==='apron'&&v!=='b')p(C.t2,[[-a*.62+(s?2:0),top],[a*.62+(s?2:0),top],[z*.56+(s?1.6:0),yb-3],[-z*.56+(s?1.6:0),yb-3]]);if(C.st==='star')for(const [x,y] of [[-5,-8],[3,-5],[-1,-10]])d(C.t2,x*(s?.5:1),y,1.2,1.2);return}
 if(s){r(sh(c,-22),-3-sw,-12.6,6,10.6);r(bt,-3.4-sw,-3.4,7.4,3.4);r(c,-3+sw,-12.6,6,10.6);r(bt,-3.4+sw,-3.4,7.8,3.4);d('rgba(255,255,255,.14)',-2.4+sw,-11.6,1.2,8);return}
 const l1=Math.max(0,w)*3,l2=Math.max(0,-w)*3;r(c,-7,-12.6-l1,6,10);r(c,1,-12.6-l2,6,10);r(bt,-7.4,-3.6-l1,6.8,3.6);r(bt,.6,-3.6-l2,6.8,3.6);d('rgba(255,255,255,.18)',-6.4,-3-l1,3,.9);d('rgba(255,255,255,.18)',1.6,-3-l2,3,.9);if(C.st==='plate'){r('#aeb8c8',-7,-8-l1,6,3.4);r('#aeb8c8',1,-8-l2,6,3.4)}}
const sleeve=C=>C.st==='vest'||C.st==='open'||C.st==='overall'?(C.st==='overall'?C.t:C.t2):C.st==='plate'?C.t:C.st==='bard'?C.t2:C.t;
function arm(C,fem,SK,hand,t){const c=sleeve(C),w=fem?4.4:6,h=fem?9.6:11;g(()=>{r(c,-w/2,0,w,h-(C.st==='leather'?4:0));if(C.st==='leather')r(SK,-w/2,h-4,w,4);if(C.st==='plate')r('#aeb8c8',-w/2-.2,h-4,w+.4,3.6);else if(C.b==='robe')r(C.tr,-w/2-.8,h-2.4,w+1.6,2.4);else d(C.tr,-w/2,h-1.6,w,1.2);r(C.st==='leather'?'#5a3a24':SK,-w/2,h,w,3.6)});if(hand){ctx.save();ctx.translate(0,h+2);hand(t);ctx.restore()}}
function back(C,v,t,mv){const k=C.bk,s=v==='s',b=v==='b';if(k==='cape'){const w=mv?Math.sin(t*7)*1.6:Math.sin(t*1.6)*.7,c=C.ck;p(c,s?[[-1,-27],[-5,-27],[-11-w*1.4,-5],[-3-w,-3]]:[[-8,-27],[8,-27],[11+w,-3],[-11+w,-3]]);if(b){d(sh(c,-24),-1,-26,1.2,21);d(sh(c,-24),-5,-24,1,18);d(sh(c,24),4,-24,1,17);d(C.tr,-10+w,-5.4,20,1.4)}else if(!s)d(sh(c,-34),-9,-20,18,14)}
 else if(k==='capelet')p(C.ck,s?[[-1,-26],[-4,-26],[-8,-13],[-3,-12]]:[[-6,-26],[6,-26],[9,-12],[-9,-12]]);
 else if(k==='pack'){if(s){r('#8a6238',-12.6,-27,8,15);r('#c89a5a',-13,-30,8.4,4)}else if(b){r('#8a6238',-7,-28,14,16);r('#a87a48',-7,-28,14,5);r('#c89a5a',-8,-31.6,16,4.4);d(GOLD,-1.4,-24,2.8,2.6);d('#5a3a1c',-5,-22,1.4,9);d('#5a3a1c',3.6,-22,1.4,9)}else{r('#c89a5a',-9,-31,18,4)}}}
/* ---------- ประกอบทั้งตัว ---------- */
function body(n,t){const C=lookOf(n),fem=(n.g||'m')==='f'||C.b==='skirt',age=n.age||'adult',el=age==='elder'||age==='old',ch=age==='child',SK=npcSkin(n),hc=el&&!/ff|e[0-9a-f]e|d[0-9a-f]d/i.test(n.h||'')?'#dcdce2':(n.h&&n.h!=='#b8b8c4'?n.h:'#5a3a24');
 const dir=n.dir||'d',v=dir==='u'?'b':dir==='d'?'f':'s',f=dir==='l'?-1:1,mv=!!n.mv,w=mv?Math.sin(n.t):0,bob=mv?Math.abs(Math.cos(n.t))*1.6:Math.sin(t*1.8+(n.x||0))*.5,idle=Math.sin(t*1.3+(n.x||0));
 const HS=C.hs||(fem?'long':'short'),up=-(fem?.4:0),IT=ITEM[C.it],long=C.it==='spear'||C.it==='fork'||C.it==='staffw'||C.it==='orbstaff'||C.it==='broom'||C.it==='parasol'||C.it==='rod',two=C.it==='crate'||C.it==='cloth';
 ctx.fillStyle='rgba(10,6,16,.27)';ctx.beginPath();ctx.ellipse(0,1,fem&&C.b==='skirt'?11.4:11,4,0,0,TAU);ctx.fill();
 ctx.save();ctx.scale(f,1);if(el)ctx.transform(1,0,-.045,1,0,0);
 if(v!=='b'&&C.bk)g(()=>back(C,v,t,mv));
 g(()=>lower(C,v,w,fem,ch));
 ctx.translate(0,-bob);
 const sx=v==='s'?0:fem?8.6:10.8,wave=n.wave>0,A=(x,a,it)=>{ctx.save();ctx.translate(x,-26.2);ctx.rotate(a);arm(C,fem,SK,it,t);ctx.restore()};
 /* มือไกล/หลังตัว */
 if(v==='s')A(0,-w*.55+.1,null);
 if(v==='b'&&IT&&!two)A(-sx,.06+w*.12+(long?0:.2),q=>{ctx.rotate(-(.06+w*.12+(long?0:.2)));IT(q)});
 const HD=fn=>{ctx.save();ctx.translate(v==='s'?1:0,-27.6+up);const hk=ch?1.24:1;ctx.scale(hk,hk);if(!mv)ctx.rotate(idle*.018);fn();ctx.restore()};
 if(v==='f')HD(()=>g(()=>hairBack(HS,v,hc)));/* ผมยาวด้านหน้าอยู่หลังลำตัว */
 g(()=>torso(C,v,fem));
 if(v==='b'&&C.bk)g(()=>back(C,v,t,mv));
 /* หัว */
 HD(()=>{
 if(C.ex==='halo'){ctx.save();ctx.strokeStyle='rgba(255,226,120,'+(.75+.2*Math.sin(t*3))+')';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(0,-27.5,8,2.4,0,0,TAU);ctx.stroke();ctx.restore()}
 g(()=>{r(SK,-2.2,-1,4.4,3)});
 if(v!=='f')g(()=>hairBack(HS,v,hc));
 g(()=>{r(SK,-6,-12,12,12);if(v==='b'){}else if(v==='s'){d(sh(SK,-24),-3.4,-6.6,2,2.6)}else{r(SK,-7.2,-7,1.6,2.8);r(SK,5.6,-7,1.6,2.8)}});
 g(()=>face(n,C,v,t,SK,fem,el,ch,hc));g(()=>beard(C,v,hc,n.talk>0));
 g(()=>hairTop(C.hat==='helm'||C.hat==='hood'||C.hat==='turban'||C.hat==='captain'?'bald':HS,v,hc));
 if(HS==='bald'&&!C.hat&&v!=='s')g(()=>{r(hc,-7,-8,1.8,5);r(hc,5.2,-8,1.8,5)});
 if(C.hat)g(()=>hat(C.hat,v,C,C.hc||C.t))});
 if(C.ex==='scarf'){g(()=>{r(C.ck||C.tr,v==='s'?-4.6:-6.4,-29,v==='s'?10:12.8,3.4);if(v!=='b')r(C.ck||C.tr,v==='s'?-7:2.6,-26.4,3.4,8)})}
 /* แขนใกล้ */
 if(two&&IT){for(const s of v==='s'?[0]:[-1,1])A(s*(v==='s'?0:sx*.86),v==='s'?-1.05:-s*.5,null);ctx.save();ctx.translate(v==='s'?9:0,-14.5);if(v!=='b')IT(t);ctx.restore()}
 else if(v==='s'){A(0,w*.55-(IT&&!long?.62:.12),IT&&(q=>{ctx.rotate(-(w*.55-(!long?.62:.12)));IT(q)}))}
 else{const a1=w*.12;if(wave&&v==='f')A(sx,-2.5+Math.sin(t*12)*.35,null);else A(sx,-.05-a1,null);if(v==='f')A(-sx,(long?.05:.16)+a1,IT&&(q=>{ctx.rotate(-((long?.05:.16)+a1));IT(q)}))}
 if(C.ex==='glow'){ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;ctx.fillStyle='rgba(180,140,255,'+(.7*(1-q))+')';ctx.fillRect(Math.sin(i*2.1+t)*12-1,-6-q*36,2,2)}ctx.globalCompositeOperation='source-over'}
 if(C.it==='mug'&&n.name==='นักดื่ม'&&(t%4)<1.2){ctx.fillStyle='rgba(255,255,255,'+(.8-(t%4)*.6)+')';ctx.beginPath();ctx.arc(9+Math.sin(t*5),-40-(t%4)*8,1.6,0,TAU);ctx.fill()}
 ctx.restore()}
/* ---------- ป้ายเควสเหนือหัว: ! มีเควสใหม่ · ? ส่งได้แล้ว · . กำลังทำ (ภาพเดียวเก็บไว้ แปะอย่างเดียว) ---------- */
const MK={};function mark(m,x,y,t){let c=MK[m];if(!c){c=MK[m]=document.createElement('canvas');c.width=c.height=120;const k=c.getContext('2d'),A={'!':['#fff6b8','#ffc81e','#b86a06','255,206,60'],'?':['#e4ffd0','#6fe04a','#1f7a24','130,255,110'],'.':['#f0f0f6','#a8acbe','#5a5e72','190,196,220']}[m];k.scale(3,3);k.translate(20,20);const g=k.createRadialGradient(0,0,2,0,0,18);g.addColorStop(0,'rgba('+A[3]+',.55)');g.addColorStop(1,'rgba('+A[3]+',0)');k.fillStyle=g;k.fillRect(-20,-20,40,40);
  const f=k.createLinearGradient(0,-12,0,12);f.addColorStop(0,A[0]);f.addColorStop(.5,A[1]);f.addColorStop(1,A[2]);k.lineJoin=k.lineCap='round';const S=()=>{if(m==='!'){k.beginPath();k.moveTo(-3.6,-11);k.lineTo(3.6,-11);k.lineTo(2,3.4);k.lineTo(-2,3.4);k.closePath();k.moveTo(2.9,8.6);k.arc(0,8.6,2.9,0,TAU)}else if(m==='.'){k.beginPath();for(const a of [-7,0,7]){k.moveTo(a+2.4,0);k.arc(a,0,2.4,0,TAU)}}};
  if(m==='?'){const Q=()=>{k.beginPath();k.moveTo(-5,-5.6);k.bezierCurveTo(-5,-12.4,5.6,-12.4,5.4,-5.4);k.bezierCurveTo(5.2,-1,0,-1.4,0,3)};Q();k.strokeStyle=OUT;k.lineWidth=7.4;k.stroke();k.beginPath();k.arc(0,8.8,3.9,0,TAU);k.fillStyle=OUT;k.fill();Q();k.strokeStyle=f;k.lineWidth=4.4;k.stroke();k.beginPath();k.arc(0,8.8,2.6,0,TAU);k.fillStyle=f;k.fill()}
  else{S();k.strokeStyle='rgba(30,16,10,.95)';k.lineWidth=3;k.stroke();S();k.fillStyle=f;k.fill();if(m==='!'){k.fillStyle='rgba(255,255,255,.75)';k.fillRect(-2.2,-9.6,1.5,8)}}}
 const s=m==='.'?.62:1+.06*Math.sin(t*5),b=m==='.'?0:Math.sin(t*3.6)*2.6,q=40*s;ctx.drawImage(c,x-q/2,y-q/2+b,q,q)}
return{body,mark,lookOf,LOOK,ITEM,alias,guess,kit:{r,d,p,o,g,sh,face,hairTop,hairBack}/* HEROART ใช้ร่วมกัน */}})();
window.NPCART=NPCART;
