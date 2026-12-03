# table.py <readings/r2 dir>: round 2's readings, one line per cell and variant and tree,
# with the verdict and the numbers ROOT.md cites.
import json, sys, os, glob
d = sys.argv[1]
for path in sorted(glob.glob(os.path.join(d, "*-r2-*.json")) + glob.glob(os.path.join(d, "*-m1-*.json"))):
    rec = json.load(open(path))
    name = os.path.basename(path)[:-5]
    for cell, vs in rec["cells"].items():
        for key, v in vs.items():
            if "error" in v:
                print(f"{name:22} {cell:9} {key:18} ERROR {v['error'][:90]}"); continue
            verdict = v.get("verdict", v.get("skipped", ""))
            extra = ""
            if cell == "expand" and "firstIn" in v:
                fi, li = v.get("firstIn") or {}, v.get("lastIn") or {}
                dl = v.get("dialog") or {}
                extra = f"first op={fi.get('op')} p={fi.get('p')} step={v.get('openStep')} | last op={li.get('op')} p={li.get('p')} step={v.get('closeStep')} | gap={round(v.get('opGap', 0), 3)} | dialog gap={round(dl.get('opGap', -1), 3) if 'opGap' in dl else 'n/a'} first={dl.get('first')} | settles={v.get('settles')}"
            elif cell == "expand" and "firstOpen" in v:
                extra = f"first={v.get('firstOpen')} phases={v.get('phases')} settles={v.get('settles')} dialog={(v.get('dialog') or {}).get('first')}"
            elif cell == "rmswitch":
                c = v.get("closing") or []
                extra = f"frames={v.get('frames')} first3={[ (f['panel'], f['op']) for f in c[:3]]}"
            elif cell == "pagerkey":
                extra = f"by={v.get('by')} press={v.get('afterPress')} enter={v.get('afterEnter')} tap={v.get('afterTap')}"
            elif cell == "ink":
                h = v.get("hosts") or {}
                extra = " | ".join(f"{k}: cure={ (x.get('cure') or {}).get('node')}/{(x.get('cure') or {}).get('edge')} line={x['line']['node']}/{x['line']['edge']}" for k, x in h.items())
            elif cell == "field":
                extra = f"trigger={v.get('trigger')} field={v.get('field')}"
            print(f"{name:22} {cell:9} {key:18} {verdict:6} {extra[:400]}")
