# sum-veil2.py (the round-13 critic) <json>...: the veil cell at the folded place. Per read: the marks, the largest
# one-frame step of the trailing region (real) at the folded place once the dock has folded, and per frame there
# the region's opacity / the plate's glass (its copy at the new box while the fade runs, the plate after).
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"]); continue
        prev = None; big = (0, None, None); seq = []
        for r in c["rows"]:
            reals = [g for g in r["regs"] if g[0] == "real"]
            tr = max(reals, key=lambda g: g[1])
            glass = [x[1] for x in r["copies"] if x[0] == "glass"]
            if not (r["collapsed"] and tr[1] == 746): continue
            v = tr[2]
            seq.append((round(r["t"]), v, glass[0] if glass else r["plate"]))
            if prev is not None and abs(v - prev) > big[0]: big = (round(abs(v - prev), 3), r["t"], (prev, v))
            prev = v
        m = {x["n"]: x["t"] for x in c["marks"]}
        print(" ", key, m, "largest step at the folded place:", big)
        print("    ", " ".join(f"{t}:{v}/{g}" for t, v, g in seq[:16]))
