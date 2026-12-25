// Bisco English Words · geliştirme ayarı (29 Kasım 2026).
// Kullanıcı: "şimdilik benim ilerideki sayfa ve etkinlikleri görmem için kilitleri kaldır, tüm alıştırmaları tek tek yapmak istemiyorum ileriyi görmek için,
// uygulamayı oluştururken ya da gite işlerken tekrar kilitlersin."
// true iken: haritada ve ders sayfasında bütün duraklar ve 50 bölge açık, ücretsiz sürüm sınırı yok, (2 Aralık 2026'dan beri sesli sayfanın ileri düğmesi kilitsizde de ancak 10 nokta dinlenince çıkar),
// albümdeki bütün sesli sayfalar açılır, karakter odasındaki 51 karakter açık görünür (4 Aralık 2026; kullanıcı: "paketlemeden önce kilitleriz unutma"). İlerleme yine kaydedilir (yıldız, pul, görülen sayfa).
// !!! YAYINDAN, PAKETTEN (paketle.ps1) VE GIT COMMIT'İNDEN ÖNCE false YAPILACAK !!!
window.BISCO_KILITSIZ = false;
// 2 Aralık 2026: her açılışta ilk kullanıcı gibi başla (ortak/yeni-baslangic.js). Geliştirme kopyasında false. 12 Aralık 2026'dan beri yayında da false
// (kullanıcı: "tanıtım ayarlarında her açılışta yeniyi kapat"); github-yayini.ps1 -HerAcilistaYeni ile true yapar.
// !!! PAKETLEMEDEN ÖNCE false: kaldığı yerden devam etme kuralı geçerli olacak !!!
window.BISCO_HER_ACILISTA_YENI = false;
// 11 Aralık 2026, kullanıcı: "oyun ayarlarını da tüm puzzle, pul defteri tamamlanmış, ve karakterleri açılmış olarak başlatalım" (GitHub yayını, tanıtım için).
// true iken ilerleme kaydı olmayan ilk girişte (ortak/yeni-baslangic.js; 12 Aralık 2026'ya kadar her yeni başlangıçta) 100 bölge bitmiş yazılır: pullar, 3 yıldızlı dersler, yapboz parçaları, tam sürüm; 51 karakter açık.
// Geliştirme kopyasında false; github-yayini.ps1 yayın kopyasında true yapar (-BosBaslangic ile false). !!! PAKETLEMEDEN ÖNCE false !!!
window.BISCO_DOLU_BASLANGIC = false;
