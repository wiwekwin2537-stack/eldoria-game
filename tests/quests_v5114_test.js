/* v5.114 เควสใหม่จากชาวเมือง + ตัวนับคอมโบ · รัน: node tests/quests_v5114_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8');const ev={},said=[],daily=[];const el=()=>({style:{},appendChild(){},set innerHTML(v){this.h=v},get innerHTML(){return this.h}});
const sb={console,Math,Object,JSON,Number,String,STORY:{k:{slime:3}},SIDE:[{id:'s1',npc:'พ่อค้า'}],HOME:{side:{}},NPC_DATA:[{name:'ปรมาจารย์อาชีพ',dn:'ปรมาจารย์ซีรอส'}],EV:{XP_GAINED:'XP'},EventBus:{on:(e,f)=>(ev[e]=ev[e]||[]).push(f)},QP108:[{t:'kills'}],prog108:(t,n)=>daily.push(t),say:t=>said.push(t),sfx(){},setInterval(){},setTimeout:f=>f(),clearTimeout(){},iconURL:()=>'',gid:()=>el(),document:{createElement:el,head:{appendChild(){}}},saveStory(){}};
sb.window=sb;vm.createContext(sb);vm.runInContext(rd('207-quests.js'),sb);const Q=sb.QUEST207;assert.ok(Q,'207 โหลดไม่สำเร็จ');
const s11=sb.SIDE.find(q=>q.id==='s11');assert.ok(s11&&s11.cnt[0]==='cmb');assert.equal(new Set(sb.SIDE.map(q=>q.id)).size,sb.SIDE.length);assert.ok(sb.SIDE.length>=5);
/* นับเฉพาะหลังรับเควส */
ev.COMBO_NAMED[0]();sb.HOME.side.s11={on:1,b0:sb.STORY.k.cmb};assert.equal(Q.prog(s11,sb.HOME.side.s11),0);for(let i=0;i<3;i++)ev.COMBO_NAMED[0]();assert.equal(Q.prog(s11,sb.HOME.side.s11),3);assert.ok(said.some(t=>/ครบแล้ว/.test(t)&&/ซีรอส/.test(t)));assert.equal(daily.filter(t=>t==='cmb').length,4);ev.COMBO_FINISH[0]();assert.equal(sb.STORY.k.fin,1);
assert.ok(sb.QP108.some(q=>q.t==='cmb')&&sb.QP108.some(q=>q.t==='fin'));Q.pop({coin:5,xp:9});assert.match(Q.el.innerHTML,/\+5/);
/* รางวัลไม่หลุดกรอบเควสเดิม (เหรียญไม่เกิน 100 ต่อเลเวล) */
for(const q of sb.SIDE)if(/^s1[1-4]$/.test(q.id))assert.ok(q.rw.coin<=100*q.lv&&q.a&&q.b&&q.d,q.id);
const c=rd('031-core.js');assert.ok(c.includes('QUEST207.prog(q,s)>=q.cnt[1]')&&c.includes("b0:q.cnt?STORY.k[q.cnt[0]]|0:0")&&c.includes('QUEST207.pop(r)')&&c.includes('NPCART.mark('));assert.ok(rd('204-hunt-streak.js').includes("QUEST207.add('h15')"));
console.log('QUESTS PASS · เควสชาวเมือง '+sb.SIDE.length);
