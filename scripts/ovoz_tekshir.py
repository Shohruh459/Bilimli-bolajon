#!/usr/bin/env python3
"""TTS fayllarini nutq tanish modeli bilan tekshiradi: eshitilgan matn iboraga qanchalik mos (0 = aynan).

  python3 scripts/ovoz_tekshir.py PAPKA [kalit ...]     # PAPKA/tekshiruv.json + eng yomonlari
  python3 scripts/ovoz_tekshir.py --tanla VARIANT PAPKA # VARIANT/<kalit>~<n>.mp3 dan eng tozasini PAPKA ga qo'yadi

O'rnatish: pip install torch transformers. Model: lucio/xls-r-uzbek-cv8 (Apache-2.0), faqat tekshiruv vositasi.
Model o'zi ham xato qiladi: katta son — albatta yomon degani emas, lekin shu iboralarni quloq bilan eshitish kerak.
"""
import json, pathlib, re, shutil, subprocess, sys

import numpy as np
import torch
from transformers import Wav2Vec2CTCTokenizer, Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC

M = "lucio/xls-r-uzbek-cv8"
SAY = {x["key"]: x["say"] for x in json.loads(pathlib.Path(".tts-work/reja.json").read_text(encoding="utf-8"))}


def toza(s):
    return re.sub(r"[^a-z']+", "", re.sub(r"[‘’ʻʼ`]", "'", s.lower()))


def farq(a, b):
    """Harflar farqi ulushi (Levenshtein / uzunlik)."""
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1] / max(1, len(a))


class Eshit:
    def __init__(self):
        torch.set_num_threads(2)
        self.tok = Wav2Vec2CTCTokenizer.from_pretrained(M)
        self.fe = Wav2Vec2FeatureExtractor.from_pretrained(M)
        self.m = Wav2Vec2ForCTC.from_pretrained(M).eval()

    def __call__(self, f, key):
        cmd = ["ffmpeg", "-v", "error", "-i", str(f), "-af", "adelay=300,apad=pad_dur=0.3", "-ar", "16000", "-ac", "1", "-f", "f32le", "-"]
        x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)
        with torch.no_grad():
            ids = self.m(**self.fe(x, sampling_rate=16000, return_tensors="pt")).logits[0].argmax(-1)
        matn = self.tok.decode(ids)
        return round(farq(toza(SAY[key]), toza(matn)), 2), len(x) / 16000, matn


def main():
    arg = sys.argv[1:]
    eshit = Eshit()
    if arg[0] == "--tanla":
        var, dst = map(pathlib.Path, arg[1:3])
        guruh = {}
        for f in sorted(var.glob("*~*.mp3")):
            guruh.setdefault(f.stem.split("~")[0], []).append(f)
        for key, fs in guruh.items():
            eski = dst / f"{key}.mp3"
            ball = [(*eshit(f, key), f) for f in fs + ([eski] if eski.exists() else [])]
            b = min(ball, key=lambda t: (t[0], t[1]))  # teng bo'lsa — qisqarog'i (ortiqcha tovushsiz)
            if b[3] != eski:
                shutil.copy(b[3], eski)
            print(b[0], key, "|", SAY[key].replace("\n", " / "), "|", b[2], flush=True)
        return
    d = pathlib.Path(arg[0])
    r = {k: eshit(d / f"{k}.mp3", k) for k in (arg[1:] or sorted(f.stem for f in d.glob("*.mp3")))}
    (d / "tekshiruv.json").write_text(json.dumps(r, ensure_ascii=False, indent=0), encoding="utf-8")
    print(len(r), "ta, o'rtacha farq", round(float(np.mean([v[0] for v in r.values()])), 3))
    for k, v in sorted(r.items(), key=lambda t: -t[1][0])[:30]:
        print(v[0], k, "|", SAY[k].replace("\n", " / "), "|", v[2])


if __name__ == "__main__":
    main()
