// Bisco English Words · reklam zamanı (22 Aralık 2026).
// Kullanıcı: uygulama tamamen ücretsiz, gelir reklamdan; reklamı kaldırmak 1,92 $ (tek seferlik). Kurallar (kullanıcı onayladı ve 2. maddeyi kendisi yazdı):
//  1. 3 durakta bir: temanın 3. durağından (Ders 2, anahtar) ve 6. durağından (bölge dersi, hediye kutusu) sonra. Yalnızca durak ilk kez bitince.
//  2. "İlk 2 temada reklam olmasın. Çocuk ve veli önce uygulamayı sevsin."
//  3. "İki reklam arasında en az 5 dakika geçsin." (süre dolmadıysa o reklam atlanır, sonraya kalmaz)
//  4. "Reklam ödül animasyonu bittikten sonra, haritaya dönerken çıksın. Ders, radyo ya da hediye kutusu hiç bölünmesin." (dunya/index.html, açılışın sonunda)
//  5. Pul hikâyesinin (10, 25, 50. pul) oynadığı dönüşte reklam çıkmaz; o reklam atlanır, sonraya kalmaz (22 Aralık 2026, dunya/index.html).
// Bu dosya yalnızca NE ZAMAN sorusunu yanıtlar; reklam ağı yok. Mağaza paketi (Capacitor) window.BiscoReklamAg = { goster: async () => true } tanımlar:
// reklam gösterilip kapanınca true, gösterilemediyse (internet yok, reklam gelmedi) false. Ağ tanımlı değilse (site, yerel) hiçbir şey olmaz.
// Ağın uyacağı kurallar (Google Play Aileler politikası; BiscoEnglish.md karar günlüğü, 22 Aralık 2026): kişiselleştirme yok, 5 sn sonra kapatılabilir.
// Kayıt: localStorage 'bisco-words-reklam' { son: son reklamın zamanı, kaldirildi: true }. kaldirildi satın almadan sonra BiscoReklam.kaldir() ile yazılır.
window.BiscoReklam = (function () {
  'use strict';
  const KURAL = { herDurak: 3, reklamsizTema: 2, araDakika: 5 }, ANAHTAR = 'bisco-words-reklam';
  const oku = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { return {}; } };
  const yaz = k => { try { localStorage.setItem(ANAHTAR, JSON.stringify(k)); } catch (e) {} };
  // bitenler: bu dönüşte ilk kez biten duraklar, [{ no: tema numarası, j: tema içindeki sıra (0–5) }]
  function vakti(bitenler, simdi) {
    const k = oku(), t = simdi || Date.now();
    if (k.kaldirildi || window.BISCO_GOSTERI) return false;
    if (!(bitenler || []).some(d => d.no > KURAL.reklamsizTema && (d.j + 1) % KURAL.herDurak === 0)) return false;
    const gecen = t - (k.son || 0);
    return gecen < 0 || gecen >= KURAL.araDakika * 60000;                       // gecen < 0: cihazın saati geri alınmış
  }
  async function belki(bitenler) {
    const ag = window.BiscoReklamAg;
    if (!ag || !vakti(bitenler)) return false;
    let oldu = false;
    try { oldu = await ag.goster(); } catch (e) {}                              // reklam hatası oyunu durdurmaz
    if (oldu) { const k = oku(); k.son = Date.now(); yaz(k); }
    return !!oldu;
  }
  const kaldir = () => { const k = oku(); k.kaldirildi = true; yaz(k); };
  return { KURAL, vakti, belki, kaldir, kaldirildi: () => !!oku().kaldirildi };
})();
