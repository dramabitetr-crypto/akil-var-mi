# Akıl Var Mı? / Got Brains? 🧠

Ters köşe hikâyeli bulmaca oyunu: 100 bölüm, Türkçe ve İngilizce. Eşyaları sürükle, birleştir, çözümü bul.

| Dosya | İçinde ne var |
|---|---|
| `www/index.html` | Ekranlar ve görünüm (CSS) |
| `www/oyun.js` | Kurallar, ödüller, pencereler (fiyatlar ve ödüller dosyanın başında) |
| `www/bolumler1.js`, `bolumler2.js` | 100 bölümün Türkçe asıl metni ve mantığı |
| `www/bolumler.en.js` | İngilizce bölümler. **Elle düzenlenmez**, `node araclar/cevir.js` üretir |
| `ceviri/en.json` | Türkçe → İngilizce karşılıklar |
| `www/dil.js` | Düğme ve pencere yazıları (iki dil) |
| `www/sahne.js` | 26 arka plan çizimi; hangi bölümde hangisi olduğu `TEMA` listesinde |
| `www/esyalar.js` | Emojisi olmayan eşyaların çizimleri (`em:"cz-ad"`) |
| `www/maskot.js` | Beyin maskotu ve yüz ifadeleri |
| `www/reklam.js` | AdMob: alt şerit, bölüm arası (4. bölümden sonra 2 bölümde bir, en az 90 sn arayla), ödüllü video, Avrupa izin penceresi |
| `www/yazi/emoji.woff2` | Oyundaki emojiler (eski telefonlarda boş kutu çıkmasın diye). Yeni emoji eklenince `python3 araclar/emoji_yazi.py` |

**Yeni bölüm eklemek:** `bolumler2.js` sonuna bölümü yaz → `sahne.js` içindeki `TEMA` listesine arka plan adını ekle → `ceviri/en.json`'a çevirileri ekle → `node araclar/cevir.js` ve `python3 araclar/emoji_yazi.py` çalıştır.

Her yüklemede GitHub Actions uygulamayı derler; `.apk` ve Play Store için imzalı `.aab` **Releases** sayfasına düşer.

Yazı tipleri: Baloo 2 ve Noto Color Emoji (SIL Open Font License 1.1).
