"""sum.py <json>: prints the round-4 critic's second-page cells (dock, grab) line by line, in
the critic's own layout (record/critic-r4/c-4d.txt). Other cells: the critic's sum.py."""
import json
import sys

d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["at"])
for label, cells in d["cells"].items():
    print(f"== {label}")
    for name, c in cells.items():
        if "error" in c:
            print(f"  {name}: ERROR {c['error'][:200]}")
            continue
        if name == "grab":
            for how, v in c.items():
                lg = v["log"]
                print(f"  grab {how}: scrollY={v['scrollY']} now={v['now']} sitePress={lg['press']} siteEnd={lg['end']} "
                      f"upd={len(lg['update'])} commit={lg['commit']} grab={lg['grab']} rel={lg['release']}")
        elif name == "dock":
            for how, v in c.items():
                s = " ".join(f"{x['at']}ms:open={x['open']},held={x['held']}" for x in v["samples"])
                print(f"  dock {how}: mount={v['atMount']} {s} afterLift={v['afterLift']} now={v['now']}")
