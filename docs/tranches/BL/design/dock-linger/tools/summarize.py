# summarize.py: the readings' JSON (readings/<engine>-<part>.json) as markdown tables.
# python3 -I summarize.py <readings-dir>
import json, sys, os
R = sys.argv[1]
TREE = {"b0": "base", "base": "cure"}
EXPECT = {"sweep": 400, "d4800": 2400, "d60000": 6000, "focus": 1500}
def load(e, p):
    f = os.path.join(R, f"{e}-{p}.json")
    return json.load(open(f)) if os.path.exists(f) else None
for e in ("chromium", "webkit"):
    runs = [load(e, p) for p in ("base", "cure", "minute")]
    rows = [r for run in runs if run for r in run["rows"]]
    if not rows: continue
    ver = next(run["version"] for run in runs if run)
    print(f"\n### {e} {ver}\n")
    print("| cell | tree | light, full | light, reduce | dark, full | dark, reduce |")
    print("| --- | --- | --- | --- | --- | --- |")
    for cell in ("sweep", "d4800", "d60000", "focus", "rest", "escape", "outside"):
        for tree in ("b0", "base"):
            vals = []
            any_ = False
            for sc in ("light", "dark"):
                for mo in ("full", "reduce"):
                    r = next((x for x in rows if x["cell"] == cell and x["tree"] == tree and x["scheme"] == sc and x["motion"] == mo), None)
                    if not r: vals.append("–"); continue
                    any_ = True
                    if "error" in r: vals.append("error"); continue
                    if cell == "rest": vals.append("open at 8 s" if r.get("openAfter8s") else "**folded**")
                    else:
                        v = r.get("ms")
                        s = "no fold" if v is None else f"{v:,.0f} ms"
                        m = r.get("morph")
                        if m and cell in ("escape", "outside", "sweep"): s += f" ({m['between']} f)"
                        vals.append(s)
            if any_: print(f"| {cell} | {TREE[tree]} | " + " | ".join(vals) + " |")
