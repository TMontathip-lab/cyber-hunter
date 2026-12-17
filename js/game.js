function chShuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
'use strict';
/* =====================================================================
   CYBER HUNTER — CASE 001 · Vertical Slice
   โครงสร้าง: [1] CONFIG/ASSETS  [2] DATA  [3] ENGINE  [4] MISSIONS
   ===================================================================== */

/* ---------- [1] CONFIG / ASSET REGISTRY ----------
   ภาพที่ยังไม่พร้อม: ตั้ง IMG.notebook_uv / IMG.maintenance_doc เป็น data-URI หรือ URL ของไฟล์จริง
   ระบบจะสลับไปใช้ภาพจริงเอง (ดู getImg) โดยไม่ต้องแก้ตรรกะเกม */
const PENDING = {
  notebook_uv:     { file:'026_04_notebook_uv.png',     label:'ภาพสมุดหน้า 3 เมื่อส่องไฟ UV' },
  maintenance_doc: { file:'027_maintenance_document.png', label:'ใบแจ้งซ่อมบำรุงระบบ MT-014' }
};
const getImg = k => IMG[k] || null;               // null = ยังไม่พร้อม -> UI แสดงช่องรอไฟล์
const DEV = false;

/* ---------- [2] DATA ---------- */
const LEVELS = {
  novice:{t:'นักสืบมือใหม่', age:'เหมาะสำหรับอายุ 8–10 ปี', d:'มีคำใบ้และคำแนะนำจากไอวี่ตลอดเวลา', hint:0},
  trainee:{t:'นักสืบฝึกหัด', age:'เหมาะสำหรับอายุ 11–12 ปี', d:'ต้องวิเคราะห์ด้วยตนเองมากขึ้น ขอคำใบ้ได้บ้าง', hint:.5},
  pro:{t:'นักสืบมือโปร', age:'เหมาะสำหรับอายุ 13–15 ปี', d:'หลักฐานและเงื่อนไขซับซ้อนขึ้น ไม่มีคำใบ้', hint:null}
};
const SUSPECTS = [
 {id:'NX-001',n:'นที',img:'natee',role:'โปรแกรมเมอร์',g:'research',acc:'ระดับ 3 — ระบบซอฟต์แวร์และคลังโค้ด',duty:'พัฒนาและดูแลซอฟต์แวร์ของโครงการ',bio:'เชี่ยวชาญระบบซอฟต์แวร์ เคยลบไฟล์ทดสอบที่หมดอายุออกจากระบบ ทำให้ถูกจับตามอง',st:'ผมลบเฉพาะไฟล์ทดสอบที่หมดอายุตามรอบงานครับ ไม่เกี่ยวกับ PROJECT X เลย'},
 {id:'NX-002',n:'ไอริน',img:'irin',role:'นักวิจัย AI',g:'research',acc:'ระดับ 4 — ห้องวิจัยและข้อมูลโมเดล',duty:'ทดสอบและประเมินความพร้อมของ AI',bio:'ไม่เห็นด้วยกับการนำ PROJECT X ไปใช้งานก่อนที่ระบบจะพร้อมจริง',st:'ฉันเห็นว่าระบบยังไม่พร้อม แต่การไม่เห็นด้วยไม่ได้แปลว่าฉันจะขโมยมันค่ะ'},
 {id:'NX-003',n:'ภาคิน',img:'phakin',role:'เจ้าหน้าที่รักษาความปลอดภัย',g:'tech',acc:'ระดับ 3 — ห้องควบคุมกล้องและประตูทุกชั้น',duty:'เฝ้าระวังและตรวจกล้องวงจรปิด',bio:'อยู่ระหว่างตรวจกล้องอีกจุดหนึ่งในช่วงเกิดเหตุ',st:'ตอนนั้นผมตรวจกล้องที่ทางเดินฝั่งตะวันออกอยู่ครับ ไม่ได้อยู่ใกล้ห้องวิจัย'},
 {id:'NX-004',n:'มินตรา',img:'mintra',role:'นักออกแบบ',g:'research',acc:'ระดับ 2 — สำนักงานและห้องประชุม',duty:'ออกแบบหน้าจอและประสบการณ์ผู้ใช้ของระบบ',bio:'เข้ามาส่งงานออกแบบระบบก่อนเกิดเหตุ',st:'ฉันส่งงานออกแบบเสร็จแล้วก็กลับก่อนช่วงซ่อมบำรุงค่ะ'},
 {id:'NX-005',n:'ธันวา',img:'thanwa',role:'ช่างเทคนิค IT',g:'tech',acc:'ระดับ 4 — ระบบซ่อมบำรุงและอุปกรณ์สำรอง',duty:'ซ่อมบำรุงเครือข่ายและดูแลอุปกรณ์สำรองข้อมูล',bio:'ทำงานกับระบบซ่อมบำรุงเป็นประจำ จึงเข้าถึงห้องเซิร์ฟเวอร์ได้ตามตาราง',st:'ผมทำงานซ่อมบำรุงตามตารางปกติครับ ไม่มีอะไรผิดสังเกต'},
 {id:'NX-006',n:'พิมพ์ดาว',img:'pimdao',role:'เจ้าหน้าที่ธุรการ',g:'support',acc:'ระดับ 2 — คลังเอกสารและห้องเก็บอุปกรณ์',duty:'ดูแลเอกสารและการเบิกอุปกรณ์',bio:'มีเอกสารบางส่วนที่กรอกข้อมูลไม่ครบถ้วน',st:'เอกสารบางใบกรอกไม่ครบจริงค่ะ เพราะรีบเบิกอุปกรณ์ให้ทันรอบประชุม'},
 {id:'NX-007',n:'ต้นกล้า',img:'tonkla',role:'นักศึกษาฝึกงาน',g:'support',acc:'ระดับ 2 — ห้องวิจัยและห้องพักผ่อน',duty:'ช่วยจดบันทึกและเตรียมอุปกรณ์ในห้องวิจัย',bio:'บัญชีผู้ใช้ของเขาปรากฏอยู่ในประวัติการถ่ายโอนข้อมูล',st:'ผมคืนอุปกรณ์ตอน 20:55 แล้วลงไปพักชั้นล่าง ไม่รู้เลยว่าบัญชีผมถูกใช้ได้อย่างไรครับ'},
 {id:'NX-008',n:'รินรดา',img:'rinrada',role:'วิศวกรเครือข่าย',g:'tech',acc:'ระดับ 4 — ศูนย์ควบคุมเครือข่าย',duty:'เฝ้าดูการรับ–ส่งข้อมูลของทั้งศูนย์',bio:'ตรวจพบความผิดปกติและพยายามหยุดการถ่ายโอนข้อมูล',st:'ฉันเห็นข้อมูลถูกส่งออกผิดปกติเลยสั่งหยุดทันที แต่ช้าไปเพียงนิดเดียวค่ะ'},
 {id:'NX-009',n:'วายุ',img:'wayu',role:'ผู้อำนวยการฝ่ายวิจัย',g:'research',acc:'ระดับ 5 — ทุกพื้นที่วิจัย (ตามนโยบาย)',duty:'กำกับทิศทางโครงการและอนุมัติการเข้าถึงข้อมูล',bio:'เก็บข้อมูลบางส่วนเป็นความลับตามนโยบายขององค์กร',st:'ข้อมูลบางส่วนเป็นความลับตามนโยบาย ผมจึงยังบอกรายละเอียดไม่ได้ แต่พร้อมให้ความร่วมมือ'}
];
const GROUPS = {research:'ฝ่ายวิจัยและพัฒนา', tech:'เทคนิคและระบบรักษาความปลอดภัย', support:'ฝ่ายสนับสนุน'};
const EV = {
 id:{n:'บัตรพนักงาน NEXUS', img:'id', note:'บัตรของต้นกล้า (NX-007) สิทธิ์ระดับ 2 — เข้าห้องเซิร์ฟเวอร์และระบบซ่อมบำรุงไม่ได้'},
 usb:{n:'แฟลชไดรฟ์ NEXUS', img:'usb', note:'มีบันทึกซ่อมบำรุง รหัสอุปกรณ์ที่ถูกเข้ารหัสด้วยสัญลักษณ์ และประวัติถ่ายโอนข้อมูลเวลา 21:47 น.'},
 nb:{n:'สมุดบันทึก NEXUS', img:'nb', note:'บันทึก 12–14 ธ.ค. หน้าแผนซ่อมบำรุงมีรอยหมึกจางๆ ที่ต้องตรวจด้วยแสง UV'},
 cctv:{n:'บันทึกกล้องวงจรปิด (E05)', img:'lob', note:'ต้นกล้าปรากฏที่โถงต้อนรับ 21:42–21:50 น. ซึ่งตรงกับเวลาที่ไฟล์ถูกถ่ายโอน'},
 dec:{n:'ผลการถอดรหัส (E06)', img:'usb', note:'สัญลักษณ์ถอดรหัสได้ 053 อุปกรณ์อยู่ในกลุ่ม M-03'},
 trace:{n:'ร่องรอยดิจิทัล (E08)', img:'id', note:'อุปกรณ์ 053 ถ่ายโอนไฟล์ PROJECT X เวลา 21:47 น. บัญชีต้นกล้าไม่ใช่หลักฐานยืนยันตัวบุคคล'},
 testi:{n:'คำให้การ (E09)', img:'int', note:'บันทึกคำให้การสำคัญของผู้ต้องสงสัย'},
 bak:{n:'อุปกรณ์สำรองข้อมูล (E07)', img:'bak', note:'SCOUT-01 เก็บอุปกรณ์สำรองจากห้องเก็บอุปกรณ์มาได้ รอกู้คืนข้อมูล'},
 doc:{n:'ใบแจ้งซ่อมบำรุง MT-014', img:null, note:'เลขที่ MT-014 · ห้องเซิร์ฟเวอร์ · กลุ่มอุปกรณ์ M-03 · 21:25–21:50 น. (ข้อมูลจำลอง รอภาพเอกสารจริง)'}
};
const MISSIONS = [
 {t:'รับแจ้งเหตุฉุกเฉิน'},{t:'ฐานข้อมูลบุคคล'},{t:'สำรวจสถานที่เกิดเหตุ'},{t:'ปลดล็อกระบบรักษาความปลอดภัย'},{t:'กู้คืนภาพกล้องวงจรปิด'},{t:'ปฏิบัติการหุ่นยนต์ SCOUT-01'},{t:'ข้อความที่มองไม่เห็น'},{t:'ถอดรหัสสัญลักษณ์'},{t:'กู้คืนข้อมูลและแก้ไขคำสั่ง'},{t:'วิเคราะห์ร่องรอยดิจิทัล'},{t:'สอบสวนผู้ต้องสงสัย'},{t:'คำให้การที่ขัดแย้ง'},{t:'สร้างลำดับเหตุการณ์'},{t:'ระบุตัวผู้กระทำผิด'},{t:'ปิดคดี PROJECT X'}
];
const LAB=['id','usb','nb','doc'];

/* ---------- [3] ENGINE ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const state={prefix:'',full:'',nick:'',level:'novice',hints:0,ev:{},seen:{},saved:{},mission:0,done:0,sc:{},reveal:{},hintFn:null,skipFn:null,hud:false};
const store={}; // ชั้นเก็บผลการเล่น — ภายหลังเปลี่ยนเป็น google.script.run ได้ที่จุดเดียว
function savePlay(k,v){store[k]=v;}

const IMG = new Proxy({}, {get:(_,k)=>AssetEngine.getImage(k)||''});
const A={lv:0, on:true, init(){AudioEngine.unlock();},scene(){},play(n){AudioEngine.playSFX(({ok:'success',err:'error',found:'collect',unlock:'success',close:'complete'})[n]||n);},cycle(){this.lv=(this.lv+1)%3;this.on=this.lv!==2;AudioEngine.setVoiceEnabled(this.on);AudioEngine.setVoiceVolume(this.lv===1?.5:1);AudioEngine.setSFXEnabled(this.on);return ['เปิด','เบา','ปิด'][this.lv];}};
const voice=code=>code?AudioEngine.playVoice(code):AudioEngine.stopVoice();
const sfx=n=>A.play(n);
/* --- helpers --- */
function setBg(key,o={}){ A.scene(key); const b=$('#bgimg'); b.src=IMG[key]; b.classList.remove('zoom'); void b.offsetWidth; if(o.zoom)b.classList.add('zoom'); const bg=$('#bg'); bg.style.setProperty('--dim',o.dim??.3); bg.style.setProperty('--blur',(o.blur||0)+'px'); }
async function cut(fn){ $('#wipe').classList.add('on'); sfx('whoosh'); await wait(400); await fn(); await wait(80); $('#wipe').classList.remove('on'); }
function scene(html){ const s=$('#scene'); s.innerHTML=html; return s; }
function toast(t){ const d=document.createElement('div'); d.className='toast pn'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),3300); }
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function holoCard(opts){
  const h=$('#holo'); voice(opts.vo); sfx(opts.red?'alert':'holo'); if(!opts.red)setTimeout(()=>sfx('open'),900);
  h.innerHTML=`<div class="mh ${opts.red?'red':''}"><svg viewBox="0 0 600 340" preserveAspectRatio="none"><path pathLength="1" d="M22 0H578L600 22V318L578 340H22L0 318V22Z"/></svg>${opts.html}<button class="btn g big">${opts.btn||'เริ่มภารกิจ'}</button></div>`;
  h.classList.add('on');
  return new Promise(r=>{ setTimeout(()=>{ $('.btn',h).onclick=()=>{sfx('click');h.classList.remove('on');h.innerHTML='';AudioEngine.stopVoice();r();}; },1700); });
}
async function briefing(n,title,goal,tips){
  state.mission=n; hud();
  await holoCard({html:`<div class="mn">ภารกิจที่ ${String(n).padStart(2,'0')}</div><h2>${title}</h2><p><b>เป้าหมาย:</b> ${goal}</p><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`});
}
async function missionDone(){ state.done=Math.max(state.done,state.mission); hud(); sfx('ok'); toast('ภารกิจสำเร็จ: '+MISSIONS[state.mission-1].t); await wait(1500); }

function award(id,max,wrong){ if(state.sc[id]!=null)return; const f=state.reveal[id]?.6:wrong?.8:1; state.sc[id]=Math.round(max*f*10)/10; savePlay('score',state.sc); setTimeout(saveGame,50); }
function tiers(arr,id){ let n=0; state.hintFn=()=>{ const i=Math.min(n++,arr.length-1); if(i===arr.length-1)state.reveal[id]=1; tip('ivy',arr[i]); }; }
/* HUD + evidence book */
function hud(){ const h=$('#hud'); h.classList.toggle('on',state.hud); if(!state.hud)return;
  const n=Object.keys(state.ev).length, m=MISSIONS[state.mission-1];
  h.innerHTML=`<div class="hm">ภารกิจ ${state.mission||''}${m?' · '+m.t:''}</div><div class="hp">${Array.from({length:15},(_,i)=>`<i class="${i<state.done?'d':i===state.mission-1?'c':''}"></i>`).join('')}</div><div class="hb"><button class="btn" id="bEv">หลักฐาน ${n}/${Object.keys(EV).length}</button>${LEVELS[state.level].hint===null?'':'<button class="btn" id="bHint">คำใบ้</button>'}<button class="btn" id="bSnd">เสียง: ${['เปิด','เบา','ปิด'][A.lv]}</button>${DEV?'<button class="btn g" id="bSkip">ข้าม</button>':''}</div>`;
  $('#bEv').onclick=()=>{sfx('click');toggleBook();};
  const bh=$('#bHint'); if(bh)bh.onclick=()=>{ if(state.hintFn){state.hints++; state.hintFn();} else tip('ivy','ตอนนี้ยังไม่มีคำใบ้พิเศษค่ะ ลองสังเกตให้ละเอียดก่อนนะ'); };
  $('#bSnd').onclick=()=>{ A.init(); $('#bSnd').textContent='เสียง: '+A.cycle(); sfx('click'); };
  const bs=$('#bSkip'); if(bs)bs.onclick=()=>state.skipFn&&state.skipFn();
}
function toggleBook(force){ const b=$('#book'); const on=force??!b.classList.contains('on');
  b.innerHTML=`<h3>สมุดรวบรวมหลักฐาน</h3>`+Object.entries(EV).map(([k,e])=>{ const got=state.ev[k], im=got&&e.img?IMG[e.img]:''; return `<div class="ev ${got?'':'no'}"><img src="${im||'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E'}" alt=""><div><b>${got?e.n:'หลักฐานที่ยังไม่พบ'}</b><br>${got?e.note:'ค้นหาในห้องวิจัยเพื่อเก็บหลักฐานชิ้นนี้'}</div></div>`; }).join('')+`<button class="btn" style="margin-top:6px" id="bkc">ปิด</button>`;
  b.classList.toggle('on',on); $('#bkc').onclick=()=>toggleBook(false); }
function collect(k){ if(state.ev[k])return; state.ev[k]=true; setTimeout(saveGame,50); sfx('ok'); toast('ได้รับหลักฐาน: '+EV[k].n); hud(); savePlay('evidence',Object.keys(state.ev)); }

/* zoom/pan + swipe */
function zoomable(wrap,inner,onSwipe){ let s=1,x=0,y=0,d=null,max=3.2;
  const ap=()=>inner.style.transform=`translate(${x}px,${y}px) scale(${s})`;
  const clamp=()=>{ const lx=(s-1)*wrap.clientWidth/2,ly=(s-1)*wrap.clientHeight/2; x=Math.max(-lx,Math.min(lx,x)); y=Math.max(-ly,Math.min(ly,y)); };
  const set=v=>{ s=Math.min(max,Math.max(1,v)); if(s===1)x=y=0; clamp(); ap(); };
  wrap.addEventListener('wheel',e=>{e.preventDefault();set(s+(e.deltaY<0?.3:-.3));},{passive:false});
  wrap.addEventListener('pointerdown',e=>{ d={px:e.clientX,py:e.clientY,x,y}; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove',e=>{ if(!d||s===1)return; x=d.x+e.clientX-d.px; y=d.y+e.clientY-d.py; clamp(); ap(); });
  wrap.addEventListener('pointerup',e=>{ if(d&&s===1&&onSwipe){ const dx=e.clientX-d.px; if(Math.abs(dx)>50)onSwipe(dx<0?1:-1); } d=null; });
  return {in:()=>set(s+.6),out:()=>set(s-.6),reset:()=>set(1)};
}
const zbtns=`<div class="zc"><button class="btn" data-z="out">ย่อ</button><button class="btn" data-z="in">ซูมเข้า</button><button class="btn" data-z="reset">เต็มภาพ</button></div>`;
function bindZ(root,z){ $$('[data-z]',root).forEach(b=>b.onclick=()=>{sfx('click');z[b.dataset.z]();}); }

/* FX: particles + parallax */
(function(){ const c=$('#fx'),x=c.getContext('2d'); let w,h,P=[];
  const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.round(Math.min(60,w/28))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.25+.05,g:Math.random()<.3}));};
  rs(); addEventListener('resize',rs);
  (function f(){ x.clearRect(0,0,w,h); for(const p of P){ p.y-=p.v; p.x+=Math.sin(p.y/40)*.15; if(p.y<-4){p.y=h+4;p.x=Math.random()*w;} x.fillStyle=p.g?'rgba(216,170,83,.55)':'rgba(53,230,255,.45)'; x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill(); } requestAnimationFrame(f); })();
  addEventListener('pointermove',e=>{ const s=$('#bg').style; s.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3)); s.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3)); });
})();
const once=()=>A.init(); ['pointerdown','keydown'].forEach(e=>addEventListener(e,once,{passive:true}));


/* ---------- [4] MISSIONS ---------- */
function form(){ return new Promise(res=>cut(async()=>{
  setBg('exterior',{zoom:true,dim:.45,blur:3});
  const pre=['เด็กชาย','เด็กหญิง','นาย','นางสาว','นาง'];
  scene(`<div class="form"><div class="fm pn"><h2>ลงทะเบียนเจ้าหน้าที่ใหม่</h2><p class="s">กรอกข้อมูลก่อนเริ่มปฏิบัติการ ไม่ต้องสมัครสมาชิก</p>
   <label>คำนำหน้าชื่อ</label><div class="chips" id="pre">${pre.map(p=>`<button class="chip" data-v="${p}">${p}</button>`).join('')}</div>
   <label>ชื่อจริง–นามสกุล (ใช้บนเกียรติบัตร)</label><input type="text" id="full" placeholder="เช่น สมชาย ใจดี" autocomplete="off" maxlength="60">
   <label>ชื่อเล่น (ตัวละครจะเรียกคุณว่า “เจ้าหน้าที่ …”)</label><input type="text" id="nick" placeholder="เช่น บีม" autocomplete="off" maxlength="14">
   <label>ระดับความท้าทาย</label><div class="lv" id="lv">${Object.entries(LEVELS).map(([k,v])=>`<button class="chip ${k==='novice'?'on':''}" data-v="${k}"><b>${v.t}</b><small>${v.age}</small><small>${v.d}</small></button>`).join('')}</div>
   <div class="err" id="err"></div><button class="btn g big" id="start" disabled>เริ่มปฏิบัติการ</button></div></div>`);
  let pv='';
  const chk=()=>{ const f=$('#full').value.trim().split(/\s+/).filter(Boolean),n=$('#nick').value.trim(); const ok=pv&&f.length>=2&&n.length>=1; $('#start').disabled=!ok; $('#err').textContent=ok?'':(!pv?'เลือกคำนำหน้าชื่อ':f.length<2?'พิมพ์ชื่อและนามสกุล เว้นวรรคระหว่างกัน':'ใส่ชื่อเล่น'); return ok; };
  $$('#pre .chip').forEach(b=>b.onclick=()=>{ $$('#pre .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');pv=b.dataset.v;sfx('click');chk(); });
  $$('#lv .chip').forEach(b=>b.onclick=()=>{ $$('#lv .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');state.level=b.dataset.v;sfx('click'); });
  $('#full').oninput=chk;$('#nick').oninput=chk;
  $('#start').onclick=()=>{ if(!chk())return; Object.assign(state,{prefix:pv,full:$('#full').value.trim(),nick:$('#nick').value.trim()}); savePlay('player',{prefix:state.prefix,full:state.full,nick:state.nick,level:state.level}); sfx('unlock'); res(); };
})); }

async function M01(){
  await cut(async()=>{ state.hud=false;hud(); setBg('exterior',{zoom:true,dim:.35}); scene(`<div class="cine"><b>NEXUS · ศูนย์วิจัยและพัฒนาเทคโนโลยีขั้นสูง</b><span>14 ธันวาคม 2569 · 22:00 น.</span></div>`); });
  await wait(2200); $('#app').classList.add('alarm'); sfx('alert'); await wait(3000);
  await cut(async()=>{ $('#app').classList.remove('alarm'); setBg('cmd',{dim:.45}); scene(''); state.hud=true; });
  await briefing(1,'รับแจ้งเหตุฉุกเฉิน','รับฟังรายงานจากผู้บัญชาการ และทำความเข้าใจสถานการณ์ของคดี',['แตะที่กล่องข้อความเพื่ออ่านต่อ','คำใบ้จะมาจากเจ้าหน้าที่ไอวี่']);
  await talk([
   ['akara','เจ้าหน้าที่ {nick} ขอบคุณที่มาถึงทันเวลา ตอนนี้ศูนย์วิจัย NEXUS อยู่ในสถานการณ์ฉุกเฉิน','M01_AKR_01'],
   ['akara','เวลา 21:47 น. ไฟล์ข้อมูลสำคัญของ PROJECT X ถูกถ่ายโอนออกจากระบบ และกล้องวงจรปิดบางตัวหยุดทำงานก่อนหน้านั้นไม่นาน','M01_AKR_02'],
   ['ivy','สวัสดีค่ะ ฉันไอวี่ ผู้ช่วยสืบสวนของคุณ ฉันจะช่วยอธิบายระบบและให้คำใบ้เมื่อคุณต้องการนะคะ','M01_IVY_01'],
   ['akara','มีอีกเรื่องที่ต้องให้คุณดู ระบบได้รับข้อความนี้เมื่อ 21:49 น.','M01_AKR_03']
  ]);
  await holoCard({red:true,vo:'M01_UNK_01',btn:'รับทราบ',html:`<div class="mn">ข้อความไม่ทราบที่มา · 21:49 น.</div><h2>UNKNOWN</h2><p class="gq">“คุณไม่มีทางรู้ว่าฉันเป็นใคร เพราะทุกสิ่งที่คุณเห็น อาจไม่ใช่ความจริง”</p>`});
  await talk([
   ['akara','จำไว้ว่าเราจะไม่สรุปจากสิ่งที่เห็นเพียงผิวเผิน ทุกข้อสรุปต้องมีหลักฐานรองรับ','M01_AKR_04'],
   ['ivy','เริ่มจากทำความรู้จักผู้ต้องสงสัยทั้ง 9 คนในฐานข้อมูลบุคคลก่อนเลยค่ะ ตามฉันมาเลย','M01_IVY_02']
  ]);
  await cut(async()=>{ scene(`<div class="kp"><div style="text-align:center"><img src="${IMG.dos}" alt="แฟ้มคดี PROJECT X" style="max-height:56dvh;max-width:90vw;filter:drop-shadow(0 0 24px #35e6ff88)"><div><button class="btn g big" id="od">เปิดแฟ้มคดี</button></div></div></div>`); });
  await new Promise(r=>{$('#od').onclick=()=>{sfx('click');r();};});
  await holoCard({btn:'รับภารกิจ',html:`<div class="mn">แฟ้มคดี CASE 001</div><h2>PROJECT X</h2><p>ประเภทคดี: โจรกรรมข้อมูล<br>เวลาเกิดเหตุ: 21:47 น. · สถานที่: ศูนย์วิจัย NEXUS<br>ผู้เกี่ยวข้อง: 9 คน</p><ul><li>เป้าหมาย: ตรวจสอบบุคลากรที่เกี่ยวข้องกับคดี</li></ul>`});
  await missionDone();
}

function M02(){ return new Promise(async res=>{
  await cut(async()=>{ setBg('cmd',{dim:.55,blur:4}); scene(''); });
  await briefing(2,'ฐานข้อมูลบุคคล','เปิดแฟ้มผู้ต้องสงสัยให้ครบทั้ง 9 คน แล้วจัดกลุ่มตามฝ่ายงาน',['ดูหน้าที่ สิทธิ์เข้าถึงระบบ และคำให้การ','สิทธิ์เข้าถึงระบบ ไม่ได้แปลว่าคนนั้นทำผิด']);
  await talk([['ivy','นี่คือแฟ้มผู้ต้องสงสัยทั้ง 9 คนค่ะ เปิดดูทีละคน ดูหน้าที่ สิทธิ์เข้าถึงระบบ และคำให้การนะคะ','M02_IVY_01']]);
  let g='research',cur=null,tipped=false;
  const draw=()=>{
    const list=SUSPECTS;
    scene(`<div class="db"><aside class="dbl"><div class="lst">${list.map(s=>`<button class="it ${cur===s.id?'on':''} ${state.seen[s.id]?'v':''}" data-id="${s.id}"><img src="${IMG[s.img]}" alt=""><span>${s.n}<small>${s.role}</small></span></button>`).join('')}</div></aside>
     <div class="dbc">${cur?`<img src="${IMG[SUSPECTS.find(s=>s.id===cur).img]}" alt="">`:''}</div>
     <section class="dbr pn">${cur?info(SUSPECTS.find(s=>s.id===cur)):'<h3>เลือกบุคคลจากรายชื่อ</h3><p class="mut">แตะชื่อเพื่อเปิดแฟ้มข้อมูล</p>'}<div class="dbn"><span>เปิดแล้ว ${Object.keys(state.seen).length}/9</span><button class="btn g" id="dn" ${Object.keys(state.seen).length<9?'disabled':''}>ปิดฐานข้อมูล</button></div></section></div>`);
    $$('.it').forEach(b=>b.onclick=()=>{cur=b.dataset.id;state.seen[cur]=1;sfx('open');draw(); if(Object.keys(state.seen).length===9&&!tipped){tipped=true;tip('ivy','เปิดครบทั้ง 9 คนแล้วค่ะ อย่าลืมว่าสิทธิ์เข้าถึงระบบไม่ได้แปลว่าคนนั้นทำผิดนะ','M02_IVY_03');}});
    $('#dn').onclick=()=>{sfx('click');groupStep(res);};
  };
  const info=s=>`<h3>${s.n}</h3><div class="rl">${s.id} · ${s.role}</div><dl><dt>หน้าที่</dt><dd>${s.duty}</dd><dt>สิทธิ์เข้าถึงระบบ</dt><dd>${s.acc}</dd><dt>ข้อมูลที่เกี่ยวข้องกับเหตุการณ์</dt><dd>${s.bio}</dd></dl>`;
  state.hintFn=()=>tip('ivy','ลองดูหน้าที่ของแต่ละคนก่อนค่ะ คนที่ทำงานเกี่ยวกับการพัฒนาโครงการอาจอยู่คนละฝ่ายกับคนที่ดูแลระบบ','M02_IVY_02');
  state.skipFn=()=>{SUSPECTS.forEach(s=>state.seen[s.id]=1);draw();};
  draw();
}).then(async w=>{ state.hintFn=state.skipFn=null; award('m2',5,w||0); await missionDone(); }); }

function groupStep(res){ let sel=null,wrong=0,asg={}; tiers(['ดูหน้าที่ของแต่ละคนก่อนค่ะ','คนที่ทำงานพัฒนาโครงการอยู่คนละฝ่ายกับคนที่ดูแลระบบและความปลอดภัย','วิจัยและพัฒนา: นที ไอริน มินตรา วายุ · เทคนิค: ภาคิน ธันวา รินรดา · สนับสนุน: พิมพ์ดาว ต้นกล้า'],'m2');
 const draw=(chk)=>{ scene(`<div class="cc"><div class="mut">จัดกลุ่มบุคลากรตามลักษณะงาน — แตะชื่อ แล้วแตะกลุ่ม (แตะชื่อในกลุ่มเพื่อนำออก)</div><div class="cr2">${SUSPECTS.filter(p=>!asg[p.id]).map(p=>`<button class="cd ${sel===p.id?'sel':''}" data-p="${p.id}">${p.n} · ${p.role}</button>`).join('')||'<span class="mut">จัดครบทุกคนแล้ว</span>'}</div><div class="cr2" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${Object.entries(GROUPS).map(([k,v])=>`<div class="slot pn" data-g="${k}" style="min-height:120px"><b>${v}</b>${SUSPECTS.filter(p=>asg[p.id]===k).map(p=>`<button class="cd ${chk&&p.g!==k?'bad':''}" data-p="${p.id}" style="width:100%">${p.n}${chk?(p.g===k?' ✓':' ✗'):''}</button>`).join('')}</div>`).join('')}</div><button class="btn g big" id="gc" ${Object.keys(asg).length<9?'disabled':''}>ตรวจสอบการจัดกลุ่ม</button></div>`);
  $$('[data-p]').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.p; if(asg[id]){delete asg[id];sfx('click');draw();return;} sel=sel===id?null:id;sfx('click');draw();});
  $$('.slot[data-g]').forEach(z=>z.onclick=()=>{ if(!sel)return; asg[sel]=z.dataset.g; sel=null; sfx('open'); draw(); });
  $('#gc').onclick=()=>{ if(SUSPECTS.every(p=>asg[p.id]===p.g)){ sfx('ok'); res(wrong); } else { wrong++; sfx('err'); draw(true); tip('ivy','บางคนยังอยู่ผิดกลุ่มค่ะ ดูเครื่องหมาย ✗ แล้วลองย้ายใหม่นะคะ'); } }; };
 state.skipFn=()=>{SUSPECTS.forEach(p=>asg[p.id]=p.g);draw();$('#gc').click();}; draw(); }
/* --- M03: lab + inspectors --- */
const SPR={ id:{x:31,y:48,w:6.5,tag:'บัตรพนักงาน'}, usb:{x:41,y:56.5,w:9,tag:'แฟลชไดรฟ์'}, nb:{x:52,y:49.5,w:14,tag:'สมุดบันทึก'}, doc:{x:24,y:50,w:7,tag:'เอกสารซ่อมบำรุง'} };
const DOCSVG=`<svg viewBox="0 0 60 80"><rect x="2" y="2" width="56" height="76" fill="#f3ead2" stroke="#d8aa53" stroke-width="3"/><rect x="2" y="2" width="56" height="12" fill="#0d1d3f"/><g stroke="#9a8d6a" stroke-width="2"><path d="M8 26h44M8 34h44M8 42h30M8 54h44M8 62h40"/></g></svg>`;

function M03(){ return new Promise(async res=>{
  await cut(async()=>{ setBg('lab',{dim:.6,blur:6}); scene(''); });
  await briefing(3,'สำรวจสถานที่เกิดเหตุ','ค้นหาหลักฐานในห้องวิจัย PROJECT X ให้ครบ 4 ชิ้น และตรวจสอบแต่ละชิ้นอย่างละเอียด',['แตะวัตถุในห้องเพื่อตรวจสอบ','บัตรพนักงาน · แฟลชไดรฟ์ · สมุดบันทึก · เอกสารซ่อมบำรุง']);
  await talk([['akara','ห้องวิจัยแห่งนี้คือจุดที่ข้อมูลถูกเข้าถึงครั้งสุดท้าย ตรวจดูทุกอย่างให้ละเอียด','M03_AKR_01'],['ivy','แตะวัตถุที่เรืองแสงเพื่อตรวจสอบได้เลยค่ะ ถ้าติดขัดกดปุ่มคำใบ้มาหาฉันนะ!','M03_IVY_01']]);
  const gl=state.level==='novice'?'gl1':state.level==='trainee'?'gl2':'';
  let closed=false;
  const draw=()=>{
    state.hud=true;hud();
    scene(`<div class="lab"><div class="room ${gl}"><img class="rbg" src="${IMG.lab}" alt="ห้องวิจัย PROJECT X">${Object.entries(SPR).map(([k,p])=>`<button class="sp ${state.ev[k]?'got':''}" data-k="${k}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%" aria-label="${p.tag}">${k==='doc'?DOCSVG:`<img src="${IMG[EV[k].img]}" alt="">`}<span class="tag">${p.tag}${state.ev[k]?' ✓':''}</span></button>`).join('')}</div></div>`+(LAB.every(k=>state.ev[k])?`<div class="labbar"><button class="btn g big" id="fin">สรุปการสำรวจ</button></div>`:''));
    const lab=$('.lab'); lab.scrollLeft=(lab.scrollWidth-lab.clientWidth)/2;
    $$('.sp').forEach(b=>b.onclick=async()=>{ sfx('open'); state.hintFn=null; await INSPECT[b.dataset.k](); draw(); setHint(); if(LAB.every(k=>state.ev[k]))talk([['ivy','ครบทั้ง 4 ชิ้นแล้วค่ะ! สมุดหน้าสามมีรอยแปลกๆ ไว้เราค่อยกลับมาตรวจด้วยไฟ UV ในภารกิจถัดไปนะ','M03_IVY_05']]); });
    const f=$('#fin'); if(f)f.onclick=()=>{sfx('click');res();};
  };
  const setHint=()=>{ state.hintFn=()=>{ const left=Object.keys(SPR).filter(k=>!state.ev[k]); if(!left.length){tip('ivy','เก็บครบแล้วค่ะ กด “สรุปการสำรวจ” ได้เลย');return;} const k=left[0]; const el=$(`.sp[data-k="${k}"]`); if(el){el.classList.add('hint');el.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});setTimeout(()=>el.classList.remove('hint'),4000);} tip('ivy',`ลองดูบริเวณที่วงแหวนสีทองกระพริบนะคะ น่าจะเป็น${SPR[k].tag}`); }; state.skipFn=()=>{Object.keys(EV).forEach(collect);draw();}; };
  setHint(); draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; award('m3',10,0); await missionDone(); }); }

const INSPECT={
 id(){ return new Promise(res=>{ let scanned=false;
  scene(`<div class="insp"><div class="io"><div class="zw" id="zw"><div class="zi" id="zi"><img src="${IMG.id}" alt="บัตรพนักงาน NEXUS"><div class="beam" id="bm"></div></div></div>${zbtns}</div><div class="ip pn" id="ip"><h3>ตรวจสอบบัตรพนักงาน</h3><p class="mut">ซูมดูรายละเอียดบนบัตร แล้วกดสแกนเพื่ออ่านสิทธิ์เข้าถึงระบบ</p><div id="ln"></div><div class="acts"><button class="btn g" id="sc">สแกนบัตร</button><button class="btn" id="sv" disabled>บันทึกเป็นหลักฐาน</button><button class="btn" id="bk">กลับห้องวิจัย</button></div></div></div>`);
  const z=zoomable($('#zw'),$('#zi')); bindZ(document,z);
  $('#sc').onclick=async()=>{ if(scanned)return; scanned=true; $('#sc').disabled=true; sfx('scan'); $('#bm').classList.add('go'); await wait(1700); sfx('holo');
    const L=[['ชื่อ: ต้นกล้า · รหัส NX-007',''],['ตำแหน่ง: นักศึกษาฝึกงาน · ระดับสิทธิ์ 2',''],['เข้าได้: ห้องวิจัย · ห้องพักผ่อน · คลังเอกสาร','ok'],['เข้าไม่ได้: ห้องเซิร์ฟเวอร์ · ระบบซ่อมบำรุง','bad']];
    for(const [t,c] of L){ $('#ln').insertAdjacentHTML('beforeend',`<div class="ln ${c}">${t}</div>`); sfx('type'); await wait(450); }
    tip('ivy','น่าสนใจค่ะ! บัตรนี้ไม่มีสิทธิ์เข้าห้องเซิร์ฟเวอร์เลย ลองเก็บข้อนี้ไว้เทียบกับประวัติระบบนะ','M03_IVY_02'); $('#sv').disabled=false; };
  $('#sv').onclick=()=>{ collect('id'); $('#sv').disabled=true; };
  $('#bk').onclick=()=>{sfx('click');res();};
  state.skipFn=()=>{collect('id');res();}; }); },

 nb(){ return new Promise(res=>{ const pages=[['nb1','12 ธ.ค. — บันทึกการปฏิบัติงาน','บันทึกการตรวจระบบจัดเก็บข้อมูล เวลาและสถานะปกติ มีข้อความถึงฝ่ายเทคนิคท้ายหน้า'],['nb2','13 ธ.ค. — รายการตรวจสอบระบบ','ผลตรวจระบบทั้งหมดปกติ ยกเว้นระบบจัดเก็บข้อมูลที่มีเครื่องหมายเตือน'],['nb3','14 ธ.ค. — แผนการซ่อมบำรุง','หน้าสุดท้ายก่อนเกิดเหตุ ระบุพื้นที่และกลุ่มอุปกรณ์ที่จะซ่อม มีรอยหมึกจางๆ ใกล้กรอบสีฟ้า ซึ่งอาจมองไม่เห็นด้วยตาเปล่า']];
  let i=0; const seen=new Set([0]);
  scene(`<div class="insp"><div class="io"><div class="zw" id="zw"><div class="zi" id="zi"><img id="pg" src="${IMG[pages[0][0]]}" alt="สมุดบันทึก NEXUS"></div></div>${zbtns}<div class="zc"><button class="btn" id="pv">‹ หน้าก่อน</button><span id="pn" style="align-self:center">1/3</span><button class="btn" id="nx">หน้าถัดไป ›</button></div></div><div class="ip pn"><h3 id="pt"></h3><p id="pd" class="mut"></p><div id="uv"></div><div class="acts"><button class="btn g" id="sv" disabled>บันทึกเป็นหลักฐาน</button><button class="btn" id="bk">กลับห้องวิจัย</button></div></div></div>`);
  const go=d=>{ const n=i+d; if(n<0||n>2)return; i=n; seen.add(i); sfx('page'); const im=$('#pg'),zi=$('#zi'); im.src=IMG[pages[i][0]]; zi.classList.remove('flip'); void zi.offsetWidth; zi.classList.add('flip'); show(); };
  const show=()=>{ $('#pn').textContent=`${i+1}/3`; $('#pt').textContent=pages[i][1]; $('#pd').textContent=pages[i][2]; $('#sv').disabled=seen.size<3||!!state.ev.nb;
    $('#uv').innerHTML=i===2?`<div class="ln">พบรอยหมึกจาง ๆ ควรตรวจสอบภายหลัง</div>`:''; };
  const z=zoomable($('#zw'),$('#zi'),go); bindZ(document,z);
  $('#pv').onclick=()=>go(-1); $('#nx').onclick=()=>go(1);
  $('#sv').onclick=()=>{collect('nb');$('#sv').disabled=true;tip('ivy','หน้าที่ 3 มีรอยหมึกแปลกๆ ค่ะ เก็บไว้ก่อน เดี๋ยวเราค่อยกลับมาตรวจด้วยแสง UV','M03_IVY_04');};
  $('#bk').onclick=()=>{sfx('click');res();}; show();
  state.skipFn=()=>{collect('nb');res();}; }); },

 usb(){ return new Promise(res=>{
  scene(`<div class="insp"><div class="io"><div class="zw" id="zw"><div class="zi" id="zi"><img src="${IMG.usb}" alt="แฟลชไดรฟ์ NEXUS"></div></div>${zbtns}</div><div class="ip pn"><h3>ตรวจสอบแฟลชไดรฟ์</h3><p class="mut">ตัวอุปกรณ์มีโลโก้ NEXUS และไฟสถานะสีฟ้า ยังไม่รู้ว่าข้างในมีข้อมูลอะไร ลองนำไปเชื่อมต่อกับคอมพิวเตอร์ของห้องวิจัย</p><div class="acts"><button class="btn g" id="pl">เสียบเข้าคอมพิวเตอร์</button><button class="btn" id="bk">กลับห้องวิจัย</button></div></div></div>`);
  const z=zoomable($('#zw'),$('#zi')); bindZ(document,z);
  $('#bk').onclick=()=>{sfx('click');res();}; state.skipFn=()=>{collect('usb');res();};
  $('#pl').onclick=async()=>{ sfx('click');
   const FILES=[{k:'log',n:'บันทึกซ่อมบำรุง',rel:1,b:`<p><b>MT-014 · บันทึกการซ่อมบำรุง</b></p><p>พื้นที่: ห้องเซิร์ฟเวอร์<br>ผู้รับผิดชอบ: ฝ่ายเทคนิค IT<br>สถานะ: เริ่มช่วงซ่อมบำรุงแล้ว ยังไม่ปิดงาน<br>หมายเหตุ: มีการเบิกอุปกรณ์สำรองก่อนเริ่มงาน</p>`},
    {k:'dev',n:'รหัสอุปกรณ์',rel:1,b:`<p><b>กลุ่มอุปกรณ์สำรอง: ยังไม่ทราบ</b></p><p>หมายเลขอุปกรณ์ถูกเข้ารหัสด้วยสัญลักษณ์:</p><p class="hx" style="font-size:2.6cqw">△ □ ⬡</p><p>ต้องใช้ตารางถอดรหัสสัญลักษณ์จึงจะอ่านเป็นตัวเลขได้</p>`},
    {k:'tx',n:'ประวัติถ่ายโอน',rel:1,b:`<table><tr><th>เวลา</th><th>บัญชี</th><th>เหตุการณ์</th></tr><tr><td>21:42</td><td>nx007</td><td>เข้าสู่ระบบ</td></tr><tr><td>21:47</td><td>nx007</td><td>ถ่ายโอน PROJECT_X.pkg ไปยังอุปกรณ์ภายนอก</td></tr><tr><td>21:48</td><td>ระบบ</td><td>เครือข่ายแจ้งความผิดปกติ</td></tr></table>`},
    {k:'help',n:'คำแนะนำการใช้งาน',rel:0,b:`<p><b>คำแนะนำการใช้งานแฟลชไดรฟ์</b></p><p>1. ถอดอุปกรณ์อย่างปลอดภัยทุกครั้ง<br>2. ห้ามนำออกนอกศูนย์โดยไม่ได้รับอนุญาต<br>3. ติดต่อฝ่ายเทคนิคเมื่อพบความผิดปกติ</p>`}];
   const insp=$('.insp');
   insp.innerHTML=`<div class="pc"><div class="mon"><div class="scr" id="scr"></div></div><img class="plug" id="plug" src="${IMG.usb}" alt=""></div>`;
   await wait(200); $('#plug').classList.add('in'); sfx('usb'); await wait(900);
   const scr=$('#scr'); const lines=['NEXUS BIOS 4.2','ตรวจพบอุปกรณ์ใหม่: แฟลชไดรฟ์ NEXUS (E:)','กำลังเริ่มระบบ NEXUS OS ...','โหลดโมดูลความปลอดภัย ... สำเร็จ'];
   scr.innerHTML='<div class="boot" id="bt"></div>'; for(const l of lines){ $('#bt').insertAdjacentHTML('beforeend',`<p>&gt; ${l}</p>`); sfx('type'); await wait(600); }
   await wait(500); sfx('open');
   const ic=k=>`<svg viewBox="0 0 48 48"><path d="M8 4h22l10 10v30H8z" fill="#0d1d3f" stroke="#35e6ff" stroke-width="2"/><path d="M30 4v10h10" fill="none" stroke="#35e6ff" stroke-width="2"/><path d="M14 24h20M14 30h20M14 36h12" stroke="#d8aa53" stroke-width="2"/></svg>`;
   let msg='เชื่อมต่อแล้ว — เปิดไฟล์และบันทึกข้อมูลที่เกี่ยวข้องกับคดี';
   const desk=(open)=>{ const n=Object.keys(state.saved).length;
    scr.innerHTML=`<div class="dsk"><svg class="wm" viewBox="0 0 60 60"><path d="M30 4l22 13v26L30 56 8 43V17z" fill="none" stroke="#d8aa53" stroke-width="3"/></svg><div class="icons">${FILES.map(f=>`<button class="ico ${state.saved[f.k]?'sv':''}" data-f="${f.k}">${ic()}${f.n}</button>`).join('')}</div>${open?`<div class="win"><div class="wt"><span>${open.n}</span><button id="wx" aria-label="ปิด">X</button></div><div class="wb">${open.b}<button class="btn g" id="ws">บันทึกเป็นหลักฐาน</button></div></div>`:''}<div class="tb"><svg viewBox="0 0 60 60"><path d="M30 4l22 13v26L30 56 8 43V17z" fill="#d8aa53"/></svg><span class="st">${msg}</span><span>E: แฟลชไดรฟ์ · ${n}/3 · 21:58</span></div></div>`;
    $$('.ico',scr).forEach(b=>b.ondblclick=b.onclick=()=>{ sfx('open'); const f=FILES.find(x=>x.k===b.dataset.f); msg='กำลังอ่าน: '+f.n; desk(f); });
    if(open){ $('#wx').onclick=()=>{sfx('click');msg='ปิดไฟล์แล้ว';desk();};
      $('#ws').onclick=()=>{ if(!open.rel){ sfx('err'); msg='ไฟล์นี้ไม่เกี่ยวข้องกับคดี — ไม่ได้บันทึก'; tip('ivy','ไฟล์คำแนะนำทั่วไปไม่ช่วยคดีค่ะ ลองดูไฟล์ที่เกี่ยวกับเวลาและอุปกรณ์'); desk(open); return; }
        state.saved[open.k]=1; sfx('ok'); msg='บันทึกแล้ว: '+open.n; if(Object.keys(state.saved).length===3){ collect('usb'); msg='บันทึกข้อมูลสำคัญครบแล้ว'; tip('ivy','ได้ข้อมูลสำคัญแล้วค่ะ! รหัสอุปกรณ์ยังถูกซ่อนด้วยสัญลักษณ์ ต้องถอดรหัสภายหลัง','M03_IVY_03'); } desk(open); }; }
   };
   desk();
   const back=document.createElement('button'); back.className='btn'; back.textContent='ถอดแฟลชไดรฟ์ กลับห้องวิจัย'; back.onclick=()=>{sfx('usb');res();}; $('.pc').appendChild(back);
  }; }); },

 doc(){ return new Promise(res=>{ const L=[['เลขที่เอกสาร MT-014',0],['พื้นที่ดำเนินงาน: ห้องเซิร์ฟเวอร์',1],['วันที่จัดทำ: 14 ธันวาคม 2569',0],['กลุ่มอุปกรณ์ที่เกี่ยวข้อง: M-03',1],['ช่วงเวลาซ่อมบำรุง: 21:25–21:50 น.',1],['ผู้รับผิดชอบ: ทีมเทคนิค',1],['หมายเหตุ: ดำเนินการรอบกลางคืน',0]];
  chShuffle(L); const real=getImg('maintenance_doc'); let n=0;
  scene(`<div class="insp"><div class="io"><div class="zw" id="zw"><div class="zi" id="zi">${real?`<img src="${real}" alt="ใบแจ้งซ่อมบำรุง">`:`<div class="ph"><b>ภาพเอกสารฉบับจริงยังไม่พร้อม</b><span>ช่องสำหรับไฟล์ ${PENDING.maintenance_doc.file}</span><span>ระบบด้านขวาใช้ข้อมูลจำลองชั่วคราว</span></div>`}</div></div>${real?zbtns:''}</div><div class="ip pn"><h3>ตรวจสอบใบแจ้งซ่อมบำรุง</h3><p class="mut">เลือก 4 ข้อ: สถานที่ กลุ่มอุปกรณ์ ช่วงเวลา และทีมรับผิดชอบ</p>${L.map((l,i)=>`<button class="sel" data-i="${i}">${l[0]}</button>`).join('')}<div class="acts"><button class="btn g" id="sv" disabled>บันทึกเป็นหลักฐาน</button><button class="btn" id="bk">กลับห้องวิจัย</button></div></div></div>`);
  if(real)bindZ(document,zoomable($('#zw'),$('#zi')));
  $$('.sel').forEach(b=>b.onclick=()=>{ const l=L[b.dataset.i]; if(b.classList.contains('on'))return; if(l[1]){b.classList.add('on');n++;sfx('open'); if(n===4){$('#sv').disabled=!!state.ev.doc;sfx('holo');} } else { b.classList.add('no');sfx('err');setTimeout(()=>b.classList.remove('no'),500); tip('ivy','ข้อนี้ไม่เกี่ยวกับเวลา สถานที่ หรืออุปกรณ์ของเหตุการณ์ค่ะ'); } });
  $('#sv').onclick=()=>{collect('doc');$('#sv').disabled=true;};
  $('#bk').onclick=()=>{sfx('click');res();}; state.skipFn=()=>{collect('doc');res();}; }); }
};


/* ---------- Chapter 02 ---------- */
function M04(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('cor',{dim:.45,blur:3}); scene(''); });
 await briefing(4,'ปลดล็อกระบบรักษาความปลอดภัย','หาตัวเลขที่หายไปในแบบรูป แล้วกรอกบนแป้นเพื่อเปิดประตูห้องควบคุม',['ดูความสัมพันธ์ของตัวเลขที่อยู่ติดกัน','ตอบผิดได้ ลองใหม่ได้เสมอ']);
 await talk([['ivy','ประตูถูกล็อกเพราะระบบฉุกเฉินค่ะ ระบบยืนยันตัวตนของเจ้าหน้าที่สืบสวนยังทำงานอยู่ ลองหาตัวเลขที่หายไปเพื่อเปิดประตูนะคะ','M04_IVY_01']]);
 const P={novice:{s:['02','04','08','16'],a:'32',h:['ลองดูว่าตัวเลขแต่ละตัวเปลี่ยนจากตัวก่อนหน้าอย่างไรนะคะ','ตัวเลขแต่ละตัวมีค่าเป็นสองเท่าของตัวก่อนหน้าค่ะ','ลองนำ 16 คูณด้วย 2 ดูนะคะ']},
  trainee:{s:['03','06','12','24'],a:'48',h:['สังเกตความสัมพันธ์ของตัวเลขที่อยู่ติดกันดูนะคะ','ตัวเลขแต่ละตัวเป็นสองเท่าของตัวก่อนหน้าค่ะ','ลองนำ 24 คูณด้วย 2 ดูนะคะ']},
  pro:{s:['02','05','11','23'],a:'47',h:['ลองดูผลต่างและอัตราส่วนของตัวเลขที่อยู่ติดกันนะคะ','ตัวถัดไปได้จากการคูณสอง แล้วบวกอีกเล็กน้อยค่ะ','ลองนำ 23 คูณ 2 แล้วบวก 1 ดูนะคะ']}}[state.level];
 let v='',wrong=0,done=false; tiers(P.h,'m4');
 scene(`<div class="kp"><div class="pn kpi"><div class="mut">แป้นยืนยันตัวตน (ปริศนาฝึกจำลองของ NEXUS)</div><div class="seq">${P.s.join(' — ')} — ?</div><div class="dp" id="dp">&nbsp;</div><div class="mut" id="kst">สถานะประตู: ล็อก</div><div class="keys" style="margin-top:10px">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}<button class="btn" id="kc">ลบ</button><button class="btn" data-n="0">0</button><button class="btn g" id="ko">ยืนยัน</button></div></div></div>`);
 const sh=()=>{$('#dp').innerHTML=v||'&nbsp;';$('#dp').className='dp';};
 const press=n=>{ if(done||v.length>=3)return; v+=n; sfx('click'); sh(); };
 const ok=async()=>{ if(done||!v)return; if(v===P.a){ done=true; $('#dp').className='dp ok'; $('#kst').textContent='✓ ถูกต้อง — ปลดล็อกแล้ว'; sfx('unlock'); award('m4',5,wrong); document.removeEventListener('keydown',kd); await wait(1400); res(); }
  else { wrong++; $('#dp').className='dp bad'; $('#kst').textContent='✗ ยังไม่ถูกต้อง ลองใหม่อีกครั้ง'; sfx('err'); v=''; setTimeout(sh,700); tip('ivy',wrong>=2&&state.level==='novice'?P.h[1]:P.h[0],'M04_IVY_02'); } };
 $$('[data-n]').forEach(b=>b.onclick=()=>press(b.dataset.n)); $('#kc').onclick=()=>{v=v.slice(0,-1);sfx('click');sh();}; $('#ko').onclick=ok;
 const kd=e=>{ if(/^\d$/.test(e.key))press(e.key); else if(e.key==='Enter')ok(); else if(e.key==='Backspace'){v=v.slice(0,-1);sh();} }; document.addEventListener('keydown',kd);
 state.skipFn=()=>{v=P.a;ok();};
}).then(async()=>{ state.hintFn=state.skipFn=null; await cut(async()=>{setBg('sec',{dim:.45});scene('');}); await talk([['ivy','เข้ามาได้แล้วค่ะ! นี่คือห้องควบคุมระบบรักษาความปลอดภัย มาดูกันว่ากล้องกู้คืนอะไรได้บ้าง','M04_IVY_03']]); await missionDone(); }); }

const CC=[{k:'A',t:'20:55',img:'cor',l:'ทางเดิน',x:'ต้นกล้าคืนอุปกรณ์'},{k:'B',t:'21:10',img:'sto',l:'ห้องเก็บอุปกรณ์',x:'มีการเบิกอุปกรณ์สำรอง'},{k:'C',t:'21:25',img:'srv',l:'ห้องเซิร์ฟเวอร์',x:'เริ่มซ่อมบำรุงระบบ'},{k:'D',t:'21:35',img:'sec',l:'ห้องควบคุม',x:'กล้องบางส่วนหยุดทำงาน'},{k:'E',t:'21:42',img:'lob',l:'โถงต้อนรับ',x:'ต้นกล้าปรากฏในบันทึกกล้องโถงต้อนรับ'}];
function M05(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('sec',{dim:.55,blur:4}); scene(''); });
 await briefing(5,'กู้คืนภาพกล้องวงจรปิด','เรียงเหตุการณ์ที่กู้คืนได้ 5 รายการให้ถูกต้องตามเวลา',['แตะคลิปที่ต้องการ แล้วแตะช่องลำดับที่ต้องการวาง','แตะคลิปในช่องอีกครั้งเพื่อนำออก']);
 let sel=null,wrong=0,slots=[null,null,null,null,null],done=false; const order=[2,4,0,3,1], pro=state.level==='pro';
 tiers(pro?['เวลาบนภาพถูกซ่อนไว้ ลองคิดว่าเหตุการณ์ไหนต้องเกิดก่อนหลังกันนะคะ','ใครคืน/เบิกอุปกรณ์ก่อน แล้วจึงเริ่มซ่อมบำรุง กล้องดับ และบัญชีปรากฏ','ลำดับคือ A, B, C, D, E ค่ะ']:['ดูเวลาที่มุมภาพของแต่ละคลิปนะคะ','เริ่มจากคลิปที่เวลาน้อยที่สุดก่อนค่ะ','ลำดับคือ A, B, C, D, E ค่ะ'],'m5');
 const tile=e=>`<button class="tile ${sel===e.k?'sel':''}" data-k="${e.k}"><img src="${IMG[e.img]}" alt="${e.l}"><span class="ts">${pro?'--:--':e.t} · ${e.l}</span><span class="rec">● บันทึก</span><p>${e.x}</p></button>`;
 const draw=(chk)=>{ const free=order.map(i=>CC[i]).filter(e=>!slots.includes(e.k));
  scene(`<div class="cc"><div class="mut">ข้อมูลภาพที่กู้คืนได้ 5 รายการ — เลือกคลิป แล้วแตะช่องลำดับ</div><div class="cr" id="tray">${free.map(tile).join('')||'<span class="mut">วางครบทุกคลิปแล้ว</span>'}</div><div class="mut">ไทม์ไลน์ (เก่า → ใหม่)</div><div class="cr">${slots.map((k,i)=>`<div class="slot pn" data-i="${i}"><b>ลำดับที่ ${i+1}${chk&&k?(k===CC[i].k?' ✓ ถูก':' ✗ ยังไม่ใช่'):''}</b>${k?tile(CC.find(e=>e.k===k)):''}</div>`).join('')}</div><div class="acts" style="display:flex;gap:8px"><button class="btn g big" id="ck" ${slots.includes(null)?'disabled':''}>ตรวจสอบลำดับ</button></div></div>`);
  $$('.tile').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.k; if(slots.includes(k)){slots[slots.indexOf(k)]=null;sfx('click');draw();return;} sel=sel===k?null:k; sfx('click'); draw(); });
  $$('.slot').forEach(sl=>sl.onclick=()=>{ if(!sel||done)return; const i=+sl.dataset.i; slots[i]=sel; sel=null; sfx('open'); draw(); });
  $('#ck').onclick=check; };
 const check=async()=>{ if(slots.every((k,i)=>k===CC[i].k)){ done=true; draw(true); sfx('holo'); award('m5',10,wrong); collect('cctv');
   await wait(900); await talk([['sys','กล้องโถงต้อนรับยังบันทึกต่อเนื่องจนถึงเวลา 21:50 น. ต้นกล้ายังอยู่ในบริเวณโถงต้อนรับในช่วง 21:47 น.','M05_SYS_02'],['ivy','น่าสนใจค่ะ ถ้าต้นกล้าอยู่ที่โถงต้อนรับในเวลาเกิดเหตุ เราต้องตรวจสอบต่อว่าทำไมบัญชีของเขาจึงปรากฏในระบบ','M05_IVY_02']]); res(); }
  else { wrong++; sfx('err'); draw(true); tip('ivy','ลำดับบางช่องยังไม่ถูกต้องค่ะ ลองตรวจดูช่องที่มีเครื่องหมาย ✗ แล้วสลับใหม่นะคะ','M05_IVY_01'); } };
 state.skipFn=()=>{ slots=CC.map(e=>e.k); check(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

function M06(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('sto',{dim:.55,blur:4}); scene(''); });
 await briefing(6,'ปฏิบัติการหุ่นยนต์ SCOUT-01','สร้างชุดคำสั่งให้หุ่นยนต์เดินไปเก็บอุปกรณ์สำรองข้อมูลโดยไม่ชนสิ่งกีดขวาง',['กดลูกศรเพื่อเพิ่มคำสั่ง แล้วกด “เริ่มทำงาน”','ทิศทางเป็นทิศบนแผนที่ (ขึ้นคือขึ้นด้านบนของภาพ)','ชนแล้วแก้คำสั่งและลองใหม่ได้']);
 await talk([['ivy','อุปกรณ์สำรองอยู่ในพื้นที่ที่เราเข้าไปหยิบเองไม่ได้ค่ะ แต่ SCOUT-01 ไปได้ คุณกำหนดชุดคำสั่งให้มันเดินไปเก็บได้เลยนะคะ','M06_IVY_01']]);
 const OB=[[1,1],[1,2],[1,3],[2,3],[3,1],[3,2],[4,2],[4,3]];
 const C={novice:{obs:[[1,1],[1,2],[3,1]],cp:null,max:20,guide:1},trainee:{obs:OB,cp:null,max:20},pro:{obs:OB,cp:[3,4],max:12}}[state.level];
 const S=[5,0],G=[0,5],AR={U:'↑ ขึ้น',D:'↓ ลง',L:'← ซ้าย',R:'→ ขวา'},DD={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};
 const cell=(r,c)=>{const t=(r+.5)/6,y=232+398*t,xl=155-35*t,xr=655+35*t;return{x:(xl+(xr-xl)*(c+.5)/6)/8,y:y/8,s:.9+.3*t}};
 const st=(r,c,w)=>{const p=cell(r,c);return `left:${p.x}%;top:${p.y}%;width:${w*p.s}%`};
 let q=[],run=false,stop=false,wrong=0,pos=S;
 tiers(state.level==='pro'?['ต้องผ่านจุดตรวจสีฟ้าก่อนไปที่เป้าหมาย และใช้คำสั่งไม่เกินที่กำหนดนะคะ','ลองไปทางขวาตามแถวล่างก่อน แล้วขึ้นไปทางคอลัมน์ขวา','ลองนี้ค่ะ: ขวา 4 ครั้ง, ขึ้น 2 ครั้ง (ถึงจุดตรวจ), ขึ้น 3 ครั้ง, ขวา 1 ครั้ง']:['วางแผนจากจุดเริ่มต้นไปยังเป้าหมายสีทองทีละช่อง และดูช่องที่มีสิ่งกีดขวางสีแดง','ขอบซ้ายและแถวบนสุดของแผนที่ไม่มีสิ่งกีดขวางค่ะ','ลองนี้ค่ะ: ขึ้น 5 ครั้ง แล้วขวา 5 ครั้ง'],'m6');
 scene(`<div class="insp"><div class="io"><div class="mp" id="mp"><img class="mi" src="${IMG.map}" alt="แผนที่ภารกิจ SCOUT-01">${C.obs.map(o=>`<div class="ob" style="${st(o[0],o[1],10)}">กีดขวาง</div>`).join('')}${C.guide?[[4,0],[3,0],[2,0],[1,0],[0,0],[0,1],[0,2],[0,3],[0,4]].map(p=>`<i class="dot" style="left:${cell(...p).x}%;top:${cell(...p).y}%"></i>`).join(''):''}${C.cp?`<div class="gt cp" style="${st(C.cp[0],C.cp[1],10)}">จุดตรวจ</div>`:''}<div class="gt" style="${st(G[0],G[1],11)}"><img src="${IMG.bak}" style="width:90%" alt=""></div><img class="rbt" id="rb" src="${IMG.rob}" alt="SCOUT-01" style="${st(S[0],S[1],14)}"></div></div><div class="ip pn"><h3>แผงสั่งการ SCOUT-01</h3><div class="mut" id="ms">ตำแหน่ง: แถว 6 คอลัมน์ 1 · จำกัด ${C.max} คำสั่ง${C.cp?' · ต้องผ่านจุดตรวจ':''}</div><div class="q" id="q"></div><div class="dpad">${Object.keys(AR).map(d=>`<button class="btn" data-d="${d}">${AR[d]}</button>`).join('')}</div><div class="acts"><button class="btn g" id="go">เริ่มทำงาน</button><button class="btn" id="st">หยุด</button><button class="btn" id="un">ลบล่าสุด</button><button class="btn" id="cl">ล้างคำสั่ง</button><button class="btn" id="rs">เริ่มใหม่</button></div><div id="rw"></div></div></div>`);
 const rb=$('#rb'),ms=t=>$('#ms').textContent=t;
 const place=(p,w)=>{ if(w){rb.style.transition='none';} rb.setAttribute('style',st(p[0],p[1],14)); if(w){void rb.offsetWidth;rb.style.transition='';} pos=p; };
 const dq=(hi,bad)=>{ $('#q').innerHTML=q.map((d,i)=>`<i class="${i===hi?'on':''} ${i===bad?'bad':''}">${i+1}. ${AR[d]}</i>`).join('')||'<span class="mut">ยังไม่มีคำสั่ง</span>'; };
 $$('[data-d]').forEach(b=>b.onclick=()=>{ if(run)return; if(q.length>=C.max){sfx('err');ms('ครบจำนวนคำสั่งสูงสุดแล้ว');return;} q.push(b.dataset.d);sfx('click');dq(); });
 $('#un').onclick=()=>{if(!run){q.pop();dq();}}; $('#cl').onclick=()=>{if(!run){q=[];dq();}}; $('#st').onclick=()=>{stop=true;};
 $('#rs').onclick=()=>{ if(run){stop=true;} place(S,1); ms('ตำแหน่ง: แถว 6 คอลัมน์ 1 — พร้อมเริ่มใหม่'); dq(); };
 const go=async()=>{ if(run||!q.length)return; run=true;stop=false; place(S,1); await wait(300); let p=S,vis=!C.cp;
  for(let i=0;i<q.length;i++){ if(stop){ms('หยุดการทำงานแล้ว');run=false;dq();return;} dq(i); const d=DD[q[i]],n=[p[0]+d[0],p[1]+d[1]];
   if(n[0]<0||n[0]>5||n[1]<0||n[1]>5||C.obs.some(o=>o[0]===n[0]&&o[1]===n[1])){ sfx('err'); dq(-1,i); wrong++; ms(`✗ ชนสิ่งกีดขวางที่คำสั่งที่ ${i+1} — แก้ไขแล้วกดเริ่มทำงานอีกครั้ง`); tip('ivy',SCRIPT.M06_IVY_02,'M06_IVY_02'); run=false; return; }
   p=n; place(p); sfx('robot'); if(C.cp&&p[0]===C.cp[0]&&p[1]===C.cp[1])vis=true; await wait(520); }
  dq(); run=false;
  if(p[0]===G[0]&&p[1]===G[1]&&vis){ sfx('holo'); ms('✓ SCOUT-01 ถึงเป้าหมาย ตรวจพบอุปกรณ์สำรองข้อมูล'); award('m6',15,wrong); collect('bak'); tip('ivy',SCRIPT.M06_IVY_03,'M06_IVY_03'); $('#rw').innerHTML=`<div class="ln ok" style="display:flex;gap:10px;align-items:center"><img src="${IMG.bak}" style="width:70px" alt=""><span>เก็บอุปกรณ์สำรองข้อมูลได้แล้ว — บันทึกหลักฐาน E07</span></div><div class="acts"><button class="btn g big" id="nx6">ไปต่อ</button></div>`; $('#nx6').onclick=()=>{sfx('click');res();}; }
  else { wrong++; sfx('err'); ms(!vis&&p[0]===G[0]&&p[1]===G[1]?'✗ ถึงเป้าหมายแล้วแต่ยังไม่ผ่านจุดตรวจ — วางแผนใหม่':'✗ หุ่นยนต์ยังไม่ถึงเป้าหมาย — เพิ่มหรือแก้คำสั่งแล้วลองอีกครั้ง'); } };
 $('#go').onclick=go; dq();
 state.skipFn=()=>{ collect('bak'); award('m6',15,1); res(); };
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

async function summary(){
  await cut(async()=>{ state.hud=true;hud(); setBg('cmd',{dim:.5,blur:5});
   const n=Object.keys(state.ev).length, pts=Math.round(Object.values(state.sc).reduce((a,b)=>a+b,0)*10)/10;
   savePlay('result',{evidencePoints:pts,hints:state.hints,evidence:Object.keys(state.ev)});
   scene(`<div class="sum"><div class="sm pn"><h2>รายงานการทดลองเล่น</h2><p class="mut">เจ้าหน้าที่ ${esc(state.nick)} · ${LEVELS[state.level].t}</p>
    <div class="row"><span>ภารกิจที่ผ่าน (01–06)</span><b>${Math.max(state.done,6)}/6</b></div>
    <div class="row"><span>หลักฐานที่เก็บได้</span><b>${n}/${Object.keys(EV).length}</b></div>
    <div class="row"><span>คำใบ้ที่ใช้</span><b>${state.hints} ครั้ง</b></div>
    <div class="row w"><span>คะแนนสะสมจนถึงภารกิจที่ 06</span><b>${pts}/50</b></div><div class="bar"><i style="width:${pts/50*100}%"></i></div>
    
    <p class="mut">ตอนต่อไป: ภารกิจที่ 07 ไฟฉาย UV ส่องสมุดหน้า 3</p>
    <div class="acts"><button class="btn g big" id="again">เล่นใหม่</button></div></div></div>`);
   $('#again').onclick=()=>{ sfx('click'); location.reload(); }; });
  sfx('ok');
}

/* ---------- shared: sequence puzzle ---------- */
const gcd=(a,b)=>b?gcd(b,a%b):a;
function seqGame(host,items,o={}){ let sel=null,wrong=0,slots=items.map(()=>null),done=false; const n=items.length,m=[3,5,7,11].find(k=>gcd(k,n)===1),ord=items.map((_,i)=>items[(i*m+1)%n]);
  let fin; const p=new Promise(r=>fin=r);
  const cd=e=>`<button class="cd ${sel===e.k?'sel':''}" data-k="${e.k}">${e.t}</button>`;
  const draw=chk=>{ const free=ord.filter(e=>!slots.includes(e.k));
   host.innerHTML=`<div class="cr2">${free.map(cd).join('')||'<span class="mut">วางครบทุกรายการแล้ว</span>'}</div><div class="mut" style="margin:8px 0 4px">${o.label||'ลำดับ (ก่อน → หลัง)'}</div><div class="cr2">${slots.map((k,i)=>`<div class="slot" data-i="${i}"><b>ลำดับที่ ${i+1}${chk&&k?(k===items[i].k?' ✓ ถูก':' ✗ ยังไม่ใช่'):''}</b>${k?cd(items.find(e=>e.k===k)):''}</div>`).join('')}</div><div class="acts" style="margin-top:10px"><button class="btn g" id="sqc" ${slots.includes(null)?'disabled':''}>${o.btn||'ตรวจสอบลำดับ'}</button></div>`;
   $$('.cd',host).forEach(b=>b.onclick=e=>{e.stopPropagation(); if(done)return; const k=b.dataset.k; if(slots.includes(k)){slots[slots.indexOf(k)]=null;sfx('click');draw();return;} sel=sel===k?null:k;sfx('click');draw();});
   $$('.slot',host).forEach(z=>z.onclick=()=>{ if(!sel||done)return; slots[+z.dataset.i]=sel; sel=null; sfx('open'); draw(); });
   $('#sqc',host).onclick=()=>{ if(slots.every((k,i)=>k===items[i].k)){ done=true; draw(true); sfx('ok'); fin(wrong); } else { wrong++; sfx('err'); draw(true); if(o.onWrong)o.onWrong(wrong); } }; };
  draw(); return {p,fill(){ slots=items.map(e=>e.k); draw(); $('#sqc',host).click(); }}; }

/* ---------- M07: UV ---------- */
const UVP=[{x:79.5,y:40,t:'โหมดซ่อมบำรุง'},{x:77.5,y:63.2,t:'เวลา 21:25–21:50 น.'},{x:74,y:53,t:'กลุ่มอุปกรณ์ M-03'}];
function M07(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('for',{dim:.55,blur:4}); scene(''); });
 await briefing(7,'ข้อความที่มองไม่เห็น','ใช้ไฟฉาย UV ส่องสมุดหน้าที่ 3 เพื่อค้นหาข้อความลับ 3 จุด',['เปิดไฟฉาย แล้วลากนิ้วหรือเมาส์ไปบนหน้ากระดาษ','ค้างแสงไว้ตรงจุดที่มีข้อความเรืองแสง']);
 await talk([['ivy','จำรอยหมึกที่พบในสมุดบันทึกได้ไหมคะ เรามีไฟฉาย UV ที่ช่วยตรวจข้อความที่มองไม่เห็นได้ ลองส่องไปบนหน้ากระดาษดูนะคะ','M07_IVY_01']]);
 const uv=getImg('notebook_uv'),found=[],acc=[0,0,0]; let on=false,last=0,wrong=0,point=null;
 state.hintFn=()=>tip('ivy',SCRIPT.M07_IVY_02,'M07_IVY_02');
 scene(`<div class="insp"><div class="io"><div class="uvw" id="uw"><img class="b" src="${IMG.nb3}" alt="สมุดบันทึกหน้า 3"><img class="u" src="${uv||IMG.nb3}" alt="ภาพ UV"><img class="tc" id="tc" src="${IMG.uvf}" alt=""></div><div class="zc"><button class="btn g" id="tg">เปิดไฟฉาย UV</button></div></div><div class="ip pn"><h3>เครื่องตรวจ UV</h3><p class="mut">ลากไฟฉายไปบนหน้ากระดาษ ค้างแสงไว้ที่ข้อความที่พบ</p><div id="fl"></div><div class="mut" id="pg">พบแล้ว 0/3 จุด</div></div></div>`);
 const uw=$('#uw'); uw.querySelector('.u').style.setProperty('opacity','0','important'); uw.style.setProperty('--r',(uw.clientWidth*({novice:.12,trainee:.09,pro:.07}[state.level]||.09))+'px');
 const mv=e=>{ if(!on)return; const r=uw.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100; uw.style.setProperty('--mx',x+'%');uw.style.setProperty('--my',y+'%'); const tc=$('#tc'); tc.style.left=x+'%'; tc.style.top=y+'%';
  const now=performance.now(),dt=Math.min(100,now-last); last=now;
  UVP.forEach((p,i)=>{ if(found.includes(i))return; const dx=(x-p.x)*r.width/100,dy=(y-p.y)*r.height/100; if(Math.hypot(dx,dy)<r.width*.05){ acc[i]+=dt; if(acc[i]>450){ found.push(i); sfx('found');  $('#fl').insertAdjacentHTML('beforeend',`<div class="ln">พบ ${found.length}/3: ${p.t}</div>`); $('#pg').textContent=`พบแล้ว ${found.length}/3 จุด`; if(found.length===3)fin(); else tip('ivy',SCRIPT.M07_IVY_02,'M07_IVY_02'); } } else acc[i]=Math.max(0,acc[i]-dt); }); };
 const tick=setInterval(()=>{if(!uw.isConnected){clearInterval(tick);return;} if(on&&point)mv(point);},60); uw.addEventListener('pointermove',e=>{point=e;mv(e);}); uw.addEventListener('pointerleave',()=>{point=null;}); uw.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')point=null;}); uw.addEventListener('pointercancel',()=>{point=null;}); uw.addEventListener('pointerdown',e=>{ if(!on)tg(); last=performance.now(); point=e; mv(e); });
 const tg=()=>{ on=!on; uw.classList.toggle('on',on); uw.querySelector('.u').style.setProperty('opacity',on?'1':'0','important'); $('#tg').textContent=on?'ปิดไฟฉาย UV':'เปิดไฟฉาย UV'; sfx('uv'); };
 $('#tg').onclick=tg;
 const fin=()=>{ if(uw.dataset.finished)return; uw.dataset.finished='1'; clearInterval(tick); state.uv=1; award('m7',5,wrong); EV.nb.note+=' · ตรวจด้วย UV พบข้อความลับ: โหมดซ่อมบำรุง, เวลา 21:25–21:50 น., กลุ่มอุปกรณ์ M-03'; toast('บันทึกข้อความลับลงแฟ้มคดี (E03)'); setTimeout(async()=>{ await talk([['ivy','ข้อความนี้ตรงกับข้อมูลการซ่อมบำรุงที่เราพบค่ะ ตอนนี้เราทราบแล้วว่าต้องตรวจสอบอุปกรณ์ในกลุ่มเอ็มศูนย์สามนะคะ','M07_IVY_03']]); res(); },900); };
 state.skipFn=()=>{ UVP.forEach((p,i)=>{ if(!found.includes(i))found.push(i); }); fin(); };
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

/* ---------- M08: symbol decoder ---------- */
const SYM={tri:'M20 5L35 33H5Z',circ:'M20 5A15 15 0 1 0 20.01 5Z',dia:'M20 4L36 20L20 36L4 20Z',hex:'M20 4L34 12V28L20 36L6 28V12Z',star:'M20 4L24.7 14.6L36 15.8L27.5 23.5L30 35L20 29L10 35L12.5 23.5L4 15.8L15.3 14.6Z',sq:'M8 8H32V32H8Z',moon:'M26 6A15 15 0 1 0 26 34A12 12 0 1 1 26 6Z',bolt:'M23 4L9 22H19L16 36L31 17H21Z',cross:'M12 6L20 14L28 6L34 12L26 20L34 28L28 34L20 26L12 34L6 28L14 20L6 12Z',pent:'M20 4L35 15L29 34H11L5 15Z'};
const SYN={tri:'สามเหลี่ยม',circ:'วงกลม',dia:'สี่เหลี่ยมข้าวหลามตัด',hex:'หกเหลี่ยม',star:'ดาว',sq:'สี่เหลี่ยมจัตุรัส',moon:'พระจันทร์เสี้ยว',bolt:'สายฟ้า',cross:'กากบาท',pent:'ห้าเหลี่ยม'};
const svgs=(k,w=44)=>`<svg viewBox="0 0 40 40" width="${w}" height="${w}" role="img" aria-label="${SYN[k]}"><path d="${SYM[k]}" fill="rgba(53,230,255,.18)" stroke="#53dfff" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
function M08(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('srv',{dim:.55,blur:4}); scene(''); });
 await briefing(8,'ถอดรหัสสัญลักษณ์','ใช้ตารางถอดรหัสเปลี่ยนสัญลักษณ์เป็นตัวเลข เพื่อหาหมายเลขอุปกรณ์',['แตะช่องรหัส แล้วแตะตัวเลขที่ตรงกับสัญลักษณ์','รักษาเลข 0 ด้านหน้าไว้ด้วย']);
 await talk([['ivy','เราได้รหัสอุปกรณ์ที่ถูกแทนด้วยสัญลักษณ์ค่ะ ลองใช้ตารางถอดรหัสเพื่อค้นหาหมายเลขจริงนะคะ','M08_IVY_01']]);
 const keys=['tri','circ','dia','hex','star','sq','moon','bolt','cross','pent'],ans=['tri','sq','hex'],pro=state.level==='pro';
 const alt=['bolt','hex','pent','tri','cross','dia','circ','star','sq','moon']; // ตารางชุด M-01 (ตัวหลอก)
 const groups=state.level==='novice'?['M-01','M-03']:state.level==='trainee'?['M-01','M-02','M-03','M-04']:['M-01','M-02','M-03','M-04','M-05','M-06']; let tab='',cur=0,val=[null,null,null],wrong=0,done=false;
 tiers(['ดูตารางอีกครั้งนะคะ สัญลักษณ์แต่ละรูปทรงมีตัวเลขของมันเอง','อ่านสัญลักษณ์ตามลำดับจากซ้ายไปขวา'+(pro?' และใช้ตารางชุดเดียวกับกลุ่มอุปกรณ์ M-03':''),'สามเหลี่ยมคือ 0 สี่เหลี่ยมจัตุรัสคือ 5 หกเหลี่ยมคือ 3 ค่ะ'],'m8');
 const tbl=()=>{ if(!tab)return '<p class="mut">เลือกชุดตารางรหัสก่อน</p>'; const list=(state.level==='novice'?['star','hex','circ','sq','tri','moon']:['star','bolt','hex','circ','pent','sq','cross','tri','moon','dia']); const mp=tab==='M-03'?(k=>keys.indexOf(k)):(k=>(alt.indexOf(k)+Number(tab.slice(2)))%10); return `<div style="display:flex;flex-wrap:wrap;gap:8px">${list.map(k=>`<div class="pn" style="padding:6px 10px;text-align:center">${svgs(k,40)}<div>= <b>${mp(k)}</b></div></div>`).join('')}</div>`; };
 const draw=chk=>{ scene(`<div class="insp"><div class="io"><div class="pn" style="padding:16px"><div class="mut">เครื่องถอดรหัสโฮโลแกรม · เลือกชุดรหัสจากหลักฐาน</div><div style="display:flex;gap:14px;justify-content:center;margin:14px 0">${ans.map((k,i)=>`<div style="text-align:center"><button class="cd ${cur===i?'sel':''} ${chk&&val[i]!=null?(val[i]===keys.indexOf(k)?'ok':'bad'):''}" data-s="${i}" style="width:84px;height:84px;text-align:center">${svgs(k,44)}<br><b style="font-size:20px">${val[i]==null?'?':val[i]}</b>${chk&&val[i]!=null?(val[i]===keys.indexOf(k)?' ✓':' ✗'):''}</button></div>`).join('')}</div><div class="keys" style="grid-template-columns:repeat(5,1fr)">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}</div><div class="acts" style="margin-top:10px"><button class="btn g" id="dk" ${!tab||val.includes(null)?'disabled':''}>ถอดรหัส</button></div></div></div><div class="ip pn"><h3>ตารางถอดรหัส</h3><div class="chips" style="margin:6px 0">${groups.map(g=>`<button class="chip ${tab===g?'on':''}" data-t="${g}">${g}</button>`).join('')}</div><p class="mut">เลือกชุดที่ตรงกับหลักฐานจากภารกิจก่อนหน้า</p>${tbl()}<div id="rs"></div></div></div>`);
  $$('[data-s]').forEach(b=>b.onclick=()=>{cur=+b.dataset.s;sfx('click');draw();});
  $$('[data-n]').forEach(b=>b.onclick=()=>{ if(done)return; val[cur]=+b.dataset.n; sfx('proc'); if(cur<2)cur++; draw(); });
  $$('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;val=[null,null,null];cur=0;sfx('click');draw();});
  $('#dk').onclick=async()=>{ if(!done&&tab==='M-03'&&val.join('')==='053'){ done=true; draw(true); sfx('holo'); $('#rs').innerHTML='<div class="ln ok">✓ ตรวจพบอุปกรณ์ 053 · กลุ่มอุปกรณ์ M-03</div>'; collect('dec'); award('m8',10,wrong); await talk([['sys',SCRIPT.M08_SYS_01,'M08_SYS_01']]); res(); } else { wrong++; sfx('err'); draw(true); tip('ivy','ยังไม่ถูกต้องค่ะ ลองตรวจดูช่องที่มีเครื่องหมาย ✗ แล้วดูตารางอีกครั้งนะคะ','M08_IVY_02'); } }; };
 state.skipFn=()=>{ val=[0,5,3]; draw(); $('#dk').click(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; await talk([['ivy','ถอดรหัสสำเร็จค่ะ อุปกรณ์หมายเลขศูนย์ห้าสามอยู่ในกลุ่มที่เรากำลังตามหา','M08_IVY_03']]); await missionDone(); }); }

/* ---------- M09: recovery ---------- */
function M09(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('for',{dim:.55,blur:4}); scene(''); });
 await briefing(9,'กู้คืนข้อมูลและแก้ไขคำสั่ง','เสียบอุปกรณ์สำรองเข้าเครื่องกู้คืน แล้วจัดลำดับขั้นตอนให้ถูกต้อง',['ลากอุปกรณ์ไปที่ช่องเสียบ (หรือแตะที่อุปกรณ์)','จัดลำดับขั้นตอนกู้คืนแล้วกดตรวจสอบ']);
 await talk([['ivy','เราพบหมายเลขอุปกรณ์แล้วค่ะ ต่อไปต้องกู้คืนบันทึกระบบเพื่อดูว่าเกิดอะไรขึ้นในเวลา 21:47 น. นะคะ','M09_IVY_01']]);
 const pro=state.level==='pro';
 const ST=pro?['เชื่อมต่ออุปกรณ์สำรอง','ตรวจสอบพื้นที่จัดเก็บ','ตรวจสอบความสมบูรณ์ของข้อมูล','กู้คืนข้อมูลที่เสียหาย','ตรวจสอบผลหลังการกู้คืน','บันทึกผลการกู้คืน']:['เชื่อมต่ออุปกรณ์สำรอง','ตรวจสอบความสมบูรณ์ของข้อมูล','กู้คืนข้อมูลที่เสียหาย','บันทึกผลการกู้คืน'];
 const items=ST.map((t,i)=>({k:'s'+i,t:(i+1>0?'':'')+t}));
 tiers(['ลองคิดว่าต้องเชื่อมต่ออุปกรณ์ก่อน แล้วค่อยตรวจสอบก่อนจะกู้คืนนะคะ','ต้องตรวจข้อมูลก่อนกู้คืน และบันทึกผลเป็นขั้นสุดท้าย','เริ่มที่ '+ST[0]+' และจบที่ '+ST[ST.length-1]],'m9');
 scene(`<div class="insp"><div class="io"><div class="rm" id="rm"><img class="m" src="${IMG.rec}" alt="เครื่องกู้คืนข้อมูล"><div class="dz" id="dz"></div><img class="dv" id="dv" src="${IMG.bak}" style="left:74%;top:70%" alt="อุปกรณ์สำรอง"><div id="scr" style="position:absolute;left:24%;top:20%;width:52%;height:32%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;color:#7cf5ff;text-shadow:0 0 8px #35e6ff"></div></div></div><div class="ip pn" id="ipn"><h3>เครื่องกู้คืนข้อมูล</h3><p class="mut">ลากอุปกรณ์สำรองไปที่ช่องเสียบ</p></div></div>`);
 const rm=$('#rm'),dv=$('#dv'); let dragging=false,moved=0,sx=0,sy=0,docked=false;
 const dock=()=>{ if(docked)return; docked=true; dv.style.transition='all .5s'; dv.style.left='43.5%'; dv.style.top='57%'; sfx('usb'); setTimeout(()=>{ $('#scr').textContent='ตรวจพบอุปกรณ์สำรอง · พบข้อมูลเสียหายบางส่วน'; $('#dz').style.animation='none'; $('#dz').style.borderColor='#55e6a5'; phase2(); },700); };
 dv.addEventListener('pointerdown',e=>{ if(docked)return; dragging=true;moved=0;sx=e.clientX;sy=e.clientY; dv.setPointerCapture(e.pointerId); dv.style.transition='none'; });
 dv.addEventListener('pointermove',e=>{ if(!dragging)return; const r=rm.getBoundingClientRect(); moved+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0); dv.style.left=((e.clientX-r.left)/r.width*100-6.5)+'%'; dv.style.top=((e.clientY-r.top)/r.height*100-4)+'%'; });
 dv.addEventListener('pointerup',e=>{ if(!dragging)return; dragging=false; const r=rm.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100; if(moved<6||(Math.abs(x-50)<14&&Math.abs(y-62)<10))dock(); else { dv.style.transition='all .4s'; dv.style.left='74%'; dv.style.top='70%'; } });
 const phase2=()=>{ voice('M09_SYS_01'); $('#ipn').innerHTML=`<h3>ขั้นตอนการกู้คืน</h3><p class="mut">เครื่องแจ้งว่าขั้นตอนไม่ถูกต้อง จัดลำดับใหม่ให้ถูกต้อง</p><div id="sqh"></div>`;
  const g=seqGame($('#sqh'),items,{btn:'เริ่มประมวลผล',onWrong:()=>{tip('ivy',SCRIPT.M09_IVY_02,'M09_IVY_02');}}); state.skipFn=()=>g.fill();
  g.p.then(async w=>{ state.skipFn=null; sfx('proc'); $('#ipn').innerHTML=`<h3>กำลังกู้คืนข้อมูล</h3><div class="pgb"><i id="pb"></i></div><div id="pl"></div>`; const L=['เชื่อมต่อและตรวจสอบพื้นที่จัดเก็บ','อ่านโครงสร้างไฟล์ที่เสียหาย','กู้คืนบันทึกการถ่ายโอน','บันทึกผลการกู้คืน']; for(let i=0;i<L.length;i++){ await wait(900); $('#pb').style.width=((i+1)*25)+'%'; $('#pl').insertAdjacentHTML('beforeend',`<div class="ln">✓ ${L[i]}</div>`); $('#scr').textContent=`กำลังกู้คืน ${(i+1)*25}%`; sfx('type'); }
   sfx('holo'); voice('M09_SYS_02'); $('#scr').textContent='กู้คืนสำเร็จ'; state.rec=1; EV.bak.note='อุปกรณ์สำรองที่ SCOUT-01 เก็บมา กู้คืนข้อมูลได้: ทะเบียนเบิกอุปกรณ์ 053 และบันทึกผู้ปฏิบัติงานประจำอุปกรณ์'; award('m9',10,w);
   $('#ipn').innerHTML=`<h3>ผลการกู้คืน</h3><table style="width:100%;border-collapse:collapse;font-size:14.5px">${[['อุปกรณ์ที่เกี่ยวข้อง','053'],['บัญชีที่ปรากฏ','NX-007'],['ผู้รับอุปกรณ์ตามทะเบียน','NX-005'],['ผู้ปฏิบัติงานประจำอุปกรณ์ (ยืนยัน)','NX-005'],['เวลาเกิดเหตุ','21:47 น.']].map(r=>`<tr><td style="border:1px solid #2b4172;padding:6px">${r[0]}</td><td style="border:1px solid #2b4172;padding:6px"><b>${r[1]}</b></td></tr>`).join('')}</table><p class="mut">บันทึกระบบจำลองเพื่อใช้ในเนื้อเรื่อง ตรวจสอบข้อมูลนี้ด้วยตนเองในภารกิจถัดไป</p><div class="acts"><button class="btn g big" id="nx9">ไปต่อ</button></div>`; $('#nx9').onclick=()=>{sfx('click');res();}; }); };
 state.skipFn=()=>{ dock(); };
}).then(async()=>{ state.hintFn=state.skipFn=null; await talk([['ivy','ข้อมูลที่กู้คืนได้มีรายละเอียดเยอะเลยค่ะ ไว้เราตรวจสอบด้วยตัวเองกันต่อในภารกิจถัดไปนะคะ','M09_IVY_03']]); await missionDone(); }); }

/* ---------- M10: digital trace ---------- */
const LOGS=[['20:40','นที','021','ทดสอบซอฟต์แวร์'],['21:15','ไอริน','034','อ่านข้อมูลวิจัย'],['21:42','บัญชีต้นกล้า','053','เข้าสู่ระบบ'],['21:47','บัญชีต้นกล้า','053','ถ่ายโอนไฟล์ PROJECT X'],['21:48','รินรดา','061','ตรวจสอบการแจ้งเตือน']];
function M10(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('off',{dim:.6,blur:5}); scene(''); });
 await briefing(10,'วิเคราะห์ร่องรอยดิจิทัล','เปรียบเทียบบันทึกระบบกับข้อมูลที่กู้คืนได้ แล้วสรุปสิ่งที่หลักฐานยืนยันได้จริง',['กรองตามหมายเลขอุปกรณ์','เปิดแหล่งข้อมูลเปรียบเทียบให้ครบทั้ง 3 แหล่ง','เลือกข้อความที่หลักฐานสนับสนุน']);
 await talk([['ivy','สิ่งที่ปรากฏในบันทึกระบบอาจไม่ใช่เรื่องราวทั้งหมดค่ะ เราต้องตรวจสอบทั้งบัญชีผู้ใช้ เวลา และอุปกรณ์ที่เกี่ยวข้อง','M10_IVY_01']]);
 const SRC=[['cam','บันทึกกล้องโถงต้อนรับ','21:42–21:50 น. — ต้นกล้าอยู่ในบริเวณโถงต้อนรับ'],['reg','ทะเบียนเบิกอุปกรณ์ 053 (ข้อมูลสำรอง)','เบิกเมื่อ 21:10 น. · ผู้รับตามทะเบียน: NX-005'],['op','บันทึกผู้ปฏิบัติงานประจำอุปกรณ์ 053','ช่วงเกิดเหตุ · ผู้ปฏิบัติงานประจำอุปกรณ์: NX-005']];
 const ST=[['อุปกรณ์ 053 ถูกใช้ถ่ายโอนไฟล์ PROJECT X เวลา 21:47 น.',1],['บัญชีที่ปรากฏในบันทึกการถ่ายโอนคือบัญชีต้นกล้า',1],['กล้องโถงต้อนรับแสดงว่าต้นกล้าอยู่ที่โถงต้อนรับในช่วงเวลาถ่ายโอน',1],['ชื่อบัญชีเพียงอย่างเดียวพอที่จะสรุปว่าต้นกล้าเป็นผู้กระทำผิดได้',0],['นทีเคยลบไฟล์ทดสอบ จึงเป็นผู้ต้องสงสัยหลักของคดีนี้',0]];
 chShuffle(ST); let f='ทั้งหมด',opened={},pick={},wrong=0,usedF=false;
 tiers(['ลองกรองตามหมายเลขอุปกรณ์ แล้วดูว่าเหตุการณ์ถ่ายโอนเกิดขึ้นกับอุปกรณ์ใด','เปิดแหล่งข้อมูลทั้งสามแล้วเทียบเวลาและรหัส NX กับตารางบันทึกระบบ','เลือกข้อที่กล่าวถึง: อุปกรณ์ 053, บัญชีต้นกล้า และกล้องโถงต้อนรับ ส่วนชื่อบัญชีอย่างเดียวไม่พอ'],'m10');
 const draw=chk=>{ scene(`<div class="cc chsplit"><section class="pn chpanel"><h3>1. ตรวจบันทึกระบบ</h3><div class="chips">${['ทั้งหมด','021','034','053','061'].map(d=>`<button class="chip ${f===d?'on':''}" data-f="${d}">${d==='ทั้งหมด'?d:'อุปกรณ์ '+d}</button>`).join('')}</div><table style="border-collapse:collapse;width:100%;font-size:14px"><tr style="background:#102450"><th style="padding:6px;border:1px solid #2b4172">เวลา</th><th style="border:1px solid #2b4172">บัญชี</th><th style="border:1px solid #2b4172">อุปกรณ์</th><th style="border:1px solid #2b4172">เหตุการณ์</th></tr>${LOGS.map(r=>`<tr style="opacity:${f==='ทั้งหมด'||r[2]===f?1:.3}">${r.map(c=>`<td style="padding:6px;border:1px solid #2b4172">${c}</td>`).join('')}</tr>`).join('')}</table><div class="mut">2. เปิดหลักฐานทั้ง 3 แหล่ง</div><div class="cr2">${SRC.map(s=>`<button class="cd ${opened[s[0]]?'ok':''}" data-o="${s[0]}">${s[1]}${opened[s[0]]?'<br><span class="mut">'+s[2]+'</span>':''}</button>`).join('')}</div></section><section class="pn chpanel"><h3>3. เลือกข้อสรุปจากหลักฐาน</h3>${ST.map((t,i)=>`<button class="cd ${pick[i]?'sel':''} ${chk?(!!pick[i]===!!t[1]?'ok':'bad'):''}" data-p="${i}" style="width:100%">${pick[i]?'☑':'☐'} ${t[0]}${chk?(!!pick[i]===!!t[1]?' ✓':' ✗'):''}</button>`).join('')}<div class="acts" style="margin-top:8px"><button class="btn g big" id="tc" ${Object.keys(opened).length<3||!usedF?'disabled':''}>ยืนยันข้อสรุป</button></div><div class="mut">${!usedF?'ลองกรองตามอุปกรณ์อย่างน้อยหนึ่งครั้ง · ':''}${Object.keys(opened).length<3?'เปิดแหล่งข้อมูลให้ครบ 3 แหล่ง':''}</div></section></div>`);
  $$('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;if(f!=='ทั้งหมด')usedF=true;sfx('scan');draw();});
  $$('[data-o]').forEach(b=>b.onclick=()=>{opened[b.dataset.o]=1;sfx('open');draw();});
  $$('[data-p]').forEach(b=>b.onclick=()=>{pick[b.dataset.p]=!pick[b.dataset.p];sfx('click');draw();});
  $('#tc').onclick=async()=>{ if(ST.every((t,i)=>!!pick[i]===!!t[1])){ draw(true); sfx('holo'); collect('trace'); award('m10',5,wrong); await wait(900); await talk([['ivy','ถูกต้องค่ะ ชื่อบัญชีผู้ใช้ไม่ได้ยืนยันตัวบุคคลเสมอไป ตอนนี้เราต้องสอบถามผู้ที่เกี่ยวข้องกับอุปกรณ์หมายเลขศูนย์ห้าสาม','M10_IVY_03']]); res(); } else { wrong++; sfx('err'); draw(true); tip('ivy','ยังมีข้อที่ไม่ตรงกับหลักฐานค่ะ ดูเครื่องหมาย ✗ แล้วเปรียบเทียบกับแหล่งข้อมูลอีกครั้งนะคะ'); } }; };
 state.skipFn=()=>{ usedF=true; SRC.forEach(s=>opened[s[0]]=1); ST.forEach((t,i)=>pick[i]=!!t[1]); draw(); $('#tc').click(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

/* ---------- M11: interrogation ---------- */
const QS=['คุณทำอะไรในช่วงเกิดเหตุ?','คุณเกี่ยวข้องกับ PROJECT X อย่างไร?','คุณทราบเรื่องอุปกรณ์ 053 หรือไม่?'];
const ANS={natee:['ผมลบเฉพาะไฟล์ทดสอบที่หมดอายุครับ','ผมเป็นโปรแกรมเมอร์ ดูแลซอฟต์แวร์ทดสอบของโครงการครับ','ไม่ทราบครับ ผมไม่เคยใช้อุปกรณ์หมายเลขนั้น'],irin:['ฉันคัดค้านการเปิดใช้งานก่อนระบบพร้อม แต่ไม่ได้ขโมยข้อมูลค่ะ','ฉันเป็นนักวิจัย AI ประเมินความปลอดภัยของระบบค่ะ','ฉันใช้เฉพาะอุปกรณ์วิจัยของฉัน ไม่เคยใช้หมายเลข 053 ค่ะ'],phakin:['ผมออกไปตรวจสอบกล้องอีกจุดหนึ่งตามหน้าที่ครับ','ผมดูแลกล้องและการเข้าออกพื้นที่ของโครงการครับ','อุปกรณ์ซ่อมบำรุงไม่ได้อยู่ในความดูแลของผมครับ'],mintra:['ฉันเข้ามาส่งงานออกแบบเท่านั้นค่ะ','ฉันออกแบบหน้าจอของ PROJECT X ค่ะ','ไม่ทราบค่ะ ฉันไม่ได้ใช้อุปกรณ์ด้านเทคนิคเลย'],thanwa:['ผมตรวจสอบระบบตามปกติ คืนนี้ผมไม่ได้ใช้อุปกรณ์หมายเลข 053 เลยครับ','ผมดูแลการซ่อมบำรุงเครือข่ายและอุปกรณ์สำรองครับ','ผมไม่ได้ใช้อุปกรณ์หมายเลข 053 คืนนี้ครับ'],pimdao:['อุปกรณ์กลุ่ม M-03 ถูกเบิกโดยฝ่ายเทคนิค รายละเอียดอยู่ในทะเบียนอุปกรณ์ค่ะ','ฉันดูแลเอกสารและการเบิกอุปกรณ์ค่ะ','จำได้ว่ามีการเบิกเวลา 21:10 น. ดูผู้รับได้ในทะเบียนค่ะ'],tonkla:['ผมคืนอุปกรณ์ตั้งแต่เวลา 20:55 น. แล้วไปอยู่ที่โถงต้อนรับครับ','ผมเป็นนักศึกษาฝึกงาน ช่วยเตรียมอุปกรณ์และเอกสารครับ','ผมไม่เคยได้รับสิทธิ์ใช้อุปกรณ์นั้นเลยครับ'],rinrada:['ฉันตรวจพบการถ่ายโอนผิดปกติเมื่อเวลา 21:48 น. ค่ะ','ฉันตรวจสอบการทำงานของเครือข่ายค่ะ','อุปกรณ์ 061 เป็นของฉัน ส่วน 053 ฉันเห็นในบันทึกเท่านั้นค่ะ'],wayu:['ข้อมูลโครงการเป็นความลับ แต่ผมยินดีให้ความร่วมมือครับ','ผมบริหารโครงการ PROJECT X ครับ','ผมไม่ได้ดูแลอุปกรณ์ระดับนั้น ต้องถามฝ่ายเทคนิคครับ']};
function M11(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('int',{dim:.5,blur:5}); scene(''); });
 await briefing(11,'สอบสวนผู้ต้องสงสัย','สอบถามผู้ต้องสงสัยทั้ง 9 คน และบันทึกประโยคสำคัญที่เกี่ยวข้องกับหลักฐาน',['เลือกคำถามแล้วอ่านคำตอบ','แตะ “บันทึกประโยคนี้” เพื่อเก็บเข้าแฟ้มคดี']);
 await talk([['ivy','ถามคำถามที่เกี่ยวข้องกับหลักฐานนะคะ แล้วบันทึกประโยคสำคัญลงแฟ้มคดีไว้','M11_IVY_01']]);
 const need=state.level==='pro'?4:3; let cur=SUSPECTS[0].id,asked={},savedS={};
 tiers(['คำถามแรกของแต่ละคนคือคำให้การหลัก ถามให้ครบทั้ง 9 คนก่อนนะคะ','ประโยคที่พูดถึงอุปกรณ์ 053 เวลา หรือสถานที่มักเป็นประโยคสำคัญค่ะ','ลองบันทึกคำให้การของธันวา ต้นกล้า พิมพ์ดาว และรินรดาค่ะ'],'m11');
 const nasked=()=>SUSPECTS.filter(s=>asked[s.id]&&asked[s.id][0]).length,nsave=()=>Object.keys(savedS).length;
 const draw=()=>{ const s=SUSPECTS.find(p=>p.id===cur),a=asked[cur]||{}; const ok=nasked()===9&&nsave()>=need;
  scene(`<div class="db"><aside class="dbl"><div class="lst">${SUSPECTS.map(p=>`<button class="it ${cur===p.id?'on':''} ${asked[p.id]&&asked[p.id][0]?'v':''}" data-id="${p.id}"><img src="${IMG[p.img]}" alt=""><span>${p.n}<small>${p.role}</small></span></button>`).join('')}</div></aside><div class="dbc"><img src="${IMG[s.img]}" alt="${s.n}"></div><section class="dbr pn"><h3>${s.n}</h3><div class="rl">${s.id} · ${s.role}</div>${QS.map((q,i)=>`<button class="cd ${a[i]?'ok':''}" data-q="${i}" style="width:100%">${q}</button>`).join('')}<div>${[0,1,2].filter(i=>a[i]).map(i=>`<q style="display:block;margin:6px 0;padding:8px 12px;border-left:3px solid var(--gold);background:#d8aa5314;font-style:normal;quotes:none">“${ANS[s.img][i]}”<br><button class="btn" data-sv="${s.id}-${i}" style="margin-top:6px">${savedS[s.id+'-'+i]?'✓ บันทึกแล้ว':'บันทึกประโยคนี้'}</button></q>`).join('')}</div><div class="dbn"><span>ถามคำถามแรกแล้ว ${nasked()}/9 · บันทึก ${nsave()}/${need}</span><button class="btn g" id="dn" ${ok?'':'disabled'}>สรุปการสอบสวน</button></div></section></div>`);
  $$('.it').forEach(b=>b.onclick=()=>{cur=b.dataset.id;sfx('open');draw();});
  $$('[data-q]').forEach(b=>b.onclick=()=>{ asked[cur]=asked[cur]||{}; asked[cur][+b.dataset.q]=1; sfx('type'); draw(); if(+b.dataset.q===0){const codes={natee:'NTE',irin:'IRN',phakin:'PKN',mintra:'MTR',thanwa:'THW',pimdao:'PMD',tonkla:'TKL',rinrada:'RNR',wayu:'WYU'}; const person=SUSPECTS.find(p=>p.id===cur); voice('M11_'+codes[person.img]+'_01');} });
  $$('[data-sv]').forEach(b=>b.onclick=()=>{ const k=b.dataset.sv; if(savedS[k])delete savedS[k]; else { savedS[k]=1; sfx('found'); } draw(); });
  $('#dn').onclick=()=>{ sfx('ok'); collect('testi'); award('m11',5,0); res(); }; };
 state.skipFn=()=>{ SUSPECTS.forEach(s=>{asked[s.id]={0:1};}); ['thanwa-0','tonkla-0','pimdao-0','rinrada-0'].forEach(k=>savedS[k]=1); draw(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

/* ---------- M12: conflicting testimony ---------- */
function M12(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('int',{dim:.55,blur:5}); scene(''); });
 await briefing(12,'คำให้การที่ขัดแย้ง','จับคู่คำให้การกับหลักฐาน แล้วดูว่าข้อมูลสอดคล้องหรือขัดแย้งกัน',['แตะคำให้การ/หลักฐานฝั่งซ้าย แล้วแตะหลักฐานฝั่งขวา','จับคู่ที่เกี่ยวข้องให้ครบ 5 คู่']);
 await talk([['ivy','เรามีคำให้การและหลักฐานหลายชิ้นแล้วค่ะ ลองเปรียบเทียบดูว่าข้อมูลส่วนไหนไม่สอดคล้องกัน','M12_IVY_01']]);
 const L=[['l1','ต้นกล้า: “ผมอยู่ที่โถงต้อนรับ”'],['l2','รินรดา: “เข้าตรวจสอบหลังพบการแจ้งเตือน”'],['l3','ธันวา: “ผมไม่ได้ใช้อุปกรณ์ 053”'],['l4','หลักฐาน: อุปกรณ์ 053 ถูกใช้ถ่ายโอนไฟล์ PROJECT X']];
 const Rr=[['r1','บันทึกกล้องโถงต้อนรับ 21:42–21:50 น.'],['r2','บันทึกระบบเวลา 21:48 น.'],['r3','ทะเบียนเบิกอุปกรณ์ 053 เวลา 21:10 น. ระบุ NX-005'],['r4','บันทึกผู้ปฏิบัติงานประจำอุปกรณ์ที่กู้คืนได้ ระบุ NX-005 ช่วงเกิดเหตุ'],['r5','ข้อมูลอุปกรณ์และประวัติถ่ายโอน 21:47 น.'],['r6','บันทึกการประชุมโครงการ 20:30 น.']];
 const V={'l1-r1':['ok','✓ สอดคล้องกัน — กล้องยืนยันว่าต้นกล้าอยู่ที่โถงต้อนรับ'],'l2-r2':['ok','✓ สอดคล้องกัน — บันทึกระบบ 21:48 น. ตรงกับคำให้การ'],'l3-r3':['maybe','? มีข้อสงสัย — ทะเบียนระบุ NX-005 ต้องตรวจสอบเพิ่ม'],'l3-r4':['bad','✗ ขัดแย้งกัน — บันทึกผู้ปฏิบัติงานระบุ NX-005 ในช่วงเกิดเหตุ'],'l4-r5':['link','↔ เชื่อมโยง — อุปกรณ์ 053 ตรงกับการถ่ายโอนเวลา 21:47 น.']};
 chShuffle(L); chShuffle(Rr); const COL={ok:'#53dfff',maybe:'#ffcf5a',bad:'#ff4141',link:'#55e6a5'}; let sl=null,sr=null,got={},wrong=0,msg='';
 tiers(['ลองจับคู่คำให้การของคนที่มีข้อมูลตรงกับเวลาและสถานที่ก่อนนะคะ','คำให้การของธันวาเกี่ยวกับอุปกรณ์ 053 ต้องเทียบกับทั้งทะเบียนเบิกและบันทึกผู้ปฏิบัติงาน','ธันวาต้องเชื่อมกับหลักฐานสองชิ้น'],'m12');
 const draw=()=>{ scene(`<div class="cc"><div class="mut">เลือกข้อความซ้าย แล้วเลือกหลักฐานขวา (บางข้อความเชื่อมได้ 2 ชิ้น) · พบแล้ว ${Object.keys(got).length}/5 คู่</div><div class="lk" id="lk"><div>${L.map(l=>`<button class="cd ${sl===l[0]?'sel':''}" data-l="${l[0]}" id="e${l[0]}">${l[1]}</button>`).join('')}</div><i></i><div>${Rr.map(r=>`<button class="cd ${sr===r[0]?'sel':''}" data-r="${r[0]}" id="e${r[0]}">${r[1]}</button>`).join('')}</div><svg id="ls"></svg></div><div id="lg">${Object.entries(got).map(([k,v])=>`<div class="ln ${v[0]==='bad'?'bad':v[0]==='ok'||v[0]==='link'?'ok':''}">${v[1]}</div>`).join('')}</div><div class="ln" style="${msg?'':'display:none'}">${msg}</div><div class="acts"><button class="btn g big" id="d12" ${Object.keys(got).length<5?'disabled':''}>สรุปผลการเปรียบเทียบ</button></div></div>`);
  const lk=$('#lk'); $('#ls').setAttribute('viewBox',`0 0 ${lk.clientWidth} ${lk.clientHeight}`);
  Object.keys(got).forEach(k=>{ const [a,b]=k.split('-'),ea=$('#e'+a),eb=$('#e'+b); $('#ls').insertAdjacentHTML('beforeend',`<line x1="${ea.offsetLeft+ea.offsetWidth}" y1="${ea.offsetTop+ea.offsetHeight/2}" x2="${eb.offsetLeft}" y2="${eb.offsetTop+eb.offsetHeight/2}" stroke="${COL[got[k][0]]}" stroke-width="3" ${got[k][0]==='bad'?'stroke-dasharray="6 4"':''}/>`); });
  $$('[data-l]').forEach(b=>b.onclick=()=>{sl=b.dataset.l;sfx('click');tryP();});
  $$('[data-r]').forEach(b=>b.onclick=()=>{sr=b.dataset.r;sfx('click');tryP();});
  $('#d12').onclick=()=>{ sfx('ok'); collect('testi'); award('m12',5,wrong); res(); }; };
 const tryP=()=>{ if(sl&&sr){ const k=sl+'-'+sr; if(V[k]){ if(!got[k]){got[k]=V[k]; sfx(V[k][0]==='bad'?'err':'holo'); msg='';} } else { wrong++; sfx('err'); msg='ข้อมูลยังไม่เพียงพอหรือไม่เกี่ยวข้องกัน ลองจับคู่ใหม่'; tip('ivy',SCRIPT.M12_IVY_02,'M12_IVY_02'); } sl=sr=null; } draw(); };
 state.skipFn=()=>{ Object.assign(got,V); draw(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; await talk([['ivy','เราพบคำให้การที่ขัดแย้งกับหลักฐานแล้วค่ะ แต่ก่อนสรุปคดี เราต้องนำเหตุการณ์ทั้งหมดมาเรียงลำดับอีกครั้ง','M12_IVY_03']]); await missionDone(); }); }

/* ---------- M13: timeline ---------- */
function M13(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('cmd',{dim:.55,blur:4}); scene(''); });
 await briefing(13,'สร้างลำดับเหตุการณ์','เรียงเหตุการณ์ทั้งหมดบนกระดานสืบสวน แล้วจับคู่หลักฐานกับเวลา',['แตะการ์ดเหตุการณ์ แล้วแตะช่องลำดับ','จากนั้นเลือกเวลาที่หลักฐานแต่ละชิ้นสนับสนุน']);
 await talk([['ivy','นำเหตุการณ์ทั้งหมดมาเรียงบนกระดานสืบสวนนะคะ แล้วเลือกหลักฐานที่สนับสนุนแต่ละช่วงเวลา','M13_IVY_01']]);
 const E=[['a','20:55 — ต้นกล้าคืนอุปกรณ์'],['b','21:10 — ธันวาเบิกอุปกรณ์ 053'],['c','21:25 — เริ่มซ่อมบำรุง'],['d','21:35 — กล้องบางส่วนหยุดทำงาน'],['e','21:42 — บัญชีต้นกล้าปรากฏในระบบ'],['f','21:47 — ไฟล์ PROJECT X ถูกถ่ายโอน'],['g','21:48 — ระบบตรวจพบความผิดปกติ'],['h','21:49 — ได้รับข้อความ UNKNOWN']];
 let ev=E.slice(0,6); if(state.level!=='novice')ev=E.slice(); if(state.level==='pro'){ ev=[['z','20:30 — ประชุมโครงการ PROJECT X'],...E,['y','21:50 — สิ้นสุดช่วงซ่อมบำรุงที่กำหนด']]; }
 const pics={a:'id',b:'bak',c:'maintenance_doc',d:'sec',e:'srv',f:'usb',g:'off',h:'cmd',z:'cmd',y:'maintenance_doc'}; const items=ev.map(e=>({k:e[0],t:`<img class="chtimelineimg" src="${IMG[pics[e[0]]]}" alt="">${e[1]}`}));
 tiers(['ดูเวลาที่ขึ้นต้นของแต่ละการ์ดนะคะ','เรียงจากเวลาน้อยไปมาก','ลำดับ: '+ev.map(e=>e[1].slice(0,5)).join(', ')],'m13');
 scene(`<div class="cc chtimeline"><h3>กระดานสืบสวน — เชื่อมโยงเหตุการณ์กับหลักฐาน</h3><div id="sq"></div><div id="mt"></div></div>`);
 const g=seqGame($('#sq'),items,{onWrong:()=>tip('ivy','ลำดับยังไม่ถูกต้องค่ะ ดูช่องที่มี ✗ แล้วสลับใหม่นะคะ','M13_IVY_02')}); let wr=0; state.skipFn=()=>g.fill();
 g.p.then(w=>{ wr=w; state.skipFn=null; const TM=['21:10','21:25','21:35','21:42','21:47'],R=[['บันทึกการเบิกอุปกรณ์','21:10'],['เอกสารซ่อมบำรุง','21:25'],['กล้องวงจรปิด','21:35'],['ประวัติถ่ายโอน','21:47']]; const pick={};
  $('#mt').innerHTML=`<div class="mut" style="margin-top:12px">เลือกเวลาที่หลักฐานแต่ละชิ้นสนับสนุน</div>${R.map((r,i)=>`<div class="row"><span>${r[0]}</span><select data-m="${i}" style="font:15px var(--f);padding:6px;background:#0a1530;color:#fff;border:1px solid #2b4172"><option value="">เลือกเวลา</option>${TM.map(t=>`<option>${t}</option>`).join('')}</select></div>`).join('')}<div class="acts"><button class="btn g big" id="mk">ตรวจสอบหลักฐาน</button></div><div id="mr"></div>`;
  $$('[data-m]').forEach(s=>s.onchange=()=>{pick[s.dataset.m]=s.value;});
  $('#mk').onclick=async()=>{ const bad=R.map((r,i)=>pick[i]===r[1]?-1:i).filter(i=>i>=0); if(!bad.length){ wr+=0; sfx('holo'); $('#mt').innerHTML='<div class="mut">กำลังเล่นเหตุการณ์ตามลำดับ...</div><div id="pl"></div>'; for(const e of ev){ await wait(650); $('#pl').insertAdjacentHTML('beforeend',`<div class="ln ${e[0]==='f'?'bad':''}">${e[1]}</div>`); sfx('type'); } award('m13',5,wr); await talk([['ivy',SCRIPT.M13_IVY_03,'M13_IVY_03']]); res(); } else { wr++; sfx('err'); $('#mr').innerHTML=`<div class="ln bad">✗ หลักฐานบางชิ้นยังจับคู่ผิด: ${bad.map(i=>R[i][0]).join(', ')}</div>`; tip('ivy','ลองดูเวลาที่ระบุในหลักฐานแต่ละชิ้นอีกครั้งนะคะ'); } }; });
}).then(async()=>{ state.hintFn=state.skipFn=null; await missionDone(); }); }

/* ---------- M14: accusation ---------- */
function M14(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('cmd',{dim:.5,blur:4}); scene(''); });
 await briefing(14,'ระบุตัวผู้กระทำผิด','เลือกผู้กระทำผิด เลือกหลักฐานสนับสนุนอย่างน้อย 4 ประเด็น แล้วสรุปข้อกล่าวหา',['ย้อนดูหลักฐานในแฟ้มคดีได้ตลอด','ข้อสรุปต้องมาจากหลายหลักฐาน ไม่ใช่การเดา']);
 await talk([['akara','เจ้าหน้าที่ {nick} คุณได้ตรวจสอบหลักฐานทั้งหมดแล้ว ถึงเวลาสรุปผลการสืบสวน','M14_AKR_01'],['akara','ใครคือผู้ที่อยู่เบื้องหลังการโจรกรรม PROJECT X และคุณมีหลักฐานอะไรสนับสนุนข้อสรุปนั้น','M14_AKR_02']]);
 const EVD=[['ธันวาเป็นผู้เบิกอุปกรณ์ 053',1],['อุปกรณ์ 053 ถูกใช้ถ่ายโอนไฟล์ PROJECT X',1],['บันทึกผู้ปฏิบัติงานระบุ NX-005 ในช่วงเกิดเหตุ',1],['คำให้การของธันวาขัดแย้งกับบันทึกระบบ',1],['ต้นกล้าอยู่ที่โถงต้อนรับในเวลาเกิดเหตุ',1],['ไอรินไม่เห็นด้วยกับการเปิดใช้งานโครงการ',0],['นทีเคยลบไฟล์ทดสอบ',0],['มินตราเข้าห้องวิจัย',0],['พบชื่อบัญชีต้นกล้าในระบบเพียงอย่างเดียว',0]];
 const order14=chShuffle(EVD.map((_,i)=>i)); let who=null,pk={},dev='',tm='',wrong=0,confirmStep=false;
 tiers(['หลักฐานที่ดีต้องชี้ไปที่บุคคลเดียวกันได้ ลองย้อนดูแฟ้มหลักฐานนะคะ','ดูว่าใครเป็นผู้รับอุปกรณ์ 053 และคำให้การของเขาตรงกับบันทึกหรือไม่','ผู้ที่คำให้การขัดแย้งกับบันทึกอุปกรณ์ 053 คือธันวา (NX-005)'],'m14');
 const draw=()=>{ scene(`<div class="cc chsplit"><section class="pn chpanel"><h3>1. ระบุตัวผู้กระทำผิด</h3><div class="chportrait">${who?`<img src="${IMG[SUSPECTS.find(p=>p.id===who).img]}">${SUSPECTS.find(p=>p.id===who).n} · ${who}`:"เลือกผู้ต้องสงสัย"}</div><div class="cr2" style="grid-template-columns:repeat(3,minmax(0,1fr))">${SUSPECTS.map(p=>`<button class="cd ${who===p.id?'sel':''}" data-w="${p.id}" style="text-align:center"><img src="${IMG[p.img]}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;object-position:50% 6%" alt=""><br>${p.n}</button>`).join('')}</div></section><section class="pn chpanel"><h3>2. เลือกหลักฐานสนับสนุน (${Object.values(pk).filter(Boolean).length}/อย่างน้อย 4)</h3><div class="chevidence">${order14.map(i=>{const e=EVD[i];return `<button class="cd ${pk[i]?'sel':''}" data-e="${i}" style="width:100%">${pk[i]?'☑':'☐'} ${e[0]}</button>`}).join('')}</div><div class="mut">3) สรุปข้อกล่าวหา</div><div class="row"><span>ผู้กระทำผิด</span><b>${who?SUSPECTS.find(p=>p.id===who).n+' ('+who+')':'—'}</b></div><div class="row"><span>อุปกรณ์</span><select id="sd" style="font:15px var(--f);padding:6px;background:#0a1530;color:#fff;border:1px solid #2b4172">${['','021','034','053','061'].map(x=>`<option ${dev===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="row"><span>เวลาเกิดเหตุ</span><select id="st" style="font:15px var(--f);padding:6px;background:#0a1530;color:#fff;border:1px solid #2b4172">${['','21:25','21:42','21:47','21:49'].map(x=>`<option ${tm===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="acts"><button class="btn g big" id="cf">${confirmStep?'กดอีกครั้งเพื่อยืนยันผลการสืบสวน':'ยืนยันผลการสืบสวน'}</button></div></section></div>`);
  $$('[data-w]').forEach(b=>b.onclick=()=>{who=b.dataset.w;confirmStep=false;sfx('click');draw();});
  $$('[data-e]').forEach(b=>b.onclick=()=>{pk[b.dataset.e]=!pk[b.dataset.e];confirmStep=false;sfx('click');draw();});
  $('#sd').onchange=e=>{dev=e.target.value;confirmStep=false;}; $('#st').onchange=e=>{tm=e.target.value;confirmStep=false;};
  $('#cf').onclick=submit; };
 const submit=async()=>{ if(!who||!dev||!tm||Object.values(pk).filter(Boolean).length<4){ sfx('err'); tip('ivy','เลือกผู้กระทำผิด หลักฐานอย่างน้อย 4 ประเด็น อุปกรณ์ และเวลาให้ครบก่อนนะคะ'); return; }
  if(!confirmStep){ confirmStep=true; sfx('click'); draw(); return; }
  const sel=EVD.map((e,i)=>[e,i]).filter(x=>pk[x[1]]),badEv=sel.filter(x=>!x[0][1]).length,goodEv=sel.length-badEv;
  if(who==='NX-005'&&dev==='053'&&tm==='21:47'&&badEv===0&&goodEv>=4){ sfx('holo'); award('m14',10,wrong); await wait(300); res(); }
  else { wrong++; sfx('err'); confirmStep=false; draw(); await talk([['akara','ข้อสรุปนี้ยังไม่สอดคล้องกับหลักฐานทั้งหมด ลองตรวจสอบข้อมูลอีกครั้ง','M14_AKR_03']]); const hint=who!=='NX-005'?'ลองทบทวนว่าใครคือผู้รับและผู้ใช้อุปกรณ์ 053 ตามบันทึกที่กู้คืนได้นะคะ':badEv?'มีหลักฐานบางข้อที่ยังไม่เพียงพอ เช่น เหตุผลที่ไม่เกี่ยวกับอุปกรณ์ 053 ลองดูอีกครั้งค่ะ':dev!=='053'?'ตรวจสอบหมายเลขอุปกรณ์ที่ใช้ถ่ายโอนไฟล์อีกครั้งค่ะ':'ตรวจสอบเวลาที่ไฟล์ถูกถ่ายโอนอีกครั้งนะคะ'; tip('ivy',hint,'M14_IVY_01'); } };
 state.skipFn=()=>{ who='NX-005';dev='053';tm='21:47';[0,1,2,3].forEach(i=>pk[i]=true);confirmStep=true;draw();submit(); }; draw();
}).then(async()=>{ state.hintFn=state.skipFn=null; sfx('ok'); toast('ยืนยันผลการสืบสวน'); await talk([['sys',SCRIPT.M14_SYS_01,'M14_SYS_01']]); await missionDone(); }); }

/* ---------- M15: ending + results + certificate ---------- */
const LEVEL_T=[[95,'LEGENDARY DETECTIVE','สุดยอดนักสืบระดับตำนาน'],[85,'MASTER DETECTIVE','ยอดนักสืบ'],[75,'ELITE DETECTIVE','นักสืบระดับสูง'],[60,'CYBER AGENT','เจ้าหน้าที่สืบสวนไซเบอร์'],[0,'CADET DETECTIVE','นักสืบรุ่นเยาว์']];
const total=()=>Math.round(Object.values(state.sc).reduce((a,b)=>a+b,0)*10)/10;
const lvOf=t=>LEVEL_T.find(l=>t>=l[0]);
const playMs=()=>(state.ms||0)+(state.fin?0:Date.now()-(state.t0||Date.now()));
function M15(){ return new Promise(async res=>{
 await cut(async()=>{ setBg('int',{dim:.55,blur:3}); scene(''); });
 await briefing(15,'ปิดคดี PROJECT X','รับฟังคำเฉลยและสรุปผลการสืบสวน',['เปิดเผยความจริงของคดี','รับเกียรติบัตร']);
 await talk([['sys','ผลการสืบสวนยืนยัน: ผู้ที่เกี่ยวข้องกับเหตุโจรกรรมคือ ธันวา (NX-005)'],
  ['thanwa','ผมยอมรับครับ ผมได้รับข้อเสนอจากบริษัทคู่แข่งให้ส่งข้อมูล PROJECT X ไปให้พวกเขา','M15_THW_01'],
  ['thanwa','ผมใช้ช่วงเวลาซ่อมบำรุงและอุปกรณ์ 053 เพื่อถ่ายโอนข้อมูล โดยทำให้ระบบแสดงบัญชีของต้นกล้า','M15_THW_02'],
  ['akara','หลักฐานทั้งหมดสอดคล้องกับผลการสืบสวนของคุณ ข้อมูลที่กู้คืนได้ยืนยันความเกี่ยวข้องของธันวากับเหตุการณ์','M15_AKR_01']]);
 await cut(async()=>{setBg('exterior',{zoom:true,dim:.3});scene('');});
 await talk([['tonkla','ขอบคุณมากครับ เจ้าหน้าที่ {nick} ที่ช่วยพิสูจน์ความจริงให้ผม','M15_TKL_01'],['ivy','คุณทำได้ยอดเยี่ยมเลยค่ะ การสืบสวนครั้งนี้แสดงให้เห็นว่าข้อมูลเพียงชิ้นเดียวอาจไม่เพียงพอ เราต้องตรวจสอบหลายแหล่งก่อนตัดสินใจ','M15_IVY_01'],['akara','ในนามของศูนย์วิจัย NEXUS ผมขอชื่นชมความสามารถในการวิเคราะห์และการแก้ปัญหาของคุณ','M15_AKR_02']]);
 await cut(async()=>{ setBg('exterior',{zoom:true,dim:.3}); scene(`<div class="kp"><div class="pn kpi" style="width:min(520px,100%);text-align:left"><h3 style="color:var(--gold);margin:0 0 8px">สถานะหลังปิดคดี</h3>${['ระบุตัวผู้กระทำผิดสำเร็จ','กู้คืนข้อมูลสำรองสำเร็จ','ระงับสิทธิ์เข้าถึงที่เกี่ยวข้อง','ส่งต่อเหตุการณ์ให้ฝ่ายรักษาความปลอดภัยตรวจสอบ','ยืนยันว่าต้นกล้าไม่ใช่ผู้กระทำผิด'].map((t,i)=>`<div class="ln ok" style="animation-delay:${i*.6}s;animation:fi .4s both">✓ ${t}</div>`).join('')}</div></div>`); sfx('proc'); });
 await wait(3600);
 await cut(async()=>{ setBg('exterior',{zoom:true,dim:.15}); scene(`<div class="cine" style="justify-content:center;padding:0"><b style="font-size:clamp(34px,9vw,84px);letter-spacing:.1em">CASE CLOSED</b><span style="font-size:clamp(18px,3vw,30px)">PROJECT X · ปิดคดีสำเร็จ</span><span>เจ้าหน้าที่ ${esc(state.nick)}</span></div>`); $('#bg').style.filter='sepia(.5) saturate(1.4)'; sfx('close'); });
 await talk([['sys',SCRIPT.M15_SYS_01,'M15_SYS_01']]); await wait(1200); $('#bg').style.filter='';
 state.ms=playMs(); state.t0=Date.now(); state.fin=1; award('m15',0,0); res();
}).then(async()=>{ state.hintFn=state.skipFn=null; state.done=15; hud(); saveGame(); results(); }); }

function results(){ state.hud=true; hud(); setBg('cmd',{dim:.5,blur:6}); const t=total(),lv=lvOf(t),n=Object.keys(state.ev).length,mins=Math.max(1,Math.round(playMs()/60000)),done=Object.keys(state.sc).length+2;
 const SK={m2:'การแยกย่อยปัญหา',m4:'การหารูปแบบ',m5:'การวิเคราะห์ข้อมูล',m6:'การออกแบบขั้นตอนวิธี',m8:'การคิดเชิงนามธรรม',m9:'การแก้ไขข้อผิดพลาด',m10:'การตรวจสอบความน่าเชื่อถือ',m13:'การคิดอย่างเป็นระบบ',m3:'ความปลอดภัยทางดิจิทัล'};
 const sk=Object.keys(SK).filter(k=>state.sc[k]>0).map(k=>SK[k]);
 scene(`<div class="sum"><div class="sm pn"><h2>CASE CLOSED · ปิดคดีสำเร็จ</h2><p class="mut">เจ้าหน้าที่ ${esc(state.nick)} · CASE 001 · ระดับความท้าทาย: ${LEVELS[state.level].t}</p>
  <div style="text-align:center"><svg class="bdg" viewBox="0 0 200 220"><path d="M100 8L186 58V162L100 212L14 162V58Z" fill="rgba(13,29,63,.8)" stroke="#d8aa53" stroke-width="5"/><path d="M100 28L168 68V152L100 192L32 152V68Z" fill="none" stroke="#53dfff" stroke-width="2"/><text x="100" y="100" text-anchor="middle" fill="#fff" font-size="46" font-weight="700" font-family="Prompt,sans-serif" id="sc">0</text><text x="100" y="124" text-anchor="middle" fill="#9fb6d8" font-size="14" font-family="Prompt,sans-serif">/ 100 คะแนน</text><text x="100" y="156" text-anchor="middle" fill="#d8aa53" font-size="13" font-weight="600" font-family="Prompt,sans-serif">${lv[1]}</text></svg><h3 style="color:var(--gold);margin:4px 0">${lv[2]}</h3></div>
  <div class="row"><span>ภารกิจที่ผ่าน</span><b>15/15</b></div><div class="row"><span>หลักฐานที่รวบรวม</span><b>${n}/${Object.keys(EV).length}</b></div><div class="row"><span>ระยะเวลาเล่นจริง</span><b>${mins} นาที</b></div><div class="row"><span>คำใบ้ที่ใช้</span><b>${state.hints} ครั้ง</b></div>
  <div class="mut" style="margin-top:10px">ทักษะที่ได้ฝึกจากภารกิจที่ทำจริง</div><div class="chips" style="margin:6px 0">${sk.map(k=>`<span class="chip on">${k}</span>`).join('')}</div>
  <div class="acts"><button class="btn g big" id="cert">ดูเกียรติบัตร</button><button class="btn big" id="again">เล่นใหม่</button></div></div></div>`);
 let v=0; const el=$('#sc'),iv=setInterval(()=>{ v+=Math.max(1,Math.round(t/40)); if(v>=t){v=t;clearInterval(iv);} el.textContent=Math.round(v*10)/10; sfx('type'); },40);
 $('#cert').onclick=()=>{sfx('click');CertificateEngine.show(state,results);}; $('#again').onclick=()=>{ sfx('click'); resetGame(); };
}
/* ---------- save / resume / title / main ---------- */
const SK='cyberhunter_case001_v1';
function saveGame(){ try{ localStorage.setItem(SK,JSON.stringify({prefix:state.prefix,full:state.full,nick:state.nick,level:state.level,hints:state.hints,ev:state.ev,seen:state.seen,saved:state.saved,sc:state.sc,reveal:state.reveal,done:state.done,next:state.next||0,ms:playMs(),uv:state.uv,rec:state.rec,cid:state.cid,cdate:state.cdate,fin:state.fin})); }catch(e){} DatabaseEngine.sync(state,Math.floor(playMs()/1000)); }
function loadGame(){ try{ return JSON.parse(localStorage.getItem(SK)||'null'); }catch(e){ return null; } }
function resetGame(){ DatabaseEngine.newSession(); try{ localStorage.removeItem(SK); }catch(e){} location.reload(); }
const HOWTO=`<div class="mn">วิธีเล่น</div><h2>CYBER HUNTER</h2><p>แตะหรือคลิกเพื่ออ่านบทสนทนาต่อ · แตะวัตถุเพื่อตรวจสอบหลักฐาน · แก้ปริศนาด้วยการแตะหรือลาก</p><ul><li>ปุ่ม “หลักฐาน” เปิดแฟ้มคดีดูย้อนหลังได้</li><li>ปุ่ม “คำใบ้” เรียกไอวี่มาช่วย (ยกเว้นระดับมือโปร)</li><li>ตอบผิดได้ ลองใหม่ได้ ไม่มี Game Over</li></ul>`;
function title(){ return new Promise(res=>{
  state.hud=false; hud(); setBg('menu',{zoom:true,dim:.2}); const sv=loadGame(),can=sv&&sv.nick&&(sv.next||0)<15||sv&&sv.fin&&sv.nick; let armed=false;
  scene(`<div class="ttl"><img src="${IMG.logo}" alt="NEXUS CYBER HUNTER" style="width:min(340px,65vw);max-height:30vh;object-fit:contain"> <div class="sub">ปฏิบัติการล่าจอมโจรไซเบอร์</div><div class="case">CASE 001 — THE STOLEN FILE · คดีโจรกรรม PROJECT X</div><div style="display:flex;flex-direction:column;gap:10px;align-items:center"><button class="btn g big" id="go">เริ่มปฏิบัติการ</button>${can?`<button class="btn big" id="rs">เล่นต่อ — เจ้าหน้าที่ ${esc(sv.nick)} · ${sv.fin?'ดูผลและเกียรติบัตร':'ภารกิจที่ '+((sv.next||0)+1)}</button>`:''}<div style="display:flex;gap:8px"><button class="btn" id="hw">วิธีเล่น</button><button class="btn" id="sn">ตั้งค่าเสียง: ${['เปิด','เบา','ปิด'][A.lv]}</button></div></div></div>`);
  $('#go').onclick=()=>{ A.init(); if(can&&!armed){ armed=true; $('#go').textContent='กดอีกครั้งเพื่อยืนยันลบความคืบหน้าเดิม'; sfx('err'); return; } sfx('holo'); res('new'); };
  if(can)$('#rs').onclick=()=>{ A.init(); Object.assign(state,{prefix:sv.prefix,full:sv.full,nick:sv.nick,level:sv.level,hints:sv.hints||0,ev:sv.ev||{},seen:sv.seen||{},saved:sv.saved||{},sc:sv.sc||{},reveal:sv.reveal||{},done:sv.done||0,next:sv.next||0,ms:sv.ms||0,uv:sv.uv,rec:sv.rec,cid:sv.cid,cdate:sv.cdate,fin:sv.fin}); if(state.uv)EV.nb.note+=' · ตรวจด้วย UV พบข้อความลับ: โหมดซ่อมบำรุง, เวลา 21:25–21:50 น., กลุ่มอุปกรณ์ M-03'; if(state.rec)EV.bak.note='อุปกรณ์สำรองที่กู้คืนข้อมูลได้แล้ว'; sfx('holo'); res('resume'); };
  $('#hw').onclick=()=>{ A.init(); holoCard({html:HOWTO,btn:'เข้าใจแล้ว'}); };
  $('#sn').onclick=()=>{ A.init(); $('#sn').textContent='ตั้งค่าเสียง: '+A.cycle(); sfx('click'); }; }); }
window.addEventListener('pagehide',()=>{if(state.nick&&state.t0)saveGame();});
const MS=[M01,M02,M03,M04,M05,M06,M07,M08,M09,M10,M11,M12,M13,M14,M15];
async function main(){
  AudioEngine.init(); DialogueEngine.init(); DatabaseEngine.init();
  LoadingScreen.update(10,'กำลังโหลดหน้าเกม...');
  LoadingScreen.setLogo(await AssetEngine.image('logo'));
  await AssetEngine.preloadImages(['menu','exterior','cmd'],p=>LoadingScreen.update(15+Math.round(p.percent*.8),'กำลังโหลดภาพ...'));
  LoadingScreen.update(100,'พร้อมเริ่มปฏิบัติการ'); LoadingScreen.hide(); AudioEngine.showPanel();
  AudioEngine.loadMusic().catch(console.warn);

  const mode=await title();
  if(mode==='new'){ DatabaseEngine.newSession(); try{localStorage.removeItem(SK);}catch(e){} await form(); state.next=0; state.ms=0; }
  else if(state.fin){ state.t0=Date.now(); results(); return; }
  state.t0=Date.now(); saveGame();
  for(let i=state.next||0;i<MS.length;i++){ state.next=i; await prepareMission(i+1); await MS[i](); state.next=i+1; saveGame(); }
}
async function prepareMission(n){
  const timer=setTimeout(()=>{LoadingScreen.show(); LoadingScreen.update(0,'กำลังโหลดภารกิจ '+n);},350);
  const extra=['cmd','exterior','int','id','usb','nb','lob','bak','srv'];
  const result=await AssetEngine.preloadMission(n,p=>LoadingScreen.update(p.percent,'กำลังโหลดภารกิจ '+n));
  const more=await AssetEngine.preloadImages(extra);
  if(!result.ok||!more.ok) throw new Error('โหลดภาพไม่ครบในภารกิจ '+n);
  clearTimeout(timer); LoadingScreen.hide();
  AssetEngine.prefetchMission(n+1).catch(console.warn);
  DialogueEngine.preloadMission(n).catch(console.warn);
}
main().catch(e=>{console.error(e);LoadingScreen.show();LoadingScreen.error(String(e.message||e));});