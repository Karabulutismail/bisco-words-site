// !!! 22 Aralık 2026'dan beri KULLANILMIYOR: uygulama tamamen ücretsiz, gelir reklamdan (kullanıcı). Kilitli bölge kalmadığı için teşvik ve kart açılmaz;
// aşağıdaki aylık 0,99 $ geçersiz. Kart, mağaza sürümünde "reklamları kaldır" (1,92 $, tek seferlik) kartına çevrilecek. !!!
// Bisco English Words · kilitli bölge teşviki ve tam sürüm kartı (6 Aralık 2026).
// Kullanıcı: "kilitli alana tıklayınca get premium for 0,99/month gibi bir uyarı mı çıksa iyi olur", sonra "evet 0,99 dolar düşündüm şimdilik onu yaz
// sonra tekrar fiyatı konuşuruz", "aylık".
// Düzen (çocuğa yazı ve fiyat gösterilmez; satın alma veli kapısının arkasındadır: mağazaların çocuk uygulaması kuralları):
//  1. Çocuk ücretsiz sınırın ötesindeki bir durağa dokunur: durak sallanır (dunya/index.html), durağın üstünde parlayan bir taç ve küçük bir veli düğmesi belirir.
//  2. Veli düğmesi → BiscoVeli.kapi() (ortak/hikaye.js; çarpma sorusu).
//  3. Kapı geçilince tam sürüm kartı: kazanımlar, fiyat (aylık), abone ol düğmesi.
// Satın alma henüz yok (Google Play sürümünde gelecek): düğme şimdilik bunu söyler ve cihazda deneme açar (kayıtta tamSurum: true; ders sayfasındaki
// tam sürüm ekranıyla aynı).
// !!! FİYAT GEÇİCİ: 0,99 $ / ay (kullanıcı, 6 Aralık 2026). Mağazada fiyat ülkeye göre mağazanın kendi basamaklarından gelir; yayında oradan alınacak. !!!
// Yazılar: tr ve en (en taslak, denetlenmedi); öteki ana dillerde İngilizce görünür. Başlık, not ve deneme düğmesi arayuz-yazilari.js'ten gelir.
window.BiscoPremium = (function () {
  'use strict';
  const FIYAT = { tr: ['0,99 $', '/ ay'], en: ['$0.99', '/ month'] };
  const Y = {
    tr: { bolge: 'Kalan {k} bölge ve {w} yeni kelime', sayfa: 'Bütün sesli sayfalar ve pullar', yapboz: '100 parçalık büyük aile yapbozu',
      yildiz: 'Daha çok yıldız, daha çok karakter', abone: 'Aylık abone ol', veli: 'Veli için' },
    en: { bolge: 'The other {k} regions and {w} new words', sayfa: 'All sound pages and stamps', yapboz: 'The big 100-piece family puzzle',
      yildiz: 'More stars, more characters', abone: 'Subscribe monthly', veli: 'For parents' }
  };
  const dil = () => (window.BiscoDil && BiscoDil.arayuzDili && BiscoDil.arayuzDili() === 'tr') ? 'tr' : 'en';
  const yz = (a, d) => { let s = Y[dil()][a]; if (d) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in d ? d[k] : m)); return s; };
  const ay = (a, yedek) => (window.BiscoDil && BiscoDil.yazi && BiscoDil.yazi(a)) || yedek;
  const yon = () => (window.BiscoDil && BiscoDil.yaziYonu ? BiscoDil.yaziYonu() : 'ltr');

  const TAC = `<svg viewBox="0 0 64 52" aria-hidden="true"><path d="M8 40 4 12l15 12L32 4l13 20 15-12-4 28z" fill="#FFD23F" stroke="#B8730C" stroke-width="3" stroke-linejoin="round"/>
    <rect x="8" y="38" width="48" height="10" rx="3" fill="#F2A41E" stroke="#B8730C" stroke-width="3"/><circle cx="32" cy="26" r="4.5" fill="#E8524A"/><circle cx="18" cy="31" r="3.2" fill="#4FA3E0"/><circle cx="46" cy="31" r="3.2" fill="#4FA3E0"/>
    <path d="M14 18l2-6M50 18l-2-6" stroke="#FFF3B0" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  // veli simgesi: yetişkin ve çocuk (yazısız)
  const VELI = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="#5B2F1C"/><path d="M5 28v-8a7 7 0 0 1 14 0v8z" fill="#5B2F1C"/>
    <circle cx="23" cy="14" r="3" fill="#E8524A"/><path d="M18 28v-5a5 5 0 0 1 10 0v5z" fill="#E8524A"/></svg>`;
  const EVET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#3FBF2A" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function stil() {
    if (document.getElementById('bisco-premium-stil')) return;
    const s = document.createElement('style'); s.id = 'bisco-premium-stil';
    s.textContent = `
.bp-tesvik{position:fixed;z-index:20500;display:flex;align-items:center;gap:8px;transform:translate(-50%,-100%);pointer-events:none;animation:bpGir .45s cubic-bezier(.3,1.6,.5,1)}
.bp-tesvik.cik{animation:bpCik .3s ease-in forwards}
.bp-tac{width:64px;height:52px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3)) drop-shadow(0 0 10px rgba(255,220,90,.9));animation:bpTac 1.4s ease-in-out infinite}
.bp-tac svg{width:100%;height:100%;display:block}
.bp-veli{pointer-events:auto;width:46px;height:46px;border-radius:50%;border:3px solid #fff;background:#FFF8EA;box-shadow:0 4px 0 #E2B871,0 6px 12px rgba(0,0,0,.3);display:grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bp-veli svg{width:28px;height:28px}
.bp-veli:active{transform:translateY(3px);box-shadow:0 1px 0 #E2B871}
@keyframes bpGir{from{opacity:0;transform:translate(-50%,-70%) scale(.5)}to{opacity:1;transform:translate(-50%,-100%) scale(1)}}
@keyframes bpCik{to{opacity:0;transform:translate(-50%,-90%) scale(.8)}}
@keyframes bpTac{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
.bp-ortu{position:fixed;inset:0;z-index:50001;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,40,70,.6)}
.bp-kutu{position:relative;width:min(100%,380px);background:#FFF8EA;border:4px solid #fff;border-radius:24px;box-shadow:0 8px 0 #E2B871,0 16px 34px rgba(0,0,0,.35);padding:16px 18px 14px;font-family:"Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;color:#5B2F1C;text-align:center}
.bp-kutu .bp-tac{width:72px;height:58px;margin:-46px auto 4px}
.bp-kutu b.bp-baslik{display:block;font-size:22px;margin-bottom:10px}
.bp-kutu ul{list-style:none;margin:0 0 12px;padding:0;text-align:start}
.bp-kutu li{display:flex;align-items:center;gap:8px;font-size:15px;line-height:1.25;padding:5px 0}
.bp-kutu li svg{width:20px;height:20px;flex:none}
.bp-fiyat{font-size:30px;font-weight:900;margin:4px 0 10px}
.bp-fiyat small{font-size:16px;font-weight:700;opacity:.8;margin-inline-start:4px}
.bp-al,.bp-deneme{display:block;width:100%;border:0;border-radius:16px;background:#3FBF2A;box-shadow:0 5px 0 #2A8A1C;color:#fff;font:inherit;font-size:19px;font-weight:800;padding:13px;cursor:pointer}
.bp-al:active,.bp-deneme:active{transform:translateY(3px);box-shadow:0 2px 0 #2A8A1C}
.bp-deneme{background:#F2A41E;box-shadow:0 5px 0 #B8730C;font-size:16px}
.bp-not{font-size:13px;line-height:1.35;opacity:.85;margin:0 0 10px}
.bp-vazgec{margin-top:10px;border:0;background:none;font:inherit;font-size:14px;color:#5B2F1C;opacity:.7;cursor:pointer}`;
    document.head.appendChild(s);
  }

  // 1. teşvik: durağın üstünde taç ve veli düğmesi (birkaç saniye kalır)
  let acikTesvik = null, tesvikT = 0, bilgi = { kalan: 0, kelime: 0 };
  function tesvikKapat() {
    clearTimeout(tesvikT); const t = acikTesvik; acikTesvik = null; if (!t) return;
    t.classList.add('cik'); setTimeout(() => t.remove(), 300);
  }
  function tesvik(hedef, b) {
    stil(); tesvikKapat(); bilgi = b || bilgi;
    const r = hedef.getBoundingClientRect();
    const t = document.createElement('div'); t.className = 'bp-tesvik';
    t.style.left = Math.max(70, Math.min(innerWidth - 70, r.left + r.width / 2)) + 'px';
    t.style.top = Math.max(70, r.top - 4) + 'px';
    t.innerHTML = `<span class="bp-tac">${TAC}</span><button class="bp-veli" type="button" aria-label="${yz('veli')}">${VELI}</button>`;
    document.body.appendChild(t); acikTesvik = t;
    t.querySelector('.bp-veli').addEventListener('click', async ev => {
      ev.stopPropagation(); window.BiscoSes && BiscoSes.tik && BiscoSes.tik(); tesvikKapat();
      if (window.BiscoVeli && await BiscoVeli.kapi()) kart();
    });
    tesvikT = setTimeout(tesvikKapat, 6000);
  }
  addEventListener('scroll', tesvikKapat, true);

  // 3. tam sürüm kartı (veli kapısından sonra)
  function kart() {
    stil();
    const d = dil(), f = FIYAT[d];
    const o = document.createElement('div'); o.className = 'bp-ortu';
    const madde = s => `<li>${EVET}<span>${s}</span></li>`;
    o.innerHTML = `<div class="bp-kutu" dir="${yon()}"><div class="bp-tac">${TAC}</div><b class="bp-baslik">${ay('tamSurum', 'Full version')}</b>
      <ul>${madde(yz('bolge', { k: bilgi.kalan, w: bilgi.kelime }))}${madde(yz('sayfa'))}${madde(yz('yapboz'))}${madde(yz('yildiz'))}</ul>
      <div class="bp-fiyat" dir="ltr">${f[0]}<small>${f[1]}</small></div>
      <div class="bp-alan"><button class="bp-al" type="button">${yz('abone')}</button></div>
      <button class="bp-vazgec" type="button">${ay('vazgec', 'Cancel')}</button></div>`;
    document.body.appendChild(o);
    const kapat = () => o.remove();
    o.querySelector('.bp-vazgec').addEventListener('click', kapat);
    o.addEventListener('click', e => { if (e.target === o) kapat(); });
    // satın alma henüz yok: not ve cihazda deneme (Google Play sürümünde burada mağazanın abonelik penceresi açılacak)
    o.querySelector('.bp-al').addEventListener('click', () => {
      const alan = o.querySelector('.bp-alan');
      alan.innerHTML = `<p class="bp-not">${ay('satinAlmaNot', '')}</p><button class="bp-deneme" type="button">${ay('denemeAc', 'Trial: open all regions')}</button>`;
      alan.querySelector('.bp-deneme').addEventListener('click', () => {
        try { const k = JSON.parse(localStorage.getItem('bisco-words-ilerleme') || '{}') || {}; k.tamSurum = true; localStorage.setItem('bisco-words-ilerleme', JSON.stringify(k)); } catch (e) {}
        location.reload();
      });
    });
  }
  return { tesvik, kart, kapat: tesvikKapat };
})();
