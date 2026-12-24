/* Akıl Var Mı? – arayüz metinleri (Türkçe + İngilizce)
   Telefonun dili Türkçe (veya Azerice) ise Türkçe, değilse İngilizce açılır; ayarlardan değiştirilebilir.
   Bölüm metinleri burada değil: Türkçesi bolumler1.js/bolumler2.js, İngilizcesi bolumler.en.js. */
window.Dil = (function () {
  "use strict";
  const M = {
    tr: {
      ad1: "Akıl", ad2: "Var Mı?", ad: "Akıl Var Mı?", alt: "Eşyaları sürükle, birleştir, ters köşeyi bul!",
      oyna: "OYNA", bolumN: "Bölüm {n}", tekrarOyna: "TEKRAR OYNA", bolumler: "Bölümler", hediye: "Günlük hediye", diger: "Diğer oyunlar", ayarlar: "Ayarlar",
      kolay: "Kolay bölümler", kolayAlt: "Sınırsız deneme, ipucu bedava", zor: "Zor bölümler", zorAlt: "Her bölümde 3 can ❤️❤️❤️", bitenN: "{a}/{b} bölüm bitti", hepsiBitti: "Hepsini bitirdin! 🏆", sirada: "SIRADA", gecildi: "geçildi",
      kilitli: "Kilitli 🔒", kilitliM: "Bu bölümü açmak için önce sıradaki bölümü bitir.", tamam: "Tamam", kapat: "Kapat", vazgec: "Vazgeç",
      acilis: "Beyaz kenarlı eşyaları sürükleyip başka bir şeyin üstüne bırak. Dokunursan yakından bakarsın.", acilisZor: "Zor bölüm: 3 canın var! Önce eşyalara dokunup incele, sonra sürükle.",
      ipucu: "İpucu", goster: "Sihirli el", sor: "Arkadaşa sor", gec: "Geç", bedava: "BEDAVA",
      zorB: "Zor bölümler başlıyor! 🧠", zorM: ["Her bölümde <b>3 canın</b> var. Her yanlış hamle bir can götürür.", "Takılırsan <b>ipucu</b> al ya da <b>Sihirli el</b>'i çağır: sıradaki hamleyi senin yerine yapar.", "Eşyaları sürüklemeden önce <b>dokunup incele</b>, sonra düşün!"], hazirim: "Hazırım!",
      ipucuB: "İpucu al 💡", ipucuM: "Küçük bir akıl verir, gerisi sende.", gosterB: "Sihirli el ✨", gosterM: "Sıradaki doğru hamleyi senin yerine yapar.", yildizUyari: "Yardım alınca bu bölümde en çok 2 yıldız kazanılır.",
      gecB: "Bölümü geç ⏭️", gecM: "Bu bölümü şimdilik atla, istediğin zaman geri dönüp yıldızını al.", altinla: "{n} altınla al", izle: "Video izle, bedava al", altinYok: "Altının yetmiyor ({a}/{b}). Bölüm bitirip yıldız topla ya da günlük hediyeni al!",
      canB: "Canların bitti! 💔", canM: "Bu sefer önce düşün, sonra sürükle!", canDevam: "+1 can ile devam et", canAltin: "{n} altınla devam et", bastan: "Baştan dene", haritaya: "Bölümlere dön",
      yildiz3: "Dâhisin! 🎉", yildiz2: "Helal olsun! 👏", yildiz1: "Sonunda! 😅", ipucusuz: "İpucusuz bitirirsen 3 yıldız alırsın!", dahaAz: "Daha az hatayla 3 yıldız alabilirsin!", ikiKat: "Altını 2 katına çıkar", sonraki: "Sonraki bölüm", bitir: "Bitir 🏁",
      sandik: "Sandık {a}/{b}", sandikB: "Sandık açıldı! 🎁", sandikM: "5 bölüm bitirdin, bu altınlar senin!", ucKat: "Video izle, 3 katını al", al: "Al",
      cikmaz: "Buradan sonrası çözülmez, bölümü baştan açtım. Hadi bir daha!", yaptirdi: "Sıradaki hamle buydu! ✨",
      gunB: "Günlük hediye 🎁", gunM: "Her gün gel, hediyen büyüsün!", gun: "{n}. gün", gunAl: "Hediyeyi al", gunAldin: "Bugünkü hediyeni aldın. Yarın yine gel! 👋", gunIki: "Video izle, 2 katını al", videoAltin: "Video izle, +{n} altın ({a}/{b})",
      ses: "Sesler", muzik: "Müzik", titresim: "Titreşim", dil: "Dil", gizlilik: "Gizlilik politikası", reklamTercih: "Reklam tercihleri", sifirla: "İlerlemeyi sıfırla", sifirlaB: "Emin misin?", sifirlaM: "Bütün yıldızlar, altınlar ve açılan bölümler silinir.", sifirlaE: "Evet, sıfırla",
      sonB: "100 bölümün hepsi bitti! 🏆", sonM: "Toplam {a}/{b} yıldız topladın. Gerçekten aklın varmış!", sonM2: "Bütün bölümlerde 3 yıldız alabilir misin?",
      paylas: "🧠 Bu soruyu çözemedim, sen çözer misin?\n\n{b}\n{h}\n\nAkıl Var Mı? oyunu bedava:", paylasB: "Arkadaşa sor", videoYok: "Şu an video yok, biraz sonra tekrar dene.",
      yemSoz: "Bunun burada bir işe yarayacağını sanmıyorum 🤔", olmadi: ["Olmadı... Başka bir şey dene! 🤔", "Hmm, bu işe yaramadı.", "Yok yok, öyle olmaz 😅", "Bir daha düşün!"], bak: "Yakından bak"
    },
    en: {
      ad1: "Got", ad2: "Brains?", ad: "Got Brains?", alt: "Drag things, combine them and outsmart every level!",
      oyna: "PLAY", bolumN: "Level {n}", tekrarOyna: "PLAY AGAIN", bolumler: "Levels", hediye: "Daily gift", diger: "More games", ayarlar: "Settings",
      kolay: "Easy levels", kolayAlt: "Unlimited tries, free hints", zor: "Hard levels", zorAlt: "3 lives in every level ❤️❤️❤️", bitenN: "{a}/{b} levels done", hepsiBitti: "You finished them all! 🏆", sirada: "NEXT", gecildi: "skipped",
      kilitli: "Locked 🔒", kilitliM: "Finish the next level first to unlock this one.", tamam: "OK", kapat: "Close", vazgec: "Cancel",
      acilis: "Drag things with a white edge and drop them on something else. Tap anything for a closer look.", acilisZor: "Hard level: you have 3 lives! Tap things to take a look first, then drag.",
      ipucu: "Hint", goster: "Magic hand", sor: "Ask a friend", gec: "Skip", bedava: "FREE",
      zorB: "The hard levels begin! 🧠", zorM: ["You have <b>3 lives</b> in every level. Each wrong move costs one.", "Stuck? Get a <b>hint</b>, or call the <b>Magic hand</b>: it makes the next move for you.", "<b>Tap things</b> to take a closer look before you drag them. Then think!"], hazirim: "I'm ready!",
      ipucuB: "Get a hint 💡", ipucuM: "A little nudge. The rest is up to you.", gosterB: "Magic hand ✨", gosterM: "It makes the next right move for you.", yildizUyari: "With help you can earn 2 stars at most in this level.",
      gecB: "Skip this level ⏭️", gecM: "Skip it for now. You can come back for your stars any time.", altinla: "Use {n} coins", izle: "Watch a video, get it free", altinYok: "Not enough coins ({a}/{b}). Finish levels to earn stars, or open your daily gift!",
      canB: "You're out of lives! 💔", canM: "This time, think first and drag later!", canDevam: "Keep playing with +1 life", canAltin: "Keep playing for {n} coins", bastan: "Try again", haritaya: "Back to levels",
      yildiz3: "You're a genius! 🎉", yildiz2: "Well done! 👏", yildiz1: "Finally! 😅", ipucusuz: "Finish it without help to get 3 stars!", dahaAz: "Fewer mistakes will get you 3 stars!", ikiKat: "Double your coins", sonraki: "Next level", bitir: "Finish 🏁",
      sandik: "Chest {a}/{b}", sandikB: "Chest opened! 🎁", sandikM: "You finished 5 levels. These coins are yours!", ucKat: "Watch a video, get 3x", al: "Collect",
      cikmaz: "This can't be solved from here, so I restarted the level. Try again!", yaptirdi: "That was the next move! ✨",
      gunB: "Daily gift 🎁", gunM: "Come back every day for bigger gifts!", gun: "Day {n}", gunAl: "Open gift", gunAldin: "You've opened today's gift. See you tomorrow! 👋", gunIki: "Watch a video, get 2x", videoAltin: "Watch a video, +{n} coins ({a}/{b})",
      ses: "Sounds", muzik: "Music", titresim: "Vibration", dil: "Language", gizlilik: "Privacy policy", reklamTercih: "Ad choices", sifirla: "Reset progress", sifirlaB: "Are you sure?", sifirlaM: "All stars, coins and unlocked levels will be deleted.", sifirlaE: "Yes, reset",
      sonB: "All 100 levels done! 🏆", sonM: "You collected {a}/{b} stars. You really do have brains!", sonM2: "Can you get 3 stars in every level?",
      paylas: "🧠 I can't solve this one. Can you?\n\n{b}\n{h}\n\nGot Brains? is free to play:", paylasB: "Ask a friend", videoYok: "No video right now. Please try again in a moment.",
      yemSoz: "I don't think this will help here 🤔", olmadi: ["Nope... Try something else! 🤔", "Hmm, that didn't work.", "No no, not like that 😅", "Think again!"], bak: "Look closer"
    }
  };
  let k = ""; try { k = (JSON.parse(localStorage.getItem("akilvarmi_v2") || "{}") || {}).dil || ""; } catch (e) {}
  if (!M[k]) { const d = (navigator.languages && navigator.languages[0]) || navigator.language || "tr"; k = /^(tr|az)\b/i.test(d) ? "tr" : "en"; }
  document.documentElement.lang = k;
  const t = (ad, v) => { let s = M[k][ad]; if (s === undefined) s = M.en[ad]; if (v && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (_, a) => (a in v ? v[a] : "")); return s; };
  return { simdi: k, liste: [["tr", "Türkçe"], ["en", "English"]], M, t, bolumDosyalari: k === "tr" ? ["bolumler1.js", "bolumler2.js"] : ["bolumler.en.js"] };
})();
