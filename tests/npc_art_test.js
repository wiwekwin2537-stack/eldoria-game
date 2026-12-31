/* v5.114 ชาวเมืองแต่งตัวตามอาชีพ วาดด้วยโค้ดล้วน · รัน: node tests/npc_art_test.js */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const J=path.join(__dirname,'..','js'),rd=f=>fs.readFileSync(path.join(J,f),'utf8');
let rects=0,images=0,bad=[];const num=(k,a)=>{for(const v of a)if(typeof v==='number'&&!Number.isFinite(v))bad.push(k)};
const ctx=new Proxy({},{get(t,k){if(k in t)return t[k];return(...a)=>{num(k,a);if(k==='fillRect')rects++;if(k==='drawImage')images++;if(/Gradient/.test(String(k)))return{addColorStop(){}}}},set(t,k,v){if((k==='fillStyle'||k==='strokeStyle')&&(v===undefined||String(v).includes('undefined')||String(v).includes('NaN')))bad.push('สี '+v);t[k]=v;return true}});
const sb={console,Math,Object,JSON,ctx,shadeC:(c,a)=>{assert.match(c,/^#[0-9a-f]{6}$/i,'สีต้องเป็น #rrggbb: '+c);return c},npcSkin:()=>'#f1d2b0',document:{createElement:()=>({getContext:()=>ctx})}};sb.window=sb;vm.createContext(sb);vm.runInContext(rd('024-npc-art.js')+';this.N=NPCART',sb);const N=sb.N;
/* 1) ทุกคนในตารางวาดได้ทุกทิศ ทุกท่า ไม่มีภาพภายนอก */
let pic=0;for(const name in N.LOOK){assert.ok(!N.LOOK[name].it||N.ITEM[N.LOOK[name].it],name+' ถือของที่ไม่มีจริง');const sig=[];for(const dir of ['d','u','l','r'])for(const mv of [0,1])for(const w of [0,1]){rects=0;N.body({name,g:N.LOOK[name].b==='skirt'?'f':'m',h:'#5a3a24',c:'#446688',dir,mv:!!mv,t:1.1,wave:w,talk:w,x:3,y:4,home:{x:3,y:4}},1.7);assert.ok(rects>=10,name+' วาดน้อยผิดปกติ '+rects);sig.push(rects);pic++}}
assert.equal(images,0);assert.deepEqual([...new Set(bad)],[]);
/* 2) ชาวเมืองทั้งสองเมืองมีชุดของตัวเอง ไม่ต้องเดา */
const names=new Set();for(const f of ['007-core.js','130-fix98.js'])for(const m of rd(f).matchAll(/\{name:'([^']+)',c:'#/g))names.add(m[1]);assert.ok(names.size>=30);const miss=[...names].filter(n=>!N.LOOK[n]&&!N.alias[n]&&!/^ทหารยาม/.test(n));assert.deepEqual(miss,[],'คนที่ยังไม่มีชุดของตัวเอง');for(const k in N.alias)assert.ok(N.LOOK[N.alias[k]],k);
/* 3) คนที่ไม่รู้จักต้องเดาชุดได้ ไม่พัง */
for(const n of [{name:'ใครไม่รู้'},{name:'ทหารใหม่',spear:1},{name:'x',g:'f'},{name:'เด็ก',age:'child'},{name:'พ่อมด',hat:'wizard',age:'elder'}])N.body(Object.assign({h:'#333333',c:'#884422',x:1,y:1,dir:'d'},n),.5);
/* 4) เจ้าของเดียว: drawNPCBody ใน 031 เรียก NPCART และไม่มีใครเปลี่ยนชื่อคนเพื่อซ่อนป้าย */
assert.ok(/function drawNPCBody\(n,t\)\{[^}]*NPCART\.body\(n,t\)/.test(rd('031-core.js')));assert.ok(!/n\.name=' '/.test(rd('080-fix48.js')));
console.log('NPC ART PASS · '+Object.keys(N.LOOK).length+' ชุด · วาด '+pic+' ท่า');
