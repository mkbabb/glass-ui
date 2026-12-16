"""Tallies the theme-turn witness by row, side and engine from the verbose run logs.

Usage: python3 -I tally.py LOG...   (each a readings/<tag>/<side>/run-<engine>-*.log)
Prints one line per log: side, engine, and per row the cells green and red.
"""

import re
import sys

ROWS = [
    # (row, test-name fragment); the first fragment a cell's name holds decides its row.
    ("3 no second mark", "More Contrast true"),
    ("3 no second mark", "forced colours true"),
    ("1 face", "the face:"),
    ("1 face", "under forced colours with a"),
    ("1 face", "the glyph's colour is its theme's"),
    ("1 face", "motion no-preference > a tap runs three legs"),
    ("2 crossfade", "motion reduce > a tap runs three legs"),
    ("1 face", "a hover runs the plate's fade"),
    ("1 face", "shows no on fill and no border"),
    ("2 crossfade", ""),
]

MARK = re.compile(r"^\s*([✓×])\s+\S*theme-turn\.browser\.test\.ts > (.*?)(?: \d+ms)?$")


def row_of(name: str) -> str:
    for row, frag in ROWS:
        if frag in name:
            return row
    return "?"


for path in sys.argv[1:]:
    side = "base" if "/base/" in path else "cure"
    engine = "webkit" if "webkit" in path else "chromium"
    counts: dict[str, list[int]] = {}
    for line in open(path, encoding="utf-8"):
        m = MARK.match(line)
        if not m:
            continue
        row = row_of(m.group(2))
        green, red = counts.setdefault(row, [0, 0])
        counts[row] = [green + (m.group(1) == "✓"), red + (m.group(1) == "×")]
    total = [sum(v[0] for v in counts.values()), sum(v[1] for v in counts.values())]
    parts = "; ".join(f"row {k}: {v[0]} green, {v[1]} red" for k, v in sorted(counts.items()))
    print(f"{side} {engine}: {total[0]} green, {total[1]} red | {parts}")
