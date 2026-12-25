// Bisco English Words · bonus durak oyunlarının ortak işleri (16 Aralık 2026).
// Kullanıcı: "bonus durak olarak uygulamaya ekleyelim, sırayla bir memory, bir radio ve bir balon şeklinde dağıtalım temalara".
// Oyunlar: eslestirme/, radyo/, balon/. Harita (dunya/index.html bonuslarKur) oyunu çerçevede açar: ?bolge=N&harita=dunya
// - BiscoBonus.harita     haritadan mı açıldı
// - BiscoBonus.don()      haritaya dön (çerçevedeyse haritaya haber verir, harita kendini yeniler; değilse ../dunya/ açılır)
// - BiscoBonus.kaydet(bolge, yildiz, puan)  bisco-words-ilerleme → dersler['<bölge>-7'] (ya da ?ders=N ile '<bölge>-N') (en iyi yıldız ve puan). Yıldızlar sayaca eklenir (karakterler.js kazanilan).
//   ?ders=3 (Bisco Radio): ayrıca yapboz parçası parca[bölge] (17 Aralık 2026).
// - Sayfadaki a.ikon-dugme[href="../dunya/"] (ev düğmesi) haritadan açılınca don() ile çalışır.
(function () {
  'use strict';
  var A = new URLSearchParams(location.search);
  var KAYIT = 'bisco-words-ilerleme', DERS = parseInt(A.get('ders'), 10) || 7;   // 16 Aralık 2026: Bisco Radio, Ders 3 durağı olarak ?ders=3 ile açılır → dersler['<bölge>-3']
  var harita = A.get('harita') === 'dunya';
  var cercevede = (function () { try { return window.parent !== window && parent.location.origin === location.origin; } catch (e) { return false; } })();
  function don() {
    if (harita && cercevede) { parent.postMessage({ bisco: 'harita' }, location.origin); return; }
    location.href = '../dunya/';
  }
  function kaydet(bolge, yildiz, puan) {
    try {
      var k = JSON.parse(localStorage.getItem(KAYIT)) || {};
      k.dersler = k.dersler || {};
      var an = bolge + '-' + DERS, eski = k.dersler[an] || {};
      k.dersler[an] = { yildiz: Math.max(yildiz || 0, eski.yildiz || 0), puan: Math.max(puan || 0, eski.puan || 0), son: new Date().toLocaleDateString('sv') };
      // 17 Aralık 2026, kullanıcı: "resimli sayfadaki ödülü konuşma durağına, konuşmadaki ödülü de radioya taşıyalım". Yapboz parçası artık Bisco Radio
      // (Ders 3 durağı) bitince kazanılır: parca[bölge] (önce telaffuz durağındaydı). Haritaya dönünce parça duraktan kalkıp yapboza oturur (dunya ypYenilikler).
      // Radio her bitişte en az 1 yıldız verir; bitirmek yeterli. parcaV: eski kayıt geçişi (ortak/yapboz.js) bu kaydı bir daha ellemesin.
      if (DERS === 3) { k.parca = k.parca || {}; if (!k.parca[bolge]) k.parca[bolge] = new Date().toLocaleDateString('sv'); k.parcaV = k.parcaV || 1; }
      localStorage.setItem(KAYIT, JSON.stringify(k));
    } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    var ev = document.querySelector('a.ikon-dugme[href="../dunya/"]');
    if (ev && harita) ev.addEventListener('click', function (e) { e.preventDefault(); don(); });
  });
  window.BiscoBonus = { harita: harita, don: don, kaydet: kaydet, DERS: DERS };
})();
