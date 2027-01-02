"""Record the voice agent's fixed lines for the website.

Run after changing src/components/VoiceAgent/voiceLines.json:
    python record_voice_lines.py                  (every line)
    python record_voice_lines.py price price180   (only these lines)

Needs ffmpeg, to trim the silence that would delay the conversation.
"""

import asyncio
import json
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import edge_tts

from app.tts import EDGE_VOICES

ROOT = Path(__file__).resolve().parent.parent
LINES = ROOT / "src" / "components" / "VoiceAgent" / "voiceLines.json"
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB"
OUT = ROOT / "public" / "assets" / "voice"


def replace_file(source: Path, target: Path) -> None:
    """Copy into place, waiting if Windows has the old recording open (e.g. the dev server)."""
    for attempt in range(10):
        try:
            shutil.copyfile(source, target)
            return
        except PermissionError:
            if attempt == 9:
                raise
            time.sleep(0.5)


async def record(limit: asyncio.Semaphore, work: Path, language: str, line_id: str, text: str) -> None:
    target = OUT / language / f"{line_id}.mp3"
    target.parent.mkdir(parents=True, exist_ok=True)
    raw = work / f"{language}-{line_id}.raw.mp3"
    trimmed = work / f"{language}-{line_id}.mp3"
    async with limit:
        await edge_tts.Communicate(text, EDGE_VOICES[language], rate="+6%").save(str(raw))
    await asyncio.to_thread(
        subprocess.run,
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", f"{TRIM},areverse,{TRIM},areverse,apad=pad_dur=0.08",
         "-b:a", "48k", str(trimmed)],
        check=True,
    )
    await asyncio.to_thread(replace_file, trimmed, target)


async def main(only: list[str]) -> None:
    lines = json.loads(LINES.read_text(encoding="utf-8"))
    limit = asyncio.Semaphore(6)
    with tempfile.TemporaryDirectory() as work:
        await asyncio.gather(
            *(record(limit, Path(work), lang, key, text) for lang, items in lines.items() for key, text in items.items()
              if not only or key in only)
        )


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1:]))
