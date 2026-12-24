/* Akıl Var Mı? – bölüm arka planları (hepsi kodla çizilir, resim dosyası yok)
   Her bölümün bir teması var (TEMA listesi, bölüm sırasıyla). Renkler bölümün kendi renginden türetilir;
   böylece aynı mutfak her bölümde başka görünür. Çizimler bilerek soluk: eşyalar öne çıksın. */
window.Sahne = (function () {
  "use strict";
  const TEMA = ("mutfak sokak oda bahce deniz mutfak salon parti apartman okul yagmur pazar bahce oda mutfak kar mutfak sokak deniz firin apartman gece bahce lokanta yagmur mutfak gece tarla mutfak sokak " +
    "lokanta sokak koy oda koy salon kar parti bahce mutfak salon oda avlu bahce mutfak oda dag salon deniz parti deniz salon oda meydan avlu mutfak bodrum pazar mutfak nehir parti bahce parti kar yol mutfak salon banyo " +
    "mutfak mutfak mutfak apartman salon oda mutfak sahne yol banyo banyo mutfak sokak dukkan soba okul lokanta mutfak salon koy kar dukkan bahce lokanta gece salon koy mutfak bahce mutfak apartman soba").split(" ");

  // ---- renk yardımcıları ----
  const coz = (h) => { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const yaz = (r) => "#" + r.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const kar = (a, b, t) => { const x = coz(a), y = coz(b); return yaz(x.map((v, i) => v + (y[i] - v) * t)); };
  const ac = (a, t) => kar(a, "#ffffff", t), koyu = (a, t) => kar(a, "#2b2140", t);

  // ---- çizim yardımcıları (0–400 × 0–460) ----
  const R = (x, y, w, h, r, f, e) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e || ""}/>`;
  const C = (x, y, r, f, e) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e || ""}/>`;
  const E = (x, y, a, b, f, e) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e || ""}/>`;
  const P = (d, f, e) => `<path d="${d}" fill="${f}" ${e || ""}/>`;
  const S = (d, c, w, e) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e || ""}/>`;
  const tekrar = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const gok = (a, b) => `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${R(0, 0, 400, 460, 0, "url(#g)")}`;
  const bulut = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})">${E(0, 0, 34, 17, f)}${C(-13, -11, 16, f)}${C(11, -14, 20, f)}${E(30, 2, 18, 13, f)}</g>`;
  const agac = (x, y, s, f, g) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-6, -30, 12, 34, 4, g)}${C(0, -58, 32, f)}${C(-22, -42, 22, f)}${C(23, -44, 22, f)}${C(-8, -66, 14, ac(f, 0.22))}</g>`;
  const cam = (x, y, w, h, g1, g2, cer) => `${R(x - 7, y - 7, w + 14, h + 14, 9, cer)}${R(x, y, w, h, 4, g1)}${P(`M${x} ${y + h * 0.7} q${w * 0.3} ${-h * 0.25} ${w * 0.55} 0 t${w * 0.45} ${-h * 0.08} V${y + h} H${x} Z`, g2)}${R(x + w / 2 - 3, y, 6, h, 0, cer)}${R(x, y + h / 2 - 3, w, 6, 0, cer)}${R(x - 13, y + h + 5, w + 26, 9, 4, ac(cer, 0.3))}`;
  const cam_ = "#ffffff", yapr = "#8fce7a";
  const parke = (y, f, k) => R(0, y, 400, 460 - y, 0, f) + tekrar(6, (i) => R(0, y + 12 + i * 27 + i * i * 1.2, 400, 2, 0, k, 'opacity=".5"')) + tekrar(12, (i) => R((i * 83 + (i % 3) * 31) % 400, y + 14 + (i % 6) * 27 + (i % 6) * (i % 6) * 1.2, 2, 26, 0, k, 'opacity=".5"'));
  const karo = (y, f, k) => R(0, y, 400, 460 - y, 0, f) + tekrar(9, (i) => P(`M${200 + (i - 4) * 52} ${y} L${200 + (i - 4) * 98} 460 h3 L${202 + (i - 4) * 52} ${y} Z`, k, 'opacity=".45"')) + tekrar(4, (i) => R(0, y + 14 + i * 26 + i * i * 6, 400, 2.5, 0, k, 'opacity=".45"'));
  const supur = (y, k) => R(0, y - 9, 400, 10, 0, k);
  const tepeler = (y, f1, f2) => P(`M0 ${y + 14} Q70 ${y - 42} 150 ${y + 4} T300 ${y - 8} T400 ${y + 2} V460 H0 Z`, f1) + P(`M0 ${y + 46} Q90 ${y + 8} 200 ${y + 38} T400 ${y + 26} V460 H0 Z`, f2);
  const cicek = (x, y, f) => tekrar(5, (i) => C(x + Math.cos(i * 1.257) * 5, y + Math.sin(i * 1.257) * 5, 3.6, f)) + C(x, y, 3, "#ffd23f");

  const T = {
    mutfak(p, s) {
      const x = s % 2 ? 34 : 250;
      return R(0, 0, 400, 460, 0, p.d) + tekrar(5, (i) => R(0, 138 + i * 25, 400, 2, 0, "#fff", 'opacity=".45"')) + tekrar(11, (i) => R(18 + i * 38, 138, 2, 112, 0, "#fff", 'opacity=".45"')) +
        cam(x, 34, 112, 82, "#dff4ff", yapr, ac(p.k, 0.55)) + P(`M${x - 14} 20 h140 v16 q-14 16 -28 0 q-14 16 -28 0 q-14 16 -28 0 q-14 16 -28 0 q-14 16 -28 0 Z`, p.v) +
        tekrar(2, (i) => R((s % 2 ? 196 : 22) + i * 92, 16, 86, 86, 8, p.m) + R((s % 2 ? 204 : 30) + i * 92, 24, 70, 70, 6, ac(p.m, 0.22)) + C((s % 2 ? 260 : 86) + i * 92 - i * 44, 62, 3.5, p.k)) +
        R(0, 246, 400, 14, 0, ac(p.k, 0.32)) + R(0, 260, 400, 62, 0, p.m) + tekrar(4, (i) => R(10 + i * 98, 268, 86, 46, 6, ac(p.m, 0.2)) + R(40 + i * 98, 275, 26, 4, 2, p.k)) + karo(322, p.z, p.zk);
    },
    salon(p, s) {
      return R(0, 0, 400, 460, 0, p.d) + tekrar(14, (i) => R(i * 30 + 6, 0, 10, 300, 0, "#fff", 'opacity=".2"')) + cam(s % 2 ? 40 : 238, 40, 122, 108, "#dff2ff", yapr, ac(p.k, 0.5)) +
        P(`M${s % 2 ? 22 : 220} 24 h30 q-4 80 -18 132 h-12 Z M${s % 2 ? 180 : 378} 24 h-30 q4 80 18 132 h12 Z`, p.v, 'opacity=".85"') + R(s % 2 ? 14 : 212, 18, 174, 8, 4, p.k) +
        R(s % 2 ? 244 : 46, 46, 78, 58, 6, p.k) + R(s % 2 ? 251 : 53, 53, 64, 44, 3, "#fff6df") + P(`M${s % 2 ? 251 : 53} 97 l20 -24 l14 15 l10 -9 l20 18 Z`, yapr) + C(s % 2 ? 300 : 102, 66, 6, "#ffd23f") +
        supur(300, ac(p.d, 0.55)) + parke(300, p.z, p.zk) + E(200, 392, 158, 40, p.v, 'opacity=".5"') + E(200, 392, 128, 29, ac(p.v, 0.45), 'opacity=".6"') +
        R(s % 2 ? 340 : 22, 190, 6, 108, 3, p.k) + P(`M${s % 2 ? 320 : 2} 192 l12 -40 h22 l12 40 Z`, "#ffe9a8") + E(s % 2 ? 343 : 25, 299, 18, 5, p.k);
    },
    oda(p, s) {
      return R(0, 0, 400, 460, 0, p.d) + tekrar(18, (i) => P(`M${(i * 67 + 20) % 400} ${26 + (i * 43) % 250} l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1 Z`, "#fff", 'opacity=".32"')) +
        cam(s % 2 ? 250 : 48, 44, 104, 92, "#d9f0ff", yapr, ac(p.k, 0.55)) + R(s % 2 ? 40 : 226, 70, 130, 9, 4, ac(p.k, 0.2)) + tekrar(5, (i) => R((s % 2 ? 50 : 236) + i * 15, 70 - [34, 28, 38, 30, 34][i], 12, [34, 28, 38, 30, 34][i], 2, ["#ff8a7a", "#ffd23f", "#7cc4f2", "#8fce7a", "#b48cff"][i], 'opacity=".75"')) + C(s % 2 ? 148 : 334, 57, 13, "#ff9e5c", 'opacity=".8"') +
        supur(300, ac(p.d, 0.55)) + parke(300, p.z, p.zk) + P("M-10 300 v-66 q0 -14 14 -14 h70 q16 0 16 16 v64 Z", p.v, 'opacity=".55"') + R(-10, 262, 122, 44, 12, ac(p.v, 0.5), 'opacity=".75"') + E(230, 396, 120, 34, ac(p.v, 0.3), 'opacity=".55"');
    },
    gece(p, s) {
      const d = "#4a4380", x = s % 2 ? 60 : 226;
      return R(0, 0, 400, 460, 0, d) + tekrar(13, (i) => R(i * 32, 0, 12, 300, 0, "#fff", 'opacity=".04"')) + R(x - 7, 33, 124, 114, 9, "#8d83c9") + R(x, 40, 110, 100, 4, "#1d2352") + C(x + 80, 66, 15, "#ffeeb0") + C(x + 73, 61, 13, "#1d2352") + tekrar(7, (i) => C(x + 10 + (i * 29) % 90, 50 + (i * 17) % 78, 1.6, "#fff")) + R(x + 52, 40, 6, 100, 0, "#8d83c9") + R(x, 87, 110, 6, 0, "#8d83c9") + R(x - 13, 146, 136, 9, 4, "#a59ce0") +
        P(`M${x} 156 L${x - 60} 460 H${x + 170} L${x + 110} 156 Z`, "#fff6c9", 'opacity=".09"') + R(s % 2 ? 252 : 56, 60, 84, 62, 6, "#8d83c9") + R(s % 2 ? 259 : 63, 67, 70, 48, 3, "#6d64ab") + supur(300, "#8d83c9") + parke(300, "#3a3468", "#2a2552") + E(200, 392, 150, 38, "#6d64ab", 'opacity=".5"');
    },
    banyo(p, s) {
      return R(0, 0, 400, 460, 0, ac(p.d, 0.25)) + tekrar(9, (i) => R(0, i * 36 + 10, 400, 2, 0, p.b, 'opacity=".5"')) + tekrar(12, (i) => R(i * 36 + 8, 0, 2, 312, 0, p.b, 'opacity=".5"')) + R(0, 118, 400, 34, 0, p.v, 'opacity=".45"') +
        R(s % 2 ? 58 : 236, 30, 106, 130, 53, ac(p.k, 0.45)) + R(s % 2 ? 66 : 244, 38, 90, 114, 45, "#eefaff") + P(`M${s % 2 ? 82 : 260} 120 l44 -62 h16 l-54 76 Z`, "#fff", 'opacity=".8"') +
        R(s % 2 ? 26 : 204, 236, 170, 16, 8, "#fff") + P(`M${s % 2 ? 42 : 220} 252 h138 q-6 38 -44 38 h-50 q-38 0 -44 -38 Z`, "#f2f8fb") + S(`M${s % 2 ? 111 : 289} 236 v-22 q0 -12 12 -12 h8`, "#a9b9c6", 8) +
        R(s % 2 ? 268 : 34, 90, 92, 7, 3, "#a9b9c6") + P(`M${s % 2 ? 284 : 50} 94 h60 v66 h-60 Z`, p.v) + R(s % 2 ? 284 : 50, 142, 60, 7, 0, "#fff", 'opacity=".6"') + karo(312, ac(p.z, 0.2), p.zk);
    },
    apartman(p) {
      const k = ac(p.k, 0.3);
      return R(0, 0, 400, 460, 0, p.d) + R(0, 190, 400, 120, 0, p.b) + R(0, 184, 400, 8, 0, ac(p.k, 0.45)) + R(44, 66, 116, 242, 6, k) + R(53, 75, 98, 233, 3, p.m) + R(65, 88, 32, 86, 4, ac(p.m, 0.2)) + R(107, 88, 32, 86, 4, ac(p.m, 0.2)) + R(65, 188, 32, 104, 4, ac(p.m, 0.2)) + R(107, 188, 32, 104, 4, ac(p.m, 0.2)) + C(144, 196, 5, "#ffd23f") + C(102, 128, 4, "#fff") +
        tekrar(6, (i) => R(232 + i * 28, 280 - i * 26, 180, 30, 0, i % 2 ? ac(p.k, 0.5) : ac(p.k, 0.58))) + S("M236 222 L400 70", p.k, 7) + tekrar(6, (i) => R(240 + i * 29, 222 - i * 27, 4, 62, 0, p.k)) + E(200, 20, 34, 12, "#fff6cf") + karo(310, p.z, p.zk) + R(48, 316, 108, 20, 6, p.v, 'opacity=".7"');
    },
    okul(p, s) {
      return R(0, 0, 400, 460, 0, p.d) + R(40, 34, 240, 138, 8, "#a87b4f") + R(49, 43, 222, 120, 4, "#3f7d64") + S("M70 74 h60 M70 96 h96 M70 118 h40", "#fff", 4, 'opacity=".55"') + S("M190 132 l22 -44 l22 44 Z", "#fff", 4, 'opacity=".55"') + S("M150 74 l8 8 l14 -16", "#ffe58a", 4, 'opacity=".7"') + R(60, 166, 200, 8, 3, "#8a6038") +
        C(334, 72, 28, "#fff") + C(334, 72, 28, "none", `stroke="${p.k}" stroke-width="6"`) + S("M334 72 V54 M334 72 h12", p.k, 4) + R(306, 130, 58, 44, 5, "#fff") + R(306, 130, 58, 12, 4, "#ff8a7a") + supur(300, ac(p.d, 0.55)) + parke(300, p.z, p.zk) +
        tekrar(3, (i) => R(16 + i * 132, 352, 104, 14, 5, "#d9a566", 'opacity=".75"') + R(26 + i * 132, 366, 7, 58, 2, "#8f8fa8", 'opacity=".6"') + R(103 + i * 132, 366, 7, 58, 2, "#8f8fa8", 'opacity=".6"'));
    },
    bahce(p, s) {
      return gok(p.a, ac(p.a, 0.5)) + C(s % 2 ? 340 : 62, 58, 28, "#ffe27a") + bulut(120, 66, 1.05, "#fff") + bulut(300, 100, 0.8, "#fff") + tepeler(240, "#a9dc93", "#8fce7a") + agac(s % 2 ? 46 : 352, 270, 1.15, "#6fbb62", "#a87b4f") + agac(s % 2 ? 366 : 30, 262, 0.75, "#7fc770", "#a87b4f") +
        tekrar(14, (i) => R(i * 30 + 3, 262, 16, 52, 5, "#fff", 'opacity=".72"')) + R(0, 276, 400, 7, 0, "#fff", 'opacity=".72"') + R(0, 298, 400, 7, 0, "#fff", 'opacity=".72"') + P("M0 314 Q100 300 200 312 T400 308 V460 H0 Z", "#8fd077") + tekrar(9, (i) => cicek(24 + (i * 97) % 370, 336 + (i * 41) % 108, ["#fff", "#ffb3cf", "#ffd9f0"][i % 3]));
    },
    yagmur(p, s) {
      return gok("#9fb3c6", "#cfdbe4") + bulut(80, 60, 1.5, "#8397ab") + bulut(230, 44, 1.8, "#7689a0") + bulut(350, 78, 1.3, "#8a9db0") + tepeler(246, "#8fb58a", "#7da678") + agac(s % 2 ? 40 : 360, 280, 1.05, "#5f9a63", "#7d6349") + R(0, 312, 400, 148, 0, s % 2 ? "#7a8694" : "#86b17c") + (s % 2 ? tekrar(5, (i) => R(16 + i * 86, 384, 46, 7, 3, "#fff", 'opacity=".5"')) : "") + E(120, 418, 74, 16, "#b8d3e6", 'opacity=".75"') + E(306, 362, 52, 10, "#b8d3e6", 'opacity=".6"') +
        tekrar(34, (i) => S(`M${(i * 61) % 410} ${(i * 47) % 430} l-7 20`, "#fff", 2.4, 'opacity=".45"'));
    },
    tarla(p) {
      return gok("#cdefff", "#f1fbff") + C(332, 60, 26, "#ffe27a") + bulut(90, 58, 1, "#fff") + P("M0 210 Q90 110 190 180 T400 130 V460 H0 Z", "#7fc27a") + tekrar(6, (i) => S(`M0 ${236 + i * 15} Q100 ${150 + i * 18} 200 ${206 + i * 16} T400 ${160 + i * 20}`, "#5fae66", 7, 'opacity=".55"')) + P("M0 312 Q120 270 230 306 T400 290 V460 H0 Z", "#8fd077") + tekrar(5, (i) => S(`M0 ${346 + i * 25} Q120 ${308 + i * 25} 230 ${340 + i * 25} T400 ${324 + i * 25}`, "#6fbb62", 9, 'opacity=".5"')) + R(40, 180, 46, 34, 3, "#fff3dc") + P("M32 184 l31 -26 l31 26 Z", "#e2725b");
    },
    koy(p, s) {
      const aks = s % 2;
      return gok(aks ? "#ffc48a" : "#c9ecff", aks ? "#ffe7c2" : "#f3fbff") + C(aks ? 300 : 70, aks ? 190 : 60, aks ? 36 : 26, aks ? "#ffdf8a" : "#ffe27a") + bulut(140, 62, 1, "#fff") + bulut(320, 84, 0.8, "#fff") + tepeler(232, aks ? "#c9b56b" : "#b6d98a", aks ? "#b79f58" : "#9fcd74") +
        R(268, 196, 96, 82, 4, "#d8715e") + P("M256 200 l60 -46 l60 46 Z", "#a8483d") + R(300, 230, 34, 48, 3, "#fff1dc") + S("M300 230 l34 48 M334 230 l-34 48", "#d8715e", 4) + E(64, 292, 38, 30, "#e8c25e") + S("M34 282 h60 M32 296 h64", "#cfa444", 4) + P("M0 306 Q110 288 220 304 T400 300 V460 H0 Z", aks ? "#c4ab60" : "#a5d47c") + P("M150 460 Q170 380 236 304 h26 Q214 380 262 460 Z", "#ead3a2", 'opacity=".85"') + tekrar(9, (i) => S(`M${14 + (i * 83) % 380} ${340 + (i * 37) % 100} q-3 -10 -6 -14 M${14 + (i * 83) % 380} ${340 + (i * 37) % 100} q3 -10 6 -14`, aks ? "#94823f" : "#74ad52", 3));
    },
    kar(p, s) {
      const cam2 = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-5, -8, 10, 14, 2, "#8a6b52")}${P("M0 -96 L26 -56 H-26 Z M0 -72 L34 -28 H-34 Z M0 -44 L42 -6 H-42 Z", "#6aa389")}${P("M0 -96 L12 -78 Q0 -70 -12 -78 Z M-20 -46 Q0 -34 20 -46 L34 -28 Q0 -14 -34 -28 Z", "#fff", 'opacity=".85"')}</g>`;
      return gok("#cfe6f8", "#f3faff") + P("M0 230 L70 120 L130 200 L206 92 L300 214 L352 150 L400 206 V330 H0 Z", "#b7d1e6") + P("M70 120 L92 150 L74 160 L52 148 Z M206 92 L236 132 L210 146 L180 130 Z M352 150 L370 172 L350 182 L336 170 Z", "#fff") + cam2(46, 290, 0.95) + cam2(356, 288, 1.1) + cam2(96, 278, 0.6) + P("M0 296 Q90 262 200 290 T400 280 V460 H0 Z", "#eef6fd") + P("M0 352 Q120 322 250 350 T400 342 V460 H0 Z", "#dcebf7") + tekrar(30, (i) => C((i * 71) % 400, (i * 53) % 450, 2 + (i % 3), "#fff", 'opacity=".9"'));
    },
    deniz(p, s) {
      return gok("#a9e2ff", "#e6f8ff") + C(s % 2 ? 70 : 326, 58, 27, "#ffe27a") + bulut(200, 52, 1, "#fff") + bulut(s % 2 ? 330 : 70, 92, 0.75, "#fff") + R(0, 176, 400, 180, 0, "#5bbde8") + R(0, 176, 400, 26, 0, "#7dcdf0") + tekrar(9, (i) => S(`M${(i * 97) % 360 + 8} ${206 + (i * 31) % 96} q10 -8 20 0 t20 0`, "#fff", 3.5, 'opacity=".6"')) + P("M250 176 l18 -34 v34 Z M272 176 v-44 q26 18 26 44 Z", "#fff", 'opacity=".9"') + P("M244 180 h62 l-10 12 h-42 Z", "#d8715e") +
        (s % 2 ? P("M0 330 Q100 310 200 326 T400 318 V460 H0 Z", "#fff", 'opacity=".8"') + P("M0 340 Q100 320 200 336 T400 328 V460 H0 Z", "#f7dfa6") + tekrar(10, (i) => C(20 + (i * 77) % 370, 362 + (i * 29) % 86, 2.5, "#e0bf7c")) : R(0, 326, 400, 134, 0, "#c79a63") + tekrar(5, (i) => R(0, 326 + i * 28, 400, 3, 0, "#a87b4f", 'opacity=".7"')) + tekrar(4, (i) => R(18 + i * 118, 288, 12, 44, 4, "#a87b4f")) + S("M24 300 q59 22 118 0 t118 0 t118 0", "#f0dcb9", 5));
    },
    sokak(p, s) {
      const B = [["#ffd9b0", 88, 190], ["#f6b9b0", 76, 150], ["#c9dff5", 92, 214], ["#ffe8a8", 80, 168], ["#cfe8c2", 86, 196]]; let x = -14;
      return gok(p.a, "#f7fcff") + bulut(110, 50, 0.9, "#fff") + bulut(300, 70, 0.8, "#fff") + B.map((_, i) => { const b = B[(i + s) % 5], g = x; x += b[1] + 4; return R(g, 300 - b[2], b[1], b[2], 4, b[0]) + R(g, 300 - b[2], b[1], 9, 3, koyu(b[0], 0.18)) + tekrar(Math.floor((b[2] - 70) / 40) * 2, (k) => R(g + 14 + (k % 2) * (b[1] - 50), 318 - b[2] + Math.floor(k / 2) * 40, 22, 26, 3, "#fff", 'opacity=".8"')) + R(g + 8, 262, b[1] - 16, 38, 3, "#fff", 'opacity=".55"') + tekrar(4, (k) => R(g + 6 + k * (b[1] - 12) / 4, 252, (b[1] - 12) / 4, 13, 0, k % 2 ? "#fff" : "#ff8a7a", 'opacity=".85"')); }).join("") +
        R(0, 300, 400, 30, 0, "#dfe3ea") + tekrar(8, (i) => R(i * 54, 300, 2, 30, 0, "#c3cad6")) + R(0, 328, 400, 9, 0, "#b4bccb") + R(0, 337, 400, 123, 0, "#8f98a8") + tekrar(5, (i) => R(10 + i * 86, 394, 48, 8, 3, "#fff", 'opacity=".75"'));
    },
    yol(p) {
      return gok("#bfe6ff", "#f3fbff") + bulut(90, 58, 1, "#fff") + bulut(300, 82, 0.85, "#fff") + P("M0 250 L90 140 L160 214 L250 120 L340 220 L400 170 V320 H0 Z", "#b9cfc0") + P("M0 268 Q100 236 210 262 T400 250 V460 H0 Z", "#a9d488") + P("M120 460 L186 262 h28 L330 460 Z", "#8f98a8") + tekrar(4, (i) => P(`M${199 + i * 5} ${282 + i * 42} h${6 + i * 2} l${3 + i} ${18 + i * 5} h${-(8 + i * 3)} Z`, "#fff", 'opacity=".85"')) + tekrar(3, (i) => R(66 - i * 30, 288 + i * 54, 7 + i * 2, 30 + i * 9, 2, "#fff") + R(66 - i * 30, 294 + i * 54, 7 + i * 2, 8 + i * 2, 1, "#ff6b5e")) + R(330, 220, 8, 74, 2, "#a9b3c2") + R(304, 186, 62, 40, 6, "#4f9ae8") + S("M320 206 h28 M340 198 l9 8 l-9 8", "#fff", 5);
    },
    pazar(p, s) {
      const r = ["#ff8a7a", "#7cc4f2", "#8fce7a"];
      return gok(p.a, "#fffaf0") + R(0, 110, 400, 196, 0, ac(p.b, 0.35)) + tekrar(2, (n) => { const x = 8 + n * 200; return R(x + 6, 104, 7, 200, 2, "#a87b4f") + R(x + 171, 104, 7, 200, 2, "#a87b4f") + tekrar(6, (i) => P(`M${x + i * 31} 58 h31 v44 q-15.5 20 -31 0 Z`, i % 2 ? "#fff" : r[(n + s) % 3])) + R(x - 4, 50, 192, 12, 5, koyu(r[(n + s) % 3], 0.18)) + R(x, 236, 184, 14, 4, "#c79a63") + R(x + 6, 250, 172, 56, 3, "#dcb27c") + tekrar(4, (i) => R(x + 6, 260 + i * 12, 172, 2, 0, "#c79a63")) + tekrar(12, (i) => C(x + 16 + i * 14, 230 - (i % 2) * 6, 8, ["#ff9e5c", "#8fce7a", "#ff8a7a", "#ffd23f"][(Math.floor(i / 3) + n) % 4], 'opacity=".9"')); }) + karo(306, p.z, p.zk);
    },
    dukkan(p, s) {
      return R(0, 0, 400, 460, 0, p.d) + R(0, 0, 400, 30, 0, p.v) + tekrar(9, (i) => C(22 + i * 45, 34, 6, "#fff6cf")) + tekrar(3, (k) => R(18, 84 + k * 62, 364, 9, 3, ac(p.k, 0.25)) + tekrar(9, (i) => { const h = 22 + ((i * 7 + k * 5) % 4) * 7; return R(28 + i * 40, 84 + k * 62 - h, 26, h, 4, ["#ffb3a8", "#ffe08a", "#a9d8f5", "#c0e6ae", "#d3bdf5"][(i + k * 2) % 5], 'opacity=".8"'); })) + R(0, 268, 400, 12, 0, ac(p.k, 0.2)) + R(0, 280, 400, 48, 0, p.m) + tekrar(4, (i) => R(12 + i * 97, 288, 84, 32, 5, "#fff", 'opacity=".4"')) + karo(328, p.z, p.zk);
    },
    lokanta(p, s) {
      return R(0, 0, 400, 460, 0, p.d) + R(0, 168, 400, 134, 0, p.m) + tekrar(14, (i) => R(i * 30, 168, 2, 134, 0, p.k, 'opacity=".3"')) + R(0, 160, 400, 10, 0, ac(p.k, 0.25)) + tekrar(3, (i) => S(`M${70 + i * 130} 0 v44`, p.k, 4) + P(`M${44 + i * 130} 74 q26 -44 52 0 Z`, p.v) + E(70 + i * 130, 75, 13, 6, "#fff3b8") + P(`M${46 + i * 130} 78 h48 l26 90 h-100 Z`, "#fff6c9", 'opacity=".28"')) + R(34, 92, 64, 46, 5, "#fff") + S("M44 106 h44 M44 118 h30", p.k, 4, 'opacity=".5"') + R(300, 90, 70, 50, 5, p.k) + R(306, 96, 58, 38, 3, "#3f7d64") + parke(302, p.z, p.zk) + E(90, 356, 84, 18, "#fff", 'opacity=".55"') + R(86, 366, 9, 60, 3, p.k, 'opacity=".5"') + E(316, 372, 84, 18, "#fff", 'opacity=".55"') + R(312, 382, 9, 60, 3, p.k, 'opacity=".5"');
    },
    firin(p) {
      return R(0, 0, 400, 460, 0, "#f3cfa4") + tekrar(9, (k) => tekrar(8, (i) => R(i * 54 - (k % 2) * 27, k * 34, 50, 30, 4, (i + k) % 3 ? "#e9b98a" : "#e2ab78"))) + P("M96 306 V180 q0 -96 104 -96 t104 96 V306 Z", "#b06a48") + P("M126 306 V190 q0 -74 74 -74 t74 74 V306 Z", "#5a3230") + P("M140 306 q8 -56 34 -76 q0 28 20 34 q6 -44 32 -62 q-4 40 20 56 q14 14 14 48 Z", "#ff9a3c") + P("M168 306 q4 -34 26 -46 q4 20 18 22 q12 8 12 24 Z", "#ffe07a") + R(0, 306, 400, 14, 0, "#a87b4f") + parke(320, p.z, p.zk);
    },
    parti(p, s) {
      const r = ["#ff8a7a", "#ffd23f", "#7cc4f2", "#8fce7a", "#b48cff"];
      return R(0, 0, 400, 460, 0, p.d) + tekrar(8, (i) => P(`M200 330 L${-120 + i * 80} -20 h36 Z`, "#fff", 'opacity=".22"')) + S("M-5 26 Q100 84 200 34 T405 26", p.k, 3) + tekrar(12, (i) => { const x = 14 + i * 34, y = 28 + Math.abs(Math.sin((i + 0.6) * 0.52)) * 26; return P(`M${x - 11} ${y} h22 l-11 24 Z`, r[(i + s) % 5]); }) + tekrar(26, (i) => R((i * 59) % 396, 100 + (i * 37) % 200, 7, 7, 2, r[i % 5], `opacity=".5" transform="rotate(${i * 37} ${(i * 59) % 396} ${100 + (i * 37) % 200})"`)) +
        [[34, 170, 0], [68, 142, 2], [366, 166, 1], [334, 138, 4]].map(([x, y, c]) => S(`M${x} ${y + 26} q8 44 -4 96`, p.k, 2, 'opacity=".5"') + E(x, y, 21, 26, r[c], 'opacity=".85"') + E(x - 7, y - 9, 5, 8, "#fff", 'opacity=".6"')).join("") + supur(302, ac(p.d, 0.55)) + parke(302, p.z, p.zk) + E(200, 396, 165, 40, "#fff", 'opacity=".32"');
    },
    avlu(p) {
      const t = "#ecd3a4", k = "#dcbc86";
      return gok("#bfe6ff", "#fdf3dc") + R(0, 96, 400, 212, 0, t) + tekrar(7, (j) => tekrar(8, (i) => R(i * 54 - (j % 2) * 27, 98 + j * 30, 51, 27, 3, (i * 3 + j) % 4 ? t : k, 'opacity=".9"'))) + tekrar(3, (i) => P(`M${28 + i * 124} 308 V196 q0 -46 48 -46 t48 46 V308 Z`, "#c9a46c") + P(`M${38 + i * 124} 308 V198 q0 -38 38 -38 t38 38 V308 Z`, i === 1 ? "#8b6a48" : "#a9855a") + C(76 + i * 124, 142, 7, "#c9a46c")) + R(0, 88, 400, 12, 0, "#c9a46c") + tekrar(12, (i) => R(i * 36, 74, 18, 16, 2, "#d9b67e")) + karo(308, "#e6cd9e", "#c9a46c") + E(330, 330, 36, 10, "#8fce7a", 'opacity=".5"');
    },
    dag(p) {
      return gok("#c4e8ff", "#f3fbff") + C(70, 56, 25, "#ffe27a") + bulut(270, 60, 1, "#fff") + P("M0 240 Q80 130 190 170 T400 120 V460 H0 Z", "#a9d488") + tekrar(5, (i) => P(`M${-20 + i * 14} ${206 + i * 50} Q${70 + i * 10} ${176 + i * 50} 200 ${198 + i * 50} T420 ${176 + i * 52} V${236 + i * 52} H-20 Z`, i % 2 ? "#eef7fb" : "#fff") + E(110 + (i % 2) * 150, 222 + i * 50, 58, 9, "#9edcf2") + E(270 - (i % 2) * 180, 216 + i * 51, 40, 7, "#b4e5f6"));
    },
    meydan(p) {
      return gok("#ffe9c2", "#fff8ea") + C(330, 62, 26, "#ffdf8a") + bulut(80, 60, 0.9, "#fff") + R(0, 240, 400, 66, 0, "#eccb98") + R(112, 172, 176, 134, 4, "#f7e6c6") + P("M128 176 q0 -74 72 -78 q72 4 72 78 Z", "#9fb8c9") + S("M200 98 v-18", "#c9a46c", 4) + P("M200 62 a10 10 0 1 0 8 16 a8 8 0 1 1 -8 -16 Z", "#e0b64f") + tekrar(5, (i) => P(`M${124 + i * 32} 236 v-26 q0 -13 12 -13 t12 13 v26 Z`, "#c9a46c", 'opacity=".6"')) + P("M182 306 v-34 q0 -20 18 -20 t18 20 v34 Z", "#8b6a48") + [[64, 0], [324, 0]].map(([x]) => R(x, 120, 14, 186, 3, "#f7e6c6") + R(x - 4, 150, 22, 8, 3, "#dcbc86") + P(`M${x - 1} 122 l8 -44 l8 44 Z`, "#9fb8c9")).join("") + karo(306, "#ecd7ae", "#d2b27a");
    },
    nehir(p) {
      return gok("#c9ecff", "#f3fbff") + bulut(110, 48, 0.9, "#fff") + bulut(300, 66, 0.8, "#fff") + tepeler(96, "#b6e09a", "#9fd383") + agac(40, 158, 0.8, "#6fbb62", "#a87b4f") + agac(362, 150, 0.9, "#6fbb62", "#a87b4f") + P("M0 176 Q100 160 200 172 T400 166 V330 Q300 316 200 330 T0 324 Z", "#5bbde8") + tekrar(12, (i) => S(`M${(i * 83) % 360 + 8} ${194 + (i * 31) % 116} q10 -8 20 0 t20 0`, "#fff", 3.5, 'opacity=".55"')) + P("M0 324 Q100 338 200 328 T400 330 V460 H0 Z", "#9fd383") + tekrar(8, (i) => cicek(24 + (i * 97) % 370, 356 + (i * 41) % 90, ["#fff", "#ffb3cf"][i % 2]));
    },
    bodrum(p) {
      return R(0, 0, 400, 460, 0, ac(p.b, 0.15)) + tekrar(10, (k) => tekrar(8, (i) => R(i * 56 - (k % 2) * 28, k * 31, 52, 27, 4, "#fff", `opacity="${(i * 5 + k * 3) % 4 ? 0.12 : 0.24}"`))) + S("M0 30 H230 V90 H400", "#8f98a8", 12) + S("M0 30 H230 V90 H400", "#b4bccb", 5) + R(222, 82, 18, 16, 4, "#6f7a8c") + S("M110 0 v30", p.k, 3) + tekrar(3, (i) => R(300, 190 + i * 38, 90, 34, 4, ["#dcb27c", "#c79a63", "#dcb27c"][i]) + R(338, 190 + i * 38, 12, 34, 0, "#fff", 'opacity=".4"')) + karo(304, p.z, p.zk);
    },
    sahne(p) {
      return R(0, 0, 400, 460, 0, "#5b2f4a") + P("M40 0 h320 v300 h-320 Z", "#7a3f5e") + tekrar(3, (i) => P(`M${90 + i * 110} -10 L${20 + i * 110} 330 h140 Z`, "#fff1b8", 'opacity=".16"')) + tekrar(6, (i) => P(`M${-6 + i * 12} 0 h14 q4 150 -6 312 h-14 Z M${406 - i * 12} 0 h-14 q-4 150 6 312 h14 Z`, i % 2 ? "#c8434f" : "#d95a63")) + tekrar(8, (i) => P(`M${i * 52 - 8} 0 h52 v28 q-26 26 -52 0 Z`, i % 2 ? "#c8434f" : "#d95a63")) + parke(306, "#c79a63", "#8a6038") + E(200, 386, 150, 38, "#fff1b8", 'opacity=".3"') + tekrar(7, (i) => C(30 + i * 57, 450, 7, "#ffe58a"));
    },
    soba(p, s) {
      return R(0, 0, 400, 460, 0, "#efdcbc") + tekrar(9, (i) => R(0, i * 34, 400, 3, 0, "#d9bd90", 'opacity=".7"')) + cam(s % 2 ? 40 : 250, 44, 104, 92, "#dbeefa", "#fff", "#a87b4f") + R(s % 2 ? 236 : 36, 60, 150, 10, 3, "#a87b4f") + tekrar(5, (i) => R((s % 2 ? 246 : 46) + i * 27, 34 + (i % 2) * 6, 20, 26 - (i % 2) * 6, 5, ["#d8715e", "#e8c25e", "#8fb58a", "#9fb8c9", "#d9a566"][i])) + P(`M${s % 2 ? 250 : 50} 110 h116 v88 h-116 Z`, "#c8545a", 'opacity=".55"') + S(`M${s % 2 ? 262 : 62} 122 h92 v64 h-92 Z M${s % 2 ? 308 : 108} 130 l28 24 l-28 24 l-28 -24 Z`, "#fff1dc", 4, 'opacity=".7"') + supur(302, "#a87b4f") + parke(302, "#c99a68", "#9d7143") + E(200, 394, 150, 38, "#c8545a", 'opacity=".45"') + E(200, 394, 116, 26, "#f0dcb9", 'opacity=".5"');
    }
  };
  // Rengi bölümün kendi renklerinden türet
  function palet(bg) {
    const r = (bg || "").match(/#[0-9a-f]{6}/gi) || ["#fff1d0", "#ffd08a"]; const a = r[0], b = r[1] || r[0];
    const canli = kar(b, a, 0.35), z = kar(koyu(b, 0.12), "#d9a566", 0.38);
    return { a, b, d: canli, m: kar(ac(b, 0.12), "#c99a68", 0.3), v: kar(b, "#ff7a5c", 0.42), k: kar(koyu(b, 0.45), "#6b4a3a", 0.35), z, zk: koyu(z, 0.28) };
  }
  const bellek = new Map();
  return {
    TEMA, temalar: Object.keys(T),
    svg(i, bg, tema) { const ad = tema || TEMA[i] || "salon"; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice">${(T[ad] || T.salon)(palet(bg), i)}</svg>`; },
    arka(i, bg) { if (!bellek.has(i)) { if (bellek.size > 6) bellek.clear(); bellek.set(i, `url("data:image/svg+xml,${encodeURIComponent(this.svg(i, bg))}")`); } return bellek.get(i); }
  };
})();
