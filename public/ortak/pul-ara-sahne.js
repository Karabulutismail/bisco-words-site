// Bisco English Words · pul ara sahneleri (20 Aralık 2026).
// Oyun değerlendirmesi G: "Pul hikâyesi ara sıra geri dönsün: 10, 25 ve 50. pulda BiscoKid ile Cousin'in kısa bir sahnesi".
// Kullanıcı ("Pul hikâyesi dönsün") biçimi seçti: "Resimli canlı sahne". Senaryo ve istemler:
//   ARŞİVLER\FLOW SAHNELERİ\Pul ara sahneleri\Pul ara sahneleri - senaryo ve istemler.md
// - Sahne: iki resim (hikaye/ara/ara-<n>-a.jpg geniş, -b.jpg defter; 9:16), yavaş kamera hareketi ve yumuşak geçiş. Brittney tek cümle söyler
//   (sözler: ara-10, ara-25, ara-50). İkinci resimde altta pul rozeti belirir: pul simgesi, sayı ve 100'lük dolum çubuğu (rakam ve simge, yazı yok).
//   Yaklaşık 9,5 sn. Sağ üstte geç düğmesi (pul hikâyesi videosundakiyle aynı).
// - BiscoAraSahne.bekleyen(kay): ulaşılmış ama görülmemiş en büyük eşik (10, 25, 50) ya da 0. Pul sayısı = kay.sayfalar'daki tema sayısı.
// - BiscoAraSahne.oynat(n, {kok}): oynatır; bitince ya da geçilince çözülür. Görülenler localStorage 'bisco-words-ara-sahne' (n ve altındakiler işaretlenir:
//   bu özellikten önce 30 pulu olan oyuncu yalnızca 25'i bir kez görür).
(function () {
  'use strict';
  const ESIK = [10, 25, 50], ANAHTAR = 'bisco-words-ara-sahne';
  const gorulen = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || []; } catch (e) { return []; } };
  const isaretle = n => { try { const g = new Set(gorulen()); ESIK.forEach(e => { if (e <= n) g.add(e); }); localStorage.setItem(ANAHTAR, JSON.stringify([...g].sort((a, b) => a - b))); } catch (e) {} };
  const pulSay = kay => Object.keys((kay && kay.sayfalar) || {}).length;
  function bekleyen(kay) {
    const say = pulSay(kay), g = gorulen();
    const ulasilan = ESIK.filter(e => e <= say);
    const en = ulasilan[ulasilan.length - 1];
    return en && !g.includes(en) ? en : 0;
  }
  function stil() {
    if (document.getElementById('bisco-ara-stil')) return;
    const s = document.createElement('style'); s.id = 'bisco-ara-stil';
    s.textContent = `
.ba-ortu{position:fixed;inset:0;z-index:50000;background:#000;display:flex;align-items:center;justify-content:center;container-type:size;animation:baGir .4s ease-out}
@keyframes baGir{from{opacity:0}to{opacity:1}}
.ba-ortu.ba-cik{animation:baCik .45s ease-in forwards}
@keyframes baCik{to{opacity:0}}
.ba-kare{position:relative;width:min(100cqw,75cqh);height:100cqh;overflow:hidden;container-type:inline-size}   /* uzun telefonda boydan boya (resim yanlardan biraz kırpılır); genişte 3:4 kutu */
.ba-kare img.ba-r{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform-origin:50% 60%;will-change:transform,opacity}
.ba-kare img.ba-a{animation:baA 5.4s ease-out forwards}
.ba-kare img.ba-b{animation:baB 5.2s 4.6s ease-in-out forwards}
@keyframes baA{0%{opacity:0;transform:scale(1.02)}8%{opacity:1}85%{opacity:1}100%{opacity:1;transform:scale(1.12) translateY(-1.5%)}}
@keyframes baB{0%{opacity:0;transform:scale(1.14)}14%{opacity:1}100%{opacity:1;transform:scale(1.02)}}
.ba-rozet{position:absolute;left:50%;bottom:7%;transform:translateX(-50%) scale(0);display:flex;align-items:center;gap:3cqw;padding:2.2cqw 4.5cqw 2.2cqw 2.6cqw;border-radius:999px;background:linear-gradient(#FFF8E6,#FFE7A8);border:1cqw solid #fff;box-shadow:0 1.4cqw 0 #C98A1C,0 3cqw 5cqw rgba(0,0,0,.4);font:900 10cqw/1 "Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;color:#7A4510;animation:baRozet .7s 6s cubic-bezier(.3,1.6,.5,1) forwards}
@keyframes baRozet{to{transform:translateX(-50%) scale(1)}}
.ba-rozet svg{width:15cqw;height:15cqw;flex:none;filter:drop-shadow(0 .5cqw .5cqw rgba(0,0,0,.25))}
.ba-cubuk{width:30cqw;height:3.6cqw;border-radius:2cqw;background:#F2DDB0;box-shadow:inset 0 .5cqw 0 rgba(0,0,0,.12);overflow:hidden}
.ba-cubuk i{display:block;height:100%;width:0;border-radius:2cqw;background:linear-gradient(90deg,#FFC93C,#F29B1E);transition:width 1.4s cubic-bezier(.3,.9,.4,1)}
.ba-kiv{position:absolute;width:2.4cqw;height:2.4cqw;border-radius:50%;pointer-events:none;animation:baKiv 1.1s ease-out forwards}
@keyframes baKiv{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}
.ba-gec{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));width:58px;height:58px;border-radius:50%;border:3px solid #fff;background:rgba(40,25,10,.62);box-shadow:0 3px 10px rgba(0,0,0,.45);display:grid;place-items:center;cursor:pointer;padding:0;z-index:2}
.ba-gec svg{width:30px;height:30px}
html.ba-oynuyor body>*:not(.ba-ortu){visibility:hidden}
@media (prefers-reduced-motion:reduce){.ba-kare img.ba-a,.ba-kare img.ba-b{animation-name:baSade}@keyframes baSade{from{opacity:0}to{opacity:1}}}`;
    document.head.appendChild(s);
  }
  const PUL = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 8h44v48H10z" fill="#FFD64A" stroke="#A86F00" stroke-width="2.8" stroke-dasharray="4 3"/><rect x="15" y="13" width="34" height="38" rx="2" fill="#FFF1B8" stroke="#A86F00" stroke-width="2.4"/><circle cx="32" cy="27" r="7" fill="#FFB300" stroke="#8A5A00" stroke-width="2"/><path d="M15 44l10-9 7 6 6-5 11 8v7H15z" fill="#F2B705" stroke="#8A5A00" stroke-width="2"/></svg>';
  const SAYI = { 10: 10, 25: 25, 50: 50 };
  function oynat(n, sec) {
    sec = sec || {};
    const kok = sec.kok || '';
    stil();
    return new Promise(coz => {
      const o = document.createElement('div'); o.className = 'ba-ortu';
      const k = document.createElement('div'); k.className = 'ba-kare';
      const r = s => `${kok}hikaye/ara/ara-${n}-${s}.jpg`;
      k.innerHTML = `<img class="ba-r ba-a" alt="" draggable="false" src="${r('a')}"><img class="ba-r ba-b" alt="" draggable="false" src="${r('b')}">` +
        `<div class="ba-rozet" aria-label="${SAYI[n] || n} stamps">${PUL}<span>${SAYI[n] || n}</span><span class="ba-cubuk"><i></i></span></div>`;
      const g = document.createElement('button'); g.className = 'ba-gec'; g.setAttribute('aria-label', 'Skip');
      g.innerHTML = '<svg viewBox="0 0 32 32"><path d="M6 7 L16 16 L6 25 Z M16 7 L26 16 L16 25 Z" fill="#fff"/></svg>';
      o.append(k, g); document.body.appendChild(o);
      document.documentElement.classList.add('ba-oynuyor');
      const S = window.BiscoSes;
      if (S && S.videoModu) S.videoModu(true);                                       // harita müziği susar
      const zaman = [];
      const sonra = (ms, f) => zaman.push(setTimeout(f, ms));
      sonra(900, () => { if (S && S.soz) S.soz('ara-' + n); });                        // "Wow! Ten stamps! Let's find more!"
      sonra(6000, () => {                                                             // rozet: pul, sayı, dolum çubuğu
        if (S && S.parilti) S.parilti();
        const roz = k.querySelector('.ba-rozet'), cub = k.querySelector('.ba-cubuk i');
        sonra(350, () => { cub.style.width = Math.min(100, n) + '%'; });
        const R = ['#FFD23F', '#FFFFFF', '#FF8A3D', '#7CC6F2', '#8BD45A'];
        sonra(500, () => { const b = roz.getBoundingClientRect(), kb = k.getBoundingClientRect();
          for (let i = 0; i < 22; i++) { const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 18 + Math.random() * 22;
            s.className = 'ba-kiv'; s.style.cssText = `left:${b.left - kb.left + b.width / 2}px;top:${b.top - kb.top + b.height / 2}px;background:${R[i % R.length]};--x:${Math.cos(a) * d}cqw;--y:${Math.sin(a) * d - 6}cqw`;
            k.appendChild(s); setTimeout(() => s.remove(), 1200); } });
      });
      let bitti = false;
      const bitir = () => {
        if (bitti) return; bitti = true; isaretle(n);
        zaman.forEach(clearTimeout);
        if (S && S.videoModu) S.videoModu(false);
        document.documentElement.classList.remove('ba-oynuyor');
        o.classList.add('ba-cik'); setTimeout(() => { o.remove(); coz(); }, 450);
      };
      sonra(9800, bitir);
      g.addEventListener('click', e => { e.stopPropagation(); if (S && S.tik) S.tik(); bitir(); });
    });
  }
  window.BiscoAraSahne = { ESIK, bekleyen, oynat, pulSay };
})();
