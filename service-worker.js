"use strict";

const CACHE_NAME = "ad-rentacar-offline-v3";
const PRECACHE_URLS = /*__PRECACHE_URLS__*/[];
const SCOPE_URL = new URL(self.registration.scope);
const OFFLINE_URL = new URL("offline.html", SCOPE_URL).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const batchSize = 4;
    for (let start = 0; start < PRECACHE_URLS.length; start += batchSize) {
      const batch = PRECACHE_URLS.slice(start, start + batchSize);
      await Promise.all(batch.map(async path => {
        const url = new URL(path, SCOPE_URL);
        const request = new Request(url.href, { cache: "reload", credentials: "same-origin" });
        const response = await fetch(request);
        if (!response.ok) throw new Error(`Offline cache failed for ${url.pathname}: ${response.status}`);
        await cache.put(url.href, response);
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter(name => name.startsWith("ad-rentacar-offline-") && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function rangedResponse(response, rangeHeader) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader || "");
  if (!match) return new Response(null, { status: 416, headers: { "Accept-Ranges": "bytes" } });

  const body = await response.arrayBuffer();
  const size = body.byteLength;
  const suffixLength = Number(match[2]);
  const start = match[1] ? Number(match[1]) : Math.max(0, size - suffixLength);
  const end = match[2] && match[1] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (!size || start >= size || start > end || (!match[1] && suffixLength <= 0)) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" }
    });
  }

  const chunk = body.slice(start, end + 1);
  const headers = new Headers(response.headers);
  headers.delete("Content-Encoding");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Length", String(chunk.byteLength));
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  return new Response(chunk, { status: 206, headers });
}

function navigationCacheKeys(url) {
  const pathname = decodeURIComponent(url.pathname);
  const withoutTrailingSlash = pathname.replace(/\/+$/, "");
  const hasFileExtension = /\.[^/]+$/.test(withoutTrailingSlash);
  const indexPath = hasFileExtension
    ? pathname
    : `${withoutTrailingSlash || ""}/index.html`;
  return [url.href, new URL(indexPath, url.origin).href];
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== SCOPE_URL.origin || !url.pathname.startsWith(SCOPE_URL.pathname)) return;

  const isNavigation = request.mode === "navigate";
  const rangeHeader = request.headers.get("range");
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (isNavigation) {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        for (const key of navigationCacheKeys(url)) {
          const cachedPage = await cache.match(key);
          if (cachedPage) return cachedPage;
        }
        return (await cache.match(OFFLINE_URL)) || Response.error();
      }
    }

    const cacheKey = new Request(url.href, { credentials: "same-origin" });
    const cached = await cache.match(cacheKey, { ignoreSearch: true });
    if (cached) return rangeHeader ? rangedResponse(cached, rangeHeader) : cached;

    try {
      const response = await fetch(request);
      if (response.ok && !rangeHeader) await cache.put(cacheKey, response.clone());
      return response;
    } catch {
      return new Response("This item is not available offline yet.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
  })());
});
