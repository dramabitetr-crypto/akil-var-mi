// Gerçek Android'de (öykünücü) oyun denemesi: açılış, dokunma, test reklamları
const { _android: android } = require('playwright'); const fs = require('fs'), { execSync } = require('child_process');
const PKG = 'tv.dukkan.akilvarmi', C = 'cikti'; fs.mkdirSync(C, { recursive: true });
const bekle = (ms) => new Promise((r) => setTimeout(r, ms)), sh = (k) => { try { return execSync('adb ' + k, { maxBuffer: 6e7 }).toString(); } catch (e) { return 'HATA ' + e.message.slice(0, 300); } };
let n = 0; const rapor = []; const yaz = (...a) => { const s = a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '); console.log(s); rapor.push(s); fs.writeFileSync(C + '/rapor.txt', rapor.join('\n')); };
const cek = async (ad) => { execSync(`adb exec-out screencap -p > ${C}/${String(++n).padStart(2, '0')}_${ad}.png`); };
const kapat = async (ad) => { // reklamı kapat: "Close"/"X" düğmesini bul, yoksa geri tuşu
  for (let i = 0; i < 14; i++) {
    const ust = sh('shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity"').trim(); if (!/AdActivity|ads/i.test(ust)) return yaz(ad, 'kapandı', i);
    sh('shell uiautomator dump /sdcard/u.xml'); const x = sh('shell cat /sdcard/u.xml'); const ds = [...x.matchAll(/<node[^>]*?(?:text|content-desc|resource-id)="([^"]*)"[^>]*?>/g)].map((m) => m[0]);
    const h = ds.find((d) => /(text|content-desc)="(Close|close|Interstitial close button|Skip|X|✕|×|Continue|Close ad|Dismiss)[^"]*"|resource-id="[^"]*(close|dismiss)[^"]*"/i.test(d) && /bounds=/.test(d));
    if (h) { const [, a, b, c, d] = h.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).map(Number); yaz(ad, 'dokun', (a + c) / 2, (b + d) / 2, h.slice(0, 160)); sh(`shell input tap ${(a + c) / 2} ${(b + d) / 2}`); } else if (i > 8) sh('shell input keyevent 4');
    await bekle(5000);
  }
  yaz(ad, 'KAPANMADI');
};
(async () => {
  const [d] = await android.devices(); yaz('cihaz', d.model(), sh('shell getprop ro.build.version.release').trim(), sh('shell wm size').trim());
  yaz('webview', (sh('shell dumpsys webviewupdate').match(/Current WebView package[^\n]*/) || [])[0] || '');
  sh('logcat -G 8M'); sh('logcat -c'); require('child_process').spawn('sh', ['-c', `adb logcat -b events -v time | grep --line-buffered -E 'am_kill|am_proc_died|am_crash|am_anr' > ${C}/olaylar.txt`], { detached: true, stdio: 'ignore' }).unref(); const t0 = Date.now(); yaz(sh(`shell am start -W -n ${PKG}/.MainActivity`).replace(/\n/g, ' ')); await bekle(9000); await cek('acilis');
  let s; for (let i = 0; i < 12 && !s; i++) { for (const x of d.webViews()) { if (x.pkg() !== PKG) continue; try { const p0 = await x.page(); for (const p of p0.context().pages()) if (/^https?:\/\/localhost/.test(p.url())) s = p; } catch (e) {} } if (!s) await bekle(2500); } if (!s) throw new Error('uygulama sayfası bulunamadı'); s.on('pageerror', (e) => yaz('SAYFA HATASI', e.message)); s.on('console', (m) => m.type() === 'error' && yaz('KONSOL', m.text().slice(0, 300)));
  const E = (f, a) => s.evaluate(f, a); sh('shell uiautomator dump /sdcard/u.xml'); const wb = (sh('shell cat /sdcard/u.xml').match(/class="android.webkit.WebView"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/) || [0, 0, 0, 0, 0]).slice(1).map(Number), webUst = wb[1]; yaz('web alanı', wb); yaz('ekran', await E(() => [innerWidth, innerHeight, devicePixelRatio, Dil.simdi, navigator.userAgent.match(/Chrome\/[\d.]+/)[0], [...document.fonts].map((f) => f.family + ':' + f.status).join(',')]));
  await bekle(12000); await cek('giris'); yaz('reklam boyu', await E(() => getComputedStyle(document.documentElement).getPropertyValue('--reklam')), 'ödüllü hazır', await E(() => odulluHazir()));
  const dokun = async (q) => { const k = await E((q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, devicePixelRatio]; }, q); if (!k) return yaz('YOK', q); sh(`shell input tap ${Math.round(k[0] * k[2])} ${Math.round(k[1] * k[2] + webUst)}`); await bekle(1200); };
  // hediye penceresi açıksa al
  if (await E(() => !!document.querySelector('#g1'))) { await dokun('#g1'); await cek('hediye'); }
  await bekle(800); await dokun('#oyna'); await bekle(1200); await cek('harita_ya_da_bolum'); yaz('durum', await E(() => [__akil.durum().aktif, __akil.durum().li]));
  for (const b of [0, 7, 20, 56, 84]) { await E((b) => __akil.bolumAc(b), b); await bekle(1500); await cek('bolum' + (b + 1)); }
  // gerçek sürükleme: 1. bölümün ilk hamlesi
  await E(() => __akil.bolumAc(0)); await bekle(1200); const h = await E(() => { const x = __akil.sonrakiHamle(); return x; }); yaz('ilk hamle', h);
  // ödüllü video
  await E(() => { __akil.durum().K.coins = 0; __akil.bolumAc(30); }); await bekle(900); for (let i = 0; i < 20 && !(await E(() => odulluHazir())); i++) await bekle(3000); yaz('ödüllü hazır', await E(() => odulluHazir()));
  await E(() => document.querySelector('#ipucuBtn').click()); await bekle(900); await cek('ipucu_penceresi'); if (await E(() => !!document.querySelector('#sV'))) { await E(() => document.querySelector('#sV').click()); await bekle(7000); await cek('odullu_reklam'); await bekle(32000); await cek('odullu_son'); await kapat('ödüllü'); await bekle(1500); await cek('odul_sonrasi'); yaz('ipucu', await E(() => document.querySelector('#soz').textContent)); }
  // tam ekran
  await E(() => { const d = Date.now; Date.now = () => d() + 200000; window.__gecti = 0; reklamGecis(() => __gecti++, 20); reklamGecis(() => __gecti++, 21); }); await bekle(6000); await cek('tam_ekran'); await bekle(6000); await kapat('tam ekran'); await bekle(1500); yaz('devam sayısı', await E(() => __gecti)); await cek('tam_ekran_sonrasi');
  // arka plana at, dön, geri tuşu
  // küçültülmüş kodda eklentiler: paylaşma, değerlendirme, "Diğer uygulamalarımız"
  const ustte = () => sh('shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity"').trim().slice(0, 170);
  sh(`shell am start -n ${PKG}/.MainActivity`); await bekle(2500);
  yaz('eklentiler', await E(() => Object.keys(Capacitor.Plugins))); 
  await E(() => { Capacitor.Plugins.Share.share({ title: 'a', text: 'deneme', url: 'https://example.com' }).then((x) => (window.__p = x)).catch((e) => (window.__p = String(e))); }); await bekle(4000); yaz('paylaşma penceresi', ustte()); await cek('paylas'); sh('shell input keyevent 4'); await bekle(2000);
  yaz('değerlendirme', await E(() => Promise.race([Capacitor.Plugins.InAppReview.requestReview().then(() => 'cevap geldi').catch((e) => 'hata: ' + (e.message || e)), new Promise((r) => setTimeout(() => r('cevap yok'), 8000))])));
  await E((p) => { const k = document.createElement('div'); k.id = 'dnm'; k.innerHTML = digerUygulamalar(p); document.body.appendChild(k); }, PKG); await bekle(500); yaz('diğer uygulamalar', await E(() => [...document.querySelectorAll('#dnm a')].map((a) => a.href))); await E(() => document.querySelector('#dnm a').click()); await bekle(5000); yaz('bağlantı açılınca', ustte()); await cek('diger_uygulama'); sh('shell input keyevent 4'); await bekle(1500);
  sh(`shell am start -n ${PKG}/.MainActivity`); await bekle(2500);
  sh('shell input keyevent 3'); await bekle(2500); sh(`shell am start -n ${PKG}/.MainActivity`); await bekle(2500); await cek('geri_donus'); await E(() => __akil.bolumAc(3)); await bekle(700); sh('shell input keyevent 4'); await bekle(900); yaz('geri tuşu', await E(() => __akil.durum().aktif));
  const l = sh('logcat -d'); fs.writeFileSync(C + '/logcat.txt', l); yaz('çökme', (l.match(/FATAL EXCEPTION[\s\S]{0,400}?Process: [^\n]*/g) || []).map((x) => x.split('Process: ').pop().slice(0, 80)).join(' ; ') || 0, (l.match(/ANR in[^\n]*/g) || []).map((x) => x.slice(0, 140)).join(' ; ') || 0); yaz('konsol', (l.match(/Capacitor\/Console[^\n]*(?:Error|error)[^\n]*/g) || []).slice(0, 12)); yaz('bellek', (sh(`shell dumpsys meminfo ${PKG}`).match(/TOTAL PSS:[^\n]*|TOTAL\s+\d+[^\n]*/) || [])[0]); yaz('süre', Date.now() - t0);
  await d.close(); process.exit(0);
})().catch(async (e) => { yaz('TEST HATASI', e.stack.slice(0, 800)); try { await cek('hata'); fs.writeFileSync(C + '/logcat.txt', sh('logcat -d')); } catch (x) {} process.exit(1); });
