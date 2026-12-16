# table.py <engine> <set>: base -> cure per reading per cell, from logs/probe.{cbase,ccure}.<engine>.<set>.json
import json, sys
eng, st = sys.argv[1], sys.argv[2]
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/critic-r2/logs"
b = {r["cell"]: r for r in json.load(open(f"{L}/probe.cbase.{eng}.{st}.json"))["results"]}
c = json.load(open(f"{L}/probe.ccure.{eng}.{st}.json"))
print(f"# {eng} {c.get('version')} set={st}")
def val(v):
    if not isinstance(v, dict): return None
    if "edgeMin" in v: return v["edgeMin"]
    if "drawn" in v: return v["drawn"]
    return None
for r in c["results"]:
    cell = r["cell"]; br = b.get(cell, {})
    extra = []
    if r.get("crashed") or br.get("crashed"): extra.append(f"crashed base={br.get('crashed')} cure={r.get('crashed')} atHover base={br.get('crashedAtHover')} cure={r.get('crashedAtHover')}")
    print(f"\n## {cell} {' '.join(extra)}")
    for k, v in r.items():
        x = val(v)
        if x is None: continue
        y = val(br.get(k))
        meta = ""
        if isinstance(v, dict):
            for m in ("hover", "focusVisible"):
                if m in v: meta += f" {m}={v[m]}"
            if v.get("placeholder"): meta += f" ph={v['placeholder']} fill={v['fill']} well={v.get('well')}"
            if v.get("ink"): meta += f" ink={v['ink']} ground={v['ground']}"
            if "sides" in v: meta += f" sides={v['sides']}"
        print(f"  {k:22s} {y} -> {x}{meta}")
