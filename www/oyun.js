/* Akıl Var Mı? – oyun: kurallar, ekranlar, ödüller
   Bölüm verisi bolumler*.js, metinler dil.js, arka planlar sahne.js, maskot maskot.js, reklam reklam.js içindedir. */
(function () {
  "use strict";
  const $ = (q) => document.querySelector(q), T = Dil.t;
  const KEY = "akilvarmi_v2", PAKET = "tv.dukkan.akilvarmi", GIZLILIK = "https://dukkantv.github.io/uygulamalar/akil-var-mi-gizlilik.html";
  const KOLAY = 25, MAXCAN = 3;                                   // 1–25 kolay, sonrası zor (3 can)
  const FIYAT = { ipucu: 25, goster: 50, gec: 75, can: 40 };      // altınla alınırsa
  const YILDIZ_ALTIN = 5, SANDIK = 5, SANDIK_ALTIN = 25;          // yıldız başına altın; kaç bölümde bir sandık; sandıktaki altın
  const VIDEO_ALTIN = 25, VIDEO_GUNDE = 5;                         // hediye penceresindeki "video izle, altın al"
  const GUNLUK = [15, 20, 25, 30, 40, 50, 100], PUAN_ISTE = [6, 21, 46];

  // ---------- bölümler ----------
  const L = [...window.LEVELS, ...(window.LEVELS_EK || [])], YEM = window.DECOYS || {}, N = L.length;
  const deg = (v, d) => (typeof v === "function" ? v(d) : v);
  // Yem eşyaları (işe yaramaz, yanıltır) en boş yerlere koyar
  L.forEach((l, i) => {
    const yem = YEM[i] || l.decoys; if (!yem) return;
    const yer = l.items.map((it) => [deg(it.x, {}), deg(it.y, {})]);
    l.items = l.items.concat(yem.map((dc, j) => {
      let iyi = null, en = -1;
      for (let y = 44; y <= 86; y += 2) for (let x = 14; x <= 86; x += 2) { let m = 99; yer.forEach(([a, b]) => { m = Math.min(m, Math.max(Math.abs(a - x) / 28, Math.abs(b - y) / 19)); }); if (m > en) { en = m; iyi = [x, y]; } }
      yer.push(iyi); return { id: "yem" + j, em: dc.em, lb: dc.lb, x: iyi[0], y: iyi[1], drag: true, yem: dc.no, look: dc.look };
    }));
  });

  // ---------- kayıt ----------
  let K = { stars: {}, coins: 40, sound: true, muzik: true, titret: true, dil: "", gec: {}, sandik: 0, gunluk: { son: "", gun: 0 }, zorBilgi: false, puan: 0 };
  try { const r = localStorage.getItem(KEY); if (r) K = Object.assign(K, JSON.parse(r)); } catch (e) {}
  const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(K)); } catch (e) {} };
  const biten = (i) => !!K.stars[i], bitenSay = () => Object.keys(K.stars).length;
  const acikMi = (i) => i === 0 || biten(i) || biten(i - 1) || !!K.gec[i - 1];
  const topYildiz = () => Object.values(K.stars).reduce((a, b) => a + b, 0);
  const siradaki = () => { let n = L.findIndex((_, i) => !biten(i) && !K.gec[i]); if (n < 0) n = L.findIndex((_, i) => !biten(i)); return n < 0 ? N - 1 : n; };
  const zorMu = (i) => i >= KOLAY;
  const titre = (m) => { if (K.titret) try { navigator.vibrate && navigator.vibrate(m); } catch (e) {} };
  Ses.ayarla(() => ({ ses: K.sound, muzik: K.muzik }));

  // ---------- küçük simgeler ----------
  const ALTIN = (b) => `<svg width="${b}" height="${b}" viewBox="0 0 24 24"><circle cx="12" cy="12.600" r="10.400" fill="#c97a06"/><circle cx="12" cy="11.400" r="10.400" fill="#ffc21f"/><circle cx="12" cy="11.400" r="7.600" fill="#ffe27a"/><path d="M12 6.400l1.500 3.100 3.400.5-2.500 2.400.6 3.400-3-1.600-3 1.600.6-3.400-2.500-2.400 3.400-.5z" fill="#f0a30a"/></svg>`;
  const YILDIZ = (b, dolu, ek) => `<svg width="${b}" height="${b}" viewBox="0 0 24 24" ${ek || ""}><path d="M12 2.300l2.900 6.100 6.700.9-4.900 4.700 1.200 6.700L12 17.500l-5.900 3.200 1.200-6.700L2.400 9.300l6.700-.9z" fill="${dolu ? "#ffc21f" : "rgba(255,255,255,.35)"}" stroke="${dolu ? "#d98908" : "rgba(43,20,90,.25)"}" stroke-width="1.500" stroke-linejoin="round"/></svg>`;
  const CIZ = (d, b, r) => `<svg width="${b || 24}" height="${b || 24}" viewBox="0 0 24 24" fill="none" stroke="${r || "#5a2fe0"}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = { geri: CIZ('<path d="M15 5l-7 7 7 7"/>'), bastan: CIZ('<path d="M5 12a7 7 0 1 0 2.300-5.200M7.300 3v4.200h4.200"/>'), ayar: '<svg width="26" height="26" viewBox="0 0 24 24"><path fill="#5a2fe0" d="M10.300 2h3.400l.5 2.700 1.700.7 2.300-1.600 2.400 2.400-1.600 2.300.7 1.700 2.700.5v3.400l-2.700.5-.7 1.700 1.600 2.300-2.400 2.400-2.300-1.600-1.700.7-.5 2.700h-3.400l-.5-2.700-1.700-.7-2.300 1.600-2.400-2.400 1.600-2.300-.7-1.700-2.700-.5v-3.400l2.700-.5.7-1.700-1.600-2.300 2.400-2.400 2.300 1.600 1.700-.7z"/><circle cx="12" cy="12" r="3.500" fill="#fff"/></svg>', film: '<svg width="25" height="25" viewBox="0 0 24 24"><rect x="2" y="4.500" width="20" height="15" rx="4" fill="#fff"/><path d="M10 8.600v6.800l5.800-3.400z" fill="#ff4d6d"/></svg>', filmK: '<svg width="15" height="15" viewBox="0 0 24 24"><rect x="1" y="3.500" width="22" height="17" rx="4" fill="#ff4d6d"/><path d="M9.600 7.800v8.400l7-4.200z" fill="#fff"/></svg>' };

  // ---------- çıkartma: emojiyi beyaz kenarlı ve gölgeli çizer ----------
  const oran = Math.min(3, window.devicePixelRatio || 1), cikB = new Map();
  function cikartma(em, boy, kenar) {
    const k = em + "|" + boy + "|" + (kenar ? 1 : 0); let c = cikB.get(k); if (c) return c;
    const pay = kenar ? 9 : 6, g = Math.ceil((boy + pay * 2) * oran), y = document.createElement("canvas"); y.width = y.height = g;
    const a = y.getContext("2d");
    if (em.startsWith("cz-")) { const r = Esyalar.al(em.slice(3)); if (r) a.drawImage(r, (g - boy * oran) / 2, (g - boy * oran) / 2, boy * oran, boy * oran); }
    else {
    const px = Math.round((boy / 1.2) * oran); a.font = `${px}px "Akil Emoji"`; a.textAlign = "left"; a.textBaseline = "alphabetic"; a.fillStyle = "#000";
    const m = a.measureText(em), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, o = Math.min(1, (boy * oran) / Math.max(w, h));
    a.setTransform(o, 0, 0, o, g / 2, g / 2); a.fillText(em, m.actualBoundingBoxLeft - w / 2, m.actualBoundingBoxAscent - h / 2);
    }
    c = document.createElement("canvas"); c.width = c.height = g; const b = c.getContext("2d");
    if (kenar) {
      const s = document.createElement("canvas"); s.width = s.height = g; const d = s.getContext("2d"), z = document.createElement("canvas"); z.width = z.height = g; const e = z.getContext("2d");
      d.drawImage(y, 0, 0); d.globalCompositeOperation = "source-in"; d.fillStyle = "#fff"; d.fillRect(0, 0, g, g);
      for (let i = 0; i < 24; i++) e.drawImage(s, Math.cos((i / 24) * 6.2832) * 3.6 * oran, Math.sin((i / 24) * 6.2832) * 3.6 * oran);
      b.shadowColor = "rgba(43,33,64,.42)"; b.shadowBlur = 5 * oran; b.shadowOffsetY = 2.5 * oran; b.drawImage(z, 0, 0); b.shadowColor = "transparent"; b.drawImage(y, 0, 0);
    } else { b.shadowColor = "rgba(43,33,64,.3)"; b.shadowBlur = 4 * oran; b.shadowOffsetY = 3 * oran; b.drawImage(y, 0, 0); }
    if (cikB.size > 160) cikB.clear(); cikB.set(k, c); return c;
  }
  function resim(em, boy, kenar) { const k = cikartma(em, boy, kenar), c = document.createElement("canvas"); c.width = k.width; c.height = k.height; c.style.width = c.style.height = k.width / oran + "px"; c.getContext("2d").drawImage(k, 0, 0); return c; }

  // ---------- parıltı, konfeti ----------
  const fx = $("#fx"), fc = fx.getContext("2d"); let par = [], fxAcik = false, fxSon = 0;
  const RENK = ["#ffd23f", "#ff6b8b", "#5ee08e", "#5ab4ff", "#b48cff", "#ff9e4a"];
  function fxBasla() { if (fxAcik) return; fxAcik = true; fx.width = innerWidth * Math.min(2, oran); fx.height = innerHeight * Math.min(2, oran); fxSon = performance.now(); requestAnimationFrame(fxKare); }
  function fxKare(t) {
    const dt = Math.min(0.05, (t - fxSon) / 1000); fxSon = t; const r = Math.min(2, oran); fc.setTransform(r, 0, 0, r, 0, 0); fc.clearRect(0, 0, innerWidth, innerHeight);
    par = par.filter((p) => (p.o -= dt) > 0 && p.y < innerHeight + 30);
    for (const p of par) { p.vy += p.g * dt; p.vx *= 1 - p.s * dt; p.vy *= 1 - p.s * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.d * dt; fc.save(); fc.globalAlpha = Math.min(1, p.o * 2.4); fc.translate(p.x, p.y); fc.rotate(p.a); fc.fillStyle = p.r; if (p.t === "y") { fc.beginPath(); for (let i = 0; i < 10; i++) { const q = (i / 10) * 6.2832 - 1.5708, u = i % 2 ? p.b * 0.45 : p.b; fc.lineTo(Math.cos(q) * u, Math.sin(q) * u); } fc.fill(); } else { fc.scale(1, Math.cos(p.a * 2.3)); fc.fillRect(-p.b / 2, -p.b / 3, p.b, p.b / 1.5); } fc.restore(); }
    if (par.length) requestAnimationFrame(fxKare); else { fxAcik = false; fc.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const rs = (a, b) => a + Math.random() * (b - a);
  function yildizPat(x, y, n) { for (let i = 0; i < (n || 14); i++) { const q = rs(0, 6.2832), v = rs(90, 260); par.push({ x, y, vx: Math.cos(q) * v, vy: Math.sin(q) * v - 60, g: 260, s: 2.2, a: rs(0, 6), d: rs(-5, 5), o: rs(0.45, 0.85), b: rs(6, 12), r: RENK[i % 6], t: "y" }); } fxBasla(); }
  function konfeti(n) { for (let i = 0; i < (n || 110); i++) { const s = i % 2; par.push({ x: s ? innerWidth + 8 : -8, y: innerHeight * rs(0.42, 0.62), vx: (s ? -1 : 1) * rs(120, 620), vy: -rs(260, 860), g: 760, s: 0.9, a: rs(0, 6), d: rs(-9, 9), o: rs(1.5, 2.9), b: rs(8, 14), r: RENK[i % 6], t: "k" }); } fxBasla(); }

  // ---------- pencereler ----------
  let pencereGeri = null;
  function pencere(baslik, ic, o) {
    o = o || {}; const p = $("#pencere"); p.innerHTML = `<div class="serit ${o.renk || ""}">${baslik}</div>${o.kapat ? '<button class="kap" id="pKap">✕</button>' : ""}<div class="govde">${ic}</div>`;
    p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; $("#perde").classList.add("acik"); pencereGeri = o.geri || (o.kapat ? pencereKapat : null);
    if (o.kapat) tus("#pKap", () => (o.geri || pencereKapat)());
  }
  const pencereAcik = () => $("#perde").classList.contains("acik");
  function pencereKapat() { $("#perde").classList.remove("acik"); $("#pencere").innerHTML = ""; pencereGeri = null; }
  function tus(q, f) { const e = typeof q === "string" ? $(q) : q; if (!e) return; e.onclick = (ev) => { Ses.hazirla(); Ses.cal("dokun"); f(ev); }; }
  let bZam = 0; function bildir(m) { const b = $("#bildiri"); b.textContent = m; b.classList.add("acik"); clearTimeout(bZam); bZam = setTimeout(() => b.classList.remove("acik"), 2600); }
  const ortu = (a) => $("#ortu").classList.toggle("acik", a);
  // Ödüllü video: yalnızca oyuncu isteyince
  function video(ver) { ortu(true); Ses.sustur(true); const son = (f) => { ortu(false); Ses.sustur(false); f(); }; window.reklamOdul(() => son(ver), () => son(() => bildir(T("videoYok")))); }
  const videoDugme = (id, yazi, renk) => (window.odulluHazir() ? `<button class="btn ${renk || "tur"}" id="${id}">${I.film}<span>${yazi}</span></button>` : "");
  function altinYaz() { const h = `${ALTIN(22)}<span>${K.coins}</span>`; ["#gAltin", "#hAltin", "#oAltin"].forEach((q) => ($(q).innerHTML = h)); const y = `${YILDIZ(21, 1)}<span>${topYildiz()}</span>`; ["#gYildiz", "#hYildiz"].forEach((q) => ($(q).innerHTML = y)); }
  function altinEkle(n) { K.coins += n; kaydet(); altinYaz(); Ses.cal("jeton"); }

  // ---------- ekranlar ----------
  let aktif = "";
  function ekran(ad) { aktif = ad; ["giris", "harita", "oyun"].forEach((e) => $("#" + e).classList.toggle("acik", e === ad)); if (ad !== "oyun") elGizle(); }
  const gunAnahtar = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const hediyeVar = () => K.gunluk.son !== gunAnahtar();
  function girisYaz() {
    altinYaz(); const n = siradaki(), b = bitenSay();
    $("#oyna").innerHTML = b >= N ? `<span>${T("tekrarOyna")}</span>` : `<span>${T("oyna")}</span><small>${T("bolumN", { n: n + 1 })}</small>`;
    $("#haritaBtn").innerHTML = `<i>🗺️</i><span>${T("bolumler")}</span>`; $("#hediyeBtn").innerHTML = `<i>🎁</i><span>${T("hediye")}</span>${hediyeVar() ? '<b class="sayac">!</b>' : ""}`; $("#digerBtn").innerHTML = `<i>🎮</i><span>${T("diger")}</span>`;
  }
  function giris() { girisYaz(); ekran("giris"); }
  function harita() {
    altinYaz(); $("#hBaslik").textContent = T("bolumler"); const b = bitenSay(), sn = b >= N ? -1 : siradaki(); $("#hCubuk").style.width = (b / N) * 100 + "%"; $("#hOzet").textContent = b >= N ? T("hepsiBitti") : T("bitenN", { a: b, b: N });
    const ikon = /(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)\s*$/u;
    $("#dugumler").innerHTML = L.map((l, i) => {
      const kilit = !acikMi(i), y = K.stars[i] || 0, ad = l.il ? "📍 " + l.il : l.title.replace(ikon, "").trim().replace(/!$/, "");
      const bas = i === 0 ? `<div class="bas"><i>🙂</i><div>${T("kolay")} (1–${KOLAY})<small>${T("kolayAlt")}</small></div></div>` : i === KOLAY ? `<div class="bas"><i>🧠</i><div>${T("zor")} (${KOLAY + 1}–${N})<small>${T("zorAlt")}</small></div></div>` : "";
      return `${bas}<button class="dugum${kilit ? " kilit" : ""}${i === sn ? " sira" : ""}" data-i="${i}"><span class="top">${kilit ? "🔒" : (l.title.match(ikon) || [0, "❓"])[1]}<b class="no">${i + 1}</b>${i === sn ? `<b class="etk">${T("sirada")}</b>` : K.gec[i] && !y ? `<b class="etk">${T("gecildi")}</b>` : ""}</span><span class="yl">${y ? [1, 2, 3].map((k) => YILDIZ(16, k <= y)).join("") : ""}</span><span class="nm">${ad}</span></button>`;
    }).join("");
    document.querySelectorAll(".dugum").forEach((d) => tus(d, () => { const i = +d.dataset.i; if (!acikMi(i)) { pencere(T("kilitli"), `<div class="pmas" id="pm"></div><p>${T("kilitliM")}</p><button class="btn" id="tm">${T("tamam")}</button>`, { kapat: true }); Maskot.koy($("#pm"), "dusun"); tus("#tm", pencereKapat); return; } bolumAc(i); }));
    ekran("harita"); const s = $(".dugum.sira"); if (s) s.scrollIntoView({ block: "center" });
  }

  // ---------- oyun ----------
  let li = 0, tur = 0, s = {}, yanlis = 0, can = MAXCAN, yardim = false, bitti = true, basarisiz = 0, sonHareket = 0, E = {}, tutulan = null;
  const sahne = $("#sahne"), bolum = () => L[li], zor = () => zorMu(li);
  let balonZ = 0;
  function soyle(m, tur, yuz, sure) {
    const z = $("#soz"), b = $("#balon"); z.textContent = m; b.className = tur || ""; z.style.fontSize = "";
    // Balonun boyu hep aynı kalır (sahne zıplamasın); uzun yazı küçülerek sığar
    const yer = b.clientHeight - 8; let f = parseFloat(getComputedStyle(z).fontSize); while (z.offsetHeight > yer && f > 10.5) { f -= 0.5; z.style.fontSize = f + "px"; }
    b.classList.add("yeni");
    Maskot.hal(yuz || "normal", sure || 0, $("#mas"));
  }
  function bolumAc(i) { basarisiz = 0; ekran("oyun"); yukle(i); }
  function yukle(i) {
    li = i; tur++; s = {}; yanlis = 0; can = MAXCAN; yardim = false; bitti = false; E = {}; tutulan = null; elGizle();
    const l = bolum(); $("#seviye").innerHTML = `<span>${i + 1}<small style="opacity:.75">/${N}</small></span>`;
    $("#baslik").innerHTML = (l.il ? `<small>📍 ${l.il}</small>` : "") + l.title; $("#hikaye").textContent = l.story; $("#kart").style.display = "";
    sahne.innerHTML = '<div id="kizar"></div><div id="elim">👆</div>'; sahne.style.backgroundImage = Sahne.arka(i, l.bg);
    altinYaz(); canYaz(); gucYaz(); soyle(zor() ? T("acilisZor") : T("acilis"));
    const no = tur; sonHareket = performance.now();
    cizimler(i).then(() => { if (no === tur) ciz(true); cizimler(i + 1); });
    if (zor() && !K.zorBilgi) { K.zorBilgi = true; kaydet(); zorPencere(); }
    if (i === 0 && !biten(0)) setTimeout(ogret, 900);
  }
  // Bölümde geçen özel çizimleri önceden yükler
  const cizimler = (i) => Esyalar.hazirla(L[i] ? [...new Set(L[i].items.map((it) => String(it.em).match(/cz-\w+/g) || []).flat())].map((a) => a.slice(3)) : []);
  function canYaz() { const e = $("#canlar"); e.style.display = zor() ? "" : "none"; e.innerHTML = [0, 1, 2].map((k) => `<span class="${k < can ? "" : "yok"}">❤️</span>`).join(""); }
  function gucYaz() {
    const f = (n) => (K.coins >= n || !window.odulluHazir() ? `<b class="fiyat">${ALTIN(13)}${n}</b>` : `<b class="fiyat">${I.filmK}</b>`);
    $("#ipucuBtn").innerHTML = `<i>💡</i><span>${T("ipucu")}</span>${zor() && !yardim ? f(FIYAT.ipucu) : ""}`;
    $("#gosterBtn").innerHTML = `<i>✨</i><span>${T("goster")}</span>${f(FIYAT.goster)}`;
    $("#sorBtn").innerHTML = `<i>💬</i><span>${T("sor")}</span>`; $("#gecBtn").innerHTML = `<i>⏭️</i><span>${T("gec")}</span>${f(FIYAT.gec)}`;
  }
  const emBoy = () => { const w = sahne.clientWidth, h = sahne.clientHeight; return Math.round(Math.max(40, Math.min(w * 0.17, h * 0.15, 112))); };
  // Eşyaları (yalnızca değişenleri) ekrana yazar
  function ciz(ilk) {
    const l = bolum(), g = l.items.filter((it) => !it.show || it.show(s)), boy = emBoy();
    for (const id in E) if (!g.some((it) => it.id === id)) { const e = E[id].el; e.classList.add("git"); setTimeout(() => e.remove(), 220); delete E[id]; }
    g.forEach((it, n) => {
      const em = deg(it.em, s), lb = String(deg(it.lb, s)); let o = E[it.id];
      if (!o) {
        const el = document.createElement("div"); el.className = "esya gel" + (it.drag ? " tut" : ""); el.dataset.id = it.id; el.innerHTML = '<div class="ic"><div class="em"></div><div class="lb"></div></div>';
        if (ilk) el.firstChild.style.animationDelay = 0.05 + n * 0.045 + "s"; sahne.appendChild(el); o = E[it.id] = { el, it, em: null, lb: null }; bagla(o);
      }
      if (o.em !== em || o.boy !== boy) { const k = o.el.querySelector(".em"); k.innerHTML = ""; k.appendChild(resim(em, boy, it.drag)); if (o.em !== null && o.em !== em) oynat(o, "patla"); o.em = em; o.boy = boy; }
      if (o.lb !== lb) { o.el.querySelector(".lb").textContent = lb; o.lb = lb; }
      o.bx = deg(it.x, s); o.by = deg(it.y, s);
    });
    const d = sahne.querySelector(".dalga"); if (d) d.remove(); const w = l.waves && l.waves(s); if (w) { const e = document.createElement("div"); e.className = "dalga"; e.textContent = "📢"; e.style.left = w.x + "%"; e.style.top = w.y + "%"; sahne.appendChild(e); }
    yerlestir();
  }
  // Üst üste binen eşyaları hafifçe iter; aynı durumda hep aynı yer çıkar
  function yerlestir() {
    const W = sahne.clientWidth, H = sahne.clientHeight, A = Object.values(E); if (!W || !A.length) return;
    A.forEach((o) => { const c = o.el.firstChild; o.w = c.offsetWidth; o.h = c.offsetHeight; o.x = (o.bx / 100) * W; o.y = (o.by / 100) * H; });
    const sikis = (o) => { o.x = Math.max(o.w / 2 + 3, Math.min(W - o.w / 2 - 3, o.x)); o.y = Math.max(o.h / 2 + 2, Math.min(H - o.h / 2 - 5, o.y)); };
    A.forEach(sikis);
    for (let t = 0; t < 140; t++) {
      let oyn = false;
      for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) {
        const a = A[i], b = A[j], dx = b.x - a.x, dy = b.y - a.y, ox = (a.w + b.w) / 2 + 3 - Math.abs(dx), oy = (a.h + b.h) / 2 + 1 - Math.abs(dy);
        if (ox > 0 && oy > 0) { oyn = true; if (ox * 0.85 < oy) { const k = (ox / 2) * 0.55 * (dx < 0 || (dx === 0 && i % 2) ? -1 : 1); a.x -= k; b.x += k; } else { const k = (oy / 2) * 0.55 * (dy < 0 ? -1 : 1); a.y -= k; b.y += k; } }
      }
      A.forEach(sikis); if (!oyn) break;
    }
    A.forEach((o) => { if (tutulan !== o) o.el.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) translate(-50%,-50%)`; });
  }
  function oynat(o, ad) { o.el.classList.remove("gel", "patla", "hayir"); void o.el.offsetWidth; o.el.classList.add(ad); setTimeout(() => o.el.classList.remove(ad), 460); }
  const merkez = (o) => { const r = sahne.getBoundingClientRect(); return [r.left + 5 + o.x, r.top + 5 + o.y]; };

  // ---------- sürükle bırak ----------
  function bagla(o) {
    let sx = 0, sy = 0, oynadi = false, basili = false, hedef = null; const el = o.el;
    const bosalt = () => { if (hedef) hedef.el.classList.remove("hedef"); hedef = null; };
    const birak = () => { el.classList.remove("surukle"); tutulan = null; el.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) translate(-50%,-50%)`; };
    el.addEventListener("pointerdown", (e) => { if (bitti || tutulan || basili) return; basili = true; oynadi = false; sx = e.clientX; sy = e.clientY; sonHareket = performance.now(); Ses.hazirla(); try { el.setPointerCapture(e.pointerId); } catch (_) {} });
    el.addEventListener("pointermove", (e) => {
      if (!basili || !o.it.drag || bitti) return; const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!oynadi && Math.hypot(dx, dy) > 7) { oynadi = true; tutulan = o; el.classList.remove("gel"); el.classList.add("surukle"); Ses.cal("tut"); titre(8); elGizle(); }
      if (oynadi) { el.style.transform = `translate(${(o.x + dx).toFixed(1)}px,${(o.y + dy).toFixed(1)}px) translate(-50%,-50%)`; const h = altinda(e.clientX, e.clientY, o, dx, dy); if (h !== hedef) { bosalt(); hedef = h; if (h) h.el.classList.add("hedef"); } }
    });
    const bit = (e) => {
      if (!basili) return; basili = false; sonHareket = performance.now();
      if (!oynadi) { bak(o); return; }
      const h = altinda(e.clientX, e.clientY, o, e.clientX - sx, e.clientY - sy); bosalt(); birak(); if (h) dene(o.it.id, h.it.id); else Ses.cal("birak");
    };
    el.addEventListener("pointerup", bit); el.addEventListener("pointercancel", () => { if (!basili) return; basili = false; bosalt(); birak(); });
  }
  // Parmağın (olmazsa eşyanın) altındaki en yakın eşya
  function altinda(cx, cy, o, dx, dy) {
    const r = sahne.getBoundingClientRect(); let iyi = null, en = 1e9;
    for (const [px, py, pay] of [[cx - r.left - 5, cy - r.top - 5, 6], [o.x + dx, o.y + dy, 0]]) {
      for (const k in E) { const t = E[k]; if (t === o) continue; const a = Math.abs(px - t.x), b = Math.abs(py - t.y); if (a <= t.w / 2 + pay && b <= t.h / 2 + pay) { const m = Math.hypot(a, b); if (m < en) { en = m; iyi = t; } } }
      if (iyi) return iyi;
    }
    return null;
  }
  function bak(o) { Ses.cal("dokun"); oynat(o, "patla"); soyle("🔍 " + deg(o.it.look, s), "", "normal"); }

  // ---------- hamle ----------
  function dene(d, t) {
    if (bitti) return; const l = bolum(), a = l.items.find((i) => i.id === d), b = l.items.find((i) => i.id === t); let r;
    if (a && a.yem) r = { msg: a.yem }; else if (b && b.yem) r = { msg: T("yemSoz") };
    else { const once = JSON.stringify(s); r = l.combine(d, t, s); if (r && r.type === "progress" && JSON.stringify(s) === once) r = { type: "info", msg: r.msg }; }
    const he = E[t];
    if (r && r.type === "info") { Ses.cal("dokun"); ciz(); soyle(r.msg, "", "dusun", 1800); return; }
    if (r && (r.type === "win" || r.type === "progress")) {
      if (he) { const [x, y] = merkez(he); yildizPat(x, y, r.type === "win" ? 26 : 14); } Ses.cal("dogru"); titre(18); ciz(); const hh = E[r.flash] || E[t]; if (hh) oynat(hh, "patla");
      soyle(r.msg, "iyi", r.type === "win" ? "kutla" : "mutlu", r.type === "win" ? 0 : 1900); if (r.type === "win") { bitti = true; const no = tur; setTimeout(() => { if (no === tur) kazan(); }, 1150); } return;
    }
    // yanlış hamle
    yanlis++; ciz(); Ses.cal("yanlis"); titre([35, 40, 35]); if (he) oynat(E[t] || he, "hayir"); const S = T("olmadi"); soyle(r ? r.msg : S[Math.floor(Math.random() * S.length)], "kotu", zor() ? "sasir" : "uzgun", 2200);
    sahne.classList.remove("salla"); void sahne.offsetWidth; sahne.classList.add("salla");
    if (zor()) { can--; canYaz(); Ses.cal("kalp"); const c = $("#canlar"); c.classList.remove("vur"); void c.offsetWidth; c.classList.add("vur"); const k = $("#kizar"); k.classList.add("v"); setTimeout(() => k.classList.remove("v"), 120); if (can <= 0) { bitti = true; basarisiz++; const no = tur; setTimeout(() => { if (no === tur) kaybet(); }, 1250); } }
    else if (yanlis === 3) $("#ipucuBtn").classList.add("iste");
  }

  // ---------- çözücü: şu anki durumdan sıradaki doğru hamle ----------
  const anahtar = (o) => Object.keys(o).filter((k) => o[k]).sort().map((k) => k + JSON.stringify(o[k])).join("&");
  function sonrakiHamle(l, bas) {
    const q = [[JSON.stringify(bas), null]], gor = new Set([anahtar(bas)]);
    for (let n = 0; n < q.length && n < 5000; n++) {
      const [a, ilk] = q[n], s0 = JSON.parse(a), G = l.items.filter((i) => !i.yem && (!i.show || i.show(s0)));
      for (const d of G) if (d.drag) for (const t of G) if (t !== d) { const x = JSON.parse(a), r = l.combine(d.id, t.id, x), h = ilk || [d.id, t.id]; if (r && r.type === "win") return h; const k = anahtar(x); if (!gor.has(k)) { gor.add(k); q.push([JSON.stringify(x), h]); } }
    }
    return null;
  }

  // ---------- gösteren el ----------
  let elNo = 0;
  function elGizle() { elNo++; const e = $("#elim"); if (e) e.style.display = "none"; }
  function elGoster(a, b, son) {
    const no = ++elNo, e = $("#elim"), x = E[a], y = E[b]; if (!e || !x || !y) return; const t0 = performance.now(), sure = 1150; e.style.display = "block"; let tas = null;
    if (son) { tas = x; tutulan = x; x.el.classList.remove("gel"); x.el.classList.add("surukle"); }
    (function kare(t) {
      if (no !== elNo) return; const g = (t - t0) / sure, k = Math.max(0, Math.min(1, son ? g : (g % 1.7) / 1.05 - 0.12)), u = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, px = x.x + (y.x - x.x) * u, py = x.y + (y.y - x.y) * u;
      e.style.transform = `translate(${px - 14}px,${py + 2}px) scale(${son || (k > 0.02 && k < 0.99) ? 0.9 : 1})`;
      if (tas) tas.el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%)`;
      if (son && g >= 1) { e.style.display = "none"; elNo++; tas.el.classList.remove("surukle"); tutulan = null; tas.el.style.transform = `translate(${tas.x.toFixed(1)}px,${tas.y.toFixed(1)}px) translate(-50%,-50%)`; son(); return; }
      requestAnimationFrame(kare);
    })(t0);
  }
  function ogret() { if (li !== 0 || bitti || aktif !== "oyun" || pencereAcik() || Object.keys(s).length || yanlis) return; const h = sonrakiHamle(bolum(), s); if (h) elGoster(h[0], h[1]); }

  // ---------- yardımlar ----------
  // Altın ya da video ile alınan yardım penceresi
  function satinAl(o) {
    const yeter = K.coins >= o.fiyat, v = window.odulluHazir(), vazgec = o.vazgec || pencereKapat;
    pencere(o.baslik, `<div class="pmas" id="pm"></div><p>${o.metin}</p>${!yeter && !v ? `<p><b>${T("altinYok", { a: K.coins, b: o.fiyat })}</b></p>` : ""}${videoDugme("sV", T("izle"))}${yeter ? `<button class="btn" id="sA">${ALTIN(25)}<span>${T("altinla", { n: o.fiyat })}</span></button>` : ""}${!yeter && !v ? `<button class="btn" id="sT">${T("tamam")}</button>` : ""}`, { kapat: true, renk: o.renk, geri: vazgec });
    Maskot.koy($("#pm"), o.yuz || "dusun"); tus("#sT", vazgec);
    tus("#sA", () => { pencereKapat(); K.coins -= o.fiyat; kaydet(); altinYaz(); Ses.cal("jeton"); o.ver(); }); tus("#sV", () => video(() => { pencereKapat(); o.ver(); }));
  }
  function ipucuVer() { soyle("💡 " + bolum().hint, "fikir", "dusun"); Ses.cal("fikir"); gucYaz(); }
  function ipucu() {
    if (bitti) return; $("#ipucuBtn").classList.remove("iste"); if (!zor() || yardim) { ipucuVer(); return; }
    satinAl({ baslik: T("ipucuB"), metin: `${T("ipucuM")}<br><small>${T("yildizUyari")}</small>`, fiyat: FIYAT.ipucu, renk: "sar", ver() { yardim = true; ipucuVer(); } });
  }
  function yaptir() {
    if (bitti || tutulan) return;
    satinAl({ baslik: T("gosterB"), metin: `${T("gosterM")}${zor() ? `<br><small>${T("yildizUyari")}</small>` : ""}`, fiyat: FIYAT.goster, yuz: "kutla", ver() {
      let h = sonrakiHamle(bolum(), s), bastan = false; if (!h) { bastan = true; const c = can; yukle(li); can = c; canYaz(); h = sonrakiHamle(bolum(), s); }
      yardim = true; gucYaz(); const no = li; setTimeout(() => { if (no !== li || bitti || !E[h[0]] || !E[h[1]]) return; if (bastan) soyle(T("cikmaz"), "fikir", "dusun"); elGoster(h[0], h[1], () => dene(h[0], h[1])); }, bastan ? 900 : 250);
    } });
  }
  function gecis(vazgec) { satinAl({ baslik: T("gecB"), metin: T("gecM"), fiyat: FIYAT.gec, yuz: "sasir", renk: "sar", ver: gecYap, vazgec }); }
  function gecYap() { bitti = true; if (!biten(li)) K.gec[li] = 1; kaydet(); if (li < N - 1) bolumAc(li + 1); else harita(); }
  async function sor() {
    const l = bolum(), m = T("paylas", { b: (l.il ? l.il + " · " : "") + l.title, h: l.story }), url = "https://play.google.com/store/apps/details?id=" + PAKET, P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
    try { if (P) await P.share({ title: T("ad"), text: m, url, dialogTitle: T("paylasB") }); else if (navigator.share) await navigator.share({ title: T("ad"), text: m, url }); } catch (e) {}
  }

  // ---------- bölüm sonu ----------
  function kaybet() {
    if (!pencereAcik()) Ses.cal("kaybet"); const y = K.coins >= FIYAT.can;
    pencere(T("canB"), `<div class="pmas" id="pm"></div><p>${T("canM")}</p>${videoDugme("cV", T("canDevam"))}${y ? `<button class="btn mor" id="cA">${ALTIN(25)}<span>${T("canAltin", { n: FIYAT.can })}</span></button>` : ""}<button class="btn" id="cB">${T("bastan")}</button>${basarisiz > 1 ? `<button class="btn beyaz" id="cG">⏭️ ${T("gecB").replace(/\s*⏭️/, "")}</button>` : `<button class="btn beyaz" id="cH">${T("haritaya")}</button>`}`, { renk: "kir", geri: harita2 });
    Maskot.koy($("#pm"), "uzgun"); const devam = () => { pencereKapat(); can = 1; bitti = false; canYaz(); Ses.cal("dogru"); soyle(T("acilisZor").replace(/^[^:]*:[^!]*!\s*/, ""), "", "mutlu", 1500); };
    tus("#cV", () => video(devam)); tus("#cA", () => { K.coins -= FIYAT.can; kaydet(); altinYaz(); devam(); }); tus("#cB", () => { pencereKapat(); yukle(li); }); tus("#cH", harita2); tus("#cG", () => gecis(kaybet));
  }
  const harita2 = () => { pencereKapat(); harita(); };
  function kazan() {
    const y = Math.min(zor() ? (yanlis === 0 ? 3 : yanlis === 1 ? 2 : 1) : yanlis <= 1 ? 3 : yanlis <= 3 ? 2 : 1, yardim && zor() ? 2 : 3), onceki = K.stars[li] || 0, ilk = !onceki, altin = Math.max(0, y - onceki) * YILDIZ_ALTIN;
    K.stars[li] = Math.max(onceki, y); delete K.gec[li]; K.coins += altin; if (ilk) K.sandik = (K.sandik || 0) + 1; const sandikDolu = K.sandik >= SANDIK; kaydet(); altinYaz();
    Ses.cal("kazan"); konfeti(y === 3 ? 130 : 70); titre([20, 40, 20, 40, 50]);
    const ip = y === 3 ? "" : yardim && zor() && yanlis === 0 ? T("ipucusuz") : T("dahaAz"), oncekiSandik = Math.max(0, K.sandik - (ilk ? 1 : 0));
    pencere(T("yildiz" + y), `<div class="yildizlar">${[1, 2, 3].map((k) => YILDIZ(66, false).replace("</svg>", "") + (k <= y ? YILDIZ(24, 1).replace(/^<svg[^>]*>/, `<g class="dol" style="animation-delay:${0.15 + k * 0.22}s">`).replace("</svg>", "</g>") : "") + "</svg>").join("")}</div>
      <p>${bolum().win}${ip ? `<br><small>${ip}</small>` : ""}</p>${altin ? `<div class="odul" id="kz">${ALTIN(28)}<span>+${altin}</span></div>` : ""}
      <div class="sandik"><i>🎁</i><div class="cb"><div id="sC" style="width:${(oncekiSandik / SANDIK) * 100}%"></div></div><span>${Math.min(K.sandik, SANDIK)}/${SANDIK}</span></div>
      ${altin ? videoDugme("k2", T("ikiKat")) : ""}<button class="btn" id="kS">${li < N - 1 ? T("sonraki") : T("bitir")}</button><button class="btn beyaz" id="kH">${T("haritaya")}</button>`, { renk: "yes", geri: harita2 });
    for (let k = 1; k <= y; k++) setTimeout(() => Ses.cal("yildiz", k - 1), 150 + k * 220);
    setTimeout(() => { const c = $("#sC"); if (c) c.style.width = (Math.min(K.sandik, SANDIK) / SANDIK) * 100 + "%"; }, 60);
    const no = li, ileri = () => { const f = () => { if (no < N - 1) window.reklamGecis(() => { ortu(false); Ses.sustur(false); bolumAc(no + 1); }, no + 1); else son(); }; pencereKapat(); if (sandikDolu) sandikAc(() => { ortu(true); f(); if (no >= N - 1) ortu(false); }); else { ortu(true); f(); if (no >= N - 1) ortu(false); } };
    tus("#kS", ileri); tus("#kH", () => { pencereKapat(); if (sandikDolu) sandikAc(harita); else harita(); });
    tus("#k2", () => video(() => { altinEkle(altin); const b = $("#k2"), z = $("#kz span"); if (b) b.remove(); if (z) z.textContent = "+" + altin * 2; konfeti(50); }));
    if (y === 3 && ilk && PUAN_ISTE.includes(li)) setTimeout(() => window.yorumIste(), 1600);
  }
  function sandikAc(son) {
    K.sandik = 0; kaydet(); Ses.cal("sandik"); konfeti(90); const al = (k) => { altinEkle(SANDIK_ALTIN * k); pencereKapat(); son(); };
    pencere(T("sandikB"), `<div class="pmas" id="pm"></div><p>${T("sandikM")}</p><div class="odul">${ALTIN(28)}<span>+${SANDIK_ALTIN}</span></div>${videoDugme("s3", T("ucKat"))}<button class="btn" id="s1">${T("al")}</button>`, { renk: "sar", geri: () => al(1) });
    Maskot.koy($("#pm"), "kutla"); tus("#s1", () => al(1)); tus("#s3", () => video(() => al(3)));
  }
  function son() { konfeti(200); pencere(T("sonB"), `<div class="pmas" id="pm"></div><p>${T("sonM", { a: topYildiz(), b: N * 3 })}</p><p>${T("sonM2")}</p><button class="btn" id="tm">${T("haritaya")}</button>`, { renk: "yes", geri: harita2 }); Maskot.koy($("#pm"), "kutla"); tus("#tm", harita2); }
  function zorPencere() { pencere(T("zorB"), `<div class="pmas" id="pm"></div><ul class="liste">${T("zorM").map((m, i) => `<li><i>${["❤️", "💡", "👆"][i]}</i><span>${m}</span></li>`).join("")}</ul><button class="btn" id="tm">${T("hazirim")}</button>`, { renk: "mor", geri: pencereKapat }); Maskot.koy($("#pm"), "dusun"); tus("#tm", pencereKapat); }

  // ---------- günlük hediye ----------
  function hediye() {
    const vk = K.vid && K.vid.g === gunAnahtar() ? K.vid.n : 0, var_ = hediyeVar(), d = new Date(); d.setDate(d.getDate() - 1); const dun = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(), gun = var_ ? (K.gunluk.son === dun ? K.gunluk.gun % 7 : 0) : (K.gunluk.gun + 6) % 7;
    pencere(T("gunB"), `<p>${var_ ? T("gunM") : T("gunAldin")}</p><div class="gunler">${GUNLUK.map((a, i) => `<div class="gn${i < gun || (!var_ && i === gun) ? " al" : var_ && i === gun ? " bu" : ""}${i === 6 ? " son" : ""}">${T("gun", { n: i + 1 })}<i>${i < gun || (!var_ && i === gun) ? "✅" : i === 6 ? "🎁" : "🪙"}</i><b>${a}</b></div>`).join("")}</div>${var_ ? `${videoDugme("g2", T("gunIki"))}<button class="btn" id="g1">${T("gunAl")}</button>` : `${vk < VIDEO_GUNDE ? videoDugme("gV", T("videoAltin", { n: VIDEO_ALTIN, a: vk, b: VIDEO_GUNDE })) : ""}<button class="btn" id="tm">${T("tamam")}</button>`}`, { kapat: true, renk: "sar" });
    tus("#gV", () => video(() => { K.vid = { g: gunAnahtar(), n: vk + 1 }; altinEkle(VIDEO_ALTIN); konfeti(40); hediye(); }));
    const al = (k) => { K.gunluk = { son: gunAnahtar(), gun: gun + 1 }; altinEkle(GUNLUK[gun] * k); konfeti(70); pencereKapat(); girisYaz(); };
    tus("#tm", pencereKapat); tus("#g1", () => al(1)); tus("#g2", () => video(() => al(2)));
  }

  // ---------- ayarlar ----------
  function ayarlar() {
    const sat = (id, i, ad, a) => `<button class="ayar" id="${id}"><i>${i}</i><span>${ad}</span><b class="anah${a ? " acik" : ""}"></b></button>`;
    pencere(T("ayarlar"), `${sat("aS", "🔊", T("ses"), K.sound)}${sat("aM", "🎵", T("muzik"), K.muzik)}${sat("aT", "📳", T("titresim"), K.titret)}<div class="ayar"><i>💬</i><span>${T("dil")}</span><div class="sec">${Dil.liste.map(([k, a]) => `<button data-d="${k}" class="${k === Dil.simdi ? "secili" : ""}">${a}</button>`).join("")}</div></div>
      <button class="bag" id="aG">${T("gizlilik")}</button>${window.gizlilikSecenegi.gerekli ? `<button class="bag" id="aR">${T("reklamTercih")}</button>` : ""}<button class="bag" id="aX" style="color:var(--kirmizi)">${T("sifirla")}</button>`, { kapat: true });
    [["#aS", "sound"], ["#aM", "muzik"], ["#aT", "titret"]].forEach(([q, k]) => tus(q, () => { K[k] = !K[k]; kaydet(); $(q + " .anah").classList.toggle("acik", K[k]); if (k === "titret") titre(30); }));
    document.querySelectorAll("[data-d]").forEach((b) => tus(b, () => { if (b.dataset.d === Dil.simdi) return; K.dil = b.dataset.d; kaydet(); location.reload(); }));
    tus("#aG", () => window.open(GIZLILIK + (Dil.simdi === "tr" ? "" : "#en"), "_blank")); tus("#aR", () => window.gizlilikSecenegi.ac());
    tus("#aX", () => { pencere(T("sifirlaB"), `<div class="pmas" id="pm"></div><p>${T("sifirlaM")}</p><button class="btn kir" id="xE">${T("sifirlaE")}</button><button class="btn beyaz" id="xV">${T("vazgec")}</button>`, { renk: "kir", kapat: true, geri: ayarlar }); Maskot.koy($("#pm"), "sasir"); tus("#xV", ayarlar); tus("#xE", () => { Object.assign(K, { stars: {}, gec: {}, coins: 0, sandik: 0, zorBilgi: false }); kaydet(); pencereKapat(); giris(); }); });
  }
  function digerleri() { pencere(T("diger"), window.digerUygulamalar(PAKET), { kapat: true, renk: "mor" }); }

  // ---------- düğmeler ----------
  $("#ayarBtn").innerHTML = I.ayar; $("#evBtn").innerHTML = I.geri; $("#geriBtn").innerHTML = I.geri; $("#basBtn").innerHTML = I.bastan;
  for (const a of ["ad1", "ad2"]) { $("#" + a).textContent = T(a); $("#" + a).dataset.y = T(a); } $("#galt").textContent = T("alt"); document.title = T("ad");
  tus("#oyna", () => bolumAc(siradaki())); tus("#haritaBtn", harita); tus("#hediyeBtn", hediye); tus("#digerBtn", digerleri); tus("#ayarBtn", ayarlar); tus("#evBtn", giris); tus("#geriBtn", () => { if (!bitti) harita(); });
  tus("#basBtn", () => { if (!bitti) yukle(li); }); tus("#ipucuBtn", ipucu); tus("#gosterBtn", yaptir); tus("#sorBtn", sor); tus("#gecBtn", () => { if (!bitti) gecis(); });
  $("#perde").addEventListener("click", (e) => { if (e.target.id === "perde" && $("#pKap")) $("#pKap").click(); });
  window.addEventListener("odulluDegisti", () => { if (aktif === "oyun") gucYaz(); });
  let bz = 0; window.addEventListener("resize", () => { clearTimeout(bz); bz = setTimeout(() => { if (aktif === "oyun") ciz(); }, 60); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (aktif === "oyun") yerlestir(); }).observe(sahne);
  // Arka plandan dönünce bazı telefonlar tuvalle çizilen eşyaları siler: yeniden çiz
  let gizliAn = 0; function tazele() { if (tutulan) return; cikB.clear(); document.querySelectorAll("#gmas .fl").forEach((e) => e.remove()); sus(); if (aktif === "oyun") { E = {}; sahne.querySelectorAll(".esya").forEach((e) => e.remove()); ciz(true); } }
  document.addEventListener("visibilitychange", () => { Ses.sustur(document.hidden); if (document.hidden) gizliAn = Date.now(); else if (Date.now() - gizliAn > 800) setTimeout(tazele, 80); }); document.addEventListener("pointerdown", () => Ses.hazirla(), { once: true });
  // Uzun süre hamle yoksa maskot yardım önerir
  setInterval(() => { if (aktif === "oyun" && !bitti && !pencereAcik() && !tutulan && !document.hidden && performance.now() - sonHareket > 25000) { sonHareket = performance.now(); $("#ipucuBtn").classList.add("iste"); setTimeout(() => $("#ipucuBtn").classList.remove("iste"), 4500); Maskot.hal("dusun", 3000, $("#mas")); } }, 2000);
  // Android geri tuşu: pencere → bölümler → giriş → çıkış
  function geri() { if ($("#ortu").classList.contains("acik")) return; if (pencereAcik()) { if (pencereGeri) pencereGeri(); return; } if (aktif === "oyun") { if (!bitti) harita(); } else if (aktif === "harita") giris(); else { const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (A) A.exitApp(); } }
  try { const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (A) A.addListener("backButton", geri); } catch (e) {}

  // ---------- açılış ----------
  Maskot.koy($("#gmas")); Maskot.koy($("#mas")); $("#mas").firstChild.style.pointerEvents = "none";
  function sus() { const g = $("#gmas"); [["🫖", 2, 6, 54, 0], ["🐈", 78, 0, 56, -1.1], ["🍯", -6, 58, 48, -2], ["🧲", 86, 56, 48, -0.6]].forEach(([em, x, y, b, d]) => { const c = resim(em, b, true); c.className = "fl"; c.style.left = x + "%"; c.style.top = y + "%"; c.style.animationDelay = d + "s"; g.appendChild(c); }); }
  giris();
  const yaziHazir = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('40px "Akil Emoji"', "🫖"), document.fonts.load('800 20px "Baloo 2"', "Akıl")]), new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
  yaziHazir.then(() => { cikB.clear(); sus(); if (aktif === "oyun") { E = {}; sahne.querySelectorAll(".esya").forEach((e) => e.remove()); ciz(true); } if (hediyeVar() && bitenSay() >= 3) setTimeout(() => { if (aktif === "giris" && !pencereAcik()) hediye(); }, 700); }).catch(() => {});
  window.__akil = { L, durum: () => ({ li, s, can, yanlis, bitti, aktif, K }), dene, yukle, bolumAc, harita, giris, sonrakiHamle: () => sonrakiHamle(bolum(), s), esya: () => E, kazan, geri };
})();
