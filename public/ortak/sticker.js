// Bisco English Words · altın sticker ve sticker defteri (17 Aralık 2026).
// Kullanıcı: "resimli sayfadaki ödülü konuşma durağına, konuşmadaki ödülü de radioya taşıyalım"; konuşmanın yeni ödülü için:
// "picturebooktaki stickerlardan ve sticker defterinden ekle".
// - Picture Book'taki altın sticker, defter ve uçuş buraya kopyalandı (kaynak: PICTURE BOOK APP\UYGULAMA\index.html, 11 Aralık 2026; Picture Book değişmedi).
//   Resim üretilmez: temanın simgesi (haritadaki bölge simgesi) altına boyanır, tırtıklı altın rozetin üstüne konur. 100 tema = 100 sticker.
// - Her temanın 5. durağı (konuşma) bitince o temanın sticker'ı kazanılır (ders/index.html telaffuzAc → kayıt sticker[bölge]).
//   "Şimdi konuşamam" ya da mikrofonsuz geçişte durak biter ama sticker verilmez; konuşarak (%50) bitirilince kazanılır (17 Aralık 2026).
//   Haritaya dönünce sticker duraktan kalkar, defter açılır, sticker yerine uçup yapışır, defter kapanır (dunya/index.html stickerYenilikler → ucur).
// - Eski kayıtlar: konuşmayı daha önce bitirmiş temaların sticker'ı açık sayılır (gecis: konus → sticker, bir kez; uçuşsuz).
// - Kayıt: bisco-words-ilerleme → sticker { bölge: tarih }, stickerV: 1 (geçiş yapıldı).
window.BiscoSticker = (function () {
  'use strict';
  const KAYIT = 'bisco-words-ilerleme';
  const oku = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } };
  // geçiş: konuşması bitmiş temalar (bu özellikten önce) sticker'ı almış sayılır. eskiler: geçişte açılanlar (harita bunları uçurmaz)
  let eskiler = [];
  (function gecis() {
    try { const k = JSON.parse(localStorage.getItem(KAYIT) || 'null'); if (!k || k.stickerV) return;
      // 17 Aralık 2026, kullanıcı: "şimdi konuşamam ile geçerse sticker kazanmasın": "Şimdi konuşamam" ile (yarısından azı söylenerek) ya da mikrofonsuz geçilmiş eski kayıtlar sayılmaz
      const hak = v => !!v && (v.atla ? ((v.kendi || 0) + (v.yardim || 0)) / Math.max(1, v.n || 10) >= .5 : !(v.mik === false && !v.sinanan));
      k.sticker = k.sticker || {}; Object.keys(k.konus || {}).forEach(no => { if (!k.sticker[no] && hak(k.konus[no])) { k.sticker[no] = (k.konus[no] && k.konus[no].t) || new Date().toLocaleDateString('sv'); eskiler.push(+no); } });
      k.stickerV = 1; localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {}
  })();
  let simgeYolu = () => '', karKok = '', sesCal = null, temalar = [];
  // kur({ simge: no => tema simgesinin yolu, karKok, ses, temalar: [no …] })
  function kur(a) { a = a || {}; if (a.simge) simgeYolu = a.simge; if (a.karKok) karKok = a.karKok; sesCal = a.ses || window.BiscoSes || null; if (a.temalar) temalar = a.temalar; stil(); }
  const kazanildi = (no, kay) => !!((kay || oku()).sticker || {})[no];
  const sayi = () => Object.keys(oku().sticker || {}).filter(n => temalar.includes(+n)).length;
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  const azHareket = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ton = (f, s, tur, v) => { if (sesCal && sesCal.ton) sesCal.ton(f, s, tur || 'sine', v || .05); };

  // ---- altın sticker ----
  // Picture Book'ta degrade kimlikleri her kopyada aynıydı (stkA/stkB); haritada gizli bir kopya degradeyi boş bırakabildiği için (anahtar simgesinde
  // görüldü, 17 Aralık 2026) her sticker kendi kimliğini alır.
  let kimlik = 0;
  function zemin() {
    const n = ++kimlik; let tirtik = '';
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; tirtik += `<circle cx="${(50 + 44 * Math.cos(a)).toFixed(2)}" cy="${(50 + 44 * Math.sin(a)).toFixed(2)}" r="5"/>`; }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
<linearGradient id="stkA${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".35" stop-color="#F7C93B"/><stop offset=".7" stop-color="#E0A21A"/><stop offset="1" stop-color="#B87A0E"/></linearGradient>
<radialGradient id="stkB${n}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFF6C9"/><stop offset=".45" stop-color="#FAD55A"/><stop offset="1" stop-color="#D9971A"/></radialGradient></defs>
<g fill="url(#stkA${n})"><circle cx="50" cy="50" r="44"/>${tirtik}</g>
<circle cx="50" cy="50" r="38" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2.5"/>
<circle cx="50" cy="50" r="34" fill="url(#stkB${n})" stroke="#B9800F" stroke-width="2"/></svg>`;
  }
  function sticker(no, sinif) {
    const s = el('div', 'bs-sticker' + (sinif ? ' ' + sinif : ''), zemin() + '<i class="bs-parilti"></i>');
    const src = simgeYolu(no); if (src) { const i = new Image(); i.alt = ''; i.draggable = false; i.src = src; s.appendChild(i); }
    return s;
  }
  // defter düğmesinin simgesi: simgesiz altın sticker, ortada yıldız
  const defterSimge = () => el('div', 'bs-sticker', zemin() + '<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%"><path d="M50 30l6 13 14 1.5-10.5 9.5 3 14L50 61l-12.5 7 3-14L30 44.5 44 43z" fill="#C98A0C" stroke="#FFF4C2" stroke-width="1.5" stroke-linejoin="round"/></svg>');

  function stil() {
    if (document.getElementById('bs-stil')) return;
    const s = document.createElement('style'); s.id = 'bs-stil';
    s.textContent = `
.bs-sticker{position:relative;width:60px;aspect-ratio:1;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(80,45,0,.45))}
.bs-sticker>svg{position:absolute;inset:0;width:100%;height:100%}
.bs-sticker>img{position:absolute;left:22%;top:22%;width:56%;height:56%;object-fit:contain;filter:grayscale(1) contrast(1.25) brightness(1.3) sepia(1) saturate(4) hue-rotate(-6deg) brightness(.98) drop-shadow(0 0 .8px #7A4C02) drop-shadow(0 1.5px 0 #8C5A05) drop-shadow(0 -1px 0 #FFF4C2)}
.bs-parilti{position:absolute;left:16%;top:16%;width:68%;height:68%;border-radius:50%;overflow:hidden;z-index:1}
.bs-parilti::before{content:'';position:absolute;top:-20%;bottom:-20%;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);transform:skewX(-18deg);animation:bsParla 3.6s ease-in-out infinite}
@keyframes bsParla{0%,55%{left:-60%}85%,100%{left:130%}}
.bs-kat{position:fixed;inset:0;z-index:31000;display:grid;place-items:center;background:rgba(70,40,10,.5);animation:bsGir .3s ease-out}
.bs-kat.kapan{transition:opacity .35s;opacity:0}
@keyframes bsGir{from{opacity:0}}
.bs-kutu{position:relative;width:min(92vw,430px);max-height:82vh;overflow-y:auto;background:#FFF3DD;border-radius:26px;padding:14px 12px 4px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.3),inset 0 0 0 4px #F5D9A8}
.bs-ust{position:sticky;top:-14px;z-index:3;display:flex;align-items:center;justify-content:center;gap:8px;font:900 20px/1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#6B4A1E;padding:4px 0 10px;background:#FFF3DD}
.bs-ust .bs-sticker{width:34px}
.bs-ust small{font-size:14px;opacity:.6}
.bs-kapat{position:absolute;right:6px;top:2px;width:40px;height:40px;border:0;border-radius:50%;background:#fff;box-shadow:0 3px 0 #E2CFA8;padding:8px;cursor:pointer}
.bs-kapat svg{width:100%;height:100%}
/* defter sayfası (Picture Book vitrini "1 · Krem, noktalı"): turuncu noktalı krem kâğıt, solda spiral, üstte altın yıldızlı şerit */
.bs-sayfa{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px 8px;padding:32px 10px 12px 30px;border-radius:18px;
  background:radial-gradient(circle,rgba(242,155,56,.2) 1.2px,transparent 1.7px) 0 0/14px 14px,linear-gradient(160deg,#FFFDF7,#FFEFCF);
  box-shadow:inset 0 0 0 2px #F0DFC0,inset 12px 0 12px -8px rgba(0,0,0,.15),0 3px 0 #E2CFA8;margin-bottom:12px}
.bs-spiral{position:absolute;left:5px;top:12px;bottom:12px;width:22px;pointer-events:none;
  background:radial-gradient(circle at 15px 50%,#D9C49A 3px,transparent 3.6px) 0 0/22px 17px,linear-gradient(180deg,transparent 0 5px,#A9B0BC 5px 6px,#F1F3F7 6px 8px,#8C94A2 8px 10px,transparent 10px) 0 0/22px 17px;
  -webkit-mask:linear-gradient(90deg,#000 0 18px,transparent 18px);mask:linear-gradient(90deg,#000 0 18px,transparent 18px)}
.bs-serit{position:absolute;left:50%;top:7px;width:118px;height:18px;margin-left:-52px;display:flex;justify-content:center;align-items:center;gap:8px;pointer-events:none;
  background:linear-gradient(180deg,#FFE58A,#F5C531 55%,#D9971A);clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%)}
.bs-serit>i{width:11px;height:11px;background:#fff;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}
.bs-yer{position:relative;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 36%,#FFFFFF,#F4E3BF);
  box-shadow:inset 0 3px 6px rgba(150,100,30,.3),0 1px 0 #fff;outline:2px dashed rgba(201,140,40,.55);outline-offset:-5px}
.bs-yer>img.golge{width:52%;height:52%;object-fit:contain;opacity:.42;filter:grayscale(1) sepia(1) saturate(3) hue-rotate(-8deg) brightness(1.05)}
.bs-yer.dolu{box-shadow:none;outline:0;background:none}
.bs-yer .bs-no{position:absolute;right:-3px;bottom:-3px;min-width:18px;height:16px;padding:0 3px;border-radius:8px;background:#fff;font:900 10px/16px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#A88A55;text-align:center;box-shadow:0 1px 2px rgba(0,0,0,.15);z-index:7}
.bs-sticker.yerde{position:absolute;left:-7%;top:-7%;width:114%;transform:rotate(var(--r,-8deg))}
.bs-sticker.yerde .bs-parilti{display:none}
.bs-yer.yeni .bs-sticker{animation:bsOtur .55s cubic-bezier(.2,1.5,.4,1) both}
.bs-yer.yeni .bs-parilti{display:block}
.bs-yer.hop .bs-sticker{animation:bsHop .5s cubic-bezier(.3,1.5,.5,1)}
@keyframes bsOtur{0%{transform:scale(1.35) rotate(20deg)}100%{transform:rotate(var(--r,-8deg))}}
@keyframes bsHop{0%,100%{transform:rotate(var(--r,-8deg))}45%{transform:translateY(-12%) scale(1.12) rotate(var(--r,-8deg))}}
.bs-ucan{position:fixed;z-index:31500;pointer-events:none;margin:0}
/* defter kapağı (Picture Book vitrini "1 · Mor"; pul defterinin Bisco ailesi kapağının kardeşi): mor gök, altın tepede öbür aile, gökte altın sticker */
.bs-kapak{position:fixed;left:50%;top:50%;translate:-50% -50%;width:min(80vw,340px);aspect-ratio:270/200;z-index:31200;perspective:1200px;pointer-events:none}
.bs-kic{position:absolute;inset:0;border-radius:6px 14px 14px 6px;background:radial-gradient(circle,rgba(242,155,56,.2) 1.2px,transparent 1.7px) 0 0/14px 14px,linear-gradient(160deg,#FFFDF7,#FFEFCF);box-shadow:inset 0 0 0 2px #F0DFC0,0 10px 24px rgba(0,0,0,.3)}
.bs-kitap{position:absolute;inset:0;transform-origin:0 50%;backface-visibility:hidden;border-radius:6px 16px 16px 6px;box-shadow:0 12px 24px rgba(0,0,0,.35)}
.bs-yuz{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:linear-gradient(180deg,#4A2C8A,#6A45B8 70%,#8462CF);box-shadow:inset 0 0 0 3px #331D63,inset 6px 0 10px rgba(0,0,0,.25)}
.bs-sirt{position:absolute;left:-4.4%;top:0;bottom:0;width:5.2%;border-radius:6px 0 0 6px;background:linear-gradient(90deg,#331D63,#5B3AA0 60%,#331D63)}
.bs-nokta{position:absolute;aspect-ratio:1;border-radius:50%}
.bs-yildiz{position:absolute;aspect-ratio:1;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);background:radial-gradient(circle at 30% 30%,#FFF1A8,#F5C531 55%,#B9800F)}
.bs-tepe{position:absolute;left:-20%;right:-20%;bottom:-31%;height:55%;border-radius:50%;background:radial-gradient(ellipse at 50% 20%,#FFE58A,#F5C531 50%,#C98A0C);box-shadow:0 -2px 0 rgba(255,255,255,.4)}
.bs-kar{position:absolute;bottom:9%;transform:translateX(-50%);filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.bs-kar.onde{bottom:5%;z-index:2}
.bs-yuz .bs-sticker{position:absolute;left:72.6%;top:4%;width:21.5%;transform:rotate(-10deg);filter:drop-shadow(0 0 10px rgba(255,220,120,.85))}
.bs-kparilti{position:absolute;top:-20%;bottom:-20%;width:30%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-15deg);animation:bsKParla 1.2s ease-in-out .1s}
@keyframes bsKParla{to{left:130%}}
.bs-kv{position:fixed;width:11px;height:11px;border-radius:3px;z-index:31600;pointer-events:none;animation:bsKiv 1s ease-out forwards}
@keyframes bsKiv{0%{transform:translate(-50%,-50%) scale(1) rotate(0);opacity:1}100%{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(.4) rotate(540deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.bs-parilti::before,.bs-kparilti{animation:none}}`;
    document.head.appendChild(s);
  }
  function kivilcim(x, y, n) {
    const renk = ['#FFD23F', '#FFF3B0', '#F5C531', '#FF8A3D', '#3FBF2A'];
    for (let i = 0; i < n; i++) { const q = el('i', 'bs-kv'), a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 60;
      Object.assign(q.style, { left: x + 'px', top: y + 'px', background: renk[i % renk.length] }); q.style.setProperty('--x', Math.cos(a) * r + 'px'); q.style.setProperty('--y', Math.sin(a) * r + 'px');
      document.body.appendChild(q); setTimeout(() => q.remove(), 1100); }
  }
  const merkez = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  // ---- defter ----
  const egim = no => ((no * 37) % 17 - 8) + 'deg';                                  // her sticker biraz farklı eğik yapışır (her açılışta aynı)
  function izgara(kap, bosBirak) {
    const kay = oku(), yerler = {};
    for (let i = 0; i < temalar.length; i += 10) {
      const s = el('div', 'bs-sayfa'); kap.appendChild(s);
      s.append(el('i', 'bs-spiral'), el('i', 'bs-serit', '<i></i><i></i><i></i>'));
      for (const no of temalar.slice(i, i + 10)) {
        const y = el('div', 'bs-yer'); y.style.setProperty('--r', egim(no)); y.setAttribute('aria-label', 'Sticker ' + no);
        if (kazanildi(no, kay) && no !== bosBirak) { y.classList.add('dolu'); y.appendChild(sticker(no, 'yerde')); }
        else { const src = simgeYolu(no); if (src) { const g = new Image(); g.className = 'golge'; g.alt = ''; g.loading = 'lazy'; g.src = src; y.appendChild(g); } }
        y.appendChild(el('span', 'bs-no', String(no)));
        s.appendChild(y); yerler[no] = y;
      }
    }
    return yerler;
  }
  function kapak() {
    const k = el('div', 'bs-kapak'), ic = el('div', 'bs-kic'), kitap = el('div', 'bs-kitap'), yuz = el('div', 'bs-yuz');
    k.append(ic, kitap); kitap.append(el('i', 'bs-sirt'), yuz);
    for (let i = 0; i < 16; i++) { const n = el('i', 'bs-nokta'), b = 3 + (i * 7) % 5;
      Object.assign(n.style, { left: ((i * 61 + 13) % 250 + 8) / 2.7 + '%', top: ((i * 37 + 9) % 90 + 6) / 2 + '%', width: b / 2.7 + '%', background: i % 3 ? '#FFF6D0' : '#FFD54A', opacity: .55 + (i % 4) * .12 }); yuz.appendChild(n); }
    for (const [x, y, b] of [[9, 10, 6], [55.5, 6, 4.5]]) { const s = el('i', 'bs-yildiz'); Object.assign(s.style, { left: x + '%', top: y + '%', width: b + '%' }); yuz.appendChild(s); }
    yuz.appendChild(defterSimge());
    yuz.appendChild(el('i', 'bs-tepe'));
    if (karKok) for (const [a, h, x] of [['biscograndpa', 59, 14], ['biscograndma', 56, 31], ['biscocousin', 38, 50], ['biscoaunt', 58, 68], ['biscouncle', 57, 86]]) {
      const r = new Image(); r.className = 'bs-kar' + (a === 'biscocousin' ? ' onde' : ''); r.alt = ''; r.draggable = false; r.src = karKok + a + '.png';
      Object.assign(r.style, { left: x + '%', height: h + '%' }); yuz.appendChild(r);
    }
    yuz.appendChild(el('i', 'bs-kparilti'));
    return k;
  }
  async function kapakAcil(k, gecikme) {
    await bekle(gecikme || 0); if (!k.isConnected) return;
    ton(400, .25); setTimeout(() => ton(700, .25), 80); setTimeout(() => ton(1000, .2), 160);
    await k.querySelector('.bs-kitap').animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-165deg)' }], { duration: 750, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }).finished.catch(() => { });
    await k.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.08)' }], { duration: 260, fill: 'forwards' }).finished.catch(() => { });
    k.remove();
  }
  const KAPAT = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#5B2F1C" stroke-width="3" stroke-linecap="round"/></svg>';
  function katKur(bosBirak) {
    const kat = el('div', 'bs-kat'), kutu = el('div', 'bs-kutu'); kat.appendChild(kutu);
    const ust = el('div', 'bs-ust'); ust.appendChild(defterSimge());
    const say = el('span', '', `<b>${sayi() - (bosBirak ? 1 : 0)}</b><small>/${temalar.length}</small>`); ust.appendChild(say);
    const kapat = el('button', 'bs-kapat', KAPAT); kapat.type = 'button'; kapat.setAttribute('aria-label', 'Close'); ust.appendChild(kapat);
    kutu.appendChild(ust);
    const yerler = izgara(kutu, bosBirak);
    return { kat, kutu, say, kapat, yerler };
  }
  // defter (üst çubuktaki düğme): kapak açılır, 100 yer; kazanılmış sticker'a dokununca zıplar ve parlar
  function ac() {
    const { kat, kutu, kapat, yerler } = katKur();
    const kapa = () => { kat.classList.add('kapan'); setTimeout(() => kat.remove(), 380); };
    kapat.addEventListener('click', () => { if (sesCal) sesCal.tik(); kapa(); });
    kat.addEventListener('click', e => { if (e.target === kat) kapa(); });
    for (const y of Object.values(yerler)) y.addEventListener('click', () => {
      if (!y.classList.contains('dolu')) { if (sesCal && sesCal.bip) sesCal.bip(); return; }
      y.classList.remove('hop', 'yeni'); void y.offsetWidth; y.classList.add('hop'); ton(1175, .12); const [x, yy] = merkez(y); kivilcim(x, yy, 10);
    });
    document.body.appendChild(kat);
    if (!azHareket()) { kutu.style.opacity = '0'; const kp = kapak(); document.body.appendChild(kp);
      kapakAcil(kp, 150).then(() => kutu.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 250 }).finished.catch(() => { })).then(() => { kutu.style.opacity = ''; }); }
    return kat;
  }
  // yeni sticker: kaynak (DOMRect, durağın üstündeki soluk sticker) → ortaya yükselir, büyür, parlar ("You got a sticker!"),
  // defter açılır, sticker yerine uçup yapışır; sayfa dolduysa kutlama; defter kendiliğinden kapanır, düğme zıplar. Söz bitince çözülür (gösteri bekler).
  // se.kutudan (17 Aralık 2026, kullanıcı: "anahtar, pul, puzzle parçası ve sticker hepsi hediye kutusundan çıksın animasyonla"): sticker ortada açılan
  // hediye kutusundan (ortak/hediye-kutusu.js) fırlar; se.kapat kutunun örtüsünü defter açılmadan kaldırır.
  async function ucur(no, kaynak, dugme, se) {
    stil(); se = se || {};
    const W = kaynak ? Math.max(40, kaynak.width) : 70, x0 = kaynak ? kaynak.left + kaynak.width / 2 : innerWidth / 2, y0 = kaynak ? kaynak.top + kaynak.height / 2 : innerHeight * .42;
    const s = sticker(no, 'bs-ucan'); Object.assign(s.style, { left: (x0 - W / 2) + 'px', top: (y0 - W / 2) + 'px', width: W + 'px' }); document.body.appendChild(s);
    if (sesCal && sesCal.parilti) sesCal.parilti();
    const cx = innerWidth / 2 - x0, cy = innerHeight * .42 - y0, b = Math.min(150, innerWidth * .38) / W;
    if (se.kutudan) await s.animate([{ transform: 'translate(0px,30px) scale(.12) rotate(-40deg)', opacity: 0 }, { transform: `translate(0px,-70px) scale(${b * 1.15}) rotate(200deg)`, opacity: 1, offset: .55 },
      { transform: `translate(0px,0px) scale(${b}) rotate(360deg)`, opacity: 1 }], { duration: 850, easing: 'cubic-bezier(.3,1.25,.5,1)', fill: 'forwards' }).finished.catch(() => { });
    else await s.animate([{ transform: 'scale(1) rotate(-12deg)', filter: 'saturate(.35) opacity(.75)' }, { transform: `translate(${cx * .5}px,${cy * .5 - 40}px) scale(${b * .8}) rotate(170deg)`, offset: .55 },
      { transform: `translate(${cx}px,${cy}px) scale(${b}) rotate(360deg)`, filter: 'none' }], { duration: 950, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'forwards' }).finished.catch(() => { });
    { const [x, y] = merkez(s); kivilcim(x, y, 26); }
    [1047, 1319, 1568].forEach((f, i) => setTimeout(() => ton(f, .16, 'triangle', .06), i * 90));
    const salla = s.animate([{ transform: `translate(${cx}px,${cy}px) scale(${b}) rotate(0)` }, { transform: `translate(${cx}px,${cy}px) scale(${b * 1.08}) rotate(-8deg)` }, { transform: `translate(${cx}px,${cy}px) scale(${b * 1.08}) rotate(6deg)` }, { transform: `translate(${cx}px,${cy}px) scale(${b}) rotate(0)` }], { duration: 700, iterations: 2, fill: 'forwards' });
    await Promise.all([sesCal && sesCal.soz ? Promise.race([Promise.resolve(sesCal.soz('you-got-a-sticker')).catch(() => { }), bekle(3000)]) : null, bekle(1300)]);   // "You got a sticker!" (Brittney)
    salla.cancel(); s.style.transform = `translate(${cx}px,${cy}px) scale(${b})`;
    if (se.kapat) se.kapat();
    // defter açılır (önce mor kapak)
    const { kat, kutu, say, yerler } = katKur(no), yer = yerler[no];
    let kapandi = false; const kapa = () => { if (kapandi) return; kapandi = true; kat.classList.add('kapan'); setTimeout(() => kat.remove(), 380); };
    kat.addEventListener('click', kapa);
    s.style.zIndex = 31500; document.body.appendChild(kat); document.body.appendChild(s);
    if (yer) yer.scrollIntoView({ block: 'center' });
    if (!azHareket()) {
      kutu.style.opacity = '0'; const kp = kapak(); document.body.appendChild(kp);
      await kapakAcil(kp, 200);
      await kutu.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 250 }).finished.catch(() => { }); kutu.style.opacity = '';
    }
    await bekle(350);
    if (yer && !kapandi) {
      const r1 = s.getBoundingClientRect(), r2 = yer.getBoundingClientRect();
      const dx = r2.left + r2.width / 2 - (r1.left + r1.width / 2), dy = r2.top + r2.height / 2 - (r1.top + r1.height / 2), k = (r2.width * 1.14) / r1.width;
      ton(880, .12); setTimeout(() => ton(1175, .14), 120);
      await s.animate([{ transform: `translate(${cx}px,${cy}px) scale(${b})` }, { transform: `translate(${cx + dx * .45}px,${cy + dy * .45 - 90}px) rotate(170deg) scale(${b * 1.1})`, offset: .45 },
        { transform: `translate(${cx + dx}px,${cy + dy}px) rotate(352deg) scale(${b * k})` }], { duration: 1050, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }).finished.catch(() => { });
      s.remove();
      const g = yer.querySelector('img.golge'); if (g) g.remove(); yer.classList.add('dolu', 'yeni'); yer.prepend(sticker(no, 'yerde'));
      say.querySelector('b').textContent = sayi();
      ton(140, .12, 'sine', .3); setTimeout(() => ton(1319, .18, 'triangle', .06), 60);
      { const [x, y] = merkez(yer); kivilcim(x, y, 22); }
      // sayfanın 10 yeri dolduysa hepsi sırayla zıplar ve parlar (Picture Book vitrini "B · Sayfa dolunca kutlama")
      const sayfa = yer.closest('.bs-sayfa'), hepsi = sayfa ? [...sayfa.querySelectorAll('.bs-yer')] : [];
      if (hepsi.length && hepsi.every(y => y.classList.contains('dolu'))) {
        await bekle(450); [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => ton(f, .2, 'triangle', .06), i * 150));
        hepsi.forEach((y, i) => setTimeout(() => { y.classList.remove('yeni'); void y.offsetWidth; y.classList.add('yeni'); }, i * 110));
        await bekle(700); { const [x, y] = merkez(sayfa); kivilcim(x, y, 36); } await bekle(900);
      }
      await bekle(1500);
    } else s.remove();
    kapa(); await bekle(400);
    if (dugme) { dugme.classList.remove('kr-yut'); void dugme.offsetWidth; dugme.classList.add('kr-yut'); }
  }
  return { kur, sticker, defterSimge, ac, ucur, kazanildi, sayi, eskiler: () => eskiler.slice() };
})();
