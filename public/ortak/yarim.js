// Bisco English Words · yarım bırakılan ders (22 Aralık 2026).
// Üç botla oyun denemesi: ders yarıda bırakılınca (ev düğmesi, uygulamanın kapanması) baştan başlıyordu. Kullanıcı: "Üçünü de ekle" → kaldığı sorudan sürer.
// - Her soru ekrana gelirken dersin o anki hali yazılır; ders yeniden açılınca aynı sorudan, aynı yıldızlarla sürer. Ders bitince kayıt silinir.
// - Kullananlar: ders/index.html (Ders 1, Ders 2, bölge dersi ve cümle bölümü) ve radyo/index.html (Bisco Radio, tekrar radyosu).
// - Anahtar: '<bölge>-<ders>-<kol>' (radyoda kol yok). En çok 6 yarım ders tutulur, en eskisi düşer.
// - Yazılanlar yalnızca oyunun durumudur (kelime anahtarları ve sayılar); cihazda kalır. İlerleme kaydına (bisco-words-ilerleme) dokunmaz.
// - Gösteri modunda (?gosteri), otomatik sınamada (?hizli) ve sabit sıralı kayıtlarda (?tohum) kapalıdır.
window.BiscoYarim = (function () {
  'use strict';
  const ANAHTAR = 'bisco-words-yarim', EN_COK = 6;
  const kapali = window.BISCO_GOSTERI || /[?&](hizli|gosteri|tohum)(=|&|$)/.test(location.search);
  const hepsi = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } };
  const sakla = h => { try { if (Object.keys(h).length) localStorage.setItem(ANAHTAR, JSON.stringify(h)); else localStorage.removeItem(ANAHTAR); } catch (e) {} };
  function yaz(an, durum) {
    if (kapali) return;
    const h = hepsi(); h[an] = Object.assign({ t: Date.now() }, durum);
    Object.keys(h).sort((a, b) => (h[b].t || 0) - (h[a].t || 0)).slice(EN_COK).forEach(a => { delete h[a]; });
    sakla(h);
  }
  const oku = an => (kapali ? null : hepsi()[an] || null);
  function sil(an) { if (kapali) return; const h = hepsi(); if (an in h) { delete h[an]; sakla(h); } }
  return { yaz, oku, sil };
})();
