# sum-veil.py (the round-13 critic) <json>...: the veil cell. Per frame from the veil's start: the trailing seat's
# region (real) and its copies' opacity, the plate's opacity and the plate copies'; the largest one-frame step of
# the real region and of the plate's glass at the open and folded places, and in what frame.
import json, sys
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"]); continue
        m = {x["n"]: x["t"] for x in c["marks"]}
        print(" ", key, m)
        rows = c["rows"]
        prev = None; most = (0, None)
        for r in rows[:22]:
            end = [g for g in r["regs"] if g[1] in (885, 746) or True]
            reals = [g for g in r["regs"] if g[0] == "real"]
            copies = [g for g in r["regs"] if g[0] == "copy"]
            tr = max((g for g in reals), key=lambda g: g[1]) if reals else None
            glass = [x for x in r["copies"]]
            line = f"    {r['t']:7.1f} {'C' if r['collapsed'] else 'E'} trailing real x{tr[1]} op {tr[2]}"
            if copies: line += " | copies " + " ".join(f"x{g[1]}:{g[2]}" for g in copies)
            line += f" | plate {r['plate']} copies {glass}"
            print(line)
            if prev is not None:
                dv = abs(tr[2] - prev[2])
                if dv > most[0]: most = (round(dv, 3), r["t"])
            prev = tr
        print("    largest one-frame step of the trailing region (real):", most)
