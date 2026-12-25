"""Record the voice agent's fixed lines for the website.

Run after changing src/components/VoiceAgent/voiceLines.json:
    python record_voice_lines.py

Needs ffmpeg, to trim the silence that would delay the conversation.
"""

import asyncio
import json
import subprocess
from pathlib import Path

import edge_tts

from app.tts import EDGE_VOICES

ROOT = Path(__file__).resolve().parent.parent
LINES = ROOT / "src" / "components" / "VoiceAgent" / "voiceLines.json"
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB"
OUT = ROOT / "public" / "assets" / "voice"


async def record(limit: asyncio.Semaphore, language: str, line_id: str, text: str) -> None:
    target = OUT / language / f"{line_id}.mp3"
    target.parent.mkdir(parents=True, exist_ok=True)
    raw = target.with_suffix(".raw.mp3")
    async with limit:
        await edge_tts.Communicate(text, EDGE_VOICES[language], rate="+6%").save(str(raw))
    await asyncio.to_thread(
        subprocess.run,
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", f"{TRIM},areverse,{TRIM},areverse,apad=pad_dur=0.08",
         "-b:a", "48k", str(target)],
        check=True,
    )
    raw.unlink()


async def main() -> None:
    lines = json.loads(LINES.read_text(encoding="utf-8"))
    limit = asyncio.Semaphore(6)
    await asyncio.gather(
        *(record(limit, lang, key, text) for lang, items in lines.items() for key, text in items.items())
    )


if __name__ == "__main__":
    asyncio.run(main())
