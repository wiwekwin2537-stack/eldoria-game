// fix100 (v4.85) — ใส่คอสตูม (ชุดแฟชั่น) แล้วยังเห็นออร่าตีบวก (+) ของชุดหลัก (เจ้าของสั่ง 2026-10-14 15:33)
//  สาเหตุ: ตัวห่อ hero ของแฟชั่น (fix6) ล้าง P.armor ชั่วคราวตอนวาด → info60 (ออร่าตีบวก fix60) เห็นช่องว่าง → ไม่มีออร่า
//  แก้: จำชุดหลักไว้ก่อนวาด แล้วให้ info60 คำนวณจากชุดหลักจริงขณะวาดคอสตูม (ผู้เล่นอื่นใช้เส้นทางเดียวกันผ่าน drawOther)
try{
/* v5.117 ชุดหลักตอนใส่คอสตูมอยู่ที่ REALARM (018 HERO_PIPE.body) */
{const _i=info60;window.info60=info60=function(){if(window._fashOn&&window.REALARM&&P.armor){const sv={helm:P.armor.helm,chest:P.armor.chest,pants:P.armor.pants,arm:P.armor.arm};Object.assign(P.armor,REALARM);
   try{return _i.apply(this,arguments)}finally{Object.assign(P.armor,sv)}}return _i.apply(this,arguments)}}
}catch(e){console.warn('fix100',e)}
