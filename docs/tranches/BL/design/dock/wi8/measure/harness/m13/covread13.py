# covread13.py <prefix-dir>: MEASURE-13 part H.2, RU-335 (R9). Each coverage witness's table (m12/covmap12.mjs `map` on
# m13/cov13.mjs's tour for that witness alone, no units) read for its range: the code lines of the range the witness left
# unrun (the table's "neither" lines inside it). A witness whose range has none unrun ran it. Out: logs/m13-cov-witness.txt.
import json, os, sys
D = sys.argv[1]
W = {"resize": ("composables/useDockBody.ts", 1476, 1497), "swipe": ("composables/useDockRun.ts", 493, 530), "long": ("composables/useDockState.ts", 489, 491),
     "grasp": ("GlassDock.vue", 678, 682), "posbox": ("composables/useDockRunMark.ts", 120, 122)}
for k, (f, a, b) in W.items():
    p = os.path.join(D, f"m13-cov-{k}.json")
    if not os.path.exists(p): print(f"{k}: no table"); continue
    t = json.load(open(p)); row = next((r for r in t["rows"] if r["file"] == f), None)
    if not row: print(f"{k}: {f} not in the table"); continue
    unrun = [ln for (x, y) in row["ranges"] for ln in range(x, y + 1) if a <= ln <= b]
    print(f"{k}: {f}:{a}-{b}: {len(unrun)} code line(s) unrun{(' ' + str(unrun)) if unrun else ''} -> {'the witness runs its range' if not unrun else 'RED: the range is not run by its witness'}")
print("pinned (useDockState.ts:743-745) and the re-keyed layer (DockLayer.vue:45-55): not built; no cell of the measure page gives a never-folding dock's ref for expand() or binds a DockLayer's label to state (cov13.mjs's header)")
