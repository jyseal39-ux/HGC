/* 오늘의 문장 — 홈 화면 설치용 최소 서비스 워커 (2027-01-01)
   · 아무것도 캐시하지 않습니다. (항상 네트워크에서 최신 index.html을 받아 자동 업데이트 유지)
   · Android Chrome의 [홈 화면에 앱 설치] 버튼(beforeinstallprompt) 조건만 채워 줍니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 네트워크 그대로 사용 */ });
