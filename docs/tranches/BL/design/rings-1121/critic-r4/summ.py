"""summ.py <reading.json>...: the round 4 critic's tables. Contrast cells print base / cure for each state;
frame cells print, for the ink and the fill, how many frames fall between the first value and the last
(0 is a cut) and how many steps the value took."""
import json
import sys


def ratio(cell, ids, states):
    rows = []
    for i in ids:
        r = cell.get(i)
        if not r:
            continue
        rows.append(f"    {i}: " + ", ".join(f"{s} {r[s]['min']}" for s in states if s in r))
    return rows


for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path.split('/')[-1]} ({d['engine']}, reduced={d['reduced']})")
    for key, cell in d["cells"].items():
        print(f"  {key}")
        for c, v in cell.items():
            if "error" in v:
                print(f"   {c}: ERROR {v['error'][:160]}")
                continue
            if c in ("dlg", "dlg2", "txt", "dps"):
                print(f"   {c}" + (f" plate {v['plate']}" if "plate" in v else ""))
                for line in ratio(v, ["d-dq-off", "d-dq-on", "d-dt", "d-ds", "d-dp", "d-tc", "t-dt", "c-dt", "c-dq-off", "t-dp", "t-ds", "c-dp", "c-ds"], ["rest", "hover", "held"]):
                    print(line)
            elif c in ("tw", "twc"):
                print(f"   {c} media {v['media']}")
                for t, x in v.items():
                    if t == "media":
                        continue
                    ink, fill = x["ink"], x["fill"]
                    print(f"    {t:16} ink mid {ink['mid']:2} steps {ink['steps']:2} | fill mid {fill['mid']:2} steps {fill['steps']:2} | {fill['first']} -> {fill['last']}")
            elif c == "fc":
                for t, x in v.items():
                    if t == "media":
                        continue
                    print(f"    fc {t}: pressed {x['pressed']} bg {x['bg']} mean {x['mean']} distinct {x['distinct'][:3]}")
