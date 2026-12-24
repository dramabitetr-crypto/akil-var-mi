/* Akıl Var Mı? – ses ve müzik (tamamı kodla üretilir, telifsiz) */
window.Ses = (function () {
  "use strict";
  let AC = null, ana = null, muzikG = null, ayar = () => ({ ses: true, muzik: true }), sonraki = 0, vurus = 0, saat = null, sus = false;
  function hazirla() {
    try {
      if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); const s = AC.createDynamicsCompressor(); ana = AC.createGain(); ana.gain.value = 0.9; ana.connect(s); s.connect(AC.destination); muzikG = AC.createGain(); muzikG.gain.value = 0.0001; muzikG.connect(ana); }
      if (AC.state === "suspended" && !sus) AC.resume();
      if (!saat) saat = setInterval(muzikTik, 90);
    } catch (e) {}
  }
  function nota(f, b, s, tip, v, f2, hedef, atak) {
    const t = AC.currentTime + b, o = AC.createOscillator(), g = AC.createGain(); o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + s);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (atak || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, t + s); o.connect(g); g.connect(hedef || ana); o.start(t); o.stop(t + s + 0.03);
  }
  let gur = null;
  function hisirti(b, s, v, f1, f2, tip, hedef) { if (!gur) { gur = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = AC.currentTime + b, k = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); k.buffer = gur; f.type = tip || "bandpass"; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + s); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + s); k.connect(f); f.connect(g); g.connect(hedef || ana); k.start(t, Math.random() * 0.5); k.stop(t + s + 0.02); }
  const S = {
    dokun: () => nota(620, 0, 0.07, "sine", 0.16, 880),
    tut: () => nota(380, 0, 0.08, "triangle", 0.13, 640),
    birak: () => nota(520, 0, 0.09, "triangle", 0.11, 300),
    dogru: () => { [659, 880, 1175].forEach((f, i) => nota(f, i * 0.07, 0.2, "triangle", 0.17)); hisirti(0.08, 0.3, 0.035, 5000, 9000, "highpass"); },
    yanlis: () => { nota(233, 0, 0.16, "square", 0.07, 180); nota(175, 0.15, 0.3, "square", 0.07, 110); },
    kalp: () => { nota(330, 0, 0.14, "triangle", 0.16, 220); nota(247, 0.13, 0.26, "triangle", 0.16, 120); },
    kazan: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => { nota(f, i * 0.09, 0.34, "triangle", 0.2); nota(f / 2, i * 0.09, 0.3, "sine", 0.12); }); hisirti(0.35, 0.5, 0.05, 5000, 9000, "highpass"); },
    kaybet: () => [392, 349, 311, 262].forEach((f, i) => nota(f, i * 0.16, 0.28, "triangle", 0.17)),
    yildiz: (i) => { const f = [784, 988, 1319][i] || 784; nota(f, 0, 0.35, "triangle", 0.2); nota(f * 2, 0, 0.22, "sine", 0.07); },
    jeton: () => { nota(1319, 0, 0.07, "square", 0.05); nota(1760, 0.07, 0.2, "square", 0.05); },
    fikir: () => { [1047, 1319, 1568].forEach((f, i) => nota(f, i * 0.06, 0.3, "sine", 0.12)); },
    sandik: () => { hisirti(0, 0.25, 0.12, 400, 1600); [523, 784, 1047, 1568].forEach((f, i) => nota(f, 0.2 + i * 0.08, 0.4, "triangle", 0.18)); }
  };
  // Muzip, parmak ucunda yürüyen bir fon müziği: kesik bas + zilofon ezgisi
  const BAS = [0, null, 7, null, 3, null, 7, null, 0, null, 7, null, 3, null, 2, null, -4, null, 3, null, 0, null, 3, null, -5, null, 2, null, -1, null, 2, null];
  const EZGI = [12, null, null, 15, null, 14, 12, null, null, 7, null, 10, null, null, null, null, 8, null, null, 12, null, 10, 8, null, null, 7, null, 5, null, 7, null, null];
  const EZGI2 = [null, null, 19, null, 18, null, 19, null, 15, null, 12, null, null, null, 14, 15, 17, null, 15, null, 12, null, 8, null, 11, null, 14, null, 12, null, null, null];
  function muzikTik() {
    if (!AC || AC.state !== "running") return; const ac = ayar().muzik && !sus; muzikG.gain.setTargetAtTime(ac ? 0.5 : 0.0001, AC.currentTime, 0.25); if (!ac) { sonraki = 0; return; }
    const v = 60 / 104 / 2; if (sonraki < AC.currentTime) sonraki = AC.currentTime + 0.06;
    while (sonraki < AC.currentTime + 0.3) {
      const b = sonraki - AC.currentTime + (vurus % 2 ? v * 0.12 : 0), i = vurus % 32, tur = Math.floor(vurus / 32) % 4, hz = (y) => 261.6 * Math.pow(2, y / 12), n = BAS[i], e = (tur === 2 ? EZGI2 : EZGI)[i];
      if (n !== null) { nota(hz(n - 12), b, 0.2, "triangle", 0.2, 0, muzikG); nota(hz(n - 24), b, 0.16, "sine", 0.12, 0, muzikG); }
      if (i % 4 === 2) hisirti(b, 0.05, 0.03, 7000, 9000, "highpass", muzikG);
      if (e !== null && tur !== 3) { nota(hz(e), b, 0.26, "sine", 0.13, 0, muzikG); nota(hz(e) * 4, b, 0.07, "sine", 0.028, 0, muzikG); }
      vurus++; sonraki += v;
    }
  }
  return { hazirla, ayarla: (f) => (ayar = f), sustur(b) { sus = b; if (!AC) return; if (b) AC.suspend(); else AC.resume(); }, cal(ad, x) { if (!ayar().ses || sus) return; hazirla(); if (!AC) return; try { S[ad](x); } catch (e) {} } };
})();
