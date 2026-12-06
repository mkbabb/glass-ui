# sum-c4.py <c4-*.json> (round 4, from the round-3 critic's sum-strip.py): the strip and fourier-header cells, each
# tree, scheme and motion: what was held, and each shot's mean colour / spread, before, at the held first, middle
# and last frames, and after; with which consecutive shots are byte-equal.
import json, sys
TREE = {"crit3-base": "base", "crit3-cure": "cure"}
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"], d["started"], "to", d.get("finished"))
for k, v in d["cells"].items():
    name, tree, scheme, motion = k.split("|")
    if name not in ("c3-strip", "c4-fhdr"): continue
    tag = f"{name} {TREE.get(tree, tree)} {scheme} {motion}"
    if "error" in v: print(tag, "ERROR", v["error"]); continue
    s = v["steps"]; st = v["stats"]
    extra = f"| names at first {s['start'].get('names')} after {s['finish'].get('names')}" if name == "c3-strip" else f"| pictures first {s['start'].get('pics')} mid {s['toMid'].get('pics')}"
    print(tag, "| held", len(s["start"]["held"]), sorted(set(s["start"]["held"])), "| marked at first", s["start"]["marked"], "after", s["finish"]["marked"], extra)
    for part in st["before"]:
        e = v["equal"][part]
        print("   ", part, " ".join(f'{w}={st[w][part]["rgb"]}/{st[w][part]["spread"]}' for w in ("before", "first", "mid", "last", "after")),
              "| equal:", ",".join(x for x in ("beforeFirst", "firstMid", "midLast", "lastAfter", "beforeAfter") if e[x]) or "none")
