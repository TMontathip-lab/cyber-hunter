'use strict';
/* ==========================================================
   CYBER HUNTER - ASSET ENGINE (GitHub Pages edition)
   Loads WebP / MP3 directly from /assets (CDN + Service Worker
   cache). Public API is unchanged from the Apps Script edition:
   image, voice, music, preloadImages, preloadMission, getImage, stats
   ========================================================== */

const AssetEngine = (() => {

  const BASE = (window.CH_CONFIG && CH_CONFIG.assetBase) || 'assets/';

  const IMAGES = Object.freeze({
    logo: '000_game_logo.webp',
    menu: '001_main_menu_background.webp',
    exterior: '002_nexus_exterior.webp',

    akara: '003_commander_akara.webp',
    ivy: '004_agent_ivy.webp',

    natee: '005_suspect_natee.webp',
    irin: '006_suspect_irin.webp',
    phakin: '007_suspect_phakin.webp',
    mintra: '008_suspect_mintra.webp',
    thanwa: '009_suspect_thanwa.webp',
    pimdao: '010_suspect_pimdao.webp',
    tonkla: '011_suspect_tonkla.webp',
    rinrada: '012_suspect_rinrada.webp',
    wayu: '013_suspect_wayu.webp',

    cmd: '014_command_center.webp',
    lab: '015_research_lab.webp',
    sec: '016_security_room.webp',
    srv: '017_server_room.webp',
    sto: '018_storage_room.webp',
    for: '019_forensic_lab.webp',
    off: '020_office.webp',
    lob: '021_lobby.webp',
    int: '022_interrogation_room.webp',
    cor: '023_corridor.webp',

    id: '024_employee_id.webp',
    usb: '025_usb_drive.webp',

    nb: '026_01_notebook.webp',
    nb1: '026_01_notebook.webp',
    nb2: '026_02_notebook.webp',
    nb3: '026_03_notebook.webp',
    notebook_uv: '026_04_notebook_uv.webp',

    maintenance_doc: '027_01_maintenance_document.webp',

    uvf: '028_uv_flashlight.webp',
    rob: '029_scout_robot.webp',
    map: '030_robot_mission_map.webp',
    rec: '031_recovery_machine.webp',
    bak: '032_backup_drive.webp',
    dos: '033_project_x_dossier.webp',
    end: '034_ending_scene.webp',
    cert: '035_certificate_template.webp'
  });

  /* Same per-mission lists as before. */
  const MISSIONS = {
    0: ['logo', 'menu'],
    1: ['exterior', 'akara', 'ivy', 'cmd', 'dos'],
    2: ['cmd', 'ivy', 'natee', 'irin', 'phakin', 'mintra', 'thanwa', 'pimdao', 'tonkla', 'rinrada', 'wayu'],
    3: ['lab', 'id', 'usb', 'nb1', 'nb2', 'nb3', 'maintenance_doc', 'ivy'],
    4: ['cor', 'sec', 'ivy'],
    5: ['sec', 'sto', 'lob', 'cor', 'tonkla', 'ivy'],
    6: ['sto', 'rob', 'map', 'bak', 'ivy'],
    7: ['for', 'nb3', 'notebook_uv', 'uvf', 'ivy'],
    8: ['srv', 'usb', 'ivy'],
    9: ['for', 'rec', 'bak', 'ivy'],
    10: ['off', 'id', 'maintenance_doc', 'ivy'],
    11: ['int', 'natee', 'irin', 'phakin', 'mintra', 'thanwa', 'pimdao', 'tonkla', 'rinrada', 'wayu', 'ivy'],
    12: ['int', 'thanwa', 'maintenance_doc', 'bak', 'ivy'],
    13: ['cmd', 'dos', 'ivy'],
    14: ['cmd', 'akara', 'ivy', 'natee', 'irin', 'phakin', 'mintra', 'thanwa', 'pimdao', 'tonkla', 'rinrada', 'wayu'],
    15: ['end', 'akara', 'ivy', 'thanwa', 'tonkla', 'cert']
  };

  const MAX_CONCURRENT = 6;      // visible loads (images)
  const MAX_BACKGROUND = 2;      // low-priority warm-up fetches
  const TIMEOUT_MS = 25000;
  const RETRIES = 2;

  const ready = new Map();       // key -> URL (decoded & cached)
  const pending = new Map();     // key -> Promise
  const warmed = new Set();      // URLs already requested in background
  const queue = [];
  const bgQueue = [];
  let active = 0;
  let bgActive = 0;
  let bgTimer = null;
  let manifest = null;
  let manifestPromise = null;

  /* ---------- helpers ---------- */

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  async function fetchWithTimeout(url, options) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      return await fetch(url, Object.assign({ signal: ctrl.signal }, options));
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchRetry(url, options) {
    let last;
    for (let i = 0; i <= RETRIES; i++) {
      try {
        const res = await fetchWithTimeout(url, options);
        if (res.ok) return res;
        last = new Error('HTTP ' + res.status + ' ' + url);
      } catch (error) {
        last = error;
      }
      await sleep(400 * (i + 1));
    }
    throw last;
  }

  function loadManifest() {
    if (!manifestPromise) {
      manifestPromise = fetchRetry(BASE + 'manifest.json', { cache: 'no-cache' })
        .then(res => res.json())
        .then(json => { manifest = json; return json; })
        .catch(error => {
          console.warn('Asset manifest unavailable, loading without versions:', error);
          manifest = { img: {}, audio: {} };
          return manifest;
        });
    }
    return manifestPromise;
  }

  function urlFor(kind, file) {
    const entry = manifest && manifest[kind] && manifest[kind][file];
    return BASE + (kind === 'img' ? 'img/' : 'audio/') + file + (entry ? '?v=' + entry.v : '');
  }

  /* ---------- scheduling ---------- */

  function schedule(task) {
    return new Promise((resolve, reject) => {
      queue.push({ task, resolve, reject });
      pump();
    });
  }

  function pump() {
    while (active < MAX_CONCURRENT && queue.length) {
      const item = queue.shift();
      active++;
      Promise.resolve().then(item.task).then(item.resolve, item.reject).finally(() => {
        active--;
        pump();
      });
    }
  }

  /* Background warm-up: fetch() fills the Service Worker cache so the
     real request later is instant. Never blocks the visible loads. */
  function warm(url) {
    if (warmed.has(url)) return;
    warmed.add(url);
    bgQueue.push(url);
    pumpBg();
  }

  function pumpBg() {
    while (bgActive < MAX_BACKGROUND && bgQueue.length && active === 0) {
      const url = bgQueue.shift();
      bgActive++;
      fetch(url, { priority: 'low' })
        .then(res => res.arrayBuffer())
        .catch(() => warmed.delete(url))
        .finally(() => {
          bgActive--;
          pumpBg();
        });
    }
    if (bgQueue.length && active > 0 && !bgTimer) {
      bgTimer = setTimeout(() => { bgTimer = null; pumpBg(); }, 400);
    }
  }

  /* ---------- images ---------- */

  function decodeImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('โหลดภาพไม่สำเร็จ: ' + url));
      img.src = url;
      if (img.decode) img.decode().then(resolve, () => { /* onload/onerror decide */ });
    });
  }

  function image(key) {
    const filename = IMAGES[key];
    if (!filename) return Promise.reject(new Error('ไม่พบ Image Key: ' + key));
    if (ready.has(key)) return Promise.resolve(ready.get(key));
    if (pending.has(key)) return pending.get(key);

    const promise = loadManifest().then(() => schedule(async () => {
      const url = urlFor('img', filename);
      let last;
      for (let i = 0; i <= RETRIES; i++) {
        try {
          await decodeImage(url);
          ready.set(key, url);
          return url;
        } catch (error) {
          last = error;
          await sleep(400 * (i + 1));
        }
      }
      throw last;
    })).finally(() => pending.delete(key));

    pending.set(key, promise);
    return promise;
  }

  function getImage(key) {
    return ready.get(key) || '';
  }

  /* ---------- audio (streamed by <audio>, warmed in background) ---------- */

  async function voice(dialogueID) {
    const id = String(dialogueID).trim().toUpperCase();
    if (!/^M(?:0[1-9]|1[0-5])_[A-Z]{3}_\d{2}$/.test(id)) {
      throw new Error('Dialogue ID ไม่ถูกต้อง');
    }
    await loadManifest();
    const url = urlFor('audio', id + '.mp3');
    warm(url);
    return url;
  }

  async function music() {
    await loadManifest();
    const url = urlFor('audio', 'BGM.mp3');
    warm(url);
    return url;
  }

  /* ---------- preloading ---------- */

  async function preloadImages(keys, onProgress) {
    const unique = [...new Set(keys)];
    let completed = 0;
    const results = await Promise.allSettled(unique.map(async key => {
      try {
        return { key, url: await image(key) };
      } finally {
        completed++;
        if (typeof onProgress === 'function') {
          onProgress({
            completed,
            total: unique.length,
            percent: Math.round(completed / unique.length * 100),
            key
          });
        }
      }
    }));
    const failed = results.filter(item => item.status === 'rejected');
    return { ok: failed.length === 0, total: unique.length, failed: failed.length, results };
  }

  function preloadMission(missionNumber, onProgress) {
    const keys = MISSIONS[missionNumber];
    if (!keys) return Promise.reject(new Error('ไม่พบภารกิจ'));
    return preloadImages(keys, onProgress);
  }

  /* Warm the next mission's images quietly while the player is busy. */
  async function prefetchMission(missionNumber) {
    const keys = MISSIONS[missionNumber];
    if (!keys) return;
    await loadManifest();
    keys.forEach(key => {
      if (!ready.has(key)) warm(urlFor('img', IMAGES[key]));
    });
  }

  function stats() {
    return { cached: ready.size, loading: active, queued: queue.length, background: bgQueue.length + bgActive };
  }

  return Object.freeze({
    image, voice, music,
    preloadImages, preloadMission, prefetchMission,
    getImage, stats
  });

})();
