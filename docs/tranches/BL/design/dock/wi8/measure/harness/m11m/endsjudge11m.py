# endsjudge11m.py <ends11 json>...: MEASURE-11 part M, m11/ends11.mjs's cells judged as RULINGS-10 restates them.
# Phone cells (coarse, RU-224 as amended, RU-243, ORCH-LINES-10 items 12 and 14): at every rest no seat is cut, the
# plate beside each end seat is 0 to 4 px (the reserve), the window is an odd count of whole seats from three, two where
# three do not fit, one where two do not (fits judged from the dock's inset: the room the page's 8 px gutters leave), a
# centred rest has the current seat in the middle slot (the nearer middle of an even window), and the open dock stands
# no nearer the screen's sides than the 8 px gutter. ends11's own "no peek" and "off the middle" clauses read 11.2.2's
# centred form and are printed, not judged. Other cells (fine pointer, RU-225): ends11's own verdict, except that a run
# that is not whole seats (word tabs of unequal width, `data-run-whole` unset) keeps today's scroll by RU-224, so its
# "cut at rest" lines are printed apart, not judged.
import json, sys
from collections import defaultdict
GUT = 8
def judge_phone(x):
    why = []
    if x["cuts"]: why.append(f"cut {len(x['cuts'])}")
    for side in ("blankL", "blankR"):
        b = x[side]
        if b < -0.5 or b > 4.5: why.append(f"{side} {b}")
    n = x["wholeN"]; pitch = x["seatW"] + x["gap"]
    spare = max(0, x["insetL"] - GUT) + max(0, x["insetR"] - GUT)
    if n >= 3 and n % 2 == 0: why.append(f"{n} whole (even)")
    if n >= 3 and spare >= 2 * pitch: why.append(f"{n} whole with room for {n+2} (spare {spare})")
    if n in (1, 2) and spare >= pitch: why.append(f"{n} whole with room for {n+1} (spare {spare})")
    if n == 0: why.append("no whole seat")
    if x.get("kind") == "centred" and n >= 1:
        mids = {(n - 1) // 2} if n % 2 else {n // 2 - 1, n // 2}
        if x.get("curSlot") not in mids: why.append(f"current in slot {x.get('curSlot')} of {n}")
    if min(x["insetL"], x["insetR"]) < GUT - 0.5: why.append(f"inset {x['insetL']}/{x['insetR']} inside the {GUT} px gutter")
    return why
for f in sys.argv[1:]:
    d = json.load(open(f)); tally = defaultdict(lambda: [0, 0])
    print(f"== {f.split('/')[-1]}")
    for r in d:
        c = r["cell"]; reads = r.get("reads", [])
        key = f"{r['engine']} {r['label']} {c['form']}"
        if not reads: print(f"  ERROR {key} {json.dumps(c)} {r.get('error','')[:100]}"); tally[key][1] += 1; continue
        if c["form"] == "phone" and c.get("coarse"):
            bad = [(x.get("current"), x.get("how"), judge_phone(x)) for x in reads]; bad = [b for b in bad if b[2]]
            ok = not bad
            x0 = reads[0]
            if not ok:
                print(f"  RED {key} w{c['width']} cap{c.get('capn')} {c['scheme'][0]} dpr{c['dpr']}: {x0['wholeN']} whole, port {x0['portW']}, inset {x0['insetL']}/{x0['insetR']}; " + "; ".join(sorted({', '.join(b[2]) for b in bad})))
        else:
            notwhole = not any(x.get("whole") for x in reads)
            why = sorted({w for x in reads for w in (x.get("why") or []) if not (notwhole and w.startswith("cut at rest"))})
            cuts = sorted({w for x in reads for w in (x.get("why") or []) if notwhole and w.startswith("cut at rest")})
            ok = not why
            if not ok: print(f"  RED {key} {json.dumps({k: c[k] for k in c if k not in ('form',)})}: " + "; ".join(why)[:300])
            if cuts: print(f"  printed (not whole seats, today's scroll) {key} w{c['width']}: " + "; ".join(cuts)[:200])
        tally[key][0 if ok else 1] += 1
    for k, (g, b) in sorted(tally.items()): print(f"  {k}: {g} GREEN, {b} RED")
