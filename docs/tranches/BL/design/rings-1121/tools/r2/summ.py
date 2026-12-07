# summ.py <reading.json>: round 2's cells in one line each.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), "reduced" if d["reduced"] == "1" else "motion", "forced" if d["forced"] == "1" else "")
for k, c in d["cells"].items():
    print("==", k)
    if "error" in c:
        print("  ERROR", c["error"]); continue
    if "forced" in c:
        for n, r in c["forced"].items():
            print(f"  {n:16} rest={r.get('rest')!s:38} focus={r.get('focus')!s:38} after={r.get('after')}")
        continue
    for n, r in c["rings"].items():
        if not r.get("found"):
            print(f"  {n:16} MISSING"); continue
        print(f"  {n:16} fv={int(r['fv'])} mids on/off {r['midsOn']:2}/{r['midsOff']:2}  on {r['on'][:8]}  off {r['off'][:8]}  rest[{r['rest']}]")
    r = c["dialogClose"]
    print(f"  {'dialog-close':16} fv={int(r.get('fv',0))} mids on/off {r.get('midsOn')}/{r.get('midsOff')}  on {r.get('on',[])[:8]}  off {r.get('off',[])[:8]}")
    for n in ("selectedCard", "otherCard"):
        print(f"  {n:16} {c[n]}")
    print(f"  disable          {c['disable'].get('onDistinct')}/{c['disable'].get('offDistinct')} distinct frames on/off")
    for n in ("quietOn", "quietOff", "secondary", "hostFill"):
        r = c[n]
        print(f"  {n:10} rest {r['rest']:32} hover {r['hover']:32} press {r['press']:32} dE {r['dE']}")
