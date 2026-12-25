// Bisco English Words · yapboz çekirdeği (6 Aralık 2026; dunya/index.html'den buraya taşındı).
// Harita (yapboz defteri, yedek hediye kutusu) ile ders sayfası (bölge dersi sonundaki hediye kutusu) aynı tahtayı ve parçaları çizer.
// Kullanıcı (6 Aralık 2026): "aynı hediye kutusundan hem pul hem de puzzle çıksın ve bunlar aynı animasyonun içinde olsun, şu anda 2 hediye kutusu
// açılıyor gibi oluyor", "puzzle parçaları da sırayla uçarak yerlerine gitsinler çok da hızlı olmadan".
//  - Küçük yapbozlar (19 Aralık 2026'dan beri 4 + 6 + 10; önceden tek 4 × 5 = 20): ilk 20 bölgenin her biri bir parça verir. Büyük yapboz (10 × 10 = 100): her bölge bir parça (premiumda açılır).
//  - k: bölgenin sırası (0'dan; bölge no − 1 sırasıyla). Parçaların resimdeki yeri sabit bir karışık sırayla.
//  - Hediye görüldü kaydı haritanın kaydındadır (bisco-words-dunya → yp). Ders sayfası kutuyu açınca oraya ekler; harita aynı kutuyu ikinci kez açmaz.
window.BiscoYapboz = (function () {
  'use strict';
  // 11 Aralık 2026, kullanıcı: "telaffuz adımında puzzle parçaları kazansın, sonraki hediye adımında da pul kazansın". Parçalar artık telaffuz
  // durağında kazanılır (ders kaydı bisco-words-ilerleme → parca[bölge]). Önceden parça pulla geliyordu: eski kayıtta (parcaV yok) pulu olan
  // bölgelerin parçası bir kez parca'ya aktarılır. Ders sayfası her kayıtta parcaV yazar; yeni oyuncuda geçiş hiç çalışmaz.
  (function gecis() {
    try { const A = 'bisco-words-ilerleme', k = JSON.parse(localStorage.getItem(A) || 'null'); if (!k || k.parcaV) return;
      k.parca = Object.assign({}, k.sayfalar || {}, k.parca || {}); k.parcaV = 1; localStorage.setItem(A, JSON.stringify(k)); } catch (e) {}
  })();
  // 17 Aralık 2026, kullanıcı: "resimli sayfadaki ödülü konuşma durağına, konuşmadaki ödülü de radioya taşıyalım". Parça artık Bisco Radio'da
  // (Ders 3 durağı; ortak/bonus.js). Bu özellikten önce radyosu bitmiş temaların parçası bir kez açık sayılır (parcaV2) ve haritanın hediye
  // kaydına görüldü diye yazılır: uçuş olmaz. Daha önce kazanılmış parçalar (parca) olduğu gibi kalır.
  (function gecis2() {
    try { const A = 'bisco-words-ilerleme', k = JSON.parse(localStorage.getItem(A) || 'null'); if (!k || k.parcaV2) return;
      k.parca = k.parca || {}; const yeni = [];
      Object.keys(k.dersler || {}).forEach(a => { const m = /^(\d+)-3$/.exec(a); if (m && !k.parca[m[1]]) { k.parca[m[1]] = k.dersler[a].son || new Date().toLocaleDateString('sv'); yeni.push(+m[1] - 1); } });
      k.parcaV = 1; k.parcaV2 = 1; localStorage.setItem(A, JSON.stringify(k));
      const v = JSON.parse(localStorage.getItem('bisco-words-dunya') || 'null');
      if (v && Array.isArray(v.yp) && yeni.length) { yeni.forEach(i => { if (!v.yp.includes(i)) v.yp.push(i); }); localStorage.setItem('bisco-words-dunya', JSON.stringify(v)); }
    } catch (e) {}
  })();
  // 19 Aralık 2026 (oyun değerlendirmesi E14: ilk yapboz 20 parçaydı, ilk resim 20. temada, ~5–6 saatlik oyundan sonra bitiyordu).
  // Kullanıcı seçimi: "4 + 6 + 10 merdiveni". Ücretsiz 20 tema üç küçük yapboza bölündü: 1–4. tema 4 parça (2 × 2), 5–10. tema 6 parça (3 × 2),
  // 11–20. tema 10 parça (5 × 2). İlk resim 4. temada biter. 100'lük aynen. Dolu yuvalar bitirilen bölgelerden hesaplandığı için eski kayıtlar
  // kendiliğinden yeni tahtalara düşer. 20'lik tahta (yapboz-20.jpg) YP'de duruyor (ödül vitrini kullanır) ama artık parça vermiyor.
  const YP = {
    4: { r: '../gorseller/yapboz/yapboz-4.jpg', sut: 2, sat: 2 },
    6: { r: '../gorseller/yapboz/yapboz-6.jpg', sut: 3, sat: 2 },
    10: { r: '../gorseller/yapboz/yapboz-10.jpg', sut: 5, sat: 2 },
    20: { r: '../gorseller/yapboz/yapboz-20.jpg', sut: 4, sat: 5 },
    100: { r: '../gorseller/yapboz/yapboz-100.jpg', sut: 10, sat: 10 } };
  const KUCUK = [{ tur: 4, bas: 0 }, { tur: 6, bas: 4 }, { tur: 10, bas: 10 }];   // bas: yapbozun ilk bölgesi (k, 0'dan)
  const KUCUK_TUR = KUCUK.map(x => x.tur), TURLER = KUCUK_TUR.concat([100]);
  const kucukOf = k => KUCUK.find(x => k >= x.bas && k < x.bas + x.tur) || null;
  const UCRETSIZ = 20;   // ücretsiz bölge sayısı = küçük yapbozların toplam parçası (bu bölgeler küçük + 100'lük parça verir)
  const HARITA_KAYIT = 'bisco-words-dunya';
  const rastgele = tohum => () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  let siraOnbellek = null;
  function sira() {
    if (!siraOnbellek) {
      const kar = (n, t) => { const a = [...Array(n).keys()], r = rastgele(t); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      siraOnbellek = { 4: kar(4, 19122026), 6: kar(6, 19122027), 10: kar(10, 19122028), 20: kar(20, 20261205), 100: kar(100, 5122026) };
    }
    return siraOnbellek;
  }
  // k. bölgenin parçaları: 1–20. bölgede [küçük yapbozun parçası, 100'lük], 21. bölgeden sonra [100'lük]
  const parcalarOf = k => { const ky = kucukOf(k);
    return (ky ? [{ tur: ky.tur, i: sira()[ky.tur][k - ky.bas] }] : []).concat(k < 100 ? [{ tur: 100, i: sira()[100][k] }] : []); };
  // bitenK: parçası alınmış bölgelerin k listesi → o yapbozun dolu yuvaları
  function dolu(tur, bitenK) {
    const s = new Set(), ky = KUCUK.find(x => x.tur === tur);
    if (ky) bitenK.filter(k => k >= ky.bas && k < ky.bas + ky.tur).forEach(k => s.add(sira()[tur][k - ky.bas]));
    else if (tur === 20) bitenK.filter(k => k < 20).forEach(k => s.add(sira()[20][k]));
    else bitenK.filter(k => k < 100).forEach(k => s.add(sira()[100][k]));
    return s;
  }
  // Parçalar girintili-çıkıntılı (klasik yapboz): her iç kenarda bir yuvarlak çıkıntı, komşusunda aynı yerde girinti. Çıkıntının yönü tohumlu; dış kenarlar düz.
  const DUGUM = [[37, 0], [40, 0, 42, 3, 40, 7], [36, 15, 42, 22, 50, 22], [58, 22, 64, 15, 60, 7], [58, 3, 60, 0, 63, 0]];   // çıkıntı: (kenar boyunca, dışa doğru) %
  let kenarOnbellek = {}, kimlik = 0;
  function kenarlar(tur) {   // y[r][c]: r. ve r+1. satır arasındaki kenarda çıkıntı aşağı mı (+1) yukarı mı (-1); x[r][c]: c. ve c+1. sütun arası, sağa mı (+1)
    if (!kenarOnbellek[tur]) {
      const t = YP[tur], r = rastgele({ 4: 4404, 6: 6606, 10: 1010, 20: 7712 }[tur] || 9100), s = () => r() < .5 ? 1 : -1;
      kenarOnbellek[tur] = { y: [...Array(t.sat - 1)].map(() => [...Array(t.sut)].map(s)), x: [...Array(t.sat)].map(() => [...Array(t.sut - 1)].map(s)) };
    }
    return kenarOnbellek[tur];
  }
  function yol(tur, i) {   // parçanın yolu (tahta koordinatında, hücre 100 birim), saat yönünde
    const t = YP[tur], c = i % t.sut, r = Math.floor(i / t.sut), k = kenarlar(tur), x0 = c * 100, y0 = r * 100;
    const kenar = (ax, ay, ux, uy, s) => {   // (ax,ay)'dan u yönünde 100 birim; s: +1 dışa çıkıntı, -1 içe girinti, 0 düz
      if (!s) return ` L${ax + ux * 100} ${ay + uy * 100}`;
      const nx = uy * s, ny = -ux * s, p = (a, d) => `${(ax + ux * a + nx * d).toFixed(1)} ${(ay + uy * a + ny * d).toFixed(1)}`;
      return ` L${p(37, 0)}` + DUGUM.slice(1).map(q => ` C${p(q[0], q[1])} ${p(q[2], q[3])} ${p(q[4], q[5])}`).join('') + ` L${ax + ux * 100} ${ay + uy * 100}`;
    };
    const ust = r === 0 ? 0 : -k.y[r - 1][c], alt = r === t.sat - 1 ? 0 : k.y[r][c];
    const sol = c === 0 ? 0 : -k.x[r][c - 1], sag = c === t.sut - 1 ? 0 : k.x[r][c];
    return `M${x0} ${y0}` + kenar(x0, y0, 1, 0, ust) + kenar(x0 + 100, y0, 0, 1, sag) + kenar(x0 + 100, y0 + 100, -1, 0, alt) + kenar(x0, y0 + 100, 0, -1, sol) + 'Z';
  }
  // Tahta: kazanılmamış yuva boştur (yalnızca tahta zemini ve parça çizgisi); resim yalnızca kazanılan parçalarda görünür.
  // yeni: henüz yerine oturmamış (gizli) parçalar; d.parca(i) ile açılır, d.yuva(i) yuvanın ekrandaki merkezini ve hücre genişliğini verir.
  function tahta(tur, doluS, yeni) {
    const t = YP[tur], W = t.sut * 100, H = t.sat * 100, n = ++kimlik, img = `href="${t.r}" width="${W}" height="${H}" preserveAspectRatio="none"`;
    let tanim = '', renkli = '', cizgi = '';
    for (let i = 0; i < t.sut * t.sat; i++) {
      const y = yol(tur, i);
      tanim += `<clipPath id="ypk${n}-${i}"><path d="${y}"/></clipPath>`;
      const gri = !doluS.has(i) || (yeni && yeni.has(i));
      renkli += `<g class="yp-p${gri ? ' gri' : ''}" data-i="${i}"><image ${img} clip-path="url(#ypk${n}-${i})"/></g>`;
      cizgi += `<path d="${y}"/>`;
    }
    const d = document.createElement('div'); d.className = 'yp-tahta t' + tur; d.style.aspectRatio = `${t.sut} / ${t.sat}`;
    d.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${tanim}</defs>${renkli}<g class="yp-cizgi">${cizgi}</g></svg>`;
    d.parca = i => d.querySelector(`.yp-p[data-i="${i}"]`);
    d.yuva = i => { const r = d.getBoundingClientRect(), c = i % t.sut, s = Math.floor(i / t.sut);
      return { x: r.left + (c + .5) * r.width / t.sut, y: r.top + (s + .5) * r.height / t.sat, w: r.width / t.sut }; };
    return d;
  }
  // tek parça (hediye kutusundan çıkan): tahtadaki biçimin aynısı (çıkıntılarda komşu parçanın resmi görünür). viewBox 152 birim, hücre 100 birim.
  function parcaSvg(tur, i, bos) {   // bos: resimsiz düz parça (sayaçta henüz parça kazanılmamışsa)
    const t = YP[tur], c = i % t.sut, r = Math.floor(i / t.sut), id = 'ypt' + (++kimlik), y = yol(tur, i);
    if (bos) return `<svg class="yp-parca" viewBox="${c * 100 - 26} ${r * 100 - 26} 152 152"><path d="${y}" fill="#E2A253" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
    return `<svg class="yp-parca" viewBox="${c * 100 - 26} ${r * 100 - 26} 152 152"><defs><clipPath id="${id}"><path d="${y}"/></clipPath></defs>` +
      `<image href="${t.r}" width="${t.sut * 100}" height="${t.sat * 100}" preserveAspectRatio="none" clip-path="url(#${id})"/>` +
      `<path d="${y}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;
  }
  // parça uçuşu: kutudan çıkan parça (kaynak öğe) kendi yuvasına gider, yuvanın boyuna küçülür; varınca yuva renklenir.
  // sure: ms (kullanıcı: "çok da hızlı olmadan")
  // 11 Aralık 2026, ödül vitrininde seçilen "A · Dönerek gelir, tık": parça para gibi 3B dönerek (iki tur) yay çizer, yuvasının hemen üstünde
  // bir an asılı kalır, sonra "tık" diye yerine oturur; yuvada altın halka açılır.
  function parcaUcur(kaynak, tahtaEl, i, sure) {
    sure = sure || 1300;
    const a = kaynak.getBoundingClientRect(), y = tahtaEl.yuva(i);
    const hucre = a.width * 100 / 152, olcek = y.w / hucre;
    const dx = y.x - (a.left + a.width / 2), dy = y.y - (a.top + a.height / 2), ustte = Math.max(14, y.w * .45);
    kaynak.style.animation = 'none';
    const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const an = kaynak.animate(azHareket ? [
      { transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${olcek})` }
    ] : [
      { transform: 'perspective(600px) translate(0,0) rotateY(0deg) scale(1)' },
      { transform: `perspective(600px) translate(${dx * .5}px,${dy * .5 - 60}px) rotateY(540deg) scale(${(1 + olcek) / 2 * 1.35})`, offset: .55 },
      { transform: `perspective(600px) translate(${dx}px,${dy - ustte}px) rotateY(720deg) scale(${olcek * 1.15})`, offset: .86 },
      { transform: `perspective(600px) translate(${dx}px,${dy - ustte}px) rotateY(720deg) scale(${olcek * 1.15})`, offset: .94 },
      { transform: `perspective(600px) translate(${dx}px,${dy}px) rotateY(720deg) scale(${olcek})` }
    ], { duration: sure, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
    return an.finished.catch(() => {}).then(() => {
      kaynak.style.visibility = 'hidden';
      const p = tahtaEl.parca(i); if (p) { p.classList.remove('gri'); p.classList.add('yeni'); }
      halka(y.x, y.y, y.w * 1.6);
    });
  }
  // altın halka (yuvaya oturma ve yapboz tamamlama)
  function halka(x, y, boy) {
    const h = document.createElement('i'); h.className = 'yp-halka';
    Object.assign(h.style, { left: x - boy / 2 + 'px', top: y - boy / 2 + 'px', width: boy + 'px', height: boy + 'px' });
    document.body.appendChild(h); setTimeout(() => h.remove(), 700);
  }
  // yapboz tamamlandı (11 Aralık 2026, vitrinde seçilen "C · Yapboz tamamlandı"): parça çizgileri silinir, resimden parıltı geçer,
  // tahta büyüyüp yerine döner, çevresinde altın halkalar açılır. Ses ve konfeti çağıran sayfada. Söz: kutlama bitince çözülür (yaklaşık 1,6 sn).
  function tamamla(tahtaEl) {
    if (!tahtaEl || !tahtaEl.isConnected) return Promise.resolve();
    tahtaEl.classList.add('bitti');
    const p = document.createElement('i'); p.className = 'yp-parilti'; tahtaEl.appendChild(p);
    const r = tahtaEl.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    halka(x, y, Math.max(r.width, r.height) * 1.1); setTimeout(() => halka(x, y, Math.max(r.width, r.height) * 1.5), 180);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return new Promise(res => setTimeout(res, 600));
    return tahtaEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16) rotate(-2deg)', offset: .35 }, { transform: 'scale(1.06) rotate(1.5deg)', offset: .65 }, { transform: 'scale(1)' }],
      { duration: 1600, easing: 'ease-out' }).finished.catch(() => {});
  }
  // haritanın kaydına "bu bölgenin hediyesi görüldü" yazar. Kayıtta yp yoksa (özellikten önceki oyuncu) dokunulmaz: harita o zaman bütün pulları görülmüş sayar.
  function goruldu(k) {
    try { const v = JSON.parse(localStorage.getItem(HARITA_KAYIT) || 'null'); if (!v || !Array.isArray(v.yp)) return;
      if (!v.yp.includes(k)) { v.yp.push(k); localStorage.setItem(HARITA_KAYIT, JSON.stringify(v)); } } catch (e) {}
  }
  function stil() {
    if (document.getElementById('yp-stil')) return;
    const s = document.createElement('style'); s.id = 'yp-stil';
    s.textContent = `
.yp-tahta{position:relative;border-radius:6px;overflow:hidden;box-shadow:0 0 0 2px #7A4A1E;background:#EDE3D2}
.yp-tahta svg{display:block;width:100%;height:100%;overflow:visible}
.yp-p{transition:opacity 1s;transform-box:fill-box;transform-origin:center}
.yp-p.gri{opacity:0}
.yp-p.yeni{animation:ypYeni 1.6s ease-out both}
@keyframes ypYeni{0%{opacity:0;transform:scale(1)}40%{opacity:1;transform:scale(1.25);filter:brightness(1.4)}100%{opacity:1;transform:scale(1);filter:none}}
.yp-cizgi path{fill:none;stroke:rgba(70,40,15,.4);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.yp-parca{overflow:visible;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}
.yp-halka{position:fixed;z-index:60;border-radius:50%;border:5px solid #FFD54A;pointer-events:none;box-shadow:0 0 12px rgba(255,213,74,.8);animation:ypHalka .65s ease-out forwards}
@keyframes ypHalka{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}
.yp-tahta.bitti .yp-cizgi{transition:opacity .9s;opacity:0}
.yp-tahta.bitti{box-shadow:0 0 0 3px #F5C531,0 0 26px 6px rgba(255,213,74,.75)}
.yp-parilti{position:absolute;top:-10%;bottom:-10%;width:35%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);transform:skewX(-15deg);pointer-events:none;animation:ypParilti 1s ease-in-out .15s forwards}
@keyframes ypParilti{to{left:140%}}
@media (prefers-reduced-motion:reduce){.yp-parilti{display:none}}`;
    // .yp-cizgi: 5 Aralık 2026, kullanıcı: "çizgiler daha ince olsun ki resim bütününe bakınca gözü rahatsız etmesin" (1,6 → 0,7)
    document.head.appendChild(s);
  }
  stil();
  return { YP, UCRETSIZ, KUCUK, KUCUK_TUR, TURLER, kucukOf, sira, parcalarOf, dolu, yol, tahta, parcaSvg, parcaUcur, tamamla, goruldu };
})();
