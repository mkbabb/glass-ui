"""summarize-k5.py: the round-5 critic's tables, from harness/data/k5/.

    python3 -I summarize-k5.py

exits.mjs by cell (each tree it was read on, every engine read), witness-r7.mjs's frames,
stall and rtl lanes, and critic-r5.mjs's lanes.
"""
import glob
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, "data", "k5")


def rows(name):
    p = os.path.join(D, name)
    if not os.path.exists(p):
        return []
    with open(p) as f:
        d = json.load(f)
    return [r for r in d if isinstance(r, dict) and "id" in r] if isinstance(d, list) else d


def pct(x):
    return f"{x * 100:.2f} %"


def fold_exits(rs):
    rs = [r for r in rs if r.get("closed") and not r.get("error") and not r.get("skipped")]
    if not rs:
        return "not read"
    first = sorted({f"{r['openFirst']['onScreen'][0]}x{r['openFirst']['onScreen'][1]}" for r in rs if r.get("openFirst")})
    seen = max(r["lastFrame"]["seen"] for r in rs)
    fr = [r["exitFrames"] for r in rs]
    drop = max(r["maxDrop"] for r in rs)
    sc = [r.get("scrim") for r in rs if r.get("scrim")]
    scrim = "none" if not sc else ("cuts" if any(x["cuts"] for x in sc) else "no cut")
    return f"{', '.join(first)}; {pct(seen)}; {min(fr)}-{max(fr)}; {drop}; {scrim}"


def exits():
    for path in sorted(glob.glob(os.path.join(D, "exits-*.json"))):
        base = os.path.basename(path)
        tree = base.rsplit("-", 1)[1][:-5]
        eng = "webkit" if "-webkit-" in base else "chromium"
        rs = rows(base)
        print(f"\n### exits, {eng}, {tree}\n")
        print("| cell (routes) | first frame px; last frame seen at most; exit frames; largest fall; scrim |")
        print("|---|---|")
        cells = []
        for r in rs:
            c = r["id"].split(":")[0]
            if c not in cells:
                cells.append(c)
        for c in cells:
            g = [r for r in rs if r["id"].split(":")[0] == c]
            routes = sorted({r["id"].split(":")[1] for r in g})
            unclosed = [r["id"] for r in g if not r.get("closed") and not r.get("skipped")]
            note = f" (did not close: {', '.join(unclosed)})" if unclosed else ""
            print(f"| {c} ({', '.join(routes)}){note} | {fold_exits(g)} |")


def frames():
    for path in sorted(glob.glob(os.path.join(D, "witness-r7-frames*.json"))):
        base = os.path.basename(path)
        rs = rows(base)
        print(f"\n### {base}\n")
        print("| cell | open's first frame px | box along the axis, open / close | largest rise / fall | last frame px (seen) | gaps over 40 ms | renderer |")
        print("|---|---|---|---|---|---|---|")
        cells = []
        for r in rs:
            if r["id"] not in cells:
                cells.append(r["id"])
        for c in cells:
            g = [r for r in rs if r["id"] == c and not r.get("error")]
            if not g:
                print(f"| {c} | error |")
                continue
            first = sorted({r["openFirst"]["on"] for r in g})
            o = (min(r["openSize"][0] for r in g), max(r["openSize"][1] for r in g))
            cl = (min(r["closeSize"][0] for r in g), max(r["closeSize"][1] for r in g))
            rise = max(r["openRise"]["by"] for r in g)
            fall = max(r["closeFall"]["by"] for r in g)
            last = sorted({(r["lastFrame"]["on"], round(r["lastFrame"]["seen"] * 100, 2)) for r in g})
            gaps = max(r.get("gaps40", 0) for r in g)
            ren = sorted({str(r.get("renderer", ""))[:40] for r in g})
            print(f"| {c} | {first} | {o[0]}-{o[1]} / {cl[0]}-{cl[1]} | {rise} / {fall} | {last} | {gaps} | {', '.join(ren)} |")


def other():
    for path in sorted(glob.glob(os.path.join(D, "witness-r7-stall*.json")) + glob.glob(os.path.join(D, "witness-r7-rtl*.json")) + glob.glob(os.path.join(D, "critic-r5-*.json"))):
        base = os.path.basename(path)
        with open(path) as f:
            d = json.load(f)
        print(f"\n### {base}\n")
        if isinstance(d, list):
            for r in d:
                if isinstance(r, dict) and "id" in r:
                    print("-", json.dumps(r)[:400])
        else:
            for k, v in d.get("cells", {}).items():
                print("-", k, json.dumps(v)[:700])


if __name__ == "__main__":
    exits()
    frames()
    other()
