# ranges.py <readings/r5>: per cell and tree, the range of the fold time across the four columns
# (and the escape or outside time after a hold), for the summary lines under ROOT's table.
import json, os, sys
R = sys.argv[1]
acc = {}
for e in ("chromium", "webkit"):
    for t in ("lf", "dr"):
        p = os.path.join(R, f"{e}-{t}.json")
        if not os.path.exists(p):
            continue
        for r in json.load(open(p))["results"]:
            k = (r["cell"], r["tree"])
            v = r.get("foldMsAfterPick") if r["cell"] == "dogleg" else r.get("ms")
            a = acc.setdefault(k, {"ms": [], "open": 0, "after": [], "cols": 0, "between": [], "anims": []})
            a["cols"] += 1
            if v is None:
                a["open"] += 1
                for x in ("escapeMs", "outsideMs"):
                    if r.get(x) is not None:
                        a["after"].append(r[x])
            else:
                a["ms"].append(v)
            m = r.get("morph")
            if m:
                a["between"].append(m["between"]); a["anims"].append(m["anims"])
for (c, tr), a in sorted(acc.items()):
    rng = f"{round(min(a['ms'])):,} to {round(max(a['ms'])):,} ms" if a["ms"] else "-"
    aft = f" then {round(min(a['after']))} to {round(max(a['after']))} ms" if a["after"] else ""
    fr = f" frames {min(a['between'])}-{max(a['between'])} anims {min(a['anims'])}-{max(a['anims'])}" if a["between"] else ""
    print(f"{c:<11} {tr:<5} cols={a['cols']} folds {rng}; open in {a['open']}{aft}{fr}")
