"""
Sarlavha shrifti: Baloo 2 (SIL OFL 1.1, Reserved Font Name yo'q) — faqat kerakli belgilar.
Asosiy fayl: lotin harflari, raqamlar, tinish belgilari, Ö ö Ç ç. Alohida kichik fayl: Ğ ğ Ş ş (latin-ext).

Ishga tushirish:
  npm pack @fontsource-variable/baloo-2@5.3.1 && tar xzf fontsource-variable-baloo-2-5.3.1.tgz
  python3 scripts/build-baloo-font.py package/files
"""
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

SRC = sys.argv[1]
OUT = "src/assets/fonts"
JOBS = [
    ("baloo-2-latin-wght-normal", "baloo-2-lotin-wght-normal",
     [*range(0x20, 0x7F), 0xD6, 0xF6, 0xC7, 0xE7, 0xB7, 0xD7, 0x2013, 0x2014, 0x2026]),
    ("baloo-2-latin-ext-wght-normal", "baloo-2-yangi-harflar-wght-normal",
     [0x011E, 0x011F, 0x015E, 0x015F]),
]
for src, out, letters in JOBS:
    font = TTFont(f"{SRC}/{src}.woff2")
    missing = [hex(u) for u in letters if u not in font.getBestCmap()]
    if missing:
        sys.exit(f"XATO: {src} da yo'q: {missing}")
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["kern", "mark", "mkmk"]
    opts.name_IDs = ["*"]
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=letters)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(f"{OUT}/{out}.woff2")
    print("✓", out)
