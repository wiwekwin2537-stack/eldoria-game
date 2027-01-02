// fix60 (v4.58 · ภาพใหม่ v5.123) — ออร่าตีบวกชุด: ที่นี่คำนวณว่าชุดที่ใส่ได้ออร่าระดับไหน เซ็ตอะไร แล้วผูกเข้ากับตัวละคร · ภาพทั้งหมดอยู่ที่ js/024-aura-art.js (AURAART)
//   วัดจากตีบวกเฉลี่ยของหมวก เสื้อ กางเกง เกราะแขน (ขาดชิ้นไหนนับชิ้นนั้นเป็น 0): +4 +7 +10 +13 +15 · ธาตุตามเซ็ตที่ใส่ครบ 4 ชิ้น ไม่ครบใช้เซ็ตสูงสุดที่ใส่
/* ใช้ที่เดียวทั้งเรา เพื่อน และหน้าดูออร่า · enh(ช่อง,ไอดี) = ตีบวกของชิ้นนั้น */
function auraSet60(A,enh){let L=0,n=0,tier=0;const c={};for(const s of ['helm','chest','pants','arm']){const it=A&&A[s]&&ITEMS[A[s]];if(!it)continue;const t=it.tier|0;n++;L+=enh(s,A[s])|0;tier=Math.max(tier,t);c[t]=(c[t]|0)+1}for(const t in c)if(c[t]>=4)tier=+t;return{n,L,a:L/4,tier}}
/* ตัวเรา: ใส่คอสตูมทับอยู่ก็นับชุดหลัก (REALARM จาก 018 HERO_PIPE.body) · ต่ำกว่า +4 ไม่มีออร่า */
function info60(){const I=auraSet60(window._fashOn&&window.REALARM||P.armor,(s,id)=>ENH[id]);return I.a>=4?I:null}
window.info60=info60;
/* อยู่ชั้นล่างสุดของตัวละคร ผ้าคลุม ปีกคอสตูม หมวก ทับได้ · ขี่สัตว์/นั่ง RIDE เป็นคนเรียก */
HERO_PIPE.deco.unshift({id:'aura60',back(){AURAART.self(false)},front(){AURAART.self(true)}});
