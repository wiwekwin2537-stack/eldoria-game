/* v5.115 เสียงท่าไม้ตาย: ทุกอาชีพมีชุดเสียงครบช่วง ไฟล์เล็กพอสำหรับเน็ตมือถือ และสั่งเสียงจากจังหวะจริงของท่า · รัน: node tests/ult_sound_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8'),html=fs.readFileSync(path.join(J,'..','index.html'),'utf8');
const LIST=['none','sword','mage','archer','ninja','sniper','paladin','cleric','necro','monk','dragoon','summoner'];
/* ท่าไหนต้องมีช่วงไหน: a ชาร์จ · f ตอนปล่อย · s ตีรัว · z หมัดสุดท้าย */
const NEED={none:'az',sword:'asz',mage:'afz',archer:'afs',ninja:'asz',sniper:'afsz',paladin:'afz',cleric:'afsz',necro:'afsz',monk:'asz',dragoon:'afz',summoner:'afs'};
/* 1) ชุดเสียงครบและเป็นไฟล์ Opus จริง */
let tot=0;for(const c of LIST){const f='voice-ult-'+c+'.js',s={};s.window=s;vm.runInNewContext(rd(f),s);const d=s.VPACK['ult-'+c];assert.ok(d,f);
 for(const k of NEED[c])for(const q of k==='s'?['s1','s2','s3']:[k]){assert.ok(d[q],c+' ขาด '+q);const b=Buffer.from(d[q],'base64');assert.equal(b.subarray(0,4).toString(),'OggS');assert.ok(b.includes('OpusHead')&&b.length>2500,c+'-'+q+' สั้นผิดปกติ')}
 const z=fs.statSync(path.join(J,f)).size;tot+=z;assert.ok(z<180e3,f+' ใหญ่เกินไป '+z)}
/* 2) ตัวเล่นทำงาน: ชาร์จ → ปล่อย → ตี → จบ และใช้เสียงสำรองเมื่อชุดเสียงยังไม่มา */
let now=1000;const log=[],par=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}}),mk=()=>({gain:par(),pan:par(),connect(x){return x}});
const ctx={currentTime:0,createBufferSource:()=>({playbackRate:par(),connect(){},start(){log.push(this.buffer)},stop(){}}),createGain:mk,createStereoPanner:mk,decodeAudioData:(b,ok)=>{ok('buf'+b.byteLength)}};
const packs={};const sb={console,Math,Object,Promise,Uint8Array,Array,atob:s=>Buffer.from(s,'base64').toString('binary'),setInterval(){},performance:{now:()=>now},SET:{mute:false,sfx:.9},AU:{c:ctx,ul:mk(),s:mk()},P:{cls:'sword'},ULT:{v:0},duckMusic(){},sfx:n=>log.push('sfx:'+n),nz(){log.push('nz')},tone(){},
 VOICE206:{pk:packs,ld:{},async load(id){const s={};s.window=s;vm.runInNewContext(rd('voice-'+id+'.js'),s);packs[id]=s.VPACK[id];return true}}};sb.window=sb;vm.createContext(sb);vm.runInContext(rd('208-ult-sound.js')+';this.U=ULTSND208',sb);const U=sb.U;
(async()=>{U.start();assert.deepEqual(log.splice(0),['sfx:ult'],'ยังไม่มีชุดเสียงต้องใช้เสียงสำรอง');U.hit();U.end();assert.deepEqual(log.splice(0),['nz','sfx:bossSlam']);
 for(const c of LIST){sb.P.cls=c;await U.load(c);const B=U.B[c];assert.ok(B,c);assert.deepEqual(Object.keys(U.B),[c],'เก็บไว้แค่อาชีพเดียว ไม่กินแรม');now+=1000;U.start();U.fire();now+=100;U.hit();now+=10;U.hit();now+=100;U.end();
  const want=[B.a,B.f,NEED[c].includes('s')?'s':0,B.z].filter(Boolean).length;assert.equal(log.filter(x=>/^buf/.test(x)).length,want,c+' เสียงออกไม่ครบช่วง');log.length=0}
 sb.SET.mute=true;U.start();U.end();assert.equal(log.length,0,'ปิดเสียงแล้วต้องเงียบ');
 /* 3) ต่อกับจังหวะจริงของท่า และไม่มีเสียงสังเคราะห์เก่าค้างในอัลติ */
 const a=rd('031-core.js'),b=rd('105-fix73.js'),n=rd('170-fix143.js');assert.ok(a.includes('ULTSND208.start()')&&a.includes('ULTSND208.fire();ultFire(k)')&&!/function chant\(/.test(a));
 const uf=a.slice(a.indexOf('function ultFire('),a.indexOf('function drawUltWorld('));assert.ok(uf.length>500&&!/\b(tone|nz|boom)\(/.test(uf),'ยังมีเสียงเก่าใน ultFire');const nu=b.slice(b.indexOf('const NEWU73={'),b.indexOf('window.NEWU73='));assert.ok(nu.length>500&&!/\b(tone|nz|boom)\(/.test(nu),'ยังมีเสียงเก่าใน NEWU73');
 assert.equal((uf+nu).split('ULTSND208.end()').length-1,10);assert.ok(n.includes('ULTSND208.hit()')&&n.includes('ULTSND208.end()'));assert.ok(rd('011-core.js').includes('AU.ul=C.createGain()'));
 assert.ok(html.indexOf('206-voice.js')<html.indexOf('208-ult-sound.js'),'208 ต้องโหลดหลัง 206');
 console.log('ULT SOUND PASS · '+LIST.length+' ท่า · '+Math.round(tot/1e3)+' KB ทั้งหมด')})().catch(e=>{console.error(e);process.exit(1)});
