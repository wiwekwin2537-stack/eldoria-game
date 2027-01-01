/* v5.117 🌟 ปลุกพลังอุปกรณ์ (เจ้าของถาม 2027-01-01 "เราต้องไปตัดไม้กับขุดแร่มาทำอะไรครับ" → ตกลงทำข้อ 1 ก่อน)
   ของที่สวมได้ทุกชิ้น รวมของดรอปจากบอสและอาวุธอาชีพ ปลุกได้ 5 ดาว สำเร็จแน่นอน ไม่แตก ไม่ลด · ใช้แก่นไม้ทอง + แก่นแร่ดารา ที่ได้จากการตัดไม้ขุดแร่เท่านั้น (210)
   ระดับเก็บใน ENH['aw_'+ไอดี] จึงเซฟ/ซิงก์ไปกับตีบวกเดิม · ค่าพลังบวกที่สูตรเดียว: ATK (030) armorDef/ringAtk/neckHp (015) เรียก add(id)
   หน้าจออยู่ในหน้าต่างตีบวก (031 enhRender7) ปุ่ม 🌟 ปลุกพลัง · ดาวลอยรอบตัวเห็นได้ทุกคน (myFx10 ส่ง aw · คนอื่นวาดใน showOther 031)
   เทส tests/gather_test.js */
const AWK211={
 MX:5,M:[0,.15,.32,.52,.75,1],W:[3,6,10,16,25],A:[2,4,6,9,14],busy:0,msg:'',
 kind(id){const it=ITEMS[id],k=it&&it.kind;return k==='sword'||k==='staff'||k==='bow'?'w':k==='ring'?'r':k==='neck'?'n':ADEF[k]?'a':''},
 lv(id){return id?Math.max(0,Math.min(this.MX,ENH['aw_'+id]|0)):0},
 base(id){const it=ITEMS[id],t=it.tier,k=this.kind(id);return (k==='w'?SWATK[t]:k==='r'?RINGATK[t]:k==='n'?NECKHP[t]:k==='a'?ADEF[it.kind][t]:0)||0},
 /* พลังที่เพิ่มจากการปลุก: ส่วนแบ่งของพลังพื้นฐานของชิ้นนั้น + ก้อนคงที่ ของยิ่งดียิ่งได้มาก */
 add(id,l){if(!id||!ITEMS[id])return 0;const L=l==null?this.lv(id):l,k=this.kind(id);return L&&k?Math.ceil(this.base(id)*this.M[L])+L*(k==='w'?2:k==='n'?12:1):0},
 cost(id,l){const n=(this.kind(id)==='w'?this.W:this.A)[l];return{hwood:n,score:n,coin:Math.round(1500*(l+1)*(ITEMS[id].tier+2)/100)*100}},
 why(id){if(!this.kind(id))return 'ชิ้นนี้ปลุกพลังไม่ได้';const l=this.lv(id);if(l>=this.MX)return 'ปลุกพลังเต็ม 5 ดาวแล้ว';const c=this.cost(id,l);if((inv.hwood|0)<c.hwood||(inv.score|0)<c.score)return 'แก่นไม่พอ · ไปตัดไม้ ขุดแร่ให้ตรงจังหวะ หาต้นไม้ทองกับแร่ดารา';if(inv.coin<c.coin)return 'เหรียญไม่พอ';return ''},
 stars(l){return '★'.repeat(l)+'☆'.repeat(this.MX-l)},
 sum(){let n=0;for(const k in P.armor)n+=this.lv(P.armor[k]);return n},
 /* ---------- หน้าจอ ---------- */
 list(){return enhList7().filter(o=>this.kind(o.id))},
 render(){const E=ENHS,L=this.list();if(E.sel&&!L.some(o=>o.id===E.sel))E.sel=null;if(!E.sel&&L.length)E.sel=(L.find(o=>o.worn)||L[0]).id;const id=E.sel;
  let h='<div class="w awk"><div class="hd"><b>🌟 ปลุกพลังอุปกรณ์</b><button onclick="awkMode(0)">⚒️ ตีบวก</button><button onclick="closeEnh7()">✕</button></div><div class="ebd"><div class="eL">';
  if(!id)h+='<div class="bigslot empty"></div><small style="text-align:center;opacity:.8">ยังไม่มีอุปกรณ์ให้ปลุกพลัง</small>';
  else{const it=ITEMS[id],l=this.lv(id),K=ENHCFG.kinds[it.kind],mx=l>=this.MX,c=mx?null:this.cost(id,l),why=this.why(id),M=(k,n)=>{const hv=inv[k]|0;return '<div class="mt'+(hv>=n?'':' no')+'" title="'+MN(k)+'"><img src="'+iconURL('mat:'+k)+'"><em>'+(k==='coin'?fmtCoin64(n):'<b>'+hv+'</b>/'+n)+'</em></div>'};
   h+='<div class="etop"><div class="bigslot awkc'+(this.busy?' go':'')+'" style="--ec:#ffe27a;--eg:'+(l?'rgba(255,214,90,.7)':'transparent')+'"><img src="'+ico7(id)+'"></div><div class="einf"><b style="font-size:14px">'+it.name+'</b><small>'+(GKIND[it.kind]||it.kind)+' · '+TNAMES[it.tier]+'</small><div class="st big5">'+this.stars(l)+'</div></div></div>';
   h+='<div class="mat"><span>'+K.ic+' '+K.n+' จากการปลุก</span><span><b>+'+this.add(id,l)+'</b>'+(mx?'':' <span class="arr">→</span> <span class="ok">+'+this.add(id,l+1)+'</span>')+'</span></div>';
   if(!mx)h+='<small style="text-align:center;opacity:.85">สำเร็จแน่นอน ไม่แตก ไม่ลด</small><div class="mats">'+M('hwood',c.hwood)+M('score',c.score)+M('coin',c.coin)+'</div><div style="height:12px"></div>';
   h+='<div class="why">'+(this.msg||why||'')+'</div><button class="go" '+(why||this.busy?'disabled':'')+' onclick="awkGo()">'+(this.busy?'✨ กำลังปลุกพลัง…':mx?'เต็ม 5 ดาวแล้ว':'🌟 ปลุกพลัง')+'</button>'}
  h+='</div><div class="eR"><div class="awkm"><span>'+imgT('mat:hwood')+' แก่นไม้ทอง <b>'+(inv.hwood|0)+'</b></span><span>'+imgT('mat:score')+' แก่นแร่ดารา <b>'+(inv.score|0)+'</b></span></div><div class="grid7">';
  for(const o of L){const l=this.lv(o.id);h+='<div class="gs'+(o.id===id?' sel':'')+'" style="--tc:'+TIERC[ITEMS[o.id].tier]+'" title="'+ITEMS[o.id].name+'" onclick="awkSel(\''+o.id+'\')"><img src="'+ico7(o.id)+'">'+(l?'<em class="st">★'+l+'</em>':'')+(o.worn?'<i>E</i>':'')+'</div>'}
  enhW.innerHTML=h+'</div><small style="opacity:.8;line-height:1.5">แก่นหาได้จากการตัดไม้ ขุดแร่ให้ตรงจังหวะ · ต้นไม้ทอง/แร่ดารา เปลี่ยนที่ทุก 10 นาที · ต้นไม้ยักษ์ กับแร่ยักษ์ โผล่กลางทุ่งหน้าเมืองทุกครึ่งชั่วโมง</small></div></div></div>'},
 async go(){const id=ENHS.sel;if(this.busy||!id||this.why(id))return;const l=this.lv(id),c=this.cost(id,l);this.busy=1;ENHS.busy=true;this.msg='';inv.hwood-=c.hwood;inv.score-=c.score;inv.coin-=c.coin;ENH['aw_'+id]=l+1;/* หักของกับให้ผลพร้อมกัน ปิดเกมกลางทางก็ไม่เสียของ */
  try{recalcStats();refreshInv();saveGame(true)}catch(e){}GATHER210.snd('ac',{},'magic');this.render();await new Promise(r=>setTimeout(r,1450));this.busy=0;ENHS.busy=false;GATHER210.snd('aw',{},'chest');this.msg='<span style="color:#ffe27a">🌟 ปลุกพลังสำเร็จ! '+this.stars(l+1)+'</span>';if(ENHS.open&&ENHS.mode==='awk'){this.render();const q=enhW.querySelector('.awkc');if(q)q.classList.add('done')}
  flash('#ffe9a0',.35);VXB.add('pillar',P.x,P.y-46,{pal:['#fffbe0','#ffe27a','#ffb02a'],sx:1.1,sy:1.2});chatAnn&&l+1>=3&&chatAnn((P.name||'ผู้กล้า')+' ปลุกพลัง '+ITEMS[id].name+' ถึง '+(l+1)+' ดาว!')},
 /* ---------- ดาวลอยรอบตัว: 1 ดวงต่อ 5 ดาว สูงสุด 7 ดวง ---------- */
 orb(back,o){const S=o?(o.fx?o.fx.aw|0:0):this.sum(),x=o?o.x:P.x,y=o?o.y-(o.fx&&o.fx.mo?RIDE.up(o.fx.m):0):P.y;if(S<3||(o?o.dead:P.dead)||window.__lbav65||window.__IN_OTHER8)return;const n=Math.min(7,1+(S/5|0)),t=performance.now()/1000,s=GATHER210.spk();ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=t*1.5+i*6.283/n,z=Math.sin(a);if(z<0!==back)continue;const q=(back?9:14)+2.4*Math.sin(t*5+i*2);ctx.globalAlpha=back?.55:.95;ctx.drawImage(s,x+Math.cos(a)*19-q/2,y-22+z*6-Math.sin(t*1.3+i)*5-q/2,q,q)}ctx.restore()},
 init(){window.awkMode=v=>{if(ENHS.busy)return;ENHS.mode=v?'awk':'';ENHS.msg='';AWK211.msg='';sfx('ui');enhRender7();if(v&&window.SKSND209)SKSND209.load('gather')};window.awkSel=id=>{if(ENHS.busy)return;ENHS.sel=id;AWK211.msg='';sfx('ui');AWK211.render()};window.awkGo=()=>AWK211.go();
  HERO_PIPE.addDeco('awk211',{back(){AWK211.orb(true)},front(){AWK211.orb(false)}});
  const st=document.createElement('style');st.textContent='#enhw .awk .st{color:#ffd24a;letter-spacing:1px;font-weight:900}#enhw .awk .big5{font-size:20px;text-shadow:0 0 8px rgba(255,210,74,.6)}#enhw .awkm{display:flex;gap:6px;flex-wrap:wrap}#enhw .awkm span{display:flex;align-items:center;gap:4px;font:700 12px system-ui,"Noto Sans Thai";background:rgba(0,0,0,.35);border:1px solid rgba(255,226,122,.35);border-radius:9px;padding:3px 7px;color:#ffe9c0}#enhw .awkm b{color:#fff}#enhw .awk .mat img,#enhw .awkm img{width:20px;height:20px;vertical-align:middle}#enhw .awkc.go img{animation:awkG .36s ease-in-out infinite alternate}#enhw .awkc.done img{animation:enhGlow 1.1s ease-in-out 2}@keyframes awkG{from{transform:scale(1);filter:brightness(1)}to{transform:scale(1.08);filter:brightness(1.9) drop-shadow(0 0 10px #ffe27a)}}#enhw .awkb{background:linear-gradient(180deg,#ffe27a,#d08a1a)!important;color:#2a1604!important;font-weight:900!important}';document.head.appendChild(st)}};
window.AWK211=AWK211;AWK211.init();
