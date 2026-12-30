// =====================================================================
// 203-realistic-icons.js (v5.110) — 100% Pure-Code Realistic 128px RPG Item & Skill Icon Engine
//   • Layered metallic/glass/mineral PBR-inspired procedural shading (key light + rim bounce + specular glints)
//   • Zero network image downloads, zero per-frame draw cost (cached once on demand into IURL / SKI200)
//   • Preserves toolIcon() in-world weapon grip geometry 100% (hooks UI iconURL & skillIcon only)
// =====================================================================
try{
const ICON203={version:'5.110',pureCode:true,itemCache:{},skillCache:{}};
window.ICON203=ICON203;

/* ---------- 1. Realistic 11-Tier Material & Studio Lighting Helpers ---------- */
const MAT203=[
 {name:'stone',spec:'#f0f2f6',hi:'#b6bcc8',mid:'#767d8a',lo:'#3a3f4a',dk:'#181b22',rim:'#a0a9b8',gem:'#9eaac0',glow:'168,182,202'},
 {name:'iron',spec:'#ffffff',hi:'#d6e4f4',mid:'#8d9fb8',lo:'#49576c',dk:'#1a212e',rim:'#bad6f8',gem:'#72c2ff',glow:'138,192,255'},
 {name:'copper',spec:'#fff2d8',hi:'#f6ba80',mid:'#c8723a',lo:'#6e3618',dk:'#2a1208',rim:'#ffce96',gem:'#ff843e',glow:'245,148,76'},
 {name:'silver',spec:'#ffffff',hi:'#f0f7ff',mid:'#abc4de',lo:'#587190',dk:'#1d2a3d',rim:'#d8eeff',gem:'#6ae6ff',glow:'160,224,255'},
 {name:'gold',spec:'#fffce0',hi:'#ffe684',mid:'#df9e26',lo:'#7d4a0c',dk:'#2c1704',rim:'#fff0a8',gem:'#ff425a',glow:'255,204,72'},
 {name:'diamond',spec:'#ffffff',hi:'#c8f6ff',mid:'#48c2ff',lo:'#185da8',dk:'#091d40',rim:'#e0fbff',gem:'#ff4c86',glow:'96,226,255'},
 {name:'mythril',spec:'#ffffff',hi:'#e8d4ff',mid:'#a46eff',lo:'#4d2496',dk:'#1a0a38',rim:'#f0dcff',gem:'#ff6ee0',glow:'186,122,255'},
 {name:'crimson',spec:'#fff0e8',hi:'#ff9886',mid:'#df2e3a',lo:'#78101c',dk:'#2a050a',rim:'#ffb4a6',gem:'#ffd248',glow:'255,84,96'},
 {name:'astral',spec:'#f0fff8',hi:'#9cffd0',mid:'#24c884',lo:'#0e6446',dk:'#05241a',rim:'#b8ffe0',gem:'#6cf0ff',glow:'72,240,168'},
 {name:'solar',spec:'#ffffff',hi:'#fff096',mid:'#ff9e22',lo:'#9e4406',dk:'#381402',rim:'#fff8c4',gem:'#ff3a48',glow:'255,176,56'},
 {name:'cosmic',spec:'#ffffff',hi:'#ffd8ff',mid:'#c864ff',lo:'#3a1c8a',dk:'#12062e',rim:'#a8f4ff',gem:'#64f8ff',glow:'214,132,255'}
];
function mat203(tier){return MAT203[Math.max(0,Math.min(10,tier|0))]}

function star203(k,x,y,r,col,a){
 k.save();k.translate(x,y);k.globalAlpha=a==null?.92:a;
 k.fillStyle=col||'#ffffff';
 k.beginPath();
 k.moveTo(0,-r*1.55);k.quadraticCurveTo(r*.12,-r*.12,r*1.45,0);
 k.quadraticCurveTo(r*.12,r*.12,0,r*1.55);
 k.quadraticCurveTo(-r*.12,r*.12,-r*1.45,0);
 k.quadraticCurveTo(-r*.12,-r*.12,0,-r*1.55);
 k.closePath();k.fill();
 k.globalAlpha*=.45;k.beginPath();k.arc(0,0,r*.55,0,7);k.fill();
 k.restore();
}

function studioBg203(k,S,glowRgb,tier){
 /* Transparent background with soft studio aura halo so icons look crisp inside rounded slots AND ground drops */
 if(glowRgb){
  const alpha=tier>=6?.46:tier>=3?.36:.26;
  const gl=k.createRadialGradient(S*.5,S*.5,3,S*.5,S*.5,S*.47);
  gl.addColorStop(0,'rgba('+glowRgb+','+alpha+')');
  gl.addColorStop(.52,'rgba('+glowRgb+','+(alpha*.34).toFixed(2)+')');
  gl.addColorStop(1,'rgba('+glowRgb+',0)');
  k.fillStyle=gl;k.fillRect(0,0,S,S);
 }
}

function facetGem203(k,x,y,rx,ry,hi,mid,lo,spec){
 k.save();k.translate(x,y);
 const g=k.createLinearGradient(-rx,-ry,rx,ry);
 g.addColorStop(0,spec||'#ffffff');g.addColorStop(.28,hi);g.addColorStop(.72,mid);g.addColorStop(1,lo);
 k.fillStyle=g;k.strokeStyle='#0d0a14';k.lineWidth=2.2;
 k.beginPath();k.moveTo(0,-ry);k.lineTo(rx,-ry*.22);k.lineTo(rx*.68,ry*.78);k.lineTo(0,ry);k.lineTo(-rx*.68,ry*.78);k.lineTo(-rx,-ry*.22);k.closePath();
 k.fill();k.stroke();
 k.fillStyle='rgba(255,255,255,.45)';
 k.beginPath();k.moveTo(0,-ry*.92);k.lineTo(rx*.45,-ry*.22);k.lineTo(0,ry*.08);k.lineTo(-rx*.45,-ry*.22);k.closePath();k.fill();
 k.fillStyle='rgba(0,0,20,.28)';
 k.beginPath();k.moveTo(0,ry*.08);k.lineTo(rx*.92,-ry*.22);k.lineTo(rx*.62,ry*.74);k.lineTo(0,ry*.94);k.closePath();k.fill();
 k.strokeStyle='rgba(255,255,255,.58)';k.lineWidth=1.1;
 k.beginPath();k.moveTo(-rx*.9,-ry*.22);k.lineTo(rx*.9,-ry*.22);k.moveTo(0,-ry);k.lineTo(0,ry);k.stroke();
 k.restore();
}

function woodHandle203(k,x,y,w,h){
 const g=k.createLinearGradient(x,0,x+w,0);
 g.addColorStop(0,'#3b2210');g.addColorStop(.32,'#8f5d32');g.addColorStop(.55,'#b57e4a');g.addColorStop(1,'#341c0d');
 k.fillStyle=g;k.fillRect(x,y,w,h);
 k.strokeStyle='rgba(28,12,4,.42)';k.lineWidth=1.1;
 for(let yy=y+6;yy<y+h-4;yy+=8){k.beginPath();k.moveTo(x+1,yy);k.quadraticCurveTo(x+w*.5,yy+2.2,x+w-1,yy-1);k.stroke()}
 k.strokeStyle='#140b06';k.lineWidth=2.2;k.strokeRect(x,y,w,h);
}

/* ---------- 2. Realistic 128px Painted Weapons & Gear ---------- */
function drawSword203(k,M,tier,cls){
 k.save();k.translate(64,66);k.rotate(Math.PI*.25);
 k.fillStyle='rgba(0,0,0,.35)';k.beginPath();k.ellipse(4,6,11,54,0,0,7);k.fill();
 const wide=cls==='paladin'?11:cls==='sword'?9.8:8.5;
 const len=56;
 const gL=k.createLinearGradient(-wide,-len,0,18);
 gL.addColorStop(0,M.spec);gL.addColorStop(.35,M.hi);gL.addColorStop(1,M.mid);
 k.fillStyle=gL;k.beginPath();k.moveTo(0,-len);k.lineTo(-wide,-len+15);k.lineTo(-wide*.82,16);k.lineTo(0,16);k.closePath();k.fill();
 const gR=k.createLinearGradient(0,-len,wide,18);
 gR.addColorStop(0,M.hi);gR.addColorStop(.45,M.mid);gR.addColorStop(1,M.lo);
 k.fillStyle=gR;k.beginPath();k.moveTo(0,-len);k.lineTo(wide,-len+15);k.lineTo(wide*.82,16);k.lineTo(0,16);k.closePath();k.fill();
 k.strokeStyle=M.dk;k.lineWidth=2.2;
 k.beginPath();k.moveTo(0,-len);k.lineTo(wide,-len+15);k.lineTo(wide*.82,16);k.lineTo(-wide*.82,16);k.lineTo(-wide,-len+15);k.closePath();k.stroke();
 k.strokeStyle='rgba(10,14,24,.48)';k.lineWidth=2.4;k.beginPath();k.moveTo(0,-len+18);k.lineTo(0,12);k.stroke();
 k.strokeStyle='rgba(255,255,255,.78)';k.lineWidth=1.4;k.beginPath();k.moveTo(-wide+1.6,-len+15);k.lineTo(-wide*.82+1.4,14);k.stroke();
 if(tier>=3||cls){
  k.strokeStyle=cls==='paladin'?'rgba(255,244,180,.92)':'rgba('+M.glow+',.9)';
  k.lineWidth=tier>=7?2.4:1.6;k.beginPath();k.moveTo(0,-len+20);k.lineTo(0,8);k.stroke();
 }
 const gx=cls==='paladin'?26:21+Math.min(5,tier*.4);
 const gg=k.createLinearGradient(-gx,14,gx,24);
 gg.addColorStop(0,M.lo);gg.addColorStop(.32,M.hi);gg.addColorStop(.55,M.spec);gg.addColorStop(.82,M.mid);gg.addColorStop(1,M.dk);
 k.fillStyle=gg;k.strokeStyle='#140d08';k.lineWidth=2.2;
 k.beginPath();
 k.moveTo(-gx,15);k.quadraticCurveTo(-gx*.5,11,0,13);k.quadraticCurveTo(gx*.5,11,gx,15);
 k.lineTo(gx*.82,23);k.quadraticCurveTo(gx*.35,20,0,24);k.quadraticCurveTo(-gx*.35,20,-gx*.82,23);
 k.closePath();k.fill();k.stroke();
 woodHandle203(k,-4.5,23,9,24);
 k.strokeStyle=tier>=3?M.hi:'#b89058';k.lineWidth=1.5;
 for(let y=26;y<=43;y+=4.5){k.beginPath();k.moveTo(-4.5,y);k.lineTo(4.5,y+2.5);k.stroke()}
 if(tier>=2||cls)facetGem203(k,0,18.5,4.4,5.0,M.spec,M.gem,M.dk);
 const pg=k.createRadialGradient(-2,49,1,0,51,8);
 pg.addColorStop(0,M.spec);pg.addColorStop(.5,M.mid);pg.addColorStop(1,M.dk);
 k.fillStyle=pg;k.beginPath();k.arc(0,51,6.5,0,7);k.fill();k.strokeStyle='#140d08';k.lineWidth=2;k.stroke();
 if(tier>=3||cls)star203(k,-4,-len+16,6.5+Math.min(3,tier*.25),'#ffffff',.9);
 k.restore();
}

function drawKatana203(k,M,tier){
 k.save();k.translate(64,64);k.rotate(Math.PI*.25);
 /* Tier-shaded curved katana steel blade with hamon temper wave */
 const g=k.createLinearGradient(-8,-56,8,16);
 g.addColorStop(0,M.spec);g.addColorStop(.38,M.hi);g.addColorStop(.78,M.mid);g.addColorStop(1,M.lo);
 k.fillStyle=g;k.strokeStyle='#120e1c';k.lineWidth=2.2;
 k.beginPath();k.moveTo(2,-58);k.quadraticCurveTo(9,-18,4,18);k.lineTo(-3,18);k.quadraticCurveTo(1,-16,-5,-50);k.closePath();k.fill();k.stroke();
 k.strokeStyle='rgba(255,255,255,.85)';k.lineWidth=1.4;
 k.beginPath();k.moveTo(1,-53);k.quadraticCurveTo(6,-20,2,15);k.stroke();
 k.strokeStyle='rgba('+M.glow+',.82)';k.lineWidth=1.4;
 k.beginPath();k.moveTo(-2,-46);k.quadraticCurveTo(1,-16,-1,14);k.stroke();
 /* Tiered sculpted tsuba guard */
 const tg=k.createLinearGradient(-12,16,12,22);tg.addColorStop(0,M.hi);tg.addColorStop(.5,M.mid);tg.addColorStop(1,M.dk);
 k.fillStyle=tg;k.strokeStyle='#1a1006';k.lineWidth=2;
 k.beginPath();k.ellipse(1,19,12+Math.min(3,tier*.25),4.4,0,0,7);k.fill();k.stroke();
 k.fillStyle='#1f162e';k.fillRect(-3.5,22,8,29);k.strokeStyle='#0d0814';k.lineWidth=2;k.strokeRect(-3.5,22,8,29);
 k.strokeStyle=M.gem;k.lineWidth=1.6;
 for(let y=24;y<48;y+=6){k.beginPath();k.moveTo(-3.5,y);k.lineTo(4.5,y+4);k.moveTo(4.5,y);k.lineTo(-3.5,y+4);k.stroke()}
 k.fillStyle=M.hi;k.fillRect(-4,49,9,4.5);k.strokeRect(-4,49,9,4.5);
 if(tier>=3)star203(k,3,-44,6.5+Math.min(3,tier*.2),M.spec,.94);
 k.restore();
}

function drawSpear203(k,M,tier){
 k.save();k.translate(64,64);k.rotate(Math.PI*.25);
 woodHandle203(k,-3.2,-12,6.4,68);
 k.strokeStyle=M.hi;k.lineWidth=1.6;
 for(let y=2;y<=46;y+=11){k.beginPath();k.moveTo(-3.4,y);k.lineTo(3.4,y+2.5);k.stroke()}
 /* Tier-forged dragon spearhead */
 const g=k.createLinearGradient(-12,-58,12,-8);
 g.addColorStop(0,M.spec);g.addColorStop(.35,M.hi);g.addColorStop(.72,M.mid);g.addColorStop(1,M.dk);
 k.fillStyle=g;k.strokeStyle='#18080a';k.lineWidth=2.2;
 const wing=12+Math.min(5,tier*.4);
 k.beginPath();k.moveTo(0,-60);k.lineTo(10,-30);k.lineTo(4,-26);k.lineTo(wing,-14);k.lineTo(4,-10);k.lineTo(-4,-10);k.lineTo(-wing,-14);k.lineTo(-4,-26);k.lineTo(-10,-30);k.closePath();
 k.fill();k.stroke();
 k.strokeStyle='rgba(255,255,255,.85)';k.lineWidth=1.6;k.beginPath();k.moveTo(0,-56);k.lineTo(0,-14);k.stroke();
 /* Silk tassel colored by tier gem */
 k.fillStyle=M.gem;k.beginPath();k.moveTo(-4,-8);k.quadraticCurveTo(-16,2,-12,16);k.lineTo(-4,6);k.closePath();k.fill();
 k.fillStyle=M.hi;k.fillRect(-5.5,-13,11,5.5);k.strokeRect(-5.5,-13,11,5.5);
 if(tier>=3)star203(k,0,-48,6+Math.min(3,tier*.2),M.spec,.95);
 k.restore();
}

function drawScythe203(k,M,tier){
 k.save();k.translate(64,66);k.rotate(Math.PI*.22);
 woodHandle203(k,-3.5,-40,7,96);
 /* Tier-tempered curved reaper blade */
 const g=k.createLinearGradient(-44,-46,14,-16);
 g.addColorStop(0,M.spec);g.addColorStop(.35,M.hi);g.addColorStop(.7,M.mid);g.addColorStop(1,M.dk);
 k.fillStyle=g;k.strokeStyle='#0c0e16';k.lineWidth=2.4;
 k.beginPath();k.moveTo(4,-42);k.quadraticCurveTo(-24,-54,-48,-24);k.quadraticCurveTo(-26,-32,-6,-18);k.lineTo(4,-26);k.closePath();k.fill();k.stroke();
 k.strokeStyle='rgba('+M.glow+',.9)';k.lineWidth=1.8;
 k.beginPath();k.moveTo(-44,-26);k.quadraticCurveTo(-24,-48,2,-38);k.stroke();
 facetGem203(k,0,-34,5,6,M.spec,M.gem,M.dk);
 if(tier>=3)star203(k,-38,-28,5.5+Math.min(3,tier*.2),M.spec,.92);
 k.restore();
}

function drawStaff203(k,M,tier,cls){
 k.save();k.translate(64,66);k.rotate(Math.PI*.24);
 woodHandle203(k,-3.5,-22,7,78);
 /* Tier-forged prongs holding floating crystal orb */
 const pg=k.createLinearGradient(-16,-52,16,-20);
 pg.addColorStop(0,M.spec);pg.addColorStop(.5,M.hi);pg.addColorStop(1,M.lo);
 k.strokeStyle=pg;k.lineWidth=4.2;
 k.beginPath();k.moveTo(0,-20);k.bezierCurveTo(-18,-26,-20,-44,-9,-54);k.moveTo(0,-20);k.bezierCurveTo(18,-26,20,-44,9,-54);k.stroke();
 const og=k.createRadialGradient(-4,-42,2,0,-38,14);
 og.addColorStop(0,'#ffffff');og.addColorStop(.42,cls==='cleric'&&tier<6?'#ffe890':M.gem);og.addColorStop(1,M.dk);
 k.fillStyle=og;k.strokeStyle='#180c24';k.lineWidth=2;
 k.beginPath();k.arc(0,-38,11.5+Math.min(2.5,tier*.2),0,7);k.fill();k.stroke();
 k.fillStyle='rgba(255,255,255,.78)';k.beginPath();k.ellipse(-4,-43,4,2.2,-.5,0,7);k.fill();
 star203(k,0,-38,7+Math.min(3,tier*.22),'#ffffff',.9);
 k.restore();
}

function drawBow203(k,M,tier,cls){
 k.save();k.translate(64,64);k.rotate(-Math.PI*.22);
 k.strokeStyle='rgba(240,234,216,.88)';k.lineWidth=1.6;
 k.beginPath();k.moveTo(-12,-46);k.lineTo(-18,0);k.lineTo(-12,46);k.stroke();
 const g=k.createLinearGradient(-16,-48,26,48);
 g.addColorStop(0,M.spec);g.addColorStop(.38,M.hi);g.addColorStop(.72,M.mid);g.addColorStop(1,M.dk);
 k.strokeStyle='#140d08';k.lineWidth=11;
 k.beginPath();k.moveTo(-12,-46);k.bezierCurveTo(24,-34,28,-12,18,0);k.bezierCurveTo(28,12,24,34,-12,46);k.stroke();
 k.strokeStyle=g;k.lineWidth=6.5;k.stroke();
 k.strokeStyle='rgba(255,255,255,.45)';k.lineWidth=1.6;k.stroke();
 k.strokeStyle='#8f5d32';k.lineWidth=3.2;k.beginPath();k.moveTo(-22,0);k.lineTo(36,0);k.stroke();
 k.fillStyle=M.spec;k.strokeStyle='#121620';k.lineWidth=1.6;
 k.beginPath();k.moveTo(46,0);k.lineTo(32,-7);k.lineTo(35,0);k.lineTo(32,7);k.closePath();k.fill();k.stroke();
 k.fillStyle=M.gem;
 k.beginPath();k.moveTo(-22,0);k.lineTo(-32,-7);k.lineTo(-26,0);k.lineTo(-32,7);k.closePath();k.fill();
 if(tier>=3||cls)star203(k,38,0,6+Math.min(3,tier*.2),'#ffffff',.9);
 k.restore();
}

function drawRifle203(k,M,tier){
 k.save();k.translate(64,66);k.rotate(-Math.PI*.22);
 const wg=k.createLinearGradient(-46,0,-6,14);wg.addColorStop(0,'#8a522a');wg.addColorStop(.5,'#5e3418');wg.addColorStop(1,'#361c0a');
 k.fillStyle=wg;k.strokeStyle='#140a04';k.lineWidth=2.2;
 k.beginPath();k.moveTo(-50,10);k.lineTo(-16,2);k.lineTo(-2,2);k.lineTo(-2,12);k.lineTo(-18,12);k.lineTo(-44,22);k.closePath();k.fill();k.stroke();
 const bg=k.createLinearGradient(0,-6,0,8);bg.addColorStop(0,M.spec);bg.addColorStop(.45,M.mid);bg.addColorStop(1,M.dk);
 k.fillStyle=bg;k.fillRect(-10,-5,56,9);k.strokeRect(-10,-5,56,9);
 k.fillStyle=M.lo;k.fillRect(46,-6.5,10,12);k.strokeRect(46,-6.5,10,12);
 k.fillStyle='#1f2430';k.fillRect(-8,-16,32,7.5);k.strokeRect(-8,-16,32,7.5);
 k.fillStyle=M.hi;k.fillRect(2,-9,4,5);k.fillRect(14,-9,4,5);
 k.fillStyle=M.gem;k.beginPath();k.ellipse(24,-12.2,2.6,3.6,0,0,7);k.fill();
 k.fillStyle='#2b303e';k.fillRect(2,4,9,13);k.strokeRect(2,4,9,13);
 star203(k,24,-12,5+Math.min(3,tier*.2),M.spec,.92);
 k.restore();
}

function drawKnuckle203(k,M,tier){
 k.save();k.translate(64,66);k.rotate(-.32);
 /* Angled brass/metallic combat knuckle duster */
 const g=k.createLinearGradient(-46,-26,46,28);
 g.addColorStop(0,M.spec);g.addColorStop(.32,M.hi);g.addColorStop(.7,M.mid);g.addColorStop(1,M.dk);
 k.fillStyle=g;k.strokeStyle='#18100a';k.lineWidth=2.8;
 k.beginPath();
 k.moveTo(-44,-4);k.quadraticCurveTo(0,-28,44,-4);k.lineTo(42,14);
 k.quadraticCurveTo(22,30,0,30);k.quadraticCurveTo(-22,30,-42,14);k.closePath();k.fill();k.stroke();
 /* Large ergonomic finger cutouts with metallic bevel rims */
 for(let i=0;i<4;i++){
  const fx=-27+i*18,fy=-1-(i===1||i===2?3:0);
  k.fillStyle='#0d0b16';k.beginPath();k.ellipse(fx,fy,7.2,9.2,0,0,7);k.fill();
  k.strokeStyle=M.hi;k.lineWidth=2.2;k.stroke();
  /* Heavy forward impact studs (not tall crown triangles) */
  k.fillStyle=M.spec;k.strokeStyle='#18100a';k.lineWidth=1.8;
  k.beginPath();k.moveTo(fx-5,-14-(i===1||i===2?3:0));k.lineTo(fx,-23-(i===1||i===2?3:0)-Math.min(3,tier*.25));k.lineTo(fx+5,-14-(i===1||i===2?3:0));k.closePath();k.fill();k.stroke();
 }
 /* Thick crimson-brown leather palm grip bar + wrapped bindings */
 k.fillStyle='#6e3418';k.strokeStyle='#18100a';k.lineWidth=2;
 k.beginPath();if(k.roundRect)k.roundRect(-34,14,68,12,6);else k.rect(-34,14,68,12);k.fill();k.stroke();
 k.strokeStyle='#d4a66a';k.lineWidth=1.8;
 for(let x=-22;x<=22;x+=11){k.beginPath();k.moveTo(x,14);k.lineTo(x+4,26);k.stroke()}
 facetGem203(k,0,20,5.5,6.2,M.spec,M.gem,M.dk);
 star203(k,-18,-22,6+Math.min(2.5,tier*.2),M.spec,.9);
 k.restore();
}

function drawAxe203(k,M,tier){
 k.save();k.translate(64,66);k.rotate(Math.PI*.24);
 woodHandle203(k,-5,-40,10,96);
 /* Leather grip wrap */
 k.fillStyle='#3b2012';k.fillRect(-5.5,24,11,22);k.strokeStyle='#140a04';k.lineWidth=1.8;k.strokeRect(-5.5,24,11,22);
 /* Heavy bearded crescent axe blade */
 const g=k.createLinearGradient(-42,-42,14,8);
 g.addColorStop(0,M.spec);g.addColorStop(.28,M.hi);g.addColorStop(.68,M.mid);g.addColorStop(1,M.lo);
 k.fillStyle=g;k.strokeStyle='#12141c';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-4,-38);k.lineTo(14,-36);k.lineTo(14,-12);k.lineTo(-4,-10);k.lineTo(-32,4);k.quadraticCurveTo(-50,-22,-32,-48);k.closePath();k.fill();k.stroke();
 /* Bright honed bevel edge */
 k.strokeStyle='rgba(255,255,255,.88)';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-31,2);k.quadraticCurveTo(-47,-22,-31,-45);k.stroke();
 k.fillStyle=M.lo;k.fillRect(-6,-35,14,24);k.strokeRect(-6,-35,14,24);
 if(tier>=3)star203(k,-36,-34,6,'#ffffff',.9);
 k.restore();
}

function drawPick203(k,M,tier){
 k.save();k.translate(64,66);k.rotate(Math.PI*.24);
 woodHandle203(k,-4.5,-34,9,90);
 const g=k.createLinearGradient(-48,-36,48,-12);
 g.addColorStop(0,M.spec);g.addColorStop(.35,M.hi);g.addColorStop(.65,M.mid);g.addColorStop(1,M.lo);
 k.fillStyle=g;k.strokeStyle='#12141c';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-50,-16);k.quadraticCurveTo(0,-54,50,-16);k.lineTo(38,-14);k.quadraticCurveTo(0,-34,-38,-14);k.closePath();k.fill();k.stroke();
 k.strokeStyle='rgba(255,255,255,.8)';k.lineWidth=1.8;
 k.beginPath();k.moveTo(-42,-19);k.quadraticCurveTo(0,-48,42,-19);k.stroke();
 k.fillStyle=M.lo;k.fillRect(-8,-38,16,13);k.strokeRect(-8,-38,16,13);
 if(tier>=3)star203(k,-36,-24,5.5,'#ffffff',.9);
 k.restore();
}

function drawHelm203(k,M,tier){
 k.save();k.translate(64,68);
 /* Flowing crimson silk knight plume */
 const pl=k.createLinearGradient(-14,-56,34,-26);
 pl.addColorStop(0,'#ff6a5e');pl.addColorStop(.5,'#c82026');pl.addColorStop(1,'#5e0a12');
 k.fillStyle=pl;k.strokeStyle='#1a080a';k.lineWidth=2.2;
 k.beginPath();k.moveTo(-4,-38);k.bezierCurveTo(-20,-62,24,-66,44,-36);k.bezierCurveTo(30,-28,12,-32,-2,-32);k.closePath();k.fill();k.stroke();
 k.strokeStyle='rgba(255,190,170,.45)';k.lineWidth=1.3;
 k.beginPath();k.moveTo(2,-44);k.quadraticCurveTo(18,-54,36,-38);k.stroke();
 /* Sculpted curved steel helm dome */
 const g=k.createRadialGradient(-14,-24,4,0,-8,48);
 g.addColorStop(0,M.spec);g.addColorStop(.32,M.hi);g.addColorStop(.7,M.mid);g.addColorStop(1,M.dk);
 k.fillStyle=g;k.strokeStyle='#10121a';k.lineWidth=2.6;
 k.beginPath();k.moveTo(-36,24);k.lineTo(-36,-10);k.quadraticCurveTo(-36,-44,0,-44);k.quadraticCurveTo(36,-44,36,-10);k.lineTo(36,24);k.lineTo(22,38);k.lineTo(14,18);k.lineTo(-14,18);k.lineTo(-22,38);k.closePath();k.fill();k.stroke();
 /* Recessed dark visor slit */
 k.fillStyle='#0a0c14';
 k.beginPath();k.moveTo(-26,-4);k.lineTo(26,-4);k.lineTo(23,12);k.lineTo(-23,12);k.closePath();k.fill();
 /* Nasal bridge & gold brow band */
 k.fillStyle=M.hi;k.fillRect(-4,-8,8,28);k.strokeRect(-4,-8,8,28);
 const bg=k.createLinearGradient(-36,-8,36,-8);bg.addColorStop(0,M.lo);bg.addColorStop(.45,M.spec);bg.addColorStop(1,M.dk);
 k.fillStyle=bg;k.fillRect(-37,-10,74,6);k.strokeRect(-37,-10,74,6);
 /* Dome specular crescent & gem */
 k.strokeStyle='rgba(255,255,255,.68)';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-28,-14);k.quadraticCurveTo(-24,-34,-4,-37);k.stroke();
 if(tier>=3)facetGem203(k,0,-24,4.5,5.5,M.spec,M.gem,M.dk);
 k.restore();
}

function drawChest203(k,M,tier){
 k.save();k.translate(64,66);
 /* Pauldrons (layered shoulder armor) */
 for(const s of [-1,1]){
  const pg=k.createRadialGradient(s*32-4,-28,2,s*34,-22,22);
  pg.addColorStop(0,M.spec);pg.addColorStop(.45,M.hi);pg.addColorStop(1,M.dk);
  k.fillStyle=pg;k.strokeStyle='#10121a';k.lineWidth=2.4;
  k.beginPath();k.ellipse(s*34,-22,18,14,s*.25,0,7);k.fill();k.stroke();
 }
 /* Sculpted cuirass breastplate */
 const cg=k.createLinearGradient(-34,-34,34,42);
 cg.addColorStop(0,M.spec);cg.addColorStop(.28,M.hi);cg.addColorStop(.65,M.mid);cg.addColorStop(1,M.dk);
 k.fillStyle=cg;k.strokeStyle='#10121a';k.lineWidth=2.6;
 k.beginPath();k.moveTo(-28,-34);k.lineTo(-12,-38);k.quadraticCurveTo(0,-28,12,-38);k.lineTo(28,-34);k.lineTo(34,-4);k.lineTo(24,40);k.lineTo(-24,40);k.lineTo(-34,-4);k.closePath();k.fill();k.stroke();
 /* Sculpted pectoral ridge */
 k.strokeStyle='rgba(10,14,24,.5)';k.lineWidth=2;
 k.beginPath();k.moveTo(0,-22);k.lineTo(0,22);k.moveTo(-26,-2);k.quadraticCurveTo(-12,6,0,-2);k.quadraticCurveTo(12,6,26,-2);k.stroke();
 /* Royal crimson surcoat tabard & gold buckle belt */
 k.fillStyle='#9e1e26';k.strokeStyle='#1a080a';k.lineWidth=1.8;
 k.beginPath();k.moveTo(-10,-16);k.lineTo(10,-16);k.lineTo(12,34);k.lineTo(0,44);k.lineTo(-12,34);k.closePath();k.fill();k.stroke();
 k.fillStyle='#4a2c14';k.fillRect(-27,20,54,10);k.strokeRect(-27,20,54,10);
 k.fillStyle='#f0c44a';k.fillRect(-7,18,14,14);k.strokeRect(-7,18,14,14);
 if(tier>=3)facetGem203(k,0,-4,5,6.5,M.spec,M.gem,M.dk);
 k.restore();
}

function drawPants203(k,M){
 k.save();k.translate(64,66);
 const g=k.createLinearGradient(-30,-38,30,44);
 g.addColorStop(0,M.spec);g.addColorStop(.3,M.hi);g.addColorStop(.7,M.mid);g.addColorStop(1,M.dk);
 k.fillStyle=g;k.strokeStyle='#10121a';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-30,-38);k.lineTo(30,-38);k.lineTo(34,-12);k.lineTo(26,44);k.lineTo(6,44);k.lineTo(0,0);k.lineTo(-6,44);k.lineTo(-26,44);k.lineTo(-34,-12);k.closePath();k.fill();k.stroke();
 /* Armored belt & knee poleyns */
 k.fillStyle='#4a2c14';k.fillRect(-31,-40,62,11);k.strokeRect(-31,-40,62,11);
 k.fillStyle='#f0c44a';k.fillRect(-6,-41,12,13);k.strokeRect(-6,-41,12,13);
 for(const sx of [-16,16]){
  const kg=k.createRadialGradient(sx-3,8,1,sx,10,12);
  kg.addColorStop(0,M.spec);kg.addColorStop(.5,M.hi);kg.addColorStop(1,M.lo);
  k.fillStyle=kg;k.beginPath();k.ellipse(sx,10,11,9,0,0,7);k.fill();k.stroke();
 }
 k.restore();
}

function drawArm203(k,M){
 k.save();k.translate(64,66);
 for(const s of [-1,1]){
  k.save();k.translate(s*20,0);k.rotate(s*.08);
  const g=k.createLinearGradient(-14,-36,14,36);
  g.addColorStop(0,M.spec);g.addColorStop(.3,M.hi);g.addColorStop(.7,M.mid);g.addColorStop(1,M.dk);
  k.fillStyle=g;k.strokeStyle='#10121a';k.lineWidth=2.4;
  k.beginPath();k.moveTo(-13,-34);k.lineTo(13,-34);k.lineTo(16,32);k.lineTo(-16,36);k.closePath();k.fill();k.stroke();
  /* Straps & rivets */
  k.fillStyle='#4a2c14';k.fillRect(-14,-14,28,6);k.fillRect(-15,10,30,6);
  k.fillStyle=M.spec;for(const ry of [-24,0,24]){k.beginPath();k.arc(0,ry,2.2,0,7);k.fill()}
  k.restore();
 }
 k.restore();
}

function drawNeck203(k,M,tier){
 k.save();k.translate(64,64);
 /* Golden/metallic chain */
 k.strokeStyle='#140e08';k.lineWidth=9;k.beginPath();k.moveTo(-34,-44);k.bezierCurveTo(-36,8,36,8,34,-44);k.stroke();
 k.strokeStyle=M.mid;k.lineWidth=5.5;k.stroke();
 k.strokeStyle=M.spec;k.lineWidth=2.2;k.setLineDash([4,5]);k.stroke();k.setLineDash([]);
 /* Ornate pendant setting */
 const pg=k.createLinearGradient(-18,-6,18,46);pg.addColorStop(0,M.spec);pg.addColorStop(.45,M.hi);pg.addColorStop(1,M.dk);
 k.fillStyle=pg;k.strokeStyle='#140e08';k.lineWidth=2.4;
 k.beginPath();k.moveTo(0,-10);k.lineTo(19,8);k.lineTo(14,34);k.lineTo(0,46);k.lineTo(-14,34);k.lineTo(-19,8);k.closePath();k.fill();k.stroke();
 facetGem203(k,0,18,12,18,M.spec,M.gem,M.dk);
 if(tier>=3)star203(k,-6,8,7,'#ffffff',.95);
 k.restore();
}

function drawRing203(k,M,tier){
 k.save();k.translate(64,74);
 /* 3D tilted metallic band */
 const g=k.createLinearGradient(-34,-24,34,26);
 g.addColorStop(0,M.spec);g.addColorStop(.32,M.hi);g.addColorStop(.68,M.mid);g.addColorStop(1,M.dk);
 k.strokeStyle='#140e08';k.lineWidth=16;k.beginPath();k.ellipse(0,6,28,22,0,0,7);k.stroke();
 k.strokeStyle=g;k.lineWidth=11;k.stroke();
 k.strokeStyle='rgba(255,255,255,.72)';k.lineWidth=2.4;k.beginPath();k.ellipse(0,6,28,22,0,Math.PI*1.08,Math.PI*1.6);k.stroke();
 /* Prong crown & brilliant-cut gem */
 k.fillStyle=M.hi;k.strokeStyle='#140e08';k.lineWidth=2;
 k.beginPath();k.moveTo(-14,-12);k.lineTo(14,-12);k.lineTo(10,-22);k.lineTo(-10,-22);k.closePath();k.fill();k.stroke();
 facetGem203(k,0,-32,15,16,M.spec,M.gem,M.dk);
 if(tier>=3)star203(k,-8,-38,7.5,'#ffffff',.95);
 k.restore();
}

/* ---------- 3. Realistic 128px Alchemist Flasks, Ores, Ingots & Materials ---------- */
function drawFlask203(k,liqHi,liqMid,liqLo,empty){
 k.save();k.translate(64,70);
 /* Colored caustic pool shadow */
 k.fillStyle=empty?'rgba(0,0,0,.35)':'rgba('+liqHi+',.28)';
 k.beginPath();k.ellipse(0,40,30,9,0,0,7);k.fill();
 /* Cork stopper */
 const ck=k.createLinearGradient(-10,-52,10,-36);ck.addColorStop(0,'#d4a264');ck.addColorStop(.5,'#9e6c36');ck.addColorStop(1,'#5a3816');
 k.fillStyle=ck;k.strokeStyle='#221206';k.lineWidth=2.2;
 k.beginPath();k.moveTo(-9,-50);k.lineTo(9,-50);k.lineTo(7,-34);k.lineTo(-7,-34);k.closePath();k.fill();k.stroke();
 /* Glass flask silhouette */
 const path=()=>{k.beginPath();k.moveTo(-12,-34);k.lineTo(-12,-18);k.bezierCurveTo(-36,-10,-40,26,-20,38);k.quadraticCurveTo(0,46,20,38);k.bezierCurveTo(40,26,36,-10,12,-18);k.lineTo(12,-34);k.closePath()};
 k.fillStyle='rgba(190,224,255,.16)';path();k.fill();
 if(!empty){
  k.save();path();k.clip();
  const lg=k.createRadialGradient(-8,12,4,0,18,36);
  lg.addColorStop(0,'rgba('+liqHi+',1)');lg.addColorStop(.55,liqMid);lg.addColorStop(1,liqLo);
  k.fillStyle=lg;k.fillRect(-42,0,84,48);
  /* Glowing liquid meniscus ellipse */
  k.fillStyle='rgba('+liqHi+',.92)';k.beginPath();k.ellipse(0,1,30,7,0,0,7);k.fill();
  /* Rising bubbles */
  k.fillStyle='rgba(255,255,255,.65)';
  for(const [bx,by,br] of [[-10,20,3.2],[6,14,2.4],[12,26,2],[-2,28,2.8]]){k.beginPath();k.arc(bx,by,br,0,7);k.fill()}
  k.restore();
 }
 /* Glass outline + lip rim */
 k.strokeStyle='#161c2c';k.lineWidth=2.8;path();k.stroke();
 k.strokeStyle='rgba(210,238,255,.65)';k.lineWidth=1.6;path();k.stroke();
 k.fillStyle='rgba(210,238,255,.45)';k.beginPath();k.ellipse(0,-34,15,4,0,0,7);k.fill();k.strokeStyle='#161c2c';k.lineWidth=2;k.stroke();
 /* Curved bright white glass specular highlight */
 k.strokeStyle='rgba(255,255,255,.86)';k.lineWidth=4.5;
 k.beginPath();k.moveTo(-22,-6);k.quadraticCurveTo(-30,12,-18,28);k.stroke();
 k.strokeStyle='rgba(255,255,255,.42)';k.lineWidth=2.2;
 k.beginPath();k.moveTo(22,-2);k.quadraticCurveTo(26,12,18,24);k.stroke();
 if(!empty)star203(k,-18,-4,5.5,'#ffffff',.9);
 k.restore();
}

function drawOre203(k,kind){
 k.save();k.translate(64,70);
 const pal={stone:null,iron:['#ffd2a8','#c8763e','#6a3416'],copper:['#ffe0a8','#f0863a','#7a3610'],silver:['#ffffff','#c6deff','#5a7498'],gold:['#fffce0','#ffd23a','#8a520a'],diamond:['#ffffff','#6ee6ff','#16589e']}[kind];
 k.fillStyle='rgba(0,0,0,.35)';k.beginPath();k.ellipse(0,34,42,11,0,0,7);k.fill();
 /* Faceted realistic rock chunk */
 const rg=k.createLinearGradient(-34,-34,36,34);
 rg.addColorStop(0,'#a4a8b4');rg.addColorStop(.5,'#686c78');rg.addColorStop(1,'#32353f');
 k.fillStyle=rg;k.strokeStyle='#14161e';k.lineWidth=2.6;
 k.beginPath();k.moveTo(-40,26);k.lineTo(-42,-4);k.lineTo(-24,-32);k.lineTo(2,-42);k.lineTo(30,-28);k.lineTo(44,0);k.lineTo(36,28);k.quadraticCurveTo(0,38,-40,26);k.closePath();k.fill();k.stroke();
 /* Lit & shadowed rock planes */
 k.fillStyle='rgba(255,255,255,.16)';k.beginPath();k.moveTo(-24,-32);k.lineTo(2,-42);k.lineTo(4,-8);k.lineTo(-30,-4);k.closePath();k.fill();
 k.fillStyle='rgba(0,0,16,.28)';k.beginPath();k.moveTo(4,-8);k.lineTo(30,-28);k.lineTo(44,0);k.lineTo(36,28);k.lineTo(6,24);k.closePath();k.fill();
 if(pal){
  for(const [x,y,rw,rh] of [[-18,4,13,20],[4,-14,15,24],[22,8,12,18],[-4,18,12,14]]){
   facetGem203(k,x,y,rw*.55,rh*.55,pal[0],pal[1],pal[2]);
  }
  star203(k,4,-20,6.5,'#ffffff',.9);
 }else{
  k.strokeStyle='rgba(12,14,22,.62)';k.lineWidth=2.2;
  k.beginPath();k.moveTo(-16,-24);k.lineTo(-4,-6);k.lineTo(-14,12);k.moveTo(14,-18);k.lineTo(8,2);k.lineTo(22,14);k.stroke();
  k.strokeStyle='rgba(255,255,255,.26)';k.lineWidth=1.4;
  k.beginPath();k.moveTo(-24,-28);k.lineTo(-6,-10);k.moveTo(2,-36);k.lineTo(14,-18);k.stroke();
  k.fillStyle='rgba(96,154,78,.58)';
  k.beginPath();k.ellipse(-20,20,9,4.5,-.2,0,7);k.fill();
  k.beginPath();k.ellipse(-10,24,5,3,.3,0,7);k.fill();
 }
 k.restore();
}

function drawIngot203(k,tier){
 const M=mat203(tier);
 k.save();k.translate(64,72);
 k.fillStyle='rgba(0,0,0,.38)';k.beginPath();k.ellipse(2,24,46,12,0,0,7);k.fill();
 /* 3D Isometric Bullion Bar: top face, front slope, right shadowed face */
 /* Front slope */
 const fg=k.createLinearGradient(-44,-4,22,26);fg.addColorStop(0,M.hi);fg.addColorStop(.5,M.mid);fg.addColorStop(1,M.lo);
 k.fillStyle=fg;k.strokeStyle='#14161e';k.lineWidth=2.4;
 k.beginPath();k.moveTo(-46,14);k.lineTo(-30,-14);k.lineTo(22,-14);k.lineTo(14,24);k.closePath();k.fill();k.stroke();
 /* Right shadowed end */
 const rg=k.createLinearGradient(14,-14,46,18);rg.addColorStop(0,M.mid);rg.addColorStop(1,M.dk);
 k.fillStyle=rg;
 k.beginPath();k.moveTo(22,-14);k.lineTo(38,-22);k.lineTo(46,8);k.lineTo(14,24);k.closePath();k.fill();k.stroke();
 /* Bright top face */
 const tg=k.createLinearGradient(-30,-24,38,-12);tg.addColorStop(0,M.spec);tg.addColorStop(.45,M.hi);tg.addColorStop(1,M.mid);
 k.fillStyle=tg;
 k.beginPath();k.moveTo(-30,-14);k.lineTo(-10,-26);k.lineTo(38,-22);k.lineTo(22,-14);k.closePath();k.fill();k.stroke();
 /* Specular bevel streak + hallmark stamp */
 k.strokeStyle='rgba(255,255,255,.82)';k.lineWidth=2;k.beginPath();k.moveTo(-28,-14);k.lineTo(20,-14);k.stroke();
 k.fillStyle='rgba(0,0,0,.22)';k.beginPath();k.ellipse(4,-19,8,2.6,0,0,7);k.fill();
 if(tier>=3)star203(k,-18,-18,7,'#ffffff',.92);
 k.restore();
}

function drawDiamond203(k){
 k.save();k.translate(64,66);
 k.fillStyle='rgba(90,220,255,.26)';k.beginPath();k.arc(0,0,46,0,7);k.fill();
 const g=k.createLinearGradient(-38,-34,38,40);
 g.addColorStop(0,'#ffffff');g.addColorStop(.25,'#a6f4ff');g.addColorStop(.55,'#3eb8ff');g.addColorStop(1,'#144ca6');
 k.fillStyle=g;k.strokeStyle='#0d1e42';k.lineWidth=2.6;
 k.beginPath();k.moveTo(-24,-34);k.lineTo(24,-34);k.lineTo(42,-8);k.lineTo(0,42);k.lineTo(-42,-8);k.closePath();k.fill();k.stroke();
 /* Facet reflections */
 k.fillStyle='rgba(255,255,255,.68)';k.beginPath();k.moveTo(-18,-32);k.lineTo(18,-32);k.lineTo(14,-10);k.lineTo(-14,-10);k.closePath();k.fill();
 k.fillStyle='rgba(255,255,255,.32)';k.beginPath();k.moveTo(-40,-8);k.lineTo(-14,-10);k.lineTo(0,40);k.closePath();k.fill();
 k.fillStyle='rgba(10,36,100,.35)';k.beginPath();k.moveTo(40,-8);k.lineTo(14,-10);k.lineTo(0,40);k.closePath();k.fill();
 k.strokeStyle='rgba(255,255,255,.72)';k.lineWidth=1.4;
 k.beginPath();k.moveTo(-42,-8);k.lineTo(42,-8);k.moveTo(-24,-34);k.lineTo(-14,-10);k.lineTo(0,42);k.moveTo(24,-34);k.lineTo(14,-10);k.lineTo(0,42);k.stroke();
 star203(k,-18,-22,9,'#ffffff',.96);star203(k,22,-10,5.5,'#d4f8ff',.85);
 k.restore();
}

function drawMaterial203(k,key){
 if(key==='hpp'){drawFlask203(k,'255,150,175','#e62e54','#6a0a22',false);return true}
 if(key==='mpp'){drawFlask203(k,'145,235,255','#2898f0','#0c3278',false);return true}
 if(key==='bottle'){drawFlask203(k,'220,240,255','','',true);return true}
 if(key==='ore'||key==='gem'||key==='diamond'){drawDiamond203(k);return true}
 if(key==='stone'||key==='iron'||key==='copper'||key==='silver'||key==='gold'){drawOre203(k,key);return true}
 const ING={ingSt:0,ingot:1,ingCu:2,ingAg:3,ingAu:4,ingDm:5};
 if(key in ING){drawIngot203(k,ING[key]);return true}
 if(key==='wood'){
  k.save();k.translate(64,68);k.rotate(-.16);
  k.fillStyle='rgba(0,0,0,.35)';k.beginPath();k.ellipse(0,28,44,10,0,0,7);k.fill();
  const bg=k.createLinearGradient(0,-20,0,22);bg.addColorStop(0,'#9e6a3c');bg.addColorStop(.5,'#6e4320');bg.addColorStop(1,'#3a200e');
  k.fillStyle=bg;k.strokeStyle='#1c0e06';k.lineWidth=2.6;
  k.beginPath();k.moveTo(-40,-20);k.lineTo(28,-20);k.lineTo(28,22);k.lineTo(-40,22);k.arc(-40,1,21,Math.PI/2,Math.PI*1.5);k.closePath();k.fill();k.stroke();
  k.strokeStyle='rgba(30,12,4,.5)';k.lineWidth=1.6;
  for(const yy of [-11,-2,7,15]){k.beginPath();k.moveTo(-36,yy);k.quadraticCurveTo(-4,yy+3,24,yy-1);k.stroke()}
  const cg=k.createRadialGradient(26,-2,2,28,1,20);cg.addColorStop(0,'#f6dfb4');cg.addColorStop(.7,'#cca064');cg.addColorStop(1,'#8c6232');
  k.fillStyle=cg;k.beginPath();k.ellipse(28,1,13,21,0,0,7);k.fill();k.strokeStyle='#1c0e06';k.lineWidth=2.4;k.stroke();
  k.strokeStyle='rgba(120,76,34,.65)';k.lineWidth=1.4;
  for(const r of [4,8.5]){k.beginPath();k.ellipse(28,1,r*.6,r,0,0,7);k.stroke()}
  k.restore();return true;
 }
 if(key==='coin'){
  k.save();k.translate(64,64);
  const g=k.createRadialGradient(-12,-14,4,0,0,44);g.addColorStop(0,'#fff8c4');g.addColorStop(.45,'#f4bf36');g.addColorStop(.82,'#b87412');g.addColorStop(1,'#6a3c06');
  k.fillStyle=g;k.strokeStyle='#2c1604';k.lineWidth=3;k.beginPath();k.arc(0,0,40,0,7);k.fill();k.stroke();
  k.strokeStyle='#fff0a6';k.lineWidth=2.4;k.beginPath();k.arc(0,0,32,0,7);k.stroke();
  k.fillStyle='#965c0c';k.beginPath();k.moveTo(0,-20);k.lineTo(7,-4);k.lineTo(18,-4);k.lineTo(9,6);k.lineTo(13,20);k.lineTo(0,12);k.lineTo(-13,20);k.lineTo(-9,6);k.lineTo(-18,-4);k.lineTo(-7,-4);k.closePath();k.fill();
  star203(k,-18,-18,8,'#ffffff',.92);
  k.restore();return true;
 }
 if(key==='gel'){
  k.save();k.translate(64,70);
  k.fillStyle='rgba(60,160,255,.28)';k.beginPath();k.ellipse(0,30,36,10,0,0,7);k.fill();
  const g=k.createRadialGradient(-10,-10,4,0,6,42);g.addColorStop(0,'#e8f8ff');g.addColorStop(.38,'#56c2ff');g.addColorStop(.78,'#206ce0');g.addColorStop(1,'#0e2e78');
  k.fillStyle=g;k.strokeStyle='#0c2254';k.lineWidth=2.6;
  k.beginPath();k.moveTo(-36,24);k.bezierCurveTo(-40,-8,-16,-36,0,-36);k.bezierCurveTo(16,-36,40,-8,36,24);k.quadraticCurveTo(0,36,-36,24);k.closePath();k.fill();k.stroke();
  k.fillStyle='rgba(255,255,255,.78)';k.beginPath();k.ellipse(-14,-10,10,5.5,-.55,0,7);k.fill();
  k.restore();return true;
 }
 if(key==='scroll'){
  k.save();k.translate(64,64);
  const pg=k.createLinearGradient(-32,0,32,0);pg.addColorStop(0,'#c6ad7a');pg.addColorStop(.5,'#f7ebd0');pg.addColorStop(1,'#b89c68');
  k.fillStyle=pg;k.strokeStyle='#3a2610';k.lineWidth=2.4;k.fillRect(-30,-30,60,60);k.strokeRect(-30,-30,60,60);
  for(const y of [-30,30]){
   const rg=k.createLinearGradient(0,y-8,0,y+8);rg.addColorStop(0,'#f2dfaa');rg.addColorStop(.5,'#c89c54');rg.addColorStop(1,'#6a4618');
   k.fillStyle=rg;k.beginPath();if(k.roundRect)k.roundRect(-38,y-7,76,14,7);else k.rect(-38,y-7,76,14);k.fill();k.stroke();
  }
  k.strokeStyle='#8848f2';k.lineWidth=2.4;k.beginPath();k.arc(0,0,16,0,7);k.stroke();
  k.beginPath();for(let i=0;i<3;i++){const a=i*2.094-1.57;k[i?'lineTo':'moveTo'](Math.cos(a)*15,Math.sin(a)*15)}k.closePath();k.stroke();
  k.fillStyle='#c42824';k.beginPath();k.arc(0,30,7.5,0,7);k.fill();k.stroke();
  star203(k,0,0,6,'#e8c8ff',.9);
  k.restore();return true;
 }
 if(key==='phoenix'){
  k.save();k.translate(64,64);k.rotate(-.65);
  const fg=k.createLinearGradient(0,-48,0,42);fg.addColorStop(0,'#fff8c4');fg.addColorStop(.3,'#ffba38');fg.addColorStop(.72,'#e8381c');fg.addColorStop(1,'#6e1010');
  k.fillStyle=fg;k.strokeStyle='#3a0a06';k.lineWidth=2.2;
  k.beginPath();k.moveTo(0,-50);k.bezierCurveTo(28,-24,24,20,0,40);k.bezierCurveTo(-24,20,-28,-24,0,-50);k.fill();k.stroke();
  k.strokeStyle='#fff6cc';k.lineWidth=3;k.beginPath();k.moveTo(0,-44);k.lineTo(0,50);k.stroke();
  k.strokeStyle='rgba(255,245,190,.55)';k.lineWidth=1.4;
  for(let y=-28;y<=22;y+=10){k.beginPath();k.moveTo(0,y);k.lineTo(14,y-8);k.moveTo(0,y);k.lineTo(-14,y-8);k.stroke()}
  star203(k,0,-28,8,'#fff8c8',.95);
  k.restore();return true;
 }
 if(key==='apple'){
  k.save();k.translate(64,68);
  const g=k.createRadialGradient(-12,-14,4,0,2,42);g.addColorStop(0,'#ff9684');g.addColorStop(.45,'#df2824');g.addColorStop(1,'#680c0e');
  k.fillStyle=g;k.strokeStyle='#2c0608';k.lineWidth=2.6;
  k.beginPath();k.moveTo(0,-22);k.bezierCurveTo(-22,-36,-44,-14,-36,12);k.bezierCurveTo(-30,36,-8,42,0,34);k.bezierCurveTo(8,42,30,36,36,12);k.bezierCurveTo(44,-14,22,-36,0,-22);k.fill();k.stroke();
  k.fillStyle='rgba(255,255,255,.68)';k.beginPath();k.ellipse(-15,-8,7,12,-.35,0,7);k.fill();
  k.strokeStyle='#5a3418';k.lineWidth=4.5;k.beginPath();k.moveTo(0,-22);k.quadraticCurveTo(4,-36,8,-42);k.stroke();
  k.fillStyle='#46b43a';k.strokeStyle='#184612';k.lineWidth=2;k.beginPath();k.ellipse(18,-36,13,6.5,-.4,0,7);k.fill();k.stroke();
  k.restore();return true;
 }
 if(key==='bread'){
  k.save();k.translate(64,70);
  const g=k.createRadialGradient(-12,-12,6,0,4,46);g.addColorStop(0,'#fae0a6');g.addColorStop(.5,'#d69040');g.addColorStop(1,'#6e3a10');
  k.fillStyle=g;k.strokeStyle='#2c1406';k.lineWidth=2.6;
  k.beginPath();k.ellipse(0,4,44,24,0,0,7);k.fill();k.stroke();
  k.strokeStyle='#5a2c0c';k.lineWidth=3.2;
  for(const x of [-20,-4,12]){k.beginPath();k.moveTo(x,-14);k.quadraticCurveTo(x+6,0,x+10,12);k.stroke()}
  k.restore();return true;
 }
 if(key==='soup'){
  k.save();k.translate(64,72);
  const bg=k.createLinearGradient(0,-6,0,34);bg.addColorStop(0,'#c69e66');bg.addColorStop(1,'#6a4822');
  k.fillStyle=bg;k.strokeStyle='#281808';k.lineWidth=2.6;
  k.beginPath();k.moveTo(-40,-4);k.lineTo(40,-4);k.quadraticCurveTo(36,34,0,34);k.quadraticCurveTo(-36,34,-40,-4);k.closePath();k.fill();k.stroke();
  k.fillStyle='#df9438';k.beginPath();k.ellipse(0,-4,40,12,0,0,7);k.fill();k.stroke();
  k.fillStyle='#54b848';for(const [x,y] of [[-14,-5],[8,-2],[18,-6],[-4,-8]]){k.beginPath();k.arc(x,y,3.5,0,7);k.fill()}
  k.strokeStyle='rgba(255,255,255,.58)';k.lineWidth=3;
  for(const x of [-16,0,16]){k.beginPath();k.moveTo(x,-18);k.quadraticCurveTo(x+8,-30,x,-42);k.stroke()}
  k.restore();return true;
 }
 if(key==='coal'){
  k.save();k.translate(64,68);
  for(const [x,y,s,r] of [[-18,10,22,.2],[14,6,26,-.2],[-4,-12,20,.4],[22,22,18,.5]]){
   k.save();k.translate(x,y);k.rotate(r);
   const g=k.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'#525662');g.addColorStop(.5,'#20222a');g.addColorStop(1,'#0a0a0e');
   k.fillStyle=g;k.strokeStyle='#050508';k.lineWidth=2.2;
   k.beginPath();k.moveTo(-s*.9,s*.3);k.lineTo(-s*.5,-s*.8);k.lineTo(s*.3,-s*.9);k.lineTo(s*.95,-s*.1);k.lineTo(s*.65,s*.8);k.lineTo(-s*.2,s*.9);k.closePath();k.fill();k.stroke();
   k.strokeStyle='rgba(255,110,36,.72)';k.lineWidth=1.8;k.beginPath();k.moveTo(-s*.2,0);k.lineTo(s*.35,s*.25);k.stroke();
   k.restore();
  }
  k.restore();return true;
 }
 if(key==='estone'||key==='ess'||key==='essf'){
  k.save();k.translate(64,66);
  const pal=key==='estone'?['#fff0ff','#c86eff','#4e168a']:key==='essf'?['#fff4cc','#ff8e28','#881808']:['#e8f8ff','#58c8ff','#14429a'];
  k.fillStyle='rgba(0,0,0,.3)';k.beginPath();k.ellipse(0,36,28,9,0,0,7);k.fill();
  facetGem203(k,0,0,30,38,pal[0],pal[1],pal[2]);
  star203(k,-10,-14,8,'#ffffff',.95);
  k.restore();return true;
 }
 if(key==='bless'){
  k.save();k.translate(64,64);
  const g=k.createRadialGradient(-8,-10,4,0,0,40);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#ffe274');g.addColorStop(1,'#96540a');
  k.fillStyle=g;k.strokeStyle='#2c1604';k.lineWidth=2.6;
  k.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?24:40;k[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}k.closePath();k.fill();k.stroke();
  facetGem203(k,0,0,12,15,'#ffffff','#ff5a6e','#7a0c24');
  star203(k,0,-24,7,'#ffffff',.95);
  k.restore();return true;
 }
 if(key==='whet'){
  k.save();k.translate(64,70);k.rotate(-.25);
  const g=k.createLinearGradient(-44,-14,44,18);g.addColorStop(0,'#d4dce6');g.addColorStop(.5,'#8692a2');g.addColorStop(1,'#38404e');
  k.fillStyle=g;k.strokeStyle='#141820';k.lineWidth=2.4;
  k.beginPath();k.moveTo(-44,6);k.lineTo(-26,-16);k.lineTo(44,-10);k.lineTo(28,14);k.closePath();k.fill();k.stroke();
  k.fillStyle='#525c6c';k.beginPath();k.moveTo(-44,6);k.lineTo(28,14);k.lineTo(28,24);k.lineTo(-44,16);k.closePath();k.fill();k.stroke();
  star203(k,10,-8,6,'#ffffff',.88);
  k.restore();return true;
 }
 if(key==='dgkey'){
  k.save();k.translate(64,64);k.rotate(Math.PI*.24);
  const g=k.createLinearGradient(-20,-50,20,50);g.addColorStop(0,'#fff8c8');g.addColorStop(.45,'#e8b236');g.addColorStop(1,'#6a3c08');
  k.fillStyle=g;k.strokeStyle='#221204';k.lineWidth=2.4;
  k.beginPath();k.arc(0,-30,18,0,7);k.fill();k.stroke();
  k.fillStyle='#16101c';k.beginPath();k.arc(0,-30,8,0,7);k.fill();k.stroke();
  k.fillStyle=g;k.fillRect(-4.5,-14,9,58);k.strokeRect(-4.5,-14,9,58);
  k.fillRect(4.5,24,14,7);k.strokeRect(4.5,24,14,7);
  k.fillRect(4.5,35,10,7);k.strokeRect(4.5,35,10,7);
  facetGem203(k,0,-30,5,6,'#fff0ff','#c858ff','#461078');
  star203(k,-10,-40,6,'#ffffff',.9);
  k.restore();return true;
 }
 if(key==='rshard'||/^r_[a-z]+\d+$/.test(key)){
  k.save();k.translate(64,66);
  const rm={fire:['#ffaa54','#ff441c'],ice:['#b8f6ff','#28a4f0'],bolt:['#fff494','#e8b820'],wind:['#b4ffd8','#2ec474'],earth:['#e4c288','#9a6428'],dark:['#eab4ff','#8a3cf0'],light:['#ffffff','#ffd84a']};
  const m=key.match(/^r_([a-z]+)/),rc=(m&&rm[m[1]])||['#d8c2ff','#8848f2'];
  const sg=k.createLinearGradient(-32,-38,34,40);sg.addColorStop(0,'#6e7486');sg.addColorStop(.5,'#3c4150');sg.addColorStop(1,'#181a24');
  k.fillStyle=sg;k.strokeStyle='#0c0e16';k.lineWidth=2.6;
  k.beginPath();k.moveTo(0,-42);k.lineTo(30,-22);k.lineTo(34,18);k.lineTo(0,42);k.lineTo(-34,18);k.lineTo(-30,-22);k.closePath();k.fill();k.stroke();
  /* Glowing carved rune glyph */
  k.strokeStyle=rc[1];k.lineWidth=6.5;k.beginPath();k.moveTo(0,-24);k.lineTo(0,24);k.moveTo(-14,-10);k.lineTo(0,-24);k.lineTo(14,-10);k.moveTo(-12,8);k.lineTo(12,-4);k.stroke();
  k.strokeStyle=rc[0];k.lineWidth=2.6;k.stroke();
  star203(k,0,-16,6.5,'#ffffff',.9);
  k.restore();return true;
 }
 if(key==='egg92'){
  k.save();k.translate(64,68);
  const eg=k.createRadialGradient(-10,-16,4,0,4,42);eg.addColorStop(0,'#fff4e0');eg.addColorStop(.45,'#f4a45a');eg.addColorStop(.82,'#b8442c');eg.addColorStop(1,'#4a1418');
  k.fillStyle=eg;k.strokeStyle='#240a0c';k.lineWidth=2.6;
  k.beginPath();k.moveTo(0,-42);k.bezierCurveTo(28,-34,36,8,28,28);k.quadraticCurveTo(0,44,-28,28);k.bezierCurveTo(-36,8,-28,-34,0,-42);k.fill();k.stroke();
  k.fillStyle='rgba(255,232,140,.55)';for(const [x,y,r] of [[-12,-6,6],[12,6,7],[-4,18,5],[10,-18,4.5]]){k.beginPath();k.arc(x,y,r,0,7);k.fill()}
  star203(k,-12,-22,6.5,'#ffffff',.9);
  k.restore();return true;
 }
 return false;
}

function renderItem203(key){
 if(ICON203.itemCache[key])return ICON203.itemCache[key];
 const S=128,c=document.createElement('canvas');c.width=c.height=S;
 const k=c.getContext('2d');k.lineCap='round';k.lineJoin='round';
 if(key.startsWith('item:')){
  const id=key.slice(5),it=typeof ITEMS!=='undefined'&&ITEMS[id];
  if(!it)return null;
  const t=it.tier|0,M=mat203(t),cls=it.cls||'';
  studioBg203(k,S,M.glow,t);
  if(cls==='ninja')drawKatana203(k,M,t);
  else if(cls==='dragoon')drawSpear203(k,M,t);
  else if(cls==='necro')drawScythe203(k,M,t);
  else if(cls==='sniper')drawRifle203(k,M,t);
  else if(cls==='monk')drawKnuckle203(k,M,t);
  else if(it.kind==='staff'||cls==='mage'||cls==='cleric'||cls==='summoner')drawStaff203(k,M,t,cls);
  else if(it.kind==='bow'||cls==='archer')drawBow203(k,M,t,cls);
  else if(it.kind==='sword')drawSword203(k,M,t,cls);
  else if(it.kind==='axe')drawAxe203(k,M,t);
  else if(it.kind==='pick')drawPick203(k,M,t);
  else if(it.kind==='helm')drawHelm203(k,M,t);
  else if(it.kind==='chest')drawChest203(k,M,t);
  else if(it.kind==='pants')drawPants203(k,M);
  else if(it.kind==='arm')drawArm203(k,M);
  else if(it.kind==='neck')drawNeck203(k,M,t);
  else if(it.kind==='ring')drawRing203(k,M,t);
  else return null;
  /* Class emblem badge in bottom-right for class weapons */
  if(cls&&typeof CLS!=='undefined'&&CLS[cls]){
   k.fillStyle='rgba(10,8,20,.88)';k.strokeStyle=M.hi;k.lineWidth=2;
   k.beginPath();k.arc(106,106,15,0,7);k.fill();k.stroke();
   k.font='16px "Noto Color Emoji","Apple Color Emoji",sans-serif';k.textAlign='center';k.textBaseline='middle';
   k.fillText(CLS[cls].e,106,107);
  }
  return ICON203.itemCache[key]=c.toDataURL();
 }
 if(key.startsWith('mat:')){
  const mk=key.slice(4);
  const glowMap={hpp:'255,80,115',mpp:'70,190,255',ore:'100,224,255',ingAu:'255,204,72',ingDm:'100,224,255',phoenix:'255,148,54',scroll:'178,120,255',coin:'255,214,74',estone:'200,110,255',bless:'255,220,90',dgkey:'255,200,72',egg92:'255,164,86'}[mk]||'180,195,220';
  studioBg203(k,S,glowMap,3);
  if(drawMaterial203(k,mk))return ICON203.itemCache[key]=c.toDataURL();
  /* Polished fallback for remaining custom materials (bones, herbs, dishes, etc.) */
  if(typeof matIcon==='function'){
   const base=matIcon(mk);
   if(base){k.imageSmoothingEnabled=true;k.imageSmoothingQuality='high';k.drawImage(base,14,14,100,100);return ICON203.itemCache[key]=c.toDataURL()}
  }
 }
 return null;
}

/* Hook iconURL cleanly so Bag, Shop, Craft, Quickbar, Character Sheet & ground drops get realistic 128px icons */
if(typeof iconURL==='function'){
 const _iu203=iconURL;
 iconURL=function(key){
  if(typeof key==='string'){
   const k2=key.startsWith('item:')||key.startsWith('mat:')?key:'mat:'+key;
   try{
    const url=renderItem203(k2);
    if(url)return IURL[key]=url;
   }catch(e){}
  }
  return _iu203.apply(this,arguments);
 };
 window.iconURL=iconURL;
 /* Clear old cached icon URLs and upgrade pre-built DROPIMG sprites */
 try{for(const k in IURL)delete IURL[k]}catch(e){}
 try{if(typeof DROPIMG==='object')for(const k in DROPIMG){if(DROPIMG[k]){const u=iconURL('mat:'+k);if(u)DROPIMG[k].src=u}}}catch(e){}
}

/* ---------- 4. Realistic 128px Painted Skill Medallions (All 90 Skills!) ---------- */
function skTheme203(name){
 const s=String(name||'');
 if(/ไฟ|เพลิง|อุกกาบาต|มังกร|ระเบิด|โลกันตร์|ULT_mage|ULT_dragoon/.test(s))return {a:'#6e1a0c',b:'#1a0606',rgb:'255,132,48',gem:'#ff6432',el:'fire'};
 if(/น้ำแข็ง|เหมันต์|คุกน้ำแข็ง/.test(s))return {a:'#124a78',b:'#061428',rgb:'120,230,255',gem:'#7ceeff',el:'ice'};
 if(/สายฟ้า|เรลกัน|ผ่าฟ้า|วาปสายฟ้า/.test(s))return {a:'#1b3b82',b:'#081028',rgb:'110,205,255',gem:'#78d4ff',el:'thunder'};
 if(/เยียวยา|รักษา|สวรรค์|ศักดิ์สิทธิ์|อวยพร|ปราการเทพ|เทวทูต|ชำระ|ระฆัง|ULT_paladin|ULT_cleric|ULT_none/.test(s))return {a:'#5e4410',b:'#181006',rgb:'255,224,110',gem:'#ffe066',el:'holy'};
 if(/เงา|นินจา|ดาวกระจาย|โลหิต|ULT_ninja/.test(s))return {a:'#4e143e',b:'#140616',rgb:'235,88,210',gem:'#e858c8',el:'shadow'};
 if(/โครงกระดูก|มรณะ|วิญญาณ|คำสาป|กระดูก|ค้างคาว|ULT_necro/.test(s))return {a:'#124234',b:'#061412',rgb:'90,255,176',gem:'#54f5a8',el:'necro'};
 if(/ธนู|ยิง|กระสุน|ซุ่ม|กับดัก|หมาป่า|เหยี่ยว|ป่า|ราชสีห์|เต่า|นาคราช|แตร|ULT_archer|ULT_sniper|ULT_summoner/.test(s))return {a:'#18482c',b:'#081810',rgb:'130,235,120',gem:'#76e86c',el:'nature'};
 if(/หมัด|ฝ่ามือ|อรหันต์|วัชระ|เมฆา|ULT_monk/.test(s))return {a:'#663a10',b:'#1c0e06',rgb:'255,196,86',gem:'#ffbe44',el:'chi'};
 return {a:'#1c3e72',b:'#081224',rgb:'120,200,255',gem:'#6cc4ff',el:'steel'};
}

function paintSkillArt203(k,name,th){
 const S=128,cx=64,cy=64;
 const bg=k.createRadialGradient(cx,cy-6,6,cx,cy,56);
 bg.addColorStop(0,th.a);bg.addColorStop(.72,th.b);bg.addColorStop(1,'#05040a');
 k.fillStyle=bg;k.fillRect(0,0,S,S);
 const au=k.createRadialGradient(cx,cy,4,cx,cy,46);
 au.addColorStop(0,'rgba('+th.rgb+',.48)');au.addColorStop(.55,'rgba('+th.rgb+',.12)');au.addColorStop(1,'rgba('+th.rgb+',0)');
 k.fillStyle=au;k.fillRect(0,0,S,S);

 const s=String(name||'');
 const crescent=(r,a0,a1,w,col,core)=>{
  k.save();k.translate(cx,cy);
  const N=18,out=[],inn=[];
  for(let i=0;i<=N;i++){
   const t=i/N,a=a0+(a1-a0)*t,thk=w*Math.pow(t,.7)*Math.sin(t*Math.PI*.96+.08);
   out.push([Math.cos(a)*(r+thk*.55),Math.sin(a)*(r+thk*.55)]);
   inn.push([Math.cos(a)*(r-thk*.75),Math.sin(a)*(r-thk*.75)]);
  }
  k.beginPath();k.moveTo(out[0][0],out[0][1]);
  for(let i=1;i<=N;i++)k.lineTo(out[i][0],out[i][1]);
  for(let i=N;i>=0;i--)k.lineTo(inn[i][0],inn[i][1]);
  k.closePath();k.fillStyle=col;k.fill();
  if(core){k.strokeStyle=core;k.lineWidth=2.4;k.beginPath();for(let i=3;i<=N;i++)k[i===3?'moveTo':'lineTo'](out[i][0],out[i][1]);k.stroke()}
  k.restore();
 };

 /* 1. Fireball / Meteor Storm / Cataclysm ULT Mage */
 if(/ลูกไฟ|อุกกาบาต|ULT_mage/.test(s)){
  k.save();k.translate(cx,cy);
  if(/พายุอุกกาบาต/.test(s)){
   /* 3 streaking fiery meteors raining across the sky */
   for(const [mx,my,r] of [[-18,-16,11],[14,-12,13],[2,18,16]]){
    k.fillStyle='rgba(255,110,24,.5)';
    k.beginPath();k.moveTo(mx-r*2.4,my-r*2.1);k.lineTo(mx+r*.4,my-r*.5);k.lineTo(mx-r*.5,my+r*.5);k.closePath();k.fill();
    const mg=k.createRadialGradient(mx,my,1,mx,my,r);
    mg.addColorStop(0,'#ffffff');mg.addColorStop(.4,'#ffd864');mg.addColorStop(.8,'#e84414');mg.addColorStop(1,'#4a0a06');
    k.fillStyle=mg;k.beginPath();k.arc(mx,my,r,0,7);k.fill();
   }
   star203(k,4,18,9,'#fff8d0',.95);k.restore();return;
  }
  if(/ULT_mage/.test(s)){
   /* Arcane golden star-circle + colossal cataclysm meteor */
   k.strokeStyle='rgba(255,214,96,.72)';k.lineWidth=2.2;
   k.beginPath();k.arc(0,0,38,0,7);k.stroke();
   k.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;k[i?'lineTo':'moveTo'](Math.cos(a)*36,Math.sin(a)*36)}k.closePath();k.stroke();
  }
  k.fillStyle='rgba(255,96,24,.48)';
  k.beginPath();k.moveTo(-40,-36);k.quadraticCurveTo(-8,-24,22,4);k.lineTo(4,24);k.quadraticCurveTo(-24,-6,-40,-36);k.fill();
  k.fillStyle='rgba(255,196,64,.66)';
  k.beginPath();k.moveTo(-28,-26);k.quadraticCurveTo(-2,-14,18,6);k.lineTo(8,18);k.quadraticCurveTo(-14,0,-28,-26);k.fill();
  const fg=k.createRadialGradient(6,6,2,8,8,23);
  fg.addColorStop(0,'#ffffff');fg.addColorStop(.32,'#ffe478');fg.addColorStop(.68,'#ff5a18');fg.addColorStop(1,'#6a0c08');
  k.fillStyle=fg;k.beginPath();k.arc(8,8,21,0,7);k.fill();
  if(/ULT_mage/.test(s)){
   k.fillStyle='#2a100c';k.beginPath();k.arc(8,8,12,0,7);k.fill();
   k.strokeStyle='#ffc248';k.lineWidth=2.2;k.beginPath();k.moveTo(2,2);k.lineTo(14,14);k.moveTo(14,2);k.lineTo(3,13);k.stroke();
  }
  star203(k,10,10,10,'#fff8d0',.95);star203(k,-18,-16,5,'#ffd478',.85);
  k.restore();return;
 }
 /* 2a. Summon Fire Spirit (Distinct luminous flame elemental) */
 if(/ภูตไฟ/.test(s)){
  k.save();k.translate(cx,cy+6);
  const fg=k.createRadialGradient(0,-4,4,0,0,38);
  fg.addColorStop(0,'#ffffff');fg.addColorStop(.3,'#ffdf68');fg.addColorStop(.7,'#ff5a16');fg.addColorStop(1,'rgba(120,16,8,0)');
  k.fillStyle=fg;
  k.beginPath();k.moveTo(0,-46);k.bezierCurveTo(22,-22,34,0,26,22);k.quadraticCurveTo(0,36,-26,22);k.bezierCurveTo(-34,0,-22,-22,0,-46);k.fill();
  const core=k.createRadialGradient(0,2,2,0,4,22);core.addColorStop(0,'#fffce0');core.addColorStop(.55,'#ffa428');core.addColorStop(1,'#c82410');
  k.fillStyle=core;k.beginPath();k.moveTo(0,-28);k.bezierCurveTo(16,-8,22,10,14,20);k.quadraticCurveTo(0,28,-14,20);k.bezierCurveTo(-22,10,-16,-8,0,-28);k.fill();
  /* Glowing spirit eyes */
  k.fillStyle='#ffffff';k.beginPath();k.ellipse(-8,2,4.5,6,-.15,0,7);k.ellipse(8,2,4.5,6,.15,0,7);k.fill();
  star203(k,-24,-18,5.5,'#ffe890',.9);star203(k,24,-12,4.5,'#ffd068',.85);
  k.restore();return;
 }
 /* 2b. Flame Ring */
 if(/วงแหวนเพลิง/.test(s)){
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5;
   k.save();k.translate(cx+Math.cos(a)*28,cy+Math.sin(a)*28);k.rotate(a+Math.PI/2);
   k.fillStyle=i%2?'#ff6818':'#ffc23a';
   k.beginPath();k.moveTo(0,-14);k.quadraticCurveTo(8,0,0,10);k.quadraticCurveTo(-8,0,0,-14);k.fill();
   k.restore();
  }
  crescent(28,-2.4,2.8,10,'rgba(255,140,36,.72)','#fff2a8');
  star203(k,cx,cy,10,'#fff4b8',.95);return;
 }
 /* 3. Heavenly X-Slash (check BEFORE generic Holy/สวรรค์!) */
 if(/กากบาท/.test(s)){
  k.save();k.translate(cx,cy);
  for(const a of [-Math.PI/4,Math.PI/4]){
   k.save();k.rotate(a);
   const sg=k.createLinearGradient(0,-44,0,44);sg.addColorStop(0,'rgba(255,244,180,0)');sg.addColorStop(.5,'#ffdc60');sg.addColorStop(1,'rgba(255,244,180,0)');
   k.fillStyle=sg;k.beginPath();k.ellipse(0,0,10,44,0,0,7);k.fill();
   k.fillStyle='#ffffff';k.beginPath();k.ellipse(0,0,3.8,39,0,0,7);k.fill();
   k.restore();
  }
  star203(k,0,0,14,'#ffffff',.98);
  star203(k,-24,-24,5,'#fff4b0',.85);star203(k,24,24,5,'#fff4b0',.85);
  k.restore();return;
 }
 /* 4. Healing / Holy Light / Angel Wings / Cross */
 if(/เยียวยา|รักษา|อวยพร|เทวทูต|ชำระ|สวรรค์|ศักดิ์สิทธิ์|ปราการเทพ|ระฆัง|ULT_paladin|ULT_cleric|ULT_none/.test(s)){
  k.save();k.translate(cx,cy);
  k.strokeStyle='rgba(255,240,165,.34)';k.lineWidth=4;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;k.beginPath();k.moveTo(Math.cos(a)*12,Math.sin(a)*12);k.lineTo(Math.cos(a)*44,Math.sin(a)*44);k.stroke()}
  for(const sd of [-1,1]){
   const wg=k.createLinearGradient(0,-20,sd*42,16);wg.addColorStop(0,'#fff8d0');wg.addColorStop(.5,'#f4c44e');wg.addColorStop(1,'#8a5410');
   k.fillStyle=wg;k.strokeStyle='#2c1804';k.lineWidth=1.8;
   k.beginPath();k.moveTo(sd*8,6);k.bezierCurveTo(sd*24,-24,sd*44,-22,sd*42,-4);k.bezierCurveTo(sd*38,8,sd*24,18,sd*10,16);k.closePath();k.fill();k.stroke();
  }
  const cg=k.createLinearGradient(-14,-28,14,28);cg.addColorStop(0,'#ffffff');cg.addColorStop(.45,/เยียวยา|รักษา/.test(s)?'#8affaa':'#ffe888');cg.addColorStop(1,/เยียวยา|รักษา/.test(s)?'#1c9448':'#b07014');
  k.fillStyle=cg;k.strokeStyle='#181408';k.lineWidth=2.4;
  k.beginPath();k.moveTo(-7,-28);k.lineTo(7,-28);k.lineTo(7,-7);k.lineTo(26,-7);k.lineTo(26,7);k.lineTo(7,7);k.lineTo(7,28);k.lineTo(-7,28);k.lineTo(-7,7);k.lineTo(-26,7);k.lineTo(-26,-7);k.lineTo(-7,-7);k.closePath();k.fill();k.stroke();
  star203(k,0,0,10,'#ffffff',.96);
  k.restore();return;
 }
 /* 5. Summon Stone Golem (Sculpted ancient rune-eyed titan bust) */
 if(/โกเลม/.test(s)){
  k.save();k.translate(cx,cy+4);
  const gg=k.createLinearGradient(-34,-34,34,34);gg.addColorStop(0,'#b8c0cc');gg.addColorStop(.5,'#6b7382');gg.addColorStop(1,'#2a2e38');
  k.fillStyle=gg;k.strokeStyle='#10121a';k.lineWidth=2.6;
  k.beginPath();k.moveTo(-34,30);k.lineTo(-38,-6);k.lineTo(-22,-32);k.lineTo(22,-32);k.lineTo(38,-6);k.lineTo(34,30);k.closePath();k.fill();k.stroke();
  /* Glowing cyan rune eyes & brow crack */
  k.strokeStyle='#121620';k.lineWidth=2.2;k.beginPath();k.moveTo(-8,-32);k.lineTo(0,-14);k.lineTo(10,-22);k.stroke();
  k.fillStyle='#68f0ff';k.beginPath();k.ellipse(-12,-8,6,4,-.1,0,7);k.ellipse(12,-8,6,4,.1,0,7);k.fill();
  k.fillStyle='#ffffff';k.beginPath();k.arc(-12,-8,2.2,0,7);k.arc(12,-8,2.2,0,7);k.fill();
  k.strokeStyle='#68f0ff';k.lineWidth=2.2;k.beginPath();k.moveTo(-14,12);k.lineTo(14,12);k.moveTo(0,6);k.lineTo(0,22);k.stroke();
  star203(k,-12,-8,5,'#c8fbff',.9);star203(k,12,-8,5,'#c8fbff',.9);
  k.restore();return;
 }
 /* 6. Summon Falcon / Hawk (Soaring golden battle falcon) */
 if(/เหยี่ยว/.test(s)){
  k.save();k.translate(cx,cy+2);
  const wg=k.createLinearGradient(0,-28,0,28);wg.addColorStop(0,'#fff0b4');wg.addColorStop(.5,'#d48628');wg.addColorStop(1,'#582a0a');
  k.fillStyle=wg;k.strokeStyle='#1c0c04';k.lineWidth=2.2;
  /* Spread wings */
  for(const sd of [-1,1]){
   k.beginPath();k.moveTo(0,-4);k.bezierCurveTo(sd*16,-30,sd*42,-28,sd*44,-8);k.bezierCurveTo(sd*36,8,sd*22,12,sd*6,12);k.closePath();k.fill();k.stroke();
  }
  /* Sculpted falcon head & hooked golden beak */
  k.fillStyle='#f8e4b0';k.beginPath();k.arc(0,-6,13,0,7);k.fill();k.stroke();
  k.fillStyle='#f4b828';k.beginPath();k.moveTo(-5,-2);k.lineTo(5,-2);k.lineTo(0,12);k.closePath();k.fill();k.stroke();
  k.fillStyle='#140a04';k.beginPath();k.arc(-5,-8,2.2,0,7);k.arc(5,-8,2.2,0,7);k.fill();
  star203(k,0,-24,7,'#fff6c8',.9);
  k.restore();return;
 }
 /* 7. Sword Skills: Ground Stomp / Triple Slash / Cyclone / Spirit Orbit / Lightning / ULT Rain */
 if(/ดาบ|ฟัน|กระทืบ|ปราการเหล็ก|ULT_sword/.test(s)){
  if(/ULT_sword/.test(s)){
   /* Skyfall Rain of 5 Golden Greatswords */
   k.save();k.translate(cx,cy);
   k.strokeStyle='rgba(255,232,140,.42)';k.lineWidth=4;
   for(const sx of [-28,-14,0,14,28]){k.beginPath();k.moveTo(sx,-44);k.lineTo(sx,42);k.stroke()}
   for(const [sx,sy,sc] of [[-24,-10,.42],[24,-12,.42],[-13,4,.5],[13,2,.5],[0,8,.62]]){
    k.save();k.translate(sx,sy);k.rotate(Math.PI*.75);k.scale(sc,sc);k.translate(-64,-64);drawSword203(k,mat203(4),4,'sword');k.restore();
   }
   star203(k,0,-18,11,'#ffffff',.96);k.restore();return;
  }
  if(/ใบดาบวิญญาณ/.test(s)){
   /* 4 Spectral Jade-Cyan Phantom Blades Orbiting a Spirit Core */
   k.save();k.translate(cx,cy);
   k.strokeStyle='rgba(100,255,200,.72)';k.lineWidth=2.6;k.beginPath();k.arc(0,0,30,0,7);k.stroke();
   for(let i=0;i<4;i++){
    k.save();k.rotate(i*Math.PI/2+.3);k.translate(0,-30);k.rotate(Math.PI/2);
    k.fillStyle='#a8ffe8';k.strokeStyle='#0d4a3c';k.lineWidth=1.8;
    k.beginPath();k.moveTo(16,0);k.lineTo(-10,-5);k.lineTo(-16,0);k.lineTo(-10,5);k.closePath();k.fill();k.stroke();
    k.restore();
   }
   const cg=k.createRadialGradient(0,0,2,0,0,14);cg.addColorStop(0,'#ffffff');cg.addColorStop(.5,'#54f8c4');cg.addColorStop(1,'#0d4a3c');
   k.fillStyle=cg;k.beginPath();k.arc(0,0,12,0,7);k.fill();
   star203(k,0,0,9,'#ffffff',.95);k.restore();return;
  }
  if(/ดาบสามจังหวะ/.test(s)){
   /* Triple Layered Dynamic Crescent Waves */
   crescent(36,-2.7,.3,13,'rgba(80,165,255,.78)','#d8f4ff');
   crescent(26,-2.1,.8,12,'rgba(140,220,255,.88)','#ffffff');
   crescent(16,-1.6,1.2,10,'rgba(255,244,180,.92)','#ffffff');
   star203(k,84,48,10,'#ffffff',.96);return;
  }
  if(/กระทืบ/.test(s)){
   /* Vertical Earth-Shattering Impact + Glowing Lava Cracks + Flying Rocks */
   k.save();k.translate(cx,cy+12);
   k.strokeStyle='#ffaa36';k.lineWidth=3.6;k.beginPath();k.ellipse(0,12,38,13,0,0,7);k.stroke();
   k.strokeStyle='#ff6818';k.lineWidth=2.6;
   for(const a of [-2.4,-1.7,-.8,-.2,2.6,.5]){k.beginPath();k.moveTo(0,12);k.lineTo(Math.cos(a)*35,12+Math.sin(a)*14);k.stroke()}
   for(const [rx,ry,rs] of [[-24,-10,6],[24,-14,7],[-14,-24,5],[18,-26,5]]){k.fillStyle='#8c7c6e';k.strokeStyle='#1c1410';k.lineWidth=1.6;k.fillRect(rx,ry,rs,rs);k.strokeRect(rx,ry,rs,rs)}
   k.save();k.translate(0,-14);k.rotate(Math.PI*.75);k.scale(.65,.65);k.translate(-64,-64);drawSword203(k,mat203(4),4,'sword');k.restore();
   star203(k,0,10,11,'#fff4b8',.96);k.restore();return;
  }
  if(/พายุ|หมุน|วน/.test(s)){
   /* Swirling 360° Dual Cyclone Blades */
   crescent(34,-2.8,.8,14,'rgba(80,175,255,.88)','#ffffff');
   crescent(34,.4,3.9,14,'rgba(170,228,255,.88)','#ffffff');
   crescent(19,-1.2,2.4,9,'rgba(255,255,255,.78)','#ffffff');
   star203(k,cx,cy,10,'#ffffff',.96);return;
  }
  crescent(33,-2.5,.7,15,'rgba('+th.rgb+',.92)','#ffffff');
  k.save();k.translate(cx,cy);k.scale(.78,.78);k.translate(-64,-64);drawSword203(k,mat203(/ผ่าฟ้า/.test(s)?4:3),4,'sword');k.restore();
  if(/สายฟ้า|ผ่าฟ้า/.test(s)){
   k.strokeStyle='#8ce4ff';k.lineWidth=5.5;k.beginPath();k.moveTo(40,20);k.lineTo(64,54);k.lineTo(50,60);k.lineTo(84,106);k.stroke();
   k.strokeStyle='#ffffff';k.lineWidth=2.6;k.stroke();
  }
  star203(k,80,44,9,'#ffffff',.95);return;
 }
 /* 8. Ninja / Shuriken / Shadow */
 if(/ดาวกระจาย|เงา|ULT_ninja/.test(s)){
  crescent(34,-2.4,1.2,13,'rgba(225,70,210,.82)','#ffd8ff');
  k.save();k.translate(cx,cy);k.rotate(.35);
  const sg=k.createRadialGradient(0,0,4,0,0,34);sg.addColorStop(0,'#ffffff');sg.addColorStop(.5,'#b8c6e4');sg.addColorStop(1,'#2c324a');
  k.fillStyle=sg;k.strokeStyle='#120a1c';k.lineWidth=2.2;
  k.beginPath();
  for(let i=0;i<4;i++){const a=i*Math.PI/2;k.lineTo(Math.cos(a)*36,Math.sin(a)*36);k.lineTo(Math.cos(a+.45)*12,Math.sin(a+.45)*12)}
  k.closePath();k.fill();k.stroke();
  k.fillStyle='#1c0a24';k.beginPath();k.arc(0,0,6,0,7);k.fill();k.strokeStyle='#e858c8';k.lineWidth=2;k.stroke();
  k.restore();return;
 }
 /* 9. Bow / Arrow / Sniper / Railgun / ULT Archer */
 if(/ธนู|ยิง|กระสุน|ซุ่ม|เรลกัน|ระเบิดมือ|ULT_archer|ULT_sniper/.test(s)){
  if(/กระสุน|ซุ่ม|เรลกัน|ULT_sniper/.test(s)){
   k.save();k.translate(cx,cy);
   k.strokeStyle='rgba(255,216,90,.85)';k.lineWidth=2.4;k.beginPath();k.arc(0,0,30,0,7);k.stroke();
   k.beginPath();k.moveTo(-38,0);k.lineTo(-12,0);k.moveTo(12,0);k.lineTo(38,0);k.moveTo(0,-38);k.lineTo(0,-12);k.moveTo(0,12);k.lineTo(0,38);k.stroke();
   const bg=k.createLinearGradient(-34,0,32,0);bg.addColorStop(0,'rgba(255,210,80,0)');bg.addColorStop(.6,'#ffcf54');bg.addColorStop(1,'#ffffff');
   k.fillStyle=bg;k.beginPath();k.moveTo(-36,-4);k.lineTo(24,-6);k.lineTo(36,0);k.lineTo(24,6);k.lineTo(-36,4);k.closePath();k.fill();
   star203(k,28,0,8,'#ffffff',.95);k.restore();return;
  }
  if(/ULT_archer/.test(s)){
   /* Radiant Golden Solar Recurve Bow with blazing beam arrow */
   k.save();k.translate(cx,cy);k.scale(.86,.86);k.translate(-64,-64);drawBow203(k,mat203(4),4,'archer');k.restore();
   star203(k,88,40,11,'#fff4b0',.96);return;
  }
  if(/ฝนธนู/.test(s)){
   /* 5 Arrows raining steeply downward */
   k.save();k.translate(cx,cy);k.rotate(Math.PI*.66);
   for(const [ox,oy] of [[-18,-20],[-6,-10],[6,0],[18,10],[-2,18]]){
    k.strokeStyle='rgba(140,255,140,.5)';k.lineWidth=5;k.beginPath();k.moveTo(ox-22,oy);k.lineTo(ox+14,oy);k.stroke();
    k.strokeStyle='#f4e4b8';k.lineWidth=2.2;k.beginPath();k.moveTo(ox-20,oy);k.lineTo(ox+16,oy);k.stroke();
    k.fillStyle='#ffffff';k.beginPath();k.moveTo(ox+24,oy);k.lineTo(ox+12,oy-4.5);k.lineTo(ox+14,oy);k.lineTo(ox+12,oy+4.5);k.closePath();k.fill();
   }
   k.restore();return;
  }
  if(/พายุหมุน/.test(s)){
   /* Swirling emerald wind tornado around arrow */
   k.save();k.translate(cx,cy);
   for(let i=0;i<4;i++){
    const yy=-22+i*15,rw=32-i*5;
    k.strokeStyle=i%2?'rgba(120,255,168,.85)':'rgba(220,255,230,.85)';k.lineWidth=3.2;
    k.beginPath();k.ellipse(0,yy,rw,7,0,0,7);k.stroke();
   }
   k.rotate(-Math.PI*.22);
   k.strokeStyle='#ffffff';k.lineWidth=3;k.beginPath();k.moveTo(-34,0);k.lineTo(28,0);k.stroke();
   k.fillStyle='#ffffff';k.beginPath();k.moveTo(38,0);k.lineTo(22,-6);k.lineTo(25,0);k.lineTo(22,6);k.closePath();k.fill();
   star203(k,28,0,8,'#d4ffe4',.95);k.restore();return;
  }
  if(/กระจาย/.test(s)){
   /* 3 Arrows fanning outward in a wide V-spread */
   k.save();k.translate(cx,cy);
   for(const a of [-.52,-.22,.08]){
    k.save();k.rotate(a);
    k.strokeStyle='rgba('+th.rgb+',.52)';k.lineWidth=6.5;k.beginPath();k.moveTo(-28,0);k.lineTo(28,0);k.stroke();
    k.strokeStyle='#f4e4b8';k.lineWidth=2.5;k.beginPath();k.moveTo(-26,0);k.lineTo(28,0);k.stroke();
    k.fillStyle='#ffffff';k.beginPath();k.moveTo(38,0);k.lineTo(23,-5.5);k.lineTo(26,0);k.lineTo(23,5.5);k.closePath();k.fill();
    k.restore();
   }
   star203(k,-20,6,8,'#c8ffba',.9);k.restore();return;
  }
  /* Spirit / Piercing Arrow with ethereal ribbon aura */
  k.save();k.translate(cx,cy);k.rotate(-Math.PI*.22);
  k.strokeStyle='rgba(140,210,255,.72)';k.lineWidth=4;
  k.beginPath();k.moveTo(-34,0);k.bezierCurveTo(-12,-18,12,18,32,0);k.stroke();
  k.strokeStyle='rgba(200,140,255,.75)';k.lineWidth=8;k.beginPath();k.moveTo(-34,0);k.lineTo(26,0);k.stroke();
  k.strokeStyle='#ffffff';k.lineWidth=2.8;k.beginPath();k.moveTo(-34,0);k.lineTo(28,0);k.stroke();
  k.fillStyle='#ffffff';k.beginPath();k.moveTo(40,0);k.lineTo(22,-7);k.lineTo(25,0);k.lineTo(22,7);k.closePath();k.fill();
  star203(k,30,0,9,'#e8d8ff',.96);k.restore();return;
 }
 /* 10. Monk / Fist / Chi */
 if(/หมัด|ฝ่ามือ|อรหันต์|วัชระ|เมฆา|ULT_monk/.test(s)){
  k.save();k.translate(cx,cy);
  k.strokeStyle='rgba(255,210,96,.72)';k.lineWidth=3.5;k.beginPath();k.arc(0,0,34,0,7);k.stroke();
  k.strokeStyle='rgba(255,248,200,.85)';k.lineWidth=2;k.beginPath();k.arc(0,0,24,0,7);k.stroke();
  k.save();k.scale(.76,.76);k.translate(-64,-64);drawKnuckle203(k,mat203(4),4);k.restore();
  star203(k,0,-24,9,'#fff6c8',.95);k.restore();return;
 }
 /* 11. Dragoon / Spear */
 if(/แทง|ทวน|มังกร|ร่วงจากนภา|ULT_dragoon/.test(s)){
  crescent(34,-2.6,.9,12,'rgba(255,96,42,.85)','#fff2b0');
  k.save();k.translate(cx,cy);k.scale(.82,.82);k.translate(-64,-64);drawSpear203(k,mat203(7),7);k.restore();return;
 }
 /* 12. Necro / Skull / Undead / Soul */
 if(/โครงกระดูก|มรณะ|วิญญาณ|คำสาป|กระดูก|ค้างคาว|ULT_necro/.test(s)){
  k.save();k.translate(cx,cy);
  const sg=k.createRadialGradient(-6,-10,4,0,-4,30);sg.addColorStop(0,'#f4fff8');sg.addColorStop(.6,'#b2d2c4');sg.addColorStop(1,'#3a524c');
  k.fillStyle=sg;k.strokeStyle='#0c1414';k.lineWidth=2.6;
  k.beginPath();k.arc(0,-6,22,Math.PI*.88,Math.PI*2.12);k.lineTo(15,16);k.lineTo(11,26);k.lineTo(-11,26);k.lineTo(-15,16);k.closePath();k.fill();k.stroke();
  k.fillStyle='#0c1414';k.beginPath();k.ellipse(-8,-4,5.5,6.5,-.15,0,7);k.ellipse(8,-4,5.5,6.5,.15,0,7);k.fill();
  k.fillStyle='#5affb0';k.beginPath();k.arc(-8,-4,2.8,0,7);k.arc(8,-4,2.8,0,7);k.fill();
  k.fillStyle='#0c1414';k.beginPath();k.moveTo(0,4);k.lineTo(3,11);k.lineTo(-3,11);k.closePath();k.fill();
  for(const tx of [-6,0,6])k.fillRect(tx-1.2,17,2.4,8);
  star203(k,-8,-4,5,'#a8ffd8',.9);star203(k,8,-4,5,'#a8ffd8',.9);
  k.restore();return;
 }
 /* 13. Tri-Element / Ice / Arcane / Default Polished Emblem */
 if(/เวทธาตุ|คุกน้ำแข็ง|ลำแสงอาร์เคน|วาร์ปเวท/.test(s)){
  k.save();k.translate(cx,cy);
  k.strokeStyle='rgba(255,232,160,.72)';k.lineWidth=2.2;
  k.beginPath();k.arc(0,0,30,0,7);k.stroke();
  const cols=[['#ff9842','#ff3a18'],['#96f0ff','#2288f0'],['#e8a8ff','#8a3af0']];
  for(let i=0;i<3;i++){
   const a=i*2.094-Math.PI/2,ox=Math.cos(a)*22,oy=Math.sin(a)*22;
   const og=k.createRadialGradient(ox-3,oy-3,1,ox,oy,12);og.addColorStop(0,'#fff');og.addColorStop(.5,cols[i][0]);og.addColorStop(1,cols[i][1]);
   k.fillStyle=og;k.beginPath();k.arc(ox,oy,11,0,7);k.fill();
  }
  star203(k,0,0,10,'#ffffff',.95);k.restore();return;
 }
 /* Enhanced fallback: blend original SKART cleanly inside our studio elemental aura + rim light */
 const origFn=typeof SKART!=='undefined'&&SKART[name];
 if(origFn){
  const tmp=document.createElement('canvas');tmp.width=tmp.height=96;
  const tq=tmp.getContext('2d');tq.lineCap='round';tq.lineJoin='round';
  try{origFn(tq,96)}catch(e){}
  k.drawImage(tmp,8,8,112,112);
 }
 star203(k,88,36,7,'#ffffff',.82);
}

function frameMedallion203(src,gemCol){
 const S=128,c=document.createElement('canvas');c.width=c.height=S;
 const q=c.getContext('2d'),cx=64,cy=64;
 /* Outer ambient shadow */
 q.fillStyle='rgba(0,0,0,.52)';q.beginPath();q.arc(cx+1,cy+3,61,0,7);q.fill();
 /* Inner circular artwork + glass specular dome */
 q.save();q.beginPath();q.arc(cx,cy,50,0,7);q.clip();
 q.drawImage(src,0,0,S,S);
 const vg=q.createRadialGradient(cx,cy-6,18,cx,cy,52);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.72,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,2,10,.62)');
 q.fillStyle=vg;q.fillRect(0,0,S,S);
 const gl=q.createLinearGradient(0,cy-50,0,cy-6);
 gl.addColorStop(0,'rgba(255,255,255,.32)');gl.addColorStop(.5,'rgba(255,255,255,.06)');gl.addColorStop(1,'rgba(255,255,255,0)');
 q.fillStyle=gl;q.beginPath();q.ellipse(cx,cy-28,38,18,0,0,7);q.fill();
 q.restore();
 /* Sculpted antique gold triple-bevel medallion ring */
 const ring=(r,w,stops)=>{const g=q.createLinearGradient(cx-r*.45,cy-r,cx+r*.45,cy+r);stops.forEach(([o,cc])=>g.addColorStop(o,cc));q.strokeStyle=g;q.lineWidth=w;q.beginPath();q.arc(cx,cy,r,0,7);q.stroke()};
 ring(58.5,5.5,[[0,'#422806'],[.5,'#1c1003'],[1,'#0a0501']]);
 ring(54.8,6.8,[[0,'#fff8cc'],[.2,'#f6cf5e'],[.5,'#9c6a18'],[.78,'#ecc050'],[1,'#5e3a0a']]);
 ring(50.2,2.8,[[0,'#482b06'],[1,'#1e1002']]);
 /* Crisp specular crescent on upper-left rim */
 q.strokeStyle='rgba(255,254,232,.95)';q.lineWidth=1.8;q.beginPath();q.arc(cx,cy,56.6,Math.PI*1.12,Math.PI*1.58);q.stroke();
 /* 4 cardinal inlaid elemental jewel studs */
 for(const a of [-Math.PI/2,0,Math.PI/2,Math.PI]){
  const x=cx+Math.cos(a)*54.8,y=cy+Math.sin(a)*54.8;
  q.fillStyle='#3a2004';q.beginPath();q.arc(x,y,4.2,0,7);q.fill();
  q.fillStyle=gemCol||'#ffe488';q.beginPath();q.arc(x,y,2.6,0,7);q.fill();
  q.fillStyle='#ffffff';q.beginPath();q.arc(x-.7,y-.7,1.0,0,7);q.fill();
 }
 return c.toDataURL();
}

if(typeof skillIcon==='function'){
 const _si203=skillIcon;
 skillIcon=function(name){
  if(ICON203.skillCache[name])return ICON203.skillCache[name];
  try{
   const th=skTheme203(name);
   const src=document.createElement('canvas');src.width=src.height=128;
   const q=src.getContext('2d');q.lineCap='round';q.lineJoin='round';
   paintSkillArt203(q,name,th);
   return ICON203.skillCache[name]=frameMedallion203(src,th.gem);
  }catch(e){}
  return _si203.apply(this,arguments);
 };
 window.skillIcon=skillIcon;
 /* Refresh any active skill buttons with upgraded 128px medallions */
 setTimeout(()=>{
  try{
   for(const b of document.querySelectorAll('#acts .sk')){
    const n=b.getAttribute('aria-label'),u=n?skillIcon(n):null;
    if(u){const want='url('+u+')';b._ski=want;b.style.backgroundImage=want;b.classList.add('hasi')}
   }
  }catch(e){}
 },140);
}
ICON203.renderItem=renderItem203;
ICON203.paintSkill=paintSkillArt203;
}catch(e){console.warn('icon203',e)}
