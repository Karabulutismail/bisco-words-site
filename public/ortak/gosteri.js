// Bisco English Words · gösteri modu (2 Aralık 2026).
// Kullanıcı: "Token harcamadan walkthrough videoları üretebilmemiz için gösteri modunu nasıl yapabilirim? acaba bana 1000 temadan 100 video üretebilmem için
// bir araç mı tasarlarsın?" → Uygulama bir temayı kendi kendine baştan sona oynar; ekranda bir parmak (rehber eldiveni) dokunulacak yere gider ve dokunur.
// Kaydı gosteri/ (Gösteri stüdyosu) yapar; bu dosya yalnızca oynatır.
// İki biçim:
//  a) Harita (stüdyonun kullandığı; kullanıcı, 2 Aralık 2026: "video başında haritada ilgili bölgenin başında olsun ve izleyici haritayı da görsün"):
//     dunya/?gosteri=1&bas=1&bolge=12&mod=yazisiz  → harita o bölgenin ilk durağında açılır (önceki bölgeler bitmiş sayılır), parmak durağa dokunur,
//     ders oynanır, haritaya dönülür, Kid sıradaki durağa yürür … pul kazanılıp haritaya dönülünce Kid sonraki bölgeye yürür ve video biter.
//     Sayfalar arasında gösteri ayarı ve geçici kayıt sessionStorage'da durur (yalnızca stüdyonun çerçevesi içinde etkin).
//  b) Tek sayfa: ders/?gosteri=1&bolge=12&ders=5&mod=yazisiz → açılış, sesli sayfa, Ders 1–3, bölge dersi, pul; pul defterinde biter.
//  İsteğe bağlı: &dil=tr ana dil, &yanlis=0.1 yanlış cevap oranı, &hiz=1
// Kayıtlar: gösteri, cihazın gerçek ilerlemesine (localStorage) DOKUNMAZ. localStorage geçici bir kayıtla değiştirilir
// (rehber eli kapalı, tam sürüm, yönergeler ilk kez söylenecek gibi).
// Konuşma durağında (3 Aralık 2026'dan beri bütün temalarda) mikrofon açılmaz: çocuğun yerine Puck kelimeyi söyler.
// Çerçeveye (Gösteri stüdyosu) iletiler: {bisco: 'gosteri', durum: 'basladi' | 'bitti' | 'takildi' | 'hata', bolge, sn}
(function () {
  'use strict';
  const A = new URLSearchParams(location.search);
  const AYAR_ANAHTAR = 'bisco-gosteri', KAYIT_ON = 'bisco-gosteri-kayit:';
  const icerde = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  let ayar = null;
  if (A.has('gosteri')) {
    const mod = A.get('mod') === 'yazili' ? 'yazili' : 'yazisiz';
    ayar = { bolge: Math.max(1, +(A.get('bolge') || 1) | 0), mod, dil: A.get('dil') || (mod === 'yazili' ? 'en' : 'tr'),
      yanlis: Math.min(.5, Math.max(0, parseFloat(A.get('yanlis') || '0') || 0)), hiz: Math.min(3, Math.max(.3, parseFloat(A.get('hiz') || '1') || 1)),
      harita: location.pathname.includes('/dunya/') || A.has('acilis'),
      diorama: Math.max(0, +(A.get('diorama') || 0) | 0),   // Diorama Shorts: bolge … diorama arası haritada parmakla gezilir (13 Aralık 2026)
      acilis: A.has('acilis') };   // açılış sayfasından başla (ilk kullanıcı kapağı, hikâye geçilir; 13 Aralık 2026): harita biçimindeki kayıtla sürer
  } else if (icerde) {
    // haritadan derse, dersten haritaya geçişte adreste "gosteri" yok: ayar stüdyonun sekmesindeki sessionStorage'dan okunur (yalnızca çerçeve içinde)
    try { ayar = JSON.parse(sessionStorage.getItem(AYAR_ANAHTAR) || 'null'); } catch (e) { }
  }
  if (!ayar) return;
  window.BISCO_GOSTERI = true;
  // 11 Aralık 2026, kullanıcı: "gösteri modunu izleyenler ortada üstte Bisco English logomuzu görsün. çıkan ürünlere onu ekleyelim".
  // Logo gösterinin kendisinde (harita ve ders sayfaları): hangi stüdyoyla kaydedilirse kaydedilsin videoda görünür. Dokunmayı engellemez, parmağın altında kalır.
  {
    const kaynak = new URL('../gorseller/logo/biscoenglish-master-logo-800.png', (document.currentScript && document.currentScript.src) || location.href).href;
    const s = document.createElement('style');
    s.textContent = '#gosteri-logo{position:fixed;left:50%;top:max(6px,env(safe-area-inset-top));transform:translateX(-50%);width:min(22vw,86px);height:auto;z-index:45990;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}'
      + '#gosteri-logo.kosede{transform:none;width:58px}'
      // ders ekranlarında üst çubuğun ortasında ilerleme çubuğu ve yıldızlar var: logo üstteyken çubuk logonun altına iner, sahne kalan yeri doldurur (hiçbir şey kesilmez)
      + 'body.g-logo-ust #ust:not([hidden]){margin-top:calc(min(22vw,86px) * .68 + 8px)}';
    (document.head || document.documentElement).appendChild(s);
    const logoKoy = () => { if (document.getElementById('gosteri-logo')) return; const i = document.createElement('img'); i.id = 'gosteri-logo'; i.alt = ''; i.draggable = false; i.src = kaynak; document.body.appendChild(i); logoYerlestir(); setInterval(logoYerlestir, 250); };
    // 11 Aralık 2026, kullanıcı: "logo için yer buldum, sol üstteki 4 renkli noktanın hemen altı". Sesli sayfada (kitapla ortak sahne kodu)
    // sol üstteki düğmenin hemen altına; o düğmenin olmadığı ekranlarda (harita, alıştırmalar) üstte ortada. Kitapta aynı kod: PICTURE BOOK APP\UYGULAMA\gosteri.js.
    function logoYerlestir() {
      const lg = document.getElementById('gosteri-logo'); if (!lg) return;
      const d = [...document.querySelectorAll('.sayfa-ust .ikon-dugme')].find(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.left < 80 && b.top >= 0 && b.top < 120; });
      if (d) { const b = d.getBoundingClientRect(); lg.classList.add('kosede'); lg.style.left = Math.round(b.left + b.width / 2 - 29) + 'px'; lg.style.top = Math.round(b.bottom + 3) + 'px'; document.body.classList.remove('g-logo-ust'); }
      else { lg.classList.remove('kosede'); lg.style.left = ''; lg.style.top = ''; document.body.classList.add('g-logo-ust'); }
    }
    const acilisSayfasi = !/\/(dunya|ders)\//.test(location.pathname);   // açılış sayfasında büyük logo zaten var
    if (acilisSayfasi) { } else if (document.body) logoKoy(); else addEventListener('DOMContentLoaded', logoKoy);
  }
  // 6 Aralık 2026, kullanıcı: "gösteri modunda premium hesap kullanıcısı gibi hareket edeceğiz". Video, gerçek bir premium kullanıcının gördüğünü gösterir:
  //  - tam sürüm açık: kayıtta tamSurum: true (100 bölge, 100 sesli sayfa, hediye kutusunda 100'lük yapboz açık; aşağıda her sayfa açılışında da korunur);
  //  - geliştirme anahtarı (ortak/gelistirme.js BISCO_KILITSIZ) gösteride kapalı: ilerideki bölge ve duraklar sırası gelince açılır,
  //    karakterler 20 yıldızla açılır. gelistirme.js bu dosyadan sonra yüklenir; atamasını yok saymak için özellik salt okunur false yapılır.
  try { Object.defineProperty(window, 'BISCO_KILITSIZ', { configurable: true, get: () => false, set: () => { } }); } catch (e) { }
  const HARITA_MODU = !!ayar.harita, BAS = A.has('gosteri') && (A.has('bas') || !HARITA_MODU);

  // ---- 1) geçici kayıt: gerçek ilerleme korunur. Harita biçiminde sessionStorage'da (sayfalar arası), tek sayfada bellekte. ----
  const bellek = new Map(), ss = (() => { try { return sessionStorage; } catch (e) { return null; } })();
  const kalici = HARITA_MODU && ss;
  const sahte = {
    getItem: k => kalici ? ss.getItem(KAYIT_ON + k) : (bellek.has(String(k)) ? bellek.get(String(k)) : null),
    setItem: (k, v) => { if (kalici) ss.setItem(KAYIT_ON + k, String(v)); else bellek.set(String(k), String(v)); },
    removeItem: k => { if (kalici) ss.removeItem(KAYIT_ON + k); else bellek.delete(String(k)); },
    clear: () => { if (kalici) Object.keys(ss).filter(k => k.startsWith(KAYIT_ON)).forEach(k => ss.removeItem(k)); else bellek.clear(); },
    key: i => (kalici ? Object.keys(ss).filter(k => k.startsWith(KAYIT_ON)).map(k => k.slice(KAYIT_ON.length)) : [...bellek.keys()])[i] ?? null,
    get length() { return kalici ? Object.keys(ss).filter(k => k.startsWith(KAYIT_ON)).length : bellek.size; }
  };
  try { Object.defineProperty(window, 'localStorage', { configurable: true, get: () => sahte }); } catch (e) { }
  // 12 Aralık 2026, kullanıcı: "her video bir öncekinin devamı niteliğinde olacak, yıldız kazandıkça karakter açılacak". Stüdyo önceki temanın
  // bitişinde sakladığı kayıtları (ilerleme, yıldız, pul, karakterler, haritadaki yer) sessionStorage'a yazıp &devam=1 ile açar: tema oradan sürer.
  const DEVAM = BAS && HARITA_MODU && A.has('devam') && !!sahte.getItem('bisco-words-ilerleme');
  if (DEVAM) {
    try { const k = JSON.parse(sahte.getItem('bisco-words-ilerleme')); k.tamSurum = true; sahte.setItem('bisco-words-ilerleme', JSON.stringify(k)); } catch (e) { }
    if (ss) ss.setItem(AYAR_ANAHTAR, JSON.stringify(ayar));
  } else if (BAS) {
    // baştan: önceki bölgeler bitmiş (pul, 3 yıldız), bu bölge hiç oynanmamış; harita Kid'i bu bölgenin ilk durağında gösterir
    sahte.clear();
    const t = new Date().toLocaleDateString('sv'), k = { mod: ayar.mod, anaDil: ayar.dil, rehber: 'kapali', rehberYazi: false, tamSurum: true, sayfalar: {}, sayfaGor: {}, dersler: {}, konus: {}, parca: {}, parcaV: 1 };   // parca: telaffuz durağının yapboz parçası (11 Aralık 2026)
    // 3 Aralık 2026, kullanıcı: "ilk açılışta anadil seçilsin hızlı bir şekilde ben ne seçtiysem". Tema 1 videosu uygulamanın ilk açılışı gibi başlar:
    // önce ana dil, sonra "Learn the spelling too?" sorusu çıkar (3 Aralık 2026'dan beri bu sırayla), parmak stüdyoda seçilen cevaplara hızlıca dokunur.
    if (HARITA_MODU && ayar.bolge === 1 && !(ayar.mod === 'yazili' && ayar.dil === 'en')) { delete k.mod; delete k.anaDil; }
    // Diorama Shorts: önceki bölgeler bitmiş sayılmaz (harita her videoda yeni kullanıcınınki gibi); bolge yalnızca turun ilk dioramasıdır
    for (let b = 1; b < ayar.bolge && !ayar.diorama; b++) { k.sayfalar[b] = t; k.sayfaGor[b] = t; for (const d of [1, 2, 3, 4]) k.dersler[b + '-' + d] = { yildiz: 3, son: t }; k.konus[b] = { t, n: 10, atla: false, mik: true, tani: 10 }; k.parca[b] = t; }
    sahte.setItem('bisco-words-ilerleme', JSON.stringify(k));
    if (!ayar.acilis) sahte.setItem('bisco-words-hikaye', t);   // açılıştan başlayan gösteride ilk kullanıcı kapağı ve hikâye çıkar (parmak geçer)
    if (HARITA_MODU && ss) ss.setItem(AYAR_ANAHTAR, JSON.stringify(ayar));
  } else {
    // sayfalar arası geçişte de premium kalır (kayıt başka bir yerde yeniden yazılıp tamSurum düşerse)
    try { const k = JSON.parse(sahte.getItem('bisco-words-ilerleme') || 'null'); if (k && !k.tamSurum) { k.tamSurum = true; sahte.setItem('bisco-words-ilerleme', JSON.stringify(k)); } } catch (e) { }
  }

  // ---- 1b) karakterler (5 Aralık 2026; 17 Aralık 2026'da yeni akışa uyarlandı) ----
  // 17 Aralık 2026, kullanıcı: "1.derste 3 yıldızı toplarsa da bir karakter açılsın" ve "Kumbara kalksın". Kumbara (20 yıldızla açma) ve parmağın kumbaraya
  // dokunup karakter açtığı adım kalktı (eski hali: gosteri.js.20261217-kumbara.eski). Tema N'nin karakteri Ders 1 3 yıldızla bitince haritaya dönüşte
  // kendiliğinden açılır: gölgeden çıkar, ortada hareketini yapar, karakter düğmesine iner (dunya karakterYenilikler). Parmak bu sırada dokunmaz (S.acilis).
  // Baştan açılışta önceki bölgelerin Ders 1'i 3 yıldızlı yazıldığı için onların karakterleri açık sayılır (karakterler.js kazanildi); devam eden temada önceki videonun kaydı.
  // Karakter kilitleri gösteride geliştirme anahtarına (BISCO_KILITSIZ) bakmaz.
  const KAR_KAYIT = 'bisco-words-karakter';
  // 15 Aralık 2026, kullanıcı: "yıldız kazandıkça yeni karakter açılsın ama biscokid tekrar seçilsin ve oyuna onunla devam edilsin hep".
  // Gösteride yeni açılan karakter eşlikçi yapılmaz (karakterler.js karsila), yürüyen hep odada seçili olan (başta BiscoKid).
  window.BISCO_AVATAR = () => { try { const k = JSON.parse(sahte.getItem(KAR_KAYIT)) || {}; return k.secili && (k.acik || []).includes(k.secili) ? k.secili : 'biscokid'; } catch (e) { return 'biscokid'; } };
  // 13 Aralık 2026, kullanıcı: "tüm diorama çekimleri biscokid ile" (karakter Shorts'larına benzemesin): Diorama Shorts'ta yürüyen hep BiscoKid
  if (ayar.diorama) window.BISCO_AVATAR = () => 'biscokid';

  const YANLIS = ayar.yanlis || 0;
  const HIZ = ayar.hiz || 1;   // düşünme ve parmak hızları (sesler değişmez)
  const w = ms => new Promise(r => setTimeout(r, ms / HIZ));
  const duraksa = (a, b) => w(a + Math.random() * (b - a));                      // "düşünme" payı: dokunuşlar makine gibi görünmesin
  const ilet = (durum, ek) => { try { parent.postMessage(Object.assign({ bisco: 'gosteri', durum, bolge: ayar.bolge }, ek || {}), '*'); } catch (e) { } };

  // ---- 2) parmak: rehberin eldiveni; gider, basar, halka çıkar, sonra öğeye tıklanır ----
  const KOK = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/gosteri\.js.*$/, '');
  // ---- abone ol animasyonu (11 Aralık 2026, kullanıcı: "video içinde de subscribe butonunu seçmesi için bir animasyon çıksın aşağıda") ----
  // Altta kırmızı SUBSCRIBE düğmesi ve zil gelir, eldiven dokunur, düğme griye döner (SUBSCRIBED ✓), zil sallanır, sonra gider (~4,5 sn).
  // Harita gösterisinde (App Theme Walkthrough) sesli sayfada ve ortada (3. ders) birer kez, sonuncusu outro'da (12 Aralık 2026; haritaSurucu aboneZamani);
  // haritasız ders gösterisinde videonun 8. saniyesinde bir kez. Sürücüyü durdurmaz. YouTube logosu yok. Dokunmayı engellemez. Kitap gösterisinde aynı kod: PICTURE BOOK APP\UYGULAMA\gosteri.js.
  const ABONE_EL = KOK + 'gorseller/rehber/eldiven.png';
  const bekleMs = ms => new Promise(r => setTimeout(r, ms));
  async function abone() {
    if (!document.getElementById('g-abone-stil')) {
      const s = document.createElement('style'); s.id = 'g-abone-stil';
      s.textContent = `.g-abone{position:fixed;left:50%;bottom:calc(112px + env(safe-area-inset-bottom));transform:translate(-50%,40px) scale(.8);opacity:0;z-index:2147483000;pointer-events:none;transition:transform .45s cubic-bezier(.3,1.5,.6,1),opacity .3s}
.g-abone.gel{transform:translate(-50%,0) scale(1);opacity:1}
.g-abone.git{transform:translate(-50%,30px) scale(.8);opacity:0}
.g-abone-dugme{display:flex;align-items:center;gap:8px;background:#E0392B;color:#fff;padding:11px 20px 11px 15px;border-radius:999px;font:800 19px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.6px;white-space:nowrap;box-shadow:0 4px 0 #A3261B,0 8px 18px rgba(0,0,0,.28);transition:background .25s,box-shadow .25s}
.g-abone-dugme svg{width:22px;height:22px;fill:#fff;transform-origin:50% 12%}
.g-abone.abone .g-abone-dugme{background:#8C8C8C;box-shadow:0 4px 0 #626262,0 8px 18px rgba(0,0,0,.22)}
.g-abone.abone svg{animation:gAboneZil .5s ease-in-out 3}
@keyframes gAboneZil{0%,100%{transform:rotate(0)}25%{transform:rotate(20deg)}75%{transform:rotate(-20deg)}}
.g-abone-el{position:absolute;left:50%;top:50%;width:48px;height:72px;transform:translate(70px,60px);opacity:0;transition:transform .55s cubic-bezier(.4,0,.2,1),opacity .25s;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}
.g-abone.yaklas .g-abone-el{transform:translate(-8px,-4px);opacity:1}
.g-abone.bas .g-abone-el{transform:translate(-8px,-4px) scale(.86)}`;
      document.head.appendChild(s);
    }
    const k = document.createElement('div'); k.className = 'g-abone';
    k.innerHTML = '<div class="g-abone-dugme"><svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg><span>SUBSCRIBE</span></div><img class="g-abone-el" alt="" draggable="false">';
    k.querySelector('img').src = ABONE_EL;
    document.body.appendChild(k);
    await bekleMs(60); k.classList.add('gel');
    await bekleMs(800); k.classList.add('yaklas');
    await bekleMs(700); k.classList.add('bas');
    await bekleMs(160); k.classList.add('abone'); k.querySelector('span').textContent = 'SUBSCRIBED ✓'; k.classList.remove('bas');
    await bekleMs(1900); k.classList.add('git');
    await bekleMs(500); k.remove();
  }
  // 12 Aralık 2026, kullanıcı: Picture Book gösterisindeki gibi parmak %70 boy, %60 opak ("Evet, yap"; PICTURE BOOK APP\UYGULAMA\gosteri.js EL_OLCEK, EL_SAYDAM).
  // Abone ol animasyonundaki el bunun dışında: tam görünür kalır (11 Aralık, kullanıcı: "saydam olmasına gerek yok").
  const EL_OLCEK = 0.7, EL_SAYDAM = 0.6;
  const UC = { x: 20 * EL_OLCEK, y: 3 * EL_OLCEK };   // parmak ucu (eldiven resminde)
  let parmak = null, halkaKok = null;
  function parmakKur() {
    if (parmak) return;
    const s = document.createElement('style');
    s.textContent = `#gosteri-parmak{position:fixed;left:0;top:0;width:${Math.round(64 * EL_OLCEK)}px;height:${Math.round(96 * EL_OLCEK)}px;z-index:45000;pointer-events:none;transition:transform .6s cubic-bezier(.4,0,.2,1),opacity .3s;filter:drop-shadow(0 6px 5px rgba(0,0,0,.35));opacity:0}
#gosteri-parmak img{display:block;width:100%;height:100%;transform-origin:${UC.x}px ${UC.y}px;transition:transform .14s}
#gosteri-parmak.bas img{transform:scale(.86)}
.gosteri-halka{position:fixed;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:4px solid #FFD23F;z-index:44999;pointer-events:none;animation:gosteriHalka .6s ease-out forwards}
@keyframes gosteriHalka{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}`;
    document.head.appendChild(s);
    parmak = document.createElement('div'); parmak.id = 'gosteri-parmak';
    parmak.innerHTML = `<img src="${KOK}gorseller/rehber/eldiven.png" alt="" draggable="false">`;
    document.body.appendChild(parmak);
    parmak.style.transition = 'none'; parmak.style.transform = `translate(${innerWidth * .72}px,${innerHeight * .82}px)`; void parmak.offsetWidth; parmak.style.transition = '';
    halkaKok = document.body;
  }
  const gorunur = e => { if (!e || !e.isConnected || e.hidden) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false;
    const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.display !== 'none'; };   // saydamlığa bakılmaz: giriş animasyonu 0'dan başlar
  async function dokun(e, sonra) {
    if (!gorunur(e)) return false;
    parmakKur(); parmak.style.opacity = String(EL_SAYDAM);
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    parmak.style.transform = `translate(${x - UC.x}px,${y - UC.y}px)`;
    await w(620);
    if (!e.isConnected) return false;
    parmak.classList.add('bas');
    const h = document.createElement('div'); h.className = 'gosteri-halka'; h.style.left = x + 'px'; h.style.top = y + 'px'; halkaKok.appendChild(h); setTimeout(() => h.remove(), 700);
    await w(120); e.click(); await w(150); parmak.classList.remove('bas');
    await w(sonra == null ? 300 : sonra);
    return true;
  }
  const $ = s => document.querySelector(s);
  const $$ = (s, k) => [...(k || document).querySelectorAll(s)];
  // sayfanın genel değişkenleri (D, BOLGE_NO, calan …) sayfa betiğinde; çalışma anında okunur
  const kilitli = () => { try { return !!D.kilit; } catch (e) { return false; } };
  const kb = async (ms) => { const t = Date.now(); while (kilitli() && Date.now() - t < (ms || 9000)) await w(40); };
  const sesBitsin = async (ms) => { const t = Date.now(); while (Date.now() - t < (ms || 8000)) { let c = null; try { c = calan; } catch (e) { } if (!c) return; await w(60); } };
  const turBul = () => {
    if ($('.klavye')) return 11;
    if ($('.harf-taslar')) return 10;
    if ($('.eslestir')) { const ses = $('.es.ses'), yazi = $('.es.kelime'); return ses ? (yazi ? 7 : 3) : 8; }
    if ($('.ses-secenekler')) return $('.dy-resim.yakin') ? 6 : 2;
    if ($('.dy.evet')) return 4;
    if ($('.secenekler.yazi')) return 9;
    if ($('.secenekler')) return 1;
    return 0;
  };

  // ---- 3) sürücü ----
  const islenen = new WeakSet(), yanlisDers = new Set();
  let bitti = false;
  async function soruOyna(soruEl, hd) {
    // derste en çok 1 yanlış: video doğal görünür, yıldız ve pul tehlikeye girmez
    let dersAnahtar = ''; try { dersAnahtar = BOLGE_NO + '-' + DERS_NO; } catch (e) { }
    const h = hd.s, tur = turBul(), yanlisYap = Math.random() < YANLIS && !yanlisDers.has(dersAnahtar);
    if (yanlisYap) yanlisDers.add(dersAnahtar);
    await sesBitsin(); await duraksa(500, 1000);
    if (tur === 11) {
      const kelime = hd.en.toLowerCase(), tus = c => $$('.tus', soruEl).find(t => t.textContent === c);
      const dolu = $$('.harf-kutu', soruEl).filter(k => k.classList.contains('dolu')).length;
      for (let i = dolu; i < kelime.length; i++) { const t = tus(kelime[i]); if (!t) break; await dokun(t, 120); }
      return;
    }
    if (tur === 10) {
      const kelime = hd.en.toLowerCase();
      for (let g = 0; g < 20; g++) {
        const kut = $$('.harf-kutu', soruEl); const i = kut.findIndex(k => k.classList.contains('bos') && !k.classList.contains('dolu')); if (i < 0) break;
        const dt = $$('.harf-tas:not(.kullanildi)', soruEl).find(t => t.dataset.h === kelime[i]); if (!dt) break;
        await dokun(dt, 200); await kb();
      }
      return;
    }
    if ([3, 7, 8].includes(tur)) {
      const sol = $$('.sutun:first-child .es', soruEl), sag = $$('.sutun:last-child .es', soruEl);
      for (const r of sol) {
        if (r.classList.contains('tamam') || !soruEl.isConnected) continue;
        await kb(); await dokun(r, 250); await sesBitsin(3000);
        const es = sag.find(x => x.dataset.s === r.dataset.s); if (!es) break;
        await duraksa(200, 500); await dokun(es, 350); await kb(); await sesBitsin(3000);
      }
      return;
    }
    if (tur === 2 || tur === 6) {
      const dug = $$('.ses-secenek', soruEl), onay = soruEl.querySelector('.onay');
      // çocuk gibi: önce bir iki sese dokunup dinler, sonra doğrusunu seçip ✓
      for (const d of dug.filter(x => x.dataset.s !== h).slice(0, 1)) { await dokun(d, 200); await sesBitsin(4000); }
      const dogru = dug.find(x => x.dataset.s === h); await dokun(dogru, 200); await sesBitsin(4000);
      if (yanlisYap) { /* 2 ve 6'da yanlış gösterilmez: akış uzar */ }
      await duraksa(200, 400); if (!soruEl.querySelector('.ses-secenek.dogru')) await dokun(onay, 300);
      await kb(); return;
    }
    if (tur === 4) {
      // 12 Aralık 2026: doğru düğme sorunun kendisinde yazılı (.dy-dugmeler data-dogru: evet | hayir). Eskiden resim dosyasının adına bakılıyordu;
      // aile kelimelerinde (grandma, mom …) resim karakter klasöründen geldiği için ad tutmuyor, parmak ✗'e basıp tema 1'de takılıyordu.
      const dd = (soruEl.querySelector('.dy-dugmeler') || {}).dataset || {};
      const ad = (RESIM[h] || '').split('/').pop(); const im = soruEl.querySelector('.dy-resim img');
      const eslesir = dd.dogru ? dd.dogru === 'evet' : !!(im && ad && decodeURI(im.src).endsWith('/' + ad));
      const dogru = soruEl.querySelector(eslesir ? '.dy.evet' : '.dy.hayir'), yanlis = soruEl.querySelector(eslesir ? '.dy.hayir' : '.dy.evet');
      if (yanlisYap) { await dokun(yanlis, 300); await kb(); await sesBitsin(3000); await duraksa(300, 600); }
      await dokun(dogru, 300); await kb(); return;
    }
    const secs = $$('.secenek', soruEl);
    if (yanlisYap) { const yl = secs.find(x => x.dataset.s !== h); if (yl) { await dokun(yl, 300); await kb(); await sesBitsin(3000); await duraksa(400, 800); } }
    const d = secs.find(x => x.dataset.s === h); if (d) await dokun(d, 300);
    await kb();
  }
  async function cumleOyna(s) {
    await sesBitsin(); await duraksa(500, 900);
    const ileri = s.querySelector('.devam');
    if (ileri) { if (!await dokun(ileri, 300)) islenen.delete(s); return; }   // dokunulamadıysa sonraki turda yeniden denenir
    if (s.querySelector('.serit-secenekler')) { await dokun(s.querySelector('[data-dogru]'), 300); await kb(); return; }
    if (s.dataset.dogru) { await dokun(s.querySelector(`.secenek[data-s="${CSS.escape(s.dataset.dogru)}"]`), 300); await kb(); return; }
    if (s.dataset.cumle) for (const k of s.dataset.cumle.replace(/[.,!?]/g, '').split(/\s+/)) {
      const t = $$('.diz-tas:not(.kullanildi)', s).find(x => x.dataset.k === k); if (!t) break; await dokun(t, 150);
    }
    await kb();
  }
  async function sayfaOyna(kok) {
    await w(1200);
    for (let tur = 0; tur < 3; tur++) {
      const kalan = $$('.nokta:not(.dinlendi), .etiket:not(.dinlendi)', kok); if (!kalan.length) break;
      for (const n of kalan) {
        if (!kok.isConnected) return;
        await dokun(n, 150);
        const t = Date.now(); while (n.classList.contains('caliyor') && Date.now() - t < 7000) await w(60);
        await duraksa(250, 500);
      }
    }
    const t = Date.now(); let dv; while (!gorunur(dv = kok.querySelector('.sayfa-devam')) && Date.now() - t < 4000) await w(60);
    await w(900); await dokun(dv, 400);
  }
  // (17 Aralık 2026: kumbaradan karakter açan karakterSirada / karakterAc adımı kalktı; karakter Ders 1'in 3 yıldızıyla haritada kendiliğinden açılır, bkz. 1b)
  // haritanın açılış gösterileri (yıldız uçuşu, hediye kutusu, yeni karakter, Memory anahtarı) sürüyor mu: sürerken parmak dokunmaz
  const haritaMesgul = () => { try { if (S.acilis) return true; } catch (e) { } return !!document.querySelector('.bz-ortu,.kr-gelen,.mem-anahtar,.yb-ortu,.bs-kat,.bs-ucan,.bs-kapak,.hk-sahne'); };   // 17 Aralık 2026: yapboz parçası (Radio) ve sticker (konuşma) gösterileri de beklenir; ortak hediye kutusu da (.hk-sahne)
  // ---- Diorama Shorts (13 Aralık 2026) ----
  // Kullanıcı: "bir diorama shorts da yapmak isterim, kullanıcılar dioramanın zenginliğini görsünler diye önce oyun başlangıcı, pul videosunu atla, sonra da
  // gerekirse anadil seç, yazı seç, ve bizim saydam elimizle yavaş yavaş kaydırarak yukarı doğru çıkıp dioramaları göstereceğiz".
  // Harita alttan (1. bölge) yukarı doğru gider. Parmak ekrana basar ve aşağı çeker; harita parmakla birlikte kayar (yukarıdaki dioramalar iner), parmak kalkar,
  // yukarı döner, yeniden çeker … Her dioramanın ortası ekranın ortasına gelince DIO_BEKLE kadar durulur.
  const DIO_HIZ = 170;      // çekiş hızı (CSS piksel/sn); yavaş: izleyen ayrıntıyı görsün
  const DIO_BEKLE = 1400;   // her dioramada duruş (ms)
  const DIO_CEKIS = 0.42;   // bir çekişte en çok ekran boyunun bu kesri kadar kayar
  const yumusa = t => .5 - Math.cos(Math.PI * t) / 2;
  async function cek(mesafe) {   // haritayı mesafe kadar yukarı kaydırır (scrollTop azalır); parmak aynı yolu aşağı çeker
    const vh = kaydir.clientHeight, r = kaydir.getBoundingClientRect(), x = r.left + r.width * .62;
    const y0 = r.top + vh * .26, bas0 = kaydir.scrollTop, sure = Math.max(500, mesafe / DIO_HIZ * 1000);
    parmakKur(); parmak.style.opacity = String(EL_SAYDAM);
    parmak.style.transform = `translate(${x - UC.x}px,${y0 - UC.y}px)`; await w(560);   // basılacak yere gider
    parmak.classList.add('bas'); await w(140);
    parmak.style.transition = 'opacity .3s';                                      // çekişte parmak haritayla birebir gider
    await new Promise(son => { const t0 = performance.now(); const adim = t => { const k = Math.min(1, (t - t0) / sure), e = yumusa(k);
      kaydir.scrollTop = bas0 - mesafe * e; parmak.style.transform = `translate(${x - UC.x}px,${y0 + mesafe * e - UC.y}px)`;
      if (k < 1) requestAnimationFrame(adim); else son(); }; requestAnimationFrame(adim); });
    parmak.style.transition = ''; await w(90); parmak.classList.remove('bas');   // kalkar
  }
  const dioHedef = no => Math.max(0, alanUst(no - 1) + S.H * .5 - kaydir.clientHeight * .5);   // diorama no'nun ortası ekranın ortasında
  // 13 Aralık 2026: 11–20 kaydında video ilk 5 sn 1. bölgede açıldı, sonra 11'e atladı ve resim yüklenene kadar düz yeşil göründü (kayıt baştan kesildi).
  // Artık 1. dioramadan başlamayan videoda kamera ilk dioramaya "basladi" iletisinden (stüdyo kaydı o an başlatır) önce gider ve görünen resimler yüklenene kadar beklenir.
  async function dioramaBasaAtla() {
    let t = Date.now(); while (Date.now() - t < 10000) { try { if (S.H > 0 && kaydir.scrollHeight > kaydir.clientHeight) break; } catch (e) { } await w(100); }
    const no = Math.min(N, Math.max(1, ayar.bolge));
    t = Date.now(); while (Date.now() - t < 1500) { try { kaydir.scrollTop = dioHedef(no); } catch (e) { } await w(50); }   // haritanın kendi açılış kaydırmasını ezer
    const gorunenler = () => [...document.querySelectorAll('#dunya img')].filter(i => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; });
    t = Date.now(); while (Date.now() - t < 10000 && !gorunenler().every(i => i.complete && i.naturalWidth > 0)) { try { kaydir.scrollTop = dioHedef(no); } catch (e) { } await w(100); }
    await w(500);
  }
  async function dioramaTuru() {
    const ilk = Math.max(1, ayar.bolge), son = Math.min(N, Math.max(ilk, ayar.diorama));
    const t0 = Date.now();
    // 13 Aralık 2026, kullanıcı: "ilk videoda oyun girişi olacak diğerlerinde olmayacak": 1. dioramadan başlamayan video soru sormadan, doğrudan
    // kendi ilk dioramasında açılır (kamera oraya atlar; kaydırma oradan başlar)
    if (ilk > 1) { kaydir.scrollTop = dioHedef(ilk); await w(400); }   // (kayıt başlamadan dioramaBasaAtla zaten oraya getirdi)
    for (let no = ilk; no <= son; no++) {
      const vh = kaydir.clientHeight, hedef = Math.max(0, alanUst(no - 1) + S.H * .5 - vh * .5);   // dioramanın ortası ekranın ortasında
      let kalan = kaydir.scrollTop - hedef;
      while (kalan > 4) { const m = Math.min(kalan, vh * DIO_CEKIS); await cek(m); kalan = kaydir.scrollTop - hedef; if (kalan > 4) await w(160); }
      parmak && (parmak.style.transform = `translate(${innerWidth * .78}px,${innerHeight * .74}px)`);   // parmak kenara çekilir, diorama açıkta kalır
      await w(DIO_BEKLE);
      try { console.log('[diorama]', no, Math.round((Date.now() - t0) / 1000) + ' sn'); } catch (e) { }
    }
    // 13 Aralık 2026, kullanıcı: "bu sefer kaleyi de göstermeni isterim, az önce kale görünmedi". Son dioramaya (100) varan tur, yolun sonundaki
    // "Bisco English 2" kalesine (dunya/index.html bw2El) kadar aynı çekişlerle çıkar; kale ekranın ortasına gelince biraz daha uzun durulur.
    let kale = null; try { kale = son === N && typeof bw2El !== 'undefined' ? bw2El : null; } catch (e) { }
    if (kale) {
      const vh = kaydir.clientHeight;
      const kaleHedef = () => { const r = kale.getBoundingClientRect(), k = kaydir.getBoundingClientRect(); return Math.max(0, kaydir.scrollTop + (r.top + r.height * .5) - (k.top + vh * .5)); };
      let kalan = kaydir.scrollTop - kaleHedef();
      while (kalan > 4) { const m = Math.min(kalan, vh * DIO_CEKIS); await cek(m); const yeni = kaydir.scrollTop - kaleHedef(); if (yeni > kalan - 2) break; kalan = yeni; if (kalan > 4) await w(160); }
      parmak && (parmak.style.transform = `translate(${innerWidth * .78}px,${innerHeight * .74}px)`);
      await w(DIO_BEKLE + 1600);
      try { console.log('[diorama] kale', Math.round((Date.now() - t0) / 1000) + ' sn'); } catch (e) { }
    }
    await w(600); if (parmak) parmak.style.opacity = '0'; await w(500);
  }
  // ---- açılış sayfasından başlayan Diorama Shorts (13 Aralık 2026) ----
  // Kullanıcı: "oyuna ilk tıklayınca gökyüzündeki logomuzdan başlayacağız, pul hikayesi çıkarsa atla, dili seç, yazılıyı seç, karakter kavanozunu seç geri çık,
  // puzzle seç geri çık, pul seç geri çık (çok oyalanma bu odalarda, 2 saniye falan bekle çık) ve 1-10 gösterime başla".
  // 1) açılış sayfası (index.html): ilk kullanıcı kapağı (gökyüzü, logo, turuncu düğme) → dokun → hikâye videosu başlar → geç → açılış ekranı → Oyna → harita
  async function acilisSurucu() {
    const bekleEl = async (s, ms) => { const t = Date.now(); let e; while (!gorunur(e = $(s)) && Date.now() - t < (ms || 8000)) await w(80); return gorunur(e) ? e : null; };
    await bekleEl('.bh-kapak .bh-zemin', 6000);
    // ilk kayıtta kapakta 3 sn sessizlik oldu (hikâye kapağı müziği kısar): gösteride kapakta açılış müziği çalar, video başlarken yine kısılır
    const sesModu = v => { try { BiscoSes.videoModu(v); } catch (e) { } };
    sesModu(false);
    await w(300); ilet('basladi');                                                  // kayıt kapakla başlar
    await w(2200);
    const kapak = $('.bh-kapak');
    if (gorunur(kapak)) { sesModu(true); await dokun(kapak.querySelector('.bh-dugme') || kapak, 1800); }  // hikâye videosu (kendi sesiyle) başlar
    const gec = await bekleEl('.bh-ortu .bh-gec', 3000);
    if (gec) await dokun(gec, 1600);                                                // hikâye geçilir, açılış ekranı gelir
    const oyna = await bekleEl('#oyna', 5000);
    await w(600);
    if (oyna) await dokun(oyna, 400);                                               // "Let's go!", kamera adaya dalar, harita açılır
  }
  // 2) haritada sorulardan sonra, turdan önce: karakter kavanozu, yapboz ve pul defteri sırayla açılıp ~2 sn sonra kapanır.
  // Yapılanlar sekmenin sessionStorage'ında (pul defteri kapanınca harita yeniden yüklenir). true dönerse sürücü döngüyü yeniden dener.
  const VITRIN_KAYIT = KAYIT_ON + 'gosteri-vitrin';   // stüdyo her videoda bisco-gosteri-kayit:* anahtarlarını temizler
  const vitrinYapilan = () => { try { return JSON.parse(ss.getItem(VITRIN_KAYIT) || '[]'); } catch (e) { return []; } };
  const vitrinIsaretle = a => { try { ss.setItem(VITRIN_KAYIT, JSON.stringify(vitrinYapilan().concat(a))); } catch (e) { } };
  const VITRIN_BEKLE = 2000;
  async function vitrinTuru() {
    const yapilan = vitrinYapilan();
    if (!yapilan.includes('kavanoz')) {
      vitrinIsaretle('kavanoz');
      await duraksa(700, 1000);
      if (await dokun($('#karakterD') || $('#kumbaraD'), 300)) {                // 17 Aralık 2026: kumbaranın yerinde karakter odası düğmesi
        const t = Date.now(); while (!$('.bo-ortu') && Date.now() - t < 3000) await w(60);
        await w(VITRIN_BEKLE);
        const oda = $('.bo-ortu'); if (oda) await dokun(oda.querySelector('.bo-kapat'), 700);
      }
      return true;
    }
    if (!yapilan.includes('yapboz')) {
      vitrinIsaretle('yapboz');
      if (await dokun($('#yapbozD'), 300)) {
        const t = Date.now(); while (!$('.yp-ortu') && Date.now() - t < 3000) await w(60);
        await w(VITRIN_BEKLE);
        const o = $('.yp-ortu'); if (o) await dokun(o.querySelector('.bo-kapat'), 700);
      }
      return true;
    }
    if (!yapilan.includes('pul')) {
      vitrinIsaretle('pul');
      if (await dokun($('#albumD'), 300)) {
        // pul defteri haritanın üstündeki çerçevede açılır (önce kapağı 3B açılır); geri düğmesi haritaya döner, harita yeniden yüklenir
        let t = Date.now(), geri = null;
        while (Date.now() - t < 8000) { try { const d = $('#dersCerceve').contentDocument; geri = d && d.querySelector('.album') && d.querySelector('.sayfa-ust .ikon-dugme'); } catch (e) { } if (geri) break; await w(100); }
        // ders çerçevesi açılınca harita müziği susar, pul defterinin kendi müziği yok (ilk kayıtta 9 sn sessizlik): gösteride harita müziği sürer
        try { BiscoSes.videoModu(false); } catch (e) { }
        await w(VITRIN_BEKLE + 1200);                                               // kapağın açılışı (~1 sn) + 2 sn
        if (geri && geri.isConnected) { await dokun(geri, 300); await w(6000); }   // sayfa yeniden yüklenir; bu sürücü orada biter
      }
      return true;
    }
    return false;
  }
  // harita: izleyici önce haritayı görür; parmak parlayan durağa dokunur, ders biter, Kid yürür … bölgenin pulu kazanılıp Kid sonraki bölgeye varınca biter
  async function haritaSurucu() {
    // 13 Aralık 2026, kullanıcı: "2yi tekrar çekeceğiz, müzik yok çünkü". Fon müziği ilk dokunuşla başlar (ortak/muzik.js); 11–20'de soru olmadığı, parmak yalnızca
    // kaydırdığı için hiç başlamadı. Diorama videosunda müzik kayıt başlamadan açılır (stüdyonun çerçevesi allow="autoplay": stüdyodaki tıklama sesi açar).
    // (açılıştan gelen ve pul defterinden dönen harita BAS değildir: müzik yine hemen başlar)
    if (ayar.diorama && window.BiscoSes) { try { BiscoSes.muzikBaslat(); BiscoSes.ac(); } catch (e) { } }
    if (BAS && ayar.diorama && ayar.bolge > 1) await dioramaBasaAtla();
    const t0 = Date.now(); let sonImza = '', imzaZaman = Date.now();
    if (BAS) ilet('basladi');
    // abone ol animasyonu (12 Aralık 2026, kullanıcı: "subscribe sonda outroda çıkıyor zaten, başta da çıksın sesli sayfa bir de ortada çıksa yeter galiba"):
    // 1) sesli sayfa açıldıktan 5 sn sonra, 2) ortada: 3. ders açıldıktan 15 sn sonra (tema 1 ve 2 önizlemesinde videonun ~%45–50'si). Sonuncusu outro'da (walkthrough-hazirla.ps1).
    // harita sayfası her dersten dönüşte yeniden yüklenir (BAS yalnızca ilk yüklemede doğru): çıkanlar sekmenin sessionStorage'ında tutulur
    // (stüdyo her temada bisco-gosteri* anahtarlarını temizler, yeni temada yeniden çıkar)
    const ABONE_KAYIT = 'bisco-gosteri-abone';
    const aboneZamani = src => {
      const m = /[?&]ders=(\d+)/.exec(src || ''); if (!m) return;
      const gecikme = { 5: 5000, 3: 15000 }[m[1]]; if (gecikme == null) return;
      let cikan = []; try { cikan = JSON.parse(ss.getItem(ABONE_KAYIT) || '[]'); } catch (e) { }
      if (cikan.includes(m[1])) return;
      cikan.push(m[1]); try { ss.setItem(ABONE_KAYIT, JSON.stringify(cikan)); } catch (e) { }
      setTimeout(() => { abone().catch(() => { }); }, gecikme);
    };
    await w(BAS ? 2800 : 600);
    for (;;) {
      await w(200);
      let n = 0, kidG = -1, yuruyor = true, pulVar = false;
      try { n = ilerlemeHesapla(); kidG = S.kidG; yuruyor = S.yuruyor || S.n !== n; pulVar = !!(dersKaydi().sayfalar || {})[ayar.bolge]; } catch (e) { }
      const imza = n + '-' + kidG + '-' + yuruyor;
      if (imza !== sonImza) { sonImza = imza; imzaZaman = Date.now(); }
      else if (Date.now() - imzaZaman > 60000) { ilet('takildi', { sn: Math.round((Date.now() - t0) / 1000), yer: 'harita ' + imza }); return; }
      // ilk açılış sorusu (tema 1): önce kol, sonra ana dil; seçilen dil listede görünmüyorsa kaydırılır
      const soru = document.querySelector('.bd-ortu');
      if (soru) {
        await w(900);
        const kol = soru.querySelector(`.bd-kart[data-m="${ayar.mod}"]`);
        if (kol) { await dokun(kol, ayar.mod === 'yazili' ? 700 : 1800); continue; }
        const dil = [...soru.querySelectorAll('.bd-dil')].find(b => b.lang === ayar.dil);
        if (dil) { dil.scrollIntoView({ block: 'center', behavior: 'smooth' }); await w(700); await dokun(dil, 1800); continue; }   // sonra harita biraz görünsün
        const kapat = soru.querySelector('.bd-kapat'); if (kapat) await dokun(kapat, 300);
        continue;
      }
      // Diorama Shorts: sorular yanıtlanınca ders oynanmaz; parmak haritayı yavaşça kaydırıp dioramaları gezer, sonda video biter
      if (ayar.diorama) {
        if (window.BiscoDil && !BiscoDil.secildi()) continue;
        if (yuruyor || document.querySelector('.bo-ortu')) continue;
        if (ayar.acilis && await vitrinTuru()) continue;   // pul defteri haritayı yeniden yükler; yüklenen sayfa kalan adımlardan sürer
        await w(1500);
        await dioramaTuru();
        ilet('bitti', { sn: Math.round((Date.now() - t0) / 1000) }); return;
      }
      // ders haritanın üstünde bir çerçevede (#dersCerceve) oynar: o sürerken harita bekler (dersin kendi sürücüsü var; takılırsa iletisi aşağıda stüdyoya geçer)
      { const dc = document.getElementById('dersCerceve'); if (dc) { aboneZamani(dc.src); imzaZaman = Date.now(); continue; } }
      if (yuruyor || document.querySelector('.bo-ortu')) continue;
      if (haritaMesgul()) continue;                                               // yeni karakter ya da anahtar gösterisi bitsin (17 Aralık 2026; 60 sn takılma sınırı sürer)
      // 12 Aralık 2026: tema 1'in başında karakter yolun başındaki START noktasında bekler (kidG −1, 5 Aralık'tan beri); ilk durağa dokununca yürür
      if (kidG !== Math.min(n, DUGUM.length - 1) && !(kidG < 0 && n === 0)) continue;
      if (pulVar) { await w(3200); if (parmak) parmak.style.opacity = '0'; await w(500); ilet('bitti', { sn: Math.round((Date.now() - t0) / 1000) }); return; }
      const e = durakEl[n]; if (!e) continue;
      await duraksa(900, 1300);
      if (await dokun(e, 400)) { await w(8000); }   // sayfa derse geçer; geçmezse yeniden denenir
    }
  }
  async function surucu() {
    const t0 = Date.now(); let sonImza = '', imzaZaman = Date.now(), acilisGoruldu = false;
    if (BAS) { ilet('basladi'); setTimeout(() => { abone().catch(() => { }); }, 8000); }   // abone ol animasyonu: videonun 8. saniyesinde
    while (!bitti) {
      try { await adim(); } catch (e) { window.__gosteriHata = String(e && e.stack || e); ilet('hata', { mesaj: String(e && e.message || e) }); await w(500); }
    }
    if (parmak) parmak.style.opacity = '0';
    async function adim() {
      await w(120);
      // takılma: ekran 60 sn değişmezse bitir (stüdyo kaydı keser, sıradakine geçer)
      const imza = (() => { try { return BOLGE_NO + '-' + DERS_NO + '-' + D.yapilan + '-' + (D.cumleYapilan || 0) + '-' + ($('#sahne').firstElementChild || {}).className + '-' + !$('#ortu').hidden + '-' + $$('.konus-k.tamam').length + '-' + $$('.telaffuz-ekran .sayfa-sayac i.yesil, .telaffuz-ekran .sayfa-sayac i.sari, .telaffuz-ekran .sayfa-sayac i.gri, .telaffuz-ekran .sayfa-sayac i.dolu').length + '-' + !!$('.telaffuz-ekran .sayfa-devam'); } catch (e) { return ''; } })();
      if (imza !== sonImza) { sonImza = imza; imzaZaman = Date.now(); }
      else if (Date.now() - imzaZaman > 60000) { bitti = true; ilet('takildi', { sn: Math.round((Date.now() - t0) / 1000), yer: imza }); return; }
      // ses kilidi düğmesi (tarayıcı sesi engellediyse)
      const kilit = $('.ses-kilit-dugme'); if (gorunur(kilit)) { await dokun(kilit, 200); return; }
      // son: pul defteri açık, ileri düğmesi çıktı → Kid ve Cousin sevinirken birkaç saniye daha, sonra bitti
      // harita biçiminde ileri düğmesine dokunulur: haritaya dönülür, Kid yürür (konuşma durağının sonu da bu düğmeyi kullanır)
      const pul = $('.pul-devam'); if (gorunur(pul)) {
        await w(4500);
        if (HARITA_MODU) { if (await dokun(pul, 300)) { bitti = true; } return; }
        // bitişteki abone animasyonu kaldırıldı (11 Aralık 2026): abone çağrısı 8. saniyede ve sona eklenen indirme outro'sunda var
        bitti = true; if (parmak) parmak.style.opacity = '0'; await w(500); ilet('bitti', { sn: Math.round((Date.now() - t0) / 1000) }); return; }
      const ortu = $('#ortu');
      if (ortu && !ortu.hidden) { const d = ortu.querySelector('.devam'); if (gorunur(d)) { await sesBitsin(); await duraksa(500, 900); await dokun(d, 300); } return; }
      const acilis = $('.acilis');
      if (acilis) { if (!acilisGoruldu) { acilisGoruldu = true; await w(1600); } const o = acilis.querySelector('.oynat'); if (gorunur(o)) await dokun(o, 500); return; }
      // 12 Aralık 2026: telaffuz durağı (bul ve söyle; sesli sayfa gibi .sayfa-ekran ama sesli sayfa değil). Sayfa gösteride kendisi ilerler, Puck söyler;
      // parmak yalnızca aranan işarete (data-gosteri-hedef) dokunur, sonda ileri düğmesine basar.
      const tel = $('.telaffuz-ekran');
      if (tel) {
        const hd = tel.querySelector('[data-gosteri-hedef]');
        if (hd && !islenen.has(hd)) { islenen.add(hd); await sesBitsin(3000); await duraksa(300, 600); if (hd.dataset.gosteriHedef) await dokun(hd, 300); return; }
        const dv = tel.querySelector('.sayfa-devam');
        if (gorunur(dv) && !islenen.has(dv)) { islenen.add(dv); await sesBitsin(); await w(1500); if (!await dokun(dv, 400)) islenen.delete(dv); }
        return;
      }
      const sayfa = $('.sayfa-ekran'); if (sayfa && sayfa.querySelector('.sayfa') && !islenen.has(sayfa)) { islenen.add(sayfa); await sayfaOyna(sayfa); return; }
      const bitis = $('.bitis');
      if (bitis) {
        if (islenen.has(bitis)) return;
        const dev = bitis.querySelector('.devam'); if (!gorunur(dev)) return;
        islenen.add(bitis); await w(1500); await sesBitsin(); await w(700); if (!await dokun(dev, 400)) islenen.delete(bitis); return;
      }
      let cumle = false; try { cumle = D.cumleBitti; } catch (e) { }
      const s = $('.soru');
      if (cumle && s) {
        await kb(); if (!s.isConnected || islenen.has(s)) return;
        const ileri = s.querySelector('.devam'); if (ileri && ileri.style.visibility === 'hidden') return;
        islenen.add(s); await cumleOyna(s); return;
      }
      if (s && !islenen.has(s)) {
        await kb(); if (!s.isConnected) return;
        let y = null; try { y = D.kuyruk[0]; } catch (e) { }
        if (!y || !y.sabit) return;
        islenen.add(s); await soruOyna(s, y.sabit); return;
      }
    }
  }
  const haritada = location.pathname.includes('/dunya/');
  // haritanın içindeki ders çerçevesi takılırsa (60 sn değişmezse) ileti stüdyoya geçer: kayıt kesilir, sıradaki temaya geçilir
  if (haritada) addEventListener('message', e => {
    const m = e.data, c = document.getElementById('dersCerceve');
    if (m && m.bisco === 'gosteri' && c && e.source === c.contentWindow && m.durum === 'takildi') ilet('takildi', { sn: m.sn, yer: 'ders ' + (m.yer || '') });
  });
  // Diorama Shorts'ta ders sayfası yalnızca pul defteri için açılır (vitrinTuru): orada ders sürücüsü çalışmaz, haritadaki sürücü geri düğmesine dokunur
  const dersSayfasi = location.pathname.includes('/ders/');
  // 13 Aralık 2026: açılıştan gelen 1–10 kaydında haritada 1,5 sn tam sessizlik kaldı (sürücü ve müzik sayfanın 'load' olayını, yani bütün resimleri bekliyordu).
  // Diorama gösterisinde harita müziği sayfa kurulur kurulmaz (DOMContentLoaded; muzik.js bu dosyadan sonra yüklenir) başlar.
  if (haritada && ayar.diorama) document.addEventListener('DOMContentLoaded', () => { try { BiscoSes.muzikBaslat(); BiscoSes.ac(); } catch (e) { } });
  addEventListener('load', () => setTimeout(haritada ? haritaSurucu : !/\/(dunya|ders)\//.test(location.pathname) ? (ayar.acilis ? acilisSurucu : () => { }) : (ayar.diorama && dersSayfasi ? () => { } : surucu), 300));
})();
