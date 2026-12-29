# Ovoz yozuvlari ro'yxati

> Bu fayl avtomatik yaratiladi: `npm run ovozlar` (manba — `src/content/phrases.ts`).
> Qo'lda tahrirlamang — matnni phrases.ts da o'zgartiring.

**Holat:** 0 / 410 qoʻlda yozilgan, 410 ta vaqtinchalik sunʼiy ovoz (🤖 TTS).

🤖 — sunʼiy ovoz (`docs/TTS.md`). Qoʻlda yozilgan fayl qoʻyilsa, uni manifestdan
(`src/assets/audio/uz/tts.json`) olib tashlang — keyin TTS unga hech qachon tegmaydi.

## Talablar

- Format: **MP3**, mono, 44.1 kHz, 64–96 kbps.
- Boshida va oxirida 0.1 s dan ortiq jimlik bo'lmasin (javob tez eshitilsin).
- Ovoz balandligi bir xil bo'lsin (normalize, taxminan −16 LUFS).
- Shovqinsiz xona, telefon mikrofoni yetarli. Mayin, quvnoq, sekinroq gapiring — tinglovchi 3–7 yoshda.
- Fayl nomi aynan jadvaldagidek bo'lsin va `src/assets/audio/uz/` ga qo'yilsin.
- Fayl yo'q bo'lsa ilova jim qoladi (boshqa til ovozi ishlatilmaydi); dev rejimida matn ekranda ko'rinadi.

## Ro'yxat

| Fayl                                 | Matn                                                          | Ohang                                  | Holat |
| ------------------------------------ | ------------------------------------------------------------- | -------------------------------------- | ----- |
| **start**                            |                                                               |                                        |       |
| `start.salom.mp3`                    | Salom, bolajon! Kel, birga öynaymiz!                          | quvnoq, iliq                           | 🤖    |
| **menu**                             |                                                               |                                        |       |
| `menu.tanla.mp3`                     | Qaysi öyinni öynaymiz?                                        | qiziqtiruvchi                          | 🤖    |
| **nihol**                            |                                                               |                                        |       |
| `nihol.suv-quy.mp3`                  | Niholingga suv quy!                                           | quvnoq                                 | 🤖    |
| `nihol.osyapti.mp3`                  | Qara, niholing ösyapti!                                       | hayratli                               | 🤖    |
| `nihol.daraxt.mp3`                   | Kiçkina niholdan katta daraxt ösdi!                           | hayratli, bayramona                    | 🤖    |
| `nihol.suv-kerak.mp3`                | Niholga suv kerak. Kel, öynab suv yiğamiz!                    | mayin                                  | 🤖    |
| **amal**                             |                                                               |                                        |       |
| `amal.gul.mp3`                       | Endi uyda: oyijon bilan gulga suv quy!                        | iliq                                   | 🤖    |
| `amal.oyinchoq.mp3`                  | Endi uyda: öyinçoqlaringni joyiga yiğ!                        | iliq                                   | 🤖    |
| `amal.dasturxon.mp3`                 | Endi uyda: dasturxon yozişga yordam ber!                      | iliq                                   | 🤖    |
| `amal.qol.mp3`                       | Endi uyda: ovqatdan oldin qölingni yuv!                       | iliq                                   | 🤖    |
| `amal.rahmat.mp3`                    | Endi uyda: oyijon va dadajonga rahmat ayt!                    | iliq                                   | 🤖    |
| `amal.dumaloq.mp3`                   | Endi uyda: uçta dumaloq narsa top!                            | qiziqtiruvchi                          | 🤖    |
| **praise**                           |                                                               |                                        |       |
| `praise.barakalla.mp3`               | Barakalla!                                                    | xursand                                | 🤖    |
| `praise.ofarin.mp3`                  | Ofarin!                                                       | xursand                                | 🤖    |
| `praise.zor.mp3`                     | Zör!                                                          | hayajonli                              | 🤖    |
| `praise.juda-yaxshi.mp3`             | Juda yaxşi!                                                   | iliq                                   | 🤖    |
| `praise.qoyil.mp3`                   | Qoyil!                                                        | hayratli                               | 🤖    |
| `praise.topding.mp3`                 | Töğri topding!                                                | xursand                                | 🤖    |
| **encourage**                        |                                                               |                                        |       |
| `encourage.yana.mp3`                 | Yana urinib kör!                                              | mayin, dalda                           | 🤖    |
| `encourage.hechqisi.mp3`             | Heçqisi yöq, yana bir bor!                                    | mayin                                  | 🤖    |
| `encourage.uddalaysan.mp3`           | Sen albatta uddalaysan!                                       | ishonch bilan                          | 🤖    |
| `encourage.diqqat.mp3`               | Diqqat bilan qara!                                            | mayin, sekin                           | 🤖    |
| **daraja**                           |                                                               |                                        |       |
| `daraja.tanla.mp3`                   | Qaysi darajani öynaymiz?                                      | qiziqtiruvchi                          | 🤖    |
| `daraja.tayyorlanmoqda.mp3`          | Bu daraja hali tayyorlanmoqda. Tez orada!                     | mayin                                  | 🤖    |
| `daraja.yopiq.mp3`                   | Bu daraja hali yopiq. Yana yulduzça yiğ, keyin oçiladi!       | mayin, dalda                           | 🤖    |
| **hint**                             |                                                               |                                        |       |
| `hint.mana.mp3`                      | Qara, u mana şu yerda!                                        | mayin, sirli                           | 🤖    |
| **finish**                           |                                                               |                                        |       |
| `finish.hammasi.mp3`                 | Hammasini topding! Sen haqiqiy aqlli bolajonsan!              | bayramona                              | 🤖    |
| `finish.yulduz.mp3`                  | Mana senga yulduzça!                                          | sovğa berayotgandek                    | 🤖    |
| **ranglar**                          |                                                               |                                        |       |
| `ranglar.intro.mp3`                  | Qani, ranglarni topamiz!                                      | quvnoq                                 | 🤖    |
| `ranglar.top.qizil.mp3`              | Qizil rangni top!                                             | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.sariq.mp3`              | Sariq rangni top!                                             | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.kok.mp3`                | Kök rangni top!                                               | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.yashil.mp3`             | Yaşil rangni top!                                             | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.toq-sariq.mp3`          | Töq sariq rangni top!                                         | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.binafsha.mp3`           | Binafşa rangni top!                                           | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.pushti.mp3`             | Puşti rangni top!                                             | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.jigarrang.mp3`          | Jigarrang rangni top!                                         | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.oq.mp3`                 | Oq rangni top!                                                | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.top.qora.mp3`               | Qora rangni top!                                              | aniq, rang sözini urğu bilan           | 🤖    |
| `ranglar.daraja-ochildi.mp3`         | Yangi daraja oçildi! Yangi ranglar seni kutmoqda!             | bayramona                              | 🤖    |
| **shakllar**                         |                                                               |                                        |       |
| `shakllar.intro.mp3`                 | Qani, şakllarni topamiz!                                      | quvnoq                                 | 🤖    |
| `shakllar.top.doira.mp3`             | Doirani top!                                                  | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.kvadrat.mp3`           | Kvadratni top!                                                | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.uchburchak.mp3`        | Uçburçakni top!                                               | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.yulduz.mp3`            | Yulduzni top!                                                 | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.romb.mp3`              | Rombni top!                                                   | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.olti-burchak.mp3`      | Olti burçakni top!                                            | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.togri-tortburchak.mp3` | Töğri törtburçakni top!                                       | aniq, sekinroq, şakl nomini urğu bilan | 🤖    |
| `shakllar.top.oval.mp3`              | Ovalni top!                                                   | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.top.yarim-doira.mp3`       | Yarim doirani top!                                            | aniq, şakl nomini urğu bilan           | 🤖    |
| `shakllar.daraja-ochildi.mp3`        | Yangi daraja oçildi! Yangi şakllar seni kutmoqda!             | bayramona                              | 🤖    |
| **hayvonlar**                        |                                                               |                                        |       |
| `hayvonlar.intro.mp3`                | Kel, hayvonlarni topamiz!                                     | quvnoq                                 | 🤖    |
| `hayvonlar.tanishuv.mp3`             | Hayvonlar bilan tanişamiz! Birini bos.                        | quvnoq                                 | 🤖    |
| `hayvonlar.daraja-ochildi.mp3`       | Yangi daraja oçildi! Yangi hayvonlar seni kutmoqda!           | bayramona                              | 🤖    |
| **hayvon**                           |                                                               |                                        |       |
| `hayvon.mushuk.nom.mp3`              | Bu — muşuk!                                                   | quvnoq                                 | 🤖    |
| `hayvon.mushuk.top.mp3`              | Muşukni top!                                                  | qiziqtiruvchi                          | 🤖    |
| `hayvon.mushuk.tafakkur.mp3`         | Muşuk uyimizni siçqonlardan asraydi.                          | iliq                                   | 🤖    |
| `hayvon.it.nom.mp3`                  | Bu — it!                                                      | quvnoq                                 | 🤖    |
| `hayvon.it.top.mp3`                  | Itni top!                                                     | qiziqtiruvchi                          | 🤖    |
| `hayvon.it.tafakkur.mp3`             | It uyimizni qöriqlaydi.                                       | iliq                                   | 🤖    |
| `hayvon.sigir.nom.mp3`               | Bu — sigir!                                                   | quvnoq                                 | 🤖    |
| `hayvon.sigir.top.mp3`               | Sigirni top!                                                  | qiziqtiruvchi                          | 🤖    |
| `hayvon.sigir.tafakkur.mp3`          | Sigir bizga sut beradi.                                       | iliq                                   | 🤖    |
| `hayvon.xoroz.nom.mp3`               | Bu — xöroz!                                                   | quvnoq                                 | 🤖    |
| `hayvon.xoroz.top.mp3`               | Xörozni top!                                                  | qiziqtiruvchi                          | 🤖    |
| `hayvon.xoroz.tafakkur.mp3`          | Xöroz ertalab hammani uyğotadi.                               | iliq                                   | 🤖    |
| `hayvon.qoy.nom.mp3`                 | Bu — qöy!                                                     | quvnoq                                 | 🤖    |
| `hayvon.qoy.top.mp3`                 | Qöyni top!                                                    | qiziqtiruvchi                          | 🤖    |
| `hayvon.qoy.tafakkur.mp3`            | Qöy bizga jun beradi.                                         | iliq                                   | 🤖    |
| `hayvon.ot.nom.mp3`                  | Bu — ot!                                                      | quvnoq                                 | 🤖    |
| `hayvon.ot.top.mp3`                  | Otni top!                                                     | qiziqtiruvchi                          | 🤖    |
| `hayvon.ot.tafakkur.mp3`             | Ot tez yuguradi va odamlarga yordam beradi.                   | iliq                                   | 🤖    |
| `hayvon.ordak.nom.mp3`               | Bu — ördak!                                                   | quvnoq                                 | 🤖    |
| `hayvon.ordak.top.mp3`               | Ördakni top!                                                  | qiziqtiruvchi                          | 🤖    |
| `hayvon.ordak.tafakkur.mp3`          | Ördak suvda çiroyli suzadi.                                   | iliq                                   | 🤖    |
| `hayvon.qurbaqa.nom.mp3`             | Bu — qurbaqa!                                                 | quvnoq                                 | 🤖    |
| `hayvon.qurbaqa.top.mp3`             | Qurbaqani top!                                                | qiziqtiruvchi                          | 🤖    |
| `hayvon.qurbaqa.tafakkur.mp3`        | Qurbaqa paşşalarni tutadi.                                    | iliq                                   | 🤖    |
| `hayvon.echki.nom.mp3`               | Bu — eçki!                                                    | quvnoq                                 | 🤖    |
| `hayvon.echki.top.mp3`               | Eçkini top!                                                   | qiziqtiruvchi                          | 🤖    |
| `hayvon.echki.tafakkur.mp3`          | Eçki bizga sut beradi.                                        | iliq                                   | 🤖    |
| `hayvon.eshak.nom.mp3`               | Bu — eşak!                                                    | quvnoq                                 | 🤖    |
| `hayvon.eshak.top.mp3`               | Eşakni top!                                                   | qiziqtiruvchi                          | 🤖    |
| `hayvon.eshak.tafakkur.mp3`          | Eşak oğir yuk taşiydi.                                        | iliq                                   | 🤖    |
| `hayvon.tovuq.nom.mp3`               | Bu — tovuq!                                                   | quvnoq                                 | 🤖    |
| `hayvon.tovuq.top.mp3`               | Tovuqni top!                                                  | qiziqtiruvchi                          | 🤖    |
| `hayvon.tovuq.tafakkur.mp3`          | Tovuq bizga tuxum beradi.                                     | iliq                                   | 🤖    |
| `hayvon.asalari.nom.mp3`             | Bu — asalari!                                                 | quvnoq                                 | 🤖    |
| `hayvon.asalari.top.mp3`             | Asalarini top!                                                | qiziqtiruvchi                          | 🤖    |
| `hayvon.asalari.tafakkur.mp3`        | Asalari bizga asal beradi.                                    | iliq                                   | 🤖    |
| **kattakichik**                      |                                                               |                                        |       |
| `kattakichik.intro.mp3`              | Kel, kattasini va kiçigini topamiz!                           | quvnoq                                 | 🤖    |
| `kattakichik.top.katta.mp3`          | Eng kattasini top!                                            | aniq, "katta" ni urğu bilan            | 🤖    |
| `kattakichik.top.kichik.mp3`         | Eng kiçigini top!                                             | aniq, "kiçik" ni mayin, ingiçka ovozda | 🤖    |
| `kattakichik.togri.katta.mp3`        | Ha, bu eng kattasi!                                           | xursand                                | 🤖    |
| `kattakichik.togri.kichik.mp3`       | Ha, bu eng kiçigi!                                            | xursand, mayin                         | 🤖    |
| `kattakichik.daraja-ochildi.mp3`     | Yangi daraja oçildi! Endi diqqat bilan qara.                  | bayramona                              | 🤖    |
| **sanash**                           |                                                               |                                        |       |
| `sanash.intro.mp3`                   | Kel, birga sanaymiz!                                          | quvnoq                                 | 🤖    |
| `sanash.qayerda.bir.mp3`             | Qayerda bitta?                                                | qiziqtiruvchi                          | 🤖    |
| `sanash.qayerda.ikki.mp3`            | Qayerda ikkita?                                               | qiziqtiruvchi                          | 🤖    |
| `sanash.qayerda.uch.mp3`             | Qayerda uçta?                                                 | qiziqtiruvchi                          | 🤖    |
| `sanash.qayerda.tort.mp3`            | Qayerda törtta?                                               | qiziqtiruvchi                          | 🤖    |
| `sanash.qayerda.besh.mp3`            | Qayerda beşta?                                                | qiziqtiruvchi                          | 🤖    |
| `sanash.son.bir.mp3`                 | Bir. Bitta!                                                   | sekin, har sonni aniq                  | 🤖    |
| `sanash.son.ikki.mp3`                | Bir, ikki. Ikkita!                                            | sekin, har sonni aniq                  | 🤖    |
| `sanash.son.uch.mp3`                 | Bir, ikki, uç. Uçta!                                          | sekin, har sonni aniq                  | 🤖    |
| `sanash.son.tort.mp3`                | Bir, ikki, uç, tört. Törtta!                                  | sekin, har sonni aniq                  | 🤖    |
| `sanash.son.besh.mp3`                | Bir, ikki, uç, tört, beş. Beşta!                              | sekin, har sonni aniq                  | 🤖    |
| `sanash.daraja-ochildi.mp3`          | Yangi daraja oçildi! Endi köproq sanaymiz!                    | bayramona                              | 🤖    |
| **harflar**                          |                                                               |                                        |       |
| `harflar.intro.mp3`                  | Kel, harflarni topamiz!                                       | quvnoq                                 | 🤖    |
| `harflar.daraja-ochildi.mp3`         | Yangi daraja oçildi! Yangi harflar seni kutmoqda!             | bayramona                              | 🤖    |
| `harflar.top.a.mp3`                  | A harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.a.mp3`                  | A — anor!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.b.mp3`                  | Be harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.b.mp3`                  | Be — baliq!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.d.mp3`                  | De harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.d.mp3`                  | De — daraxt!                                                  | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.e.mp3`                  | E harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.e.mp3`                  | E — eşik!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.f.mp3`                  | Fe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.f.mp3`                  | Fe — fil!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.g.mp3`                  | Ge harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.g.mp3`                  | Ge — gul!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.h.mp3`                  | He harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.h.mp3`                  | He — hovli!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.i.mp3`                  | I harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.i.mp3`                  | I — it!                                                       | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.j.mp3`                  | Je harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.j.mp3`                  | Je — jöja!                                                    | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.k.mp3`                  | Ke harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.k.mp3`                  | Ke — kitob!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.l.mp3`                  | Le harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.l.mp3`                  | Le — lola!                                                    | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.m.mp3`                  | Me harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.m.mp3`                  | Me — muşuk!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.n.mp3`                  | Ne harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.n.mp3`                  | Ne — non!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.o.mp3`                  | O harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.o.mp3`                  | O — olma!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.p.mp3`                  | Pe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.p.mp3`                  | Pe — paxta!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.q.mp3`                  | Qe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.q.mp3`                  | Qe — quyoş!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.r.mp3`                  | Re harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.r.mp3`                  | Re — rasm!                                                    | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.s.mp3`                  | Se harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.s.mp3`                  | Se — sigir!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.t.mp3`                  | Te harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.t.mp3`                  | Te — tovuq!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.u.mp3`                  | U harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.u.mp3`                  | U — uy!                                                       | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.v.mp3`                  | Ve harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.v.mp3`                  | Ve — varrak!                                                  | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.x.mp3`                  | Xe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.x.mp3`                  | Xe — xöroz!                                                   | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.y.mp3`                  | Ye harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.y.mp3`                  | Ye — yulduz!                                                  | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.z.mp3`                  | Ze harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.z.mp3`                  | Ze — zinapoya!                                                | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.oo.mp3`                 | Ö harfini top!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.oo.mp3`                 | Ö — ördak!                                                    | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.gg.mp3`                 | Ğe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.gg.mp3`                 | Ğe — ğildirak!                                                | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.sh.mp3`                 | Şe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.sh.mp3`                 | Şe — şar!                                                     | quvnoq, söz boşini çözib               | 🤖    |
| `harflar.top.ch.mp3`                 | Çe harfini top!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `harflar.soz.ch.mp3`                 | Çe — çumoli!                                                  | quvnoq, söz boşini çözib               | 🤖    |
| **raqamlar**                         |                                                               |                                        |       |
| `raqamlar.intro.mp3`                 | Kel, raqamlarni topamiz!                                      | quvnoq                                 | 🤖    |
| `raqamlar.daraja-ochildi.mp3`        | Yangi daraja oçildi! Endi kattaroq sonlar!                    | bayramona                              | 🤖    |
| `raqamlar.top.n1.mp3`                | Bir raqamini top!                                             | aniq                                   | 🤖    |
| `raqamlar.bu.n1.mp3`                 | Ha, bu — bir!                                                 | xursand                                | 🤖    |
| `raqamlar.top.n2.mp3`                | Ikki raqamini top!                                            | aniq                                   | 🤖    |
| `raqamlar.bu.n2.mp3`                 | Ha, bu — ikki!                                                | xursand                                | 🤖    |
| `raqamlar.top.n3.mp3`                | Uç raqamini top!                                              | aniq                                   | 🤖    |
| `raqamlar.bu.n3.mp3`                 | Ha, bu — uç!                                                  | xursand                                | 🤖    |
| `raqamlar.top.n4.mp3`                | Tört raqamini top!                                            | aniq                                   | 🤖    |
| `raqamlar.bu.n4.mp3`                 | Ha, bu — tört!                                                | xursand                                | 🤖    |
| `raqamlar.top.n5.mp3`                | Beş raqamini top!                                             | aniq                                   | 🤖    |
| `raqamlar.bu.n5.mp3`                 | Ha, bu — beş!                                                 | xursand                                | 🤖    |
| `raqamlar.top.n6.mp3`                | Olti raqamini top!                                            | aniq                                   | 🤖    |
| `raqamlar.bu.n6.mp3`                 | Ha, bu — olti!                                                | xursand                                | 🤖    |
| `raqamlar.top.n7.mp3`                | Yetti raqamini top!                                           | aniq                                   | 🤖    |
| `raqamlar.bu.n7.mp3`                 | Ha, bu — yetti!                                               | xursand                                | 🤖    |
| `raqamlar.top.n8.mp3`                | Sakkiz raqamini top!                                          | aniq                                   | 🤖    |
| `raqamlar.bu.n8.mp3`                 | Ha, bu — sakkiz!                                              | xursand                                | 🤖    |
| `raqamlar.top.n9.mp3`                | Toqqiz raqamini top!                                          | aniq                                   | 🤖    |
| `raqamlar.bu.n9.mp3`                 | Ha, bu — toqqiz!                                              | xursand                                | 🤖    |
| `raqamlar.top.n10.mp3`               | Ön raqamini top!                                              | aniq                                   | 🤖    |
| `raqamlar.bu.n10.mp3`                | Ha, bu — ön!                                                  | xursand                                | 🤖    |
| **juft**                             |                                                               |                                        |       |
| `juft.intro.mp3`                     | Bir xil ikkita rasmni top!                                    | qiziqtiruvçi                           | 🤖    |
| `juft.topding.mp3`                   | Juftini topding!                                              | xursand                                | 🤖    |
| `juft.daraja-ochildi.mp3`            | Yangi daraja oçildi! Endi kartalar köproq!                    | bayramona                              | 🤖    |
| **qator**                            |                                                               |                                        |       |
| `qator.intro.mp3`                    | Qatorga qara! Keyingisi qaysi?                                | qiziqtiruvçi                           | 🤖    |
| `qator.keyingisi.mp3`                | Keyingisi qaysi?                                              | qiziqtiruvçi                           | 🤖    |
| `qator.togri.mp3`                    | Ha, qator davom etdi!                                         | xursand                                | 🤖    |
| `qator.daraja-ochildi.mp3`           | Yangi daraja oçildi! Endi qatorlar uzunroq!                   | bayramona                              | 🤖    |
| **chiziq**                           |                                                               |                                        |       |
| `chiziq.intro.mp3`                   | Barmoğing bilan nuqtalar ustidan yur!                         | qiziqtiruvçi                           | 🤖    |
| `chiziq.boshla.mp3`                  | Yaşil nuqtadan boşla!                                         | mayin                                  | 🤖    |
| `chiziq.tik.mp3`                     | Tik çiziq çiz — yuqoridan pastga!                             | aniq                                   | 🤖    |
| `chiziq.yotiq.mp3`                   | Yotiq çiziq çiz — çapdan öngga!                               | aniq                                   | 🤖    |
| `chiziq.qiya.mp3`                    | Qiya çiziq çiz!                                               | aniq                                   | 🤖    |
| `chiziq.tepalik.mp3`                 | Tepalik çiz — yuqoriga, keyin pastga!                         | quvnoq                                 | 🤖    |
| `chiziq.arra.mp3`                    | Arra tişlarini çiz!                                           | quvnoq                                 | 🤖    |
| `chiziq.kosa.mp3`                    | Kosa çiz!                                                     | quvnoq                                 | 🤖    |
| `chiziq.koprik.mp3`                  | Köprik çiz!                                                   | quvnoq                                 | 🤖    |
| `chiziq.tolqin.mp3`                  | Dengiz tölqinini çiz!                                         | mayin                                  | 🤖    |
| `chiziq.ilgak.mp3`                   | Ilgak çiz — pastga, keyin qayril!                             | aniq                                   | 🤖    |
| `chiziq.doira.mp3`                   | Doira çiz — tepadan boşla!                                    | aniq                                   | 🤖    |
| `chiziq.oval.mp3`                    | Oval çiz — xuddi tuxumdek!                                    | quvnoq                                 | 🤖    |
| `chiziq.ilmoq.mp3`                   | Ilmoqlar çiz!                                                 | quvnoq                                 | 🤖    |
| `chiziq.spiral.mp3`                  | Şilliqqurtning uyini çiz!                                     | öyinqaroq                              | 🤖    |
| `chiziq.daraja-ochildi.mp3`          | Yangi daraja oçildi! Endi çiziqlar qiyinroq!                  | bayramona                              | 🤖    |
| **oqish**                            |                                                               |                                        |       |
| `oqish.intro.mp3`                    | Kel, böğinlab öqiymiz!                                        | quvnoq                                 | 🤖    |
| `oqish.top.mp3`                      | Sözni öqi va rasmini top!                                     | aniq                                   | 🤖    |
| `oqish.yasa.mp3`                     | Rasmga qara va böğinlardan söz yasa!                          | aniq                                   | 🤖    |
| `oqish.daraja-ochildi.mp3`           | Yangi daraja oçildi! Endi sözlarni özing yasaysan!            | tantanali, quvnoq                      | 🤖    |
| `oqish.soz.olma.mp3`                 | Ol-ma. Olma!                                                  | böğinlab, sekin                        | 🤖    |
| `oqish.soz.banan.mp3`                | Ba-nan. Banan!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.baliq.mp3`                | Ba-liq. Baliq!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.uzum.mp3`                 | U-zum. Uzum!                                                  | böğinlab, sekin                        | 🤖    |
| `oqish.soz.sabzi.mp3`                | Sab-zi. Sabzi!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.eshik.mp3`                | E-şik. Eşik!                                                  | böğinlab, sekin                        | 🤖    |
| `oqish.soz.qovun.mp3`                | Qo-vun. Qovun!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.sigir.mp3`                | Si-gir. Sigir!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.tuxum.mp3`                | Tu-xum. Tuxum!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.kitob.mp3`                | Ki-tob. Kitob!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.ordak.mp3`                | Ör-dak. Ördak!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.tarvuz.mp3`               | Tar-vuz. Tarvuz!                                              | böğinlab, sekin                        | 🤖    |
| `oqish.soz.tovuq.mp3`                | To-vuq. Tovuq!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.bulut.mp3`                | Bu-lut. Bulut!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.yulduz.mp3`               | Yul-duz. Yulduz!                                              | böğinlab, sekin                        | 🤖    |
| `oqish.soz.koptok.mp3`               | Kop-tok. Koptok!                                              | böğinlab, sekin                        | 🤖    |
| `oqish.soz.qarga.mp3`                | Qar-ğa. Qarğa!                                                | böğinlab, sekin                        | 🤖    |
| `oqish.soz.apelsin.mp3`              | A-pel-sin. Apelsin!                                           | böğinlab, sekin                        | 🤖    |
| `oqish.soz.qulupnay.mp3`             | Qu-lup-nay. Qulupnay!                                         | böğinlab, sekin                        | 🤖    |
| `oqish.soz.deraza.mp3`               | De-ra-za. Deraza!                                             | böğinlab, sekin                        | 🤖    |
| `oqish.soz.baqlajon.mp3`             | Baq-la-jon. Baqlajon!                                         | böğinlab, sekin                        | 🤖    |
| `oqish.soz.soyabon.mp3`              | So-ya-bon. Soyabon!                                           | böğinlab, sekin                        | 🤖    |
| `oqish.soz.ayiqcha.mp3`              | A-yiq-ça. Ayiqça!                                             | böğinlab, sekin                        | 🤖    |
| `oqish.soz.qurbaqa.mp3`              | Qur-ba-qa. Qurbaqa!                                           | böğinlab, sekin                        | 🤖    |
| `oqish.soz.gildirak.mp3`             | Ğil-di-rak. Ğildirak!                                         | böğinlab, sekin                        | 🤖    |
| `oqish.soz.muzqaymoq.mp3`            | Muz-qay-moq. Muzqaymoq!                                       | böğinlab, sekin                        | 🤖    |
| **qoshish**                          |                                                               |                                        |       |
| `qoshish.intro.mp3`                  | Kel, qöşamiz va ayiramiz!                                     | quvnoq                                 | 🤖    |
| `qoshish.qosh.mp3`                   | Yana qöşildi. Hammasi neçta böldi?                            | qiziqtiruvchi                          | 🤖    |
| `qoshish.ayir.mp3`                   | Bir neçtasi ketdi. Neçta qoldi?                               | qiziqtiruvchi                          | 🤖    |
| `qoshish.sana.mp3`                   | Kel, sanab köramiz!                                           | mayin, dalda bilan                     | 🤖    |
| `qoshish.daraja-ochildi.mp3`         | Yangi daraja oçildi! Endi yangi misollar!                     | tantanali, quvnoq                      | 🤖    |
| **soat**                             |                                                               |                                        |       |
| `soat.intro.mp3`                     | Kel, soatni öqişni örganamiz!                                 | quvnoq                                 | 🤖    |
| `soat.necha.mp3`                     | Qara, soat neça böldi?                                        | qiziqtiruvchi                          | 🤖    |
| `soat.kalta.mp3`                     | Kalta milga qara. U soatni körsatadi!                         | mayin, dalda bilan                     | 🤖    |
| `soat.pastda.mp3`                    | Uzun mil pastga tuşdi. Bu — yarim degani!                     | mayin, dalda bilan                     | 🤖    |
| `soat.daraja-ochildi.mp3`            | Yangi daraja oçildi! Endi yangi soatlar!                      | tantanali, quvnoq                      | 🤖    |
| `soat.bu.n1.mp3`                     | Soat bir böldi!                                               | xursand                                | 🤖    |
| `soat.bu.n2.mp3`                     | Soat ikki böldi!                                              | xursand                                | 🤖    |
| `soat.bu.n3.mp3`                     | Soat uç böldi!                                                | xursand                                | 🤖    |
| `soat.bu.n4.mp3`                     | Soat tört böldi!                                              | xursand                                | 🤖    |
| `soat.bu.n5.mp3`                     | Soat beş böldi!                                               | xursand                                | 🤖    |
| `soat.bu.n6.mp3`                     | Soat olti böldi!                                              | xursand                                | 🤖    |
| `soat.bu.n7.mp3`                     | Soat yetti böldi!                                             | xursand                                | 🤖    |
| `soat.bu.n8.mp3`                     | Soat sakkiz böldi!                                            | xursand                                | 🤖    |
| `soat.bu.n9.mp3`                     | Soat toqqiz böldi!                                            | xursand                                | 🤖    |
| `soat.bu.n10.mp3`                    | Soat ön böldi!                                                | xursand                                | 🤖    |
| `soat.bu.n11.mp3`                    | Soat ön bir böldi!                                            | xursand                                | 🤖    |
| `soat.bu.n12.mp3`                    | Soat ön ikki böldi!                                           | xursand                                | 🤖    |
| `soat.qaysi.n1.mp3`                  | Qaysi soat birni körsatyapti?                                 | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n2.mp3`                  | Qaysi soat ikkini körsatyapti?                                | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n3.mp3`                  | Qaysi soat uçni körsatyapti?                                  | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n4.mp3`                  | Qaysi soat törtni körsatyapti?                                | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n5.mp3`                  | Qaysi soat beşni körsatyapti?                                 | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n6.mp3`                  | Qaysi soat oltini körsatyapti?                                | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n7.mp3`                  | Qaysi soat yettini körsatyapti?                               | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n8.mp3`                  | Qaysi soat sakkizni körsatyapti?                              | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n9.mp3`                  | Qaysi soat toqqizni körsatyapti?                              | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n10.mp3`                 | Qaysi soat önni körsatyapti?                                  | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n11.mp3`                 | Qaysi soat ön birni körsatyapti?                              | qiziqtiruvchi                          | 🤖    |
| `soat.qaysi.n12.mp3`                 | Qaysi soat ön ikkini körsatyapti?                             | qiziqtiruvchi                          | 🤖    |
| `soat.yarim.n1.mp3`                  | Soat bir yarim böldi!                                         | xursand                                | 🤖    |
| `soat.yarim.n2.mp3`                  | Soat ikki yarim böldi!                                        | xursand                                | 🤖    |
| `soat.yarim.n3.mp3`                  | Soat uç yarim böldi!                                          | xursand                                | 🤖    |
| `soat.yarim.n4.mp3`                  | Soat tört yarim böldi!                                        | xursand                                | 🤖    |
| `soat.yarim.n5.mp3`                  | Soat beş yarim böldi!                                         | xursand                                | 🤖    |
| `soat.yarim.n6.mp3`                  | Soat olti yarim böldi!                                        | xursand                                | 🤖    |
| `soat.yarim.n7.mp3`                  | Soat yetti yarim böldi!                                       | xursand                                | 🤖    |
| `soat.yarim.n8.mp3`                  | Soat sakkiz yarim böldi!                                      | xursand                                | 🤖    |
| `soat.yarim.n9.mp3`                  | Soat toqqiz yarim böldi!                                      | xursand                                | 🤖    |
| `soat.yarim.n10.mp3`                 | Soat ön yarim böldi!                                          | xursand                                | 🤖    |
| `soat.yarim.n11.mp3`                 | Soat ön bir yarim böldi!                                      | xursand                                | 🤖    |
| `soat.yarim.n12.mp3`                 | Soat ön ikki yarim böldi!                                     | xursand                                | 🤖    |
| **orik**                             |                                                               |                                        |       |
| `orik.intro.mp3`                     | Kel, örik teramiz!                                            | quvnoq                                 | 🤖    |
| `orik.ter.n1.mp3`                    | Bitta örik ter!                                               | aniq                                   | 🤖    |
| `orik.ter.n2.mp3`                    | Ikkita örik ter!                                              | aniq                                   | 🤖    |
| `orik.ter.n3.mp3`                    | Uçta örik ter!                                                | aniq                                   | 🤖    |
| `orik.ter.n4.mp3`                    | Törtta örik ter!                                              | aniq                                   | 🤖    |
| `orik.ter.n5.mp3`                    | Beşta örik ter!                                               | aniq                                   | 🤖    |
| `orik.son.n1.mp3`                    | Bir!                                                          | sekin, aniq                            | 🤖    |
| `orik.son.n2.mp3`                    | Ikki!                                                         | sekin, aniq                            | 🤖    |
| `orik.son.n3.mp3`                    | Uç!                                                           | sekin, aniq                            | 🤖    |
| `orik.son.n4.mp3`                    | Tört!                                                         | sekin, aniq                            | 🤖    |
| `orik.son.n5.mp3`                    | Beş!                                                          | sekin, aniq                            | 🤖    |
| `orik.pishgan.mp3`                   | Faqat pişganini ter!                                          | mayin                                  | 🤖    |
| `orik.xom.mp3`                       | Bu hali xom. Sabr qilsak, pişadi!                             | mayin, dalda bilan                     | 🤖    |
| **dam**                              |                                                               |                                        |       |
| `dam.vaqti.mp3`                      | Bugun zör öynading! Endi közlaring dam olsin.                 | mayin, sokin                           | 🤖    |
| `dam.yana.mp3`                       | Yaxşi dam oldik! Kel, yana öynaymiz!                          | quvnoq                                 | 🤖    |
| **gul**                              |                                                               |                                        |       |
| `gul.intro.mp3`                      | Kel, gul ekamiz!                                              | quvnoq                                 | 🤖    |
| `gul.ek.qizil.mp3`                   | Qizil gul ekamiz!                                             | aniq, rangga urğu                      | 🤖    |
| `gul.ek.sariq.mp3`                   | Sariq gul ekamiz!                                             | aniq, rangga urğu                      | 🤖    |
| `gul.ek.kok.mp3`                     | Kök gul ekamiz!                                               | aniq, rangga urğu                      | 🤖    |
| `gul.ek.toq-sariq.mp3`               | Töq sariq gul ekamiz!                                         | aniq, rangga urğu                      | 🤖    |
| `gul.ek.binafsha.mp3`                | Binafşa gul ekamiz!                                           | aniq, rangga urğu                      | 🤖    |
| `gul.ek.pushti.mp3`                  | Puşti gul ekamiz!                                             | aniq, rangga urğu                      | 🤖    |
| `gul.ek.oq.mp3`                      | Oq gul ekamiz!                                                | aniq, rangga urğu                      | 🤖    |
| `gul.tayyor.mp3`                     | Qara, hamma gullar oçildi!                                    | xursand                                | 🤖    |
| **bekin**                            |                                                               |                                        |       |
| `bekin.intro.mp3`                    | Hayvonlar bekindi. Kel, topamiz!                              | sirli, quvnoq                          | 🤖    |
| **qur**                              |                                                               |                                        |       |
| `qur.intro.mp3`                      | Kel, şakllardan quramiz!                                      | quvnoq                                 | 🤖    |
| `qur.uycha.mp3`                      | Uyça tayyor böldi!                                            | xursand                                | 🤖    |
| `qur.mashina.mp3`                    | Maşina tayyor böldi!                                          | xursand                                | 🤖    |
| `qur.raketa.mp3`                     | Raketa tayyor böldi!                                          | xursand                                | 🤖    |
| **mantiq**                           |                                                               |                                        |       |
| `mantiq.intro.mp3`                   | Kel, topişmoqlarni yeçamiz!                                   | quvnoq                                 | 🤖    |
| `mantiq.ortiqcha.mp3`                | Qara, qaysi biri ortiqça?                                     | qiziqtiruvchi                          | 🤖    |
| `mantiq.katak.mp3`                   | Böş joyga qaysi biri mos?                                     | qiziqtiruvchi                          | 🤖    |
| `mantiq.uchtasi.mp3`                 | Yaxşilab qara: uçtasi bir-biriga öxşaydi!                     | mayin, dalda bilan                     | 🤖    |
| `mantiq.yonidagi.mp3`                | Yonidagiga ham, tepasidagiga ham qara!                        | mayin, dalda bilan                     | 🤖    |
| `mantiq.daraja-ochildi.mp3`          | Yangi daraja oçildi! Endi qiyinroq topişmoqlar!               | tantanali, quvnoq                      | 🤖    |
| `mantiq.savol.olma.mp3`              | U daraxtda pişadi. Qizil, dumaloq, şirin. Bu nima?            | sirli, sekin                           | 🤖    |
| `mantiq.javob.olma.mp3`              | Töğri, bu — olma!                                             | xursand                                | 🤖    |
| `mantiq.savol.banan.mp3`             | Uzun va sariq meva. Maymun uni yaxşi köradi. Bu nima?         | sirli, sekin                           | 🤖    |
| `mantiq.javob.banan.mp3`             | Töğri, bu — banan!                                            | xursand                                | 🤖    |
| `mantiq.savol.sabzi.mp3`             | Yer tagida ösadi. Quyon uni yaxşi köradi. Bu nima?            | sirli, sekin                           | 🤖    |
| `mantiq.javob.sabzi.mp3`             | Töğri, bu — sabzi!                                            | xursand                                | 🤖    |
| `mantiq.savol.baliq.mp3`             | Suvda suzadi. Oyoği yöq. Bu nima?                             | sirli, sekin                           | 🤖    |
| `mantiq.javob.baliq.mp3`             | Töğri, bu — baliq!                                            | xursand                                | 🤖    |
| `mantiq.savol.asalari.mp3`           | Guldan gulga uçadi. Bizga asal beradi. Bu nima?               | sirli, sekin                           | 🤖    |
| `mantiq.savol.sigir.mp3`             | Dalada yuradi. Bizga sut beradi. Bu nima?                     | sirli, sekin                           | 🤖    |
| `mantiq.savol.xoroz.mp3`             | Tongda erta turadi. Hammani uyğotadi. Bu nima?                | sirli, sekin                           | 🤖    |
| `mantiq.savol.soyabon.mp3`           | Yomğir yoğsa, uni boşimizga tutamiz. Bu nima?                 | sirli, sekin                           | 🤖    |
| `mantiq.javob.soyabon.mp3`           | Töğri, bu — soyabon!                                          | xursand                                | 🤖    |
| `mantiq.savol.soat.mp3`              | Oyoği yöq, lekin yuradi. Vaqtni körsatadi. Bu nima?           | sirli, sekin                           | 🤖    |
| `mantiq.javob.soat.mp3`              | Töğri, bu — soat!                                             | xursand                                | 🤖    |
| `mantiq.savol.kitob.mp3`             | Tili yöq, lekin köp narsa örgatadi. Bu nima?                  | sirli, sekin                           | 🤖    |
| `mantiq.javob.kitob.mp3`             | Töğri, bu — kitob!                                            | xursand                                | 🤖    |
| `mantiq.savol.kamalak.mp3`           | Yomğirdan keyin osmonda çiqadi. Yetti xil rangi bor. Bu nima? | sirli, sekin                           | 🤖    |
| `mantiq.javob.kamalak.mp3`           | Töğri, bu — kamalak!                                          | xursand                                | 🤖    |
| **husnixat**                         |                                                               |                                        |       |
| `husnixat.bosh.mp3`                  | Endi boş harflarni yozamiz!                                   | quvnoq                                 | 🤖    |
| `husnixat.intro.mp3`                 | Kel, harflarni çiroyli qilib yozamiz!                         | quvnoq                                 | 🤖    |
| `husnixat.keyingi.mp3`               | Endi keyingi çiziqni yoz!                                     | mayin                                  | 🤖    |
| `husnixat.yoz.a.mp3`                 | A harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.b.mp3`                 | Be harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.d.mp3`                 | De harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.e.mp3`                 | E harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.f.mp3`                 | Fe harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.g.mp3`                 | Ge harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.h.mp3`                 | He harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.i.mp3`                 | I harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.j.mp3`                 | Je harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.k.mp3`                 | Ke harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.l.mp3`                 | Le harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.m.mp3`                 | Me harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.n.mp3`                 | Ne harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.o.mp3`                 | O harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.p.mp3`                 | Pe harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.q.mp3`                 | Qe harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.r.mp3`                 | Re harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.s.mp3`                 | Se harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.t.mp3`                 | Te harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.u.mp3`                 | U harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.v.mp3`                 | Ve harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.x.mp3`                 | Xe harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.y.mp3`                 | Ye harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.z.mp3`                 | Ze harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.oo.mp3`                | Ö harfini yoz!                                                | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.yoz.gg.mp3`                | Ğe harfini yoz!                                               | aniq, harf nomini urğu bilan           | 🤖    |
| `husnixat.daraja-ochildi.mp3`        | Yangi daraja oçildi! Endi yangi harflar!                      | bayramona                              | 🤖    |
| **tafakkur**                         |                                                               |                                        |       |
| `tafakkur.olma.mp3`                  | Qara, olma qanday çiroyli qizil!                              | hayratli                               | 🤖    |
| `tafakkur.qulupnay.mp3`              | Qulupnay qizil va şirin!                                      | iliq                                   | 🤖    |
| `tafakkur.quyosh.mp3`                | Quyoş sariq, u bizni isitadi!                                 | iliq                                   | 🤖    |
| `tafakkur.banan.mp3`                 | Qara, banan qanday sariq!                                     | hayratli                               | 🤖    |
| `tafakkur.baliq.mp3`                 | Kök baliqça suvda suzadi!                                     | mayin                                  | 🤖    |
| `tafakkur.shar.mp3`                  | Kök şar yengil va dumaloq!                                    | quvnoq                                 | 🤖    |
| `tafakkur.barg.mp3`                  | Yaşil barg — daraxtning kiyimi!                               | mayin                                  | 🤖    |
| `tafakkur.qurbaqa.mp3`               | Yaşil qurbaqa sakraydi: vaq-vaq!                              | öyinqaroq                              | 🤖    |
| `tafakkur.apelsin.mp3`               | Apelsin töq sariq va şirali!                                  | iliq                                   | 🤖    |
| `tafakkur.sabzi.mp3`                 | Sabzi töq sariq, uni quyonça yaxşi köradi!                    | quvnoq                                 | 🤖    |
| `tafakkur.uzum.mp3`                  | Qara, uzum qanday binafşa!                                    | hayratli                               | 🤖    |
| `tafakkur.baqlajon.mp3`              | Baqlajon binafşa rangda!                                      | iliq                                   | 🤖    |
| `tafakkur.gul.mp3`                   | Puşti gul qanday çiroyli!                                     | hayratli                               | 🤖    |
| `tafakkur.muzqaymoq.mp3`             | Puşti muzqaymoq — sovuq va mazali!                            | quvnoq                                 | 🤖    |
| `tafakkur.ayiqcha.mp3`               | Jigarrang ayiqça — yumşoq döstimiz!                           | mayin                                  | 🤖    |
| `tafakkur.qoziqorin.mp3`             | Qöziqorinning qalpoqçasi jigarrang!                           | qiziqtiruvchi                          | 🤖    |
| `tafakkur.qorodam.mp3`               | Qor odam oppoq! Uni qişda yasaymiz.                           | quvnoq                                 | 🤖    |
| `tafakkur.bulut.mp3`                 | Oppoq bulut osmonda suzadi!                                   | mayin                                  | 🤖    |
| `tafakkur.qarga.mp3`                 | Qarğa qop-qora: qag-qag!                                      | öyinqaroq                              | 🤖    |
| `tafakkur.mushuk.mp3`                | Qora muşukça: miyov!                                          | öyinqaroq                              | 🤖    |
| `tafakkur.gildirak.mp3`              | Ğildirak dumaloq — şuning uçun aylanadi!                      | qiziqtiruvchi                          | 🤖    |
| `tafakkur.soat.mp3`                  | Soat ham doira: millari aylanib yuradi!                       | mayin                                  | 🤖    |
| `tafakkur.sovga.mp3`                 | Sovğa qutisi kvadrat — hamma tomoni teng!                     | quvnoq                                 | 🤖    |
| `tafakkur.deraza.mp3`                | Kvadrat derazadan quyoş nuri kiradi!                          | iliq                                   | 🤖    |
| `tafakkur.tog.mp3`                   | Toğ uçburçak — tepasi ötkir!                                  | hayratli                               | 🤖    |
| `tafakkur.chodir.mp3`                | Çodir uçburçak — içida issiq va şinam!                        | iliq                                   | 🤖    |
| `tafakkur.dengiz-yulduzi.mp3`        | Dengiz yulduzining beşta uçi bor!                             | qiziqtiruvchi                          | 🤖    |
| `tafakkur.pechenye.mp3`              | Yulduzça peçenye — mazali va çiroyli!                         | quvnoq                                 | 🤖    |
| `tafakkur.varrak.mp3`                | Varrak şamolda baland uçadi!                                  | quvnoq                                 | 🤖    |
| `tafakkur.pahlava.mp3`               | Pahlava romb şaklida — şirin va mazali!                       | iliq                                   | 🤖    |
| `tafakkur.asal-katagi.mp3`           | Asalarilar asal katagini olti burçak qilib quradi!            | hayratli                               | 🤖    |
| `tafakkur.qalam.mp3`                 | Qalamning orqasiga qara — olti burçak!                        | qiziqtiruvchi                          | 🤖    |
| `tafakkur.eshik.mp3`                 | Eşik töğri törtburçak — baland va uzun!                       | qiziqtiruvchi                          | 🤖    |
| `tafakkur.kitob.mp3`                 | Kitob içida qiziq hikoyalar bor!                              | iliq                                   | 🤖    |
| `tafakkur.tuxum.mp3`                 | Tuxum oval — çözinçoq doiraga öxşaydi!                        | qiziqtiruvchi                          | 🤖    |
| `tafakkur.qovun.mp3`                 | Qovun oval va şirin!                                          | quvnoq                                 | 🤖    |
| `tafakkur.kamalak.mp3`               | Kamalak yarim doira — rang-barang va çiroyli!                 | hayratli                               | 🤖    |
| `tafakkur.soyabon.mp3`               | Soyabon yarim doira — bizni yomğirdan asraydi!                | mayin                                  | 🤖    |
| `tafakkur.tarvuz.mp3`                | Tarvuz bölagi yarim doira — qizil va şirali!                  | quvnoq                                 | 🤖    |
