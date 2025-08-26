self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open('break-timer-steampunk-v1').then(c=>c.addAll([
    './index.html','./manifest.json','./service-worker.js',
    './assets/bg-steampunk.jpg',
    './icons/icon-120.png','./icons/icon-152.png','./icons/icon-167.png',
    './icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'
  ])));
});
self.addEventListener('fetch', (e)=>{
  e.respondWith(caches.match(e.request).then(r=>r || fetch(e.request)));
});


function openSMS(toRaw, body){
  const ua = navigator.userAgent || "";
  const isiOS = /iPad|iPhone|iPod/.test(ua);

  const recipients = String(toRaw || "")
    .split(/[\s,;]+/)
    .map(s => s.replace(/[^\d+]/g, ""))
    .filter(Boolean);

  const joiner = isiOS ? "," : ";";
  const addr = recipients.join(joiner);
  const msg = encodeURIComponent(body || "");

  const url = isiOS ? `sms:${addr}&body=${msg}` : `sms:${addr}?body=${msg}`;
  window.location.href = url;
}
