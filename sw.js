// FCLカレンダー入口：いつも最新のページを取りに行く（電波がない時だけ前回の分を使う）
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: "no-store" }).then(res => {
      if (res.ok) { const c = res.clone(); caches.open("fcl-v1").then(k => k.put(r, c)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || Response.error()))
  );
});
