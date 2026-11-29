"""summary.py <probe.json>: one block per cell and tree from tools/critique3/probe.mjs."""
import json
import sys

d = json.load(open(sys.argv[1]))
for tree, cells in d["cells"].items():
    print(f"== {d['engine']} {tree}")
    for name, c in cells.items():
        if "error" in c:
            print(f"  {name}: ERROR {c['error'][:200]}")
            continue
        if name == "steady":
            for m in c["morphs"]:
                print(f"  steady busy {m.get('busyMs')} #{m['k']} open {m['open']} | close {m['close']}")
            print(f"  unloaded open {c['unloaded']['open']} | close {c['unloaded']['close']}")
        elif name == "inframe":
            print(f"  inframe fired {c['fired']} steps {c['widthStepsFromReversal']} dts {c['dts']}")
        else:
            for k, v in c.items():
                if k == "state":
                    print(f"  {name} state {v}")
                    continue
                if v is None:
                    print(f"  {name} {k}: none")
                    continue
                s = {kk: vv for kk, vv in v.items() if kk != "series"}
                print(f"  {name} {k}: {s}")
                print(f"      series {v['series']}")
