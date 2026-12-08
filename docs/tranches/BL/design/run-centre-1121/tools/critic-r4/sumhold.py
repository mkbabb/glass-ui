#!/usr/bin/env python3
# sumhold.py <hold.json>...: the round-4 critic's verdicts on the `hold` cells. A cell is GREEN when
# the pressed seat becomes current and the run did not move before the button lifted; on a row with
# the centring (r3, row4) the pressed seat must also end within 1 px of the port's centre. On
# 11.2.1 (base-br) the cell reads SEL when the pressed seat became current and NOSEL when not.
import json
import sys

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path.rsplit('/', 1)[-1]} ({d['engine']} {d['version']})")
    for key, rows in d["cells"].items():
        ctx = key.split("|")[0]
        for r in rows:
            if "na" in r:
                print(f"{ctx:24} {r['tree']:8} {r['cell']:14} n/a: {r['na']}")
                continue
            if "error" in r or "errors" in r:
                print(f"{ctx:24} {r['tree']:8} {r['cell']:14} ERROR {r.get('error') or r.get('errors')}")
                continue
            still = abs(r["movedByUp"]) <= 0.5
            centred = abs(r["endDelta"]) <= 1
            if r["tree"] == "base-br":
                # 11.2.1 reaches on the pointer's focus and has no centring: read whether it selects.
                verdict = "SEL" if r["selected"] else "NOSEL"
            else:
                verdict = "GREEN" if r["selected"] and still and centred else "RED"
            print(
                f"{ctx:24} {r['tree']:8} {r['cell']:14} {verdict:5} pressed {r['pressed']:>2} cut {r['cutBy']:>6} "
                f"moved-by-up {r['movedByUp']:>7} under-at-up {r['underAtUp']:>2} clicks {','.join(map(str, r['clicks'])):>10} "
                f"cur {r['cur']:>2} end {r['endDelta']:>7} travel {r['travel']:>6} warns {r['warns']}"
            )
