"""The LANDING figures, from the witness readings of one side.

Usage: python3 -I summarise.py readings/r1/cure   (reads theme-turn-<engine>.json there)
"""

import json
import os
import sys

root = sys.argv[1]
for engine in ("chromium", "webkit"):
    path = os.path.join(root, f"theme-turn-{engine}.json")
    if not os.path.exists(path):
        continue
    r = json.load(open(path))
    strips = {k: v for k, v in r.items() if k.startswith("strip ")}
    vt = {k: v for k, v in strips.items() if " no-vt " not in k}
    novt = {k: v for k, v in strips.items() if " no-vt " in k}
    between = [min(v["between"]["ground"], v["between"]["ink"]) for v in strips.values()]
    steps = [max(v["step"][c] for c in ("ground", "ink", "card", "crescent")) for v in vt.values()]
    novt_steps = [max(v["step"][c] for c in ("ground", "ink")) for v in novt.values()]
    colour = [v["colourStep"] for k, v in vt.items() if "no-preference" in k]
    apart = [v["apart"] for v in vt.values()]
    apart_words = [v["apartWords"] for v in novt.values()]
    legs = {k: v for k, v in r.items() if k.startswith("legs ") and "no-preference" in k}
    colours = {k: v for k, v in r.items() if k.startswith("colour ")}
    back = {k: v for k, v in r.items() if k.startswith("turn back ") and "real" not in k}
    print(f"== {engine}: {len(r)} readings")
    print(f"strips {len(strips)}: frames between, least {min(between)}; step at most {max(steps):.3f} "
          f"(with view transitions), {max(novt_steps):.3f} (without); glyph colour step at most {max(colour):.3f}; "
          f"apart at most {max(apart):.3f}; words from ground without view transitions at most {max(apart_words):.3f}")
    for k, v in legs.items():
        print(f"{k}: lands {v['lands']}, steps {v['steps']}, colour ahead {v['colourAhead']:.2e}")
    for k, v in colours.items():
        print(f"{k}: on page {v['onPage']}, on plate {v['onPlate']}")
    for k, v in back.items():
        print(f"{k}: at 100 ms {v['p100']}, back {v['back']}, final {v['final']}, log {v['log']}")
