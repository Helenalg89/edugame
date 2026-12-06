"""Generate the game's voice clips with the Kokoro text-to-speech model.

Reads tools/voice/lines.json (written by lines.mjs) and creates every missing
app/src/main/assets/audio/<lang>/<key>.ogg as mono Opus. Clips that already exist
are never overwritten, so recorded human voice files always win.

Usage:
    python tools/voice/generate.py --model kokoro-v1.0.onnx --voices voices-v1.0.bin
"""

import argparse
import json
import pathlib
import subprocess
import tempfile

import soundfile
from kokoro_onnx import Kokoro

ROOT = pathlib.Path(__file__).resolve().parents[2]
AUDIO_DIR = ROOT / "app/src/main/assets/audio"

# Kokoro voice and language for each game language.
VOICES = {
    "es": {"voice": "ef_dora", "lang": "es"},
    "en": {"voice": "af_heart", "lang": "en-us"},
}
SPEED = 0.9


def encode_opus(wav: pathlib.Path, out: pathlib.Path) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav),
         "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                "silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                "loudnorm=I=-16:TP=-1.5",
         "-ac", "1", "-ar", "48000", "-c:a", "libopus", "-b:a", "40k", str(out)],
        check=True,
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", required=True)
    parser.add_argument("--voices", required=True)
    args = parser.parse_args()

    lines = json.loads((ROOT / "tools/voice/lines.json").read_text(encoding="utf-8"))
    todo = [l for l in lines if not (AUDIO_DIR / l["lang"] / f'{l["key"]}.ogg').exists()]
    print(f"{len(todo)} of {len(lines)} clips to generate")
    if not todo:
        return

    kokoro = Kokoro(args.model, args.voices)
    with tempfile.TemporaryDirectory() as tmp:
        for i, line in enumerate(todo, 1):
            cfg = VOICES[line["lang"]]
            samples, rate = kokoro.create(line["text"], voice=cfg["voice"], speed=SPEED, lang=cfg["lang"])
            wav = pathlib.Path(tmp) / "clip.wav"
            soundfile.write(wav, samples, rate)
            encode_opus(wav, AUDIO_DIR / line["lang"] / f'{line["key"]}.ogg')
            print(f'[{i}/{len(todo)}] {line["lang"]}/{line["key"]}.ogg  "{line["text"]}"')


if __name__ == "__main__":
    main()
