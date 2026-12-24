const CACHE_NAME='medshubh-v71';
const ASSETS=['./','./index.html','./OBG_ADVANCED_CLINICAL_V59.js','./OBG_ADVANCED_CLINICAL_V59.json','./MEDSHUBH_OBG_PEDIA_V64.js','./MEDSHUBH_OBG_PEDIA_PYT_MASTER.json','./OBG_PEDIA_MASTER_EXAM_BANK.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
