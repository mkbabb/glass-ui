# ink10m.py <json>...: MEASURE-10 part M, G-15's readings from m9/ink9.mjs logs: each log's summary, then every failing
# word or glyph (page, ground, scheme, dock, text, contrast against its need), every failing mark and hover, the hover
# notes against the current fill, and the presses read (held against hovered) per page.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f)); s = d["summary"]
    print(f"== {f.split('/')[-1]} [{d['engine']}, label {d['label']}, hstep {d['hstep']}, cstep {d['cstep']}, levels {d['lightLevel']}/{d['darkLevel']}]")
    print("   " + ", ".join(f"{k} {v}" for k, v in s.items()))
    for c in d["cells"]:
        w = f"{c['page']:15} {c['ground']:8} {c['scheme']:5}"
        for x in c.get("fails", []):
            print(f"   FAIL {w} {x.get('dock','')[:18]:18} {x['kind']:6} {str(x.get('text',''))[:22]:22} {x.get('cr')} need {x.get('need')}{' unsettled' if x.get('unsettled') else ''}")
        for x in c.get("markFails", []): print(f"   MARK {w} {json.dumps(x)[:200]}")
        for x in c.get("hoverFails", []): print(f"   HOVER {w} {json.dumps(x)[:200]}")
        for x in c.get("hoverNotes", []): print(f"   note {w} {x}")
        for m in c.get("marks", []): print(f"   mark {w} {m.get('dock','')[:18]:18} {m.get('name')}: {m.get('mark')} (floor {m.get('floor')}, base {m.get('base')})")
        if "press" in c:
            p = c["press"]; print(f"   press {w} " + "; ".join(f"{k} {v.get('seat')}: held/hovered {v.get('heldAgainstHovered')}" for k, v in p.items() if isinstance(v, dict)))
