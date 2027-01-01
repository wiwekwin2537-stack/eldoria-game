/* v5.117 เสียงสกิลทุกท่า 11 อาชีพ + เสียงโดนตีทั่วไป (เจ้าของสั่ง 2027-01-01 "สกิลอื่นยังเป็นเสียงเบาๆ … เพิ่มเสียงสกิลได้ไหม" ชอบเสียงท่าไม้ตายแบบเดิมอยู่แล้ว)
   ชุดละอาชีพ js/voice-sk-<อาชีพ>.js และชุดกลาง sk-base (โดนตี คริ เหวี่ยง ยิง) โหลดหลังเข้าเกม ใช้ตัวโหลดเดียวกับเสียงพูด (VOICE206.load)
   คีย์ = ลำดับสกิล 0-5 · 1a 1b 1c = ขั้นคอมโบ · ต่อท้าย h = ตอนโดน/ระเบิด k = จังหวะย่อย · ผสมจากเสียงจริงแบบเดียวกับท่าไม้ตาย (208)
     sks(คีย์, เสียงสังเคราะห์สำรอง, {x,y ตำแหน่ง · v ความดัง · w ฟังก์ชันบอกว่าท่ายังไม่จบ}) เรียกตรงจังหวะจริงของท่าใน 031 056 073 078
     hitS()/swingS() ให้ตาราง SFX ใน 031 เรียก · ชุดเสียงยังมาไม่ถึงจะใช้เสียงสังเคราะห์เดิมแทน
   เทส tests/skill_sound_test.js */
const SKSND209={
 KIT:{"archer":"0,1a,1b,1c,1h,2,3,3h,4,4h,5,5h","base":"bw,cb,cf,cr,gn,h1,h2,h3,mg,s1,s2,s3","cleric":"0,1a,1b,1c,1h,2,3,4,4h,5,5h","dragoon":"0,1a,1b,1c,1h,2,2h,3,3h,4,5,5h","gather":"ac,aw,bd,bl,c1,c2,c3,gi,jk,lu,m1,m2,m3,p2,p3,pf,po,ra,rb,tf","mage":"0,1a,1b,1c,1h,2,2h,3,4,5","monk":"0,1a,1b,1c,2,3,4,4h,5,5h,5k","necro":"0,1a,1b,1c,2,3,4,5","ninja":"0,1a,1b,1c,2,2h,3,3h,4,5","none":"0,1,2","paladin":"0,1a,1b,1c,1h,2,3,4,5,5h","sniper":"0,1a,1b,1c,1h,2,3,3h,4,5,5h","summoner":"0,1a,1b,1c,2,3,4,4h,5,5h","sword":"0,0h,1a,1b,1c,2,3,4,5,5h"},B:{},busy:{},last:{},L:[],
 cls(){return this.KIT[P.cls]?P.cls:'none'},
 on(){return !SET.mute&&SET.sfx>0&&!!AU.c&&!!AU.sk},
 ready(){return !!this.B[this.cls()]},
 has(k,c){const B=this.B[c||this.cls()];return !!(B&&B[k])},
 async load(c){if(this.B[c]||this.busy[c]||!AU.c||!window.VOICE206)return;this.busy[c]=1;try{
   const id='sk-'+c;if(!await VOICE206.load(id))return;const d=VOICE206.pk[id],B={};
   await Promise.all(Object.keys(d).map(async k=>{const raw=atob(d[k]),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);B[k]=await new Promise((ok,no)=>{const r=AU.c.decodeAudioData(u.buffer,ok,no);if(r&&r.catch)r.catch(no)})}));
   if(c!=='base'&&c!=='gather')for(const k in this.B)if(k!=='base'&&k!=='gather'&&k!==c)delete this.B[k];this.B[c]=B;delete VOICE206.pk[id];VOICE206.ld[id]=null}catch(e){}finally{this.busy[c]=0}},
 /* เล่นหนึ่งเสียง: คืน false = ยังไม่มีชุดเสียง ให้ใช้เสียงสำรอง */
 play(k,o,c){if(!AU.c||SET.mute)return true;const B=this.B[c||this.cls()],b=B&&B[k];if(!b||!this.on())return false;o=o||{};const n=performance.now(),id=(c||'')+k;if(this.last[id]&&n-this.last[id]<(o.cd||45))return true;this.last[id]=n;
  const C=AU.c,t=C.currentTime,s=C.createBufferSource(),g=C.createGain();let v=o.v||1,p=o.p||0;if(o.x!==undefined){const dx=o.x-P.x,d=Math.hypot(dx,o.y-P.y);if(d>760)return true;v/=1+Math.max(0,d-60)/420;p=Math.max(-.8,Math.min(.8,dx/360))}
  s.buffer=b;s.playbackRate.value=(o.r||1)*(1+(Math.random()-.5)*.07);g.gain.setValueAtTime(v,t);s.connect(g);const out=o.out||AU.sk;if(p&&C.createStereoPanner){const q=C.createStereoPanner();q.pan.value=p;g.connect(q);q.connect(out)}else g.connect(out);s.start(t);if(o.w)this.L.push({s,g,w:o.w,t:n});return true},
 /* ท่าที่ยาวเป็นวินาที ถ้าท่าถูกขัดให้เสียงหยุดตาม */
 tick(){const n=performance.now();for(let i=this.L.length-1;i>=0;i--){const q=this.L[i];if(n-q.t<150)continue;let on=false;try{on=!!q.w()}catch(e){}if(on)continue;this.L.splice(i,1);try{const t=AU.c.currentTime;q.g.gain.setValueAtTime(q.g.gain.value,t);q.g.gain.linearRampToValueAtTime(.0001,t+.14);q.s.stop(t+.16)}catch(e){}}},
 hitS(k){return this.play(k||'h'+(1+(Math.random()*3|0)),{v:.8,cd:0,out:auOut('s')},'base')},
 gat(k){return this.play(k+(1+(Math.random()*3|0)),{v:.9,cd:0,out:auOut('s')},'gather')},
 swingS(k){return this.play(k||'s'+(1+(Math.random()*3|0)),{v:.9,cd:0,out:auOut('s')},'base')},
 init(){setInterval(()=>{try{if(this.L.length)this.tick()}catch(e){}},120);setInterval(()=>{try{if(this.on()&&!window.FM_LOADING){this.load('base');this.load(this.cls())}}catch(e){}},1500)}};
window.SKSND209=SKSND209;
function sks(k,fb,o){if(SKSND209.play(k,o))return;if(fb)for(const n of fb.split(','))sfx(n)}
window.sks=sks;SKSND209.init();
