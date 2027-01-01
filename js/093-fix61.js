// fix61 (v4.59) — แก้สกิลสไนเปอร์ (ผู้เล่นแจ้งบัค): ระเบิดมือแสงลอยข้ามกำแพงไประเบิดอีกฝั่ง/โดนมอนหลังกำแพง · เรลกันลำแสงยาวทะลุกำแพง (ภาพ)
//   v5.117 ตัวท่าย้ายไปรวมใน NEWSK.sniper (078) ที่เดียว ไฟล์นี้เหลือตัววัดระยะจากจุดหนึ่งไปจนชนกำแพง
function reach61(x0,y0,dx,dy,max){const free=(x,y)=>!(typeof zHit==='function'&&D&&D.zone&&zHit(x,y));let d=0;while(d<max){const next=Math.min(max,d+8);if(!free(x0+dx*next,y0+dy*next))break;d=next}return d}
