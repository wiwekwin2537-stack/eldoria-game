// fix75 (v4.67) — รอบ 4ข (HANDOFF ข้อ 23, 24): 🐉 สัตว์ขี่ใหม่ 5 ตัว มีออร่า 3 มิติ (วงแหวนเอียงโคจร+ลูกแสง หน้า/หลังตัว) · 🐾 สัตว์เลี้ยงใหม่ 5 ชนิด
//  สัตว์ขี่: dgold มังกรทองจักรพรรดิ (บิน) · dfrost มังกรน้ำแข็งนิรันดร์ (บิน) · tiger พยัคฆ์ขาวสายฟ้า · kirin กิเลนอัคคีมงคล · phoenix อาชาฟีนิกซ์ (บิน)
//   มังกร = วาดตัวมังกรใหม่ (ด้านข้าง) · มุมหน้า/หลังยืมท่าเดิม (drake/wolf/horse/pegasus) แต่ใช้สีของตัวเอง · ซื้อที่ร้านสัตว์เดิม (ANIMS) มีเลเวลขั้นต่ำ
//  สัตว์เลี้ยง: fox จิ้งจอกเก้าหาง · drago ลูกมังกรน้อย (บิน) · owl นกฮูกเวทมนตร์ (บิน) · slimeq สไลม์เจ้าหญิง · panda แพนด้าน้อย — โบนัสสเตตัสเล็กน้อย (PETST7)
try{
// ---------- สัตว์ขี่ ----------
const NM75={dgold:{n:'มังกรทองจักรพรรดิ',spd:1.6,fly:1,wing:'#ffe08a',wing2:'#e0a020',lv:90,p:450000,aur:'255,215,90',base:'drake',dragon:1,d:'สัตว์ขี่บินระดับตำนาน: ออร่าทองหมุนรอบตัว · ลอยข้ามน้ำ · ต้อง Lv.90'},
 dfrost:{n:'มังกรน้ำแข็งนิรันดร์',spd:1.55,fly:1,wing:'#e8f8ff',wing2:'#8ad0ff',lv:80,p:320000,aur:'150,220,255',base:'drake',dragon:1,d:'สัตว์ขี่บิน: ออร่าเกล็ดน้ำแข็ง 3 มิติ · ลอยข้ามน้ำ · ต้อง Lv.80'},
 tiger:{n:'พยัคฆ์ขาวสายฟ้า',spd:1.5,lv:60,p:120000,aur:'190,210,255',base:'wolf',d:'สัตว์ขี่: ประกายสายฟ้าวิ่งรอบตัว · เร็ว · ต้อง Lv.60'},
 kirin:{n:'กิเลนอัคคีมงคล',spd:1.55,lv:70,p:200000,aur:'255,120,60',base:'horse',d:'สัตว์ขี่: เขาทองคำ ไฟมงคลโคจร · ต้อง Lv.70'},
 phoenix:{n:'อาชาฟีนิกซ์เพลิง',spd:1.55,fly:1,wing:'#ffb04a',wing2:'#ff4a1a',lv:75,p:260000,aur:'255,150,50',base:'pegasus',d:'สัตว์ขี่บิน: ปีกเพลิง ออร่าไฟ 3 มิติ · ลอยข้ามน้ำ · ต้อง Lv.75'}};
window.NM75=NM75;
for(const k in NM75){const M=NM75[k];MOUNTS[k]={n:M.n,spd:M.spd,fly:M.fly||0,wing:M.wing,wing2:M.wing2};if(!ANIMS.some(a=>a.k===k))ANIMS.push({k,n:M.n,p:M.p,mount:1,d:M.d})}
{const _ba=buyAnimal;buyAnimal=function(k){const M=NM75[k]||NP75[k];if(M&&P.lv<(M.lv|0)){say('ต้อง Lv.'+M.lv+' ขึ้นไป');sfx('thud');return}return _ba.apply(this,arguments)};window.buyAnimal=buyAnimal}
// ---------- สัตว์เลี้ยง ----------
const NP75={fox:{n:'จิ้งจอกเก้าหาง',p:25000,lv:20,st:{agi:3,int:2},d:'สัตว์เลี้ยง: หางเปลวไฟ 9 หาง · AGI+3 INT+2 · ต้อง Lv.20'},
 drago:{n:'ลูกมังกรน้อย',p:60000,lv:40,fly:1,st:{str:3,vit:3},d:'สัตว์เลี้ยงบินได้: พ่นไฟเล็ก ๆ · STR+3 VIT+3 · ต้อง Lv.40'},
 owl:{n:'นกฮูกเวทมนตร์',p:30000,lv:25,fly:1,st:{int:4},d:'สัตว์เลี้ยงบินได้: ดวงตาเรืองแสง · INT+4 · ต้อง Lv.25'},
 slimeq:{n:'สไลม์เจ้าหญิง',p:12000,lv:10,st:{vit:3},d:'สัตว์เลี้ยง: สไลม์ใส่มงกุฎ เด้งดึ๋ง · VIT+3 · ต้อง Lv.10'},
 panda:{n:'แพนด้าน้อย',p:18000,lv:15,st:{vit:2,str:2},d:'สัตว์เลี้ยง: กลิ้งตามตัว กินไผ่ · STR+2 VIT+2 · ต้อง Lv.15'}};window.NP75=NP75;
for(const k in NP75){const Q=NP75[k];if(!ANIMS.some(a=>a.k===k))ANIMS.push({k,n:Q.n,p:Q.p,pet:1,d:Q.d});try{PETST7[k]=Q.st}catch(e){}}
/* ภาพสัตว์เลี้ยงอยู่ที่ PETART (024-pet-art) */
}catch(e){console.warn('fix75',e)}
