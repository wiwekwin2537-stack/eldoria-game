/* v5.111 🔥 ล่าต่อเนื่อง — เป้าหมายระหว่างฟาร์ม (เจ้าของ: "ชอบการฟาร์ม แต่มันตายไว" · "มาคิดระบบให้ผมทั้งหมดเลย")
   1) ฆ่ามอนต่อกันไม่ให้ขาดช่วง 9 วิ แถบขึ้นขั้นที่ 5 / 15 / 30 / 60 / 100 ตัว → ดาเมจ +3% ต่อขั้น (สูงสุด +15%) ขึ้นขั้นทีฟื้นเลือดกับมานา 15%
   2) ล้มมอนธรรมดา 1 ตัว ฟื้นเลือด 4% (อีลิท 10%) · ไม่ทำงานตอนสู้บอสและ PvP ตามกติกาเดิมของเจ้าของ (passiveRegenBlocked)
   3) แถบบอกเป้าจากสมุดมอนที่มีอยู่แล้ว: ตัวที่กำลังล่า 128/300 ครบแล้วได้สเตตัสอะไร
   ไม่แจกเหรียญ ของ หรือ XP → เศรษฐกิจกับความเร็วเลเวลเท่าเดิม ไม่ต้องขอเซิร์ฟเวอร์ · ตาย/ออกจากแมพ/ขาดช่วง = เริ่มใหม่
   เรียกจากฟังก์ชันฐาน mobKill และ atkMul ใน 031 (ไม่ห่อฟังก์ชันเพิ่ม) · สถิติสูงสุดเก็บที่ fm_hunt204 */
try{
const HUNT204={KEY:'fm_hunt204',WIN:9,TIER:[5,15,30,60,100],PER:.03,HEAL:.04,HEAL_E:.10,UP:.15,n:0,t:0,tier:0,best:0,D:null,
 dmg(){return this.n>0&&!(typeof pvpOn8==='function'&&pvpOn8())?this.tier*this.PER:0},
 reset(){const n=this.n;this.n=0;this.t=0;this.tier=0;if(n>=this.TIER[0])this.flash('จบ '+n+' ตัว'+(n>=this.best?' · สถิติใหม่!':''));else this.hide();this.paint()},
 heal(q){const h=Math.round(BAL.hp*q),v=Math.min(h,Math.round(BAL.hp-P.hp));if(v>0){P.hp+=v;return v}return 0},
 onKill(m){if(!m||m.boss||P.dead||window.__qa154)return;if(this.D!==D){this.n=0;this.tier=0;this.D=D}
  const calm=!(typeof passiveRegenBlocked==='function'&&passiveRegenBlocked());
  if(calm){const v=this.heal(m.elite?this.HEAL_E:this.HEAL);if(v>=BAL.hp*.02)dmgTxt(P.x+(Math.random()-.5)*14,P.y-46,'+'+v,'#7dff8a')}
  this.n++;this.t=this.WIN;if(this.n===15&&window.QUEST207)QUEST207.add('h15');const T=this.TIER;if(this.tier<T.length&&this.n>=T[this.tier]){this.tier++;if(calm){this.heal(this.UP);P.mp=Math.min(BAL.mp,P.mp+BAL.mp*this.UP)}
   try{castBanner('ล่าต่อเนื่อง '+this.n+'! ดาเมจ +'+Math.round(this.tier*this.PER*100)+'%','#ffb02a');sfx('gem');VXB.add('ring',P.x,P.y,{g:1,on:P,pal:VXB.CLSC.archer,sx:1.1,sy:.55});VXB.add('gather',P.x,P.y-20,{on:P,pal:VXB.CLSC.archer,l:.55})}catch(e){}}
  if(this.n>this.best){this.best=this.n;this.dirty=true}
  this.goal=this.book(m);this.paint();this.bar()},
 /* เป้าในสมุดมอน: อ่านอย่างเดียว ระบบเดิม (195) เป็นคนนับและให้รางวัล */
 book(m){try{const B=window.BOOK65;if(!B)return'';const s=B.species().find(x=>x.n===m.nm);if(!s)return'';const c=B.load().k[s.n]|0,q=B.need(s);return c>=q?'📖 '+s.n+' ครบแล้ว ✓':'📖 '+s.n+' '+c+'/'+q+' → '+B.statOf(s).toUpperCase()+' +1'}catch(e){return''}},
 tick(dt){if(this.n>0){if(this.D!==D||P.dead||PAUSED&&!D){if(this.D!==D||P.dead)this.reset();return}if(!PAUSED){this.t-=dt;if(this.t<=0)this.reset()}}
  if(this.dirty&&(this.sv=(this.sv||0)+dt)>6){this.sv=0;this.dirty=false;try{localStorage.setItem(this.KEY,JSON.stringify({b:this.best}))}catch(e){}}},
 paint(){if(!this.el)return;const T=this.TIER,nx=T[this.tier];if(this.n>1){this.show();uiTxt(this.eN,this.n);uiTxt(this.eT,(this.tier?'ดาเมจ +'+Math.round(this.tier*this.PER*100)+'%':'ล่าต่อเนื่อง')+(nx?' · อีก '+(nx-this.n)+' ตัวขึ้นขั้น':' · เต็มขั้น'));uiTxt(this.eG,this.goal||'');uiAttr(this.el,'data-t',this.tier)}},
 bar(){try{if(this.an)this.an.cancel();this.an=this.eB.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:this.WIN*1000,fill:'forwards'})}catch(e){}},
 show(){clearTimeout(this.ht);const boss=typeof passiveRegenBlocked==='function'&&passiveRegenBlocked(),rage=window.inRage93&&inRage93();uiCls(this.el,'on',!boss&&!rage)},
 hide(ms){clearTimeout(this.ht);this.ht=setTimeout(()=>uiCls(this.el,'on',false),ms||0)},
 flash(t){if(!this.el)return;uiTxt(this.eT,t);uiAttr(this.el,'data-t',0);try{if(this.an)this.an.cancel();this.eB.style.transform='scaleX(0)'}catch(e){}this.hide(2200)},
 init(){try{const d=JSON.parse(localStorage.getItem(this.KEY)||'null');if(d&&d.b>0&&d.b<1e6)this.best=d.b|0}catch(e){}
  const e=document.createElement('div');e.id='hunt204';e.innerHTML='<b></b><div><span></span><i><u></u></i><small></small></div>';gid('wrap').appendChild(e);this.el=e;this.eN=e.querySelector('b');this.eT=e.querySelector('span');this.eB=e.querySelector('u');this.eG=e.querySelector('small');
  const st=document.createElement('style');st.textContent='#hunt204{position:absolute;z-index:2;left:50%;top:calc(6px + var(--st,0px));margin-left:-112px;width:224px;display:flex;gap:8px;align-items:center;padding:4px 10px;border-radius:12px;background:rgba(16,14,24,.78);border:1px solid #6b5a2a;color:#fff;pointer-events:none;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .2s,transform .2s,visibility 0s .2s}#hunt204.on{opacity:1;visibility:visible;transform:none;transition:opacity .2s,transform .2s}#hunt204 b{font:900 24px/1 system-ui,sans-serif;color:#ffd84a;min-width:34px;text-align:center}#hunt204 div{flex:1;min-width:0}#hunt204 span{display:block;font:bold 12px/1.25 system-ui,"Noto Sans Thai",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#hunt204 small{display:block;font:11px/1.25 system-ui,"Noto Sans Thai",sans-serif;color:#d9cfae;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#hunt204 i{display:block;height:3px;margin:2px 0;border-radius:2px;background:rgba(255,255,255,.16);overflow:hidden}#hunt204 u{display:block;height:100%;background:#ffb02a;transform-origin:left;transform:scaleX(0)}#hunt204[data-t="3"],#hunt204[data-t="4"]{border-color:#ff8a2a}#hunt204[data-t="5"]{border-color:#ff4a3a}#hunt204[data-t="4"] b,#hunt204[data-t="5"] b{color:#ff8a3a}';document.head.appendChild(st)}};
window.HUNT204=HUNT204;HUNT204.init();
let lt=performance.now();setInterval(()=>{const n=performance.now(),d=Math.min(1,(n-lt)/1000);lt=n;try{HUNT204.tick(d)}catch(e){}},250);
}catch(e){console.warn('[hunt204]',e)}
