// ตำนานเอลโดเรีย — เซิร์ฟเวอร์ออนไลน์ v2 (Node.js + ws)
// ตำแหน่งผู้เล่น · แชท (ทั่วไป/กิลด์/กระซิบ/ประวัติ/รายชื่อออนไลน์) · PvP (ตรวจฝั่งเซิร์ฟเวอร์) · กันสแปม/แฟลด
// รัน: npm install && npm start  (พอร์ต PORT หรือ 8787)
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 8787;
const MAX_PLAYERS = +process.env.MAX_PLAYERS || 1000, MAX_PER_IP = +process.env.MAX_PER_IP || 12; /* v5.119 เดิม 4: เพื่อนอยู่บ้านเดียวกันหรือเน็ตมือถือค่ายเดียวกันเกิน 4 เครื่องเข้าไม่ได้ */
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
const MSG_PER_SEC = 240, MSG_FLOOD = 1500, TICK_MS = 100, HIST_MAX = 40;
const BAD = ['ควย','เหี้ย','สัส','เย็ด','fuck','shit','bitch','cunt','nigger'];
const ipCount = new Map(), banned = new Map(), floods = new Map(), players = new Map(), history = [];
let nextId = 1;
// ไฟล์เว็บ (ถ้ามี) — เสิร์ฟเกมจากเซิร์ฟเวอร์เดียวกันได้
const STATIC = { '/assets/town/shops.png': ['assets/town/shops.png','image/png'], '/assets/town/landmarks.png': ['assets/town/landmarks.png','image/png'], '/': ['index.html','text/html; charset=utf-8'], '/index.html': ['index.html','text/html; charset=utf-8'], '/manifest.webmanifest': ['manifest.webmanifest','application/manifest+json'],
  '/sw.js': ['sw.js','text/javascript; charset=utf-8'], '/icon-192.png': ['icon-192.png','image/png'], '/icon-512.png': ['icon-512.png','image/png'], '/vendor/three.min.js': ['three.min.js','text/javascript; charset=utf-8'], '/assets/loading.jpg': ['loading.jpg','image/jpeg'], '/loading.jpg': ['loading.jpg','image/jpeg'],
  '/assets/trees/ancient.png': ['assets/trees/ancient.png','image/png'], '/assets/trees/fire.png': ['assets/trees/fire.png','image/png'], '/assets/trees/spirit.png': ['assets/trees/spirit.png','image/png'], '/assets/trees/oak.png': ['assets/trees/oak.png','image/png'], '/assets/diamond-ore.png': ['assets/diamond-ore.png','image/png'], '/assets/ores/stone.png': ['assets/ores/stone.png','image/png'], '/assets/ores/iron.png': ['assets/ores/iron.png','image/png'], '/assets/ores/copper.png': ['assets/ores/copper.png','image/png'], '/assets/ores/silver.png': ['assets/ores/silver.png','image/png'], '/assets/ores/gold.png': ['assets/ores/gold.png','image/png'] }; /* v5.08: เกมเรียก loading.jpg ตรง ๆ · v5.18: เสิร์ฟสไปรต์แร่จาก assets */
const ACC = require('./accounts');
const WORLD = require('./world');
const PVP = require('./pvp');
const PARTY = require('./party');
const FIELD = require('./field'); /* v5.12 โลกร่วมกัน: ต้นไม้/แร่ เซิร์ฟเวอร์ตัดสิน */
const BELL = require('./bell'); /* v5.117 หอระฆังเมือง สร้างร่วมกันทั้งเซิร์ฟ */
const MARKET = require('./market'); /* v5.03 ตลาดกลาง + เทรด */
const originOk = (o, host) => { if (!o || o === 'null' || o === 'file://') return true; if (!ALLOWED_ORIGINS.length || ALLOWED_ORIGINS.includes(o)) return true; try { return new URL(o).host === host; } catch (e) { return false; } };
const server = http.createServer((req, res) => {
  if ((req.url || '').split('?')[0] === '/api/pvptop') { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' }); res.end(JSON.stringify({ ok: true, list: PVP.top() })); return; }
  if (ACC.middleware(req, res, o => originOk(o, req.headers.host || ''))) return;
  const u = (req.url || '/').split('?')[0], f = STATIC[u];
  if(u==='/assets/town/goddess-v562.webp'||/^\/assets\/(?:town\/(?:houses|details|props)|city2\/(?:houses|remaining))-v560\.webp$/.test(u)){const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;}
  if ((u === '/' || u === '/index.html') && USE_PAGES) { res.writeHead(302, { location: GAME_URL, 'cache-control': 'no-store' }); res.end(); return; }
  if (u === '/sw.js' && USE_PAGES) { res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-cache' }); res.end("self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>{try{c.navigate(c.url)}catch(_){}}))));"); return; }
  if (u==='/assets/monsters/creatures-v549.webp'){res.writeHead(404);res.end();return;}
  if (/^\/assets\/(?:items\/(?:materials-v543-0[12]|catalog-v543-(?:1[5-9]|2[01])|food-(?:orange|grape|banana|honey)-v543)|tools\/(?:axe|pick)[0-5]-v543)\.webp$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;}
  if (/^\/assets\/incoming\/npc-(?:man|woman|vendor|guard|chef|farmer|wizard|king|elderman|elderwoman|merchant|smith)-v587\.png$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v587 whole NPC sprite sheets */
  if (/^\/assets\/incoming\/monster-(?:wolf|zombie|drake|wisp|dragon|iceq|mushk|fgen|serp|starg)-v586\.png$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v586 complete monster frames */
  if (/^\/assets\/incoming\/(?:hero-rig|mounts|animals|pets-extra|world|terrain|effects|farm|city-(?:buildings|ground)|town-(?:shops|landmarks|ground)|decor-(?:details1|extra2|homes1|homes2|props)|ore-(?:stone|iron|copper|silver|gold|diamond)|tree-(?:oak|fire|spirit|ancient)|monster-(?:wolf|zombie|drake|wisp|dragon|iceq|mushk|fgen|serp|starg|hawk))-v585\.png$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v5.85 shared raster artwork, explicit public asset names only */
  if (/^\/assets\/incoming\/monster-(?:beetle|golem|bat|skeleton)-run-20261023\.png$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v5.84 ภาพวิ่ง 8 เฟรม × 4 ทิศ */
  if (/^\/assets\/monsters\/(?:beetle|golem|bat|skeleton)-v578\.webp$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v5.78 ภาพมอนชุด 1 */
  if (/^\/assets\/monsters\/wolf-v559\.webp$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v5.59 หมาป่าทดลอง */
  if (/^\/assets\/city2\/(?:buildings|ground)-v558\.webp$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;} /* v5.58 ภาพเมือง 2 */
  if (/^\/assets\/ui\/(?:loading|scene-(?:forest|cave|fire|ice|sea))-v543\.webp$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/webp','x-content-type-options':'nosniff','cache-control':'public, max-age=31536000, immutable'});fs.createReadStream(assetPath).pipe(res);return;}
  if (/^(?:\/assets\/(?:items\/(?:catalog-v541-\d{2}|food-(?:orange|grape|banana|honey)-v542)|tools\/(?:axe|pick)[0-5]-v542|ui\/(?:icon|loading|scene-(?:forest|cave|fire|ice|sea))-v541)|\/icon-(?:192|512)-v541)\.png$/.test(u)) {const assetPath=path.join(__dirname,u);if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control': /-v\d+/.test(u)?'public, max-age=31536000, immutable':'public, max-age=300'});fs.createReadStream(assetPath).pipe(res);return;}
  if (/^\/assets\/(?:items\/materials-v(?:539|540)|ores\/diamond|town\/ground-v538)\.png$/.test(u)) { const assetPath=path.join(__dirname,u); if(!fs.existsSync(assetPath)){res.writeHead(404);res.end();return;}res.writeHead(200,{'content-type':'image/png','x-content-type-options':'nosniff','cache-control': /-v\d+/.test(u)?'public, max-age=31536000, immutable':'public, max-age=300'});fs.createReadStream(assetPath).pipe(res);return; } /* v5.39 item atlas, diamond ore and town materials */
  if (/^\/js\/[\w.-]+\.js$/.test(u) && fs.existsSync(path.join(__dirname, u))) { res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=300' }); fs.createReadStream(path.join(__dirname, u)).pipe(res); return; } /* v5.10: โค้ดเกมแยกเป็นไฟล์ใน js/ */
  if (f && fs.existsSync(path.join(__dirname, f[0]))) { res.writeHead(200, { 'content-type': f[1], 'x-content-type-options': 'nosniff', 'cache-control': u === '/sw.js' ? 'no-cache' : 'public, max-age=300' }); fs.createReadStream(path.join(__dirname, f[0])).pipe(res); return; }
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' }); res.end('Eldoria online server OK — players: ' + players.size);
});
const clientIp = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
const wss = new WebSocketServer({ server, maxPayload: 32768, perMessageDeflate: false,
  verifyClient: (info, cb) => { const ip = clientIp(info.req), origin = info.origin || '', host = info.req.headers.host || '';
    if ((banned.get(ip) || 0) > Date.now()) return cb(false, 403, 'banned');
    let sameHost = false; try { sameHost = !!origin && new URL(origin).host === host; } catch (e) {}
    if (ALLOWED_ORIGINS.length && !sameHost && !ALLOWED_ORIGINS.includes(origin) && origin !== 'null' && origin !== 'file://') return cb(false, 403, 'origin');
    if ((ipCount.get(ip) || 0) >= MAX_PER_IP) return cb(false, 429, 'too many connections');
    cb(true); } });
const filt = t => { let s = t; for (const w of BAD) s = s.split(w).join('*'.repeat(w.length)); return s; };
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n);
const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : a; };
const hex = v => /^#[0-9a-f]{6}$/i.test(String(v || '')) ? String(v) : null;
const DIRS = new Set(['u','d','l','r']), TOOLS = new Set(['sword','axe','pick','rod']);
const send = (p, o) => { if (p.ws.readyState === 1) p.ws.send(JSON.stringify(o)); };
const broadcast = (o, except) => { const s = JSON.stringify(o); for (const p of players.values()) if (p !== except && p.ws.readyState === 1 && p.joined) p.ws.send(s); };
const safeScene = sc => /^(town|shop|market|wboss)/.test(sc || '');
function sanitizeFx(f) { if (!f || typeof f !== 'object') return null; const e = {};
  if (f.e && typeof f.e === 'object') for (const k of ['sword','helm','chest','pants','arm','ring','neck']) if (f.e[k]) e[k] = num(f.e[k], 0, 30) | 0;
  const rn = f.rn && typeof f.rn === 'object' ? { el: clean(f.rn.el, 10), g: num(f.rn.g, 0, 9) | 0 } : null;
  return { e, rn, fw: clean(f.fw, 16), fb: clean(f.fb, 16), m: clean(f.m, 10), mo: !!f.mo, aw: num(f.aw, 0, 35) | 0 }; }
// v4.63: สมุน (necro/summoner) ให้ผู้เล่นอื่นเห็น — สูงสุด 8 ตัว ตำแหน่งเทียบตัวผู้เล่น
function sanitizeMn(a) { if (!Array.isArray(a)) return null; const r = []; for (const m of a.slice(0, 8)) { if (!m || typeof m !== 'object' || !/^[a-z0-9]{1,12}$/.test(String(m.k || ''))) continue;
  r.push({ k: String(m.k), x: num(m.x, -600, 600) | 0, y: num(m.y, -600, 600) | 0, f: m.f < 0 ? -1 : 1, m: m.m ? 1 : 0, s: m.s ? 1 : 0, c: Math.round(num(m.c, .3, 3) * 100) / 100 }); } return r.length ? r : null; }
function sanitizeState(d) {
  const armor = {}; if (d.armor && typeof d.armor === 'object') for (const k of ['sword','helm','chest','pants','arm','ring','neck']) if (d.armor[k]) armor[k] = clean(d.armor[k], 24);
  const tier = {}; if (d.tier && typeof d.tier === 'object') for (const k of ['sword','axe','pick']) tier[k] = num(d.tier[k], 0, 12) | 0;
  const lk = d.look && typeof d.look === 'object' ? { g: d.look.g === 'f' ? 'f' : 'm', top: hex(d.look.top), pants: hex(d.look.pants), hair: hex(d.look.hair) } : null;
  return { x: num(d.x, -1e4, 1e5), y: num(d.y, -1e4, 1e5), dir: DIRS.has(d.dir) ? d.dir : 'd', mv: !!d.mv, run: !!d.run, at: num(d.at, -1, 1), cmb: num(d.cmb, 0, 2) | 0,
    tool: TOOLS.has(d.tool) ? d.tool : 'sword', draw: !!d.draw, armor, tier, lv: num(d.lv, 1, 999) | 0, dead: !!d.dead, cls: clean(d.cls, 10), pvp: !!d.pvp, look: lk, mount: clean(d.mount, 10), fx: sanitizeFx(d.fx), stl: d.stl && d.stl.ti ? { ti: clean(d.stl.ti, 24), n: num(d.stl.n, 0, 12) | 0 } : null, ttl: clean(d.ttl, 16), hpP: num(d.hpP, 0, 100) | 0, pb: num(d.pb, 0, 3) | 0, q: num(d.q, 0, 1e13), cl: d.cl && typeof d.cl === 'object' ? { i: num(d.cl.i, 0, 9) | 0, n: clean(d.cl.n, 24), t: num(d.cl.t, 0, 1e13) } : null, mn: sanitizeMn(d.mn) };
}
const findByName = n => { n = String(n || '').toLowerCase(); for (const p of players.values()) if (p.joined && p.name.toLowerCase() === n) return p; for (const p of players.values()) if (p.joined && p.name.toLowerCase().startsWith(n)) return p; return null; };
wss.on('connection', (ws, req) => {
  ws._socket && ws._socket.setNoDelay && ws._socket.setNoDelay(true);
  if (players.size >= MAX_PLAYERS) { ws.close(1013, 'server full'); return; }
  const ip = clientIp(req); ipCount.set(ip, (ipCount.get(ip) || 0) + 1);
  const id = nextId++;
  const p = { id, ws, ip, name: 'ผู้กล้า', sc: '', st: null, alive: true, chatT: 0, joined: false, rate: 0, rateT: Date.now(), strikes: 0, pvpT: [], hp: 0 };
  players.set(id, p); send(p, { t: 'welcome', id, n: players.size });
  ws.on('pong', () => { p.alive = true; });
  ws.on('message', raw => {
    /* v5.119 ส่งถี่เกิน: ทิ้งเฉพาะส่วนเกิน ไม่ตัดสาย (เดิมเกิน 90 ครั้ง/วิ ตัดสายแล้วกันทั้งไอพี 10 นาที คนใส่สกิลหมู่ตอนมอนเยอะโดนทั้งบ้าน)
       ตัดสายเฉพาะถล่มจริง (เกิน 1,500 ในวิเดียว หรือล้นติดกัน 5 วิ) · โดนตัดครบ 3 ครั้งใน 10 นาทีถึงกันไอพี */
    if (p.cut) return; const now = Date.now(); if (now - p.rateT > 1000) { p.over = p.rate > MSG_PER_SEC ? (p.over | 0) + 1 : 0; p.rateT = now; p.rate = 0; }
    if (++p.rate > MSG_PER_SEC) { if (p.rate > MSG_FLOOD || p.over >= 5) { p.cut = 1; const f = floods.get(ip), n = f && f.t > now ? f.n + 1 : 1; floods.set(ip, { n, t: now + 600000 }); if (n >= 3) banned.set(ip, now + 600000); ws.close(1008, 'flood'); } return; }
    let d; try { d = JSON.parse(raw); } catch (e) { return; } if (!d || typeof d !== 'object') return;
    if (d.t === 'hi') {
      const old = p.name; p.name = filt(clean(d.name, 14)) || 'ผู้กล้า';
      if (!p.joined) { p.joined = true; send(p, { t: 'hist', list: history }); broadcast({ t: 'sys', txt: p.name + ' เข้าสู่โลกแล้ว' }, p); }
      else if (old !== p.name) broadcast({ t: 'sys', txt: old + ' เปลี่ยนชื่อเป็น ' + p.name }, p);
    } else if (d.t === 'st') {
      if (p.dupeT) return; /* v5.52 การเชื่อมต่อเก่าที่ถูกแทนแล้ว ห้ามกลับเข้าฉาก */
      const sc = clean(d.sc, 32);
      if (p.sc && sc !== p.sc) for (const o of players.values()) if (o !== p && o.sc === p.sc) send(o, { t: 'gone', id });
      const ns = sanitizeState(d);
      if (p.st && sc === p.sc && Math.hypot(ns.x - p.st.x, ns.y - p.st.y) > 900 && !ns.dead) { if (++p.strikes > 20) { ws.close(1008, 'speed'); return; } }
      if (sc !== p.sc) p.scT = now; p.sc = sc; p.st = ns;
    } else if (d.t === 'chat') {
      if (now - p.chatT < 700) return; p.chatT = now;
      const txt = filt(clean(d.txt, 140)); if (!txt) return;
      const ch = d.ch === 'guild' ? 'guild' : 'gen', msg = { t: 'chat', id, name: p.name, ch, txt, ts: now };
      if (ch === 'guild') { if (!p.gid) { send(p, { t: 'sys', txt: 'คุณยังไม่มีกิลด์ — สร้างหรือเข้าร่วมได้ที่กิลด์นักผจญภัยในเมือง' }); return; } msg.gtag = p.gtag; for (const o of players.values()) if (o !== p && o.gid === p.gid) send(o, msg); return; }
      history.push(msg); if (history.length > HIST_MAX) history.shift(); broadcast(msg, p);
    } else if (d.t === 'whisper') {
      if (now - p.chatT < 500) return; p.chatT = now;
      const txt = filt(clean(d.txt, 140)), to = findByName(clean(d.to, 14)); if (!txt) return;
      if (!to || to === p) { send(p, { t: 'sys', txt: 'ไม่พบผู้เล่นชื่อ "' + clean(d.to, 14) + '" ที่ออนไลน์อยู่' }); return; }
      send(to, { t: 'whisper', from: p.name, txt }); send(p, { t: 'whisper_ok', to: to.name, txt });
    } else if (d.t === 'who') {
      const list = [...players.values()].filter(o => o.joined).map(o => ({ name: o.name, lv: o.st ? o.st.lv : 1, sc: o.sc || '', cls: o.st ? o.st.cls : '', pvp: !!(o.st && o.st.pvp), ttl: o.st ? o.st.ttl : '' }));
      send(p, { t: 'who', list });
    } else if (d.t === 'pvp') {
      // ตรวจ PvP ฝั่งเซิร์ฟเวอร์: ฉากเดียวกัน · ไม่ใช่ในเมือง · (สนามประลอง หรือ เปิด PvP ทั้งคู่) · ระยะ · เพดานดาเมจ · ความถี่
      const to = players.get(+d.to); if (!to || to === p || !p.st || !to.st || p.st.dead || to.st.dead) return;
      if (p.sc !== to.sc || safeScene(p.sc)) return;
      const duel = PVP.duelOk(p, to); if (p.duel && !duel) return; if (!(duel || p.sc === 'arena' || (p.st.pvp && to.st.pvp))) return;
      if (Math.hypot(p.st.x - to.st.x, p.st.y - to.st.y) > 450) return;
      p.pvpT = p.pvpT.filter(t => now - t < 1000); if (p.pvpT.length >= 10) return; p.pvpT.push(now);
      const dmg = Math.round(num(d.dmg, 1, 150 + p.st.lv * 45));
      to.hitBy = { id, t: now }; /* v5.03: จำว่าใครตีล่าสุด — ใช้ตรวจการน็อกจริง (กันส่ง pvpko ปลอมปั๊มเกียรติยศ) */
      send(to, { t: 'pvphit', from: id, name: p.name, dmg, crit: !!d.crit });
    } else if (d.t === 'pvpko') {
      if (PVP.ko(p, d.by)) return; const by = players.get(+d.by); if (by && by.sc === p.sc) broadcast({ t: 'sys', txt: '⚔️ ' + by.name + ' ล้ม ' + p.name + (p.sc === 'arena' ? ' ในสนามประลอง!' : ' ในการดวล PvP!') });
    } else if (PARTY.onMsg(p, d, now)) {
    } else if (MARKET.onMsg(p, d, now)) {
    } else if (FIELD.onMsg(p, d, now)) {
    } else if (BELL.onMsg(p, d, now)) {
    } else if (!PVP.onMsg(p, d, now)) WORLD.onMsg(p, d, now);
  });
  ws.on('close', () => { MARKET.onClose(p); PARTY.onClose(p); PVP.onClose(p); WORLD.onClose(p); ipCount.set(ip, Math.max(0, (ipCount.get(ip) || 1) - 1)); players.delete(id); broadcast({ t: 'gone', id }); if (p.joined) broadcast({ t: 'sys', txt: p.name + ' ออกจากเกม' }); });
  ws.on('error', () => {});
});
// v4.47: ส่งเฉพาะผู้เล่นใกล้ ๆ (AOI) — แต่ละคนได้รายชื่อคนในรัศมี AOI_R (สูงสุด AOI_MAX คนที่ใกล้สุด) + เพื่อนปาร์ตี้เสมอ
// ตำแหน่งแต่ละคนแปลง JSON ครั้งเดียวต่อรอบ แล้วต่อสตริงเอง (ไม่ stringify ซ้ำต่อผู้รับ) · ห้องที่คนน้อยกว่า AOI_MAX ส่งครบทุกคนเหมือนเดิม
const AOI_R = +process.env.AOI_R || 1000, AOI_MAX = +process.env.AOI_MAX || 40, AOI_CELL = 600;
const rawSend = (p, s) => { if (p.ws.readyState === 1) p.ws.send(s); };
setInterval(() => { const byScene = new Map(); for (const p of players.values()) if (p.st) { if (!byScene.has(p.sc)) byScene.set(p.sc, []); byScene.get(p.sc).push(p); }
  let n = 0; for (const p of players.values()) if (p.joined) n++;
  const empty = JSON.stringify({ t: 'snap', on: n, ps: [], h: 0 });
  for (const p of players.values()) if (!p.st) rawSend(p, empty);
  const R2 = AOI_R * AOI_R, rc = Math.ceil(AOI_R / AOI_CELL);
  for (const [sc, list] of byScene) {
    for (const o of list) o._sj = JSON.stringify(Object.assign({ id: o.id, name: o.name, gtag: o.gtag || '' }, o.st));
    const head = '{"t":"snap","on":' + n + ',"sc":' + JSON.stringify(sc) + ',"h":' + (PARTY.hostFor(sc, list) | 0) + ',"ps":['; /* v5.114 sc = ฉากที่ข้อมูลนี้พูดถึง ไคลเอนต์ใช้ทิ้งข่าวของฉากก่อนหน้า */
    if (list.length <= AOI_MAX + 1) { for (const p of list) { const a = []; for (const o of list) if (o !== p) a.push(o._sj); rawSend(p, head + a.join(',') + ']}'); } continue; }
    const grid = new Map(), cell = o => Math.floor(o.st.x / AOI_CELL) + ':' + Math.floor(o.st.y / AOI_CELL);
    for (const o of list) { const k = cell(o); let g = grid.get(k); if (!g) grid.set(k, g = []); g.push(o); }
    for (const p of list) { const cx = Math.floor(p.st.x / AOI_CELL), cy = Math.floor(p.st.y / AOI_CELL), cand = [], inc = new Set();
      for (let dy = -rc; dy <= rc; dy++) for (let dx = -rc; dx <= rc; dx++) { const g = grid.get((cx + dx) + ':' + (cy + dy)); if (!g) continue;
        for (const o of g) { if (o === p) continue; const ex = o.st.x - p.st.x, ey = o.st.y - p.st.y, d2 = ex * ex + ey * ey; if (d2 <= R2) cand.push([d2, o]); } }
      if (cand.length > AOI_MAX) { cand.sort((a, b) => a[0] - b[0]); cand.length = AOI_MAX; }
      const a = []; for (const [, o] of cand) { a.push(o._sj); inc.add(o); }
      if (p.party) for (const o of list) if (o !== p && o.party === p.party && !inc.has(o)) a.push(o._sj);
      rawSend(p, head + a.join(',') + ']}'); } }
  PARTY.cleanHosts(byScene); }, TICK_MS);
setInterval(() => { for (const p of players.values()) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; try { p.ws.ping(); } catch (e) {} } }, 15000);
WORLD.init({ players, send, broadcast, ACC, clean, num });
BELL.init({ players, send, broadcast, ACC, clean, num });
PVP.init({ players, send, broadcast, clean, num });
PARTY.init({ players, send, clean, num, filt, findByName });
MARKET.init({ players, send, ACC, clean, num, findByName });
FIELD.init({ players, send });
ACC.setTopHook((n, who, baht) => { for (const p of players.values()) if (p.gm && p.joined) send(p, { t: 'gmtop', n, who, baht }); });
ACC.setGuildHook((lid, g) => { for (const p of players.values()) if (p.acct === lid) { p.gid = g ? g.id : ''; p.gtag = g ? g.tag : ''; p.gname = g ? g.name : ''; send(p, { t: 'gupd', g }); } });
// เปิดหน้าเกมที่ Render → ส่งไปเวอร์ชันล่าสุดบน GitHub Pages (ไม่ต้อง Deploy Render ทุกครั้งที่อัปเดตเกม)
const GAME_URL = process.env.GAME_URL || 'https://chatchai2537.github.io/eldoria-online/';
// 2026-10-15 เจ้าของสั่ง: Render เปิดหน้าเกมเอง เลิกใช้ GitHub Pages (Pages ล่มเพราะบัญชี GitHub ถูกระงับ)
// ค่าเริ่มต้น = เสิร์ฟ index.html เอง · จะกลับไป redirect ไป GitHub Pages ต้องตั้ง env USE_PAGES=1 เท่านั้น
const USE_PAGES = !!process.env.USE_PAGES && !process.env.SERVE_LOCAL;
server.listen(PORT, () => console.log('Eldoria server v2 on :' + PORT));
