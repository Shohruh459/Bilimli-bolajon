# Ilmli Bolajon — loyiha "miyasi"

> Bu fayl har bir muhim qadamdan keyin yangilanadi. Yangi sessiya shu faylni o'qishdan boshlaydi.

## Maqsad

3–7 yoshli bolalar uchun ta'limiy PWA. G'oya: **MUHABBAT → SHUKR → TAFAKKUR → ILM → AMAL**.
Bola behuda o'yin emas, foydali va chiroyli mashg'ulot bilan band bo'ladi.

Yosh guruhlari: **3–4**, **5**, **6–7**. **Diniy bo'lim** (ota-ona bilan birga) tasdiqlangan matnlar
tayyor bo'lguncha bolaga ko'rsatilmaydi (egasi qarori, 2026-12-23).

## Qat'iy qoidalar (buzilmaydi)

1. Reklama, tashqi havola, xarid, tracking/analytics **yo'q**. CSP `<meta>` orqali: `connect-src 'self'`.
2. To'liq **offline** (PWA, service worker, hamma narsa precache).
3. Arzon Android'da silliq: faqat `transform`/`opacity` animatsiyasi, blur/filter/drop-shadow yo'q,
   `will-change: transform` faqat harakatlanadigan elementlarda. Bundle byudjeti:
   boshlang'ich JS ≤ 40 KB gzip, CSS ≤ 12 KB gzip (`scripts/check-budget.mjs` build'da tekshiradi).
4. **Bir ekranda bitta vazifa.** Tugmalar kamida **90×90 px** (biz 96 ishlatamiz), `border-radius: 20px`.
5. Xatoda urishmaydi: "Yana urinib koʻr" — silkinish + yumshoq ovoz, jarima yo'q. 2 xatodan keyin yordam (hint).
6. Har javobda **ovoz + rasm + harakat** uchligi (`engine/feedback.ts`).
7. **Diniy matnlarni (sura, duo, hadis, arabcha) HECH QACHON o'zimiz yozmaymiz/to'qimaymiz.**
   Faqat `TASDIQLANMAGAN` placeholder. Ilova faqat `TASDIQLANGAN` holatdagi matnni ko'rsatadi
   (`content/diniy.ts` → `approvedOnly()`). Jadval: `docs/DINIY-MATNLAR.md`.
8. Umumiy o'yinlarda diniy matn yo'q — faqat tafakkurga undovchi yumshoq iboralar.
9. Bola himoyasi: pinch-zoom, long-press menyu, matn belgilash, pull-to-refresh o'chirilgan;
   `orientation: portrait`. Sozlamalar faqat **ota-ona darvozasi** (3 soniya bosib turish) orqali.
   Bir barmoq scroll faqat `[data-scroll]` ichida (faqat ota-ona Sozlamalari); pinch hamma joyda yopiq.
10. **Litsenziya:** kod — MIT (`LICENSE`). Ovozlar, SVG rasmlar/ikonalar, kontent matnlari, nom va
    maskot — barcha huquqlar himoyalangan (`LICENSE-CONTENT.md`). Yangi kontent turi qo'shilsa,
    `LICENSE-CONTENT.md` jadvalini yangila. Repo **public** — hech qachon token/kalit/.env commit qilinmaydi.

## Dizayn tokenlari (`src/styles/tokens.css`)

| Token         | Rang      | Ishlatilishi             |
| ------------- | --------- | ------------------------ |
| `--c-sky`     | `#4FB0E8` | 5 yosh urg'usi, theme    |
| `--c-sun`     | `#FFD23F` | asosiy CTA, yulduz       |
| `--c-grass`   | `#6BCB77` | 6–7 yosh urg'usi         |
| `--c-coral`   | `#FF6B6B` | 3–4 yosh urg'usi         |
| `--c-cream`   | `#FFF8E7` | fon                      |
| `--c-navy`    | `#1E2A47` | matn                     |
| `--c-emerald` | `#2E7D5B` | diniy bo'lim (4-bosqich) |
| `--c-gold`    | `#C9A227` | diniy bo'lim urg'usi     |

"Ilm boği" sahna ranglari: `--c-paper` `#FFFBEF` (tugma/yozuv foni), `--c-bog-osmon`, `--c-bog-och`, `--c-bog`;
qolgani chizmalar ichida (`ui/garden-art.ts`). Krem fon o'rniga — osmon va tepaliklar.

O'rgatiladigan "haqiqiy" ranglar (qizil, sariq, ko'k, yashil) alohida: `--learn-*` va `content/colors.ts`.

**Shrift:** Nunito (variable, 200–1000), **lotin** subseti — `src/assets/fonts/`,
fontsource'dan olingan (OFL, Reserved Font Name yo'q). Unda Ö ö Ç ç bor, **Ğ ğ Ş ş yo'q** →
`nunito-yangi-harflar-wght-normal.woff2` (3 KB, latin-ext'dan, `unicode-range: U+011E-011F, U+015E-015F`;
qayta yaratish: `scripts/build-yangi-harflar-font.py`). Tutuq ʼ (U+02BC) Nunito'da juda keng —
`nunito-okina-wght-normal.woff2` uni `’` glifi bilan chizadi (`scripts/build-okina-font.py`).
Kirill qo'shish: `@fontsource-variable/nunito` dan `nunito-cyrillic-wght-normal.woff2` ni
`src/assets/fonts/` ga ko'chirib, `src/styles/fonts.css` ga ikkinchi `@font-face` (kirill `unicode-range` bilan) qo'shish kifoya.
**Baloo 2** (`--font-display`, OFL) — sarlavha, tugma va joy nomlari; ~20 KB, `scripts/build-baloo-font.py`.
ʼ unda yo'q → Nunito'dan olinadi. O'yin ichidagi harf/raqamlar — Nunito (o'zgarmadi).
**Amiri** (arabcha) — 4-bosqichda, faqat diniy bo'lim chunk'ida yuklanadi.

**Orfografiya — YANGI ALIFBO** (O'RQ-1184, 2026-10-21 imzolangan, 2027-04-22 kuchga kiradi; egasi
qarori: ilova hozirdan yangi alifboda): **Ö ö, Ğ ğ, Ş ş, Ç ç** (oʻ, gʻ, sh, ch o'rniga), "ng" harf emas,
tutuq belgisi **U+02BC** (ʼ). 28 harf, tartib — eski kabi, yangilari oxirida: A B D E F G H I J K L M N O P
Q R S T U V X Y Z Ö Ğ Ş Ç. Ilova matnlarida eski `oʻ gʻ sh ch` va oddiy `'` yo'q — `content/phrases.test.ts`.
**Kodda** (kalit, id, CSS class, `data-*`, star key) — faqat ASCII (`hayvon.ordak.top`, `shakllar.2`).
TTS'ga matn **eski yozuvda** yuboriladi (ö→o', ş→sh …, `tts-plan.ts` → `ttsText`) — model shuni biladi.

## Struktura

```
site.config.ts          # APP_NAME, BASE_PATH (repo nomi o'zgarsa — faqat shu yer; env BASE_PATH ustun)
index.html              # <!-- CSP --> o'rniga build paytida CSP meta qo'yiladi (vite.config.ts)
src/
  main.ts               # kirish: himoya, app, SW
  app/app.ts            # qobiq: route → ekran; eski ekranni to'liq tozalaydi
  app/router.ts         # #/ | #/yosh/<id> | #/oyin/<id> | #/nihol | #/korinish | #/sozlamalar
  app/screens/          # start, choose-age (bir marta), garden (bosh ekran), nihol, game (lazy host + yakun), settings
  engine/               # audio, voice, sfx, animate, confetti, feedback, scope, storage, random, guard, pwa, game
                        #   nihol (sof: suv → bosqich), levels (daraja ochilishi), find-logic + find-game (umumiy "topish" o'yini),
                        #   level-game (topishga tushmaydigan darajali o'yinlar qobig'i),
                        #   trace-logic (sof) + trace-pad (UI) — barmoq bilan chizish (Chiziqlar, Husnixat)
  games/<id>/           # har o'yin — alohida lazy chunk; logic.ts (sof, test qilinadi) + index.ts (UI)
                        #   + art.ts (o'yinga xos SVG'lar — bosh bundle'ga kirmaydi)
  games/registry.ts     # o'yinlar ro'yxati (meta + lazy import)
  content/              # BARCHA matnlar: phrases.ts (ovoz kalitlari), colors.ts, shapes.ts, animals.ts, sizes.ts, counting.ts,
                        #   letters.ts (alifbo), numbers.ts (+ darajalar), ages.ts, garden.ts (bog'dagi joylar), diniy.ts
  ui/                   # dom (h, svg), art (SVG rasmlar), garden-art + scene (bog' chizmalari va sahna), icons, button, topbar, parent-gate, level-picker
  styles/               # tokens.css, fonts.css, base.css, app.css (o'yin CSS — o'yin papkasida)
  assets/audio/uz/      # ovoz yozuvlari: <kalit>.mp3 (docs/OVOZLAR.md)
                        #   + tts.json — qaysi fayllar vaqtinchalik sun'iy ovoz (docs/TTS.md)
tools/tts/              # TTS sozlamasi (ovoz.json: ovoz, rol, ohang)
tests/e2e/              # Playwright (mobil viewport), skrinshotlar → screenshots/
scripts/                # check-budget, gen-icons, gen-ovozlar, build-okina-font, contact-sheet,
                        #   TTS: tts-plan.ts (sof, test), tts-reja.ts, gen_gapiring.py, ovoz_tekshir.py
tools/multfilm/         # rasmlarni jonlantirish (Python): seg, portret, tovush
docs/                   # ROADMAP, DINIY-MATNLAR, OVOZLAR, TTS, ATTRIBUTIONS, MULTFILM + multfilm/ (ssenariylar)
```

## Arxitektura qarorlari

- **Freymvorksiz vanilla TS.** Ekran — oddiy funksiya `(ctx: { root, scope, app }) => void`.
  `Scope` (`engine/scope.ts`): listener (`scope.on`), taymer (`scope.later/sleep`) va cleanup'lar;
  route o'zgarganda `app.ts` `scope.dispose()` + `stopVoice()` + `confetti().clear()` qiladi.
  Ekranlar `setTimeout`/`addEventListener` ni to'g'ridan-to'g'ri ishlatmaydi.
  Kerak bo'lsa keyin faqat ota-ona paneliga Preact (~4 KB).
- **"Ilm boği"** (egasi tasdiqlagan yangi dizayn, 2026-12-23): menyu o'rniga bog'. `ui/scene.ts` —
  360×640 "stage", ekranga sig'adi, pastga tayanadi; ortiqcha joyda osmon/tepalik davom etadi
  (chizmalar y ≤ 640 dan chiqmaydi — e2e `expectNoOverflow`). Joylar: `content/garden.ts` (tugma ≥ 104 birlik,
  ustma-ust emas — unit test), rasmi `PLACE_ART`. "Tez orada" kartalari yo'q.
- **Maskot — do'ppili laylakcha** (quyosh osmonda). Bog'da eng kam yulduzli o'yin yonida turadi (`data-to`).
- **Yosh** bir marta ota-ona tanlaydi (`settings.age`), keyin faqat Sozlamalarda. `#/yosh/<id>` havolasi
  bog'ni ochadi, lekin saqlangan yoshni o'zgartirmaydi.
- **Nihol** (`engine/nihol.ts`): har tugatilgan o'yin = 1 suv; 1/3/5/8/12-suvda bosqich, keyin yangi nihol,
  o'sgan daraxtlar orqada qoladi. Qurimaydi, jarima yo'q. **Yulduz** — faqat darajalarni ochadi.
  Suv tugagach `AMAL` iborasi — uyda bajariladigan kichik ish (diniy matn emas).
- **Hash router** (`#/yosh/3-4`) — GitHub Pages'da 404 muammosi yo'q.
- **Audio unlock:** birinchi ekranda bitta katta tugma. Shu bosishda `AudioContext` yaratiladi/resume
  qilinadi. Holat `<html data-audio="locked|running">` da ko'rinadi (e2e tekshiradi).
  Tugma yozuvi — "Boğga kir ▶". Unlock bo'lmaguncha istalgan route start ekraniga tushadi, keyin so'ralgan route ochiladi.
- **Ovoz zanjiri** (`engine/voice.ts`): 1) `src/assets/audio/uz/<kalit>.mp3` (Web Audio orqali)
  → 2) qurilmada `uz` TTS ovozi bo'lsa — TTS → 3) **jim** (boshqa til ovozi ishlatilmaydi).
  Dev rejimida aytilishi kerak bo'lgan matn ekranda kichik yozuvda chiqadi (🔇/🔊 belgisi bilan).
  Mavjud audio fayllar `import.meta.glob` bilan build paytida aniqlanadi → 404 so'rov yo'q.
- **Tovush effektlari** — Web Audio sintez (`engine/sfx.ts`), fayl yo'q.
- **Animatsiya** — faqat Web Animations API (`engine/animate.ts`), `fill: 'forwards'`,
  oldingi animatsiya `cancel()` qilinadi. `prefers-reduced-motion` hurmat qilinadi.
- **Konfetti** — bitta `<canvas>`, obyektlar pool'i, `clear()` har raunddan oldin; zarracha yo'q bo'lsa RAF to'xtaydi.
- **Service worker** — `registerType: 'prompt'` lekin prompt ko'rsatilmaydi: yangi versiya bola
  o'ynab turganda sahifani qayta yuklamaydi; faqat start ekranida (unlock'dan oldin) jim yangilanadi.
- **Maqtov/rag'bat iboralari** — hammasi `src/content/phrases.ts` da, bitta ro'yxatda.
- **Rasmlar** — o'zimiz yasagan 3D WebP (`src/assets/rasm/`) va inline SVG (ikonlar, hali o'tkazilmagan o'yinlar);
  o'yinga xos — `src/games/<id>/art.ts` (lazy chunk). Stock rasm yo'q.
  Oq predmetlar yupqa ko'kish kontur (`siq.py`) bilan, qora predmetlar yorug' detallar bilan chiziladi —
  oq kartada ham, krem fonda ham ko'rinsin. Oq rang namunasi: `LearnColor.light` → kontur.
- **Animatsiya nishoni:** tugmaning o'zi emas, ichidagi `.art` — aks holda `fill: forwards`
  tugmaning `:active` bosilish effektini bosib qoladi.
- **CSP `style-src 'self'`:** HTML/SVG satrlarida `style="..."` atributi YOZILMAYDI (bloklanadi).
  Dinamik qiymat → `el.style.x = ...` (CSSOM, ruxsat) yoki CSS o'zgaruvchisi.
- **Base yo'l** dev/preview/build — hammasida `BASE_PATH` (preview `command: 'serve'` bilan ishlaydi,
  shartli base preview'da 404 bergan edi). Dev: `http://localhost:5173/Bilimli-bolajon/`.
- **Ranglar o'yinida rang namunasi (blob) ko'rsatiladi** — ovoz yozuvlari yo'q paytda ham bola
  topshiriqni tushunsin. Ovozlar tayyor bo'lgach "qiyin rejim" (namunasiz, faqat ovoz) qo'shish mumkin.
- **Deploy:** `deploy.yml` `BASE_PATH` ni repo nomidan oladi → repo nomi o'zgarsa deploy buzilmaydi.
- **Umumiy "topish" o'yini** (`engine/find-game.ts`): ranglar va shakllar bitta mexanika —
  o'yin faqat konfiguratsiya (`createFindGame({ levels, categories, items, art, exclusive, ... })`).
  Toifa (`FindCategory`): nom, "…ni top!" iborasi, topshiriq namunasi (`swatch`) va daraja ikonkasi (`icon`).
  `exclusive` — bir raundda HECH QACHON birga chiqmaydigan toifalar (masalan kvadrat ↔ to'g'ri
  to'rtburchak: ikkalasi ham to'rtburchak). Mantiq sof (`engine/find-logic.ts`), unit test qilinadi.
  Uzun toifa nomi (> 8 harf) kichikroq shriftda — 360px ekranga sig'adi (e2e tekshiradi).
- **Shakllar:** yurak shakli ishlatilmaydi (egasi qarori: yurak aslida unday emas, "muhabbat ramzi" o'rgatilmaydi).
  Kvadrat to'g'ri to'rtburchak va romb bilan bir raundda chiqmaydi (`SHAPE_EXCLUSIVE`); romb cho'ziq chiziladi.
- **Shakllar predmetlari:** har siluet o'z shaklini aniq bildiradi (qora siluet bilan tekshiriladi);
  to'g'ri to'rtburchak predmetlari aniq cho'ziq (nisbat ≥ 1.7), kvadratlar — eni = bo'yi.
  Predmetlar tabiiy rangda, topshiriq namunasi och sariq + to'q kontur — bola shaklga qaraydi.
- **O'yin darajalari** (ranglar, shakllar): route `#/oyin/<id>` — daraja tanlash, `#/oyin/<id>/<n>` — o'yin.
  `GameApi.level/play(n)/exit()`; "orqaga" darajadan daraja tanlashga qaytadi. Yulduzlar daraja
  kalitida: `ranglar.1`, `ranglar.2`… (`finish({ starKey })`). Yosh menyusidagi karta jami yulduzni
  ko'rsatadi (`getStarsTotal`). Keyingi daraja oldingisida `STARS_TO_UNLOCK` (=3) yulduzda ochiladi;
  ochilish mantiqi sof funksiyalar (`unlockedUpTo`, `unlocksNext`) — unit test qilinadi.
  Yopiq darajaga to'g'ridan-to'g'ri havola → daraja tanlashga qaytaradi. 0-bosqichdagi eski
  `ranglar` yulduzlari 1-darajaga hisoblanadi.
- **Hayvonlar o'yini** — nom bilan: "Sigirni top!", Tanishuvda "Bu — sigir!" + tafakkur.
  Hayvon ovozlari (moʻ-oʻ) ishlatilmaydi — egasi qarori (CC0 ovozlar rejasi bekor qilindi).
  `extra` + `modes` — daraja ekranidagi qo'shimcha karta (Tanishuv, `#/oyin/<id>/<mode>`),
  birinchi ochilgunicha pulsatsiya qiladi (`getFlag/setFlag`).
  Engine'da hozircha ishlatilmayotgan imkoniyatlar ham bor: `audioAsk` (topshiriq faqat eshitiladi,
  ekranda "?"), `cue`, `canTarget`/`isPlayable` (maqsad bo'la olmasa daraja "tayyorlanmoqda").
- **Bolalar** (4 tagacha): `storage.ts` — yosh, ko'rinish, yulduz, nihol, kunlar, flags har bolada alohida (`b<id>:` kalitlar;
  1-bola eski kalitlarda, avvalgi yulduzlar yo'qolmaydi), ovoz yoqish/o'chirish umumiy. Ism faqat qurilmada. Ota-ona ekrani
  `bolalar.ts`; bolalar 2+ bo'lsa har kirishda "Kim öynaydi?" (`kim.ts`).
- **Sun'iy ovoz (TTS)** — `docs/TTS.md`. **Gapiring v2, CC BY 4.0**, ovoz `f1 / assistant / warm` (egasi tanlagan,
  2026-12-30; `tools/tts/ovoz.json`). Manifest `src/assets/audio/uz/tts.json`: unda yo'q fayl = qo'lda yozilgan → **TTS unga
  hech qachon tegmaydi**. **Diniy matn TTS bilan yaratilmaydi** (ikki qavat himoya). Matn o'zgarsa unit test yiqiladi.
  TTS'ga oddiy `'` yuboriladi; raqam/qisqartma/uzun gap `tts:reja` da rad etiladi, talaffuz uchun `phrases.ts` → `say`.
  Muallif Sozlamalarda ko'rsatiladi (litsenziya talabi). Ilova bepul (egasi qarori), pullik qism yo'q.
  Claude audioni eshita olmaydi: nutqni tanish dasturi bilan tekshiradi (`scripts/ovoz_tekshir.py`), yakuniy so'z — egasida.
- **Predmet guruhi** (`FindItem.group`): guruhli o'yinda bir raunddagi BARCHA kartalar bitta predmet —
  "Katta — kichik" (toifa = o'lcham, guruh = olma/baliq/…, rasm `scaled()` bilan pastki markazga tayanadi) va
  "Sanash" (toifa = son, guruh = predmet, zar tartibida). Guruh ketma-ket takrorlanmaydi.
  `minTargets` — daraja o'ynalishi uchun maqsad toifalar chegarasi (katta-kichik: 2 — faqat eng katta/eng kichik).
- **Ko'p qatorli `say`**: har qator alohida TTS + orasida 0.35 s jimlik (sanash: "Bir.\nIkki.\nIkkita!" —
  bitta qatorda model juda tez aytardi). 3–4 yosh menyusi 3 qator kartaga ham sig'adi (`grid-auto-rows`).
- **5 yosh:** "Harflar" (find-game, `audioAsk` — "Be harfini top!" eshitiladi, ekranda "?"; "Alifbo"
  rejimi — 7 tadan sahifa + ‹ ›, 3×3 to'r; harf nomlari egasi tasdiqlagan: A, Be, De, E, Fe, Ge, He, I,
  Je, Ke, Le, Me, Ne, O, Pe, Qe, Re, Se, Te, U, Ve, Xe, Ye, Ze, Ö, Ğe, Şe, Çe), "Raqamlar 1–10" (topshiriqda
  o'nlik ramka nuqtalari + nom, kartada raqam), "Juftini top" (xotira, 3/4/6 juft, 3 ustun; mos kelmasa
  1 s ko'rsatib yopiladi, jarima yo'q), "Ketma-ketlik" (AB → AAB/ABB → ABC, 8 element = shakl+rang).
  Oxirgi ikkitasi `engine/level-game.ts` (`createLevelGame`) — daraja ekrani, qulf, yulduz, "N-daraja oçildi".
- **Barmoq bilan chizish** (`engine/trace-logic.ts` sof, `engine/trace-pad.ts` UI): yo'l — teng oraliqli
  nuqtalar (viewBox 300). Faqat OLDINGA yuriladi (navbatdagi `AHEAD` nuqta ichida) — yo'nalish o'rgatiladi;
  boshlanish nuqtasidan uzoqda tegish — "Yaşil nuqtadan boşla!"; chiziqdan chiqish (`OFF`) — dalda,
  progress saqlanadi, 2 martadan keyin "arvoh barmoq" yo'lni ko'rsatadi. Yashil chiziq barmoq izidan emas,
  yo'lning o'zidan chiziladi. `data-path`/`data-progress` — e2e uchun.
- **5 yosh "Chiziqlar"** — yozuvga tayyorgarlik: 1) tik, yotiq, qiya, tepalik, arra 2) kosa, köprik,
  tölqin, ilgak 3) doira, oval, ilmoq, spiral. Element turlari va yo'nalishi — 1-sinf "Yozuv daftari"
  (M. Gʻulomov, 2018, ZiyoNET; tayyorlov betlari). Daftardan rasm/chizma ko'chirilmaydi — faqat namuna.
- **Husnixat (6–7 yosh)** — kichik yozma harflar (`games/handwriting/glyphs.ts`: tik harf, asos y=0,
  kichik harf balandligi 100; `layout()` qiyalik (`SLANT`) + masshtab). Shakl va yozilish tartibi: G'ulomov 2018 (barcha
  harflar, strelkalar bilan) + Azizova/Uvarova "Yozuv daftari II qism" 2024 (infoedu.uz). Ö, Ğ yozma
  shakli daftarlarda bor; **Ş, Ç rasmiy yozma shakli 2027/28 darsliklari bilan chiqadi** — ungacha qo'shilmaydi.
- **Uzun sarlavha** (≥ 8 harf) daraja ekranida kichikroq (`.screen-title.is-long`) — 360px ga sig'adi.
- **3D ko'rinish (egasi qarori, 2026-12-25):** rasmlar Blender'da oldindan chiziladi (`tools/rasm3d/README.md`), ilovada
  oddiy WebP (`src/assets/rasm/`). Telefonda 3D hisoblanmaydi, WebGL yo'q. `ui/rasm.ts` rasmni SVG satriga o'raydi, shuning uchun
  o'yin mantig'i, tugma o'lchami va animatsiyalar o'zgarmaydi. Sahna foni `content/garden.ts` koordinatalariga mos chizilgan:
  joy yoki yo'l o'zgarsa — fon qayta chiziladi. Byudjet: rasm ≤ 110 KB, jami ≤ 2100 KB (`check-budget.mjs`).
  Yangi rasm: tabiiy ranglar, yumshoq "loy" uslubi, bir xil yorug'lik (`studiya()`).
- **Ko'rinishlar (egasi qarori, 2026-12-30):** `koinot` (fazogir), `ormon` (olmaxon), `bog` (laylakcha) — `content/looks.ts`.
  O'yinlar, joylar (`garden.ts`) va joy rasmlari bir xil; faqat fon va qahramon almashadi (`ui/garden-art.ts`,
  `<html data-look>`). Tanlov `settings.look`: yoshdan keyin bir marta so'raladi, keyin bosh ekrandagi o'rta tugma (`#/korinish`)
  — bolaning o'zi almashtiradi. Fonlar: `tools/rasm3d/dunyolar.py`. Rasm byudjeti shu sabab 2100 KB (hammasi offline).
- **Ota-ona ekrani (egasi rozi, 2026-12-30)** — `app/screens/ota-ona.ts`: "Ota-ona bilan köramiz" (`content/videolar.ts`;
  diniy video faqat `tekshirdi` + `sana` bilan ko'rinadi; fayl `public/videolar/`, precache'ga kirmaydi, birinchi ochilishda
  Cache API'ga tushadi) va ixtiyoriy yordam kartasi (`content/yordam.ts`, `null` = ko'rinmaydi). Yordam hech narsa ochmaydi:
  pullik qism, obuna va avtomatik to'lov yo'q. Notijoriy (NC) ovoz qaytib kelsa `yordam.test.ts` yiqiladi.
- **Yangi dizayn bosqichlari** — ROADMAP, "Ilm boği" bo'limi.

## Ovozlarni keshlash

- Precache'da ovoz **yo'q** (ilova qobig'i ~1,85 MB). `engine/offline.ts` bog' ochilganda bola yoshidagi
  ovozlarni orqa fonda `ovoz` keshiga oladi; SW `.mp3` ni o'sha keshdan beradi (`CacheFirst`).
- Qaysi guruh qaysi yoshda — `engine/offline-logic.ts` → `GROUPS`. **Yangi o'yin iborasi qo'shilsa shu
  ro'yxatga ham qo'shiladi**; unutilsa umumiy hisoblanadi (ortiqcha yuklanadi, lekin jim qolmaydi).
- Ota-ona sahifasida "Hamma yoşni internetsiz saqlaş" — barcha ovozlar. Eski versiya fayllari o'zi o'chadi.

## Multfilm: "Kichkina musulmonlar"

Ish `docs/MULTFILM.md` dan boshlanadi (qarorlar, qahramonlar, montaj saboqlari, **yuborishdan oldin tekshiruv**);
ssenariylar — `docs/multfilm/`, kod — `tools/multfilm/`. Yangi qaror, tuzatish yoki ssenariy o'zgarishi
**shu zahoti** o'sha fayllarga yoziladi va push qilinadi. Rasm, ovoz namunasi va video repoga qo'yilmaydi.

## Buyruqlar

```bash
npm install
npm run dev        # http://localhost:5173/Bilimli-bolajon/  (dev: aytiladigan matn ekranda)
npm run lint       # eslint + prettier --check
npm run typecheck
npm test           # vitest (unit)
npm run build      # typecheck + build + bundle byudjeti
npm run e2e        # playwright: build + preview + mobil testlar + screenshots/
npm run ovozlar    # docs/OVOZLAR.md ni phrases.ts dan qayta yaratadi (✅ qo'lda, 🤖 TTS)
npm run tts:reja   # TTS rejasi + matn qoidalari; npm run tts — reja + generatsiya + ovozlar (docs/TTS.md)
npm run icons      # public/icons/*.png ni icon.svg dan yaratadi
node scripts/contact-sheet.mjs   # e2e dan keyin: screenshots/_sheet-<qurilma>.png
```

Node ≥ 22.18 (`gen-ovozlar.ts` TS'ni to'g'ridan-to'g'ri ishga tushiradi).

Lokal sandboxda Playwright `/opt/pw-browsers/chromium` ni avtomatik ishlatadi; CI'da o'zi o'rnatadi.

### Natijani tekshirish qoidasi

Test/build/lint natijasi **faqat exit kodi bilan** baholanadi — `grep "passed"` bilan emas.
Sabab: Vitest "56 passed" deb yozib, unhandled rejection tufayli exit 1 bilan yiqilgan edi;
grep buni yashirgan va CI'da qizil bo'lgan.

```bash
npx vitest run > vt.log 2>&1; echo "exit=$?"   # 0 bo'lmasa — log'ni to'liq o'qi
npm run build && npm run e2e                     # && zanjiri: birinchi xatoda to'xtaydi
```

Pipe (`| grep`, `| tail`) ishlatilsa, exit kodi pipe'ning oxirgi buyrug'iniki bo'ladi —
`${PIPESTATUS[0]}` yoki `set -o pipefail` bilan asl kodni tekshir.

### Branch, PR va kuzatish qoidasi (egasi belgilagan)

- Har yangi vazifa — `main` dan **yangi, mazmunli nomli branch** (masalan `claude/shakllar-oyini`).
- PR ochilgach uni **faqat CI yashil bo'lguncha** kuzat: qizil bo'lsa — sababini top, tuzat,
  exit kodi bilan tekshirib push qil. CI yashil bo'lishi bilan egasiga bir marta xabar ber va
  **kuzatishni to'xtat** — soatlik tekshiruv eslatmalari qo'yilmaydi.
- **Merge'ni egasi o'zi qiladi** va natijani o'zi aytadi. Merge qilish yoki merge'ni kutib
  PR'ni kuzatib turish kerak emas.

## Yangi o'yin qo'shish

**"Topish" turidagi o'yin** (X ni top!): `content/<mavzu>.ts` (toifalar + darajalar),
`games/<id>/art.ts` (SVG), `games/<id>/logic.ts` (predmetlar), `games/<id>/index.ts` —
`createFindGame(...)` (namuna: `games/shapes-find/`). Kod yozish deyarli kerak emas.

**Boshqa turdagi o'yin:**

1. `src/games/<id>/logic.ts` — sof mantiq + `logic.test.ts`.
2. `src/games/<id>/index.ts` — `export default` `GameFactory` (namuna: `games/colors-find/`).
   `celebrate()/encourage()` (`engine/feedback`), raund boshida `confetti().clear()`, oxirida `api.finish()`.
   O'yin CSS'i o'yin papkasida (lazy chunk bilan keladi).
3. Matnlar → `content/phrases.ts`; keyin `npm run ovozlar`.
4. `games/registry.ts` ga meta qo'sh; e2e test yoz; ROADMAP'da belgilab qo'y.

## Changelog

- **0.1.0 — 0-bosqich (poydevor), 2026-09-29**
  - Vite 8 + TS 6 (strict), ESLint 10 + Prettier, Vitest 5 (happy-dom), Playwright 1.63.
  - Dizayn tokenlari, Nunito lotin subseti + okina tuzatish shrifti, bola himoyasi.
  - PWA (portrait, precache, jim yangilanish), CSP meta, ikonalar, bundle byudjeti.
  - Engine: audio unlock, voice zanjiri (fayl → uz TTS → jim, dev caption), sfx sintezi,
    WAAPI animatsiyalar, konfetti pool, feedback, scope, storage.
  - Ekranlar: start ("Boshlash ▶"), yosh tanlash, yosh menyusi / "Tez orada", sozlamalar (ota-ona darvozasi).
  - O'yin: 3–4 yosh "Ranglarni topish" (5 raund, 4 rang, 8 SVG predmet, tafakkur iboralari).
  - 56 unit test, 12×2 e2e test (Pixel 5, 360×640). Bosh JS 11 KB gzip.
  - CI (lint, typecheck, unit, OVOZLAR sinxron, build, e2e) + GitHub Pages deploy.
  - Repo public: git tarixi maxfiy ma'lumotlarga tekshirildi (toza). LICENSE (MIT, kod) +
    LICENSE-CONTENT.md (kontent — barcha huquqlar himoyalangan), README.
    Sayt: https://shohruh459.github.io/Bilimli-bolajon/

- **0.2.0 — Ranglar: darajalar, 2026-09-29**
  - 3 daraja: 1) qizil, sariq, koʻk, yashil; 2) + toʻq sariq, binafsha; 3) + pushti, jigarrang, oq, qora.
    3-darajada 4 ta predmet va 6 raund. Har darajaning yangi ranglari albatta chiqadi.
  - Daraja tanlash ekrani (qulf + yig'ilgan yulduzlar), yakunda "N-daraja ochildi!".
  - 12 ta yangi SVG predmet; o'yin rasmlari o'yin chunk'iga ko'chirildi (bosh bundle yengillashdi).
  - 21 ta yangi ibora (jami 51), OVOZLAR.md avtomatik.
  - Router: `#/oyin/<id>/<daraja>`; `GameApi.level/play`, `finish({ starKey, note })`.

- **0.3.0 — Shakllarni topish + umumiy "topish" engine, 2026-09-29**
  - Refaktor: `engine/levels.ts`, `engine/find-logic.ts`, `engine/find-game.ts`, `ui/level-picker.ts`.
    Ranglar o'yini endi faqat kontent + konfiguratsiya; xulqi o'zgarmadi (e2e isbotladi).
  - "Shakllarni topish": 1) doira, kvadrat, uchburchak; 2) + yulduz, yurak; 3) + to'g'ri to'rtburchak, oval, yarim doira. 17 ta SVG predmet. Olti burchak → 6–7 yosh (ROADMAP).
  - Kvadrat va to'g'ri to'rtburchak bir raundda chiqmaydi (`SHAPE_EXCLUSIVE`, unit test 2000 seed).
  - Daraja iboralari umumiy (`daraja.tanla`, `daraja.yopiq`); 27 ta yangi ibora (jami 78).
  - 106 unit test, 24×2 e2e test.

- **0.4.0 — Hayvon ovozlari, 2026-09-30**
  - 3–4 yosh "Hayvonlar": Tanishuv (hayvonni bos → ovoz, nom, tafakkur) + 3 daraja:
    1. mushuk, it, sigir, xoʻroz; 2) + qoʻy, ot, oʻrdak, qurbaqa; 3) + echki, eshak, tovuq, asalari (4 variant, 6 raund).
  - Qoʻy↔echki, xoʻroz↔tovuq bir raundda chiqmaydi (unit test 2000 seed + e2e).
  - 12 ta SVG hayvon; tafakkur iboralari "Sigir bizga sut beradi" shaklida (hayvonga rahmat yo'q).
  - Engine: `audioAsk`, `cue`, `canTarget`/`isPlayable`, `extra`/`modes`, klip ovozlar, "tayyorlanmoqda".
  - Ovoz fayllari hali yo'q (Commons tarmoqdan yopiq) — o'yin buzilmaydi: Tanishuv taqlid iborasi bilan,
    darajalar "tayyorlanmoqda". `docs/ATTRIBUTIONS.md` + test, `scripts/process-sounds.py`.
  - 40 ta yangi ibora (jami 118).

- **0.5.0 — Vaqtinchalik sun'iy ovoz + hayvonlar nom bilan, 2026-10-24**
  - TTS quvuri `shohruh459/Video_montaj` dan ko'chirildi: VoiceStudio/OmniVoice, `ASOSIY-ayol-past`,
    seed 42. `tts-plan.ts` (qo'lda yozilganni himoya, diniy rad, eskirgan matn, matn qoidalari),
    `gen-tts.py` (WAV → MP3 mono 64 kbps, −16 LUFS), manifest `tts.json`. Soxta backend bilan
    boshidan oxirigacha sinaldi; haqiqiy model hali ishga tushirilmagan (tarmoq yopiq).
  - Sozlamalarda sun'iy ovoz oshkor qilinadi; OVOZLAR.md da 🤖 belgisi.
  - Hayvonlar: "Sigirni top!" / "Bu — sigir!"; taqlid iboralari, klip kodi, Commons rejasi
    (`process-sounds.py`, `src/assets/sounds/`, ATTRIBUTIONS testi) olib tashlandi.

- **0.5.1 — Egasi tuzatishlari, 2026-10-25**
  - Shakllar 2-daraja: yurak → **romb** (varrak, pahlava) + **olti burchak** (asal katagi, qalam);
    kvadrat ↔ romb bir raundda emas (unit test 2000 seed, 2- va 3-daraja). Diniy kartasi: yurak →
    oltin yarim oy va yulduzlar.
  - "Koʻk shar osmonga uchadi" (havo bilan to'ldirilgan shar uchmaydi) → "Koʻk shar yengil va dumaloq!".
  - "Ofarin" talaffuzi (`say`), `tts:reja --tozala` (o'chirilgan iboralarning TTS fayllari).

- **0.6.0 — 3–4 yosh yakunlandi, 2026-10-25**
  - "Katta — kichik": 1) 2 o'lcham 2) 3 3) 4 (yaqinroq), bitta predmet (olma, baliq, ayiqcha, mushuk,
    o'rdak, koptok); faqat "Eng kattasini / eng kichigini top!".
  - "Sanash 1–5": 1) 1–3 2) + 4 3) + 5 (4 karta); "Qayerda ikkita?" + katta raqam; to'g'ri javobdan
    keyin "Bir. Ikki. Ikkita!" (har son ~1 s).
  - Engine: `FindItem.group`, `minTargets`; TTS: ko'p qatorli `say`, generatsiyada qayta urinish.
  - 18 ta yangi ibora (jami 139), 147 unit, 37×2 e2e test.

- **0.7.0 — Yangi alifbo + 5 yosh, 2026-10-28**
  - Butun ilova yangi o'zbek alifbosida (O'RQ-1184): Ö Ğ Ş Ç; Ğ/Ş uchun 3 KB qo'shimcha shrift.
    TTS'ga eski yozuv yuboriladi → 139 ta ovoz qayta yaratilmadi (`tts:reja` "faqat-yozuv" — manifest yangilanadi).
  - 5 yosh: Harflar (28 harf, 4 daraja + Alifbo), Raqamlar 1–10 (3 daraja), Juftini top (3 daraja),
    Ketma-ketlik (3 daraja). `engine/level-game.ts`.
  - 87 ta yangi ibora (jami 226). Sozlamalardagi TTS manifesti alohida chunk (bosh JS 20.3 KB).
  - 173 unit, 47×2 e2e test. Precache ~2.95 MB — ovozlarni yosh bo'yicha keshlash rejasi vaqti yaqin.

- **0.8.0 — 5 yosh "Chiziqlar", 2026-11-01**
  - Barmoq bilan chizish engine'i (`trace-logic` + `trace-pad`), 3 daraja × 5 mashq, 13 ta shakl.
  - 16 ta yangi ibora (jami 242) — hali ovozsiz (TTS backend bu sessiyada o'rnatilmadi).

- **0.9.0 — 6–7 yosh "Husnixat" (kichik yozma harflar), 2026-11-01**
  - 26 ta kichik yozma harf (Ş, Ç dan tashqari), 5 daraja daftar tartibida; o'zimiz chizgan yo'llar
    (`games/handwriting/glyphs.ts`), qiyalik + daftar chiziqlari, burchakda bosma harf.
  - `trace-pad`: bir nechta chiziq (i, j nuqtasi, t ko'ndalangi, x, ö, ğ), "nuqta" — bitta tegish.
  - `traceMove`: eng uzoq emas, yo'l bo'ylab barmoqqa yaqinlashguncha yuradi — o'z ustidan
    qaytadigan chiziqlarda (a, n, m, u, p) sakrab ketmaydi (unit test: titrab yurish bilan).
  - Daraja ekrani 5+ darajada ikki ustun (`lp--grid`); 6–7 yosh endi "Tez orada" emas.
  - 29 ta yangi ibora (jami 271) — hali ovozsiz.

- **0.10.0 — "Ilm boği": yangi dizayn, 1-bosqich, 2026-12-23**
  - Bog' (bosh ekran), laylakcha maskot, nihol, yosh bir marta tanlanadi, Diniy bo'lim yashirildi.
  - Baloo 2 sarlavha shrifti, yangi fon va ilova ikonkasi; daraja va o'yin ekranlari mantig'i o'zgarmadi.
  - 10 ta yangi ibora (`nihol.*`, `amal.*`) — hali ovozsiz; `home.tanla`, `soon.tez-orada` olib tashlandi.
  - Keyingisi (2-bosqich): Sanash va Hayvonlarni sahnaga ko'chirish, so'ng 3–5 bola bilan sinash.
    Sinovgacha yangi o'yin qo'shilmaydi.

- **0.11.0 — 3D ko'rinish, 1-bosqich, 2026-12-25**
  - Bog' (3 yosh), start, nihol (6 bosqich), 11 ta joy, laylakcha va 12 hayvon — oldindan chizilgan 3D rasmlar.
  - O'yin mantig'i, matn va ovozlar o'zgarmadi. Offline: `webp` ham precache'da. Rasmlar uchun byudjet tekshiruvi.
  - Keyingisi: egasi ko'rib chiqadi → Ranglar va Shakllar predmetlari.

- **0.12.0 — 3D ko'rinish, 2-bosqich: predmetlar, 2026-12-25**
  - Ranglarning 20 predmeti, koptok va yulduz 3D: Ranglar, Sanash, Katta-kichik. `src/ui/art.ts` olib tashlandi.
  - Rang aniqligi `tools/rasm3d/rang.py` bilan o'lchanadi: rasm o'z toifasi rangiga eng yaqin bo'lishi shart.
  - Oq predmetlar (qor odam, bulut) ko'kish hoshiya bilan — oq kartada ko'rinadi. Keyingisi: Shakllar predmetlari.

- **0.13.0 — 3D ko'rinish, 3-bosqich: shakllar, 2026-12-25**
  - Shakllarning 19 predmeti 3D, old tomondan chizilgan. Siluet `tools/rasm3d/shakl.py` bilan 9 ta shakl bilan
    solishtiriladi: o'z shakliga eng o'xshash bo'lishi shart. Rasmlar byudjeti jami 1500 KB ga oshirildi.
- **0.14.0 — 3D ko'rinish, 4-bosqich (oxirgi): ekranlar, 2026-12-26**
  - O'yin, daraja, yakun, yosh va sozlamalar foni — bitta sokin 3D tekislik (`maydon.webp`, `body` fonida takrorlanadi).
  - 3D yulduzcha va qulf (`tools/rasm3d/belgilar.py`), yakunda laylakcha. Yotiq telefonda kartalar yonma-yon.
- **0.15.0 — yetishmagan ovozlar, 2026-12-26**
  - Nihol, amal, Chiziqlar, Husnixat: 55 ta sun'iy ovoz (jami 279/279). `gen-tts.py --lokal` — backend'siz.
  - Bitta undoshli harf nomi gap boshida yutilsa, `say` da "Endi … harfini yoz!" (ekranda `text` o'zgarmaydi).
- **0.16.0 — "Qöşiş — ayiriş" (6–7 yosh), 2026-12-27**
  - `games/add-sub/`: 5 gacha → 10 gacha → ayirish. Avval predmetlar (keladi/ketadi), keyin misol va 3 javob;
    xatoda birga sanaladi, 2 xatodan keyin raqam bilan. Natija ovozi — mavjud `raqamlar.bu.*`.
  - 6–7 yosh sahnasi (`fon67`) qayta chizildi: 2 joy + keyingi o'yin uchun bo'sh joy [222, 268, 134, 148].
- **0.17.0 — "Böğinlab öqiş" (6–7 yosh), 2026-12-29**
  - `games/syllables/`, so'zlar `content/words.ts` (26 ta, faqat tayyor rasmi borlari): o'qib rasmini topish →
    2 bo'g'indan → 3 bo'g'indan so'z yasash. Ortiqcha bo'g'in boshqa so'z yasamaydi (`extraTiles`).
  - So'z ovozi bo'g'inlab: `say` da har bo'g'in alohida qatorda ("Ol.\nMa.\nOlma!") — bitta qatorda juda tez chiqadi.
- **0.17.1, 2026-12-29** — "ğildirak" imlosi tuzatildi (egasi topdi). Yangi so'z qo'shilganda imlo lug'atdan tekshiriladi, ayniqsa Ğ/Ö.
- **0.18.0 — film kabi ochilish, 2026-12-29**
  - `app/screens/kirish.ts`: tong → kamera bog'ga tushadi → laylakcha uchib qo'nadi (3 kadr) → gullar → nom → tugma.
    To'liq (7,6 s) faqat birinchi safar, ekranga tegsa o'tadi; keyin ~2 s, tugma darrov tayyor. Faqat transform/opacity.
  - Brauzer bosishgacha ovoz chiqarmaydi: kuy (`sfx.enter`) "Boğga kir" bosilganda, kamera yaqinlashadi.
  - Testlarda film `storageState` bayrog'i bilan qisqa; to'liq film — `tests/e2e/kirish.spec.ts`.
- **0.19.0 — jonli bog', Soat, O'rik terish, ota-ona natijalari, 2026-12-29**
  - Jonli bog' (`app/screens/jonli.ts`): kapalaklar, tebranadigan daraxt, laylakchaga tegsa uchib aylanib keladi.
    `fon67` dagi o'rik daraxti endi fonda emas — alohida tebranadigan rasm (bir xil joyda, 4,200,112).
  - "Soat" (6–7, `games/clock`): 1) siferblat → "3:00" 2) "3:00" → siferblat 3) yarim. Yordam: kerakli mil "nafas oladi".
  - "O'rik terish" (3–4, `games/pick`): "Sanash" ichidagi rejim (`#/oyin/sanash/orik`), yulduzi `sanash.orik`.
  - Natijalar (`app/screens/natijalar.ts`, darvoza ortida): oxirgi 7 kun, yulduzlar, tavsiya. Kunlik hisob
    `ilmli:v1:kunlar` (31 kun) — faqat qurilmada; "tozalash" uni ham o'chiradi.
- **0.24.0 — tez ochilish, dam olish, bog'dagi o'yinlar, Topishmoqlar, bosh harflar, 2026-12-29**
  - Ovozlar yosh bo'yicha saqlanadi (yuqoridagi "Ovozlarni keshlash").
  - Dam olish eslatmasi: `engine/rest.ts` (sof), `app/screens/dam.ts`; ota-ona yoqadi (default o'chirilgan).
    `app.ts` faqat ekran almashganda tekshiradi — o'yin o'rtasida uzilmaydi. Holat `dam` kaliti,
    har bolaniki alohida; "Kim öynaydi?" dan keyin tekshiriladi.
  - Kichik o'yinlar mavjud o'yin ichida (`extras` + `modes`): "Gul ekish" (`games/plant`, `ranglar.gul`),
    "Bekinmachoq" (`games/hide`, `hayvonlar.bekin`), "Quramiz" (`games/build`, `shakllar.qur`).
    Umumiy qobiq — `engine/round-shell.ts`; rasmlari `assets/rasm/oyin`.
  - "Topishmoqlar" (6–7, `games/riddles`): ortiqchasi → bo'sh katak → og'zaki topishmoq.
  - Bosh harflar: `husnixat-bosh` (registry'da `parent` — bog'da ko'rinmaydi), yulduzi `husnixat.bosh.N`.
    Shakl namunasi — "Yozuv daftari II qism" (Azizova, Uvarova, 2024), 58-bet; yo'llarni o'zimiz chizganmiz.
  - Nihol, dam va ota-ona ekranlari lazy.
  - Koinot/O'rmon ko'rinishlariga moslandi; 42 ta yangi ibora Gapiring v2 ovozida qayta yozildi.
- **0.25.0 — bola holati (ota-ona ekrani), 2027-01-01**
  - Raunddagi **birinchi** javob yoziladi: `addJavob(o'yin, mavzu, tanlagani)` → `engine/bilim.ts` (sof), holat
    `bilim` kaliti (har bolaniki alohida, faqat qurilmada). Har mavzudan oxirgi 10 ta, kunlik hisob 14 kun.
  - Biladi ≥ 80%, Örganyapti ≥ 55%, pasti — Yordam kerak; 8 tadan kam javobda xulosa yo'q. Bolaga ko'rsatilmaydi.
  - **Yangi o'yin/mavzu qo'shilsa**: `addJavob` chaqirilsin va `app/screens/holat-matni.ts` ga nomi + uy mashqi
    (test tekshiradi). Yozish, chizish, xotira — `MASHQ`, baholanmaydi.
  - Keyingi qism (egasi ma'qullagan reja): "Yulduzli sinov" va 5, 6–7 yoshda yopiq joylar; 3–4 yoshda hech narsa yopilmaydi.

- **0.26.0 — Telegram mini app, 2027-01-01**
  - `engine/telegram.ts`: Telegram skripti **ulanmaydi** (CSP 'self'), buyruqlar to'g'ridan-to'g'ri yuboriladi:
    pastga surish yopmaydi, yopishda so'raydi. `tgWebAppData` (foydalanuvchi ma'lumoti) o'qilmaydi, saqlanmaydi.
  - `app/screens/ekranga.ts`: ota-ona ekranida "Telefon ekraniga qöşiş". Telegram, brauzer va ekrandagi ilova
    xotirasi alohida — yulduzlar ko'chmaydi.
  - `APP_VERSION` endi package.json bilan testda solishtiriladi.

- **0.27.0 — foizli yuklanish, harf kartalari, 2027-01-01**
  - `index.html` ichida birinchi kadr (`.yuk`), `main.ts` start rasmlarini foizi bilan kutadi (≤ 10 s); bog'ga birinchi
    kirishda `screens/tayyorlash.ts` — rasm + shu yosh ovozlari; 8 s dan keyin "Kutmasdan kiriş". Hammasi saqlangan
    bo'lsa ekran chiqmaydi. Yangi versiyaga o'tganda "Yangi versiya oçilmoqda".
  - Ovoz avval `ovoz` keshidan olinadi (Telegram ichida SW bo'lmasligi mumkin); yuklanmagan ovoz keyin yana urinadi.
  - Harf kartasida katta + kichik harf bitta markazlangan yozuv: D, M, Ö kesilmaydi.
  - `harflar.top.e` "A" deb eshitilar edi — yangisi egasi tanlagach qo'yiladi. Qisqa iborada bitta unli ASR bilan tekshirilsin.
