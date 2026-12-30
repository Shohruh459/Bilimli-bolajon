#!/usr/bin/env python3
"""phrases.ts iboralari uchun Gapiring v2 (CC BY 4.0) ovozi — OmniVoice (CC BY-NC) o'rniga.

  pip install gapiring "tokenizers<0.23" soundfile
  npm run tts:reja -- --force
  python3 scripts/gen_gapiring.py --voice f1 --role assistant --manner cheerful --out .tts-work/namuna

Hammasi --out papkaga yoziladi; ilova papkasi va manifest shu yerda O'ZGARMAYDI (egasi eshitib tasdiqlagach ko'chiriladi).
Qisqa iboralarda model ba'zan ortiqcha tovush qo'shadi: uzunlik matnga mos kelmasa, boshqa seed bilan qayta yoziladi.
Hisobot: hisobot.json — seed, uzunlik va shubhali iboralar (ularni albatta quloq bilan tekshirish kerak).
"""
import argparse, json, pathlib, re, subprocess, tempfile

import numpy as np
import soundfile as sf
from gapiring import SAMPLE_RATE, Gapiring

ARABIC = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")
PAUSE = 0.35


def qirq(x):
    """Boshi va oxiridagi jimlikni oladi (chegara: eng baland joydan 40 dB past)."""
    ok = np.flatnonzero(np.abs(x) > max(np.abs(x).max() * 0.01, 1e-4))
    z = int(0.05 * SAMPLE_RATE)
    return x[max(ok[0] - z, 0) : ok[-1] + z] if len(ok) else x


def chegara(say):
    """Shu matn uchun ishonarli uzunlik, soniya (o'zbekcha nutq ~10-17 belgi/s)."""
    n = len(say)
    return 0.15 + n / 24, 1.0 + n / 8.5


def ayt(tts, a, say):
    lo, hi = chegara(say)
    best = None
    for seed in range(a.tries):
        x = qirq(np.asarray(tts.speak(say, voice=a.voice, role=a.role, manner=a.manner, seed=seed), dtype=np.float32))
        d = len(x) / SAMPLE_RATE
        xato = max(lo - d, d - hi, 0)
        if best is None or xato < best[0]:
            best = (xato, seed, x)
        if xato == 0:
            break
    return best


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--voice", required=True)
    p.add_argument("--role", default="assistant")
    p.add_argument("--manner", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--tries", type=int, default=8)
    p.add_argument("--only", nargs="*")
    a = p.parse_args()
    items = json.loads(pathlib.Path(".tts-work/reja.json").read_text(encoding="utf-8"))
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    tts, hisobot = Gapiring(threads=2), {}
    tmp = pathlib.Path(tempfile.mkdtemp()) / "a.wav"
    for i, it in enumerate(items, 1):
        key, say = it["key"], it["say"]
        if (a.only and key not in a.only) or (out / f"{key}.mp3").exists():
            continue
        if key.startswith("diniy.") or ARABIC.search(say):
            print("diniy — o'tkazildi:", key)
            continue
        qism, seeds, shubha = [], [], False
        for line in say.split("\n"):
            xato, seed, x = ayt(tts, a, line)
            qism += [x, np.zeros(int(PAUSE * SAMPLE_RATE), np.float32)]
            seeds.append(seed)
            shubha |= xato > 0
        sf.write(tmp, np.concatenate(qism[:-1]), SAMPLE_RATE)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                        "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "64k", "-map_metadata", "-1",
                        str(out / f"{key}.mp3")], check=True)
        hisobot[key] = {"say": say, "seed": seeds, "uzunlik": round(sum(map(len, qism[:-1])) / SAMPLE_RATE, 2), "shubhali": shubha}
        print(f"[{i}/{len(items)}]", "SHUBHALI" if shubha else "OK", key, seeds, flush=True)
    (out / "hisobot.json").write_text(json.dumps(hisobot, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
