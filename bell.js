// ตำนานเอลโดเรีย — หอระฆังเมือง (v5.117): ทุกคนในเซิร์ฟช่วยกันบริจาคไม้ หิน แก่น สร้างทีละขั้นจนเสร็จ ทุกคนได้พลังร่วมกัน
// · ความคืบหน้าและรายชื่อคนช่วยอยู่ที่เซิร์ฟเวอร์ เก็บ Upstash (eld4:bell) + ไฟล์ bell.json · อ่านของเดิมไม่สำเร็จ = ยังไม่รับของ ห้ามเริ่มนับใหม่ทับ
// · bq ขอสถานะ → bs · bd {k:'w'|'s'|'c',n,op} บริจาค → bk {op,k,n ที่รับจริง} · br {n,op} ตีระฆัง (ไม้ 20 ต่อครั้ง = XP +20% 10 นาที ทั้งเซิร์ฟ) → bk + bg
// · ขั้นเสร็จ → bu {lv,d: ของที่คนนี้ช่วยในขั้นนี้} ถึงทุกคนที่ออนไลน์ เครื่องผู้เล่นแจกรางวัลตามข้อความนี้เท่านั้น
const fs = require('fs'), path = require('path');
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data'), FILE = path.join(DATA, 'bell.json'), KEY = 'eld4:bell';
// ของที่ต้องใช้แต่ละขั้น: [ไม้, หิน, แก่น]  (ตัวเลขเดียวกับหน้าจอ ส่งไปกับ bs เสมอ ไม่เก็บซ้ำที่เครื่อง)
const STEP = [[80, 80, 0], [160, 160, 0], [280, 280, 0], [420, 420, 6], [600, 600, 12], [800, 800, 20], [1050, 1050, 30], [1350, 1350, 42], [1700, 1700, 56], [2100, 2100, 72]];
const RING = { wood: 20, ms: 600e3, cap: 6 * 3600e3, from: 1 }, PT = { w: 1, s: 1, c: 12 }, K = ['w', 's', 'c'], HOUR = process.env.BELL_FREE ? { w: 1e9, s: 1e9, c: 1e9, r: 1e9 } : { w: 3000, s: 3000, c: 300, r: 2000 };
const B = { lv: 0, w: 0, s: 0, c: 0, fire: 0, don: {}, step: {}, t: 0 };
let H = null, ready = false, kvT = null, bcT = null;
const pick = j => ({ lv: Math.max(0, Math.min(STEP.length, j.lv | 0)), w: j.w | 0, s: j.s | 0, c: j.c | 0, fire: +j.fire || 0, don: j.don && typeof j.don === 'object' ? j.don : {}, step: j.step && typeof j.step === 'object' ? j.step : {}, t: +j.t || 0 });
function save() { B.t = Date.now(); const st = pick(B); try { fs.mkdirSync(DATA, { recursive: true }); const tmp = FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(st)); fs.renameSync(tmp, FILE); } catch (e) {}
  if (H && H.ACC && H.ACC.kvSet && !kvT) { kvT = setTimeout(() => { kvT = null; H.ACC.kvSet(KEY, pick(B)); }, 1500); if (kvT.unref) kvT.unref(); } }
const top = () => Object.values(B.don).sort((a, b) => b.p - a.p).slice(0, 5).map(x => [x.n, x.p]);
const state = p => ({ t: 'bs', lv: B.lv, max: STEP.length, w: B.w, s: B.s, c: B.c, need: STEP[B.lv] || null, fire: B.fire, ring: RING.wood, top: top(), n: Object.keys(B.don).length, me: p && p.acct && B.don[p.acct] ? B.don[p.acct].p : 0, ok: ready ? 1 : 0 });
function bc() { if (bcT) return; bcT = setTimeout(() => { bcT = null; for (const p of H.players.values()) if (p.joined) H.send(p, state(p)); }, 350); if (bcT.unref) bcT.unref(); }
// เพดานต่อชั่วโมงต่อบัญชี กันยิงข้อความรัว (ของในกระเป๋าเป็นเซฟฝั่งเครื่อง เซิร์ฟเวอร์นับเท่าที่เป็นไปได้จริง)
function quota(p, k, n, now) { if (!p.blH || now - p.blH.t > 3600e3) p.blH = { t: now, w: 0, s: 0, c: 0, r: 0 }; const a = Math.max(0, Math.min(n, HOUR[k] - p.blH[k])); p.blH[k] += a; return a; }
function onMsg(p, d, now) {
  if (d.t === 'bq') { if (p.joined) H.send(p, state(p)); return true; }
  if (d.t !== 'bd' && d.t !== 'br') return false;
  const op = H.clean(d.op, 16), no = why => { H.send(p, { t: 'bk', op, k: d.t === 'br' ? 'r' : String(d.k || ''), n: 0, why }); return true; };
  if (!p.joined || !p.acct) return no('ต้องเข้าสู่ระบบบัญชีออนไลน์ก่อน'); if (!ready) return no('เซิร์ฟเวอร์กำลังโหลดข้อมูลหอระฆัง ลองใหม่อีกครู่');
  if (now - (p.blT || 0) < 150) return no('ช้าลงหน่อย'); p.blT = now;
  if (d.t === 'br') {
    if (B.lv < RING.from) return no('ต้องสร้างขั้นแรกให้เสร็จก่อน'); const from = Math.max(now, B.fire), room = Math.floor((now + RING.cap - from) / RING.ms), n = quota(p, 'r', Math.min(room, H.num(d.n, 0, 36) | 0) * RING.wood, now) / RING.wood | 0;
    if (n < 1) return no(room < 1 ? 'ระฆังดังได้นานสุด 6 ชั่วโมง รอให้ลดลงก่อน' : 'ชั่วโมงนี้ตีครบแล้ว'); B.fire = from + n * RING.ms; give(p, n * RING.wood); save(); H.send(p, { t: 'bk', op, k: 'r', n }); H.broadcast({ t: 'bg', by: p.name, n, fire: B.fire }); bc(); return true;
  }
  const k = String(d.k || ''), need = STEP[B.lv]; if (!K.includes(k)) return no('ของชิ้นนี้ใช้ไม่ได้'); if (!need) return no('หอระฆังสร้างเสร็จแล้ว'); const left = need[K.indexOf(k)] - B[k]; if (left <= 0) return no('ขั้นนี้ของอย่างนี้ครบแล้ว');
  const n = quota(p, k, Math.min(left, H.num(d.n, 0, 5000) | 0), now); if (n < 1) return no('ชั่วโมงนี้บริจาคครบแล้ว'); B[k] += n; give(p, n * PT[k]); B.step[p.acct] = (B.step[p.acct] | 0) + n * PT[k]; H.send(p, { t: 'bk', op, k, n });
  if (K.every((q, i) => B[q] >= need[i])) { const st = B.step; B.lv++; B.w = B.s = B.c = 0; B.step = {}; for (const o of H.players.values()) if (o.joined) H.send(o, { t: 'bu', lv: B.lv, d: o.acct ? st[o.acct] | 0 : 0 });
    H.broadcast({ t: 'sys', txt: '🔔 หอระฆังเมืองสร้างเสร็จขั้นที่ ' + B.lv + '/' + STEP.length + ' แล้ว! ทุกคนแข็งแกร่งขึ้น ขอบคุณ ' + Object.keys(st).map(a => B.don[a] && B.don[a].n).filter(Boolean).slice(0, 6).join(' ') }); }
  save(); bc(); return true;
}
function give(p, pts) { const r = B.don[p.acct] || (B.don[p.acct] = { n: p.name, p: 0 }); r.n = p.name; r.p += pts; }
async function load() { try { const j = JSON.parse(fs.readFileSync(FILE, 'utf8')); if (j) Object.assign(B, pick(j)); } catch (e) {}
  for (let i = 0; i < 40; i++) { const r = H.ACC && H.ACC.kvRead ? await H.ACC.kvRead(KEY) : { ok: true, v: null }; if (r.ok) { if (r.v && (+r.v.t || 0) > B.t) Object.assign(B, pick(r.v)); ready = true; console.log('bell: lv ' + B.lv); bc(); return; } await new Promise(s => setTimeout(s, Math.min(30e3, 1000 * (i + 1)))); } console.log('bell: load failed, closed until restart'); }
function init(h) { H = h; load(); }
module.exports = { init, onMsg, B, STEP, RING, isReady: () => ready };
