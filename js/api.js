/* CYBER HUNTER - Apps Script API client (replaces google.script.run).
   Uses a "simple" POST (text/plain) so the browser sends no CORS preflight. */
const GasApi = (() => {
  'use strict';

  function isConfigured() {
    const u = window.CH_CONFIG && CH_CONFIG.gasUrl;
    return Boolean(u) && !u.includes('PASTE_') && /^https:\/\/script\.google\.com\//.test(u);
  }

  async function call(action, payload, opts) {
    if (!isConfigured()) throw new Error('ยังไม่ได้ตั้งค่า URL ของฐานข้อมูล');
    const timeout = (opts && opts.timeout) || 20000;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(CH_CONFIG.gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, payload }),
        redirect: 'follow',
        signal: ctrl.signal
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!json || json.ok !== true) throw new Error((json && json.error) || 'Server error');
      return json;
    } catch (err) {
      if (err && err.name === 'AbortError') throw new Error('การเชื่อมต่อฐานข้อมูลหมดเวลา');
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  return Object.freeze({ call, isConfigured });
})();
