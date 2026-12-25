// Bisco English Words · Ayarlar penceresi (2 Aralık 2026).
// Kullanıcı: "anadili başta yanlış seçenler için haritada düzeltme olması gerek, çok ayarımız oldu, onları ayarlar butonu koyup içinde toplayalım,
// veli işlemine gerek yok ayarları açarken."
// Tek pencerede: yazılış (yazisiz / yazili), ana dil, ses, rehber eli (Otomatik / Hep açık / Kapalı) ve veli yazıları. Pencere kapısız açılır.
// 19 Aralık 2026 (oyun değerlendirmesi F18: çocuk ana dili ya da yazılış modunu kazara değiştirebiliyordu). Kullanıcı seçimi: "Yalnızca mod ve dil".
// Yazılışı değiştirmek ya da ana dil seçicisini açmak veli sorusuna (BiscoVeli.kapi, ortak/hikaye.js; çarpma) bağlı; pencere açıkken bir kez doğru
// cevap yeter. Ses, müzik, rehber eli ve veli yazıları serbest. BiscoVeli yüklü olmayan sayfada soru sorulmaz.
// "Baştan başla" satırı (2 Aralık 2026, veli açıklaması + çarpma sorusuyla) aynı gün kaldırıldı. Kullanıcı: "sıfırla menüsü kötü bir fikirdi,
// öğrenci yanlışlıkla oraya basıp sonra da yanlışlıkla doğru şıkkı seçer ve tüm ilerlemesini kaybederse çok üzülür". İlerleme silen düğme konmaz.
// Kayıtlar eskisi gibi: bisco-words-ilerleme (mod, anaDil, rehber, rehberYazi), bisco-ses (BiscoSes.sesAc). Yazılar veli içindir: İngilizce başlık + seçilen ana dilde küçük yazı (3 Aralık 2026'dan beri; önce hep Türkçeydi).
// Kullanılan modüller (varsa): BiscoDil (dil.js), BiscoSes (muzik.js), BiscoRehber (rehber.js). Olmayan satır gösterilmez.
window.BiscoAyarlar = (function () {
  'use strict';
  const KAYIT = 'bisco-words-ilerleme';
  const oku = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } };
  const yaz = k => { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} };
  // dişli simgesi (üst sıradaki düğme ve pencere başlığı)
  const DISLI = '<svg viewBox="0 0 32 32"><path d="M13.6 3h4.8l.8 3.6 2.4 1 3.1-2 3.4 3.4-2 3.1 1 2.4 3.6.8v4.8l-3.6.8-1 2.4 2 3.1-3.4 3.4-3.1-2-2.4 1-.8 3.6h-4.8l-.8-3.6-2.4-1-3.1 2-3.4-3.4 2-3.1-1-2.4L2.2 18.4v-4.8l3.6-.8 1-2.4-2-3.1 3.4-3.4 3.1 2 2.4-1z" fill="#9FB4C8" stroke="#5B2F1C" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.6" fill="#FFF3D6" stroke="#5B2F1C" stroke-width="2"/></svg>';
  function stil() {
    if (document.getElementById('bisco-ayar-stil')) return;
    const s = document.createElement('style'); s.id = 'bisco-ayar-stil';
    s.textContent = `
.ay-ortu{position:fixed;inset:0;z-index:39000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,40,70,.55);animation:ayGir .2s ease-out}
@keyframes ayGir{from{opacity:0}to{opacity:1}}
.ay-kutu{width:min(100%,420px);max-height:calc(100% - 16px);overflow-y:auto;background:#FFF8EA;border:4px solid #fff;border-radius:26px;box-shadow:0 10px 0 #E2B871,0 18px 40px rgba(0,0,0,.35);padding:14px 14px 10px;color:#5B2F1C;font:15px/1.35 "Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;display:flex;flex-direction:column;gap:12px}
.ay-ust{display:flex;align-items:center;gap:10px}
.ay-ust svg{width:36px;height:36px;flex:none}
.ay-ust b{font-size:20px;flex:1}
.ay-x{width:42px;height:42px;border-radius:50%;border:0;background:#EFE2C8;box-shadow:0 3px 0 #D9C39A;display:grid;place-items:center;cursor:pointer;padding:0}
.ay-x svg{width:20px;height:20px}
.ay-satir{background:#fff;border-radius:18px;box-shadow:0 4px 0 #EAD7B0;padding:10px 10px 12px;display:flex;flex-direction:column;gap:8px}
.ay-ad{font-weight:800;font-size:15px;display:flex;align-items:center;gap:10px}
.ay-ad small{font-weight:600;opacity:.6;font-size:12px}
.ay-ad .ay-ad-yazi{display:flex;flex-direction:column;line-height:1.2;min-width:0}
.ay-simge{flex:none;width:40px;height:40px;border-radius:12px;background:#FFF1D2;display:grid;place-items:center}
.ay-simge svg,.ay-simge img{width:30px;height:30px;object-fit:contain}
.ay-sec button{display:flex;align-items:center;justify-content:center;gap:6px}
.ay-sec button svg{width:22px;height:22px;flex:none}
.ay-sec{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}
.ay-sec button,.ay-dil{min-height:44px;border:0;border-radius:14px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;background:#EFE2C8;color:#8A6A44;box-shadow:0 3px 0 #D9C39A;padding:6px 8px;-webkit-tap-highlight-color:transparent}
.ay-sec button.secili{background:#3DB46D;color:#fff;box-shadow:0 4px 0 #2A8A50}
.ay-sec button:active,.ay-dil:active{transform:translateY(2px)}
.ay-dil{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F4FAFF;color:#2F5F8A;box-shadow:0 3px 0 #BFD9EE;text-align:left}
.ay-dil span{opacity:.7;font-size:12px;font-weight:600}
.ay-not{font-size:12px;opacity:.65;margin:0}
.ay-mik{font-weight:800;font-size:14px;border-radius:12px;padding:8px 10px;background:#F4FAFF;color:#2F5F8A}
.ay-mik.granted{background:#E7F6EC;color:#23794A}
.ay-mik.denied{background:#FFF1EE;color:#B5281C}`;
    document.head.appendChild(s);
  }
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#5B2F1C" stroke-width="3" stroke-linecap="round"/></svg>';
  // satır simgeleri (3 Aralık 2026, kullanıcı: "yanlışlıkla yanlış dile girilirse anlaşılması için … yazıların yanına küçük resimler koy … sound için küçük
  // hoparlör, spelling için yazı ve resim yanyana, helping hand de el görünür, parent notes yanında anne baba"). Dil için bayrak yerine küre: bir dil birçok
  // ülkede konuşulur ve Windows bayrak emojisini harf olarak gösterir.
  const KOK = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/ayarlar\.js.*$/, '');
  const S_RESIM = '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="5" fill="#fff" stroke="#5B2F1C" stroke-width="2.6"/><circle cx="17" cy="19" r="4" fill="#FFD23F"/><path d="M8 36l11-11 8 8 5-5 9 8" fill="#7BC86C" stroke="#5B2F1C" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  const S_HOPARLOR = '<svg viewBox="0 0 48 48"><path d="M8 18h8l10-8v28l-10-8H8z" fill="#FFD23F" stroke="#5B2F1C" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 17q5 7 0 14M37 12q9 12 0 24" fill="none" stroke="#5B2F1C" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const S_SUSKUN = '<svg viewBox="0 0 48 48"><path d="M8 18h8l10-8v28l-10-8H8z" fill="#E0D2B4" stroke="#5B2F1C" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 18l10 12M42 18L32 30" stroke="#D2452F" stroke-width="3.4" stroke-linecap="round"/></svg>';
  const S_NOTA = '<svg viewBox="0 0 48 48"><path d="M18 34V12l20-5v22" fill="none" stroke="#5B2F1C" stroke-width="2.8" stroke-linejoin="round"/><path d="M18 12l20-5v6l-20 5z" fill="#3C8DDE" stroke="#5B2F1C" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="13" cy="35" rx="6" ry="4.6" fill="#FFD23F" stroke="#5B2F1C" stroke-width="2.4"/><ellipse cx="33" cy="30" rx="6" ry="4.6" fill="#FFD23F" stroke="#5B2F1C" stroke-width="2.4"/></svg>';
  const S_NOTA_YOK = '<svg viewBox="0 0 48 48"><path d="M18 34V12l20-5v22" fill="none" stroke="#5B2F1C" stroke-width="2.8" stroke-linejoin="round"/><path d="M18 12l20-5v6l-20 5z" fill="#E0D2B4" stroke="#5B2F1C" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="13" cy="35" rx="6" ry="4.6" fill="#E0D2B4" stroke="#5B2F1C" stroke-width="2.4"/><ellipse cx="33" cy="30" rx="6" ry="4.6" fill="#E0D2B4" stroke="#5B2F1C" stroke-width="2.4"/><path d="M6 6l36 36" stroke="#D2452F" stroke-width="3.6" stroke-linecap="round"/></svg>';
  const S_ABC ='<svg viewBox="0 0 48 48"><rect x="3" y="9" width="42" height="30" rx="7" fill="#fff" stroke="#5B2F1C" stroke-width="2.6"/><text x="24" y="31" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="900" font-size="17" fill="#3C8DDE">Abc</text></svg>';
  const S_YAZI_RESIM = '<svg viewBox="0 0 64 40"><rect x="2" y="5" width="30" height="30" rx="6" fill="#fff" stroke="#5B2F1C" stroke-width="2.4"/><text x="17" y="25" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="900" font-size="12" fill="#3C8DDE">Abc</text><rect x="35" y="5" width="27" height="30" rx="6" fill="#fff" stroke="#5B2F1C" stroke-width="2.4"/><circle cx="44" cy="14" r="3.4" fill="#FFD23F"/><path d="M37 32l8-8 6 6 3-3 7 6" fill="#7BC86C" stroke="#5B2F1C" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const S_KURE = '<svg viewBox="0 0 48 48"><circle cx="22" cy="26" r="17" fill="#7CC6F2" stroke="#5B2F1C" stroke-width="2.6"/><path d="M11 17c5 2 6 6 4 9s1 6 4 7M27 10c-2 4 0 7 4 8s4 6 2 10M20 42c1-3 4-4 7-3" fill="none" stroke="#3FA24A" stroke-width="3.6" stroke-linecap="round"/><path d="M30 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 4v-4h-2a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="#fff" stroke="#5B2F1C" stroke-width="2.2" stroke-linejoin="round"/><path d="M33 9h8M33 13h5" stroke="#5B2F1C" stroke-width="2" stroke-linecap="round"/></svg>';
  const S_MIK = '<svg viewBox="0 0 48 48"><rect x="17" y="5" width="14" height="22" rx="7" fill="#F4F4F8" stroke="#5B2F1C" stroke-width="2.6"/><path d="M11 21q0 11 13 11t13-11M24 32v7M17 40h14" fill="none" stroke="#5B2F1C" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const S_EL =`<img src="${KOK}gorseller/rehber/eldiven.png" alt="" draggable="false">`;
  const S_VELI = '<svg viewBox="0 0 48 48"><circle cx="15" cy="12" r="6" fill="#F2C08A" stroke="#5B2F1C" stroke-width="2.2"/><path d="M9 11c0-6 12-7 12 0" fill="#8B4A22" stroke="#5B2F1C" stroke-width="2"/><path d="M5 42c0-12 4-20 10-20s10 8 10 20z" fill="#E8557A" stroke="#5B2F1C" stroke-width="2.4" stroke-linejoin="round"/><circle cx="33" cy="11" r="6" fill="#E9B27C" stroke="#5B2F1C" stroke-width="2.2"/><path d="M27 9c1-4 11-4 12 0" fill="#3B2A1A" stroke="#5B2F1C" stroke-width="2"/><path d="M23 42c0-12 4-20 10-20s10 8 10 20z" fill="#3C8DDE" stroke="#5B2F1C" stroke-width="2.4" stroke-linejoin="round"/><rect x="29" y="29" width="14" height="16" rx="2" fill="#fff" stroke="#5B2F1C" stroke-width="2" transform="rotate(8 36 37)"/><path d="M32 34h8M32 38h6" stroke="#5B2F1C" stroke-width="1.8" stroke-linecap="round" transform="rotate(8 36 37)"/></svg>';
  const S_HEDIYE = '<svg viewBox="0 0 48 48"><rect x="8" y="20" width="32" height="22" rx="3" fill="#FFC93C" stroke="#5B2F1C" stroke-width="2.6"/><rect x="5" y="13" width="38" height="9" rx="3" fill="#FFDf7A" stroke="#5B2F1C" stroke-width="2.6"/><path d="M24 13v29" stroke="#E8557A" stroke-width="5"/><path d="M24 13C14 13 12 4 18 4c4 0 6 5 6 9zM24 13c10 0 12-9 6-9-4 0-6 5-6 9z" fill="#E8557A" stroke="#5B2F1C" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  // ac({kapaninca}) → pencereyi açar; kapanınca kapaninca() çağrılır (sayfa ses simgesini vb. yeniler)
  function ac(secenek) {
    secenek = secenek || {}; stil();
    if (document.querySelector('.ay-ortu')) return;
    const tik = () => { try { window.BiscoSes && BiscoSes.tik(); } catch (e) {} };
    const o = document.createElement('div'); o.className = 'ay-ortu';
    const k = document.createElement('div'); k.className = 'ay-kutu'; o.appendChild(k);
    const kapat = () => { o.remove(); secenek.kapaninca && secenek.kapaninca(); };
    // küçük yazılar seçilen ana dilde (ortak/arayuz-yazilari.js); ana dil İngilizceyse başlığın altındaki tekrar yazılmaz
    const Y = (a, d) => (window.BiscoDil && BiscoDil.yazi ? BiscoDil.yazi(a, d) : a);
    let dil = 'tr', yon = 'ltr';   // her çizimde yenilenir (pencere açıkken ana dil değişebilir)
    const dilOku = () => { dil = window.BiscoDil && BiscoDil.arayuzDili ? BiscoDil.arayuzDili() : 'tr'; yon = window.BiscoDil && BiscoDil.yaziYonu ? BiscoDil.yaziYonu() : 'ltr'; };
    const alt = a => (dil === 'en' ? '' : Y(a));
    const baslik = (simge, ad, altYazi) => `<div class="ay-ad"><span class="ay-simge">${simge}</span><span class="ay-ad-yazi">${ad}<small dir="${yon}">${altYazi}</small></span></div>`;
    // veli kapısı (19 Aralık 2026): pencere açıkken bir kez geçilir
    let veliGecti = false;
    const veliOnay = async () => { if (veliGecti || !window.BiscoVeli || !BiscoVeli.kapi) return true; veliGecti = !!(await BiscoVeli.kapi()); return veliGecti; };
    function secim(simge, ad, altYazi, secenekler, simdiki, fn, onay) {   // onay: değer değişmeden önce sorulur (async → true/false)
      const s = document.createElement('div'); s.className = 'ay-satir';
      s.innerHTML = baslik(simge, ad, altYazi) + '<div class="ay-sec"></div>';
      const sec = s.querySelector('.ay-sec');
      for (const [deger, yazi, ikon] of secenekler) {
        const b = document.createElement('button'); b.type = 'button'; b.dir = yon; b.innerHTML = ikon || ''; b.appendChild(document.createTextNode(yazi)); if (deger === simdiki) b.className = 'secili';
        b.addEventListener('click', async () => { tik(); if (onay && deger !== simdiki && !(await onay())) return; fn(deger); ciz(); }); sec.appendChild(b);
      }
      return s;
    }
    function ciz() {
      const kay = oku(); dilOku();
      k.innerHTML = `<div class="ay-ust">${DISLI}<b>Settings${alt('ayarlar') ? ` <small style="font-size:13px;opacity:.6" dir="${yon}">· ${alt('ayarlar')}</small>` : ''}</b><button class="ay-x" type="button" aria-label="Close">${X}</button></div>`;
      k.querySelector('.ay-x').addEventListener('click', () => { tik(); kapat(); });
      // 1. yazılış (okuma sorusuyla aynı kayıt). Yazılışıyla seçilip ana dil yoksa ana dil hemen sorulur.
      if (window.BiscoDil) {
        // 3 Aralık 2026: ilk açılıştaki gibi burada da önce ana dil, sonra yazılış (kullanıcı: "önce anadil seçimi gelsin ondan sonra yazı olsun mu sorusu")
        const yaziSatir = (secim(S_YAZI_RESIM, 'Spelling', alt('yazilisSoru'), [['yazisiz', Y('resimSes'), S_RESIM + S_HOPARLOR], ['yazili', Y('yazilisiyla'), S_ABC]], kay.mod, m => {
          const y = oku(); y.mod = m; yaz(y);
          if (m === 'yazili' && !y.anaDil) BiscoDil.dilSec(() => { ciz(); try { BiscoDil.ceviriYukle(); } catch (e) {} }, true);
        }, veliOnay));
        // 2. ana dil: yanlış seçen buradan düzeltir (kullanıcı, 2 Aralık 2026)
        const s = document.createElement('div'); s.className = 'ay-satir';
        s.innerHTML = baslik(S_KURE, 'Your language', alt('anaDil'));
        const d = document.createElement('button'); d.type = 'button'; d.className = 'ay-dil';
        d.innerHTML = `<b></b><span dir="${yon}"></span>`; d.querySelector('b').textContent = kay.anaDil ? BiscoDil.ad(kay.anaDil) : '—';
        d.querySelector('span').textContent = (dil === 'en' ? 'Change' : Y('degistir') + ' / Change') + ' ›';
        d.addEventListener('click', async () => { tik(); if (!(await veliOnay())) return; BiscoDil.dilSec(() => { ciz(); try { BiscoDil.ceviriYukle(); } catch (e) {} }, true); });
        s.appendChild(d);
        const n = document.createElement('p'); n.className = 'ay-not'; n.dir = yon; n.textContent = Y('anaDilNot'); s.appendChild(n);
        k.appendChild(s); k.appendChild(yaziSatir);
      }
      // 2a. bilgi (22 Aralık 2026, bot denemesi): kilitli konular paralı sanılmasın. Reklam cümlesi yalnızca reklam ağı bağlıyken ve reklam kaldırılmamışken
      // (ortak/reklam.js); sitede reklam yok, yazılmaz.
      if (window.BiscoDil && BiscoDil.yazi) {
        const s = document.createElement('div'); s.className = 'ay-satir ay-ucretsiz';
        s.innerHTML = baslik(S_HEDIYE, 'Everything is free', alt('ucretsiz')) + `<p class="ay-not" dir="${yon}"></p>`;
        const reklamli = window.BiscoReklamAg && !(window.BiscoReklam && BiscoReklam.kaldirildi());
        s.querySelector('.ay-not').textContent = Y('ucretsizNot') + (reklamli ? ' ' + Y('ucretsizReklam') : '');
        k.appendChild(s);
      }
      // 3. ses (müzik, kelime ve sözlerin hepsi)
      if (window.BiscoSes && BiscoSes.sesAc) k.appendChild(secim(S_HOPARLOR, 'Sound', alt('ses'), [[true, dil === 'en' ? 'On' : Y('acik') + ' / On', S_HOPARLOR], [false, dil === 'en' ? 'Off' : Y('kapali') + ' / Off', S_SUSKUN]], !!BiscoSes.ses, v => BiscoSes.sesAc(v)));
      // 3a. yalnızca fon müziği (12 Aralık 2026, kullanıcı: "müziği ayrı kapatma seçeneği ekle"). Ses kapalıyken müzik zaten susar; satır soluk görünür.
      if (window.BiscoSes && BiscoSes.muzikAc) {
        const m = secim(S_NOTA, 'Music', alt('muzik'), [[true, dil === 'en' ? 'On' : Y('acik') + ' / On', S_NOTA], [false, dil === 'en' ? 'Off' : Y('kapali') + ' / Off', S_NOTA_YOK]], !!BiscoSes.muzik, v => BiscoSes.muzikAc(v));
        if (!BiscoSes.ses) m.style.opacity = '.55';
        k.appendChild(m);
      }
      // 4. rehber eli ve veli yazıları (eskiden Veli düğmesi + veli kapısı arkasındaydı)
      if (window.BiscoRehber && BiscoRehber.ayar) {
        const a = BiscoRehber.ayar();
        const r = secim(S_EL, 'Helping hand', alt('rehberEli'), [['oto', Y('otomatik')], ['acik', Y('hepAcik')], ['kapali', Y('kapali')]], a.mod, m => { const y = oku(); y.rehber = m; yaz(y); });
        const n = document.createElement('p'); n.className = 'ay-not'; n.dir = yon; n.textContent = Y('rehberNot'); r.appendChild(n);
        k.appendChild(r);
        k.appendChild(secim(S_VELI, 'Parent notes', alt('veliYazilari'), [[true, Y('acik')], [false, Y('kapali')]], a.yazi, v => { const y = oku(); y.rehberYazi = v; yaz(y); }));
      }
      // 5. mikrofon durumu (18 Aralık 2026, oyun değerlendirmesi: izin verilmezse konuşma durağında sticker gelmiyor, veli nedenini bilmiyordu).
      // Yalnızca bilgi: izin durumu tarayıcıdan okunur (Permissions API); izin konuşma etkinliğinde istenir, burada mikrofon açılmaz.
      if (navigator.permissions && navigator.permissions.query && navigator.mediaDevices) {
        const s = document.createElement('div'); s.className = 'ay-satir';
        s.innerHTML = baslik(S_MIK, 'Microphone', alt('mikrofon')) + `<div class="ay-mik" dir="${yon}"></div><p class="ay-not" dir="${yon}"></p>`;
        s.querySelector('.ay-not').textContent = Y('mikrofonNot');
        const durum = s.querySelector('.ay-mik');
        navigator.permissions.query({ name: 'microphone' }).then(p => {
          const goster = () => { durum.className = 'ay-mik ' + p.state; durum.textContent = p.state === 'granted' ? Y('izinVar') : p.state === 'denied' ? Y('izinYok') : Y('izinSorulacak'); };
          goster(); p.onchange = goster;
        }).catch(() => s.remove());
        k.appendChild(s);
      }
    }
    ciz();
    o.addEventListener('click', e => { if (e.target === o) kapat(); });
    document.body.appendChild(o);
  }
  return { ac, DISLI };
})();
