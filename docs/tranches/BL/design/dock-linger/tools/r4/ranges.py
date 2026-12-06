# ranges.py <readings dir>: min and max of each cell's time per tree, over both engines and
# both schemes, for ROOT's summary lines; plus the morph frames and reduced animations.
import json, os, sys, collections
D = sys.argv[1]
ms = collections.defaultdict(list); fr = collections.defaultdict(list); extra = collections.defaultdict(list)
for f in sorted(os.listdir(D)):
    if not f.endswith(".json"): continue
    d = json.load(open(os.path.join(D, f)))
    eng = d["engine"]
    for r in d["results"]:
        k = (r["tree"], r["cell"])
        if r.get("ms") is not None: ms[k].append(r["ms"])
        for e in ("escapeMs", "outsideMs"):
            if r.get(e) is not None: extra[k + (e,)].append(r[e])
        m = r.get("morph")
        if m: fr[(eng, r["motion"], r["tree"])].append((m["between"], m["anims"]))
        if r["cell"] in ("dogleg", "dogleg24") and r.get("foldMsAfterLeave") is not None: extra[k + ("foldAfterLeave",)].append(r["foldMsAfterLeave"])
        if r["cell"] in ("dogleg", "dogleg24"): extra[k + ("menu/pick/open8",)].append((r.get("menuOpenAfterRest"), r.get("picked"), r.get("dockOpenAt8s")))
        if r["cell"] == "rest": extra[k + ("open8",)].append(r.get("openAfter8s"))
        if "ringAfterPick" in r: extra[k + ("ringAfterPick",)].append(r["ringAfterPick"])
for k, v in sorted(ms.items()): print("ms", k, f"{min(v):,.0f}..{max(v):,.0f}", len(v))
for k, v in sorted(extra.items()):
    if isinstance(v[0], (int, float)) and not isinstance(v[0], bool): print("x ", k, f"{min(v):,.0f}..{max(v):,.0f}", len(v))
    else: print("x ", k, sorted(set(map(str, v))), len(v))
for k, v in sorted(fr.items()): print("fr", k, "between", min(a for a, _ in v), "..", max(a for a, _ in v), "anims", min(b for _, b in v), "..", max(b for _, b in v))
