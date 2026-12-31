/* v5.115 เสียงพากย์ไทยเฉพาะบทภารกิจ (เจ้าของสั่ง 2026-12-31 "เอาเฉพาะทำเควส … เสียงมันไม่มีอารมณ์เลย")
   มีเสียง: เนื้อเรื่องหลักทุกบท เควสเสริมของชาวเมือง บทเปิดและบทจบเรื่อง · ไม่มีเสียงพูดแล้ว: ปล่อยสกิล คอมโบ ทักทาย ร้านค้า ความรัก
   เสียงอัดไว้ล่วงหน้าเป็นชุด js/voice-*.js (Opus) โหลดเฉพาะชุดของบทที่เล่นอยู่ ไม่ถ่วงตอนเปิดเกม
     ต้นเสียง: MaFaiTTS ของ PyThaiNLP (Apache-2.0) ตัวละครละเสียง ผู้ชายผู้หญิงเด็กคนแก่เป็นคนละเสียงจริง ใส่อารมณ์ทีละบท
   IDX = บทไหนอยู่ชุดไหน มีเสียงใครบ้าง (คีย์ = แฮชของข้อความที่ตัดสัญลักษณ์ออก) · แก้คำพูดในเกมแล้วไม่ได้อัดใหม่ บทนั้นจะเงียบ ไม่พัง
   เรียกจาก: talk/dlgTick/dlgClose และ cineText/cineEnd ใน 031 · ปรับที่ ⚙️ เสียง "เสียงพากย์เควส" · เทส tests/voice_test.js
   load() ใช้โหลดชุดเสียงท่าไม้ตายให้ 208 ด้วย */
try{
const VOICE206={
 IDX:{},NAME:{},
 /* ลายเซ็นเนื้อหาของแต่ละชุด: sw.js เก็บชุดเสียงไว้ในเครื่อง ชุดที่ไม่เปลี่ยนไม่ต้องโหลดใหม่แม้เกมขึ้นรุ่น */HV:{"ult-archer":"cab25b38","ult-cleric":"3900fa4d","ult-dragoon":"43eb8cb8","ult-mage":"3fb9ff58","ult-monk":"ca40414c","ult-necro":"95c0284c","ult-ninja":"bb3262d9","ult-none":"3748d1ef","ult-paladin":"b2bfe297","ult-sniper":"30e3b5fe","ult-summoner":"dfe8ba7f","ult-sword":"b2421203"},
 pk:{},ld:{},buf:new Map(),q:[],gen:0,
 on(){return !SET.mute&&SET.voice>0&&!!AU.c&&!!AU.vo},
 norm(t){return String(t).replace(/[^\u0E00-\u0E7Fa-zA-Z0-9]/g,'')},
 hash(s){let x=2166136261;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);x=Math.imul(x^(c&255),16777619)>>>0;x=Math.imul(x^(c>>8),16777619)>>>0}return x.toString(36)},
 /* ใครพูด → เสียงไหน */
 who(n){return n?this.NAME[n.name]||this.NAME[n.dn]||'':'narr'},
 /* โหลดชุดเสียง: ฝังมาในไฟล์ (ไฟล์ทดลองเล่น) หรือดึง js/voice-<ชื่อ>.js */
 load(p){if(this.pk[p])return Promise.resolve(true);if(this.ld[p])return this.ld[p];const e=document.querySelector('script[data-voice="'+p+'"]');if(e){try{this.pk[p]=JSON.parse(e.textContent);return Promise.resolve(true)}catch(x){return Promise.resolve(false)}}
  if(!this.HV[p])return Promise.resolve(false);/* ไม่มีชุดนี้ อย่าขอไฟล์ที่ไม่มีจริง */
  return this.ld[p]=new Promise(ok=>{const s=document.createElement('script'),end=v=>{this.ld[p]=v?null:this.ld[p];if(!v)setTimeout(()=>{this.ld[p]=null},20000);s.remove();ok(v)};s.async=true;s.src='js/voice-'+p+'.js?h='+(this.HV[p]||0);s.onload=()=>{const d=window.VPACK&&window.VPACK[p];if(d){this.pk[p]=d;delete window.VPACK[p]}end(!!d)};s.onerror=()=>end(false);document.head.appendChild(s)})},
 async clip(p,k){const id=p+'/'+k;let b=this.buf.get(id);if(b){this.buf.delete(id);this.buf.set(id,b);return b}if(!await this.load(p))return null;const s=this.pk[p]&&this.pk[p][k];if(!s||!AU.c)return null;
  const raw=atob(s),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);try{b=await new Promise((ok,no)=>{const r=AU.c.decodeAudioData(u.buffer,ok,no);if(r&&r.catch)r.catch(no)})}catch(e){return null}
  this.buf.set(id,b);if(this.buf.size>12)this.buf.delete(this.buf.keys().next().value);return b},
 play(b,o){const C=AU.c,s=C.createBufferSource(),g=C.createGain(),t=C.currentTime+(o&&o.dl||0);s.buffer=b;g.gain.setValueAtTime(o&&o.v||1,t);s.connect(g);g.connect(AU.vo);s.start(t);return{s,g,t,end:t+b.duration}},
 cutNode(n,sec){if(!n||!AU.c)return;const t=AU.c.currentTime;try{n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(.0001,t+(sec||.06));n.s.stop(t+(sec||.06)+.02)}catch(e){}},
 stop(){this.gen++;for(const n of this.q)this.cutNode(n,.08);this.q=[];this.talking=0},
 /* แบ่งข้อความในกล่องคุยเป็นท่อน แล้วหาเสียงของแต่ละท่อน (ลองท่อนยาวก่อน เผื่อบทพูดมีขีดคั่นในตัว) ชื่อบทกับเป้าหมายไม่ได้อัดไว้ จะข้ามไปเอง */
 parts(txt,vo){const all=String(txt).replace(/【[^】]*】/g,' ').replace(/\(\d+\/\d+\)/g,' '),L=[],want=t=>{const m=this.norm(t);if(m.length<2)return null;const h=this.hash(m),e=this.IDX[h];if(!e)return null;const v=e[1].split(','),k=v.includes(vo)?vo:v[0];return{p:e[0],k:h+'.'+k,n:m.length}},tot=this.norm(all).length;let got=0;if(tot<2)return{L,f:0};
  const run=(t,seps)=>{const w=want(t);if(w){L.push(w);got+=w.n;return true}if(!seps.length)return false;const [rx,jn]=seps[0],P=t.split(rx),R=seps.slice(1);let any=false;for(let i=0;i<P.length;){let j=P.length;for(;j>i+1;j--){const x=want(P.slice(i,j).join(jn));if(x){L.push(x);got+=x.n;break}}if(j>i+1){any=true;i=j;continue}if(run(P[i],R))any=true;i++}return any};
  run(all,[[/\n/,'\n'],[/ — /,' — '],[/ · /,' · '],[/[“”]| {2,}/,' '],[/: /,': ']]);return{L,f:Math.min(1,got/tot)}},
 /* พูดบทคุย: คืนค่าทันที เสียงตามมาเมื่อโหลดเสร็จ ถ้าช้าเกิน 2.5 วิไม่พูดแล้ว · บทที่ไม่ได้อัดไว้ = เงียบ */
 async say(txt,n){this.stop();if(!this.on())return;const g=this.gen,vo=this.who(n),t0=performance.now();let P;try{P=this.parts(txt,vo)}catch(e){return}if(!P.L.length)return;
  this.talking=t0+2500;const B=await Promise.all(P.L.map(q=>this.clip(q.p,q.k).catch(()=>null)));if(g!==this.gen)return;const ok=B.filter(Boolean);if(!ok.length||performance.now()-t0>2500){this.talking=0;return}
  let dl=.04,sum=0;for(const b of ok){this.q.push(this.play(b,{dl}));dl+=b.duration+.22;sum+=b.duration+.22}this.talking=performance.now()+sum*1000;try{duckMusic(.35,Math.min(12,sum))}catch(e){}
  if(typeof DLG!=='undefined'&&DLG.open&&DLG.typing&&P.f>.6)DLG.rate=Math.max(12,Math.min(60,DLG.txt.length/Math.max(.6,sum-.3)))},
 busy(){return performance.now()<(this.talking||0)},
 /* เตรียมชุดเสียงของบทที่กำลังทำไว้ตอนอยู่ในเมือง */
 warm(){if(!this.on()||(navigator.connection&&navigator.connection.saveData)||!(D&&(D.town||D.shop)))return;const ch=STORY.ch|0,id=this.story(ch);if(this.wm===id)return;this.wm=id;setTimeout(()=>{this.load(id).then(()=>this.load('side'))},2500)},
 story(ch){return's'+Math.min(6,ch/5|0)},
 init(){setInterval(()=>{try{this.warm()}catch(e){}},1500)}};
window.VOICE206=VOICE206;VOICE206.init();
}catch(e){console.warn('[voice206]',e)}
