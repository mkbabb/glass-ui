"""summarize-k6.py: the round-6 critic's tables, from harness/data/k6/.

    python3 -I summarize-k6.py [hist|histcpu|fling|idle|held|settle]
"""
import json
import os
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, "data", "k6")
TREES = ["plain", "cure", "c1112"]


def load(name, engine, tree):
    p = os.path.join(D, f"{name}-{engine}-{tree}.json")
    if not os.path.exists(p):
        return None
    with open(p) as f:
        return json.load(f)


def hist():
    print("| cell | engine | tree | host's delay ms | rises (runs) | climb above its lowest px (runs) | gone after ms (runs) |")
    print("|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-hist", engine, tree)
            if not d:
                continue
            by = defaultdict(list)
            for k, v in d["cells"].items():
                by[k.rsplit("/", 1)[0]].append(v)
            for cell, vs in by.items():
                if any("error" in v for v in vs):
                    print(f"| {cell} | {engine} | {tree} | error | | | |")
                    continue
                delay = ", ".join(str(v["hostDelayMs"]) for v in vs)
                rises = ", ".join(str(v["rises"]) for v in vs)
                climb = ", ".join(str(v["climbAfterLowest"]) for v in vs)
                gone = ", ".join(str(v["goneAfterMs"]) for v in vs)
                print(f"| {cell} | {engine} | {tree} | {delay} | {rises} | {climb} | {gone} |")


def fling():
    print("| cell | engine | tree | px at release | fewest after | frames at 0 px | least --detent-t | px 1.5 s after |")
    print("|---|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-fling", engine, tree)
            if not d:
                continue
            for k, v in d["cells"].items():
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error {v['error'][:60]} | | | | |")
                    continue
                print(f"| {k} | {engine} | {tree} | {v['atRelease']} | {v['fewest']} | {v['framesAtZero']} | {v['leastDetentT']} | {v['endPx']} |")


def idle():
    print("| run | engine | tree | anims at rest | close: timeline, page clock, start, current | first frames after Escape (ms, px) | gone after ms |")
    print("|---|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-idle", engine, tree)
            if not d:
                continue
            for k, v in d["cells"].items():
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error {v['error'][:60]} | | | |")
                    continue
                c = v.get("close") or {}
                a = (c.get("animations") or [{}])
                a0 = a[0] if a else {}
                cl = f"{c.get('timeline')}, {round(c.get('perfNow', 0), 1)}, {a0.get('startTime')}, {a0.get('currentTime')}"
                ff = " ".join(f"{t}:{p}" for t, p in v["firstFrames"][:5])
                print(f"| {k} | {engine} | {tree} | {v.get('ambient', '')} | {cl} | {ff} | {v['goneAfterMs']} |")


def held():
    print("| cell | engine | tree | px at release; fewest after | 1.5 s after: px, --detent-t | rises shown; gone after ms |")
    print("|---|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("witness-r8-held", engine, tree)
            if not d:
                continue
            cells = d.get("cells", d)
            for k, v in cells.items():
                if not isinstance(v, dict):
                    continue
                if "error" in v:
                    print(f"| {k} | {engine} | {tree} | error | | |")
                    continue
                a = v.get("after", {})
                print(f"| {k} | {engine} | {tree} | {v.get('atRelease')}; {v.get('fewestAfter')} | {a.get('onScreenPx')}, {a.get('detentT')} | {v.get('risesWhileShown')}; {v.get('goneAfterMs')} |")


def settle():
    print("| cell | engine | tree | frames around the Escape (the bar marks it), px on screen (run 1) | frames standing before the first fall (runs) |")
    print("|---|---|---|---|---|")
    for engine in ["chromium", "webkit"]:
        for tree in TREES:
            d = load("critic-r6-settle", engine, tree)
            if not d:
                continue
            by = defaultdict(list)
            for k, v in d["cells"].items():
                by[k.rsplit("/", 2)[0]].append(v)
            for cell, vs in by.items():
                if any("error" in v for v in vs):
                    print(f"| {cell} | {engine} | {tree} | error | |")
                    continue
                seq = " ".join("\\|" if x == "|" else str(x) for x in vs[0]["aroundTurn"][:9])
                print(f"| {cell} | {engine} | {tree} | {seq} | {', '.join(str(v['standsBeforeFall']) for v in vs)} |")


def histcpu():
    print("| tree | input | host's delay ms (8 runs) | climb above its lowest px (8 runs) |")
    print("|---|---|---|---|")
    for tree in ["plain", "cure"]:
        d = load("critic-r6-histcpu", "chromium", tree)
        if not d:
            continue
        for dev in ["phone", "phone-mouse"]:
            vs = [v for k, v in d["cells"].items() if k.startswith(f"back/{dev}/")]
            print(f"| {tree} | {dev} | {', '.join(str(v.get('hostDelayMs')) for v in vs)} | {', '.join(str(v.get('climbAfterLowest')) for v in vs)} |")


if __name__ == "__main__":
    lane = sys.argv[1] if len(sys.argv) > 1 else "hist"
    {"hist": hist, "histcpu": histcpu, "fling": fling, "idle": idle, "held": held, "settle": settle}[lane]()
