# "Kichkina musulmonlar" — multfilm

> Multfilm bo'yicha qarorlar, qoidalar va montaj saboqlari. Har muhim qadamdan keyin yangilanadi.
> Qismlar: `docs/multfilm/`. Kod: `tools/multfilm/`.

## Holat

| Qism | Nomi                                                                      | Ssenariy       | Dalillar    | Rasmlar | Ovoz              | Video    |
| ---- | ------------------------------------------------------------------------- | -------------- | ----------- | ------- | ----------------- | -------- |
| 1    | [Bitta suv, ming xil meva](multfilm/01-bitta-suv.md)                      | egasiga ma'qul | TEKSHIRUVDA | bor     | qoralama (sun'iy) | qoralama |
| 2    | [Momiq nega jim?](multfilm/02-momiq-chanqadi.md) (3–4 yosh)               | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |
| 3    | [Ko'rinmas mehmonlar](multfilm/03-korinmas-mehmonlar.md) (3–4 yosh)       | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |
| 4    | [Bir qoshiq asalning siri](multfilm/04-asal-siri.md) (5 yosh)             | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |
| 5    | [Quyosh qayerga ketdi?](multfilm/05-quyosh-qayerga-ketdi.md) (5 yosh)     | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |
| 6    | [Mitti nega yiqilmaydi?](multfilm/06-mitti-nega-yiqilmaydi.md) (6–7 yosh) | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |
| 7    | [Eng birinchi ovoz](multfilm/07-birinchi-ovoz.md) (6–7 yosh)              | qoralama       | TEKSHIRUVDA | yo'q    | yo'q              | yo'q     |

## Qarorlar

- **Usul:** tayyor rasmlar kod bilan jonlantiriladi (OpenCV + ffmpeg), kredit kerak emas.
  Blender kutubxonasi (`bpy`) ochildi, lekin bu sifatdagi qahramonlarni unda noldan yasash rejada yo'q.
- **Format:** 16:9, 1280×720, 24 kadr/s. Har qism 3–3,5 daqiqa.
- **Tovush:** musiqa yo'q, faqat tabiat tovushlari va gap. Rasmdagi nota belgilari o'chiriladi.
- **Har qism tartibi:** jumboq → izlanish → ilm → dalil → amal → kattalar uchun 15 soniya.
  Javob darrov aytilmaydi; savoldan keyin 3 soniya jimlik — tomoshabin bola o'zi javob beradi.
- **Birinchi reja** ("Bizni kim yaratgan?" suhbati) bekor bo'ldi: sodda, qiziq emas, dalilsiz edi.

## Qahramonlar (hamma qismda bir xil)

| Qahramon | Ko'rinishi                                                     |
| -------- | -------------------------------------------------------------- |
| Yusuf    | qora do'ppi, oq naqsh; oq uzun ko'ylak, qora shim              |
| Maryam   | och, gulli ro'mol; pushti gulli ko'ylak                        |
| Ona      | pushti ro'mol; binafsha, kashtali ko'ylak                      |
| Dada     | qora do'ppi, soqol; oq ko'ylak (1-qismda yo'q)                 |
| Momiq    | jigarrang-oq mushukcha, qizil bo'yinbog', qo'ng'iroqcha        |
| Mitti    | sariq qushcha                                                  |
| Joy      | ustunli ayvon, gulzor, anor va o'rik daraxtlari, uzoqda masjid |

Eski muqovadagi ko'rinish (oq do'ppi, yashil nimcha, ko'k qush) ishlatilmaydi.

## Diniy matn qoidasi

1. Oyat, hadis, duo matnini AI **to'qimaydi**. Egasi qarori (2026-12-25): o'zbekcha qoralama tayyorlanadi, egasi uni
   masjid yoki diniy idoraga tekshirtiradi → [multfilm/USTOZGA.md](multfilm/USTOZGA.md). Oyat tarjimasi nashr etilgan
   tarjimadan aynan olinadi; hadisning faqat qisqa mazmuni yoziladi. Tasdiqqacha ular videoga ham, ilovaga ham kirmaydi.
2. Matnni egasi ustoz tasdiqlagan manbadan kiritadi → `docs/DINIY-MATNLAR.md` jarayoni.
3. Ilmiy izoh oyatning tafsiri sifatida emas, yonma-yon, tafakkur sifatida beriladi.
4. Oyat, hadis, duo sun'iy ovoz bilan o'qitilmaydi. Alloh haqidagi gaplarni ham jonli odam o'qishi tavsiya etiladi.
5. Payg'ambarlar, farishtalar va sahobalar tasvirlanmaydi.

## Ovoz

- Tavsiya: gaplarni jonli odam o'qiydi. Og'iz harakati vaqti yozuvdan olinadi.
- Boshqa multfilm yoki aktyor ovozi nusxalanmaydi. Sun'iy ovoz faqat ovoz egasining roziligi bilan.
- Sun'iy ovoz modeli notijoriy (`docs/TTS.md`) — ilova yoki multfilm pullik bo'lsa ishlatib bo'lmaydi.
- **Ovoz namunalari va yozuvlari repoga qo'yilmaydi** (repo public), ayniqsa bolalarniki.

## Montaj saboqlari (takrorlanmasin)

| Kamchilik                            | Sababi                                     | Yechim                                                                                       |
| ------------------------------------ | ------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Bosh qimirlasa, do'ppi joyida qoladi | bosh yumshoq ellips bilan burilgan         | odam silueti fondan ajratiladi; do'ppidan iyakkacha og'irlik 1 (yaxlit), yoqada 0 ga tushadi |
| Yumilgan ko'zda oqish yoki qora dog' | rang noto'g'ri joydan yoki sochdan olingan | atrofdagi faqat teri piksellaridan silliq rang (`fit`), burma va kiprik alohida chiziladi    |
| Og'iz yopilganda iyak buziladi       | og'iz bilan birga iyak ham tortilgan       | og'iz alohida qatlam: ostiga teri, ustiga cho'ziladigan og'iz                                |
| Og'iz to'liq yopilmaydi              | faqat kichraytirilgan                      | yopiq holatda lab chizig'i chiziladi; shakl harfga qarab (a, o, u, i, e, m/b/p)              |
| Bosh chetida fon surkaladi           | bosh orti `inpaint` bilan to'ldirilgan     | fon boshqa kadrlardan olinadi (hovli hamma rasmda bir joyda), odamlar chiqarib tashlanadi    |
| Kadr chetida ko'zgudek takror        | kamera rasm chegarasidan chiqqan           | kamera to'rtburchagi rasm ichida qoladi                                                      |

**Hali qilinmagan:** bu yechimlar faqat Yusuf portretida. Maryam, Ona va umumiy kadrlar ham shu usulga o'tkaziladi.

### Yuborishdan oldin tekshiruv

Egasi aytishini kutmasdan, har videoda shu kadrlar kattalashtirib ko'riladi; "yetarli" deb yuborilmaydi:

- [ ] bosh eng ko'p chapga va o'ngga qiyshaygan: do'ppi/ro'mol, quloq, soch birga
- [ ] ko'z yarim va to'liq yumilgan: dog' yo'q
- [ ] og'iz yopiq, "u" va "a": iyak buzilmagan
- [ ] bosh cheti va kadr cheti toza
- [ ] yozuv yuzni to'smaydi, matn ssenariy bilan bir xil
- [ ] video boshidan oxirigacha ochiladi (`ffmpeg -v error -i fayl -f null -`)

AI tovushni eshita olmaydi: ovoz va talaffuzni egasi tekshiradi.

## Keyingi reja (egasi, 2026-12-25)

Hozir ish **o'yin tomonida** (`docs/ROADMAP.md`, "3D ko'rinish"). Multfilm quyidagi tartibda davom etadi.

**Ovozlar**

- **Ona:** hozirgi ovoz (`uz-UZ-MadinaNeural`), lekin **tezroq**: `ovozlar.py` da `-26%` o'rniga taxminan `-14%`. O' va g' — ʻ belgisi bilan (egasi tasdiqlagan).
- **Yusuf, Maryam:** OmniVoice bilan yaratilgan bola ovozi (hech kimdan ko'chirilmagan). Namunalar egasida; `language="uz"`,
  Yusuf `male, child, high pitch`, Maryam `female, child, high pitch`, `seed 1`. Birinchi gap namuna bo'ladi, qolganlari shu ovozda aytiladi.
- Mashhur multfilm qahramonlari yoki real odam ovozi ko'chirilmaydi. OmniVoice modeli CC BY-NC — loyiha notijoriy bo'lsagina.
- Alloh haqidagi gap, oyat va hadis — faqat jonli ovoz, ustoz tasdig'idan keyin.

**To'liq 3D**

1. Yusufning 3D modeli — egasi ko'radi. Yoqmasa, hozirgi aralash usul qoladi.
2. Yusuf 10 soniya gapiradi (lab, ko'z, qo'l, yangi ovoz).
3. Maryam, Ona, Momiq, Mitti, hovli.
4. 1-qismning past sifatli qoralamasi → 5. to'liq sifat → 6. 2–7-qismlar.

Tezlashtirish: hovli bir marta chiziladi, qahramonlar soniyasiga 12 kadrda; videokarta bo'lsa — undan foydalaniladi.
Ustozdan javob kutilyapti: oyat, hadis va "Bu xatni kim yozgan?" iborasi (`USTOZGA.md`).

## Kod

```bash
python3 -m venv .multfilm-work/venv
.multfilm-work/venv/bin/pip install -r tools/multfilm/requirements.txt   # ffmpeg ham kerak
# yozuv shrifti (Baloo 2): woff2 -> ttf
.multfilm-work/venv/bin/python -c "from fontTools.ttLib import TTFont as T; f=T('SHRIFT.woff2'); f.flavor=None; f.save('.multfilm-work/baloo.ttf')"
.multfilm-work/venv/bin/python tools/multfilm/portret.py s   # tekshiruv kadrlari
.multfilm-work/venv/bin/python tools/multfilm/portret.py     # video
.multfilm-work/venv/bin/python tools/multfilm/tovush.py .multfilm-work/fon.wav 28 3 8
```

`SHRIFT.woff2` — `@fontsource-variable/baloo-2` dagi `baloo-2-latin-wght-normal.woff2`.

### 1-qism qanday yig'iladi

| Fayl          | Vazifasi                                                                       |
| ------------- | ------------------------------------------------------------------------------ |
| `siluet.py`   | rasmdagi qahramonni fondan ajratadi (`img/m<raqam>.png`)                       |
| `qahramon.py` | rasmni jonlantiradi: og'iz, ko'z yumish, bosh, qo'l, barg, suv                 |
| `sahna3d.py`  | 3D sahnalar (Blender `bpy`): `meva`, `danak`, `dnk`, `unish`, `stakan`, `orik` |
| `render.sh`   | hamma 3D kadrni chizadi; to'xtasa, davomidan boshlaydi                         |
| `ovozlar.py`  | vaqtinchalik sun'iy ovozlar (`ovoz/`); jonli ovoz shu nom bilan qo'yiladi      |
| `aralash.py`  | tabiat foni, suv va ovozlar aralashmasi (musiqasiz)                            |
| `qism1.py`    | montaj va yozuvlar; `s 12.5 30` — tekshiruv kadrlari                           |

Tartib: `siluet` → `render.sh` va `ovozlar` → `aralash` → `qism1`. Papka `MULTFILM_DIR` orqali beriladi.

Tajribadan:

- **Tezlik (4–7 yosh):** gapli kadr kamida 5 soniya; gapdan oldin ~1 s, keyin 1–1,5 s tanaffus; nutq ~12–13 belgi/soniya; bitta kadrda bitta fikr.
- Bir suhbat bitta joyda, kesmasdan o'tadi. Yuzdan 3D ga och nur orqali o'tiladi (yuz tuproq yoki meva ustida erimasin).
- Sun'iy ovozga oʻ va gʻ haqiqiy ʻ belgisi (U+02BB) bilan beriladi: oddiy tirnoqda "urug'" "urug" bo'lib o'qiladi.
- Avval og'iz, keyin ko'z chiziladi: aks holda og'iz qatlami yumilgan ko'zni qayta ochib qo'yadi.
- 3D da "AgX" ranglarni yuvib yuboradi; "Khronos PBR Neutral" rasmlar bilan mos tushadi.
- Avval juft kadrlar chiziladi; toqlari yetishmasa, montaj ularni optik oqim bilan to'ldiradi.
- Alloh haqidagi gap, "Alhamdulillah", oyat va hadis sun'iy ovozda aytilmaydi: qoralamada faqat yozuv turadi.

**Rasm va videolar repoda yo'q** (`.multfilm-work/` git'ga kirmaydi): repo public, huquqi va pullik reja hal bo'lmagan.
Asl rasmlarni egasi o'zida saqlaydi va yangi sessiyada qayta yuklaydi. Nomlari: `yusuf.jpg`, `kadr-1…8.jpg`.

## Ochiq savollar (egasi hal qiladi)

- Multfilm tekin yoki bir martalik to'lovlimi? Amaldagi qoida: ilova pullik emas, xarid yo'q (`CLAUDE.md`).
- Video ilovaga qanday qo'shiladi? Taklif: ota-ona bir marta yuklab oladi (~30–45 MB), precache'ga kirmaydi.
- Rasmlar yasalgan dastur tijoriy foydalanishga ruxsat beradimi?
- Ilova maskoti laylakcha qoladimi yoki multfilm qahramonlari kiradimi?
