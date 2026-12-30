/* v5.110 Pure-Code Scene Backdrop — ZERO WebP loading/transition image downloads.
   Rich atmospheric multi-stop CSS fantasy sky gradients per biome (instant render, 0 KB). */
const SCENEART={
 pureCode:true,
 sources:{
  town:'radial-gradient(ellipse at 50% 24%,rgba(255,212,118,.28),rgba(28,22,58,.65) 54%,#0a0918 100%),linear-gradient(180deg,#161b3a 0%,#261f4a 45%,#0f1224 100%)',
  forest:'radial-gradient(ellipse at 50% 26%,rgba(116,232,148,.24),rgba(14,44,32,.72) 56%,#07140e 100%),linear-gradient(180deg,#0f2a20 0%,#183b28 48%,#08140e 100%)',
  cave:'radial-gradient(ellipse at 50% 28%,rgba(164,110,255,.26),rgba(24,14,44,.78) 55%,#090612 100%),linear-gradient(180deg,#18102c 0%,#201438 48%,#090612 100%)',
  fire:'radial-gradient(ellipse at 50% 30%,rgba(255,134,54,.34),rgba(62,18,12,.76) 56%,#140606 100%),linear-gradient(180deg,#30100c 0%,#4a1810 46%,#120606 100%)',
  ice:'radial-gradient(ellipse at 50% 24%,rgba(140,234,255,.32),rgba(16,42,72,.74) 56%,#071222 100%),linear-gradient(180deg,#102c4a 0%,#1a4468 46%,#081424 100%)',
  sea:'radial-gradient(ellipse at 50% 26%,rgba(86,210,248,.28),rgba(10,36,64,.76) 56%,#05101e 100%),linear-gradient(180deg,#0b2a4a 0%,#124268 48%,#061220 100%)'
 },
 images:{}
};
SCENEART.pick=function(zone){const text=[zone&&zone.id,zone&&zone.n,zone&&zone.name,zone&&zone.f,zone&&zone.theme].join(' ').toLowerCase();if(/ice|snow|frost|winter|หิมะ|น้ำแข็ง|เหมันต์/.test(text))return 'ice';if(/fire|lava|volcan|ember|flame|เพลิง|ภูเขาไฟ|อัคคี/.test(text))return 'fire';if(/sea|ocean|coast|harbor|port|tide|ทะเล|สมุทร|ท่าเรือ|วารี/.test(text))return 'sea';if(/cave|dungeon|crypt|shadow|void|tower|ถ้ำ|ดันเจี้ยน|หอคอย|ผนึก|สุสาน|อนธ/.test(text))return 'cave';if(/town|city|castle|เมือง|ปราสาท/.test(text))return 'town';return 'forest'};
SCENEART.load=function(){return Promise.resolve(true)};
SCENEART.present=function(el,zone){const key=this.pick(zone);el.dataset.scene=key;el.style.backgroundImage=this.sources[key]||this.sources.town};
SCENEART.warm=async function(){};
window.SCENEART=SCENEART;
