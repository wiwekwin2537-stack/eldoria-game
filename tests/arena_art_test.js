/* สนามประลอง สังเวียนดวล (v5.120): จุดเกิด จุดลูกพลัง จุดเริ่มดวล ต้องเป็นพื้นเดินได้และเดินถึงกันหมด · ภาพวาดที่ 012-arena-art ที่เดียว
   · ตัวเลขความแรง PvP อยู่ที่ 060 ที่เดียว (เคยมีตัวคูณซ้อนอยู่ 3 ไฟล์ ธนูล้มคนใน 6 วิ) */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const box={window:{},Math,hash(x,y){const h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}};vm.createContext(box);vm.runInContext(rd('js/012-arena-art.js'),box);
const {ARENA,DUEL,floorA,floorD}=box.window.ARENART,key=(x,y)=>x+','+y;
function reach(S,f,sx,sy){assert.ok(f(sx,sy),'จุดเริ่มต้องเป็นพื้น');const seen=new Set([key(sx,sy)]),Q=[[sx,sy]];while(Q.length){const [x,y]=Q.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=S.W||Y>=S.H||seen.has(key(X,Y))||!f(X,Y))continue;seen.add(key(X,Y));Q.push([X,Y])}}return seen}
const tot=(S,f)=>{let n=0;for(let y=0;y<S.H;y++)for(let x=0;x<S.W;x++)if(f(x,y)){n++;assert.ok(x>0&&y>0&&x<S.W-1&&y<S.H-1,'พื้นต้องไม่ติดขอบแมพ')}return n};
/* สนามประลอง */
const A=reach(ARENA,floorA,18,13);assert.equal(A.size,tot(ARENA,floorA),'ทุกช่องต้องเดินถึงกัน');assert.ok(A.size>520,'พื้นที่สู้ต้องกว้างพอ '+A.size);
const sp=JSON.parse(/const AR8SP=(\[\[.*?\]\]);/.exec(rd('js/031-core.js'))[1]);assert.ok(sp.length>=6);for(const [x,y] of sp)assert.ok(A.has(key(x,y)),'จุดเกิดต้องเป็นพื้น '+x+','+y);
for(const [x,y] of sp){const far=Math.max(...sp.map(q=>Math.hypot(q[0]-x,q[1]-y)*32));assert.ok(far>480,'ต้องมีจุดเกิดที่ไกลจากคนดักตี')}
const orbs=JSON.parse(/SPOTS = (\[\[.*?\]\])/.exec(rd('pvp.js'))[1]);assert.equal(orbs.length,5);for(const [x,y] of orbs){assert.ok(A.has(key(Math.floor(x/32),Math.floor(y/32))),'ลูกพลังต้องอยู่บนพื้น '+x+','+y);for(const [px,py] of ARENA.post)assert.ok(Math.hypot(px*32+16-x,py*32+16-y)>70,'เสาไฟต้องไม่บังลูกพลัง')}
/* สังเวียนดวล */
const D=reach(DUEL,floorD,17,11);assert.equal(D.size,tot(DUEL,floorD));for(const s of [-1,1]){const x=DUEL.cx+s*DUEL.gap;assert.ok(D.has(key(Math.floor(x/32),Math.floor(DUEL.cy/32))),'จุดเริ่มดวลต้องเป็นพื้น');assert.equal(Math.abs(x-DUEL.cx),DUEL.gap)}
assert.ok(DUEL.gap*2>450,'ต้องเริ่มห่างกันเกินระยะตี');assert.ok(D.has(key(Math.floor(DUEL.W/2),DUEL.H-5)));
/* เจ้าของเดียว */
const js=fs.readdirSync(path.join(root,'js')).filter(f=>f.endsWith('.js')&&!f.startsWith('voice-'));
for(const f of js){const s=rd('js/'+f);if(f!=='060-fix29.js')assert.ok(!/PVPCB29\s*[.[][^=]*=[^=]|pvpHurt8\s*=/.test(s),f+' ห้ามแก้ความแรงหรือการโดนตีใน PvP นอก 060');if(f!=='012-arena-art.js')assert.ok(!/⚔\s+(ARENA|DUEL)/.test(s),f+' ยังวาดสนามแบบเก่า')}
const cb=vm.runInNewContext('('+/const PVPCB29=(\{.*?\});/.exec(rd('js/060-fix29.js'))[1]+')');for(const c of ['sword','mage','archer','ninja','sniper','paladin','cleric','necro','monk','dragoon','summoner'])assert.ok(cb[c]>.5&&cb[c]<1.8,c+' ต้องมีตัวเลข PvP ที่สมเหตุผล');
const html=rd('index.html');assert.ok(html.indexOf('js/012-arena-art.js')<html.indexOf('js/031-core.js')&&html.includes('js/012-arena-art.js?v='));
console.log('ARENA ART PASS · สนาม',A.size,'ช่อง · ดวล',D.size,'ช่อง');
