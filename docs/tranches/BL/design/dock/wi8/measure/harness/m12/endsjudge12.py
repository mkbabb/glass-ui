# endsjudge12.py <ends12 json>...: MEASURE-12 part H.1/H.3 (RU-281 form (i), RU-309, RU-310, M18). m11m/endsjudge11m.py's
# phone clauses (no seat cut at rest, 0 to 4 px of glass beside an end seat inside the run, the window odd from three,
# two where three do not fit, one where two do not, the current in the middle slot, no nearer the screen's sides than
# the 8 px gutter) read on the GLASS (the plates), with RU-309's restated RU-27 clause in two parts:
#   (1) the root's box is the room: against v11.2.2's root in the same cell within 0.5 px (M18) where the JSON holds a
#       `v1122` label, else printed;
#   (2) the glass holds its whole seats, its reserves and its persistent regions (the plate's edge to the content's
#       edge is the root's own pad at each end), and the room it leaves is under one pitch, or under two where the odd
#       count dropped a seat, at the dock's two outer ends in two parts equal within 0.5 px.
# A cell with no leftover (the root is the glass: S1's form, the tip) reads (1) against v11.2.2 and prints (2) "no
# leftover outside the glass". The four-capsule-seat cells at 320 and 360 are printed (RU-289: today's scroll).
import json, sys
from collections import defaultdict
GUT = 8
def num(s):
    try: return float(str(s).replace("px", ""))
    except Exception: return 0.0
rows = []
for f in sys.argv[1:]: rows += json.load(open(f))
ref = {}
for r in rows:
    if r["label"] == "v1122" and r.get("reads"):
        c = r["cell"]; ref[(r["engine"], c["form"], c["width"], c["capn"], c["scheme"], c["dpr"])] = r["reads"][0]
tally = defaultdict(lambda: [0, 0, 0])
for r in rows:
    if r["label"] == "v1122": continue
    c = r["cell"]; reads = r.get("reads", []); key = f"{r['engine']} {r['label']} {c['form']}"
    if not reads: print(f"  ERROR {key} {c}"); tally[key][1] += 1; continue
    printed = c["form"] == "phone" and c["capn"] == 4 and c["width"] in (320, 360)
    why = set()
    for x in reads:
        pitch = (x["seatW"] or 0) + (x["gap"] or 0)
        if x["cuts"]: why.add(f"cut {len(x['cuts'])}")
        for side in ("blankL", "blankR"):
            if x[side] is not None and (x[side] < -0.5 or x[side] > 4.5): why.add(f"{side} {x[side]}")
        n = x["wholeN"]
        if c.get("coarse") or r["label"] != "tip":
            if n >= 3 and n % 2 == 0: why.add(f"{n} whole (even)")
        if x.get("kind") == "centred" and n >= 1:
            mids = {(n - 1) // 2} if n % 2 else {n // 2 - 1, n // 2}
            if x.get("curSlot") not in mids: why.add(f"current in slot {x.get('curSlot')} of {n}")
        # (1) the root against v11.2.2's
        R0 = ref.get((r["engine"], c["form"], c["width"], c["capn"], c["scheme"], c["dpr"]))
        if R0 and (abs(x["rootX"] - R0["rootX"]) > 0.5 or abs(x["rootW"] - R0["rootW"]) > 0.5):
            why.add(f"(1) root {x['rootX']}+{x['rootW']} against v11.2.2's {R0['rootX']}+{R0['rootW']}")
        # (2) the glass
        pad = num(x["padL"])
        if x["glassL"] is not None and abs(x["glassL"] - pad) > 0.5: why.add(f"(2) glass beside the content at the start {x['glassL']} (pad {pad})")
        sl, sr = x["shedL"], x["shedR"]
        if sl > 0.5 or sr > 0.5:
            if abs(sl - sr) > 0.5: why.add(f"(2) leftover {sl}/{sr} not equal")
            lim = 2 * pitch if n >= 2 else pitch
            if pitch and sl + sr >= lim: why.add(f"(2) leftover {sl + sr} not under {lim}")
        if min(x["insetL"], x["insetR"]) < GUT - 0.5: why.add(f"inset {x['insetL']}/{x['insetR']} inside the gutter")
    x0 = reads[0]
    tag = "PRINTED (RU-289)" if printed else ("GREEN" if not why else "RED")
    tally[key][2 if printed else (0 if not why else 1)] += 1
    print(f"  {tag} {key} w{c['width']} cap{c['capn']} {c['scheme'][0]} dpr{c['dpr']}: {x0['wholeN']} whole; root {x0['rootX']}+{x0['rootW']}; glass {x0['plateX']}..; leftover {x0['shedL']}/{x0['shedR']}" + ("; " + "; ".join(sorted(why)) if why else ""))
for k, (g, b, p) in sorted(tally.items()): print(f"{k}: {g} GREEN, {b} RED, {p} printed")
