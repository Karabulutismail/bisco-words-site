// Bisco English Words · ortak ses (29 Kasım 2026). Açılış ekranı ve 3B dünya haritası kullanır.
// Fon müziği: 30 Kasım 2026'dan beri Bisco Bounce (bizim bestemiz, davullu; kullanıcı: "daha canlı bir müzik olsun"). Önceki: Bisco Waltz (28 Kasım: "2 olsun").
// Dosya yok: Web Audio ile çalınır (çevrimdışı, 0 KB). İlk dokunuşta başlar (tarayıcılar sesi dokunmadan açmaz).
// Kelime sesleri (2 Aralık 2026'dan beri yetişkin ses Frankie, yoksa Heart; kodda adı Heart): yalnızca Heart; Heart + Puck tekrarı yalnızca sesli sayfada (kelime(s, true); 29 Kasım 2026). speechSynthesis hiç kullanılmaz.
window.BiscoSes = (function () {
  'use strict';
  const SES_KOK = (window.BISCO_KOK || '') + 'arsiv/ses/kelime/';
  const SOZ_KOK = (window.BISCO_KOK || '') + 'arsiv/ses/soz/';
  // Fon ezgileri (hepsi bizim bestemiz, Web Audio). 30 Kasım 2026, kullanıcı: "müziği de değiştireceğiz, daha canlı bir müzik olsun".
  // Denemek için adrese ?ezgi=1–4 eklenir; seçim bu cihazda hatırlanır (bisco-ezgi). Varsayılan: VARSAYILAN_EZGI.
  const EZGILER = [
    // 1 Bisco Hop (28 Kasım): Sol majör, 116 vuruş/dk, marimba, zıplayan bas. Akorlar: G C D D | G C D G
    { ad: 'Bisco Hop', vurus: 60 / 116, olcu: 4, tini: 'marimba', bas: 'ziplayan', kok: [43, 48, 50, 50, 43, 48, 50, 43], melodi: [
      [74, .5], [71, .5], [74, .5], [71, .5], [67, 1], [69, 1], [71, .5], [72, .5], [74, 1], [76, .5], [74, .5], [71, 1],
      [69, .5], [71, .5], [72, .5], [69, .5], [74, 1], [0, 1], [74, .5], [69, .5], [66, .5], [69, .5], [74, 2],
      [74, .5], [71, .5], [74, .5], [71, .5], [67, 1], [69, 1], [71, .5], [72, .5], [76, 1], [79, .5], [76, .5], [72, 1],
      [74, .5], [76, .5], [74, .5], [72, .5], [71, 1], [69, 1], [67, 1], [71, .5], [74, .5], [67, 1], [0, 1]] },
    // 2 Bisco Waltz (28 Kasım, 30 Kasım'a kadar varsayılan): Fa majör, 3/4, 100 vuruş/dk, müzik kutusu, vals basi
    { ad: 'Bisco Waltz', vurus: 0.6, olcu: 3, tini: 'kutu', bas: 'vals', kok: [41, 41, 48, 48, 41, 46, 48, 41, 46, 41, 48, 41, 46, 41, 48, 41], melodi: [
      [69, 1], [72, 1], [77, 1], [76, 1], [74, .5], [72, .5], [69, 1], [67, 1], [72, 1], [76, 1], [74, 1], [72, 1], [67, 1],
      [69, 1], [72, 1], [77, 1], [77, 1], [74, .5], [72, .5], [74, 1], [76, 1], [74, .5], [72, .5], [67, 1], [65, 2], [0, 1],
      [74, 1], [77, 1], [74, 1], [72, 1], [69, 1], [65, 1], [67, .5], [69, .5], [72, 1], [76, 1], [72, 2], [69, 1],
      [74, 1], [77, 1], [74, 1], [72, 1], [69, 1], [72, 1], [76, 1], [74, .5], [76, .5], [79, 1], [77, 2], [0, 1]] },
    // 3 Bisco Parade (28 Kasım): Do majör, 120 vuruş/dk, ksilofon, yürüyüş basi, hafif davul. Akorlar: C G C G F C G C
    { ad: 'Bisco Parade', vurus: 0.5, olcu: 4, tini: 'ksilofon', bas: 'ziplayan', davul: true, kok: [48, 43, 48, 43, 41, 48, 43, 48], melodi: [
      [76, .5], [79, .5], [76, .5], [72, .5], [74, 1], [76, 1], [74, .5], [71, .5], [67, 1], [71, .5], [74, .5], [79, 1],
      [76, .5], [79, .5], [76, .5], [72, .5], [69, 1], [72, 1], [74, .5], [72, .5], [71, .5], [69, .5], [67, 2],
      [69, .5], [72, .5], [77, 1], [76, .5], [74, .5], [72, 1], [67, .5], [72, .5], [76, 1], [74, .5], [72, .5], [76, 1],
      [74, .5], [74, .5], [71, .5], [71, .5], [67, .5], [69, .5], [71, 1], [72, 1], [67, .5], [64, .5], [60, 1], [0, 1]] },
    // 4 Bisco Bounce (30 Kasım, yeni): Do majör, 132 vuruş/dk, marimba, sekizlik zıplayan bas, davul (tok vuruş, el çırpma, zil). 16 ölçü.
    // Akorlar: C F G C | Am F G C | F G Em Am | F G C C
    { ad: 'Bisco Bounce', vurus: 60 / 132, olcu: 4, tini: 'marimba', bas: 'sekizlik', davul: true, kok: [48, 41, 43, 48, 45, 41, 43, 48, 41, 43, 40, 45, 41, 43, 48, 48], melodi: [
      [72, .5], [76, .5], [79, .5], [76, .5], [77, .5], [76, .5], [74, 1],
      [72, .5], [74, .5], [77, 1], [81, .5], [79, .5], [77, 1],
      [79, .5], [77, .5], [74, .5], [71, .5], [74, 1], [79, 1],
      [76, .5], [74, .5], [72, 1], [0, .5], [67, .5], [72, 1],
      [69, .5], [72, .5], [76, .5], [72, .5], [81, 1], [79, 1],
      [77, .5], [76, .5], [74, .5], [72, .5], [69, 1], [72, 1],
      [74, .5], [76, .5], [77, .5], [79, .5], [83, .5], [81, .5], [79, 1],
      [84, 1], [79, .5], [76, .5], [72, 1], [0, 1],
      [81, 1], [79, .5], [77, .5], [76, .5], [77, .5], [81, 1],
      [79, 1], [74, .5], [76, .5], [77, 1], [74, 1],
      [76, .5], [79, .5], [83, .5], [79, .5], [76, 1], [71, 1],
      [72, .5], [76, .5], [81, 1], [79, .5], [76, .5], [72, 1],
      [77, .5], [81, .5], [84, 1], [81, .5], [77, .5], [72, 1],
      [74, .5], [79, .5], [83, 1], [81, .5], [79, .5], [77, .5], [74, .5],
      [76, .5], [79, .5], [84, .5], [79, .5], [76, 1], [74, .5], [76, .5],
      [72, 2], [0, 2]] }];
  const VARSAYILAN_EZGI = 4;
  const EZ = EZGILER[(function () {
    let n = parseInt(new URLSearchParams(location.search).get('ezgi'));
    try { if (n >= 1 && n <= EZGILER.length) localStorage.setItem('bisco-ezgi', n); else n = parseInt(localStorage.getItem('bisco-ezgi')); } catch (e) {}
    return n >= 1 && n <= EZGILER.length ? n : VARSAYILAN_EZGI;
  })() - 1];
  // Tınılar: [kısmi, güç, sönüm çarpanı]. Müzik kutusu uzun ve parlak; marimba yumuşak ve kısa; ksilofon parlak ve çok kısa.
  const TINI = { kutu: { k: [[1, 1, 1], [2, .25, .5], [4, .05, .25]], son: d => Math.max(0.9, d * 1.7) },
    marimba: { k: [[1, 1, 1], [4, .12, .15], [10, .03, .06]], son: () => 0.55 },
    ksilofon: { k: [[1, 1, 1], [3, .3, .3], [6, .08, .15]], son: () => 0.38 } };
  const DUZEY = 0.3;
  const M = { AC: null, ana: null, calisiyor: false, i: 0, tur: 0, basla: 0, kis: false, acik: true, ses: true, OLAY: [], DV: 0, gurultu: null };
  try { M.acik = localStorage.getItem('bisco-muzik') !== 'kapali'; M.ses = localStorage.getItem('bisco-ses') !== 'kapali'; } catch (e) {}
  (function () {
    const o = []; let b = 0;
    for (const [m, d] of EZ.melodi) { if (m) o.push({ b, m, d, tip: 'mel' }); b += d; }
    M.DV = EZ.kok.length * EZ.olcu;
    if (Math.abs(b - M.DV) > 1e-6) console.warn('Ezgi ölçüleri tutmuyor:', EZ.ad, b, M.DV);
    EZ.kok.forEach((m, i) => { const b0 = i * EZ.olcu;
      if (EZ.bas === 'vals') { o.push({ b: b0, m, d: 1, tip: 'bas', g: 1 }); o.push({ b: b0 + 1, m: m + 7, d: .5, tip: 'bas', g: .5 }); o.push({ b: b0 + 2, m: m + 12, d: .5, tip: 'bas', g: .5 }); }
      if (EZ.bas === 'ziplayan') for (let j = 0; j < EZ.olcu; j++) o.push({ b: b0 + j, m: j % 2 ? m + 7 : m, d: .5, tip: 'bas', g: j % 2 ? .7 : 1 });
      if (EZ.bas === 'sekizlik') for (let j = 0; j < EZ.olcu * 2; j++) o.push({ b: b0 + j / 2, m: [m, m + 12, m + 7, m + 12][j % 4], d: .4, tip: 'bas', g: j % 2 ? .55 : 1 });
      if (EZ.davul) for (let j = 0; j < EZ.olcu * 2; j++) {
        const v = j / 2;
        o.push({ b: b0 + v, tip: 'zil', g: j % 2 ? .6 : 1 });
        if (j % 4 === 0) o.push({ b: b0 + v, tip: 'tok' });
        if (j % 4 === 2) o.push({ b: b0 + v, tip: 'cirp' });
      }
    });
    M.OLAY = o.sort((a, c) => a.b - c.b);
  })();
  function ac() {
    if (!M.AC) { try { M.AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (M.AC.state === 'suspended') M.AC.resume();
    return M.AC;
  }
  function nota(e, t) {
    const a = M.AC, f = 440 * Math.pow(2, (e.m - 69) / 12);
    if (e.tip === 'tok' || e.tip === 'cirp' || e.tip === 'zil') return davul(e, t);
    if (e.tip === 'mel') {
      const T = TINI[EZ.tini], son = T.son(e.d * EZ.vurus);
      for (const [k, g, s] of T.k) {
        const o = a.createOscillator(), v = a.createGain(); o.type = 'sine'; o.frequency.value = f * k;
        v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.2 * g, t + 0.006); v.gain.exponentialRampToValueAtTime(0.0001, t + son * s);
        o.connect(v); v.connect(M.ana); o.start(t); o.stop(t + son * s + 0.05);
      }
    } else {
      const o = a.createOscillator(), v = a.createGain(), son = e.d * EZ.vurus; o.type = 'triangle'; o.frequency.value = f;
      v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.13 * (e.g || 1), t + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, t + son * 0.95);
      o.connect(v); v.connect(M.ana); o.start(t); o.stop(t + son);
    }
  }
  // hafif davul: tok vuruş (inen sinüs), el çırpma (bant süzgeçli gürültü), zil (tiz gürültü). Çocuk kulağı için kısık.
  function davul(e, t) {
    const a = M.AC;
    if (e.tip === 'tok') {
      const o = a.createOscillator(), v = a.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(0.32, t + 0.004); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(v); v.connect(M.ana); o.start(t); o.stop(t + 0.2); return;
    }
    if (!M.gurultu) { const n = a.sampleRate * 0.3, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; M.gurultu = b; }
    const s = a.createBufferSource(), sz = a.createBiquadFilter(), v = a.createGain(); s.buffer = M.gurultu;
    const cirp = e.tip === 'cirp', son = cirp ? 0.12 : 0.035, guc = cirp ? 0.1 : 0.035 * (e.g || 1);
    sz.type = cirp ? 'bandpass' : 'highpass'; sz.frequency.value = cirp ? 1600 : 7500; if (cirp) sz.Q.value = 0.8;
    v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(guc, t + 0.002); v.gain.exponentialRampToValueAtTime(0.0001, t + son);
    s.connect(sz); sz.connect(v); v.connect(M.ana); s.start(t); s.stop(t + son + 0.02);
  }
  // Epik giriş (2 Aralık 2026). Kullanıcı: "ilk ana ekranda yeşil play tuşuna basmadan önce epik bir müzik girişi olsun ve hafif devam etsin".
  // Yalnızca açılış sayfası (window.BISCO_EPIK_GIRIS). Bizim bestemiz, Web Audio, dosya yok. 80 vuruş/dk, ~8 sn:
  // davul gümbürtüsü + zil kabarması (1,5 sn) → Do – La♭ – Si♭ – Do akorları; yaylılar, bakır nefesli fanfar (Sol-Do-Mi | La♭-Do-Mi♭ | Si♭-Re-Fa | Sol uzun),
  // her akorda timpani ve zil, yankı. Bitince ezgi (Bisco Bounce) başlar ve açılışta yarı düzeyde ("hafif") sürer. Döndürür: ezginin başlama zamanı.
  function epikGiris(T) {
    const a = M.AC, V = 0.75, hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const bus = a.createGain(); bus.gain.value = 1.1;   // çevrimdışı ölçüm (2 Aralık 2026): 1,4'te tepe 0,28; telefonda ilk dokunuşta ürkütmesin
    const yan = a.createConvolver(), n = Math.floor(a.sampleRate * 2.4), ir = a.createBuffer(2, n, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    yan.buffer = ir; const yanG = a.createGain(); yanG.gain.value = 0.3;
    bus.connect(M.ana); bus.connect(yan); yan.connect(yanG); yanG.connect(M.ana);
    const gn = a.sampleRate * 3, gb = a.createBuffer(1, gn, a.sampleRate), gd = gb.getChannelData(0); for (let i = 0; i < gn; i++) gd[i] = Math.random() * 2 - 1;
    const bakir = (m, t, d, g) => {   // testere dişi çifti, açılan süzgeç: bakır nefesli
      const sz = a.createBiquadFilter(), v = a.createGain(); sz.type = 'lowpass'; sz.Q.value = 1.2;
      sz.frequency.setValueAtTime(350, t); sz.frequency.linearRampToValueAtTime(2600, t + 0.12); sz.frequency.exponentialRampToValueAtTime(1300, t + d + 0.01);
      v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.06); v.gain.setValueAtTime(g * 0.85, t + Math.max(0.07, d - 0.12)); v.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.35);
      for (const dt of [0, 7]) { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dt; o.connect(sz); o.start(t); o.stop(t + d + 0.4); }
      sz.connect(v); v.connect(bus);
    };
    const yayli = (m, t, d, g) => {   // üç hafif kaymış testere dişi, yavaş açılış: yaylılar
      const sz = a.createBiquadFilter(), v = a.createGain(); sz.type = 'lowpass'; sz.frequency.value = 1500;
      v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.3); v.gain.setValueAtTime(g, t + d); v.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.8);
      for (const dt of [-9, 0, 9]) { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dt; o.connect(sz); o.start(t); o.stop(t + d + 0.9); }
      sz.connect(v); v.connect(bus);
    };
    const timp = (m, t, g) => {
      const o = a.createOscillator(), v = a.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(hz(m) * 1.5, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.08);
      v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.005); v.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      o.connect(v); v.connect(bus); o.start(t); o.stop(t + 1.2);
    };
    const zil = (t, d, g, kabar) => {   // kabar: yükselen zil; değilse çarpışma zili
      const s = a.createBufferSource(), sz = a.createBiquadFilter(), v = a.createGain(); s.buffer = gb; sz.type = 'highpass'; sz.frequency.value = 5000;
      if (kabar) { v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + d); v.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.08); }
      else { v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + 0.005); v.gain.exponentialRampToValueAtTime(0.0001, t + d); }
      s.connect(sz); sz.connect(v); v.connect(bus); s.start(t); s.stop(t + d + 0.1);
    };
    for (let i = 0; i < 17; i++) timp(36, T + i * 0.09, 0.04 + 0.2 * i / 16);   // gümbürtü
    zil(T, 1.5, 0.05, true);
    const S = T + 1.5;
    const AKOR = [[S, 2, 36, [48, 55, 60, 64, 67]], [S + 2 * V, 2, 32, [44, 51, 56, 60, 63]], [S + 4 * V, 2, 34, [46, 53, 58, 62, 65]], [S + 6 * V, 3, 36, [48, 55, 60, 64, 67, 72]]];
    AKOR.forEach(([t, v, tm, notalar], i) => {
      const d = v * V; timp(tm, t, 0.42); zil(t, i === 3 ? 2.2 : 1, i === 3 ? 0.07 : 0.035);
      notalar.forEach(m => yayli(m, t, d, 0.022));
      [notalar[0], notalar[1], notalar[2]].forEach(m => bakir(m, t, d * 0.9, 0.035));
    });
    for (let i = 0; i < 5; i++) timp(36, S + 5.4 * V + i * 0.09, 0.08 + 0.05 * i);   // son akordan önce kısa gümbürtü
    const MEL = [[67, .5], [72, .5], [76, 1], [68, .5], [72, .5], [75, 1], [70, .5], [74, .5], [77, 1], [79, 3]];
    let b = 0; for (const [m, d] of MEL) { bakir(m, S + b * V, d * V * 0.92, 0.075); b += d; }
    return S + 9 * V;
  }
  // Bisco Ta-da (11 Aralık 2026). Kullanıcı: "girişteki epik müziği de değiştirelim bence"; dinleme sayfasında (ÇALIŞMA BELGELERİ\Giriş müziği\dinleme.html)
  // epik giriş "Olmadı", Bisco Ta-da "Beğendim" işaretlendi. ~3 sn, Bisco Bounce ile aynı ton ve hız: ksilofon koşusu (Sol-La-Si), marimba arpeji ve
  // davul, kaydırmalı düdük, Sol akoru, "ta-DAA!" Do akoru + çan + parıltı; bitince ezgi doğrudan bağlanır ve açılışta yarı düzeyde sürer.
  // Düzey dinleme sayfasındaki gibi: epik girişe göre 0,46 / 0,3 kat (ölçüm: epik RMS 0,034, Ta-da 0,022 bu oranla). Döndürür: ezginin başlama zamanı.
  function tadaGiris(T) {
    const a = M.AC, v = EZ.vurus, s = v / 4, hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const TN = { marimba: TINI.marimba, ksilofon: TINI.ksilofon, can: { k: [[1, 1, 1], [2.76, .35, .5], [5.4, .15, .3], [8.9, .06, .2]], son: () => 2.6 } };
    const bus = a.createGain(); bus.gain.value = 0.46 / 0.3; bus.connect(M.ana);
    // yankı (1,6 sn, %18)
    const y = a.createGain(), kv = a.createConvolver(), n = Math.floor(a.sampleRate * 1.6), ir = a.createBuffer(2, n, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    kv.buffer = ir; const kg = a.createGain(); kg.gain.value = 0.18; y.connect(bus); y.connect(kv); kv.connect(kg); kg.connect(bus);
    const gn = Math.floor(a.sampleRate * 1.5), gb = a.createBuffer(1, gn, a.sampleRate), gd = gb.getChannelData(0); for (let i = 0; i < gn; i++) gd[i] = Math.random() * 2 - 1;
    const nt = (m, t, d, tini, g) => { const TT = TN[tini], son = TT.son(d), f = hz(m);
      for (const [k, gg, ss] of TT.k) { const o = a.createOscillator(), w = a.createGain(); o.type = 'sine'; o.frequency.value = f * k;
        w.gain.setValueAtTime(0.0001, t); w.gain.linearRampToValueAtTime(0.2 * g * gg, t + 0.006); w.gain.exponentialRampToValueAtTime(0.0001, t + son * ss);
        o.connect(w); w.connect(y); o.start(t); o.stop(t + son * ss + 0.05); } };
    const bs = (m, t, d) => { const o = a.createOscillator(), w = a.createGain(); o.type = 'triangle'; o.frequency.value = hz(m);
      w.gain.setValueAtTime(0.0001, t); w.gain.linearRampToValueAtTime(0.13, t + 0.02); w.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
      o.connect(w); w.connect(y); o.start(t); o.stop(t + d); };
    const tok = t => { const o = a.createOscillator(), w = a.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
      w.gain.setValueAtTime(0.0001, t); w.gain.linearRampToValueAtTime(0.32, t + 0.004); w.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(w); w.connect(y); o.start(t); o.stop(t + 0.2); };
    const sz = (t, tip, frek, d, g) => { const b = a.createBufferSource(), f = a.createBiquadFilter(), w = a.createGain(); b.buffer = gb;
      f.type = tip; f.frequency.value = frek; if (tip === 'bandpass') f.Q.value = 0.8;
      w.gain.setValueAtTime(0.0001, t); w.gain.linearRampToValueAtTime(g, t + 0.004); w.gain.exponentialRampToValueAtTime(0.0001, t + d);
      b.connect(f); f.connect(w); w.connect(y); b.start(t); b.stop(t + d + 0.05); };
    const cirp = t => sz(t, 'bandpass', 1600, 0.12, 0.1);
    const duduk = (t, f1, f2, d, g) => { const o = a.createOscillator(), w = a.createGain(), l = a.createOscillator(), lg = a.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); l.frequency.value = 6; lg.gain.value = f2 * 0.02; l.connect(lg); lg.connect(o.frequency);
      w.gain.setValueAtTime(0.0001, t); w.gain.linearRampToValueAtTime(g, t + 0.03); w.gain.setValueAtTime(g, t + d); w.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.12);
      o.connect(w); w.connect(y); o.start(t); l.start(t); o.stop(t + d + 0.15); l.stop(t + d + 0.15); };
    [67, 69, 71].forEach((m, i) => nt(m, T + i * s, .2, 'ksilofon', .8));
    const B1 = T + 3 * s;
    [72, 76, 79, 84].forEach((m, i) => nt(m, B1 + i * s, .2, 'marimba', 1));
    tok(B1); cirp(B1); bs(48, B1, v);
    duduk(B1 + 4 * s, 520, 1560, .38, .045);
    const B2 = B1 + 2 * v;
    [67, 71, 74, 79].forEach(m => nt(m, B2, .2, 'marimba', .8)); tok(B2); cirp(B2); bs(43, B2, v);
    const B3 = B2 + v;
    [72, 76, 79, 84].forEach(m => nt(m, B3, .8, 'marimba', 1)); nt(96, B3, 1, 'can', .3);
    tok(B3); cirp(B3); bs(48, B3, 2 * v); sz(B3, 'highpass', 6000, 1.4, .05);
    [91, 96, 100].forEach((m, i) => nt(m, B3 + .1 + i * .07, .2, 'ksilofon', .35));
    return B3 + 2 * v;
  }
  function planla() {
    const a = M.AC; if (!a || !M.calisiyor) return;
    if (M.hafifZaman && a.currentTime >= M.hafifZaman) { M.hafifZaman = 0; M.hafif = true; duzey(); }
    const simdi = a.currentTime, ufuk = simdi + 0.4, sessiz = !M.acik || !M.ses || document.hidden || M.video;
    for (;;) {
      const e = M.OLAY[M.i], t = M.basla + (M.tur * M.DV + e.b) * EZ.vurus; if (t > ufuk) break;
      if (!sessiz && t > simdi - 0.02) nota(e, Math.max(t, simdi));
      if (++M.i >= M.OLAY.length) { M.i = 0; M.tur++; }
    }
  }
  function duzey() {
    if (!M.ana) return;
    const sus = !M.acik || !M.ses || document.hidden || M.video, g = sus ? 0 : DUZEY * (M.kis ? 0.3 : 1) * (M.hafif ? 0.5 : 1);
    M.ana.gain.setTargetAtTime(g, M.AC.currentTime, sus || M.kis ? 0.12 : 0.6);
  }
  function muzikBaslat() {
    const a = ac(); if (!a || M.calisiyor) return;
    M.ana = a.createGain(); M.ana.gain.value = 0; M.ana.connect(a.destination);
    M.calisiyor = true; M.i = 0; M.tur = 0; M.basla = a.currentTime + 0.15;
    // 11 Aralık 2026: açılış girişi bir süre Bisco Ta-da oldu; aynı gün kullanıcı: "müzik epik girişe geri dönelim" → yine epik giriş (tadaGiris kodda duruyor, çağrılmıyor)
    if (window.BISCO_EPIK_GIRIS) { try { M.basla = epikGiris(a.currentTime + 0.1); M.hafifZaman = M.basla; } catch (e) { M.hafif = true; } }
    setInterval(planla, 100); planla(); duzey();
  }
  document.addEventListener('visibilitychange', duzey);
  // kısa efekt sesleri (tık, bip, parıltı)
  function ton(f, sure, tip, guc, gec) {
    const a = ac(); if (!a || !M.ses) return; const t = a.currentTime + (gec || 0);
    const o = a.createOscillator(), v = a.createGain(); o.type = tip || 'sine'; o.frequency.value = f;
    v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(guc || 0.12, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + sure + 0.05);
  }
  const tik = () => ton(880, 0.08, 'triangle', 0.1);
  const bip = () => { ton(220, 0.16, 'square', 0.05); ton(180, 0.2, 'square', 0.05, 0.12); };
  const parilti = () => [784, 988, 1175, 1568].forEach((f, i) => ton(f, 0.35, 'sine', 0.09, i * 0.08));
  // dosya sesleri: kelime (Puck → Heart) ve Puck sözleri
  let calan = null, calSira = 0;   // calSira: her yeni ses bir artar; araya giren ses süren söyleyişi keser
  function cal(url) {
    calSira++;
    return new Promise(res => {
      if (!url || !M.ses) return res();
      try {
        if (calan) { calan.onended = null; calan.pause(); }
        const a = new Audio(url); calan = a; let oldu = false;
        const bitti = () => { if (oldu) return; oldu = true; if (calan === a) { M.kis = false; duzey(); } res(); };
        a.onended = bitti; a.onerror = bitti; setTimeout(bitti, 6000);   // 2 Aralık 2026: 4 → 6 sn (rehber yönergeleri 4,7 sn'ye kadar)
        M.kis = true; duzey(); a.play().catch(bitti);
      } catch (e) { res(); }
    });
  }
  // 29 Kasım 2026, kullanıcı: "önce heart söylesin, sonra puck tekrar etsin". Puck dosyası yoksa yalnızca Heart.
  // Aynı gün sonra: "her yerde tekrar olmasın, sadece ilk öğrenme (resimli sesli sayfalarda) puck tekrarı olsun". Açılış ve haritadaki figürler yalnızca Heart; ikili = true ise Heart + Puck.
  async function kelime(s, ikili) {
    const P = window.SES_PUCK && SES_PUCK.sesler && SES_PUCK.sesler.Puck, K = window.SES_ARSIV_L4 && SES_ARSIV_L4.sesler;
    // 2 Aralık 2026: yetişkin ses Frankie (ElevenLabs); Frankie dosyası yoksa Heart
    const F = window.SES_FRANKIE && SES_FRANKIE.sesler && SES_FRANKIE.sesler.Frankie;
    // 3 Aralık 2026, kullanıcı: "kelime ve cümleler frankie olsun". Önce Frankie, yoksa Lila (ElevenLabs), o da yoksa Heart
    const L = window.SES_LILA && SES_LILA.sesler && SES_LILA.sesler.Lila;
    // 11 Aralık 2026, kullanıcı: "seçtiklerimi uygulamaya kur". Kulakla seçilen yetişkin ses önce (ortak/ses-secimi.js).
    const sec = window.BISCO_SES_SECIMI && BISCO_SES_SECIMI[s], SM = sec === 'Frankie' ? F : sec === 'Lila' ? L : sec === 'Heart' ? K && K.Heart : null;
    // 15 Aralık 2026, kullanıcı: "kalanlar için britney üret, sonra kontrol ederim" → "kontrol ettim, hatalıları işaretledim". Yetişkin kelime sesi önce Brittney;
    // hatalı işaretlenenler (brittney-istisna.txt) manifestte yok, onlarda eski sıra: seçilen ses, Frankie, Lila, Heart.
    const B = window.SES_BRITTNEY && SES_BRITTNEY.sesler && SES_BRITTNEY.sesler.Brittney;
    const h = B && B[s] ? SES_KOK + B[s] : SM && SM[s] ? SES_KOK + SM[s] : F && F[s] ? SES_KOK + F[s] : L && L[s] ? SES_KOK + L[s] : K && K.Heart && K.Heart[s] ? SES_KOK + K.Heart[s] : null, p = P && P[s] ? SES_KOK + P[s] : null;
    const ilk = cal(h || p), sira = calSira; await ilk;
    if (!ikili || !h || !p || sira !== calSira) return;
    await new Promise(r => setTimeout(r, 150)); if (sira !== calSira) return;
    return cal(p);
  }
  // 2 Aralık 2026: sözler Frankie (ElevenLabs). 3 Aralık 2026, kullanıcı: "yönerge ve dönütleri pucktan deneyelim bi". Önce Puck, Puck dosyası yoksa Frankie.
  // 3 Aralık 2026, kullanıcı (6 aday karşılaştırmasından sonra): "hepsi lila olsun, lila harika". Övgü ve yönerge sözleri önce ElevenLabs Lila (Upbeat Kids Learning), yoksa Puck, o da yoksa Frankie.
  // 14 Aralık 2026, kullanıcı: "kelime dışındaki ifadeleri onunla yapalım; yönergeler dönütler etc" (ElevenLabs Brittney - Young, Peppy). Önce Brittney, yoksa Lila, Puck, Frankie.
  function soz(anahtar) {
    const B = window.SES_SOZ_BRITTNEY && SES_SOZ_BRITTNEY.sesler && SES_SOZ_BRITTNEY.sesler.Brittney;
    const L = window.SES_SOZ_LILA && SES_SOZ_LILA.sesler && SES_SOZ_LILA.sesler.Lila, F = window.SES_SOZ_FRANKIE && SES_SOZ_FRANKIE.sesler && SES_SOZ_FRANKIE.sesler.Frankie, P = window.SES_SOZ && SES_SOZ.sesler && SES_SOZ.sesler.Puck;
    return cal(B && B[anahtar] ? SOZ_KOK + B[anahtar] : L && L[anahtar] ? SOZ_KOK + L[anahtar] : P && P[anahtar] ? SOZ_KOK + P[anahtar] : F && F[anahtar] ? SOZ_KOK + F[anahtar] : null);
  }
  function sesAc(v) { M.ses = v; try { localStorage.setItem('bisco-ses', v ? 'acik' : 'kapali'); } catch (e) {} if (!v && calan) calan.pause(); duzey(); }
  // 12 Aralık 2026, kullanıcı: "müziği ayrı kapatma seçeneği ekle". Yalnızca fon müziği (ve açılış girişi) susar; kelime, söz ve efekt sesleri sürer.
  // Kayıt bisco-muzik (eski harita sayfasıyla aynı anahtar). Ses kapalıysa müzik de zaten susar.
  function muzikAc(v) { M.acik = !!v; try { localStorage.setItem('bisco-muzik', v ? 'acik' : 'kapali'); } catch (e) {} duzey(); }
  addEventListener('pointerdown', muzikBaslat, true);
  // 2 Aralık 2026 (kullanıcı: "girişe müzik eklememişiz"): telefonda parmak ekrana değdiği an (pointerdown) tarayıcı sesi açmaz; ses ancak dokunuş tamamlanınca
  // (touchend, click) açılır. Müzik pointerdown'da kurulsa da ses bağlamı askıda kalıyordu, giriş müziği telefonda hiç duyulmuyordu.
  // Artık her tamamlanan dokunuşta ses bağlamı yeniden açılır (askıdaysa), müzik kaldığı yerden başlar.
  const kilitAc = () => { if (!M.calisiyor) muzikBaslat(); else ac(); };
  ['touchend', 'click', 'keydown'].forEach(o => addEventListener(o, kilitAc, { capture: true, passive: true }));
  // hikâye videosu oynarken fon müziği susar (ortak/hikaye.js)
  function videoModu(v) { M.video = !!v; if (v && calan) calan.pause(); duzey(); }
  return { ac, muzikBaslat, ton, tik, bip, parilti, kelime, soz, sesAc, muzikAc, videoModu, get ses() { return M.ses; }, get muzik() { return M.acik; } };
})();
