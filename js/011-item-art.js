/* v5.114 ทะเบียนชื่อรูปไอเท็ม: รูปวัตถุดิบ/แร่/ของดรอป = ITICO (024-item-icons) · ชุดกับอาวุธ = GEARICO (024-gear-icons) · คนเรียกคือ iconURL/itemDropIcon ใน 031
   ไฟล์นี้เหลือชื่อแทนกัน (gem, diamond = ore) กับเช็กว่าของชิ้นนั้นมีรูปของตัวเองไหม · ไม่มีไฟล์ภาพให้โหลด */
const ITEMART={state:'ready',size:128,pureCode:true,active:true,ready:Promise.resolve('pure-code')};
ITEMART.key=key=>{key=String(key||'');key=key.startsWith('mat:')?key.slice(4):key;return key==='gem'||key==='diamond'?'ore':key};
ITEMART.has=key=>{key=ITEMART.key(key);return key.startsWith('item:')?!!(ITEMS[key.slice(5)]&&GEARICO.has(ITEMS[key.slice(5)])):ITICO.has(key)};
ITEMART.icon=()=>null;/* ภาพเครื่องมือในมือ (012-tool-art) ใช้ตัววาดใน 015 */
ITEMART.refresh=()=>{};ITEMART.loadAll=()=>Promise.resolve([]);
window.ITEMART=ITEMART;
