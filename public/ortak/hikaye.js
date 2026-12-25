// Bisco English Words · pul hikâyesi videosu ve veli kapısı (30 Kasım 2026).
// Kullanıcı: "video uygulama ilk açıldığında çıkacak, onun dışında ise sadece bir butona basınca çıkacak oyun ekranındaki."
// - BiscoHikaye.oynat(kok, sonra): tam ekran oynatır; köşede baştan "geç" düğmesi durur (4 Aralık 2026'ya kadar 2 sn sonra çıkardı); bitince ya da geçilince sonra() çağrılır.
// - BiscoHikaye.izlendi(): video bu cihazda bir kez izlendi mi (localStorage, veri cihazda kalır).
// - BiscoVeli.kapi(): yetişkin sorusu (Türkçe yazıyla çarpma, rakamla cevap). Uygulama dışına giden bağlantılar (YouTube) bunun arkasındadır.
// Geç düğmesi simgedir. Video dosyası: <kok>hikaye/pul-hikayesi.mp4 = "Bisco English Intro Son Final kesik, büyük düğme" uygulama kopyası (12 Aralık 2026; 720×1280, crf 26, en çok 1,8 Mbps, 8,4 MB; 1080p kopya: hikaye\pul-hikayesi (1080p crf25, 12 Aralık 2026).mp4). 25,88–27,21 sn (ağızları açık sırıtma) kesildi;
// sondaki Play düğmesi büyük ve beyaz çerçeveli (Jenerik\words-giris-dugme.ps1: çap %27, merkez %70,8). Kapak düğmesi aynı resim, aynı yer ve boy.
// Kapak kutusu videonun object-fit:contain kutusuyla aynı: cq birimleri (vh telefonda adres çubuğunu da sayıyor, kapak videodan büyük çıkıyordu).
// Önceki kopya: hikaye\pul-hikayesi (Son Final, 11 Aralık 2026).mp4.
// Asıl: ARŞİVLER\FLOW SAHNELERİ\Jenerik\Bisco English Intro Harman (Words giriş videosu, dikey, 1080p, 44 sn).mp4.
// Eski videolar: hikaye\pul-hikayesi (Intro Final, 11 Aralık 2026).mp4, hikaye\pul-hikayesi (eski, 30 Kasım 2026).mp4.
// Kapak: hikaye/kapak.jpg (FF; Flow için asılları Jenerik\Words giriş videosu FF ve LF).
(function () {
  'use strict';
  const ANAHTAR = 'bisco-words-hikaye';
  function stil() {
    if (document.getElementById('bisco-hikaye-stil')) return;
    const s = document.createElement('style'); s.id = 'bisco-hikaye-stil';
    s.textContent = `
.bh-ortu{position:fixed;inset:0;z-index:50000;background:#000;display:flex;align-items:center;justify-content:center;animation:bhGir .3s ease-out}
@keyframes bhGir{from{opacity:0}to{opacity:1}}
.bh-ortu video{width:100%;height:100%;object-fit:contain;background:#000}
.bh-gec{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));width:58px;height:58px;border-radius:50%;border:3px solid #fff;background:rgba(40,25,10,.62);box-shadow:0 3px 10px rgba(0,0,0,.45);display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .4s;padding:0}
.bh-gec.var{opacity:1}
.bh-kapak{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;container-type:size}
.bh-kapak .bh-kare{position:relative;width:min(100cqw,56.25cqh);height:min(100cqh,177.78cqw);container-type:inline-size}
.bh-kapak .bh-zemin{position:absolute;inset:0;width:100%;height:100%;display:block}
.bh-kapak .bh-tabela{position:absolute;left:50%;top:55.6%;transform:translateX(-50%);padding:.04em .85em .12em;font:900 10.2cqw/1.15 "Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;letter-spacing:.03em;color:#FFF3D6;text-shadow:0 .05em 0 #3E1E0B;background:linear-gradient(#8E5328,#5B2F14);border:.07em solid #fff;border-radius:999px;box-shadow:inset 0 .07em 0 rgba(255,255,255,.22),0 .11em 0 #3E1E0B,0 .2em .3em rgba(40,70,120,.35);white-space:nowrap;transition:opacity .3s,transform .3s}
.bh-kapak .bh-dugme{position:absolute;left:50%;top:70.8%;width:27%;transform:translate(-50%,-50%);animation:bhAtim 1.4s .6s ease-in-out infinite;transition:opacity .3s}
@keyframes bhAtim{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.05)}}
.bh-kapak.git .bh-tabela{opacity:0;transform:translateX(-50%) scale(.85)}
.bh-kapak.git .bh-dugme{opacity:0;animation:none;transform:translate(-50%,-50%) scale(.85)}
.bh-kapak.git{pointer-events:none}
.bh-gec svg{width:30px;height:30px}
.bh-cik{animation:bhCik .45s ease-in forwards}
html.bh-oynuyor body>*:not(.bh-ortu){visibility:hidden}
html.bh-oynuyor body>*:not(.bh-ortu),html.bh-oynuyor body>*:not(.bh-ortu) *,html.bh-oynuyor body>*:not(.bh-ortu) *::before,html.bh-oynuyor body>*:not(.bh-ortu) *::after{animation-play-state:paused!important}
@keyframes bhCik{to{opacity:0}}
.bv-ortu{position:fixed;inset:0;z-index:50001;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,40,70,.6)}
.bv-kutu{width:min(100%,380px);background:#FFF8EA;border:4px solid #fff;border-radius:24px;box-shadow:0 8px 0 #E2B871,0 16px 34px rgba(0,0,0,.35);padding:18px 16px;font-family:"Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;color:#5B2F1C;text-align:center}
.bv-kutu b{font-size:19px;display:block;margin-bottom:6px}
.bv-kutu p{margin:0 0 12px;font-size:15px}
.bv-sec{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bv-sec button{border:0;border-radius:14px;background:#fff;box-shadow:0 4px 0 #E8C98F;padding:12px;font:inherit;font-size:20px;color:inherit;cursor:pointer}
.bv-vazgec{margin-top:12px;border:0;background:none;font:inherit;font-size:14px;color:#5B2F1C;opacity:.7;cursor:pointer}`;
    document.head.appendChild(s);
  }
  // 3 Aralık 2026, kullanıcı: "video çıkmasın şimdilik, tekrar üreteceğiz onu". KAPALI iken ilk açılışta video oynamaz (izlendi sayılır),
  // oynat() hemen sonra()'yı çağırır ve haritadaki film düğmesi gizlenir (dunya/index.html). Yeni video gelince false yapılır.
  // 11 Aralık 2026: yeni giriş videosu geldi ("Bisco English Intro Final", 40 sn; asıl ARŞİVLER\FLOW SAHNELERİ\Jenerik) → açıldı.
  const KAPALI = false;
  function izlendi() { if (KAPALI) return true; try { return !!localStorage.getItem(ANAHTAR); } catch (e) { return false; } }
  function isaretle() { try { localStorage.setItem(ANAHTAR, new Date().toLocaleDateString('sv')); } catch (e) {} }
  // sec.kapak (11 Aralık 2026, kullanıcı: "önce gökyüzü ekranımız gelecek play diyince video başlayacak"): video önce durur, üstünde kapak resmi
  // (hikaye/kapak.jpg: gökyüzü, logo, turuncu oyna düğmesi; videonun ilk karesiyle aynı olacak) görünür. Dokununca kapak kalkar, video sesli başlar
  // (dokunuş olduğu için tarayıcı sesi engellemez). Geç düğmesi kapakta da durur.
  function oynat(kok, sonra, sec) {
    if (KAPALI) { if (sonra) sonra(); return; }
    stil(); sec = sec || {};
    const o = document.createElement('div'); o.className = 'bh-ortu';
    // 12 Aralık 2026, kullanıcı: "video hemen başlamadı, 5-6 saniye siyah ekran geldi, video 4-5 yerde takıldı". Video artık 720×1280 (8,4 MB; 1080p kopya 20,4 MB idi);
    // video karesi gelene kadar kapak resmi (poster ve kapak zemini) durur, siyah ekran görünmez.
    const v = document.createElement('video'); v.src = (kok || '') + 'hikaye/pul-hikayesi.mp4'; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.poster = (kok || '') + 'hikaye/kapak.jpg';
    const g = document.createElement('button'); g.className = 'bh-gec'; g.setAttribute('aria-label', 'Skip');
    g.innerHTML = '<svg viewBox="0 0 32 32"><path d="M6 7 L16 16 L6 25 Z M16 7 L26 16 L16 25 Z" fill="#fff"/></svg>';
    o.append(v);
    let kapak = null;
    // kapak: videonun ilk karesi (kapak.jpg) + Words tabelası (logonun altında) + videonun son karesindeki turuncu düğme, aynı yerde (oynat-turuncu.png videodan kesildi).
    // Dokununca tabela ve düğme 0,3 sn'de kalkar, video aynı kareden başlar. Kare videonun object-fit:contain kutusuyla aynı ölçüde (9:16).
    if (sec.kapak) {
      kapak = document.createElement('div'); kapak.className = 'bh-kapak'; kapak.setAttribute('role', 'button'); kapak.setAttribute('aria-label', 'Play');
      kapak.innerHTML = `<div class="bh-kare"><img class="bh-zemin" alt="" draggable="false" src="${kok || ''}hikaye/kapak.jpg">` +
        (sec.tabela ? `<span class="bh-tabela">${sec.tabela}</span>` : '') + `<img class="bh-dugme" alt="" draggable="false" src="${kok || ''}gorseller/simge/oynat-turuncu-cerceveli.png"></div>`;
      o.append(kapak);
    }
    o.append(g); document.body.appendChild(o);
    if (window.BiscoSes && BiscoSes.videoModu) BiscoSes.videoModu(true);
    // video oynarken arkadaki sayfanın animasyonları durur ve çizilmez (30 Kasım 2026: video takılıyordu)
    const gizle = () => document.documentElement.classList.add('bh-oynuyor');
    if (kapak) gizle(); else if (v.readyState >= 3) gizle(); else { v.addEventListener('playing', gizle, { once: true }); setTimeout(gizle, 600); }
    let bitti = false;
    const bitir = () => {
      if (bitti) return; bitti = true; isaretle();
      try { v.pause(); } catch (e) {}
      if (window.BiscoSes && BiscoSes.videoModu) BiscoSes.videoModu(false);
      document.documentElement.classList.remove('bh-oynuyor');
      o.classList.add('bh-cik'); setTimeout(() => { o.remove(); sonra && sonra(); }, 420);
    };
    v.addEventListener('ended', bitir); v.addEventListener('error', bitir);
    g.addEventListener('click', bitir);
    // 4 Aralık 2026, kullanıcı: "Video sadece ilk kez indirilip oynarken çıkacak sonrasında isteyen butona basıp tekrar izleyebilecek, isteyen de atlayabilecek"
    // → geç düğmesi 2 sn beklemeden, videoyla birlikte görünür. Geçilen video da izlendi sayılır (ilk açılışta bir kez çıkar).
    requestAnimationFrame(() => g.classList.add('var'));
    // otomatik oynatma engellenirse sessiz dener; sessiz başlarsa ilk dokunuşta ses açılır
    const sesAc = e => { if (e && e.target && e.target.closest && e.target.closest('.bh-gec')) return; if (v.muted) { v.muted = false; v.play().catch(() => {}); } };
    const baslat = () => { const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(bitir); document.addEventListener('pointerdown', sesAc, { once: true, capture: true }); }); };
    if (kapak) {
      kapak.querySelector('.bh-zemin').addEventListener('error', () => { if (!kapak) return; kapak.remove(); kapak = null; baslat(); }, { once: true });   // kapak resmi yoksa video hemen başlar
      // tabela ve düğme hemen kalkar; zemin (videonun ilk karesi) video gerçekten oynayınca kalkar (en geç 15 sn)
      kapak.addEventListener('click', () => {
        if (!kapak) return; const k = kapak; kapak = null; k.classList.add('git'); baslat();
        let kalkti = false; const kaldir = () => { if (kalkti) return; kalkti = true; k.remove(); };
        const bak = () => { if (!v.paused && v.currentTime > 0.05) kaldir(); else if (!kalkti) requestAnimationFrame(bak); };
        v.addEventListener('playing', () => requestAnimationFrame(bak), { once: true }); setTimeout(kaldir, 15000);
      }, { once: true });
    } else baslat();
  }
  window.BiscoHikaye = { oynat, izlendi, kapali: KAPALI };

  const SAYI = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  function kapi() {
    stil();
    return new Promise(son => {
      const a = 3 + (Math.random() * 7 | 0), b = 3 + (Math.random() * 7 | 0), d = a * b;
      const yanlis = new Set(); while (yanlis.size < 3) { const y = d + [-a, a, -b, b, -1, 1, 10, -10][Math.random() * 8 | 0]; if (y > 0 && y !== d) yanlis.add(y); }
      const sec = [d, ...yanlis].sort(() => Math.random() - .5);
      const o = document.createElement('div'); o.className = 'bv-ortu';
      // 3 Aralık 2026: soru seçilen ana dilde (ortak/arayuz-yazilari.js); dil.js yoksa Türkçe
      const D = window.BiscoDil && BiscoDil.yazi ? BiscoDil : null;
      const baslik = D ? D.yazi('ebeveynKontrolu') : 'Ebeveyn kontrolü', vazgec = D ? D.yazi('vazgec') : 'Vazgeç';
      const soru = D ? D.yazi('kapiSoru', { a: D.sayiYazi(a), b: D.sayiYazi(b) }) : `Devam etmek için: <b>${SAYI[a]} kere ${SAYI[b]}</b> kaç eder?`;
      o.innerHTML = `<div class="bv-kutu" dir="${D ? D.yaziYonu() : 'ltr'}"><b>${baslik}</b><p>${soru}</p><div class="bv-sec" dir="ltr">${sec.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div><button class="bv-vazgec">${vazgec}</button></div>`;
      document.body.appendChild(o);
      const kapat = ok => { o.remove(); son(ok); };
      o.querySelectorAll('.bv-sec button').forEach(x => x.addEventListener('click', () => kapat(+x.dataset.s === d)));
      o.querySelector('.bv-vazgec').addEventListener('click', () => kapat(false));
    });
  }
  window.BiscoVeli = { kapi };
})();
