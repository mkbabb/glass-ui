# r4/summ.py <readings.json>...: round 4's cells, base / head. The words' lowest ratio over the ground under
# them, at rest, hovered and held (q) and at rest and held on a coarse pointer (qc); the disabled toggles'
# ink and fill; Home Assistant's lead glyphs against the brightest ground pixel; the plant edge's frames.
import json, sys

def fills(x):
    return x.get("bg", "")

for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"\n## {f.split('/')[-1]} ({d['engine']}, reduced={d['reduced']})")
    for scheme in d["schemes"].split(","):
        print(f"\n### {scheme}")
        cb, cc = d["cells"].get(f"base-{scheme}", {}), d["cells"].get(f"head-{scheme}", {})
        for cell, states in (("q", ("rest", "hover", "held")), ("qc", ("rest", "held"))):
            b, c = cb.get(cell), cc.get(cell)
            if not b or not c: continue
            if "error" in b or "error" in c:
                print(cell, "ERROR", b.get("error"), c.get("error")); continue
            print(f"{cell} media base {b['media']} head {c['media']}")
            for k in ("dq-off", "dq-on", "nq-off", "nq-on"):
                for g in ("page", "card"):
                    kb, kc = b[f"{k}-{g}"], c[f"{k}-{g}"]
                    row = " | ".join(f"{s} {kb[s]['min']:.2f} / {kc[s]['min']:.2f}" for s in states)
                    act = "".join("A" if kc[s].get("active") else "-" for s in states)
                    print(f"  {k:6} {g:4} {row}   head ink {kc['rest']['ink']}→{kc[states[-1]]['ink']} {act}")
            if cell == "q":
                for k in ("dq-dis", "nq-dis"):
                    for g in ("page", "card"):
                        kb, kc = b[f"{k}-{g}"], c[f"{k}-{g}"]
                        print(f"  {k:6} {g:4} base {kb['color']} on {kb['bg']} ({kb['min']:.2f}) / head {kc['color']} on {kc['bg']} ({kc['min']:.2f})")
        hb, hc = cb.get("ha"), cc.get("ha")
        if hb and hc and "error" not in hb and "error" not in hc:
            for t in ("h-lit", "h-fan", "h-off", "h-bub"):
                xb, xc = hb["tiles"][t], hc["tiles"][t]
                print(f"  {t:6} glyph {xb['stroke']} {xb['glyphVsBrightest']:.2f} / {xc['stroke']} {xc['glyphVsBrightest']:.2f}")
            for p in ("h-plant", "h-plant-fix"):
                for way in ("out", "in"):
                    for tree, h in (("base", hb), ("head", hc)):
                        fr = h[f"{p}-{way}"]
                        print(f"  {p:11} {way:3} {tree}: " + " ".join(f"{x['a']}@{x['off']}" if x['s'] != "none" else "none" for x in fr))
        elif hb or hc:
            print("ha ERROR", (hb or {}).get("error"), (hc or {}).get("error"))
