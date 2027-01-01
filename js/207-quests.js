/* v5.114 เควสสนุกขึ้น (เจ้าของสั่ง 2026-12-31 "โม ... เควส")
   1) เควสใหม่ 4 อันจากชาวเมืองที่เดิมไม่มีเควส ผูกกับระบบต่อท่าและล่าต่อเนื่อง · เควสรายวันเพิ่ม 2 แบบ (ท่าคอมโบ/ปิดคอมโบ)
   2) ป้ายรางวัลมีรูปของจริงเด้งขึ้นตอนได้ของจากเควส (giveRw ใน 031 เรียก pop)
   ตัวนับ: STORY.k.cmb = ท่าคอมโบมีชื่อ · STORY.k.fin = ปิดคอมโบ · STORY.k.h15 = ล่าต่อเนื่องครบ 15 ตัว (HUNT204) · เควสจำค่าตอนรับไว้ที่ HOME.side[id].b0
   รางวัลอยู่ในช่วงเดียวกับเควสรองเดิมของเลเวลนั้น · เทส tests/quests_v5114_test.js */
try{
const QUEST207={
 cnt(k){return STORY.k[k]|0},
 /* q.cnt = [ชื่อตัวนับ, จำนวน] */
 prog(q,s){return q.cnt?Math.max(0,this.cnt(q.cnt[0])-(s&&s.b0|0)):0},
 add(k){STORY.k[k]=(STORY.k[k]|0)+1;this.dirty=1;for(const q of SIDE){const s=HOME.side[q.id];if(!q.cnt||q.cnt[0]!==k||!s||s.done)continue;const v=this.prog(q,s);if(v===q.cnt[1]){say('✅ '+q.t+' ครบแล้ว กลับไปหา '+this.nm(q.npc)+' ได้เลย');sfx('gem')}else if(v<q.cnt[1])say('📋 '+q.t+' '+v+'/'+q.cnt[1])}},
 nm(k){const n=NPC_DATA.find(x=>x.name===k);return n&&n.dn||k},
 /* ป้ายรางวัล: รูปไอเท็มจริงเรียงกัน เด้งขึ้นแล้วหายเอง */
 pop(r){if(!r)return;this.gx=0;setTimeout(()=>this.show(r),0)},/* รอให้ระบบคิดเลเวลก่อน จะได้โชว์ XP ที่ได้จริงรวมโบนัส */
 show(r){const L=[],pic=(k,n)=>{let u='';try{u=iconURL('mat:'+k)}catch(e){}L.push('<i>'+(u?'<img src="'+u+'" alt="">':'🎁')+'<b>+'+Number(n).toLocaleString()+'</b></i>')};
  if(r.coin)pic('coin',r.coin);if(r.xp)L.push('<i><u>XP</u><b>+'+Number(this.gx||r.xp).toLocaleString()+'</b></i>');for(const k of ['hpp','mpp','estone','bless','scroll','cake','hay'])if(r[k])pic(k,r[k]);if(!L.length)return;
  let e=this.el;if(!e){e=this.el=document.createElement('div');e.id='rwpop207';gid('wrap').appendChild(e)}e.innerHTML='<span>🎁 ได้รับรางวัล</span><div>'+L.join('')+'</div>';e.className='';void e.offsetWidth;e.className='on';clearTimeout(this.ht);this.ht=setTimeout(()=>{e.className=''},3200)},
 init(){const S=[
   {npc:'ปรมาจารย์อาชีพ',id:'s11',t:'บทเรียนต่อท่า',d:'ใช้ท่าคอมโบมีชื่อ 3 ครั้ง (กดสกิลตามปุ่มที่ขอบเรืองทอง)',cnt:['cmb',3],rw:{coin:700,estone:3,xp:600},lv:15,a:'หึ… ใช้สกิลเป็นน่ะ ใครๆ ก็ทำได้… แต่ต่อท่าให้เป็นนี่สิ… ไหน ลองใช้ท่าคอมโบของเจ้าให้ข้าดูสัก 3 ครั้งซิ… อย่าทำให้ข้าผิดหวังล่ะ',b:'โอ้… งดงาม! งดงามมาก! หึๆ… จำจังหวะนั้นไว้ให้ดีนะ… แล้วเจ้าจะไม่มีวันแพ้ใคร'},
   {npc:'เด็กหญิง',id:'s12',t:'ฮีโร่ของน้องมิว',d:'ล้มมอนต่อเนื่องให้ครบ 15 ตัวโดยไม่ขาดช่วง 1 รอบ',cnt:['h15',1],rw:{coin:350,hpp:3,xp:250},lv:6,a:'พี่คะๆๆ! หนูอยากดูพี่ตีมอนอะ! เอาแบบ… ฟิ้ว! ฉับ! ล้มหมดเลยสิบห้าตัว! ได้ไหมคะ! นะๆๆ! น้า!',b:'ว้าวววว! สุดยอดไปเลย! พี่เก่งที่สุดในโลกเลยอะ! ฮ่าๆๆ! เอาอีกๆ!'},
   {npc:'นักบวชแห่งแสง',id:'s13',t:'แสงใต้พิภพ',d:'พิชิตดันเจี้ยนชั้น 8',dg:8,rw:{coin:500,bless:1,xp:400},lv:9,a:'เจ้า… ได้ยินไหม… เสียงพวกเขาน่ะ… วิญญาณที่ร้องขอความช่วยเหลืออยู่… ที่ชั้น 8 ของดันเจี้ยน… ข้าทนฟังไม่ไหวแล้ว… ช่วยไปปลดปล่อยพวกเขาทีเถอะ…',b:'เงียบแล้ว… เสียงร้องไห้… หายไปแล้ว… ขอบคุณนะ… ขอแสงของเทพธิดา… คุ้มครองเจ้า'},
   {npc:'คุณตา',id:'s14',t:'วิชาดาบของตา',d:'ฟันปิดคอมโบ 5 ครั้ง (ต่อสกิลครบ 5 ท่าแล้วกดตีธรรมดา)',cnt:['fin',5],rw:{coin:450,estone:2,xp:350},lv:12,a:'หึๆๆ… เอ็งรู้ไหมไอ้หนู… สมัยตาหนุ่มๆ นะ ฟันฉับเดียว! หมาป่าล้มทั้งฝูงเลยโว้ย! ฮ่าๆๆ! ไม่เชื่อล่ะสิ! เอ้า ไหนลองทำให้ตาดูซิ!',b:'โอ้โห! ฮ่าๆๆๆ! เออ! มันต้องอย่างงี้สิวะ! เห็นแล้วคิดถึงตอนหนุ่มๆ เลยโว้ย! แค่กๆ… เอ้า เอาไปหลานตา'}];
  for(const q of S)if(!SIDE.some(x=>x.id===q.id))SIDE.push(q);
  EventBus.on('COMBO_NAMED',()=>{this.add('cmb');if(window.prog108)prog108('cmb',1)},'quest207');EventBus.on('COMBO_FINISH',()=>{this.add('fin');if(window.prog108)prog108('fin',1)},'quest207f');
  EventBus.on(EV.XP_GAINED,d=>{this.gx=(this.gx||0)+(d.amount|0)},'quest207x');
  if(window.QP108&&!QP108.some(q=>q.t==='cmb'))QP108.push({t:'cmb',d:'ใช้ท่าคอมโบมีชื่อ',n:()=>8,u:'ครั้ง',min:15},{t:'fin',d:'ฟันปิดคอมโบ',n:()=>10,u:'ครั้ง',min:12});
  setInterval(()=>{if(this.dirty){this.dirty=0;try{saveStory()}catch(e){}}},4000);
  const st=document.createElement('style');st.textContent='#rwpop207{position:absolute;left:50%;top:34%;z-index:26;transform:translate(-50%,12px) scale(.86);opacity:0;visibility:hidden;pointer-events:none;padding:8px 14px 10px;border-radius:14px;background:rgba(20,14,32,.93);border:2px solid #f0c040;color:#ffe9a0;text-align:center;font:800 14px/1.3 system-ui,"Noto Sans Thai",sans-serif;transition:opacity .22s,transform .22s cubic-bezier(.2,1.5,.5,1),visibility 0s .22s}#rwpop207.on{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1);transition:opacity .16s,transform .3s cubic-bezier(.2,1.6,.5,1)}#rwpop207 div{display:flex;gap:10px;margin-top:6px;justify-content:center}#rwpop207 i{font-style:normal;display:flex;flex-direction:column;align-items:center;min-width:46px}#rwpop207 img,#rwpop207 u{width:40px;height:40px;display:block}#rwpop207 u{text-decoration:none;line-height:36px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#b8f0ff,#3a7ae0 60%,#1a2a7a);border:2px solid #ffe9a0;box-sizing:border-box;color:#fff;font-size:14px}#rwpop207 b{margin-top:3px;color:#fff;font-size:13px}';document.head.appendChild(st)}};
window.QUEST207=QUEST207;QUEST207.init();
}catch(e){console.warn('[quest207]',e)}
