// =====================================================================
// fix145 (v5.03) — ⚔️ อาวุธในมือไม่ตรงกับตอนโจมตี (ผู้เล่นแจ้ง: "ถืออาวุธอันหนึ่ง พอยิงเวทเป็นอีกอัน" — เคยแก้ fix87 แล้วแต่ยังไม่หาย)
//  ต้นเหตุ (ทำซ้ำได้ทั้ง 11 อาชีพ × มี/ไม่มีอาวุธแฟชั่น):
//   1) ท่ายิงเวทของคทา (staffAt7 จาก v46h) วาด "คทาธรรมดาตามระดับ" เสมอ — ไม่ใช้หน้าตาอาวุธอาชีพ (fix25/fix87) ไม่ย้อมสี (fix27) ไม่ใช้อาวุธแฟชั่น (fix58/fix104)
//      → นักเวท/นักบวช/เนโคร/ซัมมอนเนอร์ ยืนถือคทาอาชีพ แต่ตอนยิงกลายเป็นคทาสีทองอันเดิมทุกคน
//   2) สีย้อมอาวุธอาชีพสายเดิม (FLT27 ดาบ/คทา/ธนู) ไปย้อมทับอาวุธแฟชั่นด้วย → ดาบแฟชั่นตอนเก็บหลัง/ถือ = สีเหลือง แต่ตอนฟัน = สีจริง
//   3) คทาแฟชั่นตอนเก็บไว้หลัง (ในเมือง) โชว์คทาธรรมดา
//  แก้: ทุกท่าใช้ลำดับเดียวกับตอนยืนถือ → อาวุธแฟชั่นของอาชีพ ▸ หน้าตาอาวุธอาชีพ ▸ สีย้อมอาชีพ ▸ อาวุธปกติ (ห่อฟังก์ชันเดิม ไม่รื้อระบบ)
// =====================================================================
try{
// A selected fashion may change the appearance within its class or weapon family.
const classWeaponShape145={ninja:'katana',sniper:'rifle',monk:'knuckles',dragoon:'spear',necro:'scythe'};
function weaponSkin145(){
 const it=equippedWeapon(), key=FASH.wpn, skin=FWPN[key];
 if(!it||!skin)return null;
 if(skin.cls){
  if(skin.cls!==P.cls)return null;
  return it.kind===NEEDW[skin.cls]?key:null;
 }
 const cls=window.activeWeaponCls?activeWeaponCls():it.cls;
 const equippedShape=classWeaponShape145[cls]||it.kind;
 const skinShape=skin.kat?'katana':'sword';
 return equippedShape===skinShape?key:null;
}
window.weaponSkin145=weaponSkin145;
const fwMine145=()=>{const key=weaponSkin145();return key&&FWPN[key].cls?key:null};
window.fwMine145=fwMine145;
/* 2) สีย้อมอาชีพไม่ทับอาวุธแฟชั่น */
{const _wf=withFlt27;withFlt27=function(fn,self,args){if(weaponSkin145())return fn.apply(self,args);return _wf(fn,self,args)};window.withFlt27=withFlt27}
/* 1) ท่ายิงเวท/ถือคทา/สะพายหลัง: คทาและเคียวหันถูกทิศทุกสถานะ */
function scytheFlip145(){const d=P.dir;return window.BACKSW7>0?(d==='l'||d==='u'?-1:1):(d==='r'||d==='u'?-1:1)}
{const _sa=staffAt7;staffAt7=function(hx,hy,ang,sc){try{if(wKind()==='staff'){const fw=fwMine145(),ac=window.activeWeaponCls?activeWeaponCls():equippedWeapon()?.cls;
   if(fw){const W=FWPN[fw],t=performance.now()/1000,sx=fw==='w_necro'?scytheFlip145():1;ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);if(sc)ctx.scale(sc,sc);if(sx<0)ctx.scale(-1,1);ctx.drawImage(fashSword(fw),-23,STF_GRIP7,46,46);
    if(W&&W.glow){ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,STF_GRIP7+8,0,0,STF_GRIP7+8,18);g.addColorStop(0,'rgba('+W.glow+','+(.22+.12*Math.sin(t*4))+')');g.addColorStop(1,'rgba('+W.glow+',0)');ctx.fillStyle=g;ctx.fillRect(-18,STF_GRIP7-10,36,36)}ctx.restore();return}
   if(STAFF25.has(ac)){const sx=ac==='necro'?scytheFlip145():1;ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);if(sc)ctx.scale(sc,sc);if(sx<0)ctx.scale(-1,1);try{wpn25(ac,ctx,weaponTier())}catch(e){}ctx.restore();return}
   if(typeof cwOld27==='function'&&cwOld27()){ctx.save();ctx.filter=FLT27[equippedWeapon()?.cls]||'none';try{return _sa.apply(this,arguments)}finally{ctx.restore()}}}}catch(e){}
  return _sa.apply(this,arguments)};window.staffAt7=staffAt7}
/* 3) คทาแฟชั่นตอนเก็บหลัง */
{const _ti=toolIcon;toolIcon=function(type,tier,sz){if(type==='axe'||type==='pick'){const art=TOOLART.icon(type,tier);if(art)return art}try{if(window.BACKSW7>0&&type==='staff'&&wKind()==='staff'){const fw=fwMine145();if(fw)return fashSword(fw)}}catch(e){}return _ti.apply(this,arguments)};window.toolIcon=toolIcon}
/* The back uses the same live weapon renderer as the hand, without thumbnail cropping. */
function glow145(hx,hy,ang,sc=1){try{const W=wAura(),ac=window.activeWeaponCls?activeWeaponCls():P.cls,len={dragoon:50,ninja:32,paladin:34,monk:9,cleric:40,necro:40,summoner:40}[ac]||30;if(W&&typeof aura151==='function')aura151(hx,hy,ang,len*sc,W)}catch(e){}}
function bowGlow145(x,y,aim,sc=1){try{const W=wAura();if(!W)return;if(holdsRifle()){aura151(x,y,aim+Math.PI/2,29*sc,W);return}ctx.save();try{ctx.translate(x,y);ctx.rotate(aim);ctx.scale(sc,sc);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+W.rgb+',.26)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(1,-18);ctx.quadraticCurveTo(16,0,1,18);ctx.stroke();ctx.strokeStyle='rgba('+W.rgb2+',.55)';ctx.lineWidth=1.4;ctx.stroke()}finally{ctx.restore()}const px=-Math.sin(aim)*18*sc,py=Math.cos(aim)*18*sc;auraEmit(x+px,y+py,x-px,y-py,W,DT||0,1)}catch(e){}}
function back145(x,by,side,f,d){if(!P.armor.sword)return false;const kd=wKind(),ac=window.activeWeaponCls?activeWeaponCls():P.cls,drawn=!!window.SKPOSE57||(P.draw&&P.tool==='sword');
 if(kd==='bow'&&!holdsRifle()){const q=quiverOffset7[d];drawQuiver7(x+q.x,by+q.y,q.r,3)}
 if(drawn||holdsKnuckles())return true;
 const saved={tool:P.tool,draw:P.draw,at:P.at};window.BACKSW7=(window.BACKSW7|0)+1;ctx.save();try{P.tool='sword';P.draw=false;P.at=-1;
  if(kd==='bow'){
   if(holdsRifle()){const ox=d==='l'?6:d==='r'?-6:d==='u'?-3:3,oy=-16,aim=-Math.PI/2+(d==='l'?.26:d==='r'?-.26:d==='u'?.36:-.36);drawBow6(x+ox,by+oy,aim,weaponTier(),0,false,.78);bowGlow145(x+ox,by+oy,aim,.78)}
   else{const ox=d==='l'?5:d==='r'?-5:d==='u'?-2:2,oy=-23,aim=d==='l'?.22:d==='r'?Math.PI-.22:d==='u'?-2.35:.79;drawBow6(x+ox,by+oy,aim,weaponTier(),0,false,.78);bowGlow145(x+ox,by+oy,aim,.78)}
  }else if(kd==='staff'){
   const ox=d==='l'?6:d==='r'?-6:d==='u'?-3:3,oy=-11,ang=d==='l'?.24:d==='r'?-.24:d==='u'?.32:-.32;
   staffAt7(x+ox,by+oy,ang,.85);glow145(x+ox,by+oy,ang,.85);
  }else if(ac==='dragoon'){
   const ox=d==='l'?6:d==='r'?-6:d==='u'?-4:4,oy=-14,ang=d==='l'?.28:d==='r'?-.28:d==='u'?.34:-.34;
   ctx.translate(x+ox,by+oy);ctx.scale(.76,.76);glow145(0,0,ang,.76);toolSpr(0,0,ang);
  }else{
   const ox=d==='l'?5:d==='r'?-5:d==='u'?6:-8,oy=d==='u'?-34:-35,ang=Math.PI+(d==='l'?-.34:d==='r'?.34:d==='u'?.46:-.46);
   ctx.translate(x+ox,by+oy);ctx.scale(.84,.84);glow145(0,0,ang,.84);toolSpr(0,0,ang);
  }
 }finally{Object.assign(P,saved);window.BACKSW7=Math.max(0,(window.BACKSW7|0)-1);ctx.restore()}return true}
function idlePose145(d,s=0){const f=d==='l'?-1:1,side=d==='l'||d==='r';return{g:side?[f*(10+s*.7),-23+s*.4]:d==='d'?[12,-23+s*.5]:[-12,-25+s*.5],h:side?[-f*3,-13-s]:d==='d'?[-11,-13+s*2]:[11,-13-s*2],a:side?(f>0?.12:Math.PI-.12):d==='d'?.12:Math.PI-.12}}
function canIdle145(){return P.cls==='archer'&&wKind()==='bow'&&P.draw&&P.tool==='sword'&&!!P.armor.sword&&!P.dead}
function idle145(x,by,d,top){const q=idlePose145(d,P.mv?Math.sin(P.t):0),S=bowSh7(x,by,d,d==='l'?-1:1),gx=x+q.g[0],gy=by+q.g[1];drawBow6(gx,gy,q.a,weaponTier(),0,false,.78);bowGlow145(gx,gy,q.a,.78);for(const [shoulder,hand,bend] of [[S.bow,q.g,d==='d'?1:-1],[S.dr,q.h,d==='d'?-1:1]]){swArm6(shoulder[0],shoulder[1],x+hand[0],by+hand[1],top,bend);if(!WORLDART.part(7,x+hand[0]-2.5,by+hand[1]-2.5,5,5,d)){ctx.fillStyle='#f1d2b0';ctx.fillRect(x+hand[0]-2.5,by+hand[1]-2.5,5,5)}}P.tip={x:gx,y:gy,t:performance.now()}}
window.Grip145={back:back145,glow:glow145,bowGlow:bowGlow145,idlePose:idlePose145,canIdle:canIdle145,idle:idle145};
function transferWeaponMeta145(oldId,newId){
 if(!oldId||!newId||oldId===newId)return;
 try{if((ENH[oldId]|0)>(ENH[newId]|0))ENH[newId]=ENH[oldId]|0}catch(e){}
 try{for(const pf of ['c68_','b68_'])if(ENH[pf+oldId]!=null&&ENH[pf+newId]==null)ENH[pf+newId]=ENH[pf+oldId]}catch(e){}
 try{if(typeof RUNES!=='undefined'&&RUNES[oldId]&&!RUNES[newId]){RUNES[newId]=RUNES[oldId];if(typeof saveRunes==='function')saveRunes()}}catch(e){}
 try{if(window.OPT111){let ch=0;if(OPT111.o&&OPT111.o[oldId]&&!OPT111.o[newId]){OPT111.o[newId]=OPT111.o[oldId];ch=1}if(OPT111.p&&OPT111.p[oldId]&&!OPT111.p[newId]){OPT111.p[newId]=OPT111.p[oldId];ch=1}if(ch)localStorage.setItem('fm_opt111',JSON.stringify({o:OPT111.o,p:OPT111.p,v:(OPT111.v|0)+1}))}}catch(e){}
 try{if(typeof QS!=='undefined'&&QS&&Array.isArray(QS.slots))for(let i=0;i<QS.slots.length;i++)if(QS.slots[i]===oldId)QS.slots[i]=newId}catch(e){}
}
function migrateClassWeapons145(){
 try{
  if(!P.cls||P.cls==='none'||typeof CW27==='undefined'||!CW27[P.cls]||typeof cwId27!=='function')return false;
  let ch=0;const need=NEEDW[P.cls];
  const curId=P.armor&&P.armor.sword,curIt=curId&&ITEMS[curId];
  if(curIt&&!curIt.cls&&(curIt.kind==='sword'||curIt.kind==='staff'||curIt.kind==='bow')){
   const nid=cwId27(P.cls,curIt.tier|0);
   if(ITEMS[nid]){transferWeaponMeta145(curId,nid);P.armor.sword=nid;ch=1}
  }
  for(const gid of Object.keys(GEAR)){
   const n=GEAR[gid]|0,it=ITEMS[gid];
   if(!n||!it||it.cls||it.kind!==need)continue;
   const nid=cwId27(P.cls,it.tier|0);
   if(!ITEMS[nid])continue;
   transferWeaponMeta145(gid,nid);delete GEAR[gid];GEAR[nid]=(GEAR[nid]|0)+n;ch=1;
  }
  if(ch){try{syncSword()}catch(e){}try{recalcStats()}catch(e){}try{applyBonus()}catch(e){}try{ptDirty()}catch(e){}try{refreshInv()}catch(e){}try{updQuick()}catch(e){}}
  return !!ch;
 }catch(e){console.warn('[migrate145]',e);return false}
}
window.migrateClassWeapons145=migrateClassWeapons145;
function onClassPicked145(newCls){
 try{
  if(!newCls||newCls==='none'||typeof CW27==='undefined'||!CW27[newCls]||typeof cwId27!=='function')return;
  const curId=P.armor&&P.armor.sword,curIt=curId&&ITEMS[curId];
  if(curIt&&!curIt.cls&&(curIt.kind==='sword'||curIt.kind==='staff'||curIt.kind==='bow')){
   const nid=cwId27(newCls,curIt.tier|0);
   if(ITEMS[nid]){transferWeaponMeta145(curId,nid);P.armor.sword=nid;syncSword();recalcStats();ptDirty();updQuick();return}
  }
  if(curIt&&curIt.cls&&curIt.cls!==newCls){
   GEAR[curId]=(GEAR[curId]|0)+1;P.armor.sword=null;
  }
  if(!P.armor.sword){
   const ownedCls=Object.keys(GEAR).filter(id=>(GEAR[id]|0)>0&&ITEMS[id]&&ITEMS[id].cls===newCls).sort((a,b)=>(ITEMS[b].tier|0)-(ITEMS[a].tier|0));
   if(ownedCls.length){const best=ownedCls[0];GEAR[best]--;if(GEAR[best]<=0)delete GEAR[best];P.armor.sword=best}
   else{const starter=cwId27(newCls,0);if(ITEMS[starter])P.armor.sword=starter}
  }
  syncSword();recalcStats();ptDirty();updQuick();
 }catch(e){console.warn('[pickClass145]',e)}
}
window.onClassPicked145=onClassPicked145;
migrateClassWeapons145();
if(window.FM_LOADING)addEventListener('eldoria:ready',migrateClassWeapons145,{once:true});
else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',migrateClassWeapons145,{once:true});
/* REG136 */
try{if(window.REG136)REG136.push(
 ['อาวุธตอนยิงเวท = อาวุธที่ถือ (แฟชั่น/อาชีพ/สีย้อม)',async()=>{const sv={cls:P.cls,w:P.armor.sword,fw:FASH.wpn},s0=ctx,c=document.createElement('canvas');c.width=c.height=64;document.body.appendChild(c);const k=c.getContext('2d');let bad=null;
   try{ctx=k;const id=['cw_mage5','cw_mage3','cw_mage1','cw_mage0'].find(i=>ITEMS[i]);if(!id)return null;P.cls='mage';P.armor.sword=id;
    FASH.wpn=FWPN.w_mage?'w_mage':null;if(FASH.wpn){let got=null;const di=k.drawImage;k.drawImage=function(img){if(got==null)got=img;return di.apply(this,arguments)};staffAt7(32,40,0,1);k.drawImage=di;if(got!==fashSword('w_mage'))bad='ยิงเวทไม่ใช้คทาแฟชั่น'}
    if(!bad){FASH.wpn=null;let f=null;const di=k.drawImage;k.drawImage=function(img){if(f==null)f=k.filter;return di.apply(this,arguments)};staffAt7(32,40,0,1);k.drawImage=di;if(cwOld27()&&(!f||f==='none'))bad='ยิงเวทไม่ย้อมสีคทาอาชีพ'}
    if(!bad&&FWPN.w_sword){P.cls='sword';P.armor.sword=['cw_sword5','cw_sword1'].find(i=>ITEMS[i])||P.armor.sword;FASH.wpn='w_sword';let f='x';withFlt27(()=>{f=k.filter},null,[]);if(f!=='none')bad='สีย้อมอาชีพทับดาบแฟชั่น'}}
   catch(e){bad='error '+e.message}finally{ctx=s0;P.cls=sv.cls;P.armor.sword=sv.w;FASH.wpn=sv.fw;c.remove()}return bad}],
 ['แยกอาวุธ 11 อาชีพครบทุกเทียร์บอส + แฟชั่น 28 ชิ้น + เคียว 4 ทิศ (v5106)',()=>{const sv={cls:P.cls,w:P.armor.sword,fw:FASH.wpn,dir:P.dir,bk:window.BACKSW7};
   try{for(const cl of Object.keys(CW27)){for(const t of [0,5,15,17]){const cid='cw_'+cl+t;if(!ITEMS[cid])return 'ขาดไอเท็มอาวุธอาชีพ '+cid;P.cls=cl;P.armor.sword=cid;if(activeWeaponCls()!==cl)return cid+' activeWeaponCls ไม่ตรง';if(classDropId('sword',t)!==cid)return 'บอสดรอปไม่ตรงอาชีพ '+cl}}
    for(const fk of Object.keys(FWPN)){const fw=FWPN[fk],cl=fw.cls||(fw.kat?'ninja':'sword');P.cls=cl;P.armor.sword='cw_'+cl+'5';FASH.wpn=fk;if(weaponSkin145()!==fk)return 'สกินแฟชั่นไม่ขึ้น: '+fk}
    P.cls='ninja';P.armor.sword='sword15';if(activeWeaponCls()!==null)return 'ดาบธรรมดาต้องไม่กลายร่างเป็นคาตานะ';
    P.dir='r';window.BACKSW7=0;if(scytheFlip145()!==-1)return 'เคียวหันขวาไม่พลิกไปหน้า';
    P.dir='l';window.BACKSW7=1;if(scytheFlip145()!==-1)return 'เคียวสะพายหลังหันซ้ายไม่หันออกหลัง';
    return null}catch(e){return 'error '+e.message}finally{P.cls=sv.cls;P.armor.sword=sv.w;FASH.wpn=sv.fw;P.dir=sv.dir;window.BACKSW7=sv.bk}}]);}catch(e){}
}catch(e){console.warn('fix145',e)}
