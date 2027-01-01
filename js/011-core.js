// ระบบเสียงทั้งหมดสังเคราะห์ด้วย WebAudio (ไม่ต้องมีไฟล์เสียง): เอฟเฟกต์ 3 เลเยอร์ · Compressor กันเสียงแตก · Music Ducking · ดนตรี
const AU={c:null,scene:'field',last:{},voices:0,maxVoices:18};
const _clF=f=>Math.max(24,Math.min(18000,Number.isFinite(f)?f:220));
const _clG=v=>Math.max(.0001,Math.min(1.5,Number.isFinite(v)?v:.05));
const _clD=d=>Math.max(.012,Math.min(6,Number.isFinite(d)?d:.1));
const _jit=(v,p)=>v*(1+(Math.random()*2-1)*(p||.08));

function auInit(){if(AU.c)return;try{
 const C=AU.c=new(window.AudioContext||window.webkitAudioContext)();
 AU.m=C.createGain();
 AU.comp=C.createDynamicsCompressor();
 AU.comp.threshold.value=-8;AU.comp.knee.value=12;AU.comp.ratio.value=6;AU.comp.attack.value=.004;AU.comp.release.value=.14;
 AU.m.connect(AU.comp);AU.comp.connect(C.destination);
 AU.duck=C.createGain();AU.duck.gain.value=1;AU.duck.connect(AU.m);
 AU.s=C.createGain();AU.s.connect(AU.m);
 AU.mu=C.createGain();AU.mu.connect(AU.duck);
 AU.am=C.createGain();AU.am.connect(AU.m);
 AU.vo=C.createGain();AU.vo.connect(AU.m);/* v5.114 ช่องเสียงพูด (206) */
 AU.ul=C.createGain();AU.ul.connect(AU.m);/* v5.115 ช่องเสียงท่าไม้ตาย (208) */
 AU.sk=C.createGain();AU.sk.connect(AU.m);/* v5.117 ช่องเสียงสกิล (209) */
 const b=C.createBuffer(1,C.sampleRate*2,C.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=b;
 auVol();ambStart();setInterval(musicTick,420);setTimeout(birdTick,2500);
 /* Auto-resume on user gesture and suspend cleanly when tab hidden */
 const res=()=>{try{if(AU.c&&AU.c.state==='suspended'&&!SET.mute)AU.c.resume()}catch(e){}};
 addEventListener('pointerdown',res,{passive:true});addEventListener('keydown',res,{passive:true});
 document.addEventListener('visibilitychange',()=>{try{if(!AU.c)return;if(document.hidden)AU.c.suspend();else if(!SET.mute)AU.c.resume()}catch(e){}});
}catch(e){AU.c=null}}

function auVol(){if(!AU.c)return;
 const sq=v=>{const x=Math.max(0,Math.min(1,+v||0));return x*x};
 const t=AU.c.currentTime;
 AU.m.gain.setTargetAtTime(SET.mute?0:sq(SET.master),t,.02);
 AU.s.gain.setTargetAtTime(sq(SET.sfx),t,.02);
 AU.mu.gain.setTargetAtTime(sq(SET.music)*.55,t,.03);
 AU.am.gain.setTargetAtTime(.55,t,.04);
 AU.vo.gain.setTargetAtTime(sq(SET.voice)*1.5,t,.02);
 AU.ul.gain.setTargetAtTime(sq(SET.sfx)*1.2,t,.02);
 AU.sk.gain.setTargetAtTime(sq(SET.sfx)*1.1,t,.02);
}

function duckMusic(depth,dur){
 if(!AU.c||!AU.duck)return;
 const t=AU.c.currentTime,k=Math.max(.15,Math.min(.95,depth==null?.36:depth)),d=Math.max(.15,dur||.7);
 try{
  AU.duck.gain.cancelScheduledValues(t);
  AU.duck.gain.setTargetAtTime(k,t,.03);
  AU.duck.gain.setTargetAtTime(1,t+d*.45,d*.35);
 }catch(e){}
}
window.duckMusic=duckMusic;

function tone(f,f2,d,ty,v,dl,o){
 if(!AU.c||AU.voices>AU.maxVoices)return;
 const C=AU.c,t=C.currentTime+Math.max(0,dl||0),dur=_clD(d),os=C.createOscillator(),g=C.createGain();
 os.type=ty||'sine';os.frequency.setValueAtTime(_clF(f),t);
 if(f2)os.frequency.exponentialRampToValueAtTime(_clF(f2),t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(_clG(v),t+Math.min(.006,dur*.25));
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 os.connect(g);g.connect(AU[o||'s']||AU.s);
 AU.voices++;os.onended=()=>{AU.voices=Math.max(0,AU.voices-1)};
 os.start(t);os.stop(t+dur+.05);
}

function nz(d,v,f1,f2,q,ty,dl,o){
 if(!AU.c||!AU.nb||AU.voices>AU.maxVoices)return;
 const C=AU.c,t=C.currentTime+Math.max(0,dl||0),dur=_clD(d),s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();
 s.buffer=AU.nb;f.type=ty||'bandpass';f.Q.value=Math.max(.1,Math.min(18,q||1));
 f.frequency.setValueAtTime(_clF(f1),t);f.frequency.exponentialRampToValueAtTime(_clF(f2||f1),t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(_clG(v),t+Math.min(.005,dur*.2));
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(AU[o||'s']||AU.s);
 AU.voices++;s.onended=()=>{AU.voices=Math.max(0,AU.voices-1)};
 s.start(t,Math.random()*1.2);s.stop(t+dur+.05);
}

const SFX={
 /* Weapon & Melee — 3-layer: air-slice transient + low-mid swoosh body + metallic shimmer tail */
 rifleBrace:()=>{nz(.055,.09,_jit(1150,.06),620,.8);nz(.028,.11,_jit(3400,.06),1500,1.4,'bandpass',.04);tone(_jit(280,.05),140,.045,'triangle',.09,.01)},
 riflePierce:()=>{
  nz(.045,.44,_jit(3400,.06),1100,.65);
  tone(_jit(210,.05),44,.16,'sine',.36);
  nz(.145,.30,720,110,.75,'lowpass',.004);
  nz(.19,.12,1400,420,.65,'bandpass',.035);
  nz(.038,.08,_jit(5200,.07),2400,1.4,'bandpass',.13);
 },
 bow:()=>{
  tone(_jit(310,.07),140,.075,'triangle',.16);
  nz(.11,.22,_jit(2600,.08),900,1.3,'bandpass',.01);
  tone(_jit(920,.08),520,.06,'sine',.06,.02);
 },
 swing:()=>{
  const j=_jit(1,.09);
  nz(.15,.26,650*j,2900*j,1.25,'bandpass');
  tone(220*j,95*j,.11,'triangle',.11);
  nz(.09,.10,4200*j,1800*j,2.2,'highpass',.02);
 },
 swing2:()=>{
  const j=_jit(1,.08);
  nz(.22,.34,420*j,2200*j,1.0,'bandpass');
  tone(190*j,68*j,.16,'sine',.20);
  nz(.14,.15,3400*j,1200*j,1.6,'bandpass',.03);
 },
 slashHeavy:()=>{
  const j=_jit(1,.07);
  nz(.06,.38,3200*j,900*j,1.1,'bandpass');
  tone(160*j,46*j,.22,'sine',.34);
  tone(640*j,260*j,.18,'sawtooth',.10,.01);
  nz(.24,.24,1800*j,450*j,.8,'lowpass',.02);
 },
 hit:()=>{
  const j=_jit(1,.10);
  nz(.045,.42,2400*j,450*j,1.1,'bandpass');
  tone(190*j,54*j,.13,'sine',.28);
  tone(320*j,110*j,.08,'triangle',.14,.005);
 },
 crit:()=>{
  if(SKSND209.hitS('cr'))return;/* v5.117 คริมีเสียงของตัวเองแล้ว (เดิมมีเสียงแต่ไม่มีใครเรียก) */
  const j=_jit(1,.06);
  nz(.055,.46,3800*j,900*j,1.2,'bandpass');
  tone(155*j,42*j,.20,'sine',.38);
  tone(1180*j,1760*j,.14,'triangle',.16,.01);
  tone(2360*j,1980*j,.22,'sine',.11,.025);
 },
 /* Magic & Elemental Skills */
 magic:()=>{
  const j=_jit(1,.08);
  tone(540*j,1080*j,.18,'sine',.14);
  tone(810*j,1620*j,.24,'triangle',.10,.03);
  nz(.22,.16,2400*j,5200*j,1.8,'bandpass',.02);
 },
 fire:()=>{
  const j=_jit(1,.08);
  tone(140*j,48*j,.22,'sine',.26);
  nz(.30,.34,1100*j,260*j,.85,'lowpass');
  nz(.18,.18,2800*j,900*j,1.4,'bandpass',.04);
 },
 ice:()=>{
  const j=_jit(1,.07);
  tone(1680*j,2480*j,.16,'sine',.14);
  tone(2640*j,1980*j,.24,'triangle',.11,.025);
  nz(.14,.22,5200*j,2400*j,2.4,'highpass');
 },
 thunder:()=>{
  const j=_jit(1,.07);
  nz(.05,.48,5400*j,1200*j,.7,'highpass');
  tone(135*j,36*j,.32,'sawtooth',.24);
  nz(.38,.30,1400*j,180*j,.6,'lowpass',.03);
 },
 ult:()=>{
  duckMusic(.28,1.2);
  tone(120,42,.45,'sine',.42);
  tone(240,720,.34,'sawtooth',.16);
  tone(523,1046,.42,'triangle',.18,.08);
  nz(.42,.36,600,4200,.7,'bandpass',.02);
  nz(.50,.28,2200,260,.6,'lowpass',.12);
 },
 /* Boss & Monster Audio */
 roar:()=>{
  duckMusic(.42,.9);
  const j=_jit(1,.06);
  tone(115*j,48*j,.65,'sawtooth',.26);
  tone(82*j,36*j,.72,'sine',.36);
  nz(.62,.34,900*j,220*j,1.2,'bandpass',.04);
 },
 growl:()=>{
  const j=_jit(1,.09);
  tone(140*j,72*j,.32,'sawtooth',.18);
  nz(.28,.22,700*j,240*j,1.4,'lowpass');
 },
 screech:()=>{
  const j=_jit(1,.08);
  tone(1480*j,740*j,.24,'sawtooth',.12);
  nz(.20,.18,3200*j,1400*j,2.0,'bandpass');
 },
 bossWarn:()=>{
  tone(440,520,.14,'triangle',.16);
  tone(660,440,.22,'sine',.14,.09);
  nz(.16,.14,1600,900,1.6,'bandpass',.02);
 },
 bossSlam:()=>{
  duckMusic(.35,.75);
  tone(110,32,.46,'sine',.48);
  tone(185,48,.30,'sawtooth',.20);
  nz(.38,.42,950,120,.65,'lowpass',.01);
  nz(.14,.26,2800,700,1.2,'bandpass');
 },
 bossPhase:()=>{
  duckMusic(.25,1.4);
  tone(95,38,.78,'sine',.44);
  [220,261,330,440].forEach((f,i)=>tone(f,f*1.04,.55,'sawtooth',.10,i*.06));
  nz(.72,.34,1200,260,.8,'bandpass',.05);
 },
 /* Environment, Loot, UI & Core Actions */
 chop:()=>{const j=_jit(1,.09);nz(.085,.44,1900*j,320*j,2);tone(145*j,64*j,.12,'triangle',.30);tone(420*j,200*j,.045,'sine',.10)},
 mine:()=>{const j=_jit(1,.08);tone(1420*j,920*j,.11,'square',.06);nz(.08,.36,3600*j,1500*j,2.8);tone(2150*j,1820*j,.20,'sine',.09,.02);tone(130*j,65*j,.10,'sine',.18)},
 crumble:()=>{tone(95,38,.36,'sine',.36);nz(.34,.32,900,160,.8,'lowpass');nz(.22,.18,2200,500,1.4,'bandpass',.06)},
 thud:()=>{tone(_jit(95,.07),36,.30,'sine',.42);nz(.24,.26,420,90,1,'lowpass')},
 creak:()=>tone(220,150,.55,'sawtooth',.05),
 coin:()=>{const j=_jit(1,.05);tone(1318*j,0,.07,'triangle',.10);tone(1760*j,0,.18,'sine',.11,.06);tone(2637*j,0,.14,'sine',.06,.09)},
 gem:()=>{[1568,2093,2637,3136].forEach((f,i)=>tone(f,0,.35,.01+i*.05?'sine':'sine',.10-i*.015,i*.055))},
 pop:()=>tone(_jit(520,.1),920,.075,'sine',.12),
 hurt:()=>{const j=_jit(1,.08);tone(280*j,85*j,.22,'sawtooth',.18);tone(130*j,48*j,.18,'sine',.24);nz(.15,.28,1200*j,220*j)},
 die:()=>{duckMusic(.22,1.6);tone(360,55,.85,'sawtooth',.20);tone(140,36,.90,'sine',.32);nz(.5,.24,900,140,.8,'lowpass',.05)},
 hop:()=>tone(_jit(160,.08),280,.11,'sine',.11),
 splat:()=>{const j=_jit(1,.1);nz(.22,.34,1300*j,220*j,.85,'lowpass');tone(280*j,74*j,.18,'sine',.22)},
 dash:()=>{const j=_jit(1,.08);nz(.20,.32,3200*j,360*j,.75,'bandpass');tone(290*j,880*j,.14,'triangle',.12);tone(140*j,65*j,.12,'sine',.14)},
 warp:()=>{duckMusic(.45,1.1);tone(210,1640,1.05,'sine',.17);tone(315,2460,1.05,'triangle',.08);nz(.95,.20,340,4200,.65)},
 cave:()=>{tone(110,55,.9,'sine',.28);nz(.8,.24,600,120,.7,'lowpass')},
 chest:()=>{duckMusic(.4,.9);[523,659,784,1047,1319].forEach((f,i)=>tone(f,0,.44,'triangle',.13,i*.075))},
 levelup:()=>{duckMusic(.32,1.2);[523,659,784,1047,1319,1568].forEach((f,i)=>{tone(f,0,.48,'triangle',.14,i*.07);tone(f*2,0,.32,'sine',.05,i*.07)})},
 ui:()=>tone(_jit(880,.04),1120,.045,'triangle',.07),
 heal:()=>{[392,523,659,784,1047].forEach((f,i)=>tone(f,0,.46,'sine',.11,i*.09));nz(.32,.08,2400,4800,1.8,'bandpass',.06)},
 block:()=>{tone(_jit(680,.06),340,.10,'square',.10);tone(_jit(1240,.06),880,.16,'sine',.12);nz(.06,.24,3600,1200,1.6,'bandpass')},
 hoof:()=>{const j=_jit(1,.08);nz(.05,.12,920*j,480*j,2);nz(.05,.10,820*j,400*j,2,'bandpass',.12)},
 door:()=>{tone(180,120,.45,'sawtooth',.06);nz(.42,.12,700,200,1.2,'bandpass');tone(90,70,.12,'square',.08,.35)},
 bell:()=>{tone(1568,0,.5,'sine',.1);tone(2093,0,.7,'sine',.08,.1)},
 step:()=>{const j=_jit(1,.1),s=AU.scene;if(s==='town'||s==='shop'){nz(.038,.08,2600*j,1400*j,2);tone(125*j,78*j,.045,'sine',.07)}else if(s==='cave'){nz(.065,.11,500*j,200*j,1,'lowpass');tone(72*j,48*j,.11,'sine',.09)}else nz(.065,.09,820*j,300*j,1,'lowpass')}
};
const _SFX_CD={hit:55,swing:60,swing2:65,step:90,coin:45,roar:220,bossSlam:180,bossWarn:220,ult:300};
function sfx(n){
 if(!AU.c||SET.mute||!SFX[n])return;
 if(AU.c.state==='suspended'){try{AU.c.resume()}catch(e){}}
 const t=performance.now(),minCd=_SFX_CD[n]||45;
 if(AU.last[n]&&t-AU.last[n]<minCd)return;
 AU.last[n]=t;
 try{SFX[n]()}catch(e){}
}
function ambStart(){const C=AU.c,s=C.createBufferSource(),f=C.createBiquadFilter(),g=AU.wg=C.createGain(),l=C.createOscillator(),lg=C.createGain();s.buffer=AU.nb;s.loop=true;f.type='bandpass';f.frequency.value=500;f.Q.value=.6;g.gain.value=.05;l.frequency.value=.15;lg.gain.value=.03;l.connect(lg);lg.connect(g.gain);l.start();s.connect(f);f.connect(g);g.connect(AU.am);s.start()}
function setScene(k){AU.scene=k;if(AU.wg&&AU.c)AU.wg.gain.setTargetAtTime(k==='cave'?.012:k==='town'?.025:k==='shop'?.008:.06,AU.c.currentTime,.5)}
function birdTick(){setTimeout(birdTick,2500+Math.random()*5500);if(!AU.c||SET.mute||document.hidden)return;const s=AU.scene;
 if(s==='cave')tone(1900,900,.14,'sine',.12,0,'am');
 else if(s==='town')nz(.7,.05,500,800,.5,'bandpass',0,'am');
 else if(s==='shop')return;
 else{const f=2400+Math.random()*1400;for(let i=0;i<2+(Math.random()*3|0);i++)tone(f+i*120,f*1.25,.08,'sine',.05,i*.11,'am')}}
const mf=n=>440*Math.pow(2,(n-69)/12),P5=[0,2,4,7,9];
function musicTick(){if(!AU.c||SET.mute||SET.music<=0||document.hidden)return;const s=AU.step=(AU.step||0)+1,sc=AU.scene,r=[0,-3,-7,-5][(s>>3)&3];
 if(sc==='cave'){if(s%6===0)tone(mf(36+r),0,2.6,'sine',.5,0,'mu');if(Math.random()<.25)tone(mf(69+P5[Math.random()*5|0]),0,1.6,'sine',.15,0,'mu');return}
 if(s%8===0)[0,4,7].forEach(i=>tone(mf(48+r+i),0,3.4,'sine',.22,0,'mu'));
 const pk=()=>mf(66+r+P5[Math.random()*5|0]+(Math.random()<.3?12:0));
 if(Math.random()<(sc==='town'||sc==='shop'?.95:.55))tone(pk(),0,.9,'triangle',.3,0,'mu');
 if((sc==='town'||sc==='shop')&&Math.random()<.6)tone(pk(),0,.7,'triangle',.25,.21,'mu')}
function toggleMute(){SET.mute=!SET.mute;auVol();saveSet();const b=document.getElementById('muteb');if(b)b.textContent=SET.mute?'🔇':'🔊';say(SET.mute?'ปิดเสียง':'เปิดเสียง')}

