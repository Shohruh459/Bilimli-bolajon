#!/usr/bin/env python3
"""TTS fayllarini nutq tanish modeli bilan tekshiradi: eshitilgan matn iboraga qanchalik mos (0 = aynan).

  python3 scripts/ovoz_tekshir.py PAPKA [kalit ...]     # PAPKA/tekshiruv.json + eng yomonlari
  python3 scripts/ovoz_tekshir.py --tanla VARIANT PAPKA # VARIANT/<kalit>~<n>.mp3 dan eng tozasini PAPKA ga qo'yadi
  python3 scripts/ovoz_tekshir.py --dum PAPKA [kalit ...] # oxirgi so'zdan keyingi ortiqcha tovushni ("kulgi") kesadi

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

    def oxirgi_harf(self, x):
        """Oxirgi eshitilgan harf vaqti, soniya."""
        x = np.concatenate([np.zeros(4800, np.float32), x, np.zeros(4800, np.float32)])
        with torch.no_grad():
            ids = self.m(**self.fe(x, sampling_rate=16000, return_tensors="pt")).logits[0].argmax(-1).numpy()
        bosh = (self.tok.pad_token_id, self.tok.convert_tokens_to_ids("|"))
        harf = [i for i, v in enumerate(ids) if v not in bosh]
        return max(0.0, (harf[-1] + 1) * len(x) / len(ids) / 16000 - 0.3) if harf else len(x) / 16000

    def __call__(self, f, key):
        cmd = ["ffmpeg", "-v", "error", "-i", str(f), "-af", "adelay=300,apad=pad_dur=0.3", "-ar", "16000", "-ac", "1", "-f", "f32le", "-"]
        x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)
        with torch.no_grad():
            ids = self.m(**self.fe(x, sampling_rate=16000, return_tensors="pt")).logits[0].argmax(-1)
        matn = self.tok.decode(ids)
        return round(farq(toza(SAY[key]), toza(matn)), 2), len(x) / 16000, matn


def dum_kes(eshit, f):
    """Oxirgi so'zdan keyin uzun jimlik va yana tovush bo'lsa, jimlikdan kesadi. Kesilgan soniya yoki 0."""
    cmd = ["ffmpeg", "-v", "error", "-i", str(f), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32)
    kadr = x[: len(x) // 160 * 160].reshape(-1, 160)  # 10 ms
    kuch = np.sqrt((kadr**2).mean(1))
    jim = kuch < np.percentile(kuch, 95) * 0.05
    oxir = int(eshit.oxirgi_harf(x) * 100)
    i = max(oxir - 8, 0)  # «top» dagi p portlashi uzun jimlikdan oldin keladi, unga tegilmaydi
    while i < len(jim) and not (jim[i] and jim[i : i + 25].all() and i + 25 <= len(jim)):
        i += 1
    if i >= len(jim) or jim[i:].all():
        return 0
    t = (i + 4) / 100
    y = f.with_suffix(".tmp.mp3")
    af = f"atrim=0:{t:.3f},afade=t=out:st={t - 0.03:.3f}:d=0.03,loudnorm=I=-16:TP=-1.5:LRA=11"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-af", af, "-ac", "1", "-ar", "44100", "-c:a",
                    "libmp3lame", "-b:a", "64k", "-map_metadata", "-1", str(y)], check=True)
    y.replace(f)
    return round(len(x) / 16000 - t, 2)


def main():
    arg = sys.argv[1:]
    eshit = Eshit()
    if arg[0] == "--dum":
        d = pathlib.Path(arg[1])
        for f in [d / f"{k}.mp3" for k in arg[2:]] or sorted(d.glob("*.mp3")):
            if kes := dum_kes(eshit, f):
                print("kesildi", f.stem, kes, flush=True)
        return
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
