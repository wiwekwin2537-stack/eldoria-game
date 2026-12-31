/* v5.115 เสียงท่าไม้ตาย 12 แบบ (เจ้าของสั่ง 2026-12-31 "ตอนกดอัลติอยากได้เสียงมันๆหน่อย")
   แต่ละอาชีพมีชุดของตัวเอง js/voice-ult-<อาชีพ>.js โหลดเมื่อหลอดอัลติถึง 20% ใช้ตัวโหลดเดียวกับเสียงพูด (VOICE206.load)
     a = ชาร์จตอนกดปุ่ม 1.1 วิ · f = ตอนปล่อยท่า · s1-s3 = ตีรัวทีละดอก · z = หมัดสุดท้าย
   ทุกช่วงสั่งจากจังหวะจริงของท่า ไม่ได้ตั้งเวลาไว้ล่วงหน้า เครื่องช้าเสียงก็ยังตรงกับภาพ
     start() จาก castUlt (031) · fire() จาก ultTick (031) · hit()/end() จากตัวท่าใน 031, 105, 170
   เสียงผสมจากเครื่องดนตรีและเสียงประกอบจริงที่เป็นสาธารณสมบัติ รายชื่อที่มาอยู่ใน CREDITS.md · ถ้าชุดเสียงยังมาไม่ถึงจะใช้เสียงสังเคราะห์เดิมแทน
   เทส tests/ult_sound_test.js */
try{
const ULTSND208={
 KIT:{"archer":"afs","cleric":"afsz","dragoon":"afz","mage":"afz","monk":"asz","necro":"afsz","ninja":"asz","none":"az","paladin":"afz","sniper":"afsz","summoner":"afs","sword":"asz"},B:{},busy:{},n:0,lh:0,now:null,
 cls(){return this.KIT[P.cls]?P.cls:'none'},
 on(){return !SET.mute&&SET.sfx>0&&!!AU.c&&!!AU.ul},
 async load(c){if(this.B[c]||this.busy[c]||!AU.c)return;this.busy[c]=1;try{
   const id='ult-'+c;if(!await VOICE206.load(id))return;const d=VOICE206.pk[id],B={};
   await Promise.all(Object.keys(d).map(async k=>{const raw=atob(d[k]),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);B[k]=await new Promise((ok,no)=>{const r=AU.c.decodeAudioData(u.buffer,ok,no);if(r&&r.catch)r.catch(no)})}));
   for(const k in this.B)if(k!==c)delete this.B[k];this.B[c]=B;delete VOICE206.pk[id];VOICE206.ld[id]=null}catch(e){}finally{this.busy[c]=0}},
 play(k,o){o=o||{};const B=this.now&&this.B[this.now],b=B&&B[k];if(!b||!this.on())return null;const C=AU.c,s=C.createBufferSource(),g=C.createGain(),t=C.currentTime;s.buffer=b;s.playbackRate.value=o.r||1;g.gain.setValueAtTime(o.v||1,t);s.connect(g);
  if(o.p&&C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=o.p;g.connect(p);p.connect(AU.ul)}else g.connect(AU.ul);s.start(t);return{s,g}},
 cut(n,sec){if(!n||!AU.c)return;const t=AU.c.currentTime;try{n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(.0001,t+sec);n.s.stop(t+sec+.02)}catch(e){}},
 /* เบาเสียงตีทั่วไปลงระหว่างท่าไม้ตาย ให้ท่าใหญ่เด่น แล้วค่อยคืน */
 hush(sec){if(!AU.c)return;const t=AU.c.currentTime,v=Math.max(0,Math.min(1,SET.sfx));try{AU.s.gain.cancelScheduledValues(t);AU.s.gain.setTargetAtTime(v*v*.4,t,.04);AU.s.gain.setTargetAtTime(v*v,t+sec,.35)}catch(e){}},
 start(){this.now=this.cls();this.a=this.f=null;if(!this.on())return;if(!this.B[this.now]){this.load(this.now);sfx('ult');return}this.a=this.play('a');try{duckMusic(.12,4.5)}catch(e){}this.hush(3.2)},
 fire(){this.cut(this.a,.16);this.a=null;this.f=this.play('f')},
 hit(){const t=performance.now();if(t-this.lh<40)return;this.lh=t;if(!this.B[this.now]){nz(.25,.25,3000,600,2);tone(1200,300,.2,'square',.04);return}this.n=(this.n+1)%3;this.play('s'+(this.n+1),{v:.72,r:.93+Math.random()*.15,p:(Math.random()-.5)*1.1})},
 end(){this.cut(this.f,.05);this.f=null;if(!this.B[this.now]){sfx('bossSlam');return}this.play('z');this.hush(1.6)},
 init(){setInterval(()=>{try{if(this.on()&&ULT.v>=20)this.load(this.cls())}catch(e){}},1200)}};
window.ULTSND208=ULTSND208;ULTSND208.init();
}catch(e){console.warn('[ultsnd208]',e)}
