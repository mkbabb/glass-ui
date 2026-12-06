# sum-strip.py <c3-*.json>: the strip cell, each tree, scheme and motion: what was held, and each shot's mean
# colour / spread for the named header's glass and the named wrapper's overlap, before, at the held first and last
# frames, and after; with which shots are byte-equal.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for k, v in d["cells"].items():
    if not k.startswith("c3-strip"): continue
    if "error" in v: print(k, "ERROR", v["error"]); continue
    s = v["steps"]; st = v["stats"]
    print(k, "| held", len(s["start"]["held"]), "| marked at first", s["start"]["marked"], "| names at first", s["start"]["names"], "| after", s["finish"]["marked"], s["finish"]["names"])
    for part in ("glass", "overlap"):
        e = v["equal"][part]
        print("   ", part, " ".join(f'{w}={st[w][part]["rgb"]}/{st[w][part]["spread"]}' for w in ("before", "first", "last", "after")),
              "| equal:", ",".join(x for x in ("beforeFirst", "firstLast", "lastAfter", "beforeAfter") if e[x]) or "none")
