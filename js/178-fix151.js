// =====================================================================
// fix151 (v5.07 · รวมเหลือที่เดียว v5.123) — ไฟตีบวก/รูนบนอาวุธที่ถืออยู่ ครบทุกอาชีพ ทั้งอาวุธปกติและแฟชั่น
//   เดิมมีสามชั้น (031 ดาบ · 038 ธนู/คทา · ที่นี่) แย่งกันวาด ดรากูนไฟสั้น ปืนไม่มีไฟ หมัดไฟลอยนอกมือ · ภาพเปลวอยู่ที่ AURAART.blade/fist
//   ธนู/ปืนใช้ท่าที่ drawBow6 เพิ่งวาด (BOWAT6) · คทาไปถึงลูกแก้ว (P.tip) · สนับมือลุกที่กำปั้น · ที่เหลือตามความยาวอาวุธ
// =====================================================================
try{
const LEN151={ninja:32,paladin:34,dragoon:50,cleric:40,necro:40,summoner:40};
const pow151=W=>W.L+(W.r?W.r.g*2:0);
function aura151(hx,hy,ang,d,W){const sx=Math.sin(ang),sy=-Math.cos(ang),q=Math.min(7,d*.25);AURAART.blade(hx+sx*q,hy+sy*q,hx+sx*d,hy+sy*d,W.D,pow151(W));auraEmit(hx+sx*q,hy+sy*q,hx+sx*d,hy+sy*d,W,DT||0,1)}
window.aura151=aura151;
/* ไฟที่กำปั้น 1 ข้าง: ยืนถือ = ลุกขึ้นบน · ต่อย = พุ่งตามหมัด */
function fist151(hx,hy,ang){const W=P.armor.sword&&wAura();if(W)AURAART.fist(hx,hy,ang||0,W.D,pow151(W))}
window.fist151=fist151;
function fire151(hx,hy,ang){const W=wAura();if(!W)return;const b=BOWAT6,kd=wKind(),c=window.activeWeaponCls?activeWeaponCls():P.cls;
 if(b)return Grip145.bowGlow(b.x,b.y,b.aim,b.sc);
 if(holdsKnuckles())return fist151(hx,hy,P.at>=0?ang:0);
 if(kd==='staff'){const q=P.tip&&performance.now()-P.tip.t<120?P.tip:{x:hx+Math.sin(ang)*28,y:hy-Math.cos(ang)*28};AURAART.blade(hx,hy,q.x,q.y,W.D,pow151(W));auraEmit(hx,hy,q.x,q.y,W,DT||0,1);return}
 aura151(hx,hy,ang,LEN151[c]||30,W)}
{const _ts=toolSpr;toolSpr=function(hx,hy,ang){BOWAT6=null;const r=_ts.apply(this,arguments);if(P.tool==='sword'&&P.draw&&P.armor&&P.armor.sword)fire151(hx,hy,ang);return r};window.toolSpr=toolSpr}
/* REG136 */
try{if(window.REG136)REG136.push(
 ['อาวุธตีบวกมีออร่าทุกอาชีพ ทั้งปกติและแฟชั่น (fix151)',async()=>{const sv={cls:P.cls,w:P.armor.sword,tool:P.tool,draw:P.draw,at:P.at,fw:FASH.wpn,tier:P.tier.sword},s0=ctx,c=document.createElement('canvas');c.width=c.height=200;const bad=[];
   try{ctx=c.getContext('2d');for(const cl of Object.keys(CW27)){const id='cw_'+cl+'5';if(!ITEMS[id])continue;const e0=ENH[id];P.cls=cl;P.armor.sword=id;ENH[id]=15;P.tier.sword=5;P.tool='sword';P.draw=1;P.at=-1;
     for(const fw of [null,Object.keys(FWPN||{}).find(f=>FWPN[f].cls===cl)||null]){FASH.wpn=fw;const n0=AURAART.cnt();try{toolSpr(100,120,.3)}catch(e){}if(AURAART.cnt()===n0)bad.push(cl+(fw?'+แฟชั่น':''))}
     if(e0==null)delete ENH[id];else ENH[id]=e0}}
   catch(e){bad.push('error '+e.message)}finally{ctx=s0;P.cls=sv.cls;P.armor.sword=sv.w;P.tool=sv.tool;P.draw=sv.draw;P.at=sv.at;FASH.wpn=sv.fw;P.tier.sword=sv.tier}
   return bad.length?'ไม่มีออร่า: '+bad.join(', '):null}]);}catch(e){}
}catch(e){console.warn('fix151',e)}
