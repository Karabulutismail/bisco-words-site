// Ortak hediye kutusu (17 Aralık 2026). Kullanıcı: "hediye kutusu resimi yerine de pullar olsun son adımda, anahtar, pul, puzzle parçası ve sticker
// hepsi hediye kutusundan çıksın animasyonla". Bölge dersinin sonundaki kutu açılışı (11 Aralık 2026 vitrini "A · Sallan, patla") buraya taşındı:
// "present" kelime resmi gelir, her seferinde daha çok olmak üzere üç kez sallanır (trampet), parlar, ezilir ve patlar (sihir sesi, beyaz parlama,
// iki şok halkası, kıvılcım, konfeti). Pul ders sayfasında (odul), anahtar, yapboz parçası ve sticker haritada aynı kutudan çıkar; karakter değişmedi.
//   ac({ resim, kap, hizli, sessiz, ac, efekt, tur, kisa }) → { x, y, kapat }: kutunun patladığı yer; ödül orada belirir (cik). kap verilmezse kutu ekranın
//   ortasında (yükseklik %42) koyu bir örtünün üstünde açılır; kapat() örtüyü kaldırır. ac: ses bağlamı veren işlev (sayfanınki, kilidi açık olsun diye).
//   cik(el, olcek): ortadaki (left/top = kutunun yeri) ödül kutudan fırlar, büyür, döner; sonunda transform translate(0,0) scale(olcek).
window.BiscoHediye = (() => {
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  const azHareket = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  let stilVar = false;
  function stil() {
    if (stilVar) return; stilVar = true;
    const s = document.createElement('style');
    s.textContent = `
.hk-sahne{position:fixed;inset:0;z-index:20001;pointer-events:none;background:rgba(30,18,6,0);transition:background .35s}
.hk-sahne.koyu{background:rgba(30,18,6,.4)}
.hk-kutu{position:relative;width:min(48vw,190px);transform-origin:50% 80%;animation:hkGel .5s cubic-bezier(.3,1.5,.6,1);z-index:21}
.hk-sahne .hk-kutu{position:absolute;left:50%;top:42%;width:min(42vw,170px);translate:-50% -50%}
.hk-kutu img,.hk-kutu svg{width:100%;display:block;filter:drop-shadow(0 8px 6px rgba(0,0,0,.3))}
.hk-kutu.parliyor img,.hk-kutu.parliyor svg{filter:drop-shadow(0 0 18px #FFD54A) brightness(1.2)}
@keyframes hkGel{from{transform:translateY(-60vh) scale(.6)}to{transform:none}}
.hk-flas{position:fixed;inset:0;background:#fff;pointer-events:none;z-index:20005;animation:hkFlas .45s ease-out forwards}
@keyframes hkFlas{from{opacity:.9}to{opacity:0}}
.hk-sok{position:fixed;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;border:4px solid #fff;pointer-events:none;z-index:20004;animation:hkSok .75s ease-out forwards}
@keyframes hkSok{from{transform:scale(.4);opacity:1}to{transform:scale(13);opacity:0}}
.hk-kiv{position:fixed;width:10px;height:10px;margin:-5px 0 0 -5px;pointer-events:none;z-index:20004;background:radial-gradient(circle,#fff 0 30%,#FFD23F 45%,rgba(255,210,63,0) 70%);border-radius:50%}
.hk-konfeti{position:fixed;top:-20px;width:9px;height:14px;pointer-events:none;z-index:20003;border-radius:2px}`;
    document.head.appendChild(s);
  }
  // kutu resmi yoksa: basit SVG hediye kutusu
  const KUTU_SVG = '<svg viewBox="0 0 120 110" aria-hidden="true"><rect x="12" y="44" width="96" height="62" rx="9" fill="#E8557A"/><rect x="12" y="44" width="96" height="10" fill="rgba(0,0,0,.12)"/>' +
    '<rect x="4" y="28" width="112" height="24" rx="8" fill="#F06C8E"/><rect x="51" y="28" width="18" height="78" fill="#FFD23F"/>' +
    '<path d="M60 28c-8-16-30-22-32-10s20 12 32 10zM60 28c8-16 30-22 32-10s-20 12-32 10z" fill="none" stroke="#FFD23F" stroke-width="7" stroke-linejoin="round"/></svg>';
  // ---- sesler (ders sayfasının pul anı sesleriyle aynı; Web Audio, dosya yok) ----
  let AC = null, GUR = null;
  function sesBag(o) { try { if (o && o.ac) { const a = o.ac(); if (a) return a; } AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } }
  function tonlar(a, notalar, sus) {
    if (!a) return; const t0 = a.currentTime + .02;
    for (const [f, bas, sure, tip, ses] of notalar) { try {
      const o = a.createOscillator(), g = a.createGain(); o.type = tip || 'triangle'; o.frequency.value = f;
      const v = sus ? 0.00001 : (ses || .16);
      g.gain.setValueAtTime(0.00001, t0 + bas); g.gain.exponentialRampToValueAtTime(v, t0 + bas + .015); g.gain.exponentialRampToValueAtTime(0.00001, t0 + bas + sure);
      o.connect(g); g.connect(a.destination); o.start(t0 + bas); o.stop(t0 + bas + sure + .05); } catch (e) { } }
  }
  function gurultu(a, bas, sure, ses, tip, frek, sus) {
    if (!a) return; try {
      const t0 = a.currentTime + .02 + bas;
      if (!GUR || GUR.sampleRate !== a.sampleRate) { GUR = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = GUR.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const k = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      k.buffer = GUR; f.type = tip; f.frequency.value = frek; f.Q.value = tip === 'bandpass' ? 1.2 : .7;
      g.gain.setValueAtTime(sus ? 0.00001 : ses, t0); g.gain.exponentialRampToValueAtTime(0.00001, t0 + sure);
      k.connect(f); f.connect(g); g.connect(a.destination); k.start(t0, Math.random()); k.stop(t0 + sure + .05);
    } catch (e) { }
  }
  function davul(a, sure, sus) { for (let t = 0; t < sure;) { const o = t / sure; gurultu(a, t, .06, .05 + .16 * o, 'bandpass', 1900, sus); t += Math.max(.04, .12 - .08 * o); } }
  function sihir(a, sus) {
    if (!a) return;
    try {
      const t0 = a.currentTime + .02, v = sus ? 0.00001 : 1;
      if (!GUR || GUR.sampleRate !== a.sampleRate) { GUR = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = GUR.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const k = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      k.buffer = GUR; f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(800, t0); f.frequency.exponentialRampToValueAtTime(7000, t0 + .7);
      g.gain.setValueAtTime(0.00001, t0); g.gain.exponentialRampToValueAtTime(.09 * v + 0.00001, t0 + .25); g.gain.exponentialRampToValueAtTime(0.00001, t0 + .9);
      k.connect(f); f.connect(g); g.connect(a.destination); k.start(t0); k.stop(t0 + 1);
    } catch (e) { }
    const dizi = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637];
    tonlar(a, dizi.map((fr, i) => [fr, i * .045, .55, 'sine', .07]).concat(dizi.map((fr, i) => [fr * 2, i * .045 + .01, .3, 'triangle', .018])), sus);
    tonlar(a, [[523, .45, 1.5, 'sine', .035], [659, .45, 1.5, 'sine', .03], [784, .45, 1.5, 'sine', .03], [1047, .5, 1.4, 'sine', .025]], sus);
    const p = []; for (let i = 0; i < 12; i++) p.push([2200 + Math.random() * 2400, .6 + Math.random() * 1.3, .18, 'sine', .028]); tonlar(a, p, sus);
  }
  // ---- görsel etkiler (kap verilmeyen sayfalar için; ders sayfası kendi kıvılcım ve konfetisini efekt ile verir) ----
  function sok(x, y, renk) { const s = document.createElement('i'); s.className = 'hk-sok'; s.style.left = x + 'px'; s.style.top = y + 'px'; if (renk) s.style.borderColor = renk; document.body.appendChild(s); setTimeout(() => s.remove(), 800); }
  function kivilcim(x, y, n) {
    for (let i = 0; i < n; i++) {
      const k = document.createElement('i'); k.className = 'hk-kiv'; k.style.left = x + 'px'; k.style.top = y + 'px'; document.body.appendChild(k);
      const aci = Math.random() * Math.PI * 2, r = 50 + Math.random() * 110, b = .6 + Math.random() * 1.2;
      k.animate([{ transform: `scale(${b})`, opacity: 1 }, { transform: `translate(${Math.cos(aci) * r}px,${Math.sin(aci) * r}px) scale(.2)`, opacity: 0 }], { duration: 600 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.4,1)', fill: 'forwards' })
        .finished.then(() => k.remove(), () => k.remove());
    }
  }
  function konfeti(n) {
    const renk = ['#FFC93C', '#3DB46D', '#E8557A', '#4FA3E8', '#9C6ADE', '#F29B38', '#FFFFFF'];
    for (let i = 0; i < n; i++) {
      const k = document.createElement('i'); k.className = 'hk-konfeti'; k.style.left = (Math.random() * 100) + 'vw'; k.style.background = renk[i % renk.length];
      if (Math.random() < .35) k.style.borderRadius = '50%';
      document.body.appendChild(k);
      const t = 2000 + Math.random() * 1600, x = Math.random() * 120 - 60, d = Math.random() * 900, r = (360 + Math.random() * 720) * (Math.random() < .5 ? -1 : 1);
      k.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${x}px,${innerHeight + 40}px) rotate(${r}deg)` }], { duration: t, delay: d, easing: 'cubic-bezier(.3,.2,.6,1)', fill: 'both' })
        .finished.then(() => k.remove(), () => k.remove());
    }
  }
  const merkez = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  // 19 Aralık 2026 (oyun değerlendirmesi E13: tema başına 4–5 kutu, her biri ~8–10 sn; 100 temada 400'ü aşkın kutu). Kullanıcı: "Ödül ve yapboz".
  // o.tur ('karakter', 'anahtar', 'parca', 'sticker', 'pul'): o ödül türünün kutusu ilk kez tam açılır (üç sallanma); sonrakilerde kısa açılır
  // (tek sallanma, ~1 sn). Her zaman: kutu patlamadan önce ekrana dokunmak kutuyu hemen patlatır (dokunuş alttaki düğmelere geçmez).
  // Görülen türler cihazda: bisco-words-hediye-gorulen = { tur: kaç kez }. o.kisa ile zorlanabilir.
  const GORULEN = 'bisco-words-hediye-gorulen';
  const gorulen = () => { try { return JSON.parse(localStorage.getItem(GORULEN) || '{}') || {}; } catch (e) { return {}; } };
  function gordu(tur) { if (!tur) return; try { const g = gorulen(); g[tur] = (g[tur] || 0) + 1; localStorage.setItem(GORULEN, JSON.stringify(g)); } catch (e) { } }
  async function ac(o) {
    o = o || {}; stil();
    const H = !!o.hizli || azHareket(), a = sesBag(o), sus = !!o.sessiz;
    const kisa = o.kisa != null ? !!o.kisa : !!(o.tur && gorulen()[o.tur]);
    let atla = false, simdiki = null;
    const hiz = () => H || atla;
    // dokununca atla: tam ekran saydam yakalayıcı (kutu patlayana dek; parmak kalkarken gelen click de burada kalsın diye 450 ms sonra kalkar)
    const yakala = document.createElement('div'); yakala.style.cssText = 'position:fixed;inset:0;z-index:20006;background:transparent';
    const dur = e => { e.preventDefault(); e.stopPropagation(); };
    yakala.addEventListener('pointerdown', e => { dur(e); atla = true; if (simdiki) try { simdiki.finish(); } catch (er) { } });
    yakala.addEventListener('click', dur);
    document.body.appendChild(yakala);
    let sahne = null;
    if (!o.kap) { sahne = document.createElement('div'); sahne.className = 'hk-sahne'; document.body.appendChild(sahne); void sahne.offsetWidth; sahne.classList.add('koyu'); }
    const kutu = document.createElement('div'); kutu.className = 'hk-kutu';
    kutu.innerHTML = o.resim ? `<img alt="" src="${o.resim}">` : KUTU_SVG;
    (o.kap || sahne).appendChild(kutu);
    for (let t = 0, son = kisa ? 300 : 520; t < son && !hiz(); t += 20) await bekle(20);
    if (H) await bekle(50);
    if (!atla) davul(a, kisa ? .7 : 1.6, sus);
    for (const g of kisa ? [13] : [4, 8, 13]) {
      if (atla) break;
      simdiki = kutu.animate([0, 1, 2, 3, 4, 5].map(i => ({ transform: `rotate(${(i % 2 ? 1 : -1) * g * (1 - i / 7)}deg) scale(${1 + g / 200})` })).concat([{ transform: 'none' }]), { duration: hiz() ? 40 : 380 });
      await simdiki.finished.catch(() => { }); simdiki = null;
      await bekle(hiz() ? 10 : 160);
    }
    kutu.classList.add('parliyor');
    await kutu.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25,.85)' }], { duration: hiz() ? 40 : 170, fill: 'forwards' }).finished.catch(() => { });
    sihir(a, sus); { const f = document.createElement('i'); f.className = 'hk-flas'; document.body.appendChild(f); setTimeout(() => f.remove(), 500); }
    const [x, y] = merkez(kutu);
    if (o.efekt) o.efekt(x, y); else { kivilcim(x, y, 30); sok(x, y, '#FFFFFF'); setTimeout(() => sok(x, y, '#FFD23F'), 130); konfeti(60); }
    await kutu.animate([{ transform: 'scale(1.25,.85)', opacity: 1 }, { transform: 'scale(1.8)', opacity: 0 }], { duration: hiz() ? 40 : 300, fill: 'forwards' }).finished.catch(() => { });
    kutu.remove(); gordu(o.tur);
    setTimeout(() => yakala.remove(), 450);
    let kapandi = false;
    const kapat = () => { if (kapandi || !sahne) return; kapandi = true; sahne.classList.remove('koyu'); setTimeout(() => sahne.remove(), 380); };
    return { x, y, kapat };
  }
  // ödül kutudan fırlar: küçük ve saydam başlar, yukarı sıçrar, döner, olcek boyunda ortada durur
  async function cik(e, olcek, hizli) {
    const k = olcek || 1;
    await e.animate([{ transform: 'translate(0px,30px) scale(.12) rotate(-40deg)', opacity: 0 }, { transform: `translate(0px,-70px) scale(${k * 1.15}) rotate(200deg)`, opacity: 1, offset: .55 },
      { transform: `translate(0px,0px) scale(${k}) rotate(360deg)`, opacity: 1 }], { duration: hizli ? 80 : 850, easing: 'cubic-bezier(.3,1.25,.5,1)', fill: 'forwards' }).finished.catch(() => { });
  }
  return { ac, cik };
})();
