// fix121 (v4.99b) — 🔮 ลงแท่นผนึกจากในหอผนึกอสูรไม่ได้ (เจ้าของแจ้ง 2026-10-15: "มันบอกต้องอยู่ทุ่งหญ้า")
// สาเหตุ: fix113 ย้ายแท่นผนึกเข้าไปในอาคาร (D.shop='seal113') แต่ enter62 ห้ามเข้าลานบอสตอนอยู่ในร้าน
// แก้: ถ้าอยู่ในหอผนึก ให้ออกจากอาคาร (leaveShop) กลับเมืองก่อน แล้วค่อยเข้าลานบอสตามปกติ
try{
/* seal113 leaveShop on enter62 consolidated into js/094-fix62.js after precondition checks */
}catch(e){console.warn('fix121',e)}
