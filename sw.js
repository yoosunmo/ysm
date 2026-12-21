// 폰 홈 화면에 앱처럼 설치되게 하는 최소 장치. 아무것도 저장(캐시)하지 않고 매번 새로 받는다 — 매일 바뀌는 자료가 묵지 않게.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
