// fix94 (v4.81) — สกิลสวยขึ้นทุกอาชีพ (เจ้าของสั่ง 2026-10-14 14:06: "ตัวละครสไตล์เดิม แค่เพิ่มให้สกิลมันสวย")
//  v5.111: ภาพสกิลของตัวเราเองอยู่ใน 024-skill-art แล้ว ชั้นนี้เลยเหลือหน้าที่เดียว คือวาดสกิลของ "ผู้เล่นคนอื่น"
//   ให้เราเห็น (ส่ง sx 'fx' ฟิลด์ v94 ช่องเดิม ไม่ต้องแก้เซิร์ฟเวอร์) ด้วยสมุดภาพชุดเดียวกัน
//   เดิมวาดวงเวท เสาแสง คลื่น และประกายซ้อนทับสกิลทุกท่าของเราอีกชั้น ทุกเฟรมสร้างไล่สีใหม่ ทั้งหนักทั้งรก
try{
const V94={list:[],last:0,hitT:0,el:'255,255,255'};window.V94=V94;
const ELEM94=[[/น้ำแข็ง|หิมะ/,'130,225,255'],[/สายฟ้า|เรลกัน|อาร์เคน/,'160,190,255'],[/พิษ|หนาม|งูเห่า/,'150,255,90'],
 [/ศักดิ์สิทธิ์|แสง|เทพ|สวรรค์|เทวา|เทวทูต|ระฆัง|อวยพร|ชำระ|ศรัทธา|ตัดสิน|รักษา|เยียวยา|วัชระ|อรหันต์/,'255,226,130'],
 [/เงา|วิญญาณ|มรณะ|คำสาป|กระดูก|ค้างคาว|จันทร์โลหิต/,'180,100,255'],[/เพลิง|ไฟ|อุกกาบาต|ระเบิด|มังกร|นภา/,'255,130,50'],
 [/พายุ|วายุ|ลม|เมฆา|ทะยาน|กระจาย/,'120,255,215'],[/ป่า|หมาป่า|ราชสีห์|นาค|เต่า|สัญชาตญาณ|แตร/,'160,245,110'],[/เวท|วาร์ป|ธาตุ/,'200,150,255']];
const TYPE94=[[/ปราการ|ออร่า|อวยพร|กายวัชระ|ผิวเกล็ด|โหมดซุ่ม|สัญชาตญาณ|ปีกเทวทูต|แสงรักษา|ชำระล้าง|เยียวยา|จิตอรหันต์|แตร/,'buff'],
 [/ปลุก|เรียก|ราชสีห์|พญานาค|อัศวินมรณะ|ร่างแยก|กองทัพ|เต่าผู้พิทักษ์|ฝูงค้างคาว/,'summon'],
 [/อุกกาบาต|พิพากษา|ผ่าฟ้า|ลงมา|ร่วงจาก|ตัดสิน|ฝนธนู|ห่าธนู|ห่ากระสุน|ระฆัง/,'sky'],
 [/ทะยาน|วาร์ป|พริบตา|ก้าวเมฆา|พุ่ง|กระโดด|ตีลังกา/,'dash'],
 [/กระทืบ|พายุ|วงแหวน|ระเบิด|คุก|พันเงา|หมุน|ฝ่ามือ|กับดัก|ประทับ/,'aoe']];
const hex2rgb94=h=>{try{const n=parseInt(String(h).slice(1),16);return (n>>16)+','+(n>>8&255)+','+(n&255)}catch(e){return '255,255,255'}};
function info94(cls,i){let S=null;try{S=(CSKILLS[cls]||[])[i]}catch(e){}if(!S)try{S=SKILLS[i]}catch(e){}
 const nm=S?(S.n||S.name||''):'';let col=null,ty='line';for(const [re,c] of ELEM94)if(re.test(nm)){col=c;break}
 if(!col)col=hex2rgb94(CLS[cls]&&CLS[cls].col||'#ffffff');for(const [re,t] of TYPE94)if(re.test(nm)){ty=t;break}return {nm,col,ty}}
// ภาพสกิลของผู้เล่นอื่น (o = ตัวผู้เล่นนั้น ให้ออร่าเกาะตัว)
function cast94(x,y,cls,i,dir,o){const I=info94(cls,i),dv=DIRV[dir]||[0,1],c=VXB.CLSC[cls]||VXB.CLSC.none,a=Math.atan2(dv[1],dv[0]),near=(cls==='sword'||cls==='paladin'||cls==='ninja'||cls==='monk'||cls==='dragoon'),A=(t,ax,ay,q)=>VXB.add(t,ax,ay,Object.assign({pal:c},q));
 A(SKFX.GLY[cls]||'glyph',x,y,{g:1,l:.7,sx:.46,sy:.23,gr:1.4,k:'hold'});
 if(I.ty==='aoe'){A(near?'spin':'nova',x,y-8,{sx:1.3,sy:.72});A('quake',x,y,{g:1,sx:.9,sy:.9})}
 else if(I.ty==='line'){if(near){A('dash',x+dv[0]*70,y-14+dv[1]*60,{rot:a});A('slash',x+dv[0]*70,y-18+dv[1]*50,{rot:a-2,dl:.08})}else{A('hit',x+dv[0]*18,y-16+dv[1]*12,{rot:a,sx:.8,sy:.8});A('orb',x+dv[0]*20,y-16+dv[1]*14,{rot:a,vx:dv[0]*420,vy:dv[1]*420,l:.55,loop:4})}}
 else if(I.ty==='sky'){const tx=x+dv[0]*90,ty=y+dv[1]*70;A('pillar',tx,ty-112,{sx:1.3,sy:1.45});A('nova',tx,ty-6,{sx:1.2,sy:.62,dl:.08})}
 else if(I.ty==='buff')A('dome',x,y-20,{on:o,l:1.4,k:'hold',sx:.8,sy:.86,a:.9});
 else if(I.ty==='dash')A('dash',x+dv[0]*60,y-14+dv[1]*50,{rot:a});
 else if(I.ty==='summon'){const tx=x+dv[0]*46,ty=y+dv[1]*36;A(SKFX.GLY[cls]||'glyphN',tx,ty,{g:1,l:1.1,sx:.6,sy:.3,vr:1.5,k:'hold'});A('pillar',tx,ty-62,{sx:.8,sy:.8})}
 return I}
window.cast94=cast94;
// ใช้สกิลสำเร็จ (มานาลด) → เอฟเฟกต์ + บอกคนอื่น
{const _us=useSkill;useSkill=function(i){const mp0=P.mp,cd0=JSON.stringify((window.CS&&CS.cd)||[]);const r=_us.apply(this,arguments);
  try{if(P.mp<mp0-.5||JSON.stringify((window.CS&&CS.cd)||[])!==cd0){V94.last=performance.now();
    try{if(NET.on&&NET.others&&NET.others.size)netSend({t:'sx',k:'fx',v:[],p:[],e:[],v94:[P.cls||'none',i|0,P.dir]})}catch(e){}}}catch(e){}
  return r};window.useSkill=useSkill}
{const _o=onSx33;onSx33=function(d){try{if(d&&d.k==='fx'&&Array.isArray(d.v94)&&d.sc===netScene()){const o=NET.others.get(d.from);
   if(o){const cls=String(d.v94[0]||'none'),i=d.v94[1]|0,dir=['l','r','u','d'].indexOf(d.v94[2])>=0?d.v94[2]:'d';if(CLS[cls])cast94(o.x,o.y,cls,i,dir,o)}}}catch(e){}return _o.apply(this,arguments)};window.onSx33=onSx33}
}catch(e){console.warn('fix94',e)}
