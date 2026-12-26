"""OmniVoice'ni backend'siz, to'g'ridan-to'g'ri ishlatish (gen-tts.py --lokal). Ovoz, namuna va seed — tools/tts/voice.json.

O'rnatish: pip install omnivoice soundfile (torch CPU). LITSENZIYA: CC-BY-NC — faqat notijoriy.
"""
import io

import tts_vs

_model = None


def synth_line(_pid, line, seed, speed):
    """tts_vs.synth_line bilan bir xil: bitta qator → 24 kHz WAV baytlari."""
    global _model
    import soundfile as sf
    import torch
    from omnivoice import OmniVoice

    if _model is None:
        _model = OmniVoice.from_pretrained(tts_vs.CFG["model_repo"], device_map="cpu", dtype=torch.float32)
    ref_text = (tts_vs.TTS_DIR / tts_vs.CFG["ref_text_file"]).read_text(encoding="utf-8").strip()
    torch.manual_seed(seed)
    audio = _model.generate(
        text=line,
        ref_audio=str(tts_vs.TTS_DIR / tts_vs.CFG["ref_audio"]),
        ref_text=ref_text,
        language=tts_vs.CFG["language"],
        speed=speed,
    )[0]
    audio = audio.cpu().numpy() if hasattr(audio, "cpu") else audio
    out = io.BytesIO()
    sf.write(out, audio.squeeze(), 24000, format="WAV", subtype="PCM_16")
    return out.getvalue()
