// Bisco English Words · karakterlerin özel hareketleri ve sahne çizimi (13 Aralık 2026).
// Kullanıcı: "oyun içinde bir karakter seçilince animasyonlu bir şekilde ön plana çıksın ve bir hareket yapsın", "her karakterin farklı bir özel animasyonu
// olursa daha iyi olur bence, seçilince onu yapar", "bunları flow videosu kullanmadan yapabilirsek harika olur".
// Flow videosu yok: var olan duruş ve poz resimleri (karakter-hareket.js POZ tablosu) canvas üstünde dönüşümlerle oynatılır, üstüne parçacık efekti çizilir.
// Aynı çizim iki yerde kullanılır:
//   1. Karakter odası: açık bir karaktere dokununca karakter kartından büyüyerek ekranın ortasına gelir, kendi özel hareketini yapar, kartına döner (goster).
//   2. Hareket short stüdyosu (gosteri/hareket-short.html): 1080×1920 canvas'a aynı hareketler ve Bisco yazıları çizilir, kaydedilir (ciz).
// Her karakterin özel hareketi = bir hareket türü + bir parçacık türü; 51 karakterde bu ikili hiç tekrarlanmaz (KARAKTER tablosu).
// Kullanım:
//   await BiscoOzel.hazirla('bear')                                     → duruş ve poz resimleri yüklenir
//   BiscoOzel.ciz(ctx, { k, hareket: 'ozel', ms, cx, by, H })           → ms anındaki kareyi çizer (by: ayak çizgisi, H: karakter boyu, piksel)
//   await BiscoOzel.goster('bear', { kaynak: kartElemani, ses: BiscoSes, kelime: 'bear' })
// Gerekli: ortak/karakter-hareket.js (resim yolları ve poz katsayıları).
window.BiscoOzel = (function () {
  'use strict';
  const H_ = () => window.BiscoHareket;
  const BURASI = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/karakter-ozel\.js.*$/, '');
  // ---- hareketli klipler (13 Aralık 2026, kullanıcı: "evet, klipleri short stüdyosuna bağla") ----
  // BiscoKid, BiscoCousin, BiscoMom, BiscoDad, BiscoSister (16 Aralık 2026), BiscoBrother, BiscoUncle (17 Aralık 2026) BiscoAunt (18 Aralık 2026), BiscoGrandma (20 Aralık 2026) ve BiscoGrandpa'nın (22 Aralık 2026) Flow klipleri (kollar ve yüz gerçekten hareket eder). Sayfa gorseller/karakter-klip/hd/klipler.js'i
  // yüklediyse (window.BISCO_KLIP_HD; gosteri\klip-hd.ps1 yazar, 720 piksel, 24 kare/sn) bu hareketler poz yerine klip kareleriyle çizilir.
  const KLIP_ESLE = { zipla: 'zipla', sevin: 'hopla', alkis: 'alkis', dusun: 'dusun', guldur: 'hopla', silk: 'silk' };
  // Klibi olan karakterde poz hareketi hiç kullanılmaz (13 Aralık 2026, kullanıcı: "hello super olanlarda karakter hareketi yok ve basit görünüyor
  // o titreşim gibi olanlar"): klibi olmayan hareket en yakın klibe bağlanır.
  const KLIP_YEDEK = { salla: 'zipla', ozel: 'hopla', sasir: 'zipla', uzgun: 'silk', hayir: 'silk' };
  // Klibi eski görünüşte kalan karakter klip yerine poz resimleriyle oynar (karakter odası ve hareket short stüdyosu). BiscoCousin 13–23 Aralık 2026'da
  // buradaydı (klipler örgülü, resimler kısa saçlıydı; kullanıcı: "Evet, resim oynasın"); klipler kısa saçla yenilenince çıkarıldı. Liste şimdi boş.
  const ESKI_KLIP = new Set([]);
  function klip(k, ad) {
    if (ESKI_KLIP.has(k)) return null;
    const K = window.BISCO_KLIP_HD, kad = KLIP_ESLE[ad] || KLIP_YEDEK[ad]; if (!K || !kad || !K.k[k] || !K.k[k][kad]) return null;
    const c = K.k[k][kad]; return { ad: kad, n: c.n, w: c.w, h: K.h, fps: K.fps, kol: K.kol, url: BURASI + 'gorseller/karakter-klip/hd/' + k + '-' + kad + '.webp', sure: c.n / K.fps * 1000 };
  }
  // ilk karede karakterin kutusu (zemin payı): çizimde ayak çizgisine ve boya hizalanır
  const klipKutu = new Map();
  function klipOlc(kl) {
    if (klipKutu.has(kl.url)) return Promise.resolve(); const i = img(kl.url);
    return i._hazir.then(ok => { if (!ok) return; const c = document.createElement('canvas'); c.width = kl.w; c.height = kl.h; const x = c.getContext('2d'); x.drawImage(i, 0, 0, kl.w, kl.h, 0, 0, kl.w, kl.h);
      const d = x.getImageData(0, 0, kl.w, kl.h).data; let a = kl.w, b = kl.h, cc = -1, e = -1;
      for (let yy = 0; yy < kl.h; yy += 2) for (let xx = 0; xx < kl.w; xx += 2) if (d[(yy * kl.w + xx) * 4 + 3] > 60) { if (xx < a) a = xx; if (xx > cc) cc = xx; if (yy < b) b = yy; e = yy; }
      if (e > 0) klipKutu.set(kl.url, { ust: b, alt: e, orta: (a + cc) / 2 }); });
  }

  // ---- yardımcılar ----
  const kel = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));          // a..b aralığında 0→1
  const yay = (t, a, b) => { if (t <= a || t >= b) return 0; const u = (t - a) / (b - a); return 4 * u * (1 - u); };   // 0→1→0 (parabol)
  const yumusak = u => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u)));
  const geriTep = u => { const c = 1.7; u = Math.max(0, Math.min(1, u)) - 1; return 1 + (c + 1) * u * u * u + c * u * u; };   // hafif aşıp yerine oturur
  const S = Math.sin, PI2 = Math.PI * 2;
  function tohum(n) { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  const ARK = new Set();   // arkadaş anahtarları (pozlar @ önekli)

  // ---- hareketler ----
  // tf(t): t 0..1 → { x, y (karakter boyu biriminde; y eksi = yukarı), r (derece), sx, sy, s, piv (dönme ekseni: 0 ayak, .5 gövde ortası) }
  // poz(t): istenen pozlar sırasıyla (karakterde olan ilki kullanılır), yoksa duruş resmi. patla: parçacık patlamalarının t anları; iz: sürekli parçacık.
  // ton: [ms, frekans, süre sn, dalga] (karakter odasında BiscoSes.ton, stüdyoda kendi ses bağlamı çalar)
  const HAREKET = {
    // --- ortak tepkiler (karakter-hareket.js'deki CSS hareketlerinin canvas karşılığı; short stüdyosunda yazılarla kullanılır) ---
    zipla: { sure: 650, tf: t => ({ y: -.26 * yay(t, .15, .8), sx: 1 + .08 * yay(t, 0, .22) + .06 * yay(t, .78, 1), sy: 1 - .1 * yay(t, 0, .22) - .08 * yay(t, .78, 1) }), poz: t => t > .1 && t < .85 ? ['jump'] : null },
    sevin: { sure: 1200, tf: t => { const u = t < .5 ? t * 2 : (t - .5) * 2; return { y: -.26 * yay(u, .12, .82), sy: u < .12 ? .92 : 1, sx: u < .12 ? 1.06 : 1 }; }, poz: t => t < .5 ? ['cheer', 'jump'] : ['jump', 'cheer'], patla: [.3, .8] },
    // sakin: seçilme gösterisinde tek yumuşak zıplama, dönme ve sallanma yok (13 Aralık 2026, kullanıcı titreşimli poz hareketlerini beğenmedi)
    sakin: { sure: 1300, tf: t => ({ y: -.2 * yay(t, .2, .7), sx: 1 + .05 * yay(t, .08, .2) + .04 * yay(t, .7, .82), sy: 1 - .06 * yay(t, .08, .2) - .05 * yay(t, .7, .82) }), poz: t => t > .2 && t < .7 ? ['cheer', 'jump'] : null, patla: [.42] },
    dusun: { sure: 1500, tf: t => ({ r: -6 * S(PI2 * t * 1.5) * (1 - t * .5) }), poz: () => ['think'] },
    uzgun: { sure: 1700, tf: t => { const b = yay(t, 0, 1); return { sy: 1 - .07 * b, sx: 1 + .04 * b, r: -2 * b, y: .01 * b }; }, poz: () => ['sad'] },
    alkis: { sure: 1600, tf: t => ({ y: -.05 * Math.abs(S(PI2 * t * 5 / 2)), r: -2 * S(PI2 * t * 2.5) }), poz: (t, ms) => Math.floor(ms / 160) % 2 ? ['clap2', 'clap', 'jump'] : ['clap', 'jump'], patla: [.25, .55, .85] },   // el açık / el kapalı kareleri sırayla
    hayir: { sure: 1400, tf: t => ({ x: .03 * S(PI2 * t * 3) * (1 - kel(t, .85, 1)), r: 5 * S(PI2 * t * 3) * (1 - kel(t, .85, 1)), piv: .25 }), poz: () => ['no'] },
    // 13 Aralık 2026, kullanıcı: "karakterin eller kollarının hareket edip yüz ifadesinin de değişmesi lazım" → ikili karelerle el sallama, şaşırma, kahkaha
    salla: { sure: 1600, tf: t => ({ y: -.03 * Math.abs(S(PI2 * t * 4)), r: 2 * S(PI2 * t * 4) }), poz: (t, ms) => Math.floor(ms / 210) % 2 ? ['wave2', 'wave1', 'jump'] : ['wave1', 'jump'] },
    sasir: { sure: 1400, tf: t => ({ y: -.12 * yay(t, 0, .25), sy: 1 + .05 * yay(t, .2, .6), sx: 1 - .03 * yay(t, .2, .6) }), poz: () => ['surprise', 'think'] },
    guldur: { sure: 1500, tf: t => ({ y: -.04 * Math.abs(S(PI2 * t * 6)), r: 3 * S(PI2 * t * 3) }), poz: (t, ms) => Math.floor(ms / 180) % 2 ? ['cheer', 'jump'] : ['jump', 'cheer'], patla: [.3, .7] },
    yuru: { sure: 1300, tf: t => ({ y: -.05 * Math.abs(S(PI2 * t * 2)), r: 3 * S(PI2 * t * 4) }), poz: () => ['walk'] },

    // --- özel hareketler (seçilince) ---
    firil: { sure: 2200, ad: 'Fırıl fırıl döner',
      tf: t => { const u = kel(t, .12, .82); return { y: -.22 * yay(t, .1, .88), sx: Math.cos(PI2 * 2 * yumusak(u)), sy: t < .1 ? .9 : 1 }; },
      poz: (t, ms) => t > .1 && t < .88 ? ['cheer', 'jump'] : t >= .88 ? (Math.floor(ms / 210) % 2 ? ['wave2', 'wave1', 'clap'] : ['wave1', 'clap', 'jump']) : null, patla: [.48, .9], ton: [[0, 523, .12, 'triangle'], [180, 659, .12, 'triangle'], [360, 784, .12, 'triangle'], [540, 1047, .25, 'sine']] },
    takla: { sure: 2100, ad: 'Takla atar',
      tf: t => { const u = kel(t, .18, .74); return { y: -.75 * yay(t, .16, .76), r: -360 * yumusak(u), piv: .5, sy: t < .16 ? 1 - .15 * kel(t, 0, .16) : t > .76 && t < .88 ? .86 : 1, sx: t < .16 ? 1 + .08 * kel(t, 0, .16) : 1 }; },
      poz: t => t > .14 && t < .8 ? ['cheer', 'jump'] : t >= .88 ? ['wave1', 'clap'] : null, patla: [.45, .8], ton: [[0, 392, .1, 'square'], [300, 587, .1, 'triangle'], [700, 880, .1, 'triangle'], [1550, 1175, .3, 'sine']] },
    zipzip: { sure: 2200, ad: 'Üç kez hoplar',
      tf: t => { const h = [[.04, .3, .2, -.14], [.33, .6, .3, .14], [.63, .95, .45, 0]]; let y = 0, x = 0, r = 0;
        h.forEach(([a, b, yuk, hx], i) => { y -= yuk * yay(t, a, b); if (t >= a) x = (i ? h[i - 1][3] : 0) + (hx - (i ? h[i - 1][3] : 0)) * yumusak(kel(t, a, b)); if (t > a && t < b) r = (hx - (i ? h[i - 1][3] : 0)) * 60 * yay(t, a, b); });
        return { y, x, r }; },
      poz: t => (t > .05 && t < .29) || (t > .34 && t < .59) ? ['jump'] : t > .64 && t < .94 ? ['cheer', 'jump'] : t >= .94 ? ['surprise'] : null, patla: [.3, .6, .95], ton: [[60, 523, .12, 'triangle'], [700, 659, .12, 'triangle'], [1380, 880, .2, 'triangle']] },
    kanat: { sure: 2600, ad: 'Havada süzülür',
      tf: t => { const yuk = yumusak(kel(t, .06, .28)) * (1 - yumusak(kel(t, .78, .96))); return { y: -.36 * yuk + .04 * S(PI2 * t * 5) * yuk, x: .2 * S(PI2 * t * 1.5) * yuk, r: 9 * S(PI2 * t * 1.5 + .6) * yuk }; },
      poz: (t, ms) => t > .06 && t < .94 ? (Math.floor(ms / 260) % 2 ? ['wave2', 'jump'] : ['wave1', 'jump']) : null, iz: [.1, .9], patla: [.97], ton: [[0, 659, .3, 'sine'], [500, 784, .3, 'sine'], [1000, 988, .3, 'sine'], [1500, 784, .3, 'sine'], [2300, 1319, .3, 'sine']] },
    paytak: { sure: 2300, ad: 'Paytak paytak yürür',
      tf: t => { const w = t < .78 ? 1 : 0; return { x: .13 * S(PI2 * t * 1.3) * w, r: 11 * S(PI2 * t * 4) * w, y: -.04 * Math.abs(S(PI2 * t * 4)) * w - .3 * yay(t, .8, 1) }; },
      poz: t => t < .78 ? ['walk'] : ['cheer', 'jump'], patla: [.25, .5, .95], ton: [[0, 330, .1, 'square'], [290, 392, .1, 'square'], [580, 330, .1, 'square'], [870, 392, .1, 'square'], [1850, 784, .25, 'triangle']] },
    robot: { sure: 2400, ad: 'Robot dansı yapar',
      tf: t => { const k = Math.min(9, Math.floor(t * 10)); const R = [0, 14, 14, -14, -14, 0, 0, 0, 0, 0][k], Y = [0, 0, -.1, 0, -.1, 0, -.22, -.22, 0, 0][k], SX = k >= 5 && k <= 7 ? -1 : 1, X = [0, .06, .06, -.06, -.06, 0, 0, 0, 0, 0][k];
        return { r: R, y: Y, sx: SX, x: X }; },
      poz: (t, ms) => t < .6 ? ([null, ['wave1'], ['wave1'], ['wave2'], ['wave2'], ['surprise']][Math.min(5, Math.floor(t * 10))] || null) : t < .8 ? ['cheer', 'jump'] : (Math.floor(ms / 160) % 2 ? ['clap2', 'clap'] : ['clap', 'jump']), patla: [.2, .4, .65, .85], ton: [[0, 440, .08, 'square'], [240, 440, .08, 'square'], [480, 660, .08, 'square'], [720, 660, .08, 'square'], [1440, 880, .08, 'square'], [1920, 1320, .2, 'square']] },
    jole: { sure: 2200, ad: 'Jöle gibi sallanır',
      tf: t => { const d = S(PI2 * 4.5 * kel(t, .2, 1)) * (1 - kel(t, .2, 1)) * (t > .2 ? 1 : 0); return { y: -.28 * yay(t, 0, .2), sy: 1 + .24 * d, sx: 1 - .18 * d }; },
      poz: t => t < .2 ? ['jump'] : t < .45 ? ['surprise'] : t > .75 ? ['cheer', 'clap'] : null, patla: [.22, .6], ton: [[0, 262, .15, 'sine'], [450, 196, .2, 'sine'], [700, 247, .2, 'sine'], [950, 196, .2, 'sine'], [1200, 247, .2, 'sine']] },
    parla: { sure: 2300, ad: 'Parlar ve büyür',
      tf: t => { const p = Math.max(0, S(PI2 * 3 * kel(t, .05, .95))); return { s: 1 + .2 * p, r: 4 * S(PI2 * 1.5 * t), y: -.06 * p }; },
      poz: t => Math.max(0, S(PI2 * 3 * kel(t, .05, .95))) > .5 ? ['cheer', 'jump'] : ['blink'], isik: true, patla: [.13, .43, .73], ton: [[100, 784, .3, 'sine'], [790, 988, .3, 'sine'], [1480, 1175, .4, 'sine']] },
    selam: { sure: 2400, ad: 'Reverans yapar',
      tf: t => { const e = yay(t, .08, .46); return { sy: 1 - .2 * e, sx: 1 + .05 * e, y: -.3 * yay(t, .52, .8) }; },
      poz: (t, ms) => t < .5 ? ['blink'] : t < .8 ? ['cheer', 'jump'] : (Math.floor(ms / 210) % 2 ? ['wave2', 'wave1', 'clap'] : ['wave1', 'clap', 'jump']), patla: [.66, .9], ton: [[0, 392, .25, 'sine'], [420, 330, .25, 'sine'], [1250, 523, .15, 'triangle'], [1450, 784, .3, 'triangle']] },
    uc: { sure: 2500, ad: 'Uçup geri iner',
      tf: t => { let y = 0, sy = 1, sx = 1, r = 0;
        if (t < .1) { sy = 1 - .15 * kel(t, 0, .1); sx = 1 + .08 * kel(t, 0, .1); }
        else if (t < .36) { y = -2.4 * yumusak(kel(t, .1, .36)); sy = 1.12; sx = .94; }
        else if (t < .55) y = -2.4;
        else if (t < .8) { y = -2.4 * (1 - kel(t, .55, .8) ** 2); r = 360 * yumusak(kel(t, .55, .8)); }
        else if (t < .9) { sy = .84; sx = 1.1; }
        return { y, sx, sy, r, piv: .5 }; },
      poz: t => t > .08 && t < .82 ? ['cheer', 'jump'] : t >= .9 ? ['wave1', 'clap'] : null, iz: [.1, .36], patla: [.82], ton: [[0, 330, .1, 'triangle'], [200, 523, .5, 'sawtooth'], [1400, 1047, .5, 'sine'], [2000, 523, .2, 'triangle']] },
    dans: { sure: 2600, ad: 'Dans eder',
      tf: t => ({ x: .14 * S(PI2 * 2 * t), r: 10 * S(PI2 * 2 * t), y: -.07 * Math.abs(S(PI2 * 4 * t)), sx: t > .5 && t < .9 ? -1 : 1 }),
      poz: (t, ms) => t < .5 ? (Math.floor(ms / 325) % 2 ? ['wave1', 'walk'] : ['walk']) : t < .9 ? (Math.floor(ms / 160) % 2 ? ['clap2', 'clap'] : ['clap', 'jump']) : ['cheer', 'jump'], iz: [.05, .95], ton: [[0, 523, .12, 'triangle'], [325, 659, .12, 'triangle'], [650, 784, .12, 'triangle'], [975, 659, .12, 'triangle'], [1300, 523, .12, 'triangle'], [1625, 659, .12, 'triangle'], [1950, 784, .12, 'triangle'], [2275, 1047, .2, 'triangle']] },
    buyu: { sure: 2300, ad: 'Kocaman olur',
      tf: t => { const b = yumusak(kel(t, .12, .42)) * (1 - yumusak(kel(t, .62, .8))); return { s: 1 + .38 * b, x: .025 * S(PI2 * 22 * t) * (t > .42 && t < .62 ? 1 : 0), y: -.3 * yay(t, .82, 1) }; },
      poz: t => t > .3 && t < .66 ? ['cheer', 'jump'] : t > .82 ? ['jump'] : t > .12 ? ['surprise'] : null, patla: [.45, .58, .92], ton: [[0, 196, .5, 'sawtooth'], [500, 262, .4, 'sawtooth'], [1000, 330, .3, 'square'], [1900, 784, .25, 'triangle']] },
    sallan: { sure: 2600, ad: 'Salıncak gibi sallanır',
      tf: t => ({ r: 15 * S(PI2 * 1.5 * t) * (1 - .4 * t), y: -.1 * yay(t, 0, .85) - .25 * yay(t, .85, 1) }),
      poz: (t, ms) => t > .85 ? ['cheer', 'jump'] : t > .2 ? (Math.floor(ms / 400) % 2 ? ['wave2', 'wave1'] : ['wave1']) : ['blink'], iz: [.05, .85], patla: [.95], ton: [[0, 523, .4, 'sine'], [650, 659, .4, 'sine'], [1300, 587, .4, 'sine'], [1950, 784, .4, 'sine']] },
    kalp: { sure: 2200, ad: 'Kalbi küt küt atar',
      tf: t => { const v = yay(t, .1, .2) + yay(t, .24, .34) + yay(t, .5, .6) + yay(t, .64, .74); return { s: 1 + .16 * v, y: -.25 * yay(t, .8, 1) }; },
      poz: t => t > .8 ? ['cheer', 'jump'] : t > .5 ? ['clap'] : t > .1 ? ['surprise'] : null, patla: [.16, .3, .56, .7], ton: [[200, 165, .12, 'sine'], [500, 165, .12, 'sine'], [1100, 165, .12, 'sine'], [1400, 165, .12, 'sine'], [1800, 1047, .3, 'sine']] }
  };

  // ---- parçacıklar ----
  // tür → { renk, g (yer çekimi, boy/sn²; eksi = yukarı süzülür), h (ilk hız), omur ms, boy (karakter boyuna oran), sekil }
  const PARCA = {
    yildiz: { renk: ['#FFD23F', '#FFC107', '#FFE07A'], g: .9, h: 1.1, omur: 1300, boy: .07 },
    kalp: { renk: ['#FF4F7B', '#FF7FA0', '#E0392B'], g: -.35, h: .55, omur: 1600, boy: .07 },
    nota: { renk: ['#3C8DDE', '#9C6ADE', '#2A2A6A'], g: -.3, h: .5, omur: 1700, boy: .08 },
    kar: { renk: ['#FFFFFF', '#DDF1FF'], g: .12, h: .45, omur: 2000, boy: .065 },
    balon: { renk: ['rgba(140,205,255,.9)', 'rgba(190,230,255,.9)'], g: -.4, h: .4, omur: 1900, boy: .07 },
    pirilti: { renk: ['#FFFFFF', '#FFF3B0', '#FFD23F'], g: 0, h: .7, omur: 900, boy: .07 },
    konfeti: { renk: ['#FFD23F', '#3FBF2A', '#3C8DDE', '#FF8A3D', '#E0392B', '#9C6ADE'], g: 1.2, h: 1.3, omur: 1600, boy: .045 },
    yaprak: { renk: ['#FF9EC4', '#FFC2DA', '#7DD35F'], g: .25, h: .6, omur: 2000, boy: .06 },
    boya: { renk: ['#E0392B', '#3C8DDE', '#FFD23F', '#3FBF2A', '#9C6ADE'], g: .5, h: .9, omur: 1300, boy: .06 },
    duman: { renk: ['rgba(255,255,255,.85)', 'rgba(235,235,240,.85)'], g: -.25, h: .3, omur: 1500, boy: .09 },
    damla: { renk: ['#4FB3FF', '#7FD0FF', '#2E86DE'], g: 1.6, h: 1.2, omur: 1200, boy: .05 }
  };
  function sekil(ctx, tur, x, y, b, renk, don, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(don); ctx.fillStyle = renk; ctx.strokeStyle = 'rgba(91,47,28,.55)'; ctx.lineWidth = Math.max(1, b * .09); ctx.lineJoin = 'round';
    ctx.beginPath();
    if (tur === 'yildiz') { for (let i = 0; i < 10; i++) { const r = i % 2 ? b * .42 : b, q = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (tur === 'kalp') { const s = b / 16; ctx.moveTo(0, 6 * s); ctx.bezierCurveTo(-14 * s, -3 * s, -8 * s, -15 * s, 0, -7 * s); ctx.bezierCurveTo(8 * s, -15 * s, 14 * s, -3 * s, 0, 6 * s); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (tur === 'nota') { ctx.ellipse(-b * .25, b * .45, b * .32, b * .24, -.4, 0, PI2); ctx.fill(); ctx.fillRect(b * .02, -b * .75, b * .12, b * 1.2); ctx.beginPath(); ctx.moveTo(b * .1, -b * .75); ctx.quadraticCurveTo(b * .6, -b * .5, b * .45, -b * .05); ctx.lineWidth = b * .14; ctx.strokeStyle = renk; ctx.stroke(); }
    else if (tur === 'kar') { ctx.strokeStyle = renk; ctx.lineWidth = b * .16; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = i * Math.PI / 3; ctx.moveTo(-Math.cos(q) * b, -Math.sin(q) * b); ctx.lineTo(Math.cos(q) * b, Math.sin(q) * b); } ctx.stroke(); ctx.beginPath(); ctx.strokeStyle = 'rgba(80,150,220,.6)'; ctx.lineWidth = b * .05; for (let i = 0; i < 3; i++) { const q = i * Math.PI / 3; ctx.moveTo(-Math.cos(q) * b, -Math.sin(q) * b); ctx.lineTo(Math.cos(q) * b, Math.sin(q) * b); } ctx.stroke(); }
    else if (tur === 'balon') { ctx.arc(0, 0, b * .8, 0, PI2); ctx.fillStyle = 'rgba(200,235,255,.25)'; ctx.fill(); ctx.strokeStyle = renk; ctx.lineWidth = b * .12; ctx.stroke(); ctx.beginPath(); ctx.arc(-b * .28, -b * .28, b * .18, 0, PI2); ctx.fillStyle = '#fff'; ctx.fill(); }
    else if (tur === 'pirilti') { const s = b; ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * .12, -s * .12, s, 0); ctx.quadraticCurveTo(s * .12, s * .12, 0, s); ctx.quadraticCurveTo(-s * .12, s * .12, -s, 0); ctx.quadraticCurveTo(-s * .12, -s * .12, 0, -s); ctx.fill(); ctx.strokeStyle = 'rgba(255,200,40,.8)'; ctx.stroke(); }
    else if (tur === 'konfeti') { ctx.rect(-b * .6, -b * .3, b * 1.2, b * .6); ctx.fill(); }
    else if (tur === 'yaprak') { ctx.ellipse(0, 0, b * .9, b * .45, 0, 0, PI2); ctx.fill(); ctx.strokeStyle = 'rgba(160,60,100,.35)'; ctx.stroke(); }
    else if (tur === 'boya') { ctx.arc(0, 0, b * .55, 0, PI2); ctx.arc(b * .5, b * .25, b * .25, 0, PI2); ctx.arc(-b * .45, b * .35, b * .2, 0, PI2); ctx.fill(); }
    else if (tur === 'duman') { ctx.arc(0, 0, b * .7, 0, PI2); ctx.arc(b * .55, b * .15, b * .5, 0, PI2); ctx.arc(-b * .5, b * .2, b * .45, 0, PI2); ctx.fill(); }
    else if (tur === 'damla') { ctx.moveTo(0, -b); ctx.bezierCurveTo(b * .7, -b * .1, b * .6, b * .7, 0, b * .7); ctx.bezierCurveTo(-b * .6, b * .7, -b * .7, -b * .1, 0, -b); ctx.fill(); ctx.strokeStyle = 'rgba(20,80,160,.5)'; ctx.stroke(); }
    ctx.restore();
  }

  // ---- karakter → özel hareket (hareket türü, parçacık türü) ----
  // Her ikili bir kez kullanılır. Hareket karakterin kimliğinden seçildi (uçanlar süzülür, hayvanlar hoplar, müzisyenler dans eder …).
  const KARAKTER = {
    biscokid: ['zipzip', 'yildiz'], biscocousin: ['firil', 'pirilti'], biscomom: ['kalp', 'kalp'], biscodad: ['buyu', 'konfeti'],
    biscosister: ['dans', 'yildiz'], biscobrother: ['dans', 'nota'], biscouncle: ['selam', 'boya'], biscoaunt: ['kanat', 'konfeti'],
    biscograndma: ['sallan', 'kalp'], biscograndpa: ['paytak', 'yildiz'],
    cook: ['firil', 'duman'], astronaut: ['uc', 'yildiz'], doctor: ['kalp', 'balon'], firefighter: ['buyu', 'damla'], farmer: ['paytak', 'yaprak'],
    pilot: ['uc', 'duman'], 'police-officer': ['selam', 'yildiz'], builder: ['robot', 'konfeti'], scientist: ['jole', 'balon'], vet: ['zipzip', 'kalp'],
    teacher: ['selam', 'pirilti'], painter: ['dans', 'boya'], baker: ['firil', 'konfeti'], singer: ['firil', 'nota'],
    flower: ['sallan', 'yaprak'], star: ['parla', 'yildiz'], heart: ['parla', 'kalp'], sun: ['parla', 'pirilti'], moon: ['sallan', 'yildiz'], cloud: ['kanat', 'damla'],
    snowflake: ['firil', 'kar'], apple: ['jole', 'yaprak'], shell: ['sallan', 'balon'], cupcake: ['jole', 'konfeti'],
    bear: ['paytak', 'kalp'], cat: ['takla', 'pirilti'], dog: ['zipzip', 'konfeti'], rabbit: ['zipzip', 'yaprak'], owl: ['kanat', 'yildiz'], turtle: ['paytak', 'balon'],
    bee: ['kanat', 'pirilti'], butterfly: ['kanat', 'kalp'], penguin: ['paytak', 'kar'], octopus: ['dans', 'balon'],
    hero: ['takla', 'konfeti'], robot: ['robot', 'pirilti'], dragon: ['buyu', 'duman'], alien: ['robot', 'yildiz'], snowman: ['jole', 'kar'],
    king: ['selam', 'konfeti'], queen: ['firil', 'yildiz']
  };
  const ozelOf = k => KARAKTER[k] || ['zipzip', 'yildiz'];

  // ---- resimler ----
  const resimler = new Map();   // url → Image
  function img(url) {
    let i = resimler.get(url); if (i) return i;
    i = new Image(); i.decoding = 'async'; i._hazir = new Promise(r => { i.onload = () => r(true); i.onerror = () => { i._bozuk = true; r(false); }; }); i.src = url; resimler.set(url, i); return i;
  }
  const POZLAR = ['walk', 'jump', 'think', 'sad', 'clap', 'no', 'wave1', 'wave2', 'clap2', 'cheer', 'surprise', 'blink'];
  // klip listesi oyunda da gerekir (13 Aralık 2026, kullanıcı karakter odasında Mom için: "çok durağan bi hareket, kodla yapılmış gibi"):
  // sayfa yüklemediyse bir kez eklenir. Şeritler yalnızca gereken hareket için iner.
  let klipSoz = null;
  function klipListe() {
    if (window.BISCO_KLIP_HD) return Promise.resolve();
    if (!klipSoz) klipSoz = new Promise(r => { const s = document.createElement('script'); s.src = BURASI + 'gorseller/karakter-klip/hd/klipler.js'; s.onload = s.onerror = () => r(); document.head.appendChild(s); });
    return klipSoz;
  }
  function hazirla(k, hareketler, altin) {
    const B = H_(); if (!B) return Promise.resolve();
    const urller = [B.resim(k, null)].concat(altin && B.altinResim && B.altinResim(k) ? [B.altinResim(k)] : []).concat(POZLAR.filter(p => B.pozVar(k, p)).map(p => B.resim(k, p)))
      .concat(altin && B.ALTIN_POZ && B.ALTIN_POZ[k] ? POZLAR.filter(p => B.altinPozVar(k, p) && B.ALTIN_POZ[k][p][2] !== 1).map(p => B.altinPozResim(k, p)) : []);   // altın pozlar (17 Aralık 2026)
    const klipler = (hareketler || Object.keys(KLIP_ESLE)).map(a => klip(k, a)).filter(Boolean);
    return Promise.all(urller.map(u => img(u)._hazir).concat(klipler.map(klipOlc)));
  }
  function pozSec(k, liste) {
    const B = H_(); if (!liste || !B) return null;
    for (const p of liste) if (B.pozVar(k, p)) { const i = img(B.resim(k, p)); if (i.complete && i.naturalWidth && !i._bozuk) return p; }
    return null;
  }

  // ---- çizim ----
  // o: { k, hareket ('ozel' ya da HAREKET adı), ms, cx, by, H, parca (özel değilse parçacık türü; yoksa karakterinki), ayna, golge: true, parcacik: true }
  function durum(o) {
    const ad = o.hareket === 'ozel' ? ozelOf(o.k)[0] : o.hareket, h = HAREKET[ad] || HAREKET.zipla;
    const kl = o.klip !== false ? klip(o.k, o.hareket) || klip(o.k, ad) : null, sure = kl ? kl.sure : h.sure;
    return { ad, h, kl, sure, t: Math.max(0, Math.min(1, (o.ms || 0) / sure)), parca: o.parca || ozelOf(o.k)[1] };
  }
  function cizKarakter(ctx, o, d, ek) {
    const B = H_(); const k = o.k, H = o.H;
    if (d.kl) {   // klip karesi: hareket klibin içinde, dönüşüm yok
      const kl = d.kl, i = img(kl.url), kt = klipKutu.get(kl.url);
      if (i.complete && i.naturalWidth && kt) {
        const n = Math.min(kl.n - 1, Math.floor((o.ms || 0) / 1000 * kl.fps)), sx = (n % kl.kol) * kl.w, sy = Math.floor(n / kl.kol) * kl.h;
        const olc = H / (kt.alt - kt.ust), w = kl.w * olc, h = kl.h * olc, x = o.cx - kt.orta * olc, y = o.by - kt.alt * olc;
        if (o.golge !== false) { ctx.save(); ctx.globalAlpha = .22; ctx.fillStyle = '#3a2410'; ctx.beginPath(); ctx.ellipse(o.cx, o.by, H * .26, H * .045, 0, 0, PI2); ctx.fill(); ctx.restore(); }
        if (o.altin) { ctx.save(); ctx.filter = ALTIN_FILTRE; ctx.drawImage(i, sx, sy, kl.w, kl.h, x, y, w, h); ctx.restore(); }   // klipler altın çizilmedi: filtre
        else ctx.drawImage(i, sx, sy, kl.w, kl.h, x, y, w, h);
        return { x: 0, y: 0, r: 0, sx: 1, sy: 1, s: 1, piv: 0 };
      }
    }
    const v = Object.assign({ x: 0, y: 0, r: 0, sx: 1, sy: 1, s: 1, piv: 0 }, d.h.tf(d.t));
    if (ek) { v.s *= ek.s || 1; v.y += ek.y || 0; }
    let p = pozSec(k, d.h.poz ? d.h.poz(d.t, o.ms || 0) : null);
    // duruş resmindeyken ara sıra göz kırpar (blink karesi varsa; 2,8 sn'de bir 130 ms)
    if (!p && o.kirp !== false && ((o.saat != null ? o.saat : o.ms || 0) + 900) % 2800 < 130) p = pozSec(k, ['blink']);
    // 17 Aralık 2026: altın halde duruş karesi gerçek altın resimdir (filtresiz). Gece: pozun altın resmi varsa (ALTIN_POZ) o da filtresiz çizilir;
    // yoksa, henüz inmediyse ya da yüklenemediyse kahverengi poza altın filtre uygulanır.
    const agUrl = o.altin && !p && B && B.altinResim ? B.altinResim(k) : null;
    let apUrl = null;
    if (o.altin && p && B && B.altinPozVar && B.altinPozVar(k, p)) { const u = B.altinPozResim(k, p), gi = img(u); if (gi._bozuk) B.altinPozBozuk(k, p); else if (gi.complete && gi.naturalWidth) apUrl = u; }
    const url = agUrl || apUrl || (B ? B.resim(k, p) : null); if (!url) return v;
    let im = img(url), filtre = o.altin && !agUrl && !apUrl;
    if (!im.complete || !im.naturalWidth || im._bozuk) { im = img(B.resim(k, null)); filtre = !!o.altin; apUrl = null; p = null; if (!im.complete || !im.naturalWidth) return v; }
    const kat = apUrl ? B.ALTIN_POZ[k][p][0] || 1 : p && B.POZ[k] && B.POZ[k][p] ? B.POZ[k][p][1] || 1 : 1,
      fark = apUrl ? B.ALTIN_POZ[k][p][1] || 0 : p && B.POZ[k] && B.POZ[k][p] ? B.POZ[k][p][2] || 0 : 0;   // fark: gövde ortasının kutu ortasından kayması (poz-hazirla.ps1; altında altin-poz-hazirla.ps1)
    const h = H * v.s * kat, w = h * im.naturalWidth / im.naturalHeight;
    const ax = o.cx + v.x * H, ay = o.by + v.y * H;
    if (o.golge !== false) {   // yerdeki gölge: karakter yükseldikçe küçülür ve solar
      const yuk = Math.min(1, Math.max(0, -v.y / 1.2)); ctx.save(); ctx.globalAlpha = .22 * (1 - yuk * .8); ctx.fillStyle = '#3a2410';
      ctx.beginPath(); ctx.ellipse(o.cx + v.x * H, o.by, H * .26 * v.s * (1 - yuk * .5), H * .045 * (1 - yuk * .5), 0, 0, PI2); ctx.fill(); ctx.restore();
    }
    const py = -v.piv * H * v.s;
    ctx.save(); if (filtre) ctx.filter = ALTIN_FILTRE; ctx.translate(ax, ay); ctx.translate(0, py); ctx.rotate(v.r * Math.PI / 180); ctx.scale(v.sx * (o.ayna ? -1 : 1), v.sy); ctx.translate(0, -py);
    ctx.drawImage(im, -w / 2 - fark * h, -h, w, h); ctx.restore();
    return v;
  }
  // parçacıklar durumsuz hesaplanır (aynı ms → aynı kare): patlama başına 14, iz için her 110 ms'de 1 parçacık
  function cizParcacik(ctx, o, d) {
    const P = PARCA[d.parca]; if (!P) return; const H = o.H, ms = o.ms || 0, sure = d.sure;
    const kaynak = [];
    (d.h.patla || []).forEach((pt, j) => { for (let i = 0; i < 11; i++) kaynak.push({ dog: pt * sure, n: j * 100 + i, patla: true }); });
    if (d.h.iz) for (let m = d.h.iz[0] * sure; m < d.h.iz[1] * sure; m += 110) kaynak.push({ dog: m, n: 5000 + Math.round(m), patla: false });
    const sabit = o.sabitParca;   // stüdyo: parçacıkların karakterle birlikte kaymaması için çıkış noktası
    kaynak.forEach(q => {
      const yas = ms - q.dog; if (yas < 0 || yas > P.omur) return;
      const r1 = tohum(q.n + 1), r2 = tohum(q.n + 2), r3 = tohum(q.n + 3), r4 = tohum(q.n + 4);
      const tf = Object.assign({ x: 0, y: 0, s: 1 }, d.h.tf(Math.min(1, q.dog / sure)));
      // patlama başın üstünden yukarı ve yanlara açılır (yüzün önünü kapatmasın); iz gövdenin çevresinde süzülür
      const ox = o.cx + tf.x * H + (q.patla ? (r3 - .5) * H * .5 : 0), oy = o.by + tf.y * H - H * (q.patla ? .95 : .55) * tf.s;
      const aci = q.patla ? -Math.PI / 2 + (r1 - .5) * Math.PI * 1.25 : Math.PI / 2 + (r1 - .5) * 2.2;
      const hiz = P.h * (q.patla ? .6 + r2 * .8 : .25 + r2 * .3) * H, sn = yas / 1000;
      let x = ox + Math.cos(aci) * hiz * sn, y = oy + Math.sin(aci) * hiz * sn + .5 * P.g * H * sn * sn;
      if (!q.patla) { x = ox + (r3 - .5) * H * .5 + Math.cos(aci) * hiz * sn; y = oy + (r4 - .3) * H * .4 + Math.sin(aci) * hiz * sn + .5 * P.g * H * sn * sn; }
      if (d.parca === 'kar' || d.parca === 'yaprak' || d.parca === 'nota') x += S(sn * 5 + r3 * 6) * H * .04;
      const u = yas / P.omur, a = u < .12 ? u / .12 : 1 - Math.max(0, (u - .6) / .4);
      const b = P.boy * H * (.7 + r3 * .6) * (d.parca === 'duman' ? .6 + u * .9 : d.parca === 'pirilti' ? .6 + .4 * S(u * Math.PI) : 1);
      sekil(ctx, d.parca, x, y, b, P.renk[Math.floor(r4 * P.renk.length) % P.renk.length], (r2 - .5) * 6 * sn + r1 * 3, Math.max(0, a));
    });
  }
  // ışık hüzmeleri (parla hareketi ve odadaki sahne arkası)
  function isinlar(ctx, cx, cy, R, ms, renk, alfa) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ms / 4000); ctx.globalAlpha = alfa; ctx.fillStyle = renk || '#FFE58A';
    for (let i = 0; i < 14; i++) { ctx.rotate(PI2 / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R, -R * .11); ctx.lineTo(R, R * .11); ctx.closePath(); ctx.fill(); }
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * .55); g.addColorStop(0, 'rgba(255,250,220,.9)'); g.addColorStop(1, 'rgba(255,250,220,0)');
    ctx.globalAlpha = alfa; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * .55, 0, PI2); ctx.fill(); ctx.restore();
  }
  // 17 Aralık 2026: altın hal (51–100. temaların ödülü; kullanıcı: "51-100 için de aynı karakterlerin parlayan altın hallerini kazansın").
  // İlk gün yeni resim yoktu: karakter altın tonla çizilirdi. 17 Aralık 2026 akşamından beri duruş karesi gerçek altın resim (gorseller/altin-karakterler),
  // poz ve klip kareleri altın tonla (filtre karakter-hareket.js ALTIN_FILTRE ile aynı); çevresinde ışıltılar döner.
  const ALTIN_FILTRE = 'sepia(1) saturate(2.4) hue-rotate(-8deg) brightness(1.1) contrast(1.05)';
  function altinIsilti(ctx, o) {
    const H = o.H, t = (o.saat != null ? o.saat : o.ms || 0) / 1000;
    for (let i = 0; i < 6; i++) {
      const a = i * PI2 / 6 + t * .6, r = H * (.38 + .08 * S(t * 2 + i)), x = o.cx + Math.cos(a) * r, y = o.by - H * .55 + Math.sin(a) * r * .9;
      const parla = .5 + .5 * S(t * 4 + i * 1.7); sekil(ctx, 'pirilti', x, y, H * (.035 + .03 * parla), i % 2 ? '#FFFFFF' : '#FFF3B0', t + i, .35 + .65 * parla);
    }
  }
  function ciz(ctx, o, ek) {
    const d = durum(o);
    if (d.h.isik && o.isik !== false) isinlar(ctx, o.cx, o.by - o.H * .55, o.H * 1.1, o.ms || 0, '#FFE58A', .35 * Math.min(1, (o.ms || 0) / 300));
    let v;
    if (o.altin) { ctx.save(); ctx.shadowColor = 'rgba(255,205,60,.85)'; ctx.shadowBlur = o.H * .06; v = cizKarakter(ctx, o, d, ek); ctx.restore(); altinIsilti(ctx, o); }
    else v = cizKarakter(ctx, o, d, ek);
    if (o.parcacik !== false) cizParcacik(ctx, o, d);
    return v;
  }
  // duruş resminin eni / boyu (geniş karakterler — kelebek, ahtapot — ekrana sığsın diye boy buna göre küçültülür)
  const oran = k => { const B = H_(); if (!B) return .7; const i = img(B.resim(k, null)); return i.naturalWidth ? i.naturalWidth / i.naturalHeight : .7; };
  const sure = (k, hareket) => { const kl = klip(k, hareket); return kl ? kl.sure : (HAREKET[hareket === 'ozel' ? ozelOf(k)[0] : hareket] || HAREKET.zipla).sure; };
  const tonlar = (k, hareket) => (HAREKET[hareket === 'ozel' ? ozelOf(k)[0] : hareket] || {}).ton || [];

  // ---- karakter odası: seçilen karakter ön plana çıkar ----
  let stilVar = false;
  function stil() {
    if (stilVar) return; stilVar = true;
    const s = document.createElement('style');
    s.textContent = `.bz-ortu{position:fixed;inset:0;z-index:32000;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:none}
.bz-ortu canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`;
    document.head.appendChild(s);
  }
  // sec: { kaynak: kart ya da resim öğesi (karakter oradan büyüyerek çıkar ve oraya döner), ses: {ton, kelime}, kelime: söylenecek kelime,
  //        hedef: (isteğe bağlı) çıkışta inilecek öğe, basladi: (isteğe bağlı) çizim başlarken çağrılır }
  function goster(k, sec) {
    sec = sec || {};
    if (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { if (sec.ses && sec.kelime) sec.ses.kelime(sec.kelime); return Promise.resolve(); }
    stil(); document.querySelectorAll('.bz-ortu').forEach(e => e.remove());
    const ortu = document.createElement('div'); ortu.className = 'bz-ortu'; ortu.setAttribute('aria-hidden', 'true');
    const cv = document.createElement('canvas'); ortu.appendChild(cv); document.body.appendChild(ortu);
    const dpr = Math.min(2, window.devicePixelRatio || 1); let W = 0, Hh = 0;
    const boyla = () => { W = innerWidth; Hh = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); };
    boyla(); addEventListener('resize', boyla);
    const ctx = cv.getContext('2d');
    const r0 = sec.kaynak && sec.kaynak.getBoundingClientRect ? sec.kaynak.getBoundingClientRect() : null;
    // klibi olan karakter klibini oynar; olmayan sakin zıplamayı yapar (kendi efekti ve tınılarıyla)
    let HAR = 'sakin', HS = sure(k, HAR);
    const GIR = 420, CIK = 400, BEKLE = 420;
    const hedefH = () => Math.min(Hh * .42, W * .72 / Math.max(.7, oran(k)), 420);
    const bas = () => r0 ? { cx: r0.left + r0.width / 2, by: r0.top + r0.height * .9, H: r0.height * .8 } : { cx: W / 2, by: Hh / 2 + hedefH() / 2, H: hedefH() * .2 };
    // 17 Aralık 2026: sec.hedef verilirse karakter çıkışta kaynağına değil oraya iner (haritada yeni karakter → karakter düğmesi)
    const varis = () => { const r = sec.hedef && sec.hedef.getBoundingClientRect ? sec.hedef.getBoundingClientRect() : null; return r ? { cx: r.left + r.width / 2, by: r.top + r.height * .9, H: r.height * .8 } : bas(); };
    let t0 = 0, atla = false, bitti, zamanlar = [];
    const son = new Promise(r => bitti = r);
    ortu.addEventListener('click', () => { atla = true; });
    klipListe().then(() => { if (klip(k, 'ozel')) { HAR = 'ozel'; HS = sure(k, HAR); } return hazirla(k, [HAR], !!sec.altin); }).then(() => {
      t0 = performance.now();
      if (typeof sec.basladi === 'function') try { sec.basladi(); } catch (e) {}   // çizim başlıyor (kaynak resim gizlenebilir)
      // tınılar ve karakterin adı (kelime): büyüme bitince
      if (sec.ses && sec.ses.ton) tonlar(k, 'ozel').forEach(([m, f, d, tip]) => zamanlar.push(setTimeout(() => sec.ses.ton(f, d, tip, .07), GIR + m)));
      if (sec.ses && sec.kelime) zamanlar.push(setTimeout(() => sec.ses.kelime(sec.kelime), GIR + 150));
      requestAnimationFrame(kare);
    });
    let cikisBas = null;
    function kare(now) {
      if (!ortu.isConnected) { zamanlar.forEach(clearTimeout); return bitti(); }
      let ms = now - t0;
      if (atla && cikisBas === null) { cikisBas = ms; zamanlar.forEach(clearTimeout); }
      if (cikisBas === null && ms >= GIR + HS + BEKLE) cikisBas = ms;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
      const a0 = cikisBas !== null ? varis() : bas(), hH = hedefH(), hed = { cx: W / 2, by: Hh / 2 + hH * .55, H: hH };
      let u, poz, hm = 0, cik = 0;
      if (cikisBas !== null) { cik = Math.min(1, (ms - cikisBas) / CIK); u = 1 - yumusak(cik); hm = Math.min(HS, Math.max(0, ms - GIR)); }
      else if (ms < GIR) u = geriTep(ms / GIR);
      else { u = 1; hm = ms - GIR; }
      const fon = Math.min(1, cikisBas !== null ? 1 - cik : ms / GIR);
      // arka plan: koyulaşan perde, ortada dönen altın ışıklar
      ctx.fillStyle = `rgba(28,36,58,${(.72 * fon).toFixed(3)})`; ctx.fillRect(0, 0, W, Hh);
      isinlar(ctx, hed.cx, hed.by - hH * .5, Math.max(W, Hh) * .75, ms, '#FFE58A', .16 * fon * Math.min(1, u * 1.2));
      // sahne zemini: yumuşak açık daire
      ctx.save(); ctx.globalAlpha = .9 * fon * Math.min(1, u); const g = ctx.createRadialGradient(hed.cx, hed.by, 0, hed.cx, hed.by, hH * .75);
      g.addColorStop(0, 'rgba(255,248,230,.95)'); g.addColorStop(1, 'rgba(255,248,230,0)'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(hed.cx, hed.by, hH * .75, hH * .2, 0, 0, PI2); ctx.fill(); ctx.restore();
      const cx = a0.cx + (hed.cx - a0.cx) * u, by = a0.by + (hed.by - a0.by) * u, H = a0.H + (hed.H - a0.H) * u;
      const ozelAnda = cikisBas === null && ms >= GIR;
      ciz(ctx, { k, hareket: HAR, ms: ozelAnda ? hm : (cikisBas !== null ? HS : 0), cx, by, H, parcacik: ozelAnda || (cikisBas !== null && cik < .4), golge: u > .3, altin: !!sec.altin, saat: ms });
      if (cikisBas !== null && cik >= 1) { removeEventListener('resize', boyla); ortu.remove(); return bitti(); }
      requestAnimationFrame(kare);
    }
    return son;
  }

  return { HAREKET, PARCA, KARAKTER, ozel: ozelOf, hazirla, ciz, isinlar, sekil, sure, tonlar, oran, klip, klipListe, goster };
})();
