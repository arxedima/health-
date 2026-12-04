const CACHE='iris-app-shell-v91-review2';
const ROOT='/health-/';
const APP_SHELL=[
 '/health-/',
 '/health-/app-icon-large-192.png?v=23',
 '/health-/manifest.webmanifest?v=iris46-icon23',
 '/health-/app-icon-large.png?v=23',
 '/health-/apple-touch-icon-large.png?v=23',
 '/health-/styles.css?v=iris46',
 '/health-/journal.css?v=iris46',
 '/health-/next.css?v=iris46',
 '/health-/polish-v47.css?v=iris48',
 '/health-/iris-plans.css?v=iris91-plans',
 '/health-/iris-editorial.css?v=iris61',
 '/health-/iris-obsidian.css?v=iris75',
 '/health-/iris-data.js?v=iris46',
 '/health-/iris-motion.js?v=iris76',
 '/health-/iris-engine.js?v=iris91-idle',
 '/health-/iris-v11.js?v=iris46',
 '/health-/iris-v24.js?v=iris60',
 '/health-/iris-journal.js?v=iris56',
 '/health-/iris-extras.js?v=iris46',
 '/health-/iris-next.js?v=iris48',
 '/health-/iris-plans.js?v=iris91-plans2',
 '/health-/iris-editorial.js?v=iris73',
];
const shellPaths=new Set(APP_SHELL);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(key=>key.startsWith('iris-')&&key!==CACHE).map(key=>caches.delete(key))
 )).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 const navigation=request.mode==='navigate'&&(url.pathname===ROOT||url.pathname===ROOT+'index.html');
 if(!navigation&&!shellPaths.has(url.pathname+url.search))return;
 event.respondWith(fetch(request).catch(async error=>{
  const cache=await caches.open(CACHE);
  const saved=await cache.match(navigation?ROOT:request);
  if(saved)return saved;
  throw error;
 }));
});
