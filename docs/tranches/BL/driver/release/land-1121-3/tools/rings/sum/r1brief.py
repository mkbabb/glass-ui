# r1brief.py <r1cells.json>...: the pick and dialog cells of round 1's probe, base / head: after a
# pointer pick, whether the trigger matches :focus-visible and its outline; the Dialog's word inks.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(d["engine"], d.get("version"), d["scheme"])
    for t in ("base", "head"):
        v = d["trees"][t]
        p = v.get("pick", {})
        picks = " ".join(f"{k}:fv={x.get('after', {}).get('fv')} [{x.get('after', {}).get('outline')}]" for k, x in p.items() if isinstance(x, dict))
        dl = v.get("dialog", {})
        inks = " ".join(f"{k}={x.get('ink')}" for k, x in dl.items() if isinstance(x, dict) and x.get("found"))
        print(f"  {t} pick {picks}")
        print(f"  {t} dialog {inks}")
