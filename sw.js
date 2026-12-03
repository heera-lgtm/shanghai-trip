// 홈 화면 앱용 서비스워커: 인터넷이 되면 항상 최신 파일, 안 되면 마지막으로 본 화면을 보여줌
const CACHE = 'shanghai-trip-v2';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('X-Trip-Key')) return; // 노션 중계 서버 요청은 저장해 두지 않고 그대로 보냄
  // 브라우저 임시 저장본(최대 10분)을 쓰지 않고 항상 서버에 최신인지 확인
  const sameOrigin = new URL(req.url).origin === location.origin;
  const net = sameOrigin ? fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-cache' }) : fetch(req);
  e.respondWith(
    net
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./')))
  );
});
