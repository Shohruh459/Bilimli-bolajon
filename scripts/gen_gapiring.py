#!/usr/bin/env python3
"""phrases.ts iboralari uchun Gapiring v2 (CC BY 4.0) ovozi — OmniVoice (CC BY-NC) o'rniga.

  npm run tts:reja
  python3 scripts/gen_gapiring.py --out .tts-work/yangi        # ovoz: tools/tts/ovoz.json
  python3 scripts/ovoz_tekshir.py .tts-work/yangi
  python3 scripts/gen_gapiring.py --ilovaga .tts-work/yangi    # ilova papkasi + manifest

Hammasi --out papkaga yoziladi; ilova papkasi va manifest faqat --ilovaga bilan o'zgaradi.
Qisqa iboralarda model ba'zan ortiqcha tovush qo'shadi: uzunlik matnga mos kelmasa, boshqa seed bilan qayta yoziladi.
Hisobot: hisobot-<qism>.json — seed, uzunlik va shubhali iboralar (ularni albatta quloq bilan tekshirish kerak).
"""
import argparse, datetime, json, pathlib, re, shutil, subprocess, tempfile

AUDIO = pathlib.Path("src/assets/audio/uz")
OVOZ = json.loads(pathlib.Path("tools/tts/ovoz.json").read_text(encoding="utf-8"))

ARABIC = re.compile(r"[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]")
PAUSE = 0.35


def ilovaga(src, items):
    """Tayyor fayllarni ilovaga ko'chiradi. Qo'lda yozilgan (manifestda yo'q) faylga tegilmaydi."""
    m = json.loads((AUDIO / "tts.json").read_text(encoding="utf-8"))
    m = {
        "engine": "Gapiring v2 by Gapi (Kyutai Pocket TTS asosida)",
        "model": "islomov/gapi-uz-gapiring-v2",
        "license": "CC BY 4.0",
        "profile": f"{OVOZ['voice']} / {OVOZ['role']} / {OVOZ['manner']}",
        "files": m["files"],
    }
    n = 0
    for it in items:
        key, f, dst = it["key"], src / f"{it['key']}.mp3", AUDIO / f"{it['key']}.mp3"
        if not f.exists() or (dst.exists() and key not in m["files"]):
            print("o'tkazildi:", key)
            continue
        eski = m["files"].get(key, {})
        if dst.exists() and dst.read_bytes() == f.read_bytes() and (eski.get("text"), eski.get("say")) == (it["text"], it["say"]):
            continue  # o'zgarmagan — sanasi ham qolsin
        shutil.copy(f, dst)
        m["files"][key] = {"text": it["text"], "say": it["say"], "date": datetime.date.today().isoformat()}
        n += 1
    m["files"] = dict(sorted(m["files"].items()))
    (AUDIO / "tts.json").write_text(json.dumps(m, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(n, "ta fayl ilovaga ko'chirildi")


def qirq(x):
    """Boshi va oxiridagi jimlikni oladi (chegara: eng baland joydan 40 dB past)."""
    ok = np.flatnonzero(np.abs(x) > max(np.abs(x).max() * 0.01, 1e-4))
    z = int(0.05 * SAMPLE_RATE)
    return x[max(ok[0] - z, 0) : ok[-1] + z] if len(ok) else x


def chegara(say):
    """Shu matn uchun ishonarli uzunlik, soniya (o'zbekcha nutq ~10-17 belgi/s)."""
    n = len(say)
    return 0.15 + n / 24, 1.0 + n / 8.5


def ayt(tts, a, say, boshi=0):
    lo, hi = chegara(say)
    best = None
    for seed in range(boshi, boshi + a.tries):
        x = qirq(np.asarray(tts.speak(say, voice=a.voice, role=a.role, manner=a.manner, seed=seed), dtype=np.float32))
        d = len(x) / SAMPLE_RATE
        xato = max(lo - d, d - hi, 0)
        if best is None or xato < best[0]:
            best = (xato, seed, x)
        if xato == 0:
            break
    return best


def shakllar(say):
    """Variantlar uchun bir xil matnning turli yozilishi: model qisqa so'zda tinish belgisiga juda sezgir."""
    q = [x.strip() for x in say.split("\n")]
    if len(q) > 1:
        ichi = [x.rstrip(".!?") for x in q]
        bir = ", ".join([ichi[0], *(x.lower() for x in ichi[1:])])
        return [" ".join(q), bir + ".", bir + "!", " ".join(x + "." for x in ichi)]
    return [say, re.sub(r"!$", ".", say), say.replace(", ", ". "), re.sub(r"!$", "", say)]


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--voice", default=OVOZ["voice"])
    p.add_argument("--role", default=OVOZ["role"])
    p.add_argument("--manner", default=OVOZ["manner"])
    p.add_argument("--out")
    p.add_argument("--ilovaga", type=pathlib.Path)
    p.add_argument("--variant", type=int, default=0, help="har iboradan N nusxa: <kalit>~<n>.mp3")
    p.add_argument("--tries", type=int, default=8)
    p.add_argument("--only", nargs="*")
    p.add_argument("--bir-qator", action="store_true", help="ko'p qatorli (bo'g'inlab, sanab) iboralarni o'tkazib yuborish")
    p.add_argument("--qism", default="0/1", help="parallel: 0/2 va 1/2")
    a = p.parse_args()
    k, n = map(int, a.qism.split("/"))
    items = json.loads(pathlib.Path(".tts-work/reja.json").read_text(encoding="utf-8"))[k::n]
    if a.ilovaga:
        return ilovaga(a.ilovaga, items)
    global np, sf, SAMPLE_RATE, Gapiring
    import numpy as np
    import soundfile as sf
    from gapiring import SAMPLE_RATE, Gapiring

    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    tts, hisobot = Gapiring(threads=2), {}
    tmp = pathlib.Path(tempfile.mkdtemp()) / "a.wav"
    for i, it in enumerate(items, 1):
        key, say = it["key"], it["say"]
        if (a.only and key not in a.only) or (out / f"{key}.mp3").exists():
            continue
        if a.bir_qator and "\n" in say:
            continue
        if key.startswith("diniy.") or ARABIC.search(say):
            print("diniy — o'tkazildi:", key)
            continue
        qism = []
        for v in range(max(a.variant, 1)):
            nom = f"{key}~{v}" if a.variant else key
            if (out / f"{nom}.mp3").exists():
                continue
            qism, seeds, shubha = [], [], False
            sh = shakllar(say)
            for line in [sh[v % len(sh)]] if a.variant else say.split("\n"):
                xato, seed, x = ayt(tts, a, line, 100 * v)
                qism += [x, np.zeros(int(PAUSE * SAMPLE_RATE), np.float32)]
                seeds.append(seed)
                shubha |= xato > 0
            sf.write(tmp, np.concatenate(qism[:-1]), SAMPLE_RATE)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                            "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "64k", "-map_metadata", "-1",
                            str(out / f"{nom}.mp3")], check=True)
        if not qism:
            continue
        hisobot[key] = {"say": say, "seed": seeds, "uzunlik": round(sum(map(len, qism[:-1])) / SAMPLE_RATE, 2), "shubhali": shubha}
        print(f"[{i}/{len(items)}]", "SHUBHALI" if shubha else "OK", key, seeds, flush=True)
    (out / f"hisobot-{k}.json").write_text(json.dumps(hisobot, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
