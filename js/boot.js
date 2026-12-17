'use strict';
/* ==========================================================
   CYBER HUNTER - LOADING SCREEN (NEXUS secure boot)
   Same public API as before: update, setLogo, show, hide, error
   Everything shown is driven by real loading progress.
   ========================================================== */

const LoadingScreen = (() => {

  const TIPS = [
    'นักสืบที่ดีไม่สรุปจากสิ่งที่เห็นเพียงผิวเผิน ทุกข้อสรุปต้องมีหลักฐานรองรับ',
    'หลักฐานชิ้นเดียวอาจเล่าได้หลายเรื่อง ลองเทียบกับหลักฐานอีกชิ้นเสมอ',
    'ตอบผิดได้ ลองใหม่ได้ ไม่มี Game Over',
    'แตะปุ่ม “หลักฐาน” เพื่อเปิดสมุดรวบรวมหลักฐานย้อนหลังได้ทุกเมื่อ',
    'ติดขัดตรงไหน กดปุ่ม “คำใบ้” เรียกเจ้าหน้าที่ไอวี่ได้ (ยกเว้นระดับมือโปร)',
    'ซูมภาพหลักฐานเข้าไปดู รายละเอียดเล็ก ๆ มักถูกมองข้ามได้ง่าย',
    'เวลา สถานที่ และอุปกรณ์ คือสามสิ่งที่นักสืบไซเบอร์ต้องจับคู่ให้ได้'
  ];

  const PHASES = [
    [0, 'CONNECTING'],
    [25, 'AUTHENTICATING'],
    [55, 'DECRYPTING CASE FILE'],
    [85, 'FINALIZING'],
    [100, 'ACCESS GRANTED']
  ];

  const $ = id => document.getElementById(id);
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  let target = 0;
  let shown = 0;
  let rafBar = null;
  let lastMessage = '';
  let tipIndex = Math.floor(Math.random() * TIPS.length);
  let tipTimer = null;
  let canvasStop = null;
  let hideToken = 0;

  /* ---------- terminal log ---------- */

  function log(text, kind) {
    const box = $('boot-log');
    if (!box) return;
    const row = document.createElement('div');
    row.className = 'bl' + (kind ? ' ' + kind : '');
    row.textContent = '> ' + text;
    box.appendChild(row);
    while (box.children.length > 6) box.removeChild(box.firstChild);
  }

  /* ---------- progress (eased so it never jumps) ---------- */

  function renderBar() {
    shown += (target - shown) * 0.16;
    if (Math.abs(target - shown) < 0.15) shown = target;

    const value = Math.round(shown);
    $('loading-bar').style.width = shown + '%';
    $('loading-percent').textContent = value + '%';
    $('loading-track').setAttribute('aria-valuenow', String(value));

    let phase = PHASES[0][1];
    for (const item of PHASES) if (value >= item[0]) phase = item[1];
    $('loading-phase').textContent = phase;

    rafBar = shown === target ? null : requestAnimationFrame(renderBar);
  }

  function update(percent, message) {
    target = Math.max(0, Math.min(100, Number(percent) || 0));
    if (!rafBar) rafBar = requestAnimationFrame(renderBar);

    if (message && message !== lastMessage) {
      lastMessage = message;
      $('loading-status').textContent = message;
      log(message, target >= 100 ? 'ok' : '');
    }
  }

  /* ---------- tips ---------- */

  function showTip() {
    const el = $('boot-tip-text');
    if (!el) return;
    el.classList.add('fade');
    setTimeout(() => {
      el.textContent = TIPS[tipIndex % TIPS.length];
      tipIndex++;
      el.classList.remove('fade');
    }, 450);
  }

  function startTips() {
    clearInterval(tipTimer);
    $('boot-tip-text').textContent = TIPS[tipIndex % TIPS.length];
    tipIndex++;
    tipTimer = setInterval(showTip, 5000);
  }

  /* ---------- background: drifting network nodes ---------- */

  function startCanvas() {
    const canvas = $('boot-canvas');
    if (!canvas || canvasStop || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let nodes = [];
    let frame = 0;
    let running = true;

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(46, Math.max(18, w * h / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - .5) * .25,
        vy: (Math.random() - .5) * .25,
        gold: Math.random() < .22
      }));
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      const limit = Math.min(150, w * .22);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < limit) {
            ctx.strokeStyle = 'rgba(53,230,255,' + (.22 * (1 - d / limit)).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = n.gold ? 'rgba(216,170,83,.8)' : 'rgba(53,230,255,.7)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.gold ? 2.2 : 1.6, 0, 6.283);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    }

    resize();
    addEventListener('resize', resize);
    draw();

    canvasStop = () => {
      running = false;
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      canvasStop = null;
    };
  }

  /* ---------- public API ---------- */

  function setLogo(url) {
    const logo = $('loading-logo');
    logo.src = url;
    logo.hidden = false;
  }

  function show() {
    const screen = $('loading-screen');
    hideToken++;
    screen.classList.remove('leaving');
    screen.hidden = false;
    $('loading-retry').hidden = true;
    shown = 0;
    target = 0;
    lastMessage = '';
    $('boot-log').innerHTML = '';
    log('NEXUS SECURE BOOT v' + (window.CH_CONFIG ? CH_CONFIG.version : '1.0'));
    startTips();
    startCanvas();
  }

  function hide() {
    const screen = $('loading-screen');
    if (screen.hidden) return;
    clearInterval(tipTimer);
    update(100);
    screen.classList.add('leaving');
    const token = ++hideToken;
    setTimeout(() => {
      if (token !== hideToken) return;
      screen.hidden = true;
      screen.classList.remove('leaving');
      if (canvasStop) canvasStop();
    }, reduceMotion ? 0 : 600);
  }

  function error(message) {
    $('loading-status').textContent = message;
    log(message, 'err');
    $('loading-retry').hidden = false;
  }

  /* Boot on first paint: the screen exists in the HTML already. */
  show();

  return Object.freeze({ update, setLogo, show, hide, error });

})();
