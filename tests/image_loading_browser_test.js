/* หน้าโหลด: ต้องเห็นฉากทันทีก่อนสคริปต์มาถึง เป็นโค้ดล้วน ไม่ขอไฟล์ภาพ และเข้าเกมต่อได้ตอนเปิดซ้ำ */
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {spawn}=require('node:child_process'),{chromium}=require('playwright');
(async()=>{const root=path.join(__dirname,'..'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'eld-images-')),port=8300+process.pid%600;let browser;
const server=spawn(process.execPath,['server.js'],{cwd:root,env:{...process.env,PORT:String(port),DATA_DIR:dir,UPSTASH_REDIS_REST_URL:'',UPSTASH_REDIS_REST_TOKEN:''},stdio:['ignore','pipe','inherit']});
try{
 await new Promise((r,j)=>{server.stdout.once('data',r);server.once('error',j)});
 browser=await chromium.launch({executablePath:process.env.ELD_CHROMIUM,args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:915,height:412},isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[],images=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/assets\/(ui|scenes)\/|loading-v/.test(r.url()))images.push(r.url())});
 page.setDefaultTimeout(120000);
 let release;const gate=new Promise(r=>release=r);await page.route('**/js/001-core.js*',async route=>{await gate;await route.continue()});
 const navigation=page.goto('http://127.0.0.1:'+port+'/?devtest=1&server=ws://127.0.0.1:'+port,{waitUntil:'domcontentloaded'});
 await page.locator('#boot106').waitFor({state:'visible'});
 const bg=await page.evaluate(()=>getComputedStyle(document.getElementById('boot106')).backgroundImage);assert.ok(/gradient\(/.test(bg)&&!/url\(/.test(bg),'ฉากต้องขึ้นก่อนสคริปต์และไม่รอไฟล์ภาพ');
 if(process.env.ELD_IMAGE_SHOT)await page.screenshot({path:process.env.ELD_IMAGE_SHOT});
 release();await navigation;await page.waitForFunction(()=>window.SCENEART&&window.REG136);await page.waitForFunction(()=>!document.getElementById('boot106'));
 assert.equal(await page.evaluate(async()=>{const r=REG136.find(([n])=>n.startsWith('หน้าโหลดและฉากรอ'));return r?await r[1]():'ไม่มีข้อตรวจ'}),null);
 assert.deepEqual(await page.evaluate(()=>[SCENEART.pick({id:'ice'}),SCENEART.pick({id:'volcano'}),SCENEART.pick({id:'harbor'})]),['ice','fire','sea']);
 assert.deepEqual(images,[],'หน้าโหลดไม่ขอไฟล์ภาพ');
 await page.unroute('**/js/001-core.js*');await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!window.FM_LOADING&&window.REG136&&window.SCENEART);await page.waitForFunction(()=>!document.getElementById('boot106'));assert.deepEqual(errors,[]);
 console.log('IMAGE LOADING BROWSER PASS · เห็นฉากก่อนสคริปต์ ไม่มีไฟล์ภาพ');
}finally{await browser?.close();server.kill();await new Promise(r=>server.exitCode!==null?r():server.once('exit',r));fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
