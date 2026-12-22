const CACHE='nur-al-qiraa-v7-oman-audio';
const LETTER_AUDIO=Array.from({length:28},(_,index)=>`./audio/letters/${String(index+1).padStart(2,'0')}.mp3`);
const ASSETS=['./','./index.html','./styles.css','./app.js?v=oman-audio-20261222','./manifest.json','./assets/icon.svg','./assets/quran-moon.webp','./assets/quran-light.webp','./assets/quran-flowers.webp','./assets/Дружелюбный ИИ-помощник Муин.png','./audio/alphabet-preview.mp3',...LETTER_AUDIO];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response;}).catch(()=>caches.match('./index.html'))));});
