"""The witness table for LANDING.md, from the probe's results in both engines.

One line per cell and engine: for each state, the count of forms (theme x width x reduced)
that passed, and which forms did not. `python3 -I table.py results/chromium.json results/webkit-a.json results/webkit-b.json`
"""
import json
import sys
from collections import OrderedDict

ROW = {
    "layout": "1", "travel": "1, 7", "form": "1 (keep)",
    "fill": "2", "track": "2", "press": "2 (keep)", "pressfade": "7",
    "thumbless": "3", "knobs": "3 (keep)", "spectrum": "3 (keep)",
    "float": "4", "drift": "4", "tween": "4", "reduced": "4", "ring": "4", "swipe": "4",
    "tap": "4 (keep)", "fold": "4", "neighbour": "4 (keep)", "ground": "4", "counts": "4 (reading)",
    "readout": "5", "lens": "6",
    "endring": "4 (keep)", "labeled": "4", "follow": "4", "composite": "4",
    "masks": "4", "cover": "4 (keep)", "scroll": "4", "ringcut": "4", "padded": "4", "forced": "4", "idle": "4 (reading)",
    "anchor": "4", "portout": "4", "ends": "5", "kept": "4",
}
NAMES = {"base": "v11.3.0", "r2": "round 2", "r3": "round 3", "cure": "cure"}


def form(r):
    return f"{r['theme']} {r['width']}{' reduced' if r.get('reduced') else ''}"


def main(paths):
    rows = OrderedDict()
    states = []
    for path in paths:
        for r in json.load(open(path)):
            key = (r["cell"], r["engine"])
            if r["state"] not in states:
                states.append(r["state"])
            rows.setdefault(key, {}).setdefault(r["state"], []).append(r)
    states.sort(key=lambda st: list(NAMES).index(st) if st in NAMES else 9)
    print("| cell | row | engine | " + " | ".join(NAMES.get(st, st) for st in states) + " |")
    print("|---|---|---|" + "---|" * len(states))
    for (cell, engine), by in rows.items():
        out = []
        for state in states:
            rs = by.get(state, [])
            if not rs:
                out.append("not run")
                continue
            if all(r.get("pass") is None for r in rs):
                out.append("no reading (" + str(rs[0].get("reading"))[:80] + ")")
                continue
            green = [r for r in rs if r.get("pass") is True]
            red = [r for r in rs if r.get("pass") is not True]
            text = f"{len(green)} green / {len(red)} red"
            if red and green:
                text += " (red: " + ", ".join(form(r) for r in red) + ")"
            out.append(text)
        print(f"| {cell} | {ROW.get(cell, '?')} | {engine} | " + " | ".join(out) + " |")


main(sys.argv[1:])
