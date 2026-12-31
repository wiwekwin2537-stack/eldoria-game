// fix97 — ปุ่มสกิลใช้รูปวงกลมขอบทองเต็มปุ่ม (ภาพอยู่ที่ js/024-skill-icons.js ตั้งแต่ v5.114)
try{
// ปุ่มสกิลให้รูปเต็มวงพอดี
{const st=document.createElement('style');st.textContent='#acts .sk.hasi{background-size:100% 100%!important;background-position:center!important;background-repeat:no-repeat!important}';document.head.appendChild(st)}
}catch(e){console.warn('fix97',e)}
