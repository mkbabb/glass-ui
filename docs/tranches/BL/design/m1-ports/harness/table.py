# table.py <engine> [labels]: one line per cell and variant, a verdict per label (default
# base,am,final), from readings/<engine>-<label>.json.
import json, sys, os
RD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "readings")
eng = sys.argv[1]
recs = {}
LABELS = (sys.argv[2] if len(sys.argv) > 2 else "base,am,final").split(",")
for lab in LABELS:
    p = os.path.join(RD, f"{eng}-{lab}.json")
    if os.path.exists(p):
        recs[lab] = json.load(open(p))["cells"]
cells = next(iter(recs.values())).keys() if recs else []
for c in cells:
    for k in recs[LABELS[-1]][c].keys() if LABELS[-1] in recs else []:
        v = [recs[l].get(c, {}).get(k, {}) for l in LABELS if l in recs]
        print(f"{c:8} {k:22} " + " | ".join((x.get("verdict") or ("skip" if x.get("skipped") else ("ERR " + x.get("error", "")[:60])) ) for x in v))
