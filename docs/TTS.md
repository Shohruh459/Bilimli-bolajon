# Sun'iy ovoz (TTS)

Iboralar (`src/content/phrases.ts`) uchun o'zbekcha sun'iy ovoz. Diktor yozuvi tayyor bo'lsa, u TTS fayl o'rnini egallaydi.

| Qism       | Qiymat                                                                       |
| ---------- | ---------------------------------------------------------------------------- |
| Model      | Gapiring v2 (`islomov/gapi-uz-gapiring-v2`), CPU'da ishlaydi                 |
| Litsenziya | **CC BY 4.0** — tijoratga ham ruxsat, muallifni ko'rsatish shart             |
| Ovoz       | `f1 / assistant / warm` — ayol, iliq (`tools/tts/ovoz.json`), egasi tanlagan |
| Chiqish    | `src/assets/audio/uz/<kalit>.mp3` — mono 44.1 kHz 64 kbps, −16 LUFS          |
| Manifest   | `src/assets/audio/uz/tts.json` — qaysi fayl TTS ekanini faqat shu biladi     |

## Ishlatish

```bash
pip install gapiring "tokenizers<0.23" soundfile              # 1-muhit
pip install torch transformers                                # 2-muhit (tekshiruv; tokenizers versiyasi boshqa)
npm run tts:reja                                              # qaysi iboralar kerak: .tts-work/reja.json
python3 scripts/gen_gapiring.py --out .tts-work/yangi         # ovoz yozish, ilovaga hali tegmaydi
python3 scripts/ovoz_tekshir.py --dum .tts-work/yangi         # so'zdan keyingi ortiqcha tovushni ("kulgi") kesadi
python3 scripts/ovoz_tekshir.py .tts-work/yangi               # nutqni tanib, matn bilan solishtiradi
python3 scripts/gen_gapiring.py --ilovaga .tts-work/yangi     # ilovaga ko'chirish + manifest
npm run ovozlar                                               # docs/OVOZLAR.md
```

Tekshiruvda yomon chiqqan ibora: `gen_gapiring.py --only KALIT --variant 12 --out DIR` bir nechta nusxa yozadi,
`ovoz_tekshir.py --tanla DIR .tts-work/yangi` eng tozasini tanlaydi. Bir so'zli iboralarda bu ko'proq kerak bo'ladi.

Iborani qayta yozish: `npm run tts:reja -- --only praise.zor --force`. Ibora o'chirilsa: `npm run tts:reja -- --tozala`.

## Qoidalar (buzilmaydi)

- **Qo'lda yozilgan fayl ustidan yozilmaydi.** Manifestda yo'q, lekin papkada bor fayl — qo'lda yozilgan.
- **Diniy matn TTS bilan yaratilmaydi** (`tts-plan.ts` va `gen_gapiring.py` da ikki qavat himoya).
- **Matn o'zgarsa** fayl eskiradi: unit test yiqiladi.
- Notijoriy (NC) litsenziyali ovoz qo'yilmaydi: ilovada ixtiyoriy yordam kartasi bo'lishi mumkin.
- Raqam, sana, qisqartma — so'z bilan. Gap ≤ 20 so'z. Talaffuz uchun `phrases.ts` → `say`.
- Boshqa shaxsning ovozi faqat uning **yozma roziligi** bilan klonlanadi.
- Yakuniy talaffuzni loyiha egasi eshitib tasdiqlaydi.
