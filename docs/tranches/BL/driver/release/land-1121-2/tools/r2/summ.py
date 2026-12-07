# summ.py <readings/r2> [engine...]: round 2's tables from the A and B readings.
import json, os, sys
O = sys.argv[1]
ENG = sys.argv[2:] or ["chromium", "webkit"]
def load(n):
    p = os.path.join(O, n)
    return json.load(open(p)) if os.path.exists(p) else None
for e in ENG:
    d = load(f"expand-{e}.json")
    if d:
        print(f"## expand {e} {d['version']}: capsule clicks taken by a quick press at the trailing end (trailing cells only)")
        rows = {}
        for c in d["cells"]:
            if c.get("error"):
                rows.setdefault((c["ctx"], c["tree"]), []).append(f"{c['mode'][0]}{c['wait']}:ERR")
                continue
            a = c["atPress"]
            tag = f"{c['mode'][0]}{c['wait']}"
            if c["end"] == "trailing":
                mark = f"{tag}:cap{c['presses']}" + (f"@op{float(a['capsuleOpacity']):.2f}" if c["presses"] else "") + f"/{a['under']}"
            else:
                mark = f"lead:run{c['runPresses']}/{a['under']}"
            rows.setdefault((c["ctx"], c["tree"]), []).append(mark)
        for (ctx, tree), v in rows.items():
            print(f"  {ctx:18} {tree:5} " + " ".join(v))
    for w in ["1440", "390"]:
        for suf in ["", "-base"]:
            d = load(f"paint-{e}-{w}{suf}.json")
            if not d:
                continue
            print(f"## paint {e} {w}{suf} {d['version']}: pixels over 12/255 against the folded rest (all lead mid trail; lead = clip columns < 44, trail = last 44)")
            for r in d["paint"]:
                if r.get("error"):
                    print(f"  {r['tree']} {r['scheme']} {r['shape']} ERROR {r['error']}")
                    continue
                out = []
                for who in ["dock", "twin"]:
                    for k in ["expandFirst", "foldLast", "restAgain"]:
                        x = r[who][k]
                        W = x["w"][0]
                        lead = mid = trail = 0
                        for part in x["profile"].split():
                            col, n = map(int, part.split(":"))
                            if col < 44: lead += n
                            elif col >= W - 44: trail += n
                            else: mid += n
                        out.append(f"{who[0]}{k[0]}{x['over12']}({lead}/{mid}/{trail})")
                v = r["dockVsTwin"]
                print(f"  {r['tree']:5} {r['scheme']:5} {r['shape']:7} " + " ".join(out) + f" | vsTwin rest {v['rest']['over12']} first {v['first']['over12']} last {v['last']['over12']}")
    d = load(f"rest-{e}.json")
    if d:
        print(f"## rest {e} {d['version']}: folded root corner (top-left, top-right) | plate corner | twin root")
        for c in d["cells"]:
            if c.get("error"):
                print(f"  {c['width']} {c['scheme']} {c['cell']} {c['shape']} {c['tree']} ERROR {c['error']}"); continue
            k = c["dock"]
            print(f"  {c['width']:4} {c['scheme']:5} {c['cell']:4} {c['shape']:7} {c['tree']:5} root {k['rootCorner'][0]},{k['rootCorner'][1]} plate {(k['plateCorner'] or ['-','-'])[0]},{(k['plateCorner'] or ['-','-'])[1]} {'folded' if k['collapsed'] else 'OPEN'}{' P' if k['persistent'] else ''} box {k['box'][0]}x{k['box'][1]} | twin {c['twin']['rootCorner'][0]}")
    d = load(f"press-{e}.json")
    if d:
        print(f"## press {e} {d['version']}")
        for c in d["cells"]:
            if c.get("error"):
                print(f"  {c['ctx']} {c['tree']} {c['path']} {c['place']} {c['seat']} +{c['after']} ERROR {c['error'][:90]}"); continue
            a = c["atPress"]; r = c["atRelease"]
            print(f"  {c['ctx']:16} {c['tree']:4} {c['path']:8} {c['place']:6} {c['seat']:5} +{c['after']:<3} clicked {c['clicked']} fold@{c['foldMs']}ms | press under {a['under']} inDock {a['inDock']} dockX {a['dockX']} portX {a['portX']} | release {r['posture']} under {r['under']} seatInert {r['seatInert']}")
