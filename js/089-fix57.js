/* Four-direction skill motion. The equipped renderer supplies every weapon; no substitute props. */
try{
const DUR57={jabs:.62,palm:.5,bigpunch:.85,slash:.42,slash3:.6,overhead:.65,spin:.7,thrust:.6,stomp:.65,dive:.8,cast:.65,castup:.75,shoot:.5,throw:.5,guard:.6,dash:.4};
const valid57=k=>Object.prototype.hasOwnProperty.call(DUR57,k)&&Number.isFinite(DUR57[k])&&DUR57[k]>0;
const ME57={k:null,t0:0,l:0,dir:'r',seed:0,cls:''},Q57=[];
function start57(k,options={}){if(!valid57(k))return;const pierce=P.cls==='sniper'&&k==='shoot'&&E25.at(-1)?.k==='pierceFlash'&&E25.at(-1).t===0;const aim=pierce?E25.at(-1).axis.slice():P.cls==='sniper'&&window.SKILLAIM46?.cast?SKILLAIM46.cast.dv.slice():null;Object.assign(ME57,{k,t0:performance.now(),l:options.ultimate?1.5:DUR57[k],dir:pierce?(aim[0]<0?'l':'r'):P.dir,seed:Math.random()*9,cls:P.cls,ultimate:!!options.ultimate,instant:false,pierce,aim});if(Q57.length<4)Q57.push([k,P.dir,options.ultimate?1:0,0])}
function release57(){if(!ME57.k)return;ME57.instant=true;const q=Q57[Q57.length-1];if(q&&q[0]===ME57.k)q[3]=1}
try{if(window.POSE55)Object.defineProperty(POSE55,'k',{configurable:true,get(){return null},set(v){if(v)start57(v)}})}catch(e){}
setInterval(()=>{try{if(!Q57.length)return;if(!(NET&&NET.on&&NET.others&&NET.others.size)){Q57.length=0;return}const q=Q57.splice(0);netSend({t:'sx',k:'fx',v:[],p:[],e:[],ps:q[q.length-1]})}catch(e){}},60);
{const _o=onSx33;onSx33=function(d){try{if(d&&d.k==='fx'&&Array.isArray(d.ps)&&d.sc===netScene()){const o=NET.others.get(d.from),k=String(d.ps[0]);if(o&&valid57(k))o.ps57={k,t0:performance.now(),l:d.ps[2]===1?1.5:DUR57[k],ultimate:d.ps[2]===1,instant:d.ps[3]===1,dir:['l','r','u','d'].includes(d.ps[1])?d.ps[1]:'d',seed:Math.random()*9,cls:o.cls||''}}}catch(e){}return _o(d)};window.onSx33=onSx33}
const DV57={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},clamp57=u=>Math.max(0,Math.min(1,u)),ease57=u=>{u=clamp57(u);return u*u*(3-2*u)};
function phase57(u){u=clamp57(u);return{u,wind:ease57(u/.26),strike:ease57((u-.26)/.18),recover:ease57((u-.58)/.42),pulse:Math.sin(Math.PI*clamp57((u-.26)/.42))}}
/* Two fixed-length arm segments keep the wrist and actual weapon grip together. */
function ik57(sx,sy,hx,hy,bend=1){const dx=hx-sx,dy=hy-sy,d=Math.max(.01,Math.hypot(dx,dy)),r=Math.min(18.6,d),ux=dx/d,uy=dy/d,h=Math.sqrt(Math.max(0,9.5*9.5-r*r/4));return{hx:sx+ux*r,hy:sy+uy*r,ex:sx+ux*r/2-uy*h*bend,ey:sy+uy*r/2+ux*h*bend}}
function arm57(sx,sy,hx,hy,col,bend){const p=ik57(sx,sy,hx,hy,bend);if(WORLDART.arm(sx,sy,p.ex,p.ey,p.hx,p.hy,col,P.dir))return p;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(p.ex,p.ey);ctx.lineTo(p.hx,p.hy);ctx.strokeStyle='#16161f';ctx.lineWidth=6.5;ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=4.5;ctx.stroke();ctx.restore();return p}
function hand57(p){if(WORLDART.part(7,p.hx-2.5,p.hy-2.5,5,5))return;ctx.fillStyle='#f1d2b0';ctx.fillRect(Math.round(p.hx)-2.5,Math.round(p.hy)-2.5,5,5)}
function bodyOff57(st){const p=phase57(st.t/st.l),v=DV57[st.dir]||DV57.r,k=st.k,magic=k==='cast'||k==='castup';let reach=(-2.5*p.wind+7*p.strike)*(1-p.recover),y=1.8*p.wind*(1-p.strike)+1.5*p.strike*(1-p.recover);if(st.cls==='sniper'&&k==='shoot'&&st.aim){
 const recoil=p.u>=.34&&p.u<.62?Math.sin(Math.PI*(p.u-.34)/.28)*Math.exp(-(p.u-.34)*5):0;
 const settle=p.wind*(1-p.recover);
 return [st.aim[0]*(1.2*settle-3.2*recoil),.8*settle-st.aim[1]*2*recoil];
}if(magic){reach=1.2*p.strike*(1-p.recover);y=1.2*Math.sin(p.u*Math.PI)}if(k==='guard'){reach=-2*Math.sin(p.u*Math.PI);y=2*Math.sin(p.u*Math.PI)}if(k==='stomp')y=p.u<.65?-12*Math.sin(p.u/.65*Math.PI):3*Math.sin((p.u-.65)/.35*Math.PI);if(k==='dive')y=p.u<.62?-27*Math.sin(p.u/.62*Math.PI*.5):(-27+27*ease57((p.u-.62)/.18))+2*Math.sin(p.u*Math.PI);return[v[0]*reach,v[1]*reach*.55+y]}
function arc57(x,y,r,a0,a1,w,alpha,rgb){if(alpha<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(1,.78);ctx.lineCap='round';
 /* Subtle dark contrast under-rim so bright slash pops on light grass/snow too */
 ctx.strokeStyle='rgba(12,8,22,'+(alpha*.28)+')';ctx.lineWidth=w+8;ctx.beginPath();ctx.arc(0,0,r,a0,a1,a1<a0);ctx.stroke();
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<12;i++){const q=(i+1)/12,t0=a0+(a1-a0)*i/12,t1=a0+(a1-a0)*q;
  ctx.strokeStyle='rgba('+rgb+','+(alpha*q*.42)+')';ctx.lineWidth=w*q+6;ctx.beginPath();ctx.arc(0,0,r,t0,t1,a1<a0);ctx.stroke();
  ctx.strokeStyle='rgba(255,252,240,'+(alpha*q*.95)+')';ctx.lineWidth=Math.max(.8,w*q*.32);ctx.stroke()}
 /* Leading blade tip flare */
 const tx=Math.cos(a1)*r,ty=Math.sin(a1)*r;
 const fl=ctx.createRadialGradient(tx,ty,0,tx,ty,11);fl.addColorStop(0,'rgba(255,255,255,'+alpha+')');fl.addColorStop(.45,'rgba('+rgb+','+(alpha*.75)+')');fl.addColorStop(1,'rgba('+rgb+',0)');
 ctx.fillStyle=fl;ctx.fillRect(tx-11,ty-11,22,22);ctx.restore()}
function overlay57(st,ox,oy){const p=phase57(st.t/st.l),v=DV57[st.dir]||DV57.r,d=st.dir,side=d==='l'||d==='r',f=d==='l'?-1:1,x=P.x+ox,y=P.y+oy,top=EQCOL().TOP,k=st.k,kind=wKind(),sv={tool:P.tool,draw:P.draw,at:P.at},a=Math.atan2(v[1],v[0]);
 ctx.save();try{P.tool='sword';P.draw=true;
  if(kind==='staff'){P.at=p.u;staffParts7(x,y,d,f,top,'all')}
  else if(kind==='bow'){P.at=p.u;bowParts7(x,y,d,f,top,'all')}
  else{const sx=x+(side?f: d==='d'?-9:9),sy=y-25,offx=x+(side?-f:d==='d'?9:-9),offy=y-25,heavy=k==='overhead'||k==='dive',guard=k==='guard',punch=holdsKnuckles();let hx=sx+v[0]*(5+10*p.strike)-v[0]*5*p.wind*(1-p.strike),hy=sy+10+v[1]*8*p.strike;
   if(heavy){hx=sx+v[0]*(3+9*p.strike);hy=sy-9*p.wind+20*p.strike}else if(k==='spin'){hx=sx+Math.cos(p.u*6.283)*11;hy=sy+6+Math.sin(p.u*6.283)*8}else if(k==='throw'){hx=sx+v[0]*(-7+21*p.strike);hy=sy-6*p.wind+10*p.strike}else if(guard){hx=sx+v[0]*7;hy=sy+3}else if(k==='jabs'){const jab=Math.max(0,Math.sin(p.u*6*Math.PI));hx=sx+v[0]*(5+12*jab);hy=sy+7+v[1]*8*jab}
   hx+=(sx-hx)*p.recover;hy+=(sy+12-hy)*p.recover;const h=arm57(sx,sy,hx,hy,top,side?f:d==='d'?-1:1),two=P.cls==='dragoon'||P.cls==='paladin',off=arm57(offx,offy,two?h.hx-v[0]*6:offx-v[0]*3, two?h.hy+4:offy+10,top,side?-f:d==='d'?1:-1);
   let blade=heavy?a-1.7+2.7*p.strike:a-1.45+2.7*p.strike;if(k==='thrust')blade=a;if(k==='spin')blade=a+p.u*6.283;if(guard)blade=a-1.1;blade+=(a+.65-blade)*p.recover;
   if(P.armor.sword){toolSpr(h.hx,h.hy,punch?0:blade+Math.PI/2);if(punch)toolSpr(off.hx,off.hy,0)}hand57(h);hand57(off);
   if(!punch&&['slash','slash3','spin','overhead','dive','thrust'].includes(k)&&p.u>.26&&p.u<.78){const rgb=P.cls==='paladin'?'255,223,130':P.cls==='ninja'?'180,150,255':P.cls==='dragoon'?'255,150,110':'135,210,255',q=clamp57((p.u-.26)/.52),turn=k==='spin'?p.u*6.283:0;arc57(x+v[0]*6,y-17,26+(heavy?8:0),a-1.5+turn,a-1.5+turn+2.9*ease57(q),9,Math.sin(q*Math.PI),rgb)}
  }
 }finally{Object.assign(P,sv);ctx.restore()}}
{const _do=drawOther;drawOther=function(o){const prev=window.CUR57;window.CUR57=o;try{return _do.apply(this,arguments)}finally{window.CUR57=prev}};window.drawOther=drawOther}
function stNow57(src){if(!src||!src.k)return null;let t=(performance.now()-src.t0)/1000;if(t<0||t>=src.l)return null;if(src.ultimate)t=src.l*(t<1.1?t/1.1*.26:.34+(t-1.1)/.4*.66);else if(src.instant)t+=src.l*.34;if(t>=src.l)return null;return{k:src.k,t,l:src.l,dir:src.dir,seed:src.seed,cls:src.cls,aim:src.aim,pierce:src.pierce}}
window.SkillMotion57={start:start57,release:release57,phase:phase57,ik:ik57,snapshot:()=>stNow57(ME57),render:overlay57,durations:DUR57};
{const _hb=heroBody;heroBody=function(){if(window.GHOST143||window.__lbav65){const prev=window.SKPOSE57;window.SKPOSE57=null;try{return _hb.apply(this,arguments)}finally{window.SKPOSE57=prev}}let st=null;try{if(window.__IN_OTHER8){const o=window.CUR57;st=o&&!o.dead?stNow57(o.ps57):null}else if(!P.dead&&!(window.MOUNT&&MOUNT.on))st=stNow57(ME57)}catch(e){}if(!st&&!window.__IN_OTHER8&&holdsRifle()&&window.SKILLAIM46?.active){const a=SKILLAIM46.active;if(SKILLAIM46.valid(a)){const v=a.dv,dir=v[0]>=0?'r':'l';/* v5.57 ลากเล็งสไน: หันข้างเสมอแล้วยกปืนตามมุม — เดิมเล็งขึ้น/ลงหันหน้า-หลัง ปืนถูกตัวบัง เหลือปลายลำกล้องขาวโผล่เหมือนแขน */const age=Math.max(0,performance.now()-a.started);st={k:'shoot',t:a.i===0?.14*Math.min(1,age/160):.15,l:.5,dir,cls:'sniper',pierce:a.i===0,aim:v.slice()}}}if(!st)return _hb.apply(this,arguments);const [ox,oy]=bodyOff57(st),prev=window.SKPOSE57,d0=P.dir;P.dir=st.dir;window.SKPOSE57=st;ctx.save();try{if(window.Grip145&&st.dir!=='u')Grip145.back(P.x+ox,P.y+oy,st.dir==='l'||st.dir==='r',st.dir==='l'?-1:1,st.dir);if(st.dir==='u')overlay57(st,ox,oy);ctx.save();ctx.translate(ox,oy);try{_hb.apply(this,arguments)}finally{ctx.restore()}if(window.Grip145&&st.dir==='u')Grip145.back(P.x+ox,P.y+oy,false,1,st.dir);if(st.dir!=='u')overlay57(st,ox,oy)}finally{ctx.restore();P.dir=d0;window.SKPOSE57=prev}};window.heroBody=heroBody}
}catch(e){console.warn('fix57',e)}
