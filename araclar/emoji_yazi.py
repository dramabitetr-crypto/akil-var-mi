#!/usr/bin/env python3
"""Oyunda geçen emojilerden küçük bir yazı tipi üretir (www/yazi/emoji.woff2).

Neden: eski Android'lerde yeni emojiler (su ısıtıcısı, kavanoz, merdiven...) boş kutu
görünür. Yazı tipi oyunla birlikte gelince her telefonda aynı ve eksiksiz görünür.
Kaynak: Noto Color Emoji (Google, SIL Open Font License 1.1).

Kullanım: python3 araclar/emoji_yazi.py
Yeni bölüm eklenip yeni emoji kullanılınca yeniden çalıştır.
"""
import glob, os, subprocess, sys
from fontTools.ttLib import TTFont

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAYNAK = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
CIKTI = os.path.join(KOK, "www/yazi/emoji.woff2")

metin = "".join(open(f, encoding="utf-8").read() for f in glob.glob(KOK + "/www/*.js") + glob.glob(KOK + "/www/*.html"))
cm = TTFont(KAYNAK).getBestCmap()
# Yazı karakterleri (rakam, ©, ok vb.) metin yazı tipinden gelsin; yalnızca resimli olanlar alınır
sec = sorted({ord(c) for c in metin if ord(c) in cm and (ord(c) >= 0x1F000 or 0x231A <= ord(c) <= 0x2BFF)} | {0x200D, 0xFE0F})
eksik = sorted({c for c in metin if ord(c) >= 0x1F000 and ord(c) not in cm})
if eksik: sys.exit("Yazı tipinde olmayan emoji: " + " ".join(eksik))
subprocess.check_call(["pyftsubset", KAYNAK, "--unicodes=" + ",".join("U+%X" % u for u in sec), "--output-file=" + CIKTI, "--flavor=woff2", "--layout-features=*", "--no-notdef-outline"])
print(len(sec), "karakter,", os.path.getsize(CIKTI) // 1024, "KB")
