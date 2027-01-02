// fix7.js (v4.16) — ออร่าอาวุธไกล/ตีบวก, แยกสายสเตตัส, สมดุลสัตว์ขี่ + สัตว์ขี่บิน, ว่ายน้ำ + จระเข้, เพื่อนบนเซิร์ฟเวอร์
// =====================================================================
// ออร่าค้างตอนตีบวก: โลกหยุดนิ่งระหว่างเปิดหน้าตีบวก → ล้างเอฟเฟกต์ที่ค้างอยู่
setInterval(()=>{try{if(typeof ENHS!=='undefined'&&ENHS.open&&!ENHS.busy&&!FRG.on)RFX.length=0}catch(e){}},120);
{const _fs=forgeStart7;forgeStart7=function(id,ok){try{RFX.length=0}catch(e){}return _fs(id,ok)}}
{const _fe=forgeEnd7;forgeEnd7=function(){const r=_fe();try{RFX.length=0}catch(e){}return r}}

// ---------- แยกสายสเตตัส: Str=ดาบ / Agi=ธนู / Int=เวท ----------
window.PRIM10=function(){const c=P.cls;let k=c==='mage'?'mage':c==='archer'?'archer':c==='sword'?'sword':null;
  if(!k){const w=(typeof wKind==='function')?wKind():'sword';k=w==='staff'?'mage':w==='bow'?'archer':'sword'}
  return k==='mage'?Math.round(P.stats.int*1.15):k==='archer'?Math.round(P.stats.agi*1.1):P.stats.str};
clsAtk=function(){return ATK()};

// ---------- สัตว์ขี่: สมดุลความเร็ว + สัตว์ขี่บิน (99) ----------
Object.assign(MOUNTS.horse,{spd:1.3});Object.assign(MOUNTS.unicorn,{spd:1.4});Object.assign(MOUNTS.flame,{spd:1.5});Object.assign(MOUNTS.wolf,{spd:1.45});
MOUNTS.pegasus={n:'เพกาซัสสายฟ้า',spd:1.35,fly:1,wing:'#e8f4ff',wing2:'#9fd0ff'};
MOUNTS.drake={n:'มังกรเวหาอเวจี',spd:1.5,fly:1,wing:'#6a2a5a',wing2:'#c04a8a'};
if(!ANIMS.some(a=>a.k==='pegasus'))ANIMS.push({k:'pegasus',n:'เพกาซัสสายฟ้า',p:80000,mount:1,d:'สัตว์ขี่บิน: ลอยข้ามน้ำได้ · ปีกแสงฟ้า · ต้อง Lv.50'});
if(!ANIMS.some(a=>a.k==='drake'))ANIMS.push({k:'drake',n:'มังกรเวหาอเวจี',p:180000,mount:1,d:'สัตว์ขี่บินหายาก: ลอยข้ามน้ำได้ · ปีกมังกรม่วง · ต้อง Lv.65'});
window.isFly10=()=>!!(MOUNT.on&&HOME.mount&&MOUNTS[HOME.mount]&&MOUNTS[HOME.mount].fly);
{const _ba=buyAnimal;buyAnimal=function(k){if(k==='pegasus'&&P.lv<50){say('ต้อง Lv.50 ขึ้นไป');sfx('thud');return}if(k==='drake'&&P.lv<65){say('ต้อง Lv.65 ขึ้นไป');sfx('thud');return}return _ba(k)}}
// รวมความเร็วเดิน: เพดานไม่ให้เร็วเกินไป
{const _sm=spdMul;spdMul=function(){let v=_sm();if(swim10()&&!isFly10())v*=.62;return Math.min(v,2.05)}}

// ---------- ว่ายน้ำ + จระเข้ + สาเหตุการตาย (95) ----------
window.swim10=()=>{try{if(D||P.dead)return false;const tx=Math.floor(P.x/T),ty=Math.floor(P.y/T);return !!(map[ty]&&map[ty][tx]===WATER)}catch(e){return false}};
window.SWIM10=()=>!!(window.INPT10&&(isFly10()||swim10()||SWIMOK10()));
// ให้ก้าวลงน้ำได้: ถ้ากำลังยืนบนน้ำหรือเดินเข้าหาน้ำก็ผ่านได้
window.SWIMOK10=()=>!D&&!P.dead&&!MOUNT.on;
{const w=f=>function(){const o=window.INPT10;window.INPT10=1;try{return f.apply(this,arguments)}finally{window.INPT10=o}};
 playerTick=w(playerTick);moveSlide=w(moveSlide);slideAxis=w(slideAxis);setTimeout(()=>{try{dashStep=w(dashStep)}catch(e){}},500)}
const SW10={t:0,warn:0,cd:20};
window.CROC10={t:0};
setInterval(()=>{try{
  if(P.dead||D){SW10.t=0;SW10.warn=0;return}
  if(swim10()&&!isFly10()){
   if(MOUNT.on){MOUNT.on=false;try{mountB.classList.remove('on')}catch(e){}say('🌊 สัตว์ขี่ว่ายน้ำไม่ได้ — ลงจากหลังแล้ว')}
   SW10.t+=.25;SW10.cd-=.25;
   if(SW10.warn>0){SW10.warn-=.25;
    if(SW10.warn<=0){if(swim10()&&!(typeof GM7!=='undefined'&&GM7.god)){CROC10.t=performance.now();try{sfx('thud')}catch(e){}try{sysSay('🐊 จระเข้ลากคุณลงไปใต้น้ำ!')}catch(e){}startDeath()}SW10.warn=0;SW10.cd=40}}
   else if(SW10.t>5&&SW10.cd<=0&&Math.random()<.25/110){SW10.warn=1.4;try{sysSay('🌊 น้ำกระเพื่อมผิดปกติ… รีบขึ้นฝั่ง!')}catch(e){}}
  }else{SW10.t=0;SW10.warn=0;if(SW10.cd<20)SW10.cd=Math.min(20,SW10.cd+.25)}
 }catch(e){}},250);
{const _dc=deathCause9;window.deathCause9=function(){if(performance.now()-CROC10.t<6000)return '🐊 ถูกจระเข้ในน้ำลากลงไปกินตาย — ใครโชคร้ายก็โดน!';return _dc()}}
// ภาพว่ายน้ำ: ซ่อนครึ่งล่างใต้ผิวน้ำ + วงน้ำกระเพื่อม
HERO_PIPE.add('fix7_swim',{when:()=>swim10()&&!isFly10(),wrap(next){
 const t=performance.now()/1000,x=P.x,y=P.y;
 ctx.save();ctx.beginPath();ctx.rect(x-80,y-160,160,160-12+Math.sin(t*3)*1.2);ctx.clip();ctx.translate(0,5+Math.sin(t*3)*1);try{next()}finally{ctx.restore()}
 ctx.save();ctx.strokeStyle='rgba(235,248,255,.75)';ctx.lineWidth=1.4;for(let i=0;i<3;i++){const u=((t*.9+i/3)%1);ctx.globalAlpha=(1-u)*.8;ctx.beginPath();ctx.ellipse(x,y+2,10+u*16,3+u*6,0,0,7);ctx.stroke()}
 if(SW10.warn>0){ctx.globalAlpha=.9;const a=t*5;ctx.fillStyle='#143a2a';ctx.beginPath();ctx.moveTo(x+Math.cos(a)*22,y+Math.sin(a)*8-7);ctx.lineTo(x+Math.cos(a)*22+5,y+Math.sin(a)*8+1);ctx.lineTo(x+Math.cos(a)*22-5,y+Math.sin(a)*8+1);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(20,60,40,.8)';ctx.beginPath();ctx.ellipse(x,y+2,26+Math.sin(t*8)*3,10,0,0,7);ctx.stroke()}
 ctx.restore()}});

// ---------- เพื่อนเก็บบนเซิร์ฟเวอร์ (98) ----------
window.FRSYNC10=async function(push){try{if(!window.FM_ACCT||!CLOUD.base())return false;
  const r=await CLOUD.call('/api/friends',push?{id:FM_ACCT,token:CLOUD.tok(FM_ACCT),op:'set',friends:FR9.list}:{id:FM_ACCT,token:CLOUD.tok(FM_ACCT),op:'get'},20000);
  if(!r||!r.ok)return false;
  if(!push){const dirty=localStorage.getItem('fm_friends9_dirty')==='1';
   if(dirty||(!r.friends.length&&FR9.list.length))return FRSYNC10(true);
   if(r.friends.length||!FR9.list.length){FR9.list=r.friends.slice();try{localStorage.setItem('fm_friends9',JSON.stringify(FR9.list))}catch(e){}}}
  else try{localStorage.removeItem('fm_friends9_dirty')}catch(e){}
  return true}catch(e){return false}};
{const _pm=PM9;window.PM9=function(act,id){const b=FR9.list.join('|');const r=_pm(act,id);if(act==='f'&&FR9.list.join('|')!==b){try{localStorage.setItem('fm_friends9_dirty','1')}catch(e){}FRSYNC10(true)}return r}}
{let tries=0;const iv=setInterval(async()=>{tries++;if(await FRSYNC10(false)||tries>8)clearInterval(iv)},9000)}

// =====================================================================
