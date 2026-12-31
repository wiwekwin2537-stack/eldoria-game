// ===== v4.6.5 กันจอดำ: เบราว์เซอร์/หน้าเว็บที่ห้ามใช้ที่เก็บข้อมูล → ใช้หน่วยความจำชั่วคราวแทน (เล่นได้ แต่ปิดหน้าแล้วเซฟหาย) =====
(function(){function test(n){try{var s=window[n];var k='__fm_t';s.setItem(k,'1');s.removeItem(k);return true}catch(e){return false}}
 function mem(){var m=Object.create(null);return{__mem:true,getItem:function(k){k=String(k);return k in m?m[k]:null},setItem:function(k,v){m[String(k)]=String(v)},removeItem:function(k){delete m[String(k)]},clear:function(){m=Object.create(null)},key:function(i){var a=Object.keys(m);return i<a.length?a[i]:null},get length(){return Object.keys(m).length}}}
 var bad=false;for(var n of ['localStorage','sessionStorage']){if(!test(n)){bad=true;var o=mem();try{Object.defineProperty(window,n,{value:o,configurable:true,enumerable:true,writable:false})}catch(e){}}}
 window.FM_NOSAVE=bad})();
/* v5.111 หน้าจอเขียนเฉพาะตอนค่าเปลี่ยนจริง: เดิม HUD ถูกเขียนค่าเดิมซ้ำ ~4,000 ครั้ง/วินาที เบราว์เซอร์ต้องจัดหน้าและทาสี HUD ใหม่ทุกเฟรม (ไม่เกี่ยวกับคุณภาพภาพ จึงปรับกลาง/ต่ำก็ยังหน่วง) */
const uiTxt=(el,v)=>{v=v==null?'':String(v);if(el&&el.textContent!==v)el.textContent=v},
 uiCls=(el,c,on)=>{on=!!on;if(el&&el.classList.contains(c)!==on)el.classList.toggle(c,on)},
 uiHide=(el,h)=>{h=!!h;if(el&&el.hidden!==h)el.hidden=h},
 uiAttr=(el,k,v)=>{v=v==null?'':String(v);if(el&&el.getAttribute(k)!==v)el.setAttribute(k,v)},
 uiSty=(el,k,v)=>{if(!el)return;const c=el.__uis||(el.__uis={});if(c[k]!==v){c[k]=v;el.style[k]=v}},
 uiHtml=(el,v)=>{if(el&&el.__uih!==v){el.__uih=v;el.innerHTML=v}};
