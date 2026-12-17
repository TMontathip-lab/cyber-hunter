'use strict';
/* CYBER HUNTER - Service Worker
   - /assets/*  : cache-first (URLs carry ?v=hash, so a changed file = new URL)
                  with HTTP Range support so audio works in Safari/iOS
   - app shell  : network-first (3 s), falls back to cache -> always fresh
                  when online, still opens when offline */

const SHELL_CACHE = 'ch-shell-v1.0.1-stage3';
const ASSET_CACHE = 'ch-assets-v1';
const NETWORK_TIMEOUT = 3000;

const SHELL = [
  './',
  'index.html',
  'css/loader.css',
  'css/styles.css',
  'js/config.js',
  'js/api.js',
  'js/boot.js',
  'js/asset-engine.js',
  'js/audio.js',
  'js/dialogue.js',
  'js/database.js',
  'js/certificate.js',
  'js/game.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.allSettled(SHELL.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(n => n.startsWith('ch-shell-') && n !== SHELL_CACHE)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;   // fonts, Apps Script: let the browser handle

  if (url.pathname.endsWith('/manifest.json')) {
    event.respondWith(networkFirst(request, SHELL_CACHE));
  } else if (url.pathname.includes('/assets/')) {
    event.respondWith(assetResponse(event));
  } else {
    event.respondWith(networkFirst(request, SHELL_CACHE));
  }
});

/* ---------- app shell ---------- */

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT))
    ]);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const shell = await cache.match('index.html');
      if (shell) return shell;
    }
    return fetch(request);   // last try without the timeout
  }
}

/* ---------- assets ---------- */

async function assetResponse(event) {
  const request = event.request;
  const cache = await caches.open(ASSET_CACHE);
  const key = new Request(request.url);              // strip Range header for cache key
  const wantsRange = request.headers.has('range');

  let response = await cache.match(key);
  if (!response) {
    response = await fetch(key);                     // always fetch the full file
    if (!response.ok) return response;
    event.waitUntil(
      cache.put(key, response.clone())
        .then(() => pruneOldVersions(cache, request.url))
        .catch(() => { })
    );
  }
  return wantsRange ? rangeResponse(request, response) : response;
}

/* Remove older ?v=… copies of the same file so storage stays small. */
async function pruneOldVersions(cache, urlString) {
  const current = new URL(urlString);
  const keys = await cache.keys();
  await Promise.all(keys
    .filter(k => {
      const u = new URL(k.url);
      return u.pathname === current.pathname && u.search !== current.search;
    })
    .map(k => cache.delete(k)));
}

async function rangeResponse(request, response) {
  const match = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
  if (!match) return response;

  const buffer = await response.arrayBuffer();
  const size = buffer.byteLength;
  let start;
  let end;

  if (match[1] === '' && match[2] !== '') {          // suffix range: last N bytes
    start = Math.max(0, size - Number(match[2]));
    end = size - 1;
  } else {
    start = match[1] === '' ? 0 : Number(match[1]);
    end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
  }

  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }

  return new Response(buffer.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}
