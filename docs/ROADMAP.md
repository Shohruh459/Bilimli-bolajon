# Yo'l xaritasi

## 0-bosqich — Poydevor

- [x] Vite + TypeScript skeleti, ESLint, Prettier
- [x] CLAUDE.md, ROADMAP, DINIY-MATNLAR
- [x] OVOZLAR.md (phrases.ts dan avtomatik)
- [x] Dizayn tokenlari, Nunito (self-host), bola himoyasi (zoom/long-press/scroll)
- [x] PWA: manifest (portrait), service worker, ikonalar, CSP `<meta>`
- [x] Engine: audio unlock, voice (fayl → uz TTS → jim), sfx, animate, confetti, feedback, storage
- [x] Router, "Boshlash ▶" ekrani, yosh tanlash, ota-ona darvozasi + sozlamalar
- [x] O'yin: 3–4 yosh "Ranglarni topish"
- [x] Unit testlar (Vitest) + e2e (Playwright, mobil) + skrinshotlar
- [x] GitHub Actions: lint + test + build + e2e; GitHub Pages deploy

**Keyingi qadamlar (0-bosqichdan qolgan):**

- [ ] Haqiqiy arzon Android telefonda sinash (FPS, ovoz unlock, o'rnatish)
- [ ] Birinchi ovoz yozuvlari (docs/OVOZLAR.md, 30 ta)
- [x] Vaqtinchalik sunʼiy ovoz quvuri (OmniVoice, docs/TTS.md)
- [ ] Sunʼiy ovozni generatsiya qilish va egasi eshitib tasdiqlashi (tarmoq: `*.hf.co`, `download-r2.pytorch.org`)

## 1-bosqich — 3–4 yosh

- [x] Shakllarni topish: 3 daraja (doira, kvadrat, uchburchak → + yulduz, romb, olti burchak → + toʻgʻri toʻrtburchak, oval, yarim doira), 19 ta predmet; yurak olib tashlandi (egasi talabi)
- [x] Hayvonlar: Tanishuv ("Bu — sigir!") + 3 daraja ("Sigirni top!", 4 → 8 → 12 hayvon), qoʻy↔echki va xoʻroz↔tovuq bir raundda emas, 12 ta SVG
- [ ] Hayvonlar: yangi hayvonlar (tuya, sher, fil, qush...) — 4-daraja yoki 5 yosh
- [x] Katta — kichik: 3 daraja (2 → 3 → 4 oʻlcham, bitta predmet), faqat eng katta / eng kichik soʻraladi
- [x] Sanash 1–5: 3 daraja (1–3 → 1–4 → 1–5), "Qayerda ikkita?", toʻgʻri javobdan keyin ovoz sanab beradi
- [x] Ranglarni topish: 3 daraja (4 → 6 → 10 rang), yulduz bilan ochiladi, 12 ta yangi predmet
- [ ] Ranglarni topish: "rangini bo'ya" rejimi; ovozlar tayyor bo'lgach "qiyin rejim" (namunasiz)

## 2-bosqich — 5 yosh

- [x] Harflar — yangi alifbo (OʼRQ-1184), 28 harf, 4 daraja + "Alifbo" (harf → misol soʻz)
- [x] Raqamlar 1–10: 3 daraja, oʻnlik ramka nuqtalari
- [x] Juftini top (xotira): 3 / 4 / 6 juft
- [x] Ketma-ketlikni davom ettir: AB → AAB/ABB → ABC
- [x] Butun ilova yangi alifboda (Ö Ğ Ş Ç)
- [x] Chiziqlar (yozuvga tayyorgarlik): barmoq bilan nuqtali chiziq ustidan, 3 daraja
- [x] Chiziqlar iboralari uchun ovoz (TTS)

## 3-bosqich — 6–7 yosh

- [x] Husnixat: 26 ta kichik yozma harf (yozilish tartibi bilan, Ö Ğ ham), 5 daraja
- [ ] Husnixat: bosh (katta) yozma harflar
- [ ] Husnixat: Ş Ç — rasmiy yozma shakli chiqqach (2027/28 darsliklari)
- [ ] Husnixat: harf shakllarini egasi daftar bilan solishtirib tasdiqlaydi
- [x] Bo'g'inlab o'qish: 26 soʻz, 3 daraja (oʻqib rasmini topish → 2 boʻgʻindan → 3 boʻgʻindan soʻz yasash)
- [x] Qo'shish / ayirish (10 gacha): 3 daraja (5 gacha → 10 gacha → ayirish), predmetlar koʻrinib keladi/ketadi
- [ ] Mantiqiy topishmoqlar
- [ ] Murakkab shakllar: trapetsiya, beshburchak — "Shakllarni topish" 4-darajasi yoki alohida o'yin (romb va olti burchak 3–4 yoshga koʻchirildi)
- [ ] Soat

## 4-bosqich — Diniy bo'lim (ota-ona bilan)

- [ ] Ota-ona darvozasi orqali kirish
- [ ] Amiri shrifti (lazy chunk)
- [ ] Faqat `docs/DINIY-MATNLAR.md` da **TASDIQLANGAN** matnlar
- [ ] Ota-onaning ovozli yozuvlari

## 5-bosqich — Ota-ona paneli

- [ ] Progress (yulduzlar) ko'rinishi
- [ ] "Dam olish vaqti" eslatmasi (vaqt limiti)
- [ ] Ovozlarni yosh bo'yicha offline saqlash (CLAUDE.md → keshlash rejasi)

## "Ilm boği" — yangi dizayn (hozirgi asosiy ish)

- [x] 1. Uslub, laylakcha, bog' xaritasi, nihol, yoshni ota-ona bir marta tanlaydi
- [ ] 2. Sanash (o'rik terish) va Hayvonlar (hovlida qidirish) sahnaga → **3–5 bola bilan sinov**
- [ ] 3. Ranglar (gul ekish), Shakllar (uy qurish), Katta-kichik
- [ ] 4. 5 yosh o'yinlari va yetishmayotgan ovozlar (`nihol.*`, `amal.*`, chiziqlar, husnixat)
- [x] 5. 6–7 yosh: bo'g'inlab o'qish, qo'shish-ayirish
- [ ] 6. Diniy bo'lim — faqat egasi tasdiqlagan matnlar bilan
- [x] 7. Ko'rinishlar: Koinot va O'rmon (bola o'zi tanlaydi), Bog' ham qoladi
- [x] 8. Ota-ona ekrani: videolar bo'limi (hozircha bo'sh) va ixtiyoriy yordam (karta qo'yilguncha yashirin)
- [ ] 9. Notijoriy TTS ovozlarni Gapiring (CC BY 4.0) bilan almashtirish — ovozni egasi tanlaydi
- [ ] 10. Har bolaga alohida ism, yosh va yulduzchalar

### 3D ko'rinish (`tools/rasm3d/`) — o'yinlar mantig'i o'zgarmaydi, faqat rasmlar almashadi

- [x] 1. Bog', start, nihol, laylakcha, 12 hayvon (Hayvonlar, Juftini top, Katta-kichikdagi muşuk va ördak)
- [x] 2. Ranglar predmetlari (Sanash va Katta-kichik ham shulardan foydalanadi)
- [x] 3. Shakllar predmetlari — shakl aniq bilinib tursin
- [x] 4. Yosh tanlash, daraja va yakun ekranlari bir uslubga

## Multfilm "Kichkina musulmonlar" (`docs/MULTFILM.md`)

- [x] Usul sinovi: rasmlarni kod bilan jonlantirish, Yusuf portreti
- [ ] 1-qism "Bitta suv, ming xil meva": ustoz tasdig'i → rasmlar → ovoz → montaj
- [ ] Ilovaga "Multfilmlar" joyi (tekin/pullik masalasi hal bo'lgach)

## Dizayn sayqali

- [ ] Umumiy vizual til: tipografiya shkalasi, bo'shliqlar, kartalar, soyalar bir xil tizimga
- [ ] Ekranlar o'rtasida o'tish animatsiyalari (arzon telefonda 60fps saqlagan holda)
- [ ] Maskot (quyosh) harakatlari va reaksiyalari: kutish, xursandchilik, dalda
- [ ] Daraja tanlash ekrani: daraja ochilganda bayramona animatsiya
- [ ] SVG rasmlarni bir uslubga keltirish (kontur qalinligi, soyalar, ko'zlar)
- [ ] Rang kontrasti va kar-ko'rlik (color-blind) tekshiruvi
- [ ] Haqiqiy qurilmada ko'rib chiqish va skrinshotlar bilan tasdiqlash

## 6-bosqich — Sayqal va reliz

- [ ] Haqiqiy arzon Android qurilmada test (FPS, xotira)
- [ ] Barcha ovoz yozuvlarini ulash
- [ ] Kirill yozuvi (ixtiyoriy)
- [ ] Reliz 1.0
