/* 최소 서비스 워커 (올인원 여행 도우미)
   · 아무것도 캐시하지 않습니다. (항상 네트워크에서 최신 index.html을 받아 자동 최신판 유지)
   · Android Chrome의 [홈 화면에 앱 설치] 조건만 채워 줍니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 네트워크 그대로 사용 */ });
