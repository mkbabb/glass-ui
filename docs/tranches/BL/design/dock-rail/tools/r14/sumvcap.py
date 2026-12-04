# sumvcap.py <engine-vcap.json>...: the veil cell (the capsule lane's critic-r3 `veil`, the dock alone) per tree,
# backdrop, width and scheme: for an expand and a fold, the band's largest one-frame step, its frame, the band's
# whole travel and the step's share of it, the rest and the first three frames; and on the change's first frame
# each glass copy's veil (its gradient's alpha), so a copy's tier shows.
import json, re, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d.get("engine"), d.get("version", ""), d.get("at", ""))
    for k, v in d.items():
        if not k.startswith("veil "): continue
        if not isinstance(v, dict) or "error" in v:
            print(k, "ERROR", str(v)[:200]); continue
        parts = []
        for act in ("expand", "collapse"):
            m = v[act]["main"]
            alphas = []
            for c in v[act]["firstCopies"]:
                a = re.search(r"/ ([0-9.]+)\)", c)
                alphas.append(c.split()[0] + (":" + a.group(1) if a else ":none"))
            parts.append(f"{act[:4]} {m['most']}/{m['travel']} share {m['share']} @{m['at']} [{', '.join(str(x) for x in m['vals'][:4])}] first {' '.join(alphas)}")
        print(k.replace("veil ", "").replace(" cap0", ""), " | ".join(parts))
