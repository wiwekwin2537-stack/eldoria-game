/* All item factories are now registered. Request only artwork used by the visible UI. */
ITEMART.active=true;ITEMART.refresh();

if(window.REG136)REG136.push(['ไอเท็ม แร่ ชุด อาวุธ ทุกชิ้นมีรูปของตัวเอง ไม่ซ้ำกัน (v5.114)',async()=>{const by={},bad=[];
 for(const key of Object.keys(INVMETA).filter(k=>!/^bagup/.test(k)).map(k=>'mat:'+k).concat(Object.keys(ITEMS).map(k=>'item:'+k))){let u='';try{u=iconURL(key)}catch(e){}if(!u.startsWith('data:image/png'))bad.push(key+' ไม่มีรูป');else if(by[u]&&ITEMART.key(key)!==ITEMART.key(by[u]))bad.push(key+' รูปซ้ำ '+by[u]);else by[u]=key}
 return bad.length?bad.slice(0,8).join(' · '):null}]);

if(window.REG136)REG136.push(['ภาพหน้าโหลดรุ่นเบาและไม่บล็อกการเข้าแมพ (v543)',async()=>Object.values(SCENEART.sources).every(src=>/-v543\.webp$/.test(src))&&!!document.querySelector('link[rel="preload"][as="image"][fetchpriority="high"]')&&getComputedStyle(document.documentElement).getPropertyValue('--loading-preview').includes('data:image/webp')?null:'ภาพหน้าโหลดหรือภาพสำรองไม่พร้อม']);

if(window.REG136)REG136.push(
 ['วิหารจุดเกิดไม่ตัดยอด/ขั้นบันได/ปลายเสา (v545)',async()=>[['templeRear',1258,509],['templeFloor',1260,970],['templePillar',1083,785]].every(([role,x,y])=>{const r=TOWNART.frames[role].r;return x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3]})?null:'กรอบตัดส่วนภาพวิหาร'],
 ['คลังทดสอบแจ้งpendingตามผลยืนยันเซฟ (v545)',async()=>{if(TEST_SUPPLY.busy)return null;const sync=safeSync123,pending=TEST_SUPPLY.pending;try{safeSync123=async()=>false;if(await testSupplySave()||!TEST_SUPPLY.pending)return 'เซฟล้มเหลวแต่ไม่แจ้งpending';safeSync123=async()=>true;if(!await testSupplySave()||TEST_SUPPLY.pending)return 'เซฟสำเร็จแต่ยังpending';return null}finally{safeSync123=sync;TEST_SUPPLY.pending=pending}}]);
