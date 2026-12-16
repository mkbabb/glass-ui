# compare.py <logs dir>: for every cell (but system colours, which each engine defines) that draws in Chromium and in a WebKit build, the
# largest difference between their edge colours at t = 0, 0.5 and 1, in levels of 255.
import json, re, sys
L = sys.argv[1]
num = re.compile(r"-?\d+(?:\.\d+)?(?:e-?\d+)?")
def chans(s):
    if not s or s == "-": return None
    v = [float(x) for x in num.findall(s)]
    if s.startswith("rgb"):
        v = [x / 255 for x in v[:3]] + (v[3:4] or [1.0])
    elif s.startswith("color(srgb"):
        v = v[:3] + (v[3:4] or [1.0])
    else:
        return None
    return v
def rows(e):
    d = json.load(open(f"{L}/cells.{e}.json"))
    return d["version"], {r["id"]: r for r in d["rows"]}
cv, cr = rows("chromium")
for e in ["webkit", "webkit-2287", "webkit-2370"]:
    wv, wr = rows(e)
    worst, n, skipped = (0, None), 0, 0
    for k, r in wr.items():
        if "system colours" in k: continue
        if r.get("crashed") or not r.get("at") or not cr.get(k, {}).get("at"): continue
        for t in ("t0", "t05", "t1"):
            a, b = chans(cr[k]["at"][t][0]), chans(r["at"][t][0])
            if a is None or b is None: skipped += 1; continue
            n += 1
            d = max(abs(x - y) for x, y in zip(a, b)) * 255
            if d > worst[0]: worst = (d, f"{k} {t}: {cr[k]['at'][t][0]} against {r['at'][t][0]}")
    crashed = [k for k, r in wr.items() if r.get("crashed")]
    print(f"{e} ({wv}): {len(wr) - len(crashed)} of {len(wr)} draw; {n} colours against Chromium {cv}, largest {worst[0]:.2f} of a level ({worst[1]}); {skipped} not comparable")
    for k in crashed: print(f"  crashes: {k}")
