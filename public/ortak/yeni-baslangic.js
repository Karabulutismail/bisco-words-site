// Bisco English Words · her açılışta ilk kullanıcı gibi başla (2 Aralık 2026, deneme dönemi).
// Kullanıcı: "ben ilk kullanıcı gibi girmek ve görmek isterim. kaldığım yerden devam etmek istemiyorum şimdilik düzeltmeleri görmek için,
// en son paketlemeden önce, 'kaldığım yerden devam et' kuralını devreye sokarız".
// Yalnızca açılış sayfası (index.html) yükler; muzik.js'ten ÖNCE gelmeli (ses ve müzik ayarını yüklenirken okur).
// window.BISCO_HER_ACILISTA_YENI (ortak/gelistirme.js) true iken: uygulamaya dışarıdan girilince (link, yeni sekme, yenileme) bu uygulamanın
// kayıtları silinir: ilerleme, yıldız, pul, harita konumu, yazılış ve ana dil seçimi, izlenen video, ses ve müzik ayarı. Okuma sorusu, video,
// rehber eli ilk kullanıcıdaki gibi yeniden çıkar. Haritadan ya da dersten açılış sayfasına dönülünce silinmez (oturum içinde ilerleme kalır).
// Geliştirme kopyasında false (bilgisayardaki deneme kaydı korunur). 12 Aralık 2026'dan beri yayında da false (kullanıcı: "tanıtım ayarlarında
// her açılışta yeniyi kapat"); github-yayini.ps1 -HerAcilistaYeni ile yeniden açılır.
// Adrese ?yeni eklenirse bayraktan bağımsız olarak bir kez sıfırlanır (yerelde denemek için).
// !!! PAKETLEMEDEN VE MAĞAZA SÜRÜMÜNDEN ÖNCE false: "kaldığım yerden devam et" kuralı geçerli olacak !!!
(function () {
  var ANAHTARLAR = ['bisco-words-ilerleme', 'bisco-words-dunya', 'bisco-words-hikaye', 'bisco-words-harita', 'bisco-words-karakter', 'bisco-muzik', 'bisco-ses', 'bisco-ezgi', 'bisco-words-yarim'];
  var zorla = /[?&]yeni(=|&|$)/.test(location.search);
  try {
    var sil = false;
    if (window.BISCO_HER_ACILISTA_YENI || zorla) {
      var gezinme = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      var kok = location.href.split(/[?#]/)[0].replace(/[^\/]*$/, '');         // uygulamanın kök adresi (index.html'in klasörü)
      var icerden = document.referrer && document.referrer.indexOf(kok) === 0 && document.referrer.split(/[?#]/)[0] !== location.href.split(/[?#]/)[0];
      // geri tuşuyla dönüş ya da haritadan / dersten açılışa dönüş: oturum sürüyor, silinmez
      sil = zorla || !((gezinme && gezinme.type === 'back_forward') || icerden);
    }
    if (sil) { ANAHTARLAR.forEach(function (a) { localStorage.removeItem(a); }); window.BISCO_YENI_BASLADI = true; }
    // dolu başlangıç (11 Aralık 2026, GitHub tanıtımı; ortak/gelistirme.js BISCO_DOLU_BASLANGIC): 100 bölge bitmiş, bütün yapbozlar ve pul defteri dolu,
    // 51 karakter açık. Okuma sorusu ve ana dil seçimi yine sorulur (mod ve anaDil yazılmaz); giriş videosu yine oynar (izlenme kaydı yazılmaz).
    // Kayıt biçimi gösteri modundakiyle aynı (ortak/gosteri.js "baştan").
    // 12 Aralık 2026, kullanıcı: "tanıtım ayarlarında her açılışta yeniyi kapat". Dolu başlangıç eskiden yalnızca silmeden sonra kuruluyordu;
    // artık ilerleme kaydı olmayan ilk girişte bir kez kurulur, sonra çocuğun kaydı ve seçimleri (dil, kol, izlenen video) korunur.
    if (window.BISCO_DOLU_BASLANGIC && !localStorage.getItem('bisco-words-ilerleme')) {
      var t = new Date().toLocaleDateString('sv'), k = { tamSurum: true, sayfalar: {}, sayfaGor: {}, dersler: {}, konus: {}, parca: {}, parcaV: 1 };
      for (var b = 1; b <= 100; b++) {
        k.sayfalar[b] = t; k.sayfaGor[b] = t; k.parca[b] = t;
        for (var d = 1; d <= 4; d++) k.dersler[b + '-' + d] = { yildiz: 3, son: t };
        k.konus[b] = { t: t, n: 10, atla: false, mik: true, tani: 10 };
      }
      localStorage.setItem('bisco-words-ilerleme', JSON.stringify(k));
      // karakterler (ortak/karakterler.js sırası): 10 aile + 41 arkadaş; 1200 yıldızın 1000'i harcanmış sayılır, 200 kalır
      // 17 Aralık 2026: altın BiscoKid (oyunun son ödülü) hazır kazanılmış başlar; kullanıcı: "Hazır kazanılmış olsun" (kutudan çıkmaz, eşlikçi normal Kid kalır)
      localStorage.setItem('bisco-words-karakter', JSON.stringify({ altin: ['biscokid'], acik: ['biscokid', 'biscocousin', 'biscomom', 'biscodad', 'biscosister', 'biscobrother', 'biscouncle', 'biscoaunt', 'biscograndma', 'biscograndpa',
        'cook', 'astronaut', 'doctor', 'firefighter', 'farmer', 'pilot', 'police-officer', 'builder', 'scientist', 'vet', 'teacher', 'painter', 'baker', 'singer',
        'flower', 'star', 'heart', 'sun', 'moon', 'cloud', 'snowflake', 'apple', 'shell', 'cupcake', 'bear', 'cat', 'dog', 'rabbit', 'owl', 'turtle',
        'bee', 'butterfly', 'penguin', 'octopus', 'hero', 'robot', 'dragon', 'alien', 'snowman', 'king', 'queen'] }));
    }
  } catch (e) {}
})();
