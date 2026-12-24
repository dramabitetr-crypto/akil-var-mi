/* Akıl Var Mı? – maskot (kodla çizilmiş sevimli beyin)
   Maskot.koy(eleman) çizimi yerleştirir; Maskot.hal("mutlu") yüz ifadesini değiştirir.
   Haller: normal, mutlu, dusun, sasir, uzgun, kutla */
window.Maskot = (function () {
  "use strict";
  const GOVDE = "M100 28 C92 16 74 14 64 24 C50 18 34 26 33 41 C19 45 12 60 18 73 C8 84 10 102 23 109 C23 125 38 136 53 131 C61 143 82 145 93 135 C97 138 103 138 107 135 C118 145 139 143 147 131 C162 136 177 125 177 109 C190 102 192 84 182 73 C188 60 181 45 167 41 C166 26 150 18 136 24 C126 14 108 16 100 28 Z";
  const KIVRIM = "M100 30 C97 42 104 48 100 60 M64 25 C66 34 74 36 80 32 M33 42 C38 50 50 48 52 41 M52 41 C56 52 70 54 74 46 M136 25 C134 34 126 36 120 32 M167 42 C162 50 150 48 148 41 M148 41 C144 52 130 54 126 46 M19 73 C28 78 34 74 36 67 M181 73 C172 78 166 74 164 67 M23 108 C30 106 36 110 37 116 M177 108 C170 106 164 110 163 116 M53 130 C54 124 60 122 65 125 M147 130 C146 124 140 122 135 125";
  const goz = (x) => `<g class="goz" style="transform-origin:${x}px 86px"><ellipse cx="${x}" cy="86" rx="20" ry="23" fill="#fff" stroke="#7a2350" stroke-width="3.5"/><g class="bebek"><circle cx="${x}" cy="89" r="11.5" fill="#2b2140"/><circle cx="${x + 4}" cy="84" r="4.3" fill="#fff"/><circle cx="${x - 4}" cy="93" r="2" fill="#fff" opacity=".8"/></g></g>`;
  const SVG = `<svg class="maskot" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="mkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb8d2"/><stop offset=".55" stop-color="#ff8db4"/><stop offset="1" stop-color="#f4689a"/></linearGradient><linearGradient id="mkA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffc21f"/></linearGradient></defs>
<ellipse class="golge" cx="100" cy="192" rx="52" ry="6" fill="#2b2140" opacity=".18"/>
<g class="bacak" fill="none" stroke="#7a2350" stroke-width="8" stroke-linecap="round"><path d="M82 138 V174"/><path d="M118 138 V174"/></g>
<path d="M60 184 q0 -14 15 -14 h9 q6 0 6 7 v9 H64 q-4 0 -4 -2 Z M140 184 q0 -14 -15 -14 h-9 q-6 0 -6 7 v9 h26 q4 0 4 -2 Z" fill="#6c3cff" stroke="#3d1fa8" stroke-width="3"/><path d="M60 185 h30 M110 185 h30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<g class="gvd">
<g class="kolSol"><path d="M26 104 Q6 116 10 138" fill="none" stroke="#7a2350" stroke-width="8" stroke-linecap="round"/><circle cx="10" cy="140" r="9" fill="#fff" stroke="#7a2350" stroke-width="3.5"/></g>
<g class="kolSag"><path d="M174 104 Q194 116 190 138" fill="none" stroke="#7a2350" stroke-width="8" stroke-linecap="round"/><circle cx="190" cy="140" r="9" fill="#fff" stroke="#7a2350" stroke-width="3.5"/></g>
<path d="${GOVDE}" fill="url(#mkG)" stroke="#7a2350" stroke-width="5" stroke-linejoin="round"/>
<path d="M42 38 C48 30 56 28 62 32 M26 62 C26 56 30 52 35 50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
<path d="${KIVRIM}" fill="none" stroke="#c93d78" stroke-width="4.5" stroke-linecap="round"/>
<ellipse cx="42" cy="104" rx="10" ry="6.5" fill="#ff5a8f" opacity=".55"/><ellipse cx="158" cy="104" rx="10" ry="6.5" fill="#ff5a8f" opacity=".55"/>
${goz(74)}${goz(126)}
<g class="kasN" fill="none" stroke="#7a2350" stroke-width="5.5" stroke-linecap="round"><path class="k1" d="M58 58 Q70 51 84 57"/><path class="k2" d="M116 57 Q130 51 142 58"/></g>
<g class="agiz" fill="none" stroke="#7a2350" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<path class="a-normal" d="M88 114 Q100 124 112 114"/>
<g class="a-mutlu"><path d="M82 111 H118 Q116 131 100 131 Q84 131 82 111 Z" fill="#7a2350"/><path d="M91 126 Q100 118 109 126 Q105 130 100 130 Q95 130 91 126 Z" fill="#ff6b8b" stroke="none"/></g>
<path class="a-dusun" d="M92 119 Q100 113 112 117"/>
<ellipse class="a-sasir" cx="100" cy="120" rx="8" ry="10" fill="#7a2350"/>
<path class="a-uzgun" d="M86 123 Q100 110 114 123"/></g>
<g class="ampul"><path d="M100 -20 a15 15 0 0 1 9 27 v6 h-18 v-6 a15 15 0 0 1 9 -27 Z" fill="url(#mkA)" stroke="#7a2350" stroke-width="3.5"/><path d="M94 18 h12" stroke="#7a2350" stroke-width="4" stroke-linecap="round"/><path d="M72 -10 l-9 -5 M128 -10 l9 -5 M100 -29 v-9" stroke="#ffc21f" stroke-width="5" stroke-linecap="round"/></g>
<g class="ter"><path d="M166 34 q9 13 0 18 q-9 -5 0 -18 Z" fill="#8fdcff" stroke="#3b9fd6" stroke-width="2.5"/></g>
</g></svg>`;
  const stil = document.createElement("style");
  stil.textContent = `
.maskot{display:block;overflow:visible;width:100%;height:100%}
.maskot .gvd{transform-origin:100px 150px;animation:mkNefes 2.6s ease-in-out infinite}
@keyframes mkNefes{50%{transform:translateY(-3px) scale(1.015,.985)}}
.maskot .goz{animation:mkKirp 4.6s infinite}
@keyframes mkKirp{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}
.maskot .bebek{transition:transform .25s}
.maskot .kasN path{transition:transform .2s;transform-box:fill-box;transform-origin:center}
.maskot .kolSol,.maskot .kolSag{transition:transform .25s;transform-box:view-box}
.maskot .kolSol{transform-origin:26px 104px}.maskot .kolSag{transform-origin:174px 104px}
.maskot .agiz>*{display:none}.maskot .ampul,.maskot .ter{opacity:0;transition:opacity .2s}
.maskot .a-normal{display:inline}
.h-mutlu .a-normal,.h-dusun .a-normal,.h-sasir .a-normal,.h-uzgun .a-normal,.h-kutla .a-normal{display:none}
.h-mutlu .a-mutlu,.h-kutla .a-mutlu,.h-dusun .a-dusun,.h-sasir .a-sasir,.h-uzgun .a-uzgun{display:inline}
.h-mutlu .kasN path,.h-kutla .kasN path{transform:translateY(-5px)}
.h-dusun .bebek{transform:translate(3px,-9px)}.h-dusun .k1{transform:translateY(-7px)}.h-dusun .k2{transform:translateY(3px) rotate(8deg)}.h-dusun .ampul{opacity:1}.h-dusun .kolSag{transform:rotate(-118deg)}
.h-sasir .kasN path{transform:translateY(-11px)}.h-sasir .bebek{transform:scale(.62);transform-origin:center;transform-box:fill-box}.h-sasir .ter{opacity:1}.h-sasir .kolSol{transform:rotate(60deg)}.h-sasir .kolSag{transform:rotate(-60deg)}
.h-uzgun .k1{transform:rotate(-20deg) translateY(2px)}.h-uzgun .k2{transform:rotate(20deg) translateY(2px)}.h-uzgun .bebek{transform:translateY(5px)}
.h-kutla .kolSol{transform:rotate(128deg)}.h-kutla .kolSag{transform:rotate(-128deg)}.h-kutla .gvd{animation:mkZipla .5s ease-in-out infinite}
.h-mutlu .kolSag{transform:rotate(-112deg)}
@keyframes mkZipla{50%{transform:translateY(-15px)}}`;
  document.head.appendChild(stil);
  let zam = 0; const yerler = [];
  function hal(ad, sure, el) { (el ? [el] : yerler).forEach((y) => { y.className = y.className.replace(/\s*h-\w+/g, "") + (ad && ad !== "normal" ? " h-" + ad : ""); }); clearTimeout(zam); if (sure) zam = setTimeout(() => hal("normal", 0, el), sure); }
  return { SVG, koy(el, h) { el.innerHTML = SVG.replace(/mkG|mkA/g, (m) => m + yerler.length); yerler.push(el); if (h) el.className += " h-" + h; return el; }, hal };
})();
