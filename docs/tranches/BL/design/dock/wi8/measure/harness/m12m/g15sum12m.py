# g15sum12m.py <logs> <engine>: MEASURE-12 part M, G-15 from the ink logs (m9-ink-m12m-*.<engine>.json): per kind
# (text and icon), the weakest reading over p1 to p4, the words under 4.5 by name, and the marks' weakest
# per run (marks1 to marks3) with their median.
import json, sys, glob, statistics
L, E = sys.argv[1:3]
def cells(f):
    d = json.load(open(f)); return d.get("cells", [])
def kinds(fs):
    out = {}
    for f in fs:
        for c in cells(f):
            for a in c.get("all", []):
                k = a.get("kind"); out.setdefault(k, []).append((a.get("cr"), a.get("text") or a.get("dock"), c.get("page"), c.get("ground"), c.get("scheme"), a.get("need")))
    return out
P = sorted(glob.glob(f"{L}/m9-ink-m12m-p[1-4].{E}.json"))
k = kinds(P)
for kind, v in sorted(k.items(), key=lambda x: str(x[0])):
    v = [x for x in v if x[0] is not None]
    if not v: continue
    w = min(v)
    print(f"{E} {kind}: {len(v)} readings, weakest {w[0]} ({w[1]}, {w[2]}, {w[3]}, {w[4]})")
    if kind == "text":
        low = sorted({(x[1], x[2], x[3], x[4], x[0]) for x in v if x[0] < 4.5})
        for x in low: print(f"   under 4.5: {x[0]} {x[4]} ({x[1]}, {x[2]}, {x[3]})")
runs = []
for n in (1, 2, 3):
    f = f"{L}/m9-ink-m12m-marks{n}.{E}.json"
    try: sm = json.load(open(f))["summary"]
    except FileNotFoundError: continue
    runs.append(sm["minMark"]); print(f"{E} marks run {n}: {sm['marks']} marks, weakest {sm['minMark']}, {sm['markFails']} under the base's own; hover against the dock weakest {sm.get('minHover')}")
if runs: print(f"{E} marks: the median of the runs' weakest {statistics.median(runs)} over {len(runs)} runs")
for s in ("cstep8", "cstep9"):
    f = f"{L}/m9-ink-m12m-{s}.{E}.json"
    try: k = kinds([f])
    except FileNotFoundError: continue
    v = [x[0] for x in k.get("text", []) if x[0] is not None]
    sm = json.load(open(f))["summary"]
    if v: print(f"{E} {s}: words weakest {min(v)}, marks weakest {sm.get('minMark')}")
