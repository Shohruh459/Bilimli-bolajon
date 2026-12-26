# 3D rasmlar

Ilovadagi 3D rasmlar shu yerdagi koddan yasaladi. Tashqi model, rasm yoki pullik xizmat ishlatilmaydi.

| Fayl           | Vazifasi                                                     |
| -------------- | ------------------------------------------------------------ |
| `loy.py`       | umumiy: "loy" shakllar, material, yorug'lik, kamera          |
| `hayvonlar.py` | 12 hayvon                                                    |
| `bogcha.py`    | sahna fonlari, bog'dagi joylar, laylakcha, nihol bosqichlari |
| `narsalar.py`  | Ranglar, Sanash, Katta-kichik predmetlari                    |
| `rang.py`      | predmet rangi o'z toifasiga mosligini o'lchaydi              |
| `shakllar.py`  | Shakllar predmetlari (old tomondan)                          |
| `shakl.py`     | siluet o'z shakliga eng o'xshashligini o'lchaydi             |
| `belgilar.py`  | yulduzcha, bo'sh yulduzcha, qulf                             |
| `siq.py`       | PNG → WebP, soya chetlarini so'ndiradi                       |

```bash
pip install bpy numpy scipy scikit-image pillow   # videokarta shart emas
python hayvonlar.py png/hayvon 360 mushuk        # nom yozilmasa — hammasi
SHRIFT=baloo.ttf python bogcha.py png/bog fon34  # SHRIFT — Baloo 2 (TTF), rastadagi raqamlar uchun
python narsalar.py png/narsa && python rang.py png/narsa
python shakllar.py png/shakl && python shakl.py png/shakl
python siq.py png/shakl ../../src/assets/rasm/shakl
python siq.py png/narsa ../../src/assets/rasm/narsa
python siq.py png/hayvon ../../src/assets/rasm/hayvon
python siq.py png/bog ../../src/assets/rasm/bog
```

`SPP` — sifat (yakuniy 40), `THR` — oqimlar soni, `YARIM=1` — yarim o'lchamli tez sinov.
Sahna koordinatasi ilovadagi bilan bir xil (360×640). Yo'l va ariq chiziqlari `bogcha.py` dagi `LONG`, `SHORT`, `ARIQ`.
