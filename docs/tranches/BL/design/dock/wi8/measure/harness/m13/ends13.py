# ends13.py <ends json>...: MEASURE-13 part H.1, RU-346 as amended M8. RU-281's root clause in its two cases, on the
# ends readings (m12/ends12.mjs's JSON, every read of every cell, the open dock at rest):
#   (1) where the run does not fit (`fits` false): the root's box equals v11.2.2's root in the same cell (the room)
#       within 0.5 px; a cell with no v11.2.2 twin is printed;
#   (2) where it fits: the root's box is its content (the seats, gaps and reserves, `contentL` to `contentR`) and its
#       ends (the root's own pads, 8 px at the start), each side within 0.5 px; v11.2.2's root is printed beside with
#       the difference named (its widened current seat and its 12 px ends, RU-28 and RU-237).
# The plants: (1) the root shrunk to the window (s12-noshed / ru224-keep's ends readings as banked, whichever bites);
# (2) the end ghosts given a definite basis (m13/plant13.py `ru346-ghosts`), read on a build. Out: logs/m13-ends.txt.
import json, sys
from collections import defaultdict
num = lambda s: float(str(s).replace("px", "") or 0)
rows = []
for f in sys.argv[1:]:
    for r in json.load(open(f)): r["_f"] = f.split("/")[-1]; rows.append(r)
ref = {}
for r in rows:
    if r["label"] == "v1122":
        c = r["cell"]
        for x in r.get("reads", []): ref.setdefault((r["engine"], c["form"], c["width"], c["capn"], c["scheme"], c["dpr"], x.get("how"), x.get("current")), x)
tally = defaultdict(lambda: {"(1) GREEN": 0, "(1) RED": 0, "(1) printed": 0, "(2) GREEN": 0, "(2) RED": 0})
diffs = defaultdict(list)
for r in rows:
    if r["label"] == "v1122": continue
    c = r["cell"]; key = f"{r['_f'].split('.ends')[0].split('-ends')[0]} {r['engine']} {r['label']}"
    for x in r.get("reads", []):
        R0 = ref.get((r["engine"], c["form"], c["width"], c["capn"], c["scheme"], c["dpr"], x.get("how"), x.get("current")))
        if not x.get("fits"):
            if R0 is None: tally[key]["(1) printed"] += 1; continue
            off = max(abs(x["rootX"] - R0["rootX"]), abs(x["rootX"] + x["rootW"] - R0["rootX"] - R0["rootW"]))
            ok = off <= 0.5
            tally[key]["(1) GREEN" if ok else "(1) RED"] += 1
            if not ok: diffs[key].append(f"(1) {c['form']} w{c['width']} cap{c['capn']}: root {x['rootX']}+{x['rootW']} against v11.2.2's {R0['rootX']}+{R0['rootW']}")
        else:
            s0 = x["contentL"] - x["rootX"] - num(x["padL"]); s1 = (x["rootX"] + x["rootW"]) - x["contentR"] - num(x["padR"])
            ok = abs(s0) <= 0.5 and abs(s1) <= 0.5
            tally[key]["(2) GREEN" if ok else "(2) RED"] += 1
            beside = f"; v11.2.2's root {R0['rootX']}+{R0['rootW']} ({x['rootW'] - R0['rootW']:+.1f} px: its current seat widened and 12 px ends)" if R0 else ""
            if not ok or len(diffs[key + " (2) printed"]) < 2: diffs[key + (" (2)" if not ok else " (2) printed")].append(f"(2) {c['form']} w{c['width']} cap{c['capn']}: root {x['rootX']}+{x['rootW']}, content {x['contentL']}..{x['contentR']}, pads {x['padL']}/{x['padR']}: off {s0:+.2f}/{s1:+.2f}{beside}")
for k, t in sorted(tally.items()): print(f"{k}: " + ", ".join(f"{n} {v}" for n, v in t.items() if v))
for k, v in sorted(diffs.items()):
    for l in v[:4]: print(f"  {k}: {l}")
