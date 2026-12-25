// Bisco English Words · karakter odası (4 Aralık 2026; 17 Aralık 2026'dan beri kumbarasız).
// 4 Aralık 2026, kullanıcı: "Toplam 50 tane karakterimiz olacak, her 20 ya da 25 Yıldız ile bir karakter kilidi açılabilecek. Karakterlere yine haritadaki bir buton ile
// ulaşılabilecek açılmayan karakterler kilitli ve silik görünecek kilidi açılanlar renklenecek. En başta olacak biskokit karakteri ve onda kilit olmayacak." Sonra: "20 yıldız".
// 17 Aralık 2026, kullanıcı: "1.derste 3 yıldızı toplarsa da bir karakter açılsın. böylece her durağı bir ödüle bağlamış oluruz" ve "Kumbara kalksın".
// - Yıldız kumbarası (20 yıldızla karakter satın alma) kalktı; yıldızlar yalnızca başarı göstergesi (üst çubuktaki sayı = kazanılan bütün yıldızlar).
//   Eski kumbara: karakterler.js.20261217-kumbara.eski
// - Her temanın bir karakteri var: tema N, odadaki sırayla N. kilitli karakter (BiscoKid hariç: Cousin, Mom, Dad … ; 50 karakter = BiscoWorld 1'in 50 teması).
//   51–100. temalarda aynı sırayla karakterlerin altın hali (kayıt: altin; odada altın parayla seçilen görünüm: altinda). Altın görünüm: duruşta gerçek altın resim (gorseller/altin-karakterler, 17 Aralık 2026 akşamı), pozlarda CSS filtresi; parıltı kodla.
// - Ders 1 3 yıldızla bitince ders sayfası karakter[tema] yazar (ders/index.html bitis). Harita dönüşte karakteri Ders 1 durağının üstündeki gölgeden çıkarır,
//   renklendirir, ortada kendi hareketini yaptırır ve karakter düğmesine indirir (karsila); karakter o an açılır (kayıt: acik).
// - Eski kayıtlar: Ders 1'i (bu özellikten önce) 3 yıldızla bitmiş temaların karakterleri açık sayılır (uçuşsuz); kumbarayla açılmışlar (acik) açık kalır.
// - 17 Aralık 2026 (kullanıcı onayı): eşik 2 yıldız (ESIK). 3 yıldız karaktere yıldız parıltısı katar (parlakTema, parlat; kayıt pt = gösterilmiş temalar).
// - Kayıt: localStorage 'bisco-words-karakter' = { acik: ['biscokid', …], secili }. BiscoKid hep açık.
// - 17 Aralık 2026 gece, kullanıcı: "oyuna girer girmez hediye paketiyle biscokid'in normal hali açılsın ve verilsin, sonra kazandıkça açılır,
//   altın kid 100 tema bitince verilecek". Haritaya ilk girişte (pul hikâyesinden sonra, okuma sorusundan önce) BiscoKid hediye kutusundan çıkar
//   (kidVer → karsila). Kayıt: kv = 0 bekliyor, tarih verildi, 'eski' = bu özellikten önce haritaya girmiş oyuncu (kutu oynamaz, ilerleme aynı).
//   BiscoKid kodda yine hep açık; kutu "verilme" anıdır. Gösteri modunda oynamaz.
// - Kadro: 10 aile karakteri (BiscoGrandma ve BiscoGrandpa dahil) + 41 bisküvi arkadaş. Arkadaşların adı aynı zamanda öğrettiğimiz kelime (ses: kelime arşivi); resimleri Flow'da
//   üretilir (gorseller/arkadaslar/<anahtar>.webp). Resmi henüz olmayan karakter soru işaretli gölge olarak görünür ve açılamaz.
//   İstemler: ARŞİVLER\KARAKTERLER\Arkadaşlar\Arkadaş karakterler listesi.csv
window.BiscoKarakter = (function () {
  'use strict';
  const KAYIT = 'bisco-words-karakter', DERS_KAYIT = 'bisco-words-ilerleme';
  // [anahtar, görünen ad, kelime (ses)]; aile resimleri eski uygulamanın karakter klasöründe, arkadaşlar gorseller/arkadaslar
  const AILE = [['biscokid', 'BiscoKid', ''], ['biscocousin', 'BiscoCousin', 'cousin'], ['biscomom', 'BiscoMom', 'mom'], ['biscodad', 'BiscoDad', 'dad'],
    ['biscosister', 'BiscoSister', 'sister'], ['biscobrother', 'BiscoBrother', 'brother'], ['biscouncle', 'BiscoUncle', 'uncle'], ['biscoaunt', 'BiscoAunt', 'aunt'],
    // 4 Aralık 2026, kullanıcı: "5 kişilik çekirdek ailemiz var + 3 kişilik yan aile ile 8 oldu + grandpa ve grandma ile 10 oldu. grandpa ve grandma olsun mutlaka"
    ['biscograndma', 'BiscoGrandma', 'grandma'], ['biscograndpa', 'BiscoGrandpa', 'grandpa']];
  // 4 Aralık 2026, kullanıcı: "biscodoctor biscoteacher gibi mesleklerden de üretelim", sonra "biscochef, biscodoctor, biscotroaut gibi isimler bulalım".
  // Görünen ad Bisco ile kurulur (çoğu Bisco + meslek, uyanlarda kaynaştırma: Biscopus; 18 Aralık 2026: Biscientist yerine BiscoScientist; 5 Aralık 2026: Biscotronaut yerine BiscoAstronaut). Söylenen ses kelimenin kendisi (anahtar: doctor).
  // Kullanıcı: "biscoflower çiçek şeklinde bisco karakteri mesela", "böyle beyin fırtınası yap", "biscohero"; sonra "önerdiğin 42 ile devam et".
  // Kadro (ARŞİVLER\KARAKTERLER\Arkadaşlar\Beyin fırtınası - Bisco arkadaş adları.md): 14 meslek, 10 kurabiye kalıbı biçimi, 10 hayvan biçimi,
  // 8 hayal ve macera. Biçim karakterlerinde gövdenin kendisi o biçimde bisküvidir. Üçüncü öğe söylenen kelimedir (yoksa anahtar). 5 Aralık 2026: hero kelimesi 90 Hero Tales'e girdi, BiscoHero artık "hero" der (kullanıcı: "bisco hero karakterine tıklayınca da o hero sesi çalsın"); hero aynı gün 87. temaya taşındı. BiscoChef "chef" der (cook mesleği chef oldu; resim anahtarı cook kaldı).
  const ARKADAS = [['cook', 'BiscoChef', 'chef'], ['astronaut', 'BiscoAstronaut'], ['doctor', 'BiscoDoctor'], ['firefighter', 'BiscoFirefighter'], ['farmer', 'BiscoFarmer'],
    ['pilot', 'BiscoPilot'], ['police-officer', 'BiscoPolice'], ['builder', 'BiscoBuilder'], ['scientist', 'BiscoScientist'], ['vet', 'BiscoVet'],
    ['teacher', 'BiscoTeacher'], ['painter', 'BiscoPainter'], ['baker', 'BiscoBaker'], ['singer', 'BiscoSinger'],
    ['flower', 'BiscoFlower'], ['star', 'BiscoStar'], ['heart', 'BiscoHeart'], ['sun', 'BiscoSun'], ['moon', 'BiscoMoon'], ['cloud', 'BiscoCloud'],
    ['snowflake', 'BiscoSnowflake'], ['apple', 'BiscoApple'], ['shell', 'BiscoShell'], ['cupcake', 'BiscoCupcake'],
    ['bear', 'BiscoBear'], ['cat', 'BiscoCat'], ['dog', 'BiscoDog'], ['rabbit', 'BiscoRabbit'], ['owl', 'BiscoOwl'], ['turtle', 'BiscoTurtle'],
    ['bee', 'BiscoBee'], ['butterfly', 'BiscoButterfly'], ['penguin', 'BiscoPenguin'], ['octopus', 'Biscopus'],
    ['hero', 'BiscoHero'], ['robot', 'BiscoRobot'], ['dragon', 'BiscoDragon'], ['alien', 'BiscoAlien'], ['snowman', 'BiscoSnowman'],
    ['king', 'BiscoKing'], ['queen', 'BiscoQueen']];
  // 4 Aralık 2026, kullanıcı: "uzay gemisi gibi bir karakter olmaz bence" → BiscoRocket çıktı. Kadro: 10 aile + 41 arkadaş.
  // 12 Aralık 2026: varsayılan aile klasörü bu dosyanın yerinden bulunur (kur() çağrılmadan önce çizilen resimler yayında 404 veriyordu);
  // github-yayini.ps1 yayında bu satırı BURASI + 'app/karakter/' yapar
  const BURASI = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/karakterler\.js.*$/, '');
  let KAR_KOK = BURASI + 'app/karakter/', ARK_KOK = '../gorseller/arkadaslar/';
  const LISTE = AILE.map(([k, ad, ses]) => ({ k, ad, ses, aile: true })).concat(ARKADAS.map(([k, ad, ses]) => ({ k, ad, ses: ses == null ? k : ses, aile: false })));
  const resim = c => c.aile ? KAR_KOK + c.k + '.png' : ARK_KOK + c.k + '.webp';
  // 17 Aralık 2026 (kullanıcı onayı: "Evet, gönder"): altın hallerin gerçek resmi (Flow, saydam; gorseller/altin-karakterler/<anahtar>.webp). Önce CSS filtresiyle boyanıyordu.
  // Resim yüklenmezse normal resim altın filtreyle gösterilir (.ag-yok). Pozlarda filtre sürer (karakter-hareket.js).
  const altinResim = c => BURASI + 'gorseller/altin-karakterler/' + c.k + '.webp';
  const AG_PARLA = 'drop-shadow(0 0 6px rgba(255,214,70,.95))';
  // 13 Aralık 2026: seçilen karakterin özel hareketi (ortak/karakter-ozel.js); sayfalar ayrıca yüklemesin diye buradan eklenir
  if (!window.BiscoOzel && BURASI && !document.querySelector('script[src*="karakter-ozel.js"]')) { const s = document.createElement('script'); s.src = BURASI + 'ortak/karakter-ozel.js'; document.head.appendChild(s); }

  // ---- tema → karakter (17 Aralık 2026) ----
  // 17 Aralık 2026, kullanıcı: "o zaman 51-100 için de aynı karakterlerin parlayan altın hallerini kazansın": tema 50+N → SIRA[N − 1]'in altın hali.
  // Altın hal kazanılınca (normal hali kapalıysa) normal hali de açılır. BiscoKid'in altın hali yok.
  const SIRA = LISTE.filter(c => c.k !== 'biscokid');                              // tema N → SIRA[N − 1] (1–50), tema 50+N → altın hali
  const temaKarakteri = no => no >= 1 && no <= SIRA.length * 2 ? SIRA[(no - 1) % SIRA.length] : null;
  const temaAltin = no => no > SIRA.length && no <= SIRA.length * 2;
  const karakterTemasi = k => { const i = SIRA.findIndex(c => c.k === k); return i < 0 ? 0 : i + 1; };
  const altinTemasi = k => { const n = karakterTemasi(k); return n ? n + SIRA.length : 0; };
  // 17 Aralık 2026, kullanıcı: "en sona biscokid altın koy 51 tane altın olsun. oyunu tamamlayınca son adımı da geçince o açılsın".
  // Altın BiscoKid oyunun son ödülü: temaya bağlı değil; 100 temanın hepsinin son adımı (bölge dersi, pul) geçilince haritada hediye kutusundan çıkar
  // (dunya/index.html kidAltinYenilik → karsila('biscokid', null, true); kayıt: altin listesinde 'biscokid'). Odada altın bölümün en sonunda (51. kart).
  const ALTIN_SIRA = SIRA.concat(LISTE.filter(c => c.k === 'biscokid'));

  // 9 Aralık 2026: BiscoDancer yerine BiscoBaker geldi (dancer kelimesi baker oldu). Eski kayıttaki açık 'dancer' baker sayılır.
  const ESKI_ANAHTAR = { dancer: 'baker' };
  function oku() { try { const k = JSON.parse(localStorage.getItem(KAYIT)) || {}; if (!Array.isArray(k.acik)) k.acik = []; k.acik = [...new Set(k.acik.map(a => ESKI_ANAHTAR[a] || a))]; if (ESKI_ANAHTAR[k.secili]) k.secili = ESKI_ANAHTAR[k.secili]; if (!k.acik.includes('biscokid')) k.acik.unshift('biscokid'); return k; } catch (e) { return { acik: ['biscokid'] }; } }
  function yaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function dersOku() { try { return JSON.parse(localStorage.getItem(DERS_KAYIT)) || {}; } catch (e) { return {}; } }
  function kazanilan() { let y = 0; Object.values(dersOku().dersler || {}).forEach(v => y += v.yildiz || 0); return y; }
  // karakter kazanıldı mı (ve haritada uçuşu görüldü mü): odada açık (acik) ya da bu özellikten önce Ders 1'i ESIK yıldızla bitmiş temanın karakteri
  // bu özellikten önce Ders 1'i ESIK yıldızla bitmiş tema (uçuşsuz açık sayılır); karakter[no] varsa uçuşu bekleniyor (yeniler)
  // 17 Aralık 2026, kullanıcı onayı ("İkisini de yap"): karakter 3 yerine 2 yıldızla açılır (pul kuralıyla aynı eşik). 3 yıldız karaktere "yıldız parıltısı" katar.
  const ESIK = 2;
  const eskiUcYildiz = (no, d) => { const r = (d.dersler || {})[no + '-1']; return !!(r && r.yildiz >= ESIK && !(d.karakter || {})[no]); };
  // ---- yıldız parıltısı (17 Aralık 2026) ----
  // Ders 1 3 yıldızla bitmiş temanın ödülü (normal ya da 51–100'de altın hal) parıltılıdır: odada kartın resminden ışık geçer, köşede küçük yıldız.
  // Altın halden ayrı ve sade: renk değişmez, haritada ve derste eşlikçi aynı kalır. Kayıt tutulmaz; Ders 1'in yıldızına bakılır.
  // pt (karakter kaydı): parıltısı haritada gösterilmiş temalar. İlk açılışta (pt yokken) o an 3 yıldızlı temalar görülmüş sayılır (eski kayıt: gösteri oynamaz).
  const parlakTema = (no, d) => { const r = ((d || dersOku()).dersler || {})[no + '-1']; return !!(r && r.yildiz >= 3); };
  (function ptGecis() {
    try { const kay = JSON.parse(localStorage.getItem(KAYIT) || 'null') || {}; if (Array.isArray(kay.pt)) return;
      const d = dersOku(); kay.pt = Object.keys(d.dersler || {}).filter(a => /-1$/.test(a) && (d.dersler[a].yildiz || 0) >= 3).map(a => parseInt(a, 10)).filter(Boolean);
      if (!Array.isArray(kay.acik)) kay.acik = ['biscokid']; localStorage.setItem(KAYIT, JSON.stringify(kay)); } catch (e) {}
  })();
  // BiscoKid hediyesi (17 Aralık 2026 gece): kv kayıtta yoksa bir kez karar verilir. Harita kaydı varsa oyuncu haritaya daha önce girmiştir (eski kayıt:
  // kutu oynamaz); yoksa ilk giriş: kutu bekler (dolu başlangıçlı tanıtımda da harita kaydı yoktur, kutu oynar).
  (function kvGecis() {
    try { const kay = JSON.parse(localStorage.getItem(KAYIT) || 'null') || {}; if ('kv' in kay) return;
      kay.kv = localStorage.getItem('bisco-words-dunya') ? 'eski' : 0;
      if (!Array.isArray(kay.acik)) kay.acik = ['biscokid']; localStorage.setItem(KAYIT, JSON.stringify(kay)); } catch (e) {}
  })();
  function altinKazanildi(k, d, kay) {
    kay = kay || oku(); if (!Array.isArray(kay.altin)) kay.altin = [];
    if (kay.altin.includes(k)) return true;
    const no = altinTemasi(k); return !!no && eskiUcYildiz(no, d || dersOku());
  }
  function kazanildi(k, d, kay) {
    kay = kay || oku(); if (k === 'biscokid' || kay.acik.includes(k)) return true;
    const no = karakterTemasi(k); if (!no) return false;
    d = d || dersOku();
    return eskiUcYildiz(no, d) || altinKazanildi(k, d, kay);                       // altın hali kazanılmışsa normal hali de açık
  }
  // temanın ödülü (normal ya da altın hal) kazanıldı mı (haritadaki gölge buna bakar)
  const temaKazanildi = (no, d) => { const c = temaKarakteri(no); return !c || (temaAltin(no) ? altinKazanildi(c.k, d) : kazanildi(c.k, d)); };
  // Ders 1'i 3 yıldızla biten ama ödülü haritada henüz karşılanmamış temalar (küçükten büyüğe)
  function yeniler() {
    const d = dersOku(), kay = oku(), altin = kay.altin || [];
    return Object.keys(d.karakter || {}).map(Number).filter(no => { const c = temaKarakteri(no); return c && !(temaAltin(no) ? altin : kay.acik).includes(c.k); }).sort((a, b) => a - b);
  }
  // 4 Aralık 2026, kullanıcı: "şu anda karakterleri kullanıma aç ki ben görebileyim, paketlemeden önce kilitleriz unutma."
  // Geliştirme anahtarı (ortak/gelistirme.js BISCO_KILITSIZ) açıkken bütün karakterler açık görünür; kayıt değişmez. Kilidi geliştirmede denemek için: ?kilitli
  // !!! PAKETLEMEDEN ÖNCE BISCO_KILITSIZ = false: karakter kilitleri de geri gelir !!!  Gösteri modunda (ortak/gosteri.js) anahtara bakılmaz.
  const kilitsiz = () => !!window.BISCO_KILITSIZ && !window.BISCO_GOSTERI && !/[?&]kilitli(?:[=&]|$)/.test(location.search);
  const acikMi = k => kilitsiz() || kazanildi(k);
  const altinAcikMi = k => (k === 'biscokid' || !!karakterTemasi(k)) && (kilitsiz() || altinKazanildi(k));   // altın BiscoKid: altin listesinde ise (oyun bitince)
  const altindaMi = k => (oku().altinda || []).includes(k) && altinAcikMi(k);
  // oyun bitti: 100 temanın hepsinin son adımı (bölge dersi; pul = ders kaydında sayfalar[no]) geçildi → altın BiscoKid haritada kutudan çıkmayı bekler
  const oyunBitti = d => { const s = (d || dersOku()).sayfalar || {}; for (let no = 1; no <= SIRA.length * 2; no++) if (!s[no]) return false; return true; };
  const kidAltinBekliyor = () => oyunBitti() && !altinKazanildi('biscokid');          // altın görünümde mi (odada seçilen görünüm)
  // ilk girişte BiscoKid hediye kutusundan verilecek mi (kv === 0; gösteri modunda hayır)
  const kidHediyeBekliyor = () => !window.BISCO_GOSTERI && oku().kv === 0;
  // 5 Aralık 2026, kullanıcı: "yıldız ile açılan ve seçilen karakter eşlik edecek harita adımlarında ve oyun içi animasyon feedbacklerde (sesli değil)".
  // Eşlikçi: odada açık bir karaktere dokununca seçilir; yeni açılan karakter kendiliğinden seçilir (gösteri modunda değil: orada hep BiscoKid yürür,
  // 15 Aralık 2026 kullanıcı: "biscokid tekrar seçilsin ve oyuna onunla devam edilsin hep"). Kayıt: secili. Haritada yürür, derste sessiz hareketlerle tepki verir.
  const secili = () => { const s = oku().secili; return s && acikMi(s) ? s : 'biscokid'; };
  // altin: true/false verilirse karakterin görünümü (altın / normal) de kaydedilir; altın seçilince altin listesine de yazılır (ders sayfası oradan okur)
  function seciliYap(k, altin) {
    const kay = oku(); kay.altinda = Array.isArray(kay.altinda) ? kay.altinda : []; kay.altin = Array.isArray(kay.altin) ? kay.altin : [];
    const eskiS = kay.secili, eskiA = kay.altinda.includes(k);
    kay.secili = k;
    if (altin === true) { if (!eskiA) kay.altinda.push(k); if (!kay.altin.includes(k) && altinKazanildi(k)) kay.altin.push(k); }
    if (altin === false && eskiA) kay.altinda = kay.altinda.filter(x => x !== k);
    if (eskiS === k && (altin == null || altin === eskiA)) return;
    yaz(kay);
    if (window.BiscoHareket && BiscoHareket.altinYenile) BiscoHareket.altinYenile();
    if (typeof window.kidAvatarYenile === 'function') try { window.kidAvatarYenile(); } catch (e) {}   // haritadaki yürüyen karakter hemen değişir
    guncelle();
  }

  // ---- çizimler ----
  const YILDIZ_YOL = 'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z';
  const GOLGE = '<svg viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="50" cy="112" rx="26" ry="5" fill="rgba(0,0,0,.12)"/><circle cx="50" cy="52" r="34" fill="#E9D7B5" stroke="#CDB48A" stroke-width="3" stroke-dasharray="7 6"/><path d="M38 108l6-24M62 108l-6-24" stroke="#CDB48A" stroke-width="7" stroke-linecap="round"/><text x="50" y="66" text-anchor="middle" font-size="40" font-weight="900" fill="#BFA377" font-family="Arial Rounded MT Bold,Nunito,sans-serif">?</text></svg>';
  const KILIT = '<svg class="kr-kl" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="#8A6A44" stroke="#fff" stroke-width="1.4"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#8A6A44" stroke-width="2.6" fill="none"/></svg>';
  const KUPA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v4.5a5 5 0 0 1-10 0z" fill="#F7C21A" stroke="#8A5A00" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 6H4.5c0 3 1.2 4.4 3.2 4.8M17 6h2.5c0 3-1.2 4.4-3.2 4.8" fill="none" stroke="#8A5A00" stroke-width="1.4" stroke-linecap="round"/><path d="M10.5 13.2h3v3.3h-3zM8 19.5h8v-1.6a1.4 1.4 0 0 0-1.4-1.4H9.4A1.4 1.4 0 0 0 8 17.9z" fill="#E2A50E" stroke="#8A5A00" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.4 5.6v2.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".8"/></svg>';
  const HAYIR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#5B2F1C" stroke-width="3" stroke-linecap="round"/></svg>';

  function stil() {
    if (document.getElementById('kr-stil')) return;
    const s = document.createElement('style'); s.id = 'kr-stil';
    s.textContent = `
#karakterD{position:fixed;left:max(10px,calc(50vw - 260px + 10px));bottom:max(14px,env(safe-area-inset-bottom));z-index:20000;width:62px;height:72px;border:3px solid #fff;border-radius:18px;background:radial-gradient(ellipse at 50% 30%,#FFFDF6,#F6E3BD);box-shadow:0 5px 0 #D9B66F,0 9px 12px rgba(0,0,0,.28);padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;box-sizing:border-box}
#karakterD img{position:absolute;left:5%;top:5%;width:90%;height:90%;object-fit:contain;object-position:50% 100%;pointer-events:none;transform-origin:50% 100%;animation:krPip 3.2s ease-in-out infinite}
#karakterD:active{transform:translateY(3px)}
@keyframes krPip{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg) translateY(-2px)}}
.kr-yut{animation:krYut .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes krYut{0%{transform:none}35%{transform:scale(1.18,.86) translateY(4px)}70%{transform:scale(.94,1.08)}100%{transform:none}}
.kr-salla{animation:krSalla .5s ease-in-out}
@keyframes krSalla{0%,100%{transform:none}20%{transform:translateX(-7px) rotate(-4deg)}40%{transform:translateX(7px) rotate(4deg)}60%{transform:translateX(-5px) rotate(-2deg)}80%{transform:translateX(5px) rotate(2deg)}}
.kr-ust{display:flex;align-items:center;gap:12px;padding:2px 2px 10px}
.kr-sayac{flex:1;display:flex;align-items:center;gap:6px;font:800 22px/1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#5B2F1C}
.kr-sayac img{width:38px;height:44px;object-fit:contain}
.kr-sayac span{font-size:16px;opacity:.6}
.kr-izgara{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:max-content;align-content:start;gap:10px;padding:4px 2px 10px}
.kr-b{position:relative;display:block;width:100%;aspect-ratio:3/4;border:0;border-radius:18px;background:#fff;box-shadow:0 4px 0 #E2CFA8;padding:0;cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.kr-b>img,.kr-b>svg{position:absolute;left:6%;top:4%;width:88%;height:79%;object-fit:contain;pointer-events:none;transition:filter .9s,opacity .9s}
.kr-b.kilit>img{filter:brightness(0);opacity:.28}
.kr-b.yok{background:#FBF4E6;box-shadow:0 4px 0 #EADBC0;cursor:default}
.kr-b.yok>svg{opacity:.75}
.kr-b .kr-kl{position:absolute;right:5px;bottom:5px;width:24px;height:24px}
.kr-b .kr-tema{position:absolute;left:4px;top:4px;width:40%;aspect-ratio:1;border-radius:50%;background:#fff;border:2px solid #E2B871;box-shadow:0 2px 3px rgba(0,0,0,.2);box-sizing:border-box;pointer-events:none}
.kr-b .kr-tema img{position:absolute;inset:8%;width:84%;height:84%;object-fit:contain;border-radius:50%}
.kr-b .kr-tema b{position:absolute;right:-7px;bottom:-6px;min-width:18px;height:18px;border-radius:9px;padding:0 3px;box-sizing:border-box;background:#5B2F1C;border:1.5px solid #fff;color:#fff;font:800 10px/15px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;text-align:center}
.kr-b.nabiz .kr-tema{animation:krNabiz .5s ease-in-out 2}
@keyframes krNabiz{0%,100%{transform:none}50%{transform:scale(1.25)}}
.kr-b:not(.yok):active{transform:translateY(3px)}
.kr-b.hop>img{animation:krHop .55s cubic-bezier(.3,1.5,.5,1)}
.kr-b.secili{box-shadow:0 4px 0 #2A8A1C,0 0 0 4px #3FBF2A}
.kr-b.secili::before{content:'';position:absolute;left:5px;top:5px;width:24px;height:24px;border-radius:50%;z-index:2;border:2px solid #fff;box-shadow:0 2px 3px rgba(0,0,0,.2);background:#3FBF2A url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7' fill='none' stroke='%23fff' stroke-width='3.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat}
@keyframes krHop{0%,100%{transform:none}45%{transform:translateY(-14%) scale(1.06)}}
.kr-ad{position:absolute;left:0;right:0;bottom:5px;text-align:center;white-space:nowrap;letter-spacing:-.2px;font:700 10.5px/1.1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#5B2F1C;opacity:.75;padding:0 3px;pointer-events:none}
.kr-b .kr-altin{position:absolute;right:3px;top:3px;width:34%;aspect-ratio:1;border-radius:50%;border:2px solid #fff;padding:0;z-index:3;cursor:pointer;box-sizing:border-box;
  background:radial-gradient(circle at 35% 30%,#FFF6C2,#F7C21A 55%,#C98A06);box-shadow:0 2px 3px rgba(0,0,0,.25),0 0 6px rgba(255,200,40,.8);-webkit-tap-highlight-color:transparent}
.kr-b .kr-altin svg{position:absolute;inset:16%;width:68%;height:68%}
.kr-b .kr-altin.kapali{background:radial-gradient(circle at 35% 30%,#F4EEE2,#CFC4B0);box-shadow:0 2px 3px rgba(0,0,0,.18)}
.kr-b .kr-altin.kapali b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8A7A60;font:800 10px/1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif}
.kr-b .kr-altin.acik:not(.secik){animation:krAltinParla 2.4s ease-in-out infinite}
.kr-b .kr-altin.secik{box-shadow:0 0 0 3px #3FBF2A,0 2px 3px rgba(0,0,0,.25)}
@keyframes krAltinParla{0%,100%{transform:none}50%{transform:scale(1.1) rotate(8deg)}}
.kr-b.altinda{background:radial-gradient(ellipse at 50% 35%,#FFF8D8,#FBE6A2)}
.kr-b.altinda>img{filter:${'sepia(1) saturate(2.4) hue-rotate(-8deg) brightness(1.1) contrast(1.05)'} drop-shadow(0 0 4px rgba(255,214,70,.95))}
.kr-yildiz{position:fixed;width:64px;height:64px;z-index:20500;pointer-events:none;filter:drop-shadow(0 0 6px rgba(255,220,80,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.kr-yildiz svg{width:100%;height:100%;display:block}
.kr-gelen{position:fixed;z-index:31500;object-fit:contain;object-position:50% 100%;pointer-events:none;transform-origin:50% 50%;filter:brightness(0) opacity(.55)}
.kr-kv{position:fixed;width:12px;height:12px;border-radius:3px;z-index:32500;pointer-events:none;animation:kivil 1.1s ease-out forwards}
/* yıldız parıltısı (17 Aralık 2026): karakterin biçiminde (maske) çapraz bir ışık geçer; altın halden ayrı, renk değişmez */
.kr-isik{pointer-events:none;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:50% 100%;mask-position:50% 100%;
  background:linear-gradient(115deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.95) 50%,rgba(255,250,210,0) 62%) no-repeat;background-size:260% 100%;background-position:160% 0}
.kr-isik.gec{animation:krIsik 1s ease-in-out 2}
@keyframes krIsik{from{background-position:160% 0}to{background-position:-60% 0}}
.kr-b>.kr-isik{position:absolute;left:6%;top:4%;width:88%;height:79%;z-index:1;animation:krIsikOda 3.6s ease-in-out infinite;animation-delay:var(--pg,0s)}
@keyframes krIsikOda{0%,62%{background-position:160% 0}92%,100%{background-position:-60% 0}}
.kr-b .kr-pyil{position:absolute;left:4px;bottom:4px;width:26%;aspect-ratio:1;z-index:2;pointer-events:none;filter:drop-shadow(0 0 3px rgba(255,220,80,.95)) drop-shadow(0 1px 1px rgba(0,0,0,.3))}
.kr-b .kr-pyil svg{width:100%;height:100%;display:block}
/* 17 Aralık 2026, kullanıcı: "karakter odasında karakterlerin sağ alt köşesindeki yıldızlar, karakter isimlerini kapatıyor": ad yazısı varken (17 Aralık 2026 gecesinden beri iki kolda)
   alt köşedeki parıltı yıldızı ad satırının üstüne çıkar; ad satırı (alttan 5 px + 11,5 px yazı) boş kalır. (Kilit .kr-b>svg kuralıyla zaten sol üstte durur.) */
.kr-izgara.adli .kr-b .kr-pyil{bottom:19px}
.kr-b .kr-altin.parlak::after{content:'';position:absolute;right:-4px;bottom:-4px;width:46%;aspect-ratio:1;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z' fill='%23FFF6C2' stroke='%23B8730C' stroke-width='1.6'/%3E%3C/svg%3E") center/contain no-repeat}
.kr-parla-yil{position:fixed;z-index:32600;width:46px;height:46px;pointer-events:none;filter:drop-shadow(0 0 8px rgba(255,220,80,.95))}
.kr-parla-yil svg{width:100%;height:100%;display:block}
/* altın bölüm (17 Aralık 2026, kullanıcı: "50'den sonraki altın karakterlerin de altın şeklinde gölgeleri olsun"): 51 karakterin altında ayrı altın sıra;
   kazanılmamış altın hal altın renkli, hafif parıldayan gölge (kilit ve tema numarası 51–100), kazanılmış olan altın haliyle */
.kr-ab-baslik{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 2px;padding:6px 12px;border-radius:14px;
  background:linear-gradient(90deg,rgba(247,194,26,0),rgba(247,194,26,.3) 22%,rgba(247,194,26,.3) 78%,rgba(247,194,26,0));font:800 20px/1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#8A5A00}
.kr-ab-baslik small{font-size:14px;opacity:.6}
.kr-ab-para{position:relative;width:34px;height:34px;border-radius:50%;border:2px solid #fff;box-sizing:border-box;background:radial-gradient(circle at 35% 30%,#FFF6C2,#F7C21A 55%,#C98A06);box-shadow:0 2px 3px rgba(0,0,0,.25),0 0 6px rgba(255,200,40,.8)}
.kr-ab-para svg{position:absolute;inset:16%;width:68%;height:68%}
.kr-b.kr-ab{background:radial-gradient(ellipse at 50% 35%,#FFF8D8,#FBE6A2);box-shadow:0 4px 0 #E3B94A}
.kr-b.kr-ab>img{filter:drop-shadow(0 0 4px rgba(255,214,70,.95))}
.kr-b.kr-ab>img.ag-yok{filter:sepia(1) saturate(2.4) hue-rotate(-8deg) brightness(1.1) contrast(1.05) drop-shadow(0 0 4px rgba(255,214,70,.95))}
.kr-b.kr-ab.kilit{background:#FBF3DD;box-shadow:0 4px 0 #EAD49A}
.kr-b.kr-ab.kilit>img{filter:brightness(0) invert(.66) sepia(1) saturate(3.6) hue-rotate(-12deg) drop-shadow(0 0 3px rgba(255,214,70,.95));opacity:.62;animation:krAbParla 2.6s ease-in-out infinite}
@keyframes krAbParla{0%,100%{opacity:.5}50%{opacity:.85}}
.kr-b.kr-ab .kr-tema{border-color:#F2B705}
.kr-b.kr-ab .kr-tema b{background:#B8730C}
.kr-b .kr-tema.kr-kupa svg{position:absolute;inset:10%;width:80%;height:80%}
.kr-b.kr-ab.secili{box-shadow:0 4px 0 #2A8A1C,0 0 0 4px #3FBF2A}
@media (prefers-reduced-motion:reduce){.kr-b>.kr-isik,.kr-b.kr-ab.kilit>img{animation:none}}
@media (prefers-reduced-motion:reduce){#karakterD img{animation:none}}`;
    document.head.appendChild(s);
  }

  // ---- harita düğmesi: karakter odası (kumbaranın yerinde; içinde eşlikçi karakter) ----
  let dugme = null, sesCal = null, temaResim = null, bekleyen = 0, hediyeAyar = null, yuruyen = null;   // hediyeAyar: () => ortak hediye kutusunun ayarı (kur; 17 Aralık 2026)
  // 17 Aralık 2026, kullanıcı: "karakter de hediye kutusundan çıksın": sayfa kur'da hediye verdiyse ortada hediye kutusu açılır (ortak/hediye-kutusu.js)
  const kutuAc = async () => { if (!window.BiscoHediye || !hediyeAyar) return null; try { return await BiscoHediye.ac(Object.assign({ tur: 'karakter' }, hediyeAyar())); } catch (e) { return null; } };   // bekleyen: kazanılmış ama sayaca henüz uçmamış yıldız
  function guncelle() {
    const ys = document.getElementById('yildizN'); if (ys) ys.textContent = Math.max(0, kazanilan() - bekleyen);   // üst çubuk: kazanılan bütün yıldızlar
    if (!dugme) return;
    const c = LISTE.find(x => x.k === secili()) || LISTE[0], al = !window.BISCO_GOSTERI && altindaMi(c.k), anah = c.k + (al ? ':altin' : '');
    if (dugme.dataset.k !== anah) { dugme.dataset.k = anah; dugme.innerHTML = `<img alt="" src="${al ? altinResim(c) : resim(c)}"${al ? ' class="bisco-altin bh-ag"' : ''}>`;
      if (al) { const di = dugme.querySelector('img'); di.onerror = () => { di.onerror = null; di.classList.remove('bh-ag'); di.src = resim(c); }; } }   // altın resim yoksa filtreli normal resim
    dugme.classList.toggle('bisco-isilti', al);                                       // altın eşlikçi: düğmede de parıltı
  }
  // kur({ karKok, arkKok, ses: BiscoSes, temaResim: no => tema simgesinin yolu })
  function kur(ayar) {
    ayar = ayar || {};
    if (ayar.karKok) KAR_KOK = ayar.karKok; if (ayar.arkKok) ARK_KOK = ayar.arkKok;
    sesCal = ayar.ses || window.BiscoSes || null; temaResim = ayar.temaResim || null; hediyeAyar = ayar.hediye || null;
    yuruyen = ayar.yuruyen || null;   // 19 Aralık 2026: { el(), odakla(), indi(eskiK, yeniK) } haritadaki yürüyen (yol arkadaşı)
    stil();
    dugme = document.createElement('button'); dugme.id = 'karakterD'; dugme.type = 'button'; dugme.setAttribute('aria-label', 'Characters');
    dugme.addEventListener('click', () => { if (sesCal) sesCal.tik(); oda(); });
    document.body.appendChild(dugme); guncelle();
    return dugme;
  }
  // ---- yıldızlar sayaca uçar (6 Aralık 2026; 17 Aralık 2026'dan beri kavanoz yerine üst çubuktaki yıldız sayacına) ----
  // Kullanıcı: "kazanılan yıldızların kavanoza gittiğini gösteren bir animasyon ekleyelim". Harita, dersten dönünce yeni yıldız sayısını bekletir
  // (sayaç eski sayıyı gösterir); her yıldız durağın üstünden yay çizerek sayaca süzülür, sayı birer artar.
  function bekletYildiz(n) { bekleyen = Math.max(0, n | 0); guncelle(); }
  function yildizUcur(x, y, adet) {
    adet = Math.min(adet | 0, bekleyen || 0);
    const hedef = document.getElementById('yildizSay') || dugme;
    if (!hedef || adet <= 0) return Promise.resolve();
    const yol = `<svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    const uc = i => new Promise(res => setTimeout(() => {
      const h = hedef.getBoundingClientRect(), hx = h.left + Math.min(h.width / 2, 20), hy = h.top + h.height / 2;
      // 6 Aralık 2026, kullanıcı (gösterimden sonra): "Yes, bigger": yıldız 40 → 64 piksel; sayaca girerken küçülür
      const s = el('div', 'kr-yildiz', yol); s.style.left = (x - 32) + 'px'; s.style.top = (y - 32) + 'px'; document.body.appendChild(s);
      const dx = hx - x, dy = hy - y, yay = Math.min(140, Math.max(70, Math.abs(dy) * .35));
      const an = s.animate([
        { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 0 },
        { transform: 'translate(0,-46px) scale(1.35) rotate(40deg)', opacity: 1, offset: .2 },
        { transform: `translate(${dx * .5}px,${dy * .5 - yay}px) scale(1.05) rotate(200deg)`, opacity: 1, offset: .6 },
        { transform: `translate(${dx}px,${dy}px) scale(.35) rotate(340deg)`, opacity: 1 }
      ], { duration: 1500, easing: 'ease-in-out', fill: 'forwards' });
      if (sesCal && sesCal.ton) sesCal.ton(660 + i * 90, .1, 'triangle', .05);
      an.finished.catch(() => {}).then(() => {
        s.remove(); bekleyen = Math.max(0, bekleyen - 1); guncelle();
        hedef.classList.remove('kr-yut'); void hedef.offsetWidth; hedef.classList.add('kr-yut');
        if (sesCal && sesCal.ton) sesCal.ton(1047 + i * 60, .14, 'sine', .07);
        res();
      });
    }, i * 380));
    return Promise.all(Array.from({ length: adet }, (_, i) => uc(i)));
  }

  // ---- yeni karakter: gölgeden çıkar, renklenir, ortada kendi hareketini yapar, karakter düğmesine iner (17 Aralık 2026) ----
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  const sinirli = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), bekle(ms)]);
  function konfeti(x, y, n, r0) {
    const renk = ['#FFD23F', '#3FBF2A', '#3C8DDE', '#FF8A3D', '#E0392B', '#9C6ADE'];
    for (let i = 0; i < n; i++) { const q = el('div', 'kr-kv'); q.style.left = x + 'px'; q.style.top = y + 'px'; q.style.background = renk[i % renk.length];
      const aci = Math.random() * Math.PI * 2, r = r0 + Math.random() * r0 * 1.5; q.style.setProperty('--x', Math.cos(aci) * r + 'px'); q.style.setProperty('--y', Math.sin(aci) * r + 'px'); document.body.appendChild(q); setTimeout(() => q.remove(), 1200); }
  }
  // yıldız parıltısı gösterisi: resmin (ekrandaki kutusu m) üstünden karakterin biçiminde iki kez ışık geçer, başının üstünde yıldız belirir
  const YIL_SVG = `<svg viewBox="0 0 24 24"><path d="${'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z'}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  function isikGecir(m, src) {
    const s = el('div', 'kr-isik gec'); s.style.cssText = `position:fixed;z-index:31600;left:${m.left}px;top:${m.top}px;width:${m.width}px;height:${m.height}px`;
    s.style.webkitMaskImage = s.style.maskImage = `url("${src}")`; document.body.appendChild(s);
    const y = el('div', 'kr-parla-yil', YIL_SVG); y.style.left = (m.left + m.width / 2 - 23) + 'px'; y.style.top = (m.top - 30) + 'px'; document.body.appendChild(y);
    y.animate([{ transform: 'scale(0) rotate(-60deg)', opacity: 0 }, { transform: 'scale(1.35) rotate(10deg)', opacity: 1, offset: .45 }, { transform: 'scale(1) rotate(0)', opacity: 1, offset: .7 }, { transform: 'scale(1) rotate(0)', opacity: 0 }], { duration: 2000, easing: 'ease-out', fill: 'forwards' });
    if (sesCal && sesCal.ton) [1568, 2093, 2637].forEach((f, i) => setTimeout(() => sesCal.ton(f, .12, 'sine', .05), 250 + i * 120));
    return bekle(2050).then(() => { s.remove(); y.remove(); });
  }
  const ptEkle = no => { const kay = oku(); kay.pt = Array.isArray(kay.pt) ? kay.pt : []; if (!kay.pt.includes(no)) { kay.pt.push(no); yaz(kay); } };
  // parıltısı haritada henüz gösterilmemiş 3 yıldızlı temalar (ödülü kazanılmış ve karşılanmış olanlar; yeni karakter karsila'da parıltısıyla gelir)
  function parlakYeniler() {
    const d = dersOku(), pt = oku().pt || [], bekleyen = new Set(yeniler());
    return Object.keys(d.dersler || {}).filter(a => /-1$/.test(a) && (d.dersler[a].yildiz || 0) >= 3).map(a => parseInt(a, 10))
      .filter(no => no && temaKarakteri(no) && !pt.includes(no) && !bekleyen.has(no) && temaKazanildi(no, d)).sort((a, b) => a - b);
  }
  // 2 yıldızla karakteri almış çocuk Ders 1'i 3 yıldıza çıkarınca: Ders 1 durağından (r) bir yıldız kalkar, ortada karakter belirir, ışık geçer
  // ("Super star!"), karakter düğmesine iner. 51–100'de altın hal altın görünür.
  async function parlat(no, r) {
    const c = temaKarakteri(no); if (!c) return; stil();
    const altin = temaAltin(no), src = altin ? altinResim(c) : resim(c), H = Math.min(innerHeight * .3, 220), W = H * .8;
    const x = innerWidth / 2 - W / 2, y = innerHeight * .44 - H / 2;
    // 17 Aralık 2026: parıltı da hediye kutusundan gelir (kutu açılır, karakter içinden fırlar); kutu yoksa Ders 1 durağından yıldız kalkar
    const img0 = new Image(); img0.src = src;
    const hk = await kutuAc(); if (hk) r = null;
    if (r) { const yl = el('div', 'kr-parla-yil', YIL_SVG); yl.style.left = (r.left + r.width / 2 - 23) + 'px'; yl.style.top = (r.top + r.height / 2 - 23) + 'px'; document.body.appendChild(yl);
      if (sesCal && sesCal.parilti) sesCal.parilti();
      await yl.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'translateY(-40px) scale(1.3)', opacity: 1, offset: .35 },
        { transform: `translate(${innerWidth / 2 - (r.left + r.width / 2)}px,${innerHeight * .44 - (r.top + r.height / 2)}px) scale(1.6)`, opacity: .2 }], { duration: 1100, easing: 'ease-in-out', fill: 'forwards' }).finished.catch(() => {});
      yl.remove(); }
    const im = el('img', 'kr-gelen'); im.alt = ''; im.style.cssText = `left:${x}px;top:${y}px;width:${W}px;height:${H}px;filter:${altin ? AG_PARLA : 'none'}`;   // altın resim (filtresiz)
    await sinirli(new Promise(res => { im.onload = im.onerror = res; im.src = src; }), 2500);
    document.body.appendChild(im);
    if (hk) await im.animate([{ transform: 'translate(0,30px) scale(.15) rotate(-30deg)', opacity: 0 }, { transform: `translate(0,-60px) scale(1.1) rotate(8deg)`, opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }],
      { duration: 900, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'forwards' }).finished.catch(() => {});
    else await im.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 450, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
    const m = im.getBoundingClientRect();
    await Promise.all([isikGecir(m, src), sesCal && sesCal.soz ? sinirli(sesCal.soz('super-star'), 3000) : bekle(900)]);
    if (hk) hk.kapat();
    if (dugme) { const h = dugme.getBoundingClientRect(), tx = h.left + h.width / 2 - (m.left + m.width / 2), ty = h.top + h.height / 2 - (m.top + m.height / 2);
      await im.animate([{ transform: 'none' }, { transform: `translate(${tx}px,${ty}px) scale(.3)`, opacity: .4 }], { duration: 800, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }).finished.catch(() => {});
      dugme.classList.remove('kr-yut'); void dugme.offsetWidth; dugme.classList.add('kr-yut'); }
    im.remove(); ptEkle(no);
    if (sesCal && sesCal.ton) { sesCal.ton(1047, .14, 'triangle', .06); setTimeout(() => sesCal.ton(1568, .2, 'triangle', .06), 110); }
    await bekle(400);
  }
  // k: karakter anahtarı, r: gölgenin ekrandaki yeri (DOMRect). Bitince karakter açılır (acik) ve (gösteri dışında) eşlikçi olur.
  // altin: true → 51–100. temaların ödülü: altın hal (aynı akış; renklenirken altına döner, parıltıyla gelir, "Wow! A golden friend!")
  // parlak: (tema no) Ders 1 3 yıldızla bitti → renklenince üstünden ışık geçer, yıldız belirir (17 Aralık 2026; tema pt'ye yazılır)
  // sec.acilinca: karakter düğmeye inip açıldığı an (düğme zıplamadan önce) çağrılır (kidVer: harita yürüyen karakteri o an gösterir)
  async function karsila(k, r, altin, parlak, sec) {
    const c = LISTE.find(x => x.k === k); if (!c) return;
    stil();
    // 19 Aralık 2026 (oyun değerlendirmesi E16, kullanıcı: "Yol arkadaşını görünür kıl"): haritada yeni arkadaş düğmeye değil yürüyenin yerine iner,
    // eski eşlikçi kenara çekilir (yuruyen.indi). İlk girişteki BiscoKid hediyesi (kidVer) ve gösteri modu eskisi gibi düğmeye iner.
    const eskiK = secili(), yolaIn = !!(yuruyen && !window.BISCO_GOSTERI && !(k === 'biscokid' && !altin));
    const SON_FILTRE = altin ? 'brightness(1) opacity(1) ' + AG_PARLA : 'brightness(1) opacity(1)';   // 17 Aralık 2026: altın hal gerçek altın resimle (filtresiz, parıltılı)
    const src = altin ? altinResim(c) : resim(c);
    // 17 Aralık 2026, kullanıcı: "karakter de hediye kutusundan çıksın": kutu varsa ortada açılır, karakter gölge olarak içinden fırlar ve renklenir
    const img0 = new Image(); img0.src = src;                                       // kutu açılırken resim yüklensin
    const hk = await kutuAc(); if (hk) r = null;
    const W = Math.max(30, r ? r.width : 60), H = Math.max(36, r ? r.height : 72);
    const x0 = r ? r.left : innerWidth / 2 - W / 2, y0 = r ? r.top : innerHeight * .44 - H / 2;
    const im = el('img', 'kr-gelen'); im.alt = ''; im.style.cssText = `left:${x0}px;top:${y0}px;width:${W}px;height:${H}px` + (hk ? ';opacity:0' : '');
    await sinirli(new Promise(res => { im.onload = res; im.onerror = () => { if (altin && im.src !== resim(c)) im.src = resim(c); else res(); }; im.src = src; }), 2500);
    document.body.appendChild(im);
    // 1) gölge duraktan kalkar (kutudan fırlar), ortaya doğru büyür ve renklenir
    const s = Math.min(3.2, Math.max(1.4, Math.min(innerHeight * .3, 220) / H));
    const dx = innerWidth / 2 - (x0 + W / 2), dy = innerHeight * .44 - (y0 + H / 2);
    if (sesCal && sesCal.parilti) sesCal.parilti();
    if (hk) await im.animate([{ transform: 'translate(0,30px) scale(.2) rotate(-30deg)', filter: 'brightness(0) opacity(.6)', opacity: 0 },
      { transform: `translate(0,${-H * .8}px) scale(${s * 1.1}) rotate(8deg)`, filter: 'brightness(0) opacity(.85)', opacity: 1, offset: .45 },
      { transform: `translate(${dx}px,${dy}px) scale(${s})`, filter: SON_FILTRE, opacity: 1 }], { duration: 1200, easing: 'cubic-bezier(.3,1.1,.5,1)', fill: 'forwards' }).finished.catch(() => {});
    else await im.animate([{ transform: 'none', filter: 'brightness(0) opacity(.55)' },
      { transform: `translate(0,${-H * .35}px) scale(1.15)`, filter: 'brightness(0) opacity(.85)', offset: .3 },
      { transform: `translate(${dx}px,${dy}px) scale(${s})`, filter: SON_FILTRE }], { duration: 1200, easing: 'cubic-bezier(.3,1.1,.5,1)', fill: 'forwards' }).finished.catch(() => {});
    const m = im.getBoundingClientRect(); konfeti(m.left + m.width / 2, m.top + m.height * .45, 40, 90);
    if (altin && sesCal && sesCal.ton) [1319, 1568, 2093, 2637].forEach((f, i) => setTimeout(() => sesCal.ton(f, .16, 'triangle', .06), i * 90));   // altın şıngırtı
    const isikP = parlak ? isikGecir(m, im.src) : null;                             // 3 yıldız: yıldız parıltısı (söz sürerken)
    if (sesCal && sesCal.soz) await sinirli(sesCal.soz(altin ? 'altin-arkadas' : 'yeni-arkadas'), 3500); else await bekle(900);   // "Wow! A golden friend!" / "Yay! You have a new friend!"
    if (isikP) { await isikP; ptEkle(parlak); }
    if (hk) hk.kapat();
    // 2) kendi özel hareketi (adını söyler), sonra karakter düğmesine iner (19 Aralık 2026'dan beri haritada yürüyenin yerine)
    const azHareket = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let varis = dugme;
    if (yolaIn) { try { await sinirli(Promise.resolve(yuruyen.odakla()), 1500); } catch (e) {} const ye = yuruyen.el && yuruyen.el(); if (ye && ye.getClientRects().length) varis = ye; }
    if (window.BiscoOzel && window.BiscoHareket && varis && !azHareket) {
      await sinirli(BiscoOzel.goster(c.k, { kaynak: im, hedef: varis, ses: sesCal, kelime: c.ses || null, altin: !!altin, basladi: () => { im.style.visibility = 'hidden'; } }), 15000);
    } else {
      if (sesCal && c.ses && sesCal.kelime) sesCal.kelime(c.ses);
      const h = varis ? varis.getBoundingClientRect() : null;
      if (h) { const m2 = im.getBoundingClientRect(), tx = h.left + h.width / 2 - (m2.left + m2.width / 2), ty = h.top + h.height / 2 - (m2.top + m2.height / 2);
        await im.animate([{ transform: `translate(${dx}px,${dy}px) scale(${s})` }, { transform: `translate(${dx + tx}px,${dy + ty}px) scale(.5)`, opacity: .4 }], { duration: 900, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }).finished.catch(() => {}); }
      else await bekle(1200);
    }
    im.remove();
    // 3) açılır; düğme zıplar ve parlar
    const kay = oku(); if (!kay.acik.includes(c.k)) kay.acik.push(c.k);                // altın hal kazanılınca normal hali de açılır
    if (altin) { kay.altin = Array.isArray(kay.altin) ? kay.altin : []; if (!kay.altin.includes(c.k)) kay.altin.push(c.k); }
    yaz(kay);
    if (!window.BISCO_GOSTERI) seciliYap(c.k, altin ? true : undefined);
    guncelle();
    if (yolaIn && varis !== dugme) try { yuruyen.indi(eskiK, c.k); } catch (e) {}   // yürüyen yeni arkadaş olur, eskisi kenara çekilir
    if (sec && sec.acilinca) try { sec.acilinca(); } catch (e) {}
    if (dugme) { dugme.classList.remove('kr-yut'); void dugme.offsetWidth; dugme.classList.add('kr-yut');
      const h = dugme.getBoundingClientRect(); konfeti(h.left + h.width / 2, h.top + h.height / 2, 18, 40); }
    if (sesCal && sesCal.ton) { sesCal.ton(784, .12, 'triangle', .07); setTimeout(() => sesCal.ton(1047, .18, 'triangle', .07), 110); }
    await bekle(500);
  }

  // ilk girişte BiscoKid'in normal hali hediye kutusundan çıkar ve verilir (17 Aralık 2026 gece). Bitince kv = tarih; yarıda kalırsa sonraki açılışta yeniden.
  async function kidVer(sec) {
    if (!kidHediyeBekliyor()) return false;
    await karsila('biscokid', null, false, 0, sec);
    const kay = oku(); kay.kv = new Date().toLocaleDateString('sv'); yaz(kay);
    return true;
  }

  // ---- karakter odası ----
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const yazili = () => dersOku().mod === 'yazili';
  let ipucuZaman = 0;
  function oda() {
    window.BiscoRehber && BiscoRehber.iptal && BiscoRehber.iptal();
    const o = el('div', 'bo-ortu'), k = el('div', 'bo-kutu'); o.appendChild(k);
    const ust = el('div', 'kr-ust'), say = el('div', 'kr-sayac');
    const kapat = el('button', 'bo-kapat', HAYIR); kapat.setAttribute('aria-label', 'Close');
    ust.append(say, kapat); k.appendChild(ust);
    const iz = el('div', 'kr-izgara'); k.appendChild(iz);
    const kartlar = {};
    // kilitli kartta yazısız ipucu: hangi temada açılacağı (tema simgesi ve numarası)
    const temaRozet = (c, tn) => { if (c.k === 'biscokid') return el('span', 'kr-tema kr-kupa', KUPA);   // altın BiscoKid: temasız; ipucu kupa (oyunun sonu)
      const no = tn || karakterTemasi(c.k), src = temaResim ? temaResim(no) : '', r = el('span', 'kr-tema');
      r.innerHTML = (src ? `<img alt="" src="${src}">` : '') + `<b>${no}</b>`; return r; };
    const boya = () => {
      const sk = secili(); let n = 0;
      LISTE.forEach(c => { const b = kartlar[c.k]; if (!b) return; const kilit = !acikMi(c.k), yok = b.classList.contains('yok'); if (!kilit) n++;
        b.classList.toggle('kilit', kilit); b.classList.toggle('secili', c.k === sk && !altindaMi(c.k));   // eşlikçi: yeşil çerçeve ve onay işareti (altın görünümdeyse altın bölümdeki kartında)
        const kl = b.querySelector('.kr-kl'); if (kilit && !kl && !yok) b.insertAdjacentHTML('beforeend', KILIT); if (!kilit && kl) kl.remove();
        const tm = b.querySelector('.kr-tema'); if (kilit && !tm && !yok && karakterTemasi(c.k)) b.appendChild(temaRozet(c)); if (!kilit && tm) tm.remove();
        // yıldız parıltısı (17 Aralık 2026): Ders 1'i 3 yıldızlı temanın ödülü. Normal hal → sol altta küçük yıldız; altın hal → altın paranın köşesinde yıldız.
        // Kartta görünen hal parıltılıysa resminden ara ara ışık geçer.
        const pN = !kilit && !yok && !!karakterTemasi(c.k) && parlakTema(karakterTemasi(c.k)), pA = !kilit && !yok && !!altinTemasi(c.k) && altinKazanildi(c.k) && parlakTema(altinTemasi(c.k));
        const isikVar = pN;                                                             // (altın halin ışığı altın bölümdeki kartında)
        let py = b.querySelector('.kr-pyil'); if (pN && !py) { py = el('span', 'kr-pyil', YIL_SVG); b.appendChild(py); } if (!pN && py) py.remove();
        let is = b.querySelector('.kr-isik'); if (isikVar && !is) { is = el('span', 'kr-isik'); is.style.webkitMaskImage = is.style.maskImage = `url("${resim(c)}")`; is.style.setProperty('--pg', (Math.random() * 3).toFixed(2) + 's'); b.appendChild(is); }
        if (!isikVar && is) is.remove();
        // altın hal (17 Aralık 2026): açık karakterin kartında sağ üstte altın para. Kazanılmışsa parlar, dokununca karakter altın görünümde seçilir;
        // kazanılmamışsa gri para üstünde kazanılacağı tema numarası (51–100). Karta dokunmak normal görünümü seçer.
        // 17 Aralık 2026: kazanılmamış altın hal artık aşağıdaki altın bölümde gölge olarak durur; para yalnızca kazanılmışsa çıkar (görünüm seçimi)
        let al = b.querySelector('.kr-altin'); const altNo = altinTemasi(c.k);
        if (kilit || yok || !altNo || !altinAcikMi(c.k)) { if (al) al.remove(); b.classList.remove('altinda'); return; }
        if (!al) { al = el('button', 'kr-altin'); al.type = 'button'; al.setAttribute('aria-label', 'Golden ' + c.ad); al.addEventListener('click', e => { e.stopPropagation(); altinDokun(c, b, al); }); b.appendChild(al); }
        const acA = altinAcikMi(c.k), secA = c.k === sk && altindaMi(c.k);
        al.classList.toggle('acik', acA); al.classList.toggle('kapali', !acA); al.classList.toggle('secik', secA); al.classList.toggle('parlak', acA && pA);
        const ic = acA ? `<svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#fff" stroke="#B8730C" stroke-width="1.4" stroke-linejoin="round"/></svg>` : `<b>${altNo}</b>`;
        if (al.dataset.ic !== String(acA)) { al.dataset.ic = String(acA); al.innerHTML = ic; }
        b.classList.toggle('altinda', false); });                                       // 17 Aralık 2026: altın görünüm altın bölümdeki kartta işaretlenir
      // altın bölüm: tema 51–100'ün ödülleri (17 Aralık 2026)
      let na = 0;
      ALTIN_SIRA.forEach(c => { const b = akartlar[c.k]; if (!b) return; const yok = b.classList.contains('yok'), no = altinTemasi(c.k), acA = !yok && altinAcikMi(c.k); if (acA) na++;
        b.classList.toggle('kilit', !acA && !yok); b.classList.toggle('secili', acA && c.k === sk && altindaMi(c.k));
        const kl = b.querySelector('.kr-kl'); if (!acA && !kl && !yok) b.insertAdjacentHTML('beforeend', KILIT); if (acA && kl) kl.remove();
        const tm = b.querySelector('.kr-tema'); if (!acA && !tm && !yok) b.appendChild(temaRozet(c, no)); if (acA && tm) tm.remove();
        const p = acA && parlakTema(no);
        let py = b.querySelector('.kr-pyil'); if (p && !py) b.appendChild(el('span', 'kr-pyil', YIL_SVG)); if (!p && py) py.remove();
        let is = b.querySelector('.kr-isik'); if (p && !is) { is = el('span', 'kr-isik'); is.style.webkitMaskImage = is.style.maskImage = `url("${altinResim(c)}")`; is.style.setProperty('--pg', (Math.random() * 3).toFixed(2) + 's'); b.appendChild(is); }
        if (!p && is) is.remove(); });
      abSay.textContent = na;
      say.innerHTML = `<img alt="" src="${resim(LISTE[0])}"><b>${n}</b><span>/ ${LISTE.length}</span>`;
      guncelle();
    };
    // 17 Aralık 2026 gece, kullanıcı: "yazısız kolda da göster". Karakter adı iki kolda da kartın altında yazar; "yazısız kolda yazı yok" kuralının
    // istisnası, yalnızca karakter odası kartlarındaki adlar için (önceden yalnızca yazılı kolda: yazili()).
    const adGoster = true;
    if (adGoster) iz.classList.add('adli');                                            // ad satırı varken köşe rozetleri onun üstünde durur
    LISTE.forEach(c => {
      const b = el('button', 'kr-b'); b.type = 'button'; b.setAttribute('aria-label', c.ad);
      const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      img.onerror = () => { b.classList.add('yok'); b.classList.remove('kilit'); img.remove(); b.insertAdjacentHTML('afterbegin', GOLGE); b.querySelectorAll('.kr-kl,.kr-tema').forEach(x => x.remove()); };
      img.src = resim(c); b.appendChild(img);
      if (adGoster) b.appendChild(el('span', 'kr-ad', c.ad));
      b.addEventListener('click', () => dokun(c, b));
      iz.appendChild(b); kartlar[c.k] = b;
    });
    // altın bölüm (17 Aralık 2026, kullanıcı: "50'den sonraki altın karakterlerin de altın şeklinde gölgeleri olsun"): başlıkta altın para ve sayaç (yazısız),
    // altında 50 karakterin altın halleri tema sırasıyla (51–100). Kilitli olanda altın gölge, kilit ve kazanılacağı temanın simgesi ve numarası.
    // En sonda altın BiscoKid (51. kart; oyunun sonu, kilitliyken rozetinde kupa).
    const abB = el('div', 'kr-ab-baslik', `<span class="kr-ab-para"><svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#fff" stroke="#B8730C" stroke-width="1.4" stroke-linejoin="round"/></svg></span><b></b><small>/ ${ALTIN_SIRA.length}</small>`);
    const abSay = abB.querySelector('b'); iz.appendChild(abB);
    const akartlar = {};
    ALTIN_SIRA.forEach(c => {
      const b = el('button', 'kr-b kr-ab'); b.type = 'button'; b.setAttribute('aria-label', 'Golden ' + c.ad);
      const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      img.onerror = () => { if (!img.classList.contains('ag-yok')) { img.classList.add('ag-yok'); img.src = resim(c); return; } b.classList.add('yok'); b.classList.remove('kilit'); img.remove(); b.insertAdjacentHTML('afterbegin', GOLGE); b.querySelectorAll('.kr-kl,.kr-tema').forEach(x => x.remove()); };
      img.src = altinResim(c); b.appendChild(img);                                    // altın resim; kilitliyken onun altın gölgesi
      if (adGoster) b.appendChild(el('span', 'kr-ad', c.ad));
      b.addEventListener('click', () => {
        if (b.classList.contains('yok')) { if (sesCal) sesCal.tik(); salla(b); return; }
        if (altinAcikMi(c.k)) { altinDokun(c, b, b); return; }
        if (sesCal) sesCal.bip(); salla(b); b.classList.remove('nabiz'); void b.offsetWidth; b.classList.add('nabiz');
        if (c.k !== 'biscokid' && sesCal && sesCal.soz && Date.now() - ipucuZaman > 2500) { ipucuZaman = Date.now(); sesCal.soz('iki-yildiz'); }   // Kid'in kilidi yıldızla açılmaz: söz yok
      });
      iz.appendChild(b); akartlar[c.k] = b;
    });
    function dokun(c, b) {
      if (b.classList.contains('yok')) { if (sesCal) sesCal.tik(); salla(b); return; }
      if (acikMi(c.k)) {
        seciliYap(c.k, false); boya();                                                 // dokunulan açık karakter (normal görünümde) eşlikçi olur
        // 13 Aralık 2026, kullanıcı: "bir karakter seçilince animasyonlu bir şekilde ön plana çıksın ve bir hareket yapsın", "her karakterin farklı bir özel
        // animasyonu olursa daha iyi olur". Karakter kartından büyüyerek ortaya gelir, kendi özel hareketini yapar (adını söyler), kartına döner.
        if (window.BiscoOzel && window.BiscoHareket) {
          BiscoOzel.goster(c.k, { kaynak: b, ses: sesCal, kelime: c.ses || null }).then(() => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); });
          if (sesCal && !c.ses) sesCal.parilti(); return; }
        b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
        if (window.BiscoHareket && !b.classList.contains('bh')) BiscoHareket.kur(b, c.k, { bekle: false });
        if (window.BiscoHareket) BiscoHareket.oyna(b, 'zipla', { sinif: false }); if (sesCal && c.ses) sesCal.kelime(c.ses); else if (sesCal) sesCal.parilti();
        return; }
      // kilitli: ceza yok; kart sallanır, tema rozeti atar, "Get two stars for a new friend!" (Brittney; sık dokunuşta tekrar etmez)
      if (sesCal) sesCal.bip(); salla(b);
      b.classList.remove('nabiz'); void b.offsetWidth; b.classList.add('nabiz');
      if (sesCal && sesCal.soz && Date.now() - ipucuZaman > 2500) { ipucuZaman = Date.now(); sesCal.soz('iki-yildiz'); }
    }
    // altın para: kazanılmışsa karakter altın görünümde seçilir ve altın haliyle özel hareketini yapar; kazanılmamışsa para sallanır, ipucu sesi
    function altinDokun(c, b, al) {
      if (!altinAcikMi(c.k)) { if (sesCal) sesCal.bip(); salla(al); if (sesCal && sesCal.soz && Date.now() - ipucuZaman > 2500) { ipucuZaman = Date.now(); sesCal.soz('iki-yildiz'); } return; }
      seciliYap(c.k, true); boya();
      if (sesCal && sesCal.ton) [1319, 1568, 2093].forEach((f, i) => setTimeout(() => sesCal.ton(f, .14, 'triangle', .05), i * 80));
      if (window.BiscoOzel && window.BiscoHareket) BiscoOzel.goster(c.k, { kaynak: b, ses: sesCal, kelime: c.ses || null, altin: true }).then(() => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); });
      else { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); }
    }
    function salla(e) { e.classList.remove('kr-salla'); void e.offsetWidth; e.classList.add('kr-salla'); }
    // 19 Aralık 2026: odada başka bir eşlikçi seçildiyse oda kapanınca haritada yürüyen değişir, eskisi kenara çekilir (yuruyen.indi)
    const odaEski = secili();
    const odaKapat = () => { o.remove(); const y = secili(); if (yuruyen && !window.BISCO_GOSTERI && y !== odaEski) Promise.resolve(yuruyen.odakla()).catch(() => {}).then(() => { try { yuruyen.indi(odaEski, y); } catch (e) {} }); };
    kapat.addEventListener('click', () => { if (sesCal) sesCal.tik(); odaKapat(); });
    o.addEventListener('click', e => { if (e.target === o) odaKapat(); });
    document.body.appendChild(o);
    boya();
    // 17 Aralık 2026: uzun ad (BiscoFirefighter…) dar ekranda ya da telefonun yazı tipinde karta sığmazsa yalnızca o ad küçülür (en az 7,5 px); kısa adlar değişmez
    if (adGoster) {
      const sigdir = () => { if (!o.isConnected) { removeEventListener('resize', sigdir); return; }
        iz.querySelectorAll('.kr-ad').forEach(a => { a.style.fontSize = ''; const k = a.getBoundingClientRect().width; if (!k || !a.offsetWidth) return;
          const rg = document.createRange(); rg.selectNodeContents(a); const m = rg.getBoundingClientRect().width, w = k * (a.offsetWidth - 6) / a.offsetWidth;   // iki yanda 3 px boşluk
          if (m > w) a.style.fontSize = Math.max(7.5, 10.5 * w / m).toFixed(2) + 'px'; }); };
      sigdir(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(sigdir); addEventListener('resize', sigdir);
    }
  }
  return { kur, guncelle, oda, kazanilan, resim, secili, acikMi, kazanildi, yeniler, karsila, parlakYeniler, parlat, parlakTema, ESIK, temaKarakteri, karakterTemasi, bekletYildiz, yildizUcur, LISTE,
    temaAltin, temaKazanildi, altinKazanildi, altinAcikMi, altindaMi, altinTemasi, altinResim, oyunBitti, kidAltinBekliyor, kidHediyeBekliyor, kidVer,
    dugme: () => dugme };
})();
