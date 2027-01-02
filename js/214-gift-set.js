// =====================================================================
// 214-gift-set (v5.124) — 🎁 ชุดของขวัญ +15 ทางจดหมาย · เจ้าของสั่ง 2027-01-02 ส่งชุดเวล 100 / 150 / 200 ให้ทุกไอดีที่มีอยู่ตอนนั้น
//   ใครได้บ้างกับรับไปหรือยัง เซิร์ฟเวอร์บอกมาในกล่องจดหมาย (accounts.js → giftList) ที่นี่ใส่ของให้ตอนกดรับ
//   ของกับเครื่องหมายรับแล้วอยู่ในเซฟก้อนเดียว (fm_gift214.got) → หลุดตอนกดรับ ของไม่หายและไม่ได้ซ้ำ
//   ของขวัญติดตัวผู้เล่น (keep): ใส่ ฝากคลัง ทิ้งได้ · ขายหรือเทรดไม่ได้ → ทุกที่ที่ปล่อยของให้คนอื่นต้องนับจาก free(id) ไม่ใช่ GEAR[id]
//   เกมเก็บตีบวกต่อ "ชนิด" ไม่ใช่ต่อชิ้น จึงจำบวกเดิมไว้ (e) พอของขวัญออกจากชนิดนั้น ชิ้นที่หามาเองกลับไปบวกเท่าเดิม
// =====================================================================
const GIFT214={PART:['helm','chest','pants','arm','neck','ring'],S:{got:{},keep:{}},
 load(){try{const d=JSON.parse(localStorage.getItem('fm_gift214')||'{}')||{};this.S={got:d.got||{},keep:d.keep||{}}}catch(e){}},
 save(){try{localStorage.setItem('fm_gift214',JSON.stringify(this.S))}catch(e){}},
 done(m){return m.k==='gift'&&!!this.S.got[m.lv]},
 ids(m){return[cwId27(P.cls,m.t),...this.PART.map(p=>p+m.t)]},
 name(m){return'ชุด'+SETN12[m.t]+' +'+m.e},
 /* เลเวลที่สวมได้ ใช้ตัวเลขเดียวกับตอนสวมจริง (equipItem) */
 need(m){const it=ITEMS['helm'+m.t];return it.c2101?c2101ReqLv(it):it.boss59?boss59ReqLv(it):0},
 // ---------- จดหมาย (113 เรียก) ----------
 desc(m){return{ic:'🎁',t:'🎁 ชุดเวล '+m.lv+' · '+SETN12[m.t]+' +'+m.e+' ครบ 7 ชิ้น',s:'ใส่ได้ตั้งแต่เวล '+this.need(m)+' · ขายหรือเทรดไม่ได้',
  x:'<div class="gi214">'+[NEEDW[P.cls]?cwId27(P.cls,m.t):'sword'+m.t,...this.PART.map(p=>p+m.t)].map(id=>'<span>'+imgT('item:'+id)+'<i>+'+m.e+'</i></span>').join('')+'</div>'}},
 why(m){if(!P.cls||P.cls==='none')return'เลือกอาชีพก่อนนะ จะได้อาวุธตรงสาย';
  const L=this.ids(m),n=bagSlotsMax()-bagCells().length;if(n<L.length)return'กระเป๋าต้องว่าง '+L.length+' ช่อง ตอนนี้ว่าง '+Math.max(0,n)+' · ฝากของเข้าคลังหรือขายก่อน';
  return bagWeight()+L.reduce((a,id)=>a+gearW(id),0)>bagCapMax()?'กระเป๋าหนักเกิน · ฝากของเข้าคลังหรือขายก่อน':''},
 /* รับทีละฉบับจากเวลน้อยไปมาก ฉบับที่ไม่พอช่องค้างไว้ในจดหมาย */
 claim(L){const ok=[];let no='';for(const m of L.slice().sort((a,b)=>a.lv-b.lv)){no=this.why(m);if(no)break;this.give(m);ok.push(m)}
  if(no){say('📬 '+no);sfx('thud')}if(!ok.length)return;
  recalcStats();ptDirty();refreshInv();saveGame(true);safeSync123();sfx('chest');sysSay('🎁 ได้รับ '+ok.map(m=>this.name(m)).join(' · '));
  const m=ok.filter(m=>P.lv>=this.need(m)).pop();if(m)confirm130('ได้'+this.name(m)+' ครบ 7 ชิ้นแล้ว ใส่เลยไหม',()=>this.wear(m));else if(!no)say('🎁 เก็บเข้ากระเป๋าแล้ว ใส่ได้ตอนเวล '+this.need(ok[0]))},
 give(m){for(const id of this.ids(m)){const k=this.S.keep[id]||(this.S.keep[id]={n:0,e:Math.max(ENH[id]|0,ENH['b68_'+id]|0)});k.n++;GEAR[id]=(GEAR[id]|0)+1;ENH[id]=Math.max(ENH[id]|0,m.e|0);delete ENH['c68_'+id];delete ENH['b68_'+id]}
  this.S.got[m.lv]=Date.now();this.save();MB81.list=(MB81.list||[]).filter(x=>x.id!==m.id)},
 wear(m){const on=id=>Object.values(P.armor).includes(id),L=this.ids(m);for(const id of L)if(!on(id))equipItem(id);if(!mbW81.hidden)p6close(mbW81);if(L.every(on))banner('🔥 ใส่ครบชุดแล้ว',this.name(m))},
 // ---------- ของติดตัว ----------
 total(id){return(GEAR[id]|0)+(Object.values(P.armor||{}).includes(id)?1:0)+(VAULT8.gear[id]|0)},
 /* จำนวนในกระเป๋าที่ปล่อยให้คนอื่นได้ */
 free(id){const k=this.S.keep[id],n=GEAR[id]|0;return k?Math.max(0,Math.min(n,this.total(id)-k.n)):n},
 back(id){const e=this.S.keep[id].e;delete this.S.keep[id];if(e>0)ENH[id]=e;else delete ENH[id]},
 /* ทิ้งของขวัญไปแล้ว → เลิกนับ คืนบวกเดิม */
 trim(id){const k=this.S.keep[id];if(!k)return;const n=this.total(id);if(n>=k.n)return;if(n)k.n=n;else this.back(id);this.save()},
 /* เปลี่ยนอาชีพ → อาวุธของขวัญเปลี่ยนตาม ดาว รูน ออปไปด้วยถ้าไม่มีชิ้นอื่นของชนิดเดิมเหลือ (172 onClassPicked145 เรียก) */
 toClass(cls){for(const id of Object.keys(this.S.keep)){const it=ITEMS[id];if(!it||!it.cls||it.cls===cls)continue;const to=cwId27(cls,it.tier),had=this.total(to);if(!ITEMS[to])continue;
   if(P.armor.sword===id)P.armor.sword=to;else{const v=!(GEAR[id]>0),b=v?VAULT8.gear:GEAR;if(!(b[id]>0)){this.trim(id);continue}if(!--b[id])delete b[id];b[to]=(b[to]|0)+1;if(v)vSave8()}
   const e=ENH[id]|0;this.S.keep[to]={n:1,e:ENH[to]|0};if(!this.total(id)){if(!had)this.wipe(to);transferWeaponMeta145(id,to);this.wipe(id)}ENH[to]=Math.max(ENH[to]|0,e);this.back(id);this.save()}},
 wipe(id){for(const p of ['aw_','c68_','b68_'])delete ENH[p+id];if(RUNES[id]){delete RUNES[id];saveRunes()}const S=OPT111;if(S.o[id]||S.p[id]){delete S.o[id];delete S.p[id];localStorage.setItem('fm_opt111',JSON.stringify({o:S.o,p:S.p,v:S.v=(S.v|0)+1}))}},
 init(){this.load();const st=document.createElement('style');st.textContent='.gi214{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.gi214 span{position:relative;width:34px;height:34px;border-radius:8px;background:radial-gradient(circle at 50% 35%,#4a3a1c,#1b1626);border:1.5px solid rgba(255,216,106,.65);display:flex;align-items:center;justify-content:center}.gi214 img{width:28px;height:28px}.gi214 i{position:absolute;right:1px;bottom:0;font:900 9px system-ui;color:#ffe27a;text-shadow:0 1px 2px #000,0 0 2px #000}';document.head.appendChild(st)}};
window.GIFT214=GIFT214;GIFT214.init();
