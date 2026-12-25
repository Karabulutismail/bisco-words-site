// Bisco English Words · karakter hareketleri (5 Aralık 2026).
// Kullanıcı: "tüm karakterlerimiz için oyun içi hareket animasyonlarımızı tamamlayalım" → seçenek: "Orta seçenek" (ortak hareket seti + aile için Flow pozları).
// Bütün 51 karakter (10 aile + 41 arkadaş) her yerde aynı hareketleri yapar: açılış, harita, ders rehberi, karakter odası.
// Hareketler: bekle (nefes ve hafif salınma, sürekli), yuru (adım sallanması, sürekli), zipla (tek zıplama), sevin (iki hop), dusun (baş eğip sallanma),
// uzgun (omuz düşürme), alkis, hayir (yana kafa sallama). Varsa poz resmi kullanılır (walk, jump, think, sad, clap, no); yoksa duruş resmiyle
// aynı hareket yapılır. Aynalama (sola yürüyüş) --bh-sx değişkeniyle bütün hareketlerle birlikte çalışır.
// Kullanım: kap içinde tek <img> bulunan bir öğe.
//   BiscoHareket.kur(kap, 'biscomom', {bekle: true})   → bekleme hareketi başlar, kap.dataset.bhK = anahtar
//   BiscoHareket.yuru(kap, true|false)                  → yürüme pozu ve adım sallanması
//   BiscoHareket.ayna(kap, true|false)
//   await BiscoHareket.oyna(kap, 'sevin')                → tek seferlik hareket; bitince bekleme ve duruş resmine döner
// Pozlar (Flow, yeşil zemin, BISCOENGLISH APP\gorseller\karakter-kes.ps1 ile kesilir). Yeni poz üretilince POZ tablosuna eklenir.
window.BiscoHareket = (function () {
  'use strict';
  const BURASI = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/karakter-hareket\.js.*$/, '');
  // aile resimlerinin klasörü: sayfa kendi KAR_KOK'unu verir (BiscoHareket.kok(KAR_KOK)); GitHub yayınında sayfadaki yol app/karakter/ olur
  let KAR_KOK = BURASI + 'app/karakter/';
  const OYUN_KOK = BURASI + 'gorseller/karakterler/';
  // anahtar → { poz: [dosya, boy katsayısı] }. Boy katsayısı: kollar havadaysa kesilen resim daha uzundur; gövde aynı boyda kalsın diye resim o kadar uzun çizilir.
  // Dosya adı / ile başlamıyorsa KAR_KOK'tadır; ~ ile başlıyorsa bu oyunun gorseller/karakterler klasöründedir.
  const POZ = {
    biscokid: { walk: ['biscokid-walk.png', 1], jump: ['biscokid-jump.png', 1.15], think: ['biscokid-think.png', 1], sad: ['biscokid-sad.png', 1] },
    // 5 Aralık 2026: Flow ("Nov 19 - 17:28", ajan, Nano Banana 2.1, 17 resim tek istekle): dokuz aile karakterinin yürüme (walk, sağa doğru) ve sevinme (jump) pozları
    biscocousin: { walk: ['biscocousin-walk.png', 1], jump: ['~biscocousin-cheer.png', 1.12] },   // 13 Aralık 2026, kullanıcı: "kısa saçlı halini daha çok beğendim, onu koyalım her yere" (cheer kısa saçlı asıl örnek); "alkışı da diğerlerine uydur" → clap poz-hazirla'dan
    biscomom: { walk: ['biscomom-walk.png', 1], jump: ['biscomom-jump.png', 1.12] },
    biscodad: { walk: ['biscodad-walk.png', 1], jump: ['biscodad-jump.png', 1.14] },
    biscosister: { walk: ['biscosister-walk.png', 1], jump: ['biscosister-jump.png', 1.1] },
    biscobrother: { walk: ['biscobrother-walk.png', 1], jump: ['biscobrother-jump.png', 1.14] },
    biscouncle: { walk: ['biscouncle-walk.png', 1], jump: ['biscouncle-jump.png', 1.1] },
    biscoaunt: { walk: ['biscoaunt-walk.png', 1], jump: ['biscoaunt-jump.png', 1.1] },
    biscograndma: { walk: ['biscograndma-walk.png', 1], jump: ['biscograndma-jump.png', 1.1] },
    biscograndpa: { walk: ['biscograndpa-walk.png', 1], jump: ['biscograndpa-jump.png', 1.18] },
    // 12 Aralık 2026, kullanıcı: "yıldızla açılacak olan farklı karakterlerin animasyon hareketleri eksik" → "Poz resmi + kod". 41 arkadaşın yürüme ve sevinme
    // pozları (Flow, Nano Banana 3 düzenleme, saydam zemin, 0 kredi). Aşağıdaki blok gorseller\arkadaslar\poz-hazirla.ps1 tarafından yazılır; elle düzeltilmez.
    // @ARKADAS-POZ-BAS
    'alien': { walk: ['@alien-walk.webp', 1, -0.049], jump: ['@alien-jump.webp', 1, -0.005], think: ['@alien-think.webp', 0.89], sad: ['@alien-sad.webp', 0.87, -0.004], clap: ['@alien-clap.webp', 0.93, -0.003], no: ['@alien-no.webp', 0.86, -0.085] },
    'apple': { walk: ['@apple-walk.webp', 0.8, -0.02], jump: ['@apple-jump.webp', 0.8, -0.001], think: ['@apple-think.webp', 0.85, -0.024], sad: ['@apple-sad.webp', 0.88, 0.001], clap: ['@apple-clap.webp', 0.93, 0.002], no: ['@apple-no.webp', 0.87, -0.07] },
    'astronaut': { walk: ['@astronaut-walk.webp', 0.85, -0.063], jump: ['@astronaut-jump.webp', 0.97, 0.034], think: ['@astronaut-think.webp', 0.86, -0.023], sad: ['@astronaut-sad.webp', 0.84, -0.043], clap: ['@astronaut-clap.webp', 0.88, 0.082], no: ['@astronaut-no.webp', 0.89, 0.03] },
    'baker': { walk: ['@baker-walk.webp', 0.8, -0.042], jump: ['@baker-jump.webp', 0.8, -0.011], think: ['@baker-think.webp', 0.94, 0.008], sad: ['@baker-sad.webp', 0.94, -0.001], clap: ['@baker-clap.webp', 0.93, 0.002], no: ['@baker-no.webp', 0.94, 0.017] },
    'bear': { walk: ['@bear-walk.webp', 0.8, -0.025], jump: ['@bear-jump.webp', 0.8, 0.002], think: ['@bear-think.webp', 0.9], sad: ['@bear-sad.webp', 0.85, -0.001], clap: ['@bear-clap.webp', 0.94], no: ['@bear-no.webp', 0.85, 0.005], wave1: ['@bear-wave1.webp', 0.91, 0.05], wave2: ['@bear-wave2.webp', 0.85, 0.06], clap2: ['@bear-clap2.webp', 0.94], cheer: ['@bear-cheer.webp', 0.83], surprise: ['@bear-surprise.webp', 0.92, 0.001], blink: ['@bear-blink.webp', 0.93, -0.001] },
    'bee': { walk: ['@bee-walk.webp', 1.01, 0.079], jump: ['@bee-jump.webp', 0.87, 0.019], think: ['@bee-think.webp', 0.94, 0.021], sad: ['@bee-sad.webp', 0.95], clap: ['@bee-clap.webp', 0.97], no: ['@bee-no.webp', 0.94, -0.017] },
    'builder': { walk: ['@builder-walk.webp', 0.89, -0.032], jump: ['@builder-jump.webp', 0.8, 0.012], think: ['@builder-think.webp', 0.94, -0.009], sad: ['@builder-sad.webp', 0.93, -0.002], clap: ['@builder-clap.webp', 0.92, -0.001], no: ['@builder-no.webp', 0.93, 0.001] },
    'butterfly': { walk: ['@butterfly-walk.webp', 0.91, 0.012], jump: ['@butterfly-jump.webp', 0.8, 0.002], think: ['@butterfly-think.webp', 0.93], sad: ['@butterfly-sad.webp', 0.8], clap: ['@butterfly-clap.webp', 0.8, -0.001], no: ['@butterfly-no.webp', 0.95] },
    'cat': { walk: ['@cat-walk.webp', 0.85, -0.001], jump: ['@cat-jump.webp', 0.8, -0.001], think: ['@cat-think.webp', 0.92, 0.016], sad: ['@cat-sad.webp', 0.97, -0.001], clap: ['@cat-clap.webp', 0.92, 0.009], no: ['@cat-no.webp', 0.94, 0.017], wave1: ['@cat-wave1.webp', 0.86, 0.056], wave2: ['@cat-wave2.webp', 0.86, 0.051], clap2: ['@cat-clap2.webp', 0.94], cheer: ['@cat-cheer.webp', 0.91, -0.001], surprise: ['@cat-surprise.webp', 0.99], blink: ['@cat-blink.webp', 0.94] },
    'cloud': { walk: ['@cloud-walk.webp', 0.89, -0.173], jump: ['@cloud-jump.webp', 0.82, -0.06], think: ['@cloud-think.webp', 0.96, -0.134], sad: ['@cloud-sad.webp', 0.86, -0.147], clap: ['@cloud-clap.webp', 0.87], no: ['@cloud-no.webp', 0.8, -0.119] },
    'cook': { walk: ['@cook-walk.webp', 0.88, -0.042], jump: ['@cook-jump.webp', 1, 0.063], think: ['@cook-think.webp', 0.87, 0.057], sad: ['@cook-sad.webp', 0.94, 0.052], clap: ['@cook-clap.webp', 0.98, -0.003], no: ['@cook-no.webp', 0.97, 0.013] },
    'cupcake': { walk: ['@cupcake-walk.webp', 0.94, -0.003], jump: ['@cupcake-jump.webp', 0.8, -0.007], think: ['@cupcake-think.webp', 0.89, -0.02], sad: ['@cupcake-sad.webp', 0.89, -0.001], clap: ['@cupcake-clap.webp', 0.92], no: ['@cupcake-no.webp', 0.9, -0.019] },
    'doctor': { walk: ['@doctor-walk.webp', 0.93, -0.016], jump: ['@doctor-jump.webp', 0.8, 0.022], think: ['@doctor-think.webp', 0.9, -0.003], sad: ['@doctor-sad.webp', 0.9, 0.006], clap: ['@doctor-clap.webp', 0.97, 0.003], no: ['@doctor-no.webp', 0.91, -0.013] },
    'dog': { walk: ['@dog-walk.webp', 0.8, 0.023], jump: ['@dog-jump.webp', 0.8, 0.008], think: ['@dog-think.webp', 0.85], sad: ['@dog-sad.webp', 0.89, 0.001], clap: ['@dog-clap.webp', 0.94], no: ['@dog-no.webp', 0.91, 0.021] },
    'dragon': { walk: ['@dragon-walk.webp', 0.99, -0.009], jump: ['@dragon-jump.webp', 0.99, 0.023], think: ['@dragon-think.webp', 0.92, 0.033], sad: ['@dragon-sad.webp', 0.87, 0.019], clap: ['@dragon-clap.webp', 0.88, 0.022], no: ['@dragon-no.webp', 0.9, 0.021] },
    'farmer': { walk: ['@farmer-walk.webp', 0.88, -0.059], jump: ['@farmer-jump.webp', 0.95, -0.002], think: ['@farmer-think.webp', 0.96, -0.068], sad: ['@farmer-sad.webp', 0.95, -0.095], clap: ['@farmer-clap.webp', 0.88, 0.007], no: ['@farmer-no.webp', 0.89, -0.031] },
    'firefighter': { walk: ['@firefighter-walk.webp', 0.8, 0.057], jump: ['@firefighter-jump.webp', 0.8, -0.119], think: ['@firefighter-think.webp', 0.91, 0.043], sad: ['@firefighter-sad.webp', 0.88, -0.014], clap: ['@firefighter-clap.webp', 0.91], no: ['@firefighter-no.webp', 0.98, 0.028] },
    'flower': { walk: ['@flower-walk.webp', 0.81, -0.027], jump: ['@flower-jump.webp', 0.8, 0.003], think: ['@flower-think.webp', 0.87, 0.015], sad: ['@flower-sad.webp', 0.91, 0.001], clap: ['@flower-clap.webp', 0.91], no: ['@flower-no.webp', 0.88, 0.036] },
    'heart': { walk: ['@heart-walk.webp', 0.86, -0.04], jump: ['@heart-jump.webp', 0.82, 0.038], think: ['@heart-think.webp', 1.01, 0.027], sad: ['@heart-sad.webp', 0.8], clap: ['@heart-clap.webp', 1.01, -0.003], no: ['@heart-no.webp', 0.99, 0.034] },
    'hero': { walk: ['@hero-walk.webp', 0.8, -0.095], jump: ['@hero-jump.webp', 0.8, 0.02], think: ['@hero-think.webp', 1, -0.018], sad: ['@hero-sad.webp', 0.83], clap: ['@hero-clap.webp', 0.91, 0.002], no: ['@hero-no.webp', 0.92, -0.03] },
    'king': { walk: ['@king-walk.webp', 0.99, -0.048], jump: ['@king-jump.webp', 0.91, 0.025], think: ['@king-think.webp', 0.87, -0.001], sad: ['@king-sad.webp', 0.92, -0.001], clap: ['@king-clap.webp', 0.89, 0.001], no: ['@king-no.webp', 0.92, 0.035] },
    'moon': { walk: ['@moon-walk.webp', 0.9, -0.003], jump: ['@moon-jump.webp', 0.8, -0.007], think: ['@moon-think.webp', 0.96, 0.025], sad: ['@moon-sad.webp', 0.91, 0.012], clap: ['@moon-clap.webp', 0.96], no: ['@moon-no.webp', 0.99, 0.035] },
    'octopus': { walk: ['@octopus-walk.webp', 0.86, -0.011], jump: ['@octopus-jump.webp', 0.87, -0.004], think: ['@octopus-think.webp', 0.81, -0.006], sad: ['@octopus-sad.webp', 0.96, -0.001], clap: ['@octopus-clap.webp', 0.98], no: ['@octopus-no.webp', 0.98, -0.002] },
    'owl': { walk: ['@owl-walk.webp', 0.99, -0.019], jump: ['@owl-jump.webp', 0.95, -0.001], think: ['@owl-think.webp', 0.86, 0.007], sad: ['@owl-sad.webp', 0.9], clap: ['@owl-clap.webp', 0.95], no: ['@owl-no.webp', 0.81, -0.061] },
    'painter': { walk: ['@painter-walk.webp', 0.89, -0.048], jump: ['@painter-jump.webp', 0.8, 0.041], think: ['@painter-think.webp', 1, -0.021], sad: ['@painter-sad.webp', 1, 0.002], clap: ['@painter-clap.webp', 1], no: ['@painter-no.webp', 0.97, -0.021] },
    'penguin': { walk: ['@penguin-walk.webp', 0.93, -0.014], jump: ['@penguin-jump.webp', 0.93, 0.001], think: ['@penguin-think.webp', 0.97, -0.018], sad: ['@penguin-sad.webp', 0.94, -0.001], clap: ['@penguin-clap.webp', 0.91, 0.003], no: ['@penguin-no.webp', 0.95, -0.025] },
    'pilot': { walk: ['@pilot-walk.webp', 0.8, -0.031], jump: ['@pilot-jump.webp', 0.88, 0.001], think: ['@pilot-think.webp', 0.9, -0.014], sad: ['@pilot-sad.webp', 0.95, -0.001], clap: ['@pilot-clap.webp', 1, 0.001], no: ['@pilot-no.webp', 0.99, 0.031] },
    'police-officer': { walk: ['@police-officer-walk.webp', 0.88, -0.029], jump: ['@police-officer-jump.webp', 0.8, 0.016], think: ['@police-officer-think.webp', 0.9, -0.006], sad: ['@police-officer-sad.webp', 0.95], clap: ['@police-officer-clap.webp', 0.96, 0.001], no: ['@police-officer-no.webp', 0.9, -0.066] },
    'queen': { walk: ['@queen-walk.webp', 0.99, -0.017], jump: ['@queen-jump.webp', 0.99, -0.001], think: ['@queen-think.webp', 0.94, -0.007], sad: ['@queen-sad.webp', 0.95, -0.001], clap: ['@queen-clap.webp', 0.92], no: ['@queen-no.webp', 0.89, -0.039] },
    'rabbit': { walk: ['@rabbit-walk.webp', 0.82, -0.008], jump: ['@rabbit-jump.webp', 0.8, -0.017], think: ['@rabbit-think.webp', 0.92, 0.009], sad: ['@rabbit-sad.webp', 0.89, -0.002], clap: ['@rabbit-clap.webp', 0.92, -0.004], no: ['@rabbit-no.webp', 0.94, 0.02] },
    'robot': { walk: ['@robot-walk.webp', 1, -0.021], jump: ['@robot-jump.webp', 0.95, 0.009], think: ['@robot-think.webp', 0.9, 0.013], sad: ['@robot-sad.webp', 0.89, -0.003], clap: ['@robot-clap.webp', 0.98, 0.002], no: ['@robot-no.webp', 0.89, 0.069] },
    'scientist': { walk: ['@scientist-walk.webp', 0.8, -0.079], jump: ['@scientist-jump.webp', 0.8, -0.033], think: ['@scientist-think.webp', 0.94, -0.052], sad: ['@scientist-sad.webp', 0.82, -0.003], clap: ['@scientist-clap.webp', 0.85, 0.008], no: ['@scientist-no.webp', 0.84, 0.006] },
    'shell': { walk: ['@shell-walk.webp', 0.94, -0.034], jump: ['@shell-jump.webp', 0.8, -0.033], think: ['@shell-think.webp', 0.94, 0.062], sad: ['@shell-sad.webp', 0.88, 0.044], clap: ['@shell-clap.webp', 0.86, -0.068], no: ['@shell-no.webp', 0.86, 0.108] },
    'singer': { walk: ['@singer-walk.webp', 0.8, 0.025], jump: ['@singer-jump.webp', 0.8, 0.046], think: ['@singer-think.webp', 0.8, -0.056], sad: ['@singer-sad.webp', 0.8, -0.024], clap: ['@singer-clap.webp', 0.92, 0.003], no: ['@singer-no.webp', 0.95, 0.002] },
    'snowflake': { walk: ['@snowflake-walk.webp', 1, -0.052], jump: ['@snowflake-jump.webp', 0.8, 0.005], think: ['@snowflake-think.webp', 0.95, 0.012], sad: ['@snowflake-sad.webp', 0.94, -0.001], clap: ['@snowflake-clap.webp', 1, -0.002], no: ['@snowflake-no.webp', 1.03, 0.055] },
    'snowman': { walk: ['@snowman-walk.webp', 0.99, -0.022], jump: ['@snowman-jump.webp', 1, -0.002], think: ['@snowman-think.webp', 0.94, -0.017], sad: ['@snowman-sad.webp', 0.96, 0.003], clap: ['@snowman-clap.webp', 0.94, -0.013], no: ['@snowman-no.webp', 0.99, 0.034] },
    'star': { walk: ['@star-walk.webp', 1, -0.003], jump: ['@star-jump.webp', 0.8, 0.029], think: ['@star-think.webp', 0.88, 0.014], sad: ['@star-sad.webp', 0.86, -0.001], clap: ['@star-clap.webp', 0.93], no: ['@star-no.webp', 0.88, 0.022] },
    'sun': { walk: ['@sun-walk.webp', 0.8, -0.042], jump: ['@sun-jump.webp', 0.8, -0.014], think: ['@sun-think.webp', 0.93, 0.001], sad: ['@sun-sad.webp', 0.87], clap: ['@sun-clap.webp', 0.9], no: ['@sun-no.webp', 0.86, 0.03] },
    'teacher': { walk: ['@teacher-walk.webp', 0.8, -0.02], jump: ['@teacher-jump.webp', 0.8, 0.081], think: ['@teacher-think.webp', 1.1, 0.101], sad: ['@teacher-sad.webp', 1.1, 0.083], clap: ['@teacher-clap.webp', 1.12], no: ['@teacher-no.webp', 1.03, 0.02] },
    'turtle': { walk: ['@turtle-walk.webp', 0.83, -0.018], jump: ['@turtle-jump.webp', 0.8, -0.004], think: ['@turtle-think.webp', 0.91, 0.016], sad: ['@turtle-sad.webp', 0.84, -0.007], clap: ['@turtle-clap.webp', 0.93, 0.008], no: ['@turtle-no.webp', 0.92, 0.009] },
    'vet': { walk: ['@vet-walk.webp', 0.8, -0.009], jump: ['@vet-jump.webp', 0.8, 0.022], think: ['@vet-think.webp', 0.97, -0.006], sad: ['@vet-sad.webp', 0.91, -0.006], clap: ['@vet-clap.webp', 0.94, -0.004], no: ['@vet-no.webp', 0.97, 0.002] },
    // @ARKADAS-POZ-SON
  };
  // 13 Aralık 2026, kullanıcı: "yanlış yapınca üzülme ve çeşitli pozlar yok mu" → aile karakterlerine düşünme (think), üzülme (sad) ve alkış (clap) pozları.
  // Aşağıdaki blok da poz-hazirla.ps1 tarafından yazılır (resimler KAR_KOK'ta, <anahtar>-<poz>.png).
  // @AILE-POZ-BAS
  Object.assign(POZ.biscoaunt, { think: ['biscoaunt-think.png', 0.82, 0.006], sad: ['biscoaunt-sad.png', 0.8, -0.002], clap: ['biscoaunt-clap.png', 0.86, -0.002], no: ['biscoaunt-no.png', 0.86, -0.069] });
  Object.assign(POZ.biscobrother, { think: ['biscobrother-think.png', 0.86, 0.005], sad: ['biscobrother-sad.png', 0.85, -0.01], clap: ['biscobrother-clap.png', 0.84, -0.014], no: ['biscobrother-no.png', 0.86, 0.042] });
  Object.assign(POZ.biscocousin, { think: ['biscocousin-think.png', 0.8, 0.024], sad: ['biscocousin-sad.png', 0.8, 0.001], clap: ['biscocousin-clap.png', 0.82, 0.002], no: ['biscocousin-no.png', 0.8, -0.052] });
  Object.assign(POZ.biscodad, { think: ['biscodad-think.png', 0.83, 0.014], sad: ['biscodad-sad.png', 0.8, 0.003], clap: ['biscodad-clap.png', 0.88, 0.014], no: ['biscodad-no.png', 0.8, -0.091] });
  Object.assign(POZ.biscograndma, { think: ['biscograndma-think.png', 0.86, 0.003], sad: ['biscograndma-sad.png', 0.87], clap: ['biscograndma-clap.png', 0.87, 0.001], no: ['biscograndma-no.png', 0.87, 0.053] });
  Object.assign(POZ.biscograndpa, { think: ['biscograndpa-think.png', 0.94, -0.022], sad: ['biscograndpa-sad.png', 0.9, -0.001], clap: ['biscograndpa-clap.png', 0.97, 0.019], no: ['biscograndpa-no.png', 0.93, -0.028] });
  Object.assign(POZ.biscokid, { clap: ['biscokid-clap.png', 0.8, -0.001], no: ['biscokid-no.png', 0.8, 0.044] });
  Object.assign(POZ.biscomom, { think: ['biscomom-think.png', 0.9, -0.011], sad: ['biscomom-sad.png', 0.84, 0.007], clap: ['biscomom-clap.png', 0.9, 0.014], no: ['biscomom-no.png', 0.9, 0.053] });
  Object.assign(POZ.biscosister, { think: ['biscosister-think.png', 0.8], sad: ['biscosister-sad.png', 0.8, -0.007], clap: ['biscosister-clap.png', 0.8, 0.001], no: ['biscosister-no.png', 0.8, -0.099] });
  Object.assign(POZ.biscouncle, { think: ['biscouncle-think.png', 0.89, -0.008], sad: ['biscouncle-sad.png', 0.83, 0.003], clap: ['biscouncle-clap.png', 0.83, 0.018], no: ['biscouncle-no.png', 0.87, -0.067] });
  // @AILE-POZ-SON
  // dosya öneki: ~ bu oyunun gorseller/karakterler klasörü, @ arkadaşların klasörü (gorseller/arkadaslar), / ya da adres olduğu gibi, yoksa KAR_KOK
  const yol = f => f[0] === '~' ? OYUN_KOK + f.slice(1) : f[0] === '@' ? BURASI + 'gorseller/arkadaslar/' + f.slice(1) : f[0] === '/' || /^\w+:/.test(f) ? f : KAR_KOK + f;
  const pozVar = (k, p) => !!(POZ[k] && POZ[k][p]);
  // duruş resmi: aile KAR_KOK'ta, arkadaşlar karakter odasının klasöründe (BiscoKarakter.resim; o dosyanın yüklenmediği ders sayfasında gorseller/arkadaslar)
  function taban(k) {
    const c = window.BiscoKarakter && BiscoKarakter.LISTE.find(x => x.k === k);
    return c ? BiscoKarakter.resim(c) : /^bisco/.test(k) ? KAR_KOK + k + '.png' : BURASI + 'gorseller/arkadaslar/' + k + '.webp';
  }
  const resim = (k, p) => p && pozVar(k, p) ? yol(POZ[k][p][0]) : taban(k);
  // 17 Aralık 2026 (kullanıcı onayı: "Evet, gönder"): altın hallerin gerçek resmi (Flow; saydam, uzun kenar 640; gorseller/altin-karakterler/<anahtar>.webp).
  // Önce yalnızca duruş resmi altın çizildi; 17 Aralık 2026 gecesinden beri 6 poz da altın (ALTIN_POZ). Kliplerde ve ek pozlarda (wave, cheer …) CSS altın filtresi sürer.
  const ALTIN_KOK = BURASI + 'gorseller/altin-karakterler/';
  const altinResim = k => k ? ALTIN_KOK + k + '.webp' : null;                          // 17 Aralık 2026: altın BiscoKid de (oyunun son ödülü)
  const kapAltin = kap => !!kap && kap.dataset.bhAltin === '1';
  // 17 Aralık 2026 (kullanıcı: "pozları memory oturumuna gönder"): altın hallerin 6 pozu (walk, jump, think, sad, clap, no; Flow, kahverengi pozun altın boyanmışı;
  // saydam, uzun kenar 640; gorseller/altin-karakterler/poz/<anahtar>-<poz>.webp). Altın halde poz varsa filtresiz bu resim konur, yoksa kahverengi poz altın filtreyle.
  // anahtar → { poz: [boy katsayısı, gövde ortası farkı (karakter-ozel.js), 1 = dosya henüz yok (katsayı tahmini; dosya gelince kendiliğinden kullanılır)] }.
  // Katsayı, aynı pozun kahverengi katsayısından ölçümle çevrilir (gövde kutusu, parıltı noktaları hariç). Blok gorseller\altin-karakterler\altin-poz-hazirla.ps1
  // tarafından yazılır; elle düzeltilmez. Yeni poz dosyası gelince betik yeniden çalıştırılırsa tahmin ölçümle değişir.
  // @ALTIN-POZ-BAS
  const ALTIN_POZ = {
    'alien': { walk: [1, -0.049], jump: [1, -0.016], think: [0.89, 0.03], sad: [0.87, 0], clap: [0.93, 0.014], no: [0.86, -0.069] },
    'apple': { walk: [0.81, -0.006], jump: [0.8, -0.001], think: [0.86, -0.026], sad: [0.89, -0.002], clap: [0.94, -0.001], no: [0.88, -0.085] },
    'astronaut': { walk: [0.86, -0.056], jump: [0.98, 0.035], think: [0.86, 0.009], sad: [0.84, -0.027], clap: [0.89, 0.102], no: [0.89, 0.025] },
    'baker': { walk: [0.8, -0.019], jump: [0.81, 0.005], think: [0.94, 0.017], sad: [0.94, -0.001], clap: [0.94, -0.002], no: [0.95, 0.015] },
    'bear': { walk: [0.8, -0.016], jump: [0.81, 0.002], think: [0.9, -0.001], sad: [0.86, 0], clap: [0.95, -0.028], no: [0.86, 0.008] },
    'bee': { walk: [1.02, 0.065], jump: [0.88, 0.018], think: [0.95, 0.021], sad: [0.95, -0.001], clap: [0.97, 0], no: [0.94, -0.018] },
    'biscoaunt': { walk: [1, -0.003], jump: [1.1, 0], think: [0.84, 0.026], sad: [0.82, 0.011], clap: [0.88, 0.01], no: [0.88, -0.028] },
    'biscobrother': { walk: [1, 0.017], jump: [1.14, -0.011], think: [0.88, -0.001], sad: [0.87, -0.019], clap: [0.86, -0.018], no: [0.88, 0.007] },
    'biscocousin': { walk: [0.98, 0.009], jump: [1.06, 0.028], think: [0.77, 0.032], sad: [0.77, 0.017], clap: [0.79, 0.021], no: [0.78, -0.047] },
    'biscodad': { walk: [1, -0.033], jump: [1.14, 0.003], think: [0.85, 0.03], sad: [0.82, 0.007], clap: [0.91, 0.03], no: [0.82, -0.081] },
    'biscograndma': { walk: [1, -0.035], jump: [1.1, 0.006], think: [0.89, 0.032], sad: [0.89, 0.004], clap: [0.9, 0.01], no: [0.9, 0.044] },
    'biscograndpa': { walk: [1, -0.004], jump: [1.18, 0.021], think: [0.97, -0.033], sad: [0.93, 0.016], clap: [1, 0.056], no: [0.96, -0.028] },
    'biscokid': { walk: [1, 0.001], jump: [1.15, 0.002], think: [1, 0.025], sad: [1, 0.012], clap: [0.82, 0.017], no: [0.82, 0.042] },
    'biscomom': { walk: [1, -0.005], jump: [1.12, 0.001], think: [0.93, -0.002], sad: [0.86, 0.014], clap: [0.93, 0.017], no: [0.93, 0.044] },
    'biscosister': { walk: [1, 0.013], jump: [1.1, -0.003], think: [0.82, 0.028], sad: [0.82, 0.022], clap: [0.82, 0.036], no: [0.82, -0.042] },
    'biscouncle': { walk: [1, -0.007], jump: [1.1, 0.015], think: [0.92, 0.009], sad: [0.86, -0.009], clap: [0.86, 0.016], no: [0.9, -0.029] },
    'builder': { walk: [0.89, -0.023], jump: [0.81, 0.01], think: [0.94, -0.028], sad: [0.93, -0.011], clap: [0.92, -0.006], no: [0.93, 0.009] },
    'butterfly': { walk: [0.97, 0.018], jump: [0.85, 0.003], think: [0.94, -0.001], sad: [0.85, -0.001], clap: [0.85, -0.003], no: [1.02, 0] },
    'cat': { walk: [0.86, 0.006], jump: [0.8, 0], think: [0.92, 0.013], sad: [0.98, -0.006], clap: [0.92, -0.004], no: [0.94, 0.014] },
    'cloud': { walk: [0.89, -0.148], jump: [0.82, -0.06], think: [0.97, -0.139], sad: [0.86, -0.159], clap: [0.87, 0.003], no: [0.8, -0.114] },
    'cook': { walk: [0.88, -0.04], jump: [1.01, 0.059], think: [0.87, 0.029], sad: [0.94, 0.049], clap: [0.98, -0.01], no: [0.97, 0.017] },
    'cupcake': { walk: [0.95, 0.005], jump: [0.81, -0.006], think: [0.9, -0.016], sad: [0.9, 0.004], clap: [0.93, 0.003], no: [0.91, -0.016] },
    'doctor': { walk: [0.94, -0.02], jump: [0.81, 0.004], think: [0.9, 0.022], sad: [0.9, 0], clap: [0.98, 0.004], no: [0.91, -0.007] },
    'dog': { walk: [0.8, 0.016], jump: [0.81, 0.011], think: [0.86, 0.015], sad: [0.89, -0.003], clap: [0.94, -0.003], no: [0.91, 0.017] },
    'dragon': { walk: [1, -0.01], jump: [1, 0.023], think: [0.92, 0.033], sad: [0.87, 0.018], clap: [0.88, 0.021], no: [0.9, 0.02] },
    'farmer': { walk: [0.89, -0.059], jump: [0.96, -0.001], think: [0.97, -0.066], sad: [0.96, -0.093], clap: [0.89, -0.023], no: [0.89, -0.029] },
    'firefighter': { walk: [0.81, 0.055], jump: [0.81, -0.108], think: [0.91, 0.042], sad: [0.88, -0.02], clap: [0.91, -0.005], no: [0.98, 0.013] },
    'flower': { walk: [0.81, -0.015], jump: [0.8, 0.004], think: [0.88, 0.019], sad: [0.92, 0.005], clap: [0.92, 0.005], no: [0.88, 0.026] },
    'heart': { walk: [0.86, -0.015], jump: [0.82, 0.038], think: [1.02, 0.033], sad: [0.8, -0.004], clap: [1.02, -0.007], no: [0.99, 0.043] },
    'hero': { walk: [0.8, -0.093], jump: [0.8, 0.021], think: [1.01, -0.009], sad: [0.83, -0.004], clap: [0.92, -0.001], no: [0.93, -0.02] },
    'king': { walk: [1, -0.047], jump: [0.92, 0.024], think: [0.87, 0.013], sad: [0.92, 0.012], clap: [0.89, 0.012], no: [0.92, 0.034] },
    'moon': { walk: [0.91, -0.003], jump: [0.81, -0.006], think: [0.97, 0.031], sad: [0.92, 0.009], clap: [0.97, -0.003], no: [0.99, 0.032] },
    'octopus': { walk: [0.86, -0.012], jump: [0.87, -0.005], think: [0.81, 0], sad: [0.96, 0.001], clap: [0.99, 0], no: [0.98, -0.001] },
    'owl': { walk: [0.99, 0.001], jump: [0.96, -0.001], think: [0.86, 0.011], sad: [0.91, -0.001], clap: [0.96, 0.003], no: [0.81, -0.06] },
    'painter': { walk: [0.9, -0.045], jump: [0.8, 0.045], think: [1, -0.038], sad: [1.01, -0.003], clap: [1.01, 0.022], no: [0.98, -0.04] },
    'penguin': { walk: [0.93, 0], jump: [0.94, 0.001], think: [0.97, 0.006], sad: [0.94, -0.001], clap: [0.91, -0.011], no: [0.95, -0.025] },
    'pilot': { walk: [0.81, -0.033], jump: [0.89, 0.001], think: [0.9, 0.01], sad: [0.96, 0.004], clap: [1.01, -0.009], no: [1, 0.026] },
    'police-officer': { walk: [0.89, -0.03], jump: [0.81, 0.017], think: [0.9, 0.034], sad: [0.96, 0.009], clap: [0.97, 0.019], no: [0.9, -0.054] },
    'queen': { walk: [1, -0.02], jump: [1, -0.002], think: [0.95, -0.007], sad: [0.96, -0.007], clap: [0.93, 0.002], no: [0.89, -0.023] },
    'rabbit': { walk: [0.82, -0.006], jump: [0.8, -0.017], think: [0.92, 0.021], sad: [0.89, 0.007], clap: [0.92, 0.001], no: [0.94, 0.014] },
    'robot': { walk: [1, -0.02], jump: [0.96, 0.011], think: [0.9, 0.026], sad: [0.89, -0.005], clap: [0.98, -0.001], no: [0.89, 0.072] },
    'scientist': { walk: [0.8, -0.081], jump: [0.8, -0.034], think: [0.94, -0.041], sad: [0.82, -0.053], clap: [0.85, -0.01], no: [0.84, -0.01] },
    'shell': { walk: [0.95, -0.067], jump: [0.8, -0.03], think: [0.94, 0.068], sad: [0.88, 0.051], clap: [0.87, -0.064], no: [0.86, 0.097] },
    'singer': { walk: [0.8, 0.031], jump: [0.8, 0.046], think: [0.81, -0.058], sad: [0.8, -0.025], clap: [0.92, 0.003], no: [0.96, -0.004] },
    'snowflake': { walk: [1, -0.057], jump: [0.8, 0.008], think: [0.95, 0.038], sad: [0.94, 0.003], clap: [1, 0.021], no: [1.03, 0.058] },
    'snowman': { walk: [0.99, -0.023], jump: [1, -0.001], think: [0.94, 0.022], sad: [0.96, -0.001], clap: [0.94, 0.015], no: [0.99, 0.034] },
    'star': { walk: [1.01, 0.021], jump: [0.8, 0.029], think: [0.89, 0.025], sad: [0.87, 0.013], clap: [0.93, -0.001], no: [0.88, 0.035] },
    'sun': { walk: [0.8, -0.013], jump: [0.8, -0.014], think: [0.94, 0.002], sad: [0.87, -0.002], clap: [0.91, 0], no: [0.86, 0.025] },
    'teacher': { walk: [0.8, -0.005], jump: [0.8, 0.054], think: [1.1, 0.066], sad: [1.11, 0.082], clap: [1.13, 0.013], no: [1.04, 0.016] },
    'turtle': { walk: [0.82, -0.007], jump: [0.81, -0.007], think: [0.91, 0.001], sad: [0.85, 0], clap: [0.94, 0.007], no: [0.92, 0.01] },
    'vet': { walk: [0.81, 0], jump: [0.8, 0.012], think: [0.97, -0.007], sad: [0.91, 0], clap: [0.94, 0.003], no: [0.97, 0.001] },
  };
  // @ALTIN-POZ-SON
  const altinBozuk = new Set();                                                          // yüklenemeyen altın pozlar (o sayfa açıkken bir daha denenmez)
  const altinPozVar = (k, p) => !!(p && ALTIN_POZ[k] && ALTIN_POZ[k][p]) && !altinBozuk.has(k + '-' + p);
  const altinPozResim = (k, p) => ALTIN_KOK + 'poz/' + k + '-' + p + '.webp';
  const altinPozBozuk = (k, p) => { altinBozuk.add(k + '-' + p); };
  const katsayi = (k, p) => p && pozVar(k, p) ? POZ[k][p][1] || 1 : 1;
  // hareket → [poz, süre ms]
  const HAREKET = { zipla: ['jump', 650], sevin: ['jump', 1200], dusun: ['think', 1300], uzgun: ['sad', 1600], alkis: ['clap', 1600], hayir: ['no', 1400] };   // hayir: 13 Aralık 2026, kullanıcı: "hayır anlamında yana kafa sallayan hareket de üret bazen onu yapar"

  let stilKuruldu = false;
  function stil() {
    if (stilKuruldu) return; stilKuruldu = true;
    const s = document.createElement('style'); s.id = 'bh-stil';
    // img alttan büyür (transform-origin alt orta); bütün dönüşümler scaleX(var(--bh-sx)) içerir ki aynalı karakter de aynı hareketi yapsın
    s.textContent = `
.bh{--bh-sx:1}
.bh.bh-ayna{--bh-sx:-1}
.bh>img{transform-origin:50% 100%;transform:scaleX(var(--bh-sx))}
.bh.bh-bekle>img{animation:bhBekle 4s ease-in-out infinite;animation-delay:var(--bh-gecikme,0s)}
.bh.bh-yuru>img{animation:bhYuru .5s ease-in-out infinite}
.bh.bh-zipla>img{animation:bhZipla .65s cubic-bezier(.3,1.3,.6,1)}
.bh.bh-sevin>img{animation:bhZipla .6s cubic-bezier(.3,1.3,.6,1) 2}
/* 13 Aralık 2026, kullanıcı: "poz ile yapılan titreşimli kısımları beğenmedim". Düşünme, üzülme, alkış ve hayır artık sallanmaz: poz yumuşakça gelir ve sabit durur.
   Yürüme sallanması dönmesiz ve yavaş, duruştaki kıpırdama dönmesiz. Gerçek kol ve yüz hareketi Flow klipleriyle gelecek (ortak/kid-animasyon.js). */
.bh.bh-dusun>img,.bh.bh-uzgun>img,.bh.bh-alkis>img,.bh.bh-hayir>img{animation:bhPoz .45s cubic-bezier(.3,1.4,.6,1)}
@keyframes bhBekle{0%,100%{transform:scaleX(var(--bh-sx)) scale(1,1)}50%{transform:scaleX(var(--bh-sx)) scale(1.008,1.012)}}
@keyframes bhYuru{0%,100%{transform:scaleX(var(--bh-sx)) translateY(0)}50%{transform:scaleX(var(--bh-sx)) translateY(-4%)}}
@keyframes bhZipla{0%,100%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1,1)}15%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1.08,.9)}45%{transform:scaleX(var(--bh-sx)) translateY(-26%) scale(.96,1.05)}80%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1.06,.92)}}
@keyframes bhPoz{0%{transform:scaleX(var(--bh-sx)) scale(.96)}60%{transform:scaleX(var(--bh-sx)) scale(1.02)}100%{transform:scaleX(var(--bh-sx)) scale(1)}}
/* 24 Aralık 2026: duruşta bekleme klibi (BEKLE_KLIP). Şerit duruş resminin tam üstünde; resim yalnızca gizlenir, poz gelince geri görünür */
.bh.bh-klipli>img{visibility:hidden}
.bh>.bh-klip{position:absolute;left:50%;pointer-events:none}
.bh>.bh-klip>i{display:block;width:100%;height:100%;background-repeat:no-repeat;transform:scaleX(var(--bh-sx));animation:bhBekle 4s ease-in-out infinite;animation-delay:var(--bh-gecikme,0s)}
.bh>.bh-klip[data-tur=yuru]>i{animation:none}   /* 25 Aralık 2026: yürüme klibi (YURU_KLIP); adım klibin kendisinde */
@media (prefers-reduced-motion:reduce){.bh>img{animation:none!important}}`;
    document.head.appendChild(s);
  }
  const img = kap => kap && kap.querySelector('img');
  // poz resmini koyar; boy katsayısı img'nin yüksekliğine yansır (kap yüksekliğe göre boylanıyorsa). Resim yüklenmezse duruş resmine döner.
  // Altın kapta (dataset.bhAltin = '1') duruşta altın resim konur ve img'ye bh-ag sınıfı eklenir (filtre yerine yalnızca parıltı).
  // 17 Aralık 2026: pozun altın resmi varsa o da bh-ag ile (filtresiz) konur; yoksa ya da yüklenemezse kahverengi poz altın filtreyle.
  function pozKoy(kap, p) {
    const i = img(kap), k = kap.dataset.bhK; if (!i || !k) return;
    kap.dataset.bhP = p || '';
    const al = kapAltin(kap) && !!altinResim(k);
    const ap = al && altinPozVar(k, p);
    const ag = al && !ap && !(p && pozVar(k, p)) && altinResim(k);
    const src = ap ? altinPozResim(k, p) : ag || resim(k, p);
    i.classList.toggle('bh-ag', !!(ap || ag));
    if (i.getAttribute('src') !== src) {
      i.onerror = () => { i.onerror = null;
        if (ap) { altinPozBozuk(k, p); pozKoy(kap, kap.dataset.bhP || null); return; }   // altın poz yok: kahverengi poz (filtreli) ya da duruş
        i.classList.remove('bh-ag'); if (p || ag) { i.src = taban(k); i.style.height = ''; } };
      i.src = src;
    }
    const c = ap ? ALTIN_POZ[k][p][0] || 1 : katsayi(k, p); i.style.height = kap.classList.contains('bh-boy') ? (c * 100).toFixed(1) + '%' : '';
    klipGuncelle(kap);
  }
  // ---- duruşta bekleme klibi (24 Aralık 2026) ----
  // Kullanıcı: "Haritaya bağla". Haritada yürüyen karakter dururken Flow bekleme klibini oynar (<ad>-bekle.webp, 27 kare, 15 kare/sn, ileri ve geri): bir kez oynar,
  // 1,5–4 sn ilk karede durur, yeniden oynar. İlk kare duruş resmiyle aynıdır; yürüme, zıplama ve öteki pozlarda şerit kalkar, resim görünür.
  // kur(kap, k, {boy: true, klip: () => true/false}): klip verilen kapta çalışır; işlev false dönerse o tur oynamaz (ders açıkken harita arkada boşuna çalışmasın).
  // Altın halde altın resim kalır (klibin altın çizimi yok). Hareket azaltma ayarında ve şerit inmediyse duruş resmi kalır.
  // anahtar → [şerit boyu / resim boyu, alttan pay (resim boyunun %'si), karakterin ortası (şerit eninin %'si)]; duruş resmi ile şeridin ilk karesinden ölçüldü.
  const BEKLE_KLIP = {
    biscokid: [1.224, -8.3, 47.4], biscocousin: [1.384, -3.1, 50], biscomom: [1.213, -2.6, 46.8], biscodad: [1.213, -2.6, 49.7], biscosister: [1.208, -2.2, 50],
    biscobrother: [1.213, -2.6, 49.8], biscouncle: [1.208, -2.2, 50.2], biscoaunt: [1.208, -2.2, 49.8], biscograndma: [1.213, -2.6, 50], biscograndpa: [1.208, -2.2, 50],
    cook: [1.214, 0.6, 50], apple: [1.222, -2.8, 50], bear: [1.209, -2.2, 50], cat: [1.209, -2.2, 50], cupcake: [1.209, -2.2, 50], doctor: [1.202, -2, 50.2], star: [1.207, -2, 50],
    heart: [1.282, -2.4, 50], hero: [1.204, 0.6, 50], pilot: [1.209, -2.2, 50.1], 'police-officer': [1.209, -2.2, 50], queen: [1.209, -2.2, 49.9], king: [1.209, -2.2, 49.8],
    sun: [1.207, -2.2, 50], astronaut: [1.25, -2.3, 50], firefighter: [1.204, -1.8, 49.8], farmer: [1.271, -1.9, 49.8], builder: [1.204, -2.2, 49.9], scientist: [1.456, -3.1, 50],
    vet: [1.199, -1.8, 50], teacher: [1.719, -2.6, 50], painter: [1.404, -2.7, 50], baker: [1.209, -2.2, 50], singer: [1.209, -2.2, 50], flower: [1.353, -3, 50.2],
    moon: [1.209, -2, 50], cloud: [1.586, -2.9, 50], snowflake: [1.511, -2.4, 50], shell: [1.212, -2.4, 49.7], dog: [1.214, -0.6, 50], rabbit: [1.214, -0.6, 50],
    owl: [1.305, -2.4, 50], turtle: [1.214, -2.6, 50], bee: [1.209, -2.2, 50], butterfly: [1.637, -2.6, 50.2], penguin: [1.212, -2.2, 50], octopus: [1.442, -2.1, 50],
    robot: [1.209, -2.2, 50.2], dragon: [1.214, -2.6, 50], alien: [1.219, -2.6, 50.1], snowman: [1.209, -2.2, 49.8]
  };
  // ---- yürüme klibi (25 Aralık 2026) ----
  // Kullanıcı: "öncelikle yürüme neden yok" → Kid'le deneme → "Evet, üret". Haritada yürürken yürüme pozu ve sallanma yerine Flow yürüme klibi döner (tam bir tur: iki adım).
  // Klibi olmayan karakterler (22), altın hal ve şerit inmemişse eskisi gibi yürüme pozuyla sallanarak yürür. Şeritler karakter-klip\yuru-serit.ps1 ile kesildi.
  // anahtar → [kare sayısı, şerit boyu / poz resmi boyu, alttan pay %, orta %]; son üçü verilmezse 1.15, -5, 50 (kare betiği pozu hep aynı yere koyar; ötekiler geniş pozlar ve yeniden kesilen resimler).
  const YURU_KLIP = {
    biscokid: [16], biscocousin: [17], biscomom: [18], biscodad: [17], biscosister: [17], biscobrother: [16], biscouncle: [17], biscoaunt: [17], biscograndma: [16], biscograndpa: [17],
    cook: [17], astronaut: [17, 1.139, -4.5], doctor: [17, 1.142, -4.7], firefighter: [17], farmer: [14], pilot: [15], 'police-officer': [18], builder: [17], scientist: [16, 1.163, -4.5],
    vet: [18], teacher: [18, 1.492, -6.5], painter: [18, 1.174, -5.1], baker: [18, 1.132, -4.1], singer: [17, 1.138, -4.4], flower: [12], star: [16], heart: [17], sun: [17], moon: [17]
  };
  const YURU_KARE = 45;   // ms; klibin kendi hızı 83 ms'dir, haritada yol hızlı alındığı için adımlar da sıklaşır (iki adım ~0,75 sn)
  const BEKLE_N = 27, klipYuk = {};
  const klipYol = (k, tur) => BURASI + 'gorseller/' + (k === 'biscokid' ? 'kid-animasyon/kid' : 'karakter-klip/' + k) + '-' + tur + '.webp';
  // şerit bir kez iner; çözülünce { src, w: kare eni }, inmezse null
  const klipIndir = (k, tur) => klipYuk[k + tur] || (klipYuk[k + tur] = (() => { const i = new Image(); i.src = klipYol(k, tur); return i.decode().then(() => ({ im: i, src: i.src, w: i.naturalWidth / 6 }), () => null); })());
  function klipKaldir(kap) { kap._bhKlipNo = (kap._bhKlipNo || 0) + 1; kap.classList.remove('bh-klipli'); const e = kap.querySelector(':scope > .bh-klip'); if (e) e.remove(); }
  function klipGuncelle(kap) {
    if (!kap._bhKlip) return;
    const k = kap.dataset.bhK, p = kap.dataset.bhP, tur = p === 'walk' ? 'yuru' : 'bekle', y = YURU_KLIP[k];
    const o = tur === 'yuru' ? y && [y[1] || 1.15, y[2] || -5, y[3] || 50] : BEKLE_KLIP[k];
    if (!o || (p && p !== 'walk') || kapAltin(kap) || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) return klipKaldir(kap);
    const var_ = kap.querySelector(':scope > .bh-klip'); if (var_ && var_.dataset.k === k && var_.dataset.tur === tur) return;   // zaten oynuyor
    klipKaldir(kap); const no = kap._bhKlipNo;
    if (y && tur === 'bekle') klipIndir(k, 'yuru');   // ilk adımda hazır olsun
    klipIndir(k, tur).then(s => {
      if (!s || kap._bhKlipNo !== no || !kap.isConnected) return;
      const e = document.createElement('div'), c = document.createElement('i'); e.className = 'bh-klip'; e.dataset.k = k; e.dataset.tur = tur;
      const N = tur === 'yuru' ? y[0] : BEKLE_N, sat = Math.ceil(N / 6), kat = tur === 'yuru' ? katsayi(k, 'walk') : 1;   // poz resmi kaba göre kat kadar boylanır
      e.style.cssText = `height:${o[0] * kat * 100}%;aspect-ratio:${s.w}/300;bottom:${o[1] * kat}%;transform:translateX(${-o[2]}%)`;
      c.style.cssText = `background-image:url("${s.src}");background-size:600% ${sat * 100}%;transform-origin:${o[2]}% ${100 + o[1] / o[0]}%`;
      const kare = n => { c.style.backgroundPosition = `${(n % 6) * 20}% ${Math.floor(n / 6) * 100 / (sat - 1)}%`; };
      kare(0); e.appendChild(c); kap.appendChild(e); kap.classList.add('bh-klipli');
      if (tur === 'yuru') {
        const t0 = performance.now();
        const adimla = () => { if (kap._bhKlipNo !== no || !kap.isConnected) return; kare(Math.floor((performance.now() - t0) / YURU_KARE) % N); setTimeout(adimla, YURU_KARE); };
        return adimla();
      }
      let n = 0;
      const adim = () => {
        if (kap._bhKlipNo !== no || !kap.isConnected) return;
        if (n === 0 && (document.hidden || !kap._bhKlip())) return void setTimeout(adim, 1500);
        n = (n + 1) % BEKLE_N; kare(n); setTimeout(adim, n ? 1000 / 15 : 1500 + Math.random() * 2500);
      };
      setTimeout(adim, 700);
    });
  }
  // önceden yükle: ilk harekette boş kare görünmesin
  const yuklu = new Set();
  function onYukle(k) { if (!POZ[k] || yuklu.has(k)) return; yuklu.add(k); Object.keys(POZ[k]).forEach(p => { const i = new Image(); i.src = resim(k, p); }); }
  // altın pozlar yalnızca altın kap kurulunca iner (dosyası henüz olmayanlar önceden istenmez)
  function onYukleAltin(k) { if (!ALTIN_POZ[k] || yuklu.has('@' + k)) return; yuklu.add('@' + k); Object.keys(ALTIN_POZ[k]).forEach(p => { if (ALTIN_POZ[k][p][2] !== 1) { const i = new Image(); i.src = altinPozResim(k, p); } }); }

  // secenek: { bekle: true, boy: true (kap yüksekliğe göre boylanır; img height:100%, poz katsayısı uygulanır),
  //            altin: true/false (17 Aralık 2026: altın hal; duruşta altın resim, pozda altın filtre),
  //            klip: işlev (24 Aralık 2026: duruşta bekleme klibi; true dönerken oynar) }
  function kur(kap, k, secenek) {
    if (!kap) return kap; secenek = secenek || {}; stil();
    kap.classList.add('bh'); kap.dataset.bhK = k;
    if (secenek.boy) kap.classList.add('bh-boy');
    if (secenek.klip) kap._bhKlip = secenek.klip;
    kap.classList.toggle('bh-bekle', secenek.bekle !== false);   // bekle: false → yalnızca dokununca ya da çağrılınca hareket eder
    kap.style.setProperty('--bh-gecikme', (-Math.random() * 3).toFixed(2) + 's');   // yan yana duranlar aynı anda nefes almasın
    if (secenek.altin != null) { kap.dataset.bhAltin = secenek.altin && altinResim(k) ? '1' : ''; pozKoy(kap, null); }
    onYukle(k); if (kapAltin(kap)) onYukleAltin(k);
    klipGuncelle(kap);
    return kap;
  }
  // anahtarı değiştirir (ör. haritada yürüyen karakter değişince); duruş resmi konur. altin verilirse kabın altın hali de değişir.
  function degistir(kap, k, altin) { if (!kap) return; kap.dataset.bhK = k; if (altin != null) kap.dataset.bhAltin = altin && altinResim(k) ? '1' : ''; onYukle(k); if (kapAltin(kap)) onYukleAltin(k); pozKoy(kap, null); }
  function ayna(kap, acik) { if (kap) kap.classList.toggle('bh-ayna', !!acik); }
  function temizle(kap) { ['bh-yuru', 'bh-zipla', 'bh-sevin', 'bh-dusun', 'bh-uzgun', 'bh-alkis', 'bh-hayir'].forEach(c => kap.classList.remove(c)); }
  function yuru(kap, acik) {
    if (!kap) return; kap._bhNo = (kap._bhNo || 0) + 1; temizle(kap);
    kap.classList.toggle('bh-yuru', !!acik); pozKoy(kap, acik ? 'walk' : null);
  }
  // tek seferlik hareket; aynı kaptaki yeni hareket eskisini keser. Bitince duruş resmi geri gelir.
  // bh-bekle sınıfı hiç kaldırılmaz: stil sırasında sonra gelen hareket sınıfı onu bastırır, hareket bitince bekleme kendiliğinden sürer.
  function oyna(kap, ad, secenek) {
    const h = HAREKET[ad]; if (!kap || !h) return Promise.resolve();
    secenek = secenek || {};
    const no = kap._bhNo = (kap._bhNo || 0) + 1;
    temizle(kap); void kap.offsetWidth;
    pozKoy(kap, secenek.poz === false ? null : (secenek.poz || h[0]));
    if (secenek.sinif !== false) kap.classList.add('bh-' + ad);   // sinif: false → yalnızca poz değişir (kendi hareketi olan yerler: karakter odası kartı)
    return new Promise(bitti => setTimeout(() => {
      if (kap._bhNo === no) { kap.classList.remove('bh-' + ad); pozKoy(kap, null); }
      bitti();
    }, secenek.sure || h[1]));
  }
  const kok = y => { if (y) KAR_KOK = y; return KAR_KOK; };

  // ---- eşlikçi (5 Aralık 2026) ----
  // Kullanıcı: "yıldız ile açılan ve seçilen karakter eşlik edecek harita adımlarında ve oyun içi animasyon feedbacklerde (sesli değil)".
  // Karakter odasında açık bir karaktere dokununca o seçilir (kayıt: bisco-words-karakter → secili). Haritada o yürür; derste doğru ve yanlış cevapta,
  // ders bitişinde ve pul sevincinde o hareket eder. Ses yok. BiscoKid seçiliyse Kid'in Flow klipleri (ortak/kid-animasyon.js) oynar.
  // Gösteri modu window.BISCO_AVATAR ile kendi karakterini verir (son açılan).
  const KAR_KAYIT = 'bisco-words-karakter';
  function eslikci() {
    if (window.BISCO_AVATAR) { try { const k = window.BISCO_AVATAR(); if (k) return k; } catch (e) {} }
    try {
      const v = JSON.parse(localStorage.getItem(KAR_KAYIT)) || {}, s = v.secili;
      if (s && (s === 'biscokid' || (v.acik || []).includes(s) || (window.BISCO_KILITSIZ && !window.BISCO_GOSTERI))) return s;
    } catch (e) {}
    return 'biscokid';
  }
  // ---- altın hal (17 Aralık 2026) ----
  // Kullanıcı: "o zaman 51-100 için de aynı karakterlerin parlayan altın hallerini kazansın". Tema 50+N, 1–50'deki N. karakterin altın halini açar.
  // İlk gün yeni resim yoktu: altın ton (CSS filtresi) + parıltı. 17 Aralık 2026 akşamından beri duruşta gerçek altın resim (altinResim, bh-ag); gece 6 poz da altın resimle (ALTIN_POZ), kliplerde filtre. Karakter odasında altın hali açık karakterin kartındaki altın düğmeyle seçilir
  // (kayıt: bisco-words-karakter → altin: kazanılanlar, altinda: altın görünümde seçilenler). Eşlikçi altındaysa <html class="es-altin">:
  // haritada yürüyen (#kid), derste köşedeki ve bitişteki karakter (.bh-kose, .bh-yer) ve Flow klipleri (.kid-anim, .kid-yerinde) altın görünür.
  const ALTIN_FILTRE = 'sepia(1) saturate(2.4) hue-rotate(-8deg) brightness(1.1) contrast(1.05)';
  const ALTIN_PARLA = 'drop-shadow(0 0 4px rgba(255,214,70,.95)) drop-shadow(0 0 10px rgba(255,190,40,.55))';
  function esAltin() {
    try {
      const k = eslikci();                                                                   // BiscoKid de altın olabilir (oyun bitince, 17 Aralık 2026)
      if (window.BISCO_GOSTERI) return false;                                                       // gösteri: yürüyen hep normal hal
      const v = JSON.parse(localStorage.getItem(KAR_KAYIT)) || {};
      return (v.altinda || []).includes(k) && ((v.altin || []).includes(k) || (!!window.BISCO_KILITSIZ && !window.BISCO_GOSTERI));
    } catch (e) { return false; }
  }
  function altinStil() {
    if (document.getElementById('bh-altin-stil')) return;
    const s = document.createElement('style'); s.id = 'bh-altin-stil';
    s.textContent = `
.bisco-altin{filter:${ALTIN_FILTRE} ${ALTIN_PARLA}!important}
html.es-altin #kid img,html.es-altin .bh-kose>img,html.es-altin .bh-yer>img,html.es-altin .kid-anim,html.es-altin .kid-yerinde{filter:${ALTIN_FILTRE} ${ALTIN_PARLA}}
/* 17 Aralık 2026: altın resim (bh-ag) zaten altın; filtre yok, yalnızca parıltı */
img.bh-ag,html.es-altin #kid img.bh-ag,html.es-altin .bh-kose>img.bh-ag,html.es-altin .bh-yer>img.bh-ag{filter:${ALTIN_PARLA}}
.bisco-altin.bh-ag{filter:${ALTIN_PARLA}!important}
html.es-altin #kid::after,html.es-altin .bh-kose::after,.bisco-isilti::after{content:'';position:absolute;left:50%;width:150%;min-width:70px;top:-12%;height:112%;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(circle at 18% 28%,#fff 0 2px,rgba(255,255,255,0) 3.5px),radial-gradient(circle at 82% 18%,#FFF3B0 0 2.5px,rgba(255,243,176,0) 4px),radial-gradient(circle at 74% 66%,#fff 0 1.8px,rgba(255,255,255,0) 3px),radial-gradient(circle at 26% 74%,#FFE066 0 2px,rgba(255,224,102,0) 3.5px);
  animation:bhIsilti 1.6s ease-in-out infinite}
@keyframes bhIsilti{0%,100%{opacity:.25;transform:translateX(-50%) scale(.92)}50%{opacity:1;transform:translateX(-50%) scale(1.05)}}
@media (prefers-reduced-motion:reduce){html.es-altin #kid::after,html.es-altin .bh-kose::after,.bisco-isilti::after{animation:none;opacity:.8}}`;
    document.head.appendChild(s);
  }
  function altinYenile() { altinStil(); document.documentElement.classList.toggle('es-altin', esAltin()); }
  altinYenile();
  // görünen boy (KARAKTER KİTABI oranları; Kid 58). Arkadaşlar 70 sayılır. Köşede ve bitişte en çok Kid'in 1,3 katı.
  const BOY = { biscokid: 58, biscocousin: 60, biscobrother: 76, biscosister: 88, biscouncle: 90, biscograndma: 90, biscoaunt: 92, biscograndpa: 92, biscomom: 94, biscodad: 100 };
  const oran = k => Math.min(1.3, (BOY[k] || 70) / 58);
  // Kid klip adı → ortak hareket (öteki karakterler için)
  const KLIP_HAREKET = { zipla: 'zipla', alkis: 'sevin', hopla: 'sevin', dusun: 'dusun', silk: 'dusun' };
  // Kid klibinin karesinde boşluk payı var (kare 300, Kid yaklaşık 215); öteki karakterler görünen boyu tutsun diye bu oranla küçülür
  const KLIP_DOLU = .72;
  // Flow klibi olan karakter (BiscoKid, BiscoCousin; kid-animasyon.js KARAKTER) klibiyle oynar; eski oynatıcıda yalnız Kid vardır
  const klipVar = (klip, k) => !!(window.BiscoKidAnim && (BiscoKidAnim.var ? BiscoKidAnim.var(klip, k) : (k === 'biscokid' && BiscoKidAnim.PARCA[klip])));
  setTimeout(() => { if (window.BiscoKidAnim && BiscoKidAnim.onYukle) BiscoKidAnim.onYukle(eslikci()); }, 0);
  let koseStil = false;
  function koseStilKur() {
    if (koseStil) return; koseStil = true; stil();
    const s = document.createElement('style');
    s.textContent = `.bh-kose{position:fixed;z-index:60;pointer-events:none;width:0;display:flex;justify-content:center;align-items:flex-end;right:max(88px,calc(env(safe-area-inset-right) + 88px));bottom:max(10px,env(safe-area-inset-bottom));transform:translateY(130%);transition:transform .28s cubic-bezier(.3,1.4,.6,1)}
.bh-kose.gir{transform:translateY(0)}
.bh-kose>img,.bh-yer>img{display:block;flex:none;height:100%;width:auto;max-width:none;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25))}
.bh-yer{display:flex;justify-content:center;align-items:flex-end;margin:0 auto}
@media (prefers-reduced-motion:reduce){.bh-kose{transition:none}}`;
    document.head.appendChild(s);
  }
  // esTepki(klip, {boy}): derste köşeye kayarak girer, hareket eder, çıkar. klip: Kid klip adı (zipla, alkis, dusun …). Akışı ve dokunuşu engellemez.
  let koseNo = 0;
  async function esTepki(klip, secenek) {
    secenek = secenek || {}; const k = eslikci(), boy = secenek.boy || 130;
    if (klipVar(klip, k)) return BiscoKidAnim.oynat(klip, { boy, k });
    let ad = KLIP_HAREKET[klip] || klip;
    if (klip === 'alkis' && pozVar(k, 'clap')) ad = 'alkis';   // alkış pozu olan karakter alkışlar, olmayan sevinir (13 Aralık 2026)
    if (!HAREKET[ad]) return;
    koseStilKur(); const no = ++koseNo;
    document.querySelectorAll('.bh-kose,.kid-anim').forEach(e => e.remove());                // aynı anda tek eşlikçi
    const e = document.createElement('div'); e.className = 'bh-kose';
    e.style.height = Math.round(boy * KLIP_DOLU * oran(k)) + 'px';
    const i = new Image(); i.alt = ''; i.src = taban(k); e.appendChild(i); document.body.appendChild(e);
    kur(e, k, { boy: true, bekle: false, altin: esAltin() });
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('gir')));
    await new Promise(r => setTimeout(r, 260));
    if (no !== koseNo) return e.remove();
    await oyna(e, ad);
    if (no !== koseNo) return e.remove();
    e.classList.remove('gir'); await new Promise(r => setTimeout(r, 320)); e.remove();
  }
  // esYerinde(klip, kap, boy): kutunun içinde (bitiş ekranı, pul sevinci) bir kez hareket eder ve duruş resminde kalır. Aynı kapta yeniden çağrılınca aynı öğe yeniden oynar.
  function esYerinde(klip, kap, boy) {
    if (!kap) return null; const k = eslikci(); boy = boy || 170;
    if (klipVar(klip, k)) { kap.querySelectorAll(':scope > .bh-yer, :scope > .kid-yerinde').forEach(e => e.remove()); return BiscoKidAnim.yerinde(klip, kap, boy, k); }   // klip her seferinde yeniden kurulur
    koseStilKur();
    let e = kap.querySelector(':scope > .bh-yer');
    if (!e || e.dataset.bhK !== k || e.dataset.ag !== (esAltin() ? '1' : '')) {
      if (e) e.remove();
      e = document.createElement('div'); e.className = 'bh-yer'; e.dataset.ag = esAltin() ? '1' : '';
      e.style.height = Math.round(boy * KLIP_DOLU * oran(k)) + 'px';
      const i = new Image(); i.alt = ''; i.draggable = false; i.src = taban(k); e.appendChild(i); kap.appendChild(e);
      kur(e, k, { boy: true, bekle: true, altin: esAltin() });
    }
    oyna(e, KLIP_HAREKET[klip] || klip);
    return e;
  }
  return { YURU_KLIP, kok, kur, degistir, ayna, yuru, oyna, resim, pozVar, POZ, stil, eslikci, esTepki, esYerinde, esAltin, altinYenile, ALTIN_FILTRE, ALTIN_PARLA, altinResim,
    ALTIN_POZ, altinPozVar, altinPozResim, altinPozBozuk };
})();
