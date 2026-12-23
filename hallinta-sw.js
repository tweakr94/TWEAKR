/* keeps the page itself on the phone, so it opens at once. The users and orders are always asked from the script. */
var C = "tweakr-b2489a576d", F = ["hallinta.html", "hallinta-180.png", "hallinta-192.png", "hallinta-512.png", "hallinta.webmanifest"];
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(F); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (x) { return x.indexOf("tweakr-") == 0 && x != C ? caches.delete(x) : 0; })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url), n = u.pathname.split("/").pop(); if (e.request.method != "GET" || u.origin != location.origin || F.indexOf(n) < 0) return;
  e.respondWith(caches.open(C).then(function (c) { return c.match(n).then(function (old) { var get = fetch(e.request, { cache: "no-cache" }).then(function (r) { if (r.ok) c.put(n, r.clone()); return r; }); if (old) { e.waitUntil(get.catch(function () {})); return old; } return get; }); }));
});
