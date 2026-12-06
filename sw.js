// Offline support, and the receiving end of the Android share menu.
// Tabby AI keeps its model file in the browser's private file storage (not in these caches). The old engine's
// "webllm/…" caches (1.7.0 to 1.7.2) are cleared here: the new engine can't use them.
// Pages are served "cross-origin isolated" (the two headers below) so the AI can use several processor cores.
// Shares arrive as a POST to ./share (any number of tabs, no address-length limit). The worker
// keeps them in a local "inbox" cache and sends the app to ./?shared=1, which picks them up.
const CACHE = "tab-digest-web-v12";
const INBOX = "tab-digest-share-inbox";
const FILES = ["./", "index.html", "app.js", "theme.js", "style.css", "manifest.webmanifest", "icons/icon192.png", "icons/icon512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== INBOX).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// GitHub Pages can't send these headers itself, so the worker adds them to the app's pages.
function isolate(res) {
  if (!res || res.status === 0 || res.type === "opaqueredirect" || res.redirected) return res;
  const h = new Headers(res.headers);
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("Cross-Origin-Embedder-Policy", "require-corp");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

async function receiveShare(request) {
  try {
    const form = await request.formData();
    const str = (k) => String(form.get(k) || "").slice(0, 2000000); // plain text only, capped
    const item = { title: str("title").slice(0, 500), text: str("text"), url: str("url").slice(0, 4096), at: Date.now() };
    const inbox = await caches.open(INBOX);
    await inbox.put(new Request(`${self.registration.scope}inbox/${Date.now()}-${Math.random().toString(36).slice(2)}`), new Response(JSON.stringify(item), { headers: { "content-type": "application/json" } }));
  } catch (err) {
    console.error("share failed", err);
  }
  return Response.redirect(`${self.registration.scope}?shared=1`, 303);
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.method === "POST" && url.pathname.endsWith("/share")) { e.respondWith(receiveShare(e.request)); return; }
  if (e.request.method !== "GET") return;
  if (url.pathname.includes("/ai-libs/")) return; // big AI engine files: straight from the network (the browser caches them)
  // Network first, cached copy when offline. Any query string gets the cached page.
  const page = e.request.mode === "navigate";
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok && !url.search) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      if (!res.ok && e.request.mode === "navigate") return caches.match("index.html").then((r) => r || res);
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
      .then((res) => (page ? isolate(res) : res))
  );
});
