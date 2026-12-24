"""join.py: the parts a queue left, joined into readings/<label>-<engine>.json and .log, a later part's cell over an earlier one's."""
import json, os
R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200/readings/"
for l in ("cure", "onto", "onpaths"):
    for e in ("chromium", "webkit"):
        o = None
        for part in ("", "-a", "-b", "-c", "-r"):
            p = f"{R}r3/{l}{part}-{e}.json" if part else f"{R}{l}-{e}.json"
            if not os.path.exists(p) or (e == "webkit" and part == ""): continue
            d = json.load(open(p))
            if o: o["cells"].update(d["cells"])
            else: o = d
        if not o: print(l, e, "no readings"); continue
        c = {k: v for k, v in o["cells"].items() if "inline" not in k}; o["cells"] = c
        json.dump(o, open(f"{R}{l}-{e}.json", "w"), indent=1)
        red = [k for k, v in c.items() if not v["green"]]
        by = {}
        for k, v in c.items():
            n = k.split()[0]; by.setdefault(n, [0, 0])[0 if v["green"] else 1] += 1
        with open(f"{R}{l}-{e}.log", "w") as f:
            for k, v in c.items(): f.write(("green " if v["green"] else "RED   ") + k + "  " * bool(v["fails"]) + "; ".join(v["fails"]) + "\n")
            f.write(f"{l} {e} {o['version']}: {len(c) - len(red)} green, {len(red)} red\n")
        print(l, e, o["version"], len(c), by, red[:8])
