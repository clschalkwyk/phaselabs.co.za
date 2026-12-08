#!/usr/bin/env python3
"""Render the original PhaseLabs Arcade phrase with Python and FFmpeg."""
from array import array
from math import sin, tau
from pathlib import Path
from random import Random
import subprocess
import sys

rate, slot = 44100, .24
mix = [0.] * (rate * 8)
rng = Random(8)

def tone(start, length, midi, level, kind):
    freq = 440 * 2 ** ((midi - 69) / 12)
    offset = round(start * rate)
    last_noise = 0
    for i in range(min(round(length * rate), len(mix) - offset)):
        t = i / rate
        phase = (t * freq) % 1
        if kind == "pulse":
            sample = sum(sin(tau * phase * n) * sin(.28 * n * 3.14159) / n for n in (1, 2, 3, 4, 5))
        elif kind == "triangle":
            sample = 1 - 4 * abs(phase - .5)
        elif kind == "kick":
            sample = sin(tau * (t * 64 + .65 * (1 - 2.71828 ** (-65 * t))))
        else:
            if i % 10 == 0:
                last_noise = rng.uniform(-1, 1)
            sample = last_noise
        envelope = min(1, t / .009) * max(0, 1 - t / length) ** (2 if kind in ("kick", "noise") else .55)
        mix[offset + i] += sample * envelope * level

lead = [
    72, 76, 79, 84, None, 79, 81, 79,
    74, 77, 81, 86, 84, 81, None, 77,
    76, 79, 84, 88, 86, 84, 81, 79,
    77, 79, 83, 79, 84, None, None, None,
]
for pos, note in enumerate(lead):
    t = slot * pos + .035
    if note is not None:
        tone(t, .19 if pos != 28 else .63, note, .23, "pulse")
        if pos % 4 == 3:
            tone(t + .12, .11, note, .038, "pulse")
    if pos < 29:
        root = [36, 38, 40, 43][pos // 8]
        tone(t, .17, root + [0, 0, 12, 7][pos % 4], .19, "triangle")
        if pos % 4 == 0:
            tone(t, .17, 36, .14, "kick")
        if pos % 4 == 2:
            tone(t, .10, 36, .11, "noise")
        if pos % 2 == 1:
            tone(t, .04, 36, .052, "noise")
for note in (48, 64, 67):
    tone(28 * slot + .035, .7, note, .053, "triangle")
pcm = array("h", (round(max(-1, min(1, x)) * 32767) for x in mix))
if sys.byteorder != "little":
    pcm.byteswap()
asset = Path(__file__).resolve().parents[1] / "src/assets/phase-arcade.mp3"
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "s16le",
                "-ar", str(rate), "-ac", "1", "-i", "-", "-codec:a", "libmp3lame",
                "-b:a", "32k", str(asset)], input=pcm.tobytes(), check=True)
