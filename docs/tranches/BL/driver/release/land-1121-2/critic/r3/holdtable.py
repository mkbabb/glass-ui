# holdtable.py <hold-*.json>...: per engine, context and tree, the cells where a capsule seat
# acted (a menu or list opened, a popover shown, or a capsule click) out of those read, and
# the range of the press's time after the flip and the seat's fade (filter opacity) there.
import json, re, sys
from collections import defaultdict
rows = defaultdict(lambda: {"n": 0, "acted": 0, "faint": 0, "err": 0, "t": [], "op": []})
for f in sys.argv[1:]:
    j = json.load(open(f))
    for c in j["cells"]:
        k = (j["engine"], c["ctx"], c["tree"])
        r = rows[k]
        if "error" in c:
            r["err"] += 1
            continue
        r["n"] += 1
        a = c["atPress"]
        acted = bool(c["menuOpened"] or c["popoverShown"] or c["capsuleClicks"])
        if acted:
            r["acted"] += 1
            r["t"].append(a["sinceFlip"])
            m = re.search(r"opacity\(([\d.]+)\)", a.get("musicFilter") or "")
            op = float(m.group(1)) if m else 1.0
            if "full" in c["ctx"]:
                op = float(a["capsuleOpacity"] or 0)
            r["op"].append(op)
            if op < 1:
                r["faint"] += 1
print("| engine | context | tree | cells | a capsule seat acted | of those, the seat under full strength | at (ms after the flip) | the seat's opacity then |")
print("|---|---|---|---|---|---|---|---|")
for (e, ctx, tree), r in sorted(rows.items(), key=lambda kv: (kv[0][0], kv[0][1], ["r2", "head", "cure"].index(kv[0][2]))):
    t = f"{min(r['t'])} to {max(r['t'])}" if r["t"] else "-"
    op = f"{min(r['op']):.2f} to {max(r['op']):.2f}" if r["op"] else "-"
    err = f" ({r['err']} errors)" if r["err"] else ""
    print(f"| {e} | {ctx} | {tree} | {r['n']}{err} | {r['acted']} | {r['faint']} | {t} | {op} |")
