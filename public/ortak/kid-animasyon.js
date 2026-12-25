// Bisco English Words · BiscoKid geri bildirim animasyonları (2 Aralık 2026).
// Kullanıcı: "doğru ve yanlış cevapta ya da bir bölüm tamamlandığında ekrana giren ve feedback veren bisco kid animasyonları yapabilir miyiz" → "3d olmaz mı?"
// Kaynak: Flow, Omni 1.2 Flash, 9:16 720p, yeşil zemin (gorseller/kid-animasyon/kid-dogru-asil-2.mp4, kid-yanlis-asil-2.mp4; istem ARŞİVLER\FLOW SAHNELERİ).
// ffmpeg ile zemin silindi ve parçalar kare şeridine (sprite) çevrildi: 15 kare/sn, kare yüksekliği 300, 6 sütun. Animasyonlu resim yerine şerit:
// her seferinde baştan oynar ve iPhone/Android'de aynı çalışır.
// Akışı durdurmaz: ekrana kayarak girer, oynar, çıkar; dokunuşları engellemez (pointer-events: none).
window.BiscoKidAnim = (function () {
  'use strict';
  const TABAN = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/kid-animasyon\.js.*$/, '');
  const W = 236, H = 300, KOL = 6, FPS = 15;
  // 4 Aralık 2026: klipler yenilendi. Kullanıcı: "yıldızlar çıkınca beliren biscokid karakteri orijinaline benzemiyor, kısım denemede bu kim diye sordu".
  // Eski klipte kep öne dönüktü, yüz küçük, gövde inceydi. Yeni klipler asıl BiscoKid resmiyle başlar (Flow Frames → Start: kid-baslangic-kare.png,
  // Omni 1.2 Flash). Eskiler gorseller/kid-animasyon/eski/ içinde. Kesim: gorseller/kid-animasyon/kid-serit.ps1 (kırpma y 250–1000, kare yüksekliği 300).
  // kid-dogru-asil-2.mp4: zipla 1,0–2,6 sn (büyük zıplama, kollar havada), alkis 2,9–4,4 sn, hopla 1,0–2,8 sn (bitiş ekranı: aynı büyük zıplama,
  // gözü açık gülümseyerek biter; klibin sonundaki küçük hop zayıf kaldı). kid-yanlis-asil-2.mp4: dusun 1,0–2,8 sn (çenesine dokunup yukarı bakar),
  // silk 5,0–6,6 sn (avuçlar açık, geniş gülümsemeli omuz silkme). w, h: kare boyu (verilmezse 236×300); kollar açılan parçalarda kare daha geniş.
  const PARCA = { zipla: { n: 24, w: 274 }, alkis: { n: 23 }, hopla: { n: 28, w: 274 }, dusun: { n: 28 }, silk: { n: 24, w: 264 } };
  // 5 Aralık 2026: öteki karakterlerin klipleri. Kullanıcı: "üretmeyi deneyebilirsin hareketleri" → "Hareketli klip, önce deneme": pilot BiscoCousin.
  // Aynı yöntem: asıl resim başlangıç karesi (gorseller/karakter-klip/<k>-baslangic-kare.png), Flow Frames, Omni 1.2 Flash, 9:16 720p, 8 sn;
  // istemler ARŞİVLER\FLOW SAHNELERİ\Karakter geri bildirim klipleri - istemler.md. Kesim kid-serit.ps1 ile: X 0, Gen 720, Y 220, Yuk 740 (kare 292×300).
  // cousin-dogru.mp4: zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; cousin-yanlis.mp4: dusun 1,0–2,8, silk 5,0–6,6. Klibi olmayan karakter poz hareketiyle oynar (karakter-hareket.js).
  // arkadaş satırı: kare 292×300, karede %81 dolu → olcek 1.07 (görünen boy Kid'in 1,2 katı; karakter-hareket.js'te arkadaşlar 70 sayılır)
  // Kolu ya da eşyası geniş olanlar karede daha kısa üretildi (arkadas-kare.ps1, en çok 520 px): onların olcek'i büyütülür.
  const arkadas = (k, zipla, alkis, hopla, olcek = 1.07) => ({ kok: TABAN + 'gorseller/karakter-klip/' + k + '-', w: 292, olcek, parca: { zipla: { n: zipla }, alkis: { n: alkis }, hopla: { n: hopla }, dusun: { n: 28 }, silk: { n: 24 } } });
  const KARAKTER = {
    biscokid: { kok: TABAN + 'gorseller/kid-animasyon/kid-', parca: PARCA, w: W },
    // 23 Aralık 2026: Cousin'in klipleri kısa kabarık saçla yenilendi (cousin-kisa-dogru.mp4, cousin-kisa-yanlis.mp4; aralıklar aynı; -KenarArindir). Başlangıç karesi
    // biscocousin-kisa-sac-baslangic.png: karakter %88 boyda, kollar açılınca kadrajdan taşmasın. Karede ~%69 dolu → olcek 1.08 (görünen boy eskisiyle aynı).
    biscocousin: { kok: TABAN + 'gorseller/karakter-klip/biscocousin-', w: 292, olcek: 1.08, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoMom (5 Aralık 2026, aynı gün 2. karakter): mom-dogru.mp4 zipla 1,0–2,6, alkis 3,1–4,5, hopla 1,0–3,0; mom-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6.
    // Kesim X 110, Gen 540 (ince gövde; kare 219×300). Flow kredisi burada bitti; öteki karakterler 24 Aralık 2026'dan sonra.
    biscomom: { kok: TABAN + 'gorseller/karakter-klip/biscomom-', w: 219, olcek: 1.22, parca: { zipla: { n: 24 }, alkis: { n: 22 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoDad (6 Aralık 2026; kullanıcı: "yettiği kadar üretiriz", 60 kredinin 48'i): dad-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0;
    // dad-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (geniş kollar; kare 292×300). Karede ~%74 dolu → olcek 1.26 (görünen boy Kid'in 1,3 katı).
    biscodad: { kok: TABAN + 'gorseller/karakter-klip/biscodad-', w: 292, olcek: 1.26, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoSister (16 Aralık 2026; kullanıcı: "flow benim günlük limitimi 60 a çıkarıyor her gün, o yüzden karakterlerin hareketlerine devam edebiliriz"; 60 kredinin 48'i):
    // sister-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; sister-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300). Karede ~%78 dolu → olcek 1.21.
    biscosister: { kok: TABAN + 'gorseller/karakter-klip/biscosister-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoBrother (17 Aralık 2026; kullanıcı: "flowdaki karakter animasyonu için gereken kısa videolarımıza devam et kaldığın yerden kredi yettiği kadar"):
    // brother-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; brother-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300). Karede ~%78 dolu → olcek 1.21.
    biscobrother: { kok: TABAN + 'gorseller/karakter-klip/biscobrother-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoUncle (17 Aralık 2026 gece; kullanıcı: "flow video kredilerim azalmamış, karakter animasyonlarında nerede kaldıysan üretmeye devam et"; 60 kredinin 48'i):
    // uncle-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; uncle-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300), -KenarArindir
    // (yeşil bere, gözlük ve ayakkabı griye dönmesin). Karede ~%78 dolu → olcek 1.21. Fırçası elinde; omuz silkerken fırça el değiştiriyor.
    biscouncle: { kok: TABAN + 'gorseller/karakter-klip/biscouncle-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoAunt (18 Aralık 2026; kullanıcı: "flowda 52 kredimiz var. Oyun içi animasyon hareketlerini üretmeye devam edebilirsin kaldığın yerden"; Omni 1.2 Flash, 48 kredi;
    // Veo 3.1 Lite denemesi kullanılmadı): aunt-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; aunt-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6.
    // Kesim X 0, Gen 720 (kare 292×300), -KenarArindir (sarı şapka, gözlük, atkı ve çizme turuncuya dönmesin). Karede ~%77 dolu → olcek 1.21.
    biscoaunt: { kok: TABAN + 'gorseller/karakter-klip/biscoaunt-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoGrandma (20 Aralık 2026; kullanıcı: "flowda 52 kredimiz var. Oyun içi animasyon hareketlerini üretmeye devam edebilirsin kaldığın yerden"; Omni 1.2 Flash, 48 kredi):
    // grandma-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; grandma-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300),
    // -KenarArindir -Esik 0.10:0.04 (0.13'te turkuaz hırka ve terlik yarı saydam kalıp soluk mavi-gri görünüyordu). Karede ~%77 dolu → olcek 1.21.
    biscograndma: { kok: TABAN + 'gorseller/karakter-klip/biscograndma-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoGrandpa (22 Aralık 2026; kullanıcı: "Oyun içi animasyon hareketlerini üretmeye devam edebilirsin kaldığın yerden flow müsait olduğunda"; Omni 1.2 Flash, 48 kredi):
    // grandpa-dogru-kurgu.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0 (ham klipte baston zıplarken el değiştiriyordu; kurgu aynalı ve kalkış inişin tersi, baston hep solda);
    // grandpa-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300), -KenarArindir. Karede ~%77 dolu → olcek 1.21.
    biscograndpa: { kok: TABAN + 'gorseller/karakter-klip/biscograndpa-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // Arkadaşlar (24 Aralık 2026; kullanıcı: "Evet, hepsini üret"): Omni 1.2 Flash 360p, karakter başına 16 kredi; istem, kare ve kesim gorseller/karakter-klip/arkadaslar/
    // (arkadas-istem.js, arkadas-kare.ps1, arkadas-serit.ps1; n değerlerini son betik yazar). Mavi zeminliler: yeşil parçası olanlar (Apple…).
    cook: arkadas('cook', 24, 21, 30),
    apple: arkadas('apple', 32, 24, 32),
    bear: arkadas('bear', 24, 21, 30),
    cat: arkadas('cat', 24, 21, 30),
    cupcake: arkadas('cupcake', 24, 21, 30),
    doctor: arkadas('doctor', 29, 26, 30),
    star: arkadas('star', 33, 23, 33),
    heart: arkadas('heart', 24, 21, 30),
    hero: arkadas('hero', 26, 21, 30),
    pilot: arkadas('pilot', 28, 21, 30),
    'police-officer': arkadas('police-officer', 24, 21, 30),
    queen: arkadas('queen', 24, 21, 30),
    king: arkadas('king', 24, 24, 30),
    sun: arkadas('sun', 28, 23, 30),
    astronaut: arkadas('astronaut', 24, 24, 30, 1.1),
    firefighter: arkadas('firefighter', 24, 29, 30),
    farmer: arkadas('farmer', 28, 28, 30, 1.11),
    builder: arkadas('builder', 29, 24, 30),
    scientist: arkadas('scientist', 24, 21, 30, 1.22),
    vet: arkadas('vet', 24, 24, 30),
    teacher: arkadas('teacher', 24, 29, 30, 1.36),
    painter: arkadas('painter', 24, 24, 30, 1.2),
    baker: arkadas('baker', 24, 24, 30),
    singer: arkadas('singer', 24, 24, 30),
    flower: arkadas('flower', 32, 24, 32, 1.16),
    moon: arkadas('moon', 24, 24, 30),
    cloud: arkadas('cloud', 24, 24, 30, 1.3),
    snowflake: arkadas('snowflake', 30, 24, 30, 1.26),
    shell: arkadas('shell', 24, 28, 30),
    dog: arkadas('dog', 28, 29, 30),
    rabbit: arkadas('rabbit', 28, 24, 30),
    owl: arkadas('owl', 30, 24, 30, 1.13),
    turtle: arkadas('turtle', 29, 28, 30),
    bee: arkadas('bee', 29, 29, 30),
    butterfly: arkadas('butterfly', 24, 21, 30, 1.32),
    penguin: arkadas('penguin', 29, 28, 30),
    octopus: arkadas('octopus', 24, 28, 30, 1.2),
    robot: arkadas('robot', 32, 28, 32),
    dragon: arkadas('dragon', 24, 28, 30),
    alien: arkadas('alien', 24, 21, 30),
    snowman: arkadas('snowman', 24, 28, 30)
  };
  // 24 Aralık 2026 gece, kullanıcı: "Evet, hepsini üret": 51 karakterin hayır (yana dönerek), üzgün ve bekleme (döngü) klipleri. Karakter başına tek 6 sn 360p klip;
  // istem arkadas-istem.js (3. klip), kesim ve aralıklar gorseller/karakter-klip/hayir-uzgun-bekle-serit.ps1. Sayılar: [hayır, üzgün] kare; bekleme hepsinde 27.
  // Derste yanlışta düşün, üzül, düşün, hayır sırası var (ders/index.html kidYanlis): artık pozla değil klipten oynar. Beklemeyi haritadaki karakter oynar (karakter-hareket.js BEKLE_KLIP); burada önceden yüklenmez.
  const EK = {
    biscokid: [36, 25], biscomom: [28, 25], biscodad: [30, 25], biscosister: [24, 25], biscobrother: [31, 25], biscouncle: [30, 25], biscoaunt: [27, 25], biscograndma: [25, 25],
    biscograndpa: [28, 25], biscocousin: [22, 24], cook: [28, 25], apple: [28, 25], bear: [31, 25], cat: [34, 24], cupcake: [33, 25], doctor: [28, 25],
    star: [24, 25], heart: [29, 25], hero: [29, 25], pilot: [21, 25], 'police-officer': [29, 25], queen: [31, 24], king: [31, 25], sun: [27, 25],
    robot: [28, 25], snowman: [29, 22], penguin: [24, 25], owl: [31, 25], flower: [28, 25], dragon: [26, 25], turtle: [31, 24], alien: [27, 24],
    butterfly: [31, 25], snowflake: [28, 25], astronaut: [28, 25], cloud: [30, 25], farmer: [21, 25], moon: [27, 25], rabbit: [34, 24], shell: [33, 24],
    singer: [26, 25], baker: [30, 25], bee: [33, 25], painter: [19, 25], teacher: [27, 25], vet: [27, 25], scientist: [28, 25], builder: [26, 25],
    firefighter: [27, 25], dog: [31, 25], octopus: [25, 25]
  };
  Object.keys(EK).forEach(k => { const c = KARAKTER[k], w = k === 'biscokid' ? 274 : c.w;
    c.parca = Object.assign({}, c.parca, { hayir: { n: EK[k][0], w }, uzgun: { n: EK[k][1], w }, bekle: { n: 27, w, dongu: 1 } }); });
  // olcek: karede karakter Kid'den daha dolu (Kid ~%72, Cousin ve Mom ~%77); görünen boy KARAKTER KİTABI oranına göre ayarlanır (en çok Kid'in 1,3 katı, karakter-hareket.js ile aynı)
  const olcekOf = k => kar(k).olcek || 1;
  const kar = k => KARAKTER[k || 'biscokid'];
  const parca = (ad, k) => { const c = kar(k); return c && c.parca[ad]; };
  const var_ = (ad, k) => !!parca(ad, k);
  const boyut = (p, k) => ({ pw: p.w || kar(k).w || W, ph: p.h || H });
  let stil = false, sira = 0;
  function stilKur() {
    if (stil) return; stil = true;
    const s = document.createElement('style');
    s.textContent = `.kid-anim{position:fixed;z-index:60;pointer-events:none;background-repeat:no-repeat;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25));transition:transform .28s cubic-bezier(.3,1.4,.6,1),opacity .2s}
.kid-anim.kose{right:max(6px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));transform:translateY(120%)}
.kid-anim.orta{left:50%;top:50%;transform:translate(-50%,-50%) scale(.3);opacity:0}
.kid-anim.kose.gir{transform:translateY(0)}
.kid-anim.orta.gir{transform:translate(-50%,-50%) scale(1);opacity:1}
@media (prefers-reduced-motion:reduce){.kid-anim{transition:opacity .2s}}`;
    document.head.appendChild(s);
  }
  // önceden yükle: ilk gösterimde boş kare görünmesin
  const yuklu = {};
  const adres = (ad, k) => kar(k).kok + ad + '.webp';
  function yukle(ad, k) { const u = adres(ad, k); if (!yuklu[u]) { const i = new Image(); i.src = u; yuklu[u] = i.decode ? i.decode().catch(() => {}) : Promise.resolve(); } return yuklu[u]; }
  Object.keys(PARCA).forEach(ad => yukle(ad));
  // onYukle(k): o karakterin bütün kliplerini önceden yükler (eşlikçi seçilince)
  function onYukle(k) { const c = kar(k); if (c) Object.keys(c.parca).forEach(ad => { if (!c.parca[ad].dongu) yukle(ad, k); }); }
  // oynat(ad, {yer: 'kose' | 'orta', boy: piksel yükseklik, k: karakter anahtarı}) → oynayıp kaybolunca çözülür
  async function oynat(ad, secenek) {
    secenek = secenek || {}; const k = secenek.k, p = parca(ad, k); if (!p) return;
    stilKur(); await yukle(ad, k);
    const no = ++sira; document.querySelectorAll('.kid-anim,.bh-kose').forEach(e => e.remove());   // aynı anda tek eşlikçi
    const { pw, ph } = boyut(p, k), boy = Math.round((secenek.boy || 150) * olcekOf(k)), olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-anim ' + (secenek.yer || 'kose');
    e.style.width = Math.round(pw * olcek) + 'px'; e.style.height = boy + 'px';
    e.style.backgroundImage = `url("${adres(ad, k)}")`; e.style.backgroundSize = `${pw * KOL * olcek}px ${ph * sat * olcek}px`;
    const kare = k => { e.style.backgroundPosition = `${-(k % KOL) * pw * olcek}px ${-Math.floor(k / KOL) * ph * olcek}px`; };
    kare(0); document.body.appendChild(e);
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('gir')));
    await new Promise(r => setTimeout(r, 200));
    const t0 = performance.now();
    await new Promise(bitti => {
      const adim = t => { if (no !== sira) return bitti(); const k = Math.min(p.n - 1, Math.floor((t - t0) / 1000 * FPS)); kare(k); if (k < p.n - 1) requestAnimationFrame(adim); else bitti(); };
      requestAnimationFrame(adim);
    });
    if (no !== sira) return;
    await new Promise(r => setTimeout(r, 150));
    e.classList.remove('gir'); await new Promise(r => setTimeout(r, 320)); e.remove();
  }
  // yerinde(ad, kap, boy): verilen kutunun içinde (ör. bitiş ekranı) bir kez oynar ve son karede kalır; döngülü parça (bekle) öğe kalkana kadar sürer; öğeyi döndürür
  function yerinde(ad, kap, boy, kk) {
    const p = parca(ad, kk); if (!p || !kap) return null;
    boy = Math.round((boy || 170) * olcekOf(kk)); const { pw, ph } = boyut(p, kk), olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-yerinde';
    e.style.cssText = `width:${Math.round(pw * olcek)}px;height:${boy}px;background-repeat:no-repeat;background-image:url("${adres(ad, kk)}");background-size:${pw * KOL * olcek}px ${ph * sat * olcek}px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.2))`;
    const kare = k => { e.style.backgroundPosition = `${-(k % KOL) * pw * olcek}px ${-Math.floor(k / KOL) * ph * olcek}px`; };
    kare(0); kap.appendChild(e);
    yukle(ad, kk).then(() => { const t0 = performance.now(); const adim = t => { if (!e.isConnected) return; const s = Math.max(0, Math.floor((t - t0) / 1000 * FPS)), k = p.dongu ? s % p.n : Math.min(p.n - 1, s); kare(k); if (p.dongu || k < p.n - 1) requestAnimationFrame(adim); }; requestAnimationFrame(adim); });
    return e;
  }
  return { oynat, yerinde, PARCA, KARAKTER, var: var_, onYukle };
})();
