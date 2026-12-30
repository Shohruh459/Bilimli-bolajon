# Kontent litsenziyasi — Barcha huquqlar himoyalangan

**Copyright © 2026 Shohruh459. Barcha huquqlar himoyalangan (All rights reserved).**

Loyiha **kodi** MIT litsenziyasi ostida (`LICENSE`). Lekin quyidagi **kontent MIT'ga kirmaydi**.
Uni egasining yozma ruxsatisiz nusxalash, tarqatish, o'zgartirish yoki boshqa loyihalarda
(jumladan tijoriy) ishlatish mumkin emas.

| Kontent                 | Qayerda                                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Ovoz yozuvlari          | `src/assets/audio/**`                                                                                               |
| Rasmlar (SVG chizmalar) | `src/ui/garden-art.ts`, `src/games/**/art.ts` ichidagi SVG belgilashlar, `src/ui/icons.ts`, `public/icons/**`       |
| 3D rasmlar (WebP)       | `src/assets/rasm/**` (o'zimiz `tools/rasm3d/` kodi bilan yasaganmiz, tashqi model yoki rasm ishlatilmagan)          |
| Kontent matnlari        | `src/content/**` (iboralar, rang/yosh nomlari, UI matnlari), `docs/OVOZLAR.md`                                      |
| Multfilm ssenariylari   | `docs/MULTFILM.md`, `docs/multfilm/**`                                                                              |
| Nom va brend            | "Ilmli Bolajon" nomi, maskotlar (do'ppili laylakcha, fazogir, olmaxon), "Kichkina musulmonlar" nomi va qahramonlari |

`src/ui/garden-art.ts`, `src/games/**/art.ts` va `src/ui/icons.ts` fayllaridagi **dasturiy qism** (funksiyalar, tiplar) MIT
ostida. Ulardagi **SVG chizmalarning o'zi** esa himoyalangan.

## Istisnolar

- **Diniy matnlar** (`src/content/diniy.ts`, `docs/DINIY-MATNLAR.md`): arabcha matnlar,
  tarjimalar va ularning manbalari o'z mualliflari/nashriyotlariga tegishli. Bu fayl ularga
  huquq da'vo qilmaydi. Har bir matnning manbasi jadvalda ko'rsatiladi.
- **Sun'iy ovoz (TTS) fayllari** — `src/assets/audio/uz/tts.json` manifestida ro'yxatlangan fayllar.
  Ular **Gapiring v2** (Gapi, `islomov/gapi-uz-gapiring-v2`) modeli bilan yaratilgan; model va ovozlari **CC BY 4.0**
  (Kyutai Pocket TTS asosida), muallif `docs/ATTRIBUTIONS.md` va ilova Sozlamalarida ko'rsatiladi. Iboralar matni
  (`src/content/**`) himoyalangan. Qo'lda yozilgan ovoz yozuvlari bu istisnoga kirmaydi.
- **Nunito shrifti** (`src/assets/fonts/**`): SIL Open Font License 1.1 (`Nunito-OFL.txt`).
  `nunito-okina-wght-normal.woff2` va `nunito-yangi-harflar-wght-normal.woff2` (Ğ ğ Ş ş, latin-ext dan) ham
  shu litsenziya ostidagi qism/o'zgartirilgan versiyalar.
- **Baloo 2 shrifti** (`src/assets/fonts/baloo-2-*`): SIL Open Font License 1.1 (`Baloo2-OFL.txt`),
  faqat kerakli belgilar ajratilgan.
- **npm paketlari**: har biri o'z litsenziyasi ostida.

## Ruxsat so'rash

Kontentdan foydalanish uchun GitHub orqali murojaat qiling:
<https://github.com/Shohruh459/Bilimli-bolajon/issues>

---

_English summary:_ The source code is MIT-licensed (see `LICENSE`). Audio recordings, SVG
illustrations and icons, content texts, and the "Ilmli Bolajon" name and mascot are
© 2026 Shohruh459, **all rights reserved**, and may not be used without written permission.
Religious texts belong to their respective sources. Synthetic voice files listed in
`src/assets/audio/uz/tts.json` were generated with Gapiring v2 by Gapi (CC BY 4.0, based on Kyutai
Pocket TTS; see `docs/ATTRIBUTIONS.md`). The Nunito and Baloo 2 fonts are under SIL OFL 1.1.
