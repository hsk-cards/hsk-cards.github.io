// нужен только для кнопки «Установить / На главный экран»; карточки работают через интернет
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
