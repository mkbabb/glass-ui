"""summarize-q7c.py: the round-7 critic's own lanes (critic-q7.mjs), from harness/data/q7/.

    python3 -I summarize-q7c.py [edge|strip|lands ...]

Two trees: plain (release/11.1.1 at 82d8691c8) and cure (it with cure.patch).
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
Q7 = os.path.join(HERE, "data", "q7")


def cells(lane, eng, tree):
    p = os.path.join(Q7, f"critic-q7-{lane}-{eng}-{tree}.json")
    if not os.path.exists(p):
        return {}
    with open(p) as f:
        return json.load(f).get("cells", {})


def edge():
    print("\n| cell | engine | tree | open's first frame: plate px, sampler px | close's last frame: plate px, sampler px | largest gap between the two edges | scrim cuts (runs) |")
    print("|---|---|---|---|---|---|---|")
    for base in ("right-det", "right-det-free", "left-det", "right-det-rm", "right-det-free-rm"):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure"):
                cs = cells("edge", eng, tree)
                runs = [v for k, v in cs.items() if k.split("#")[0] == base]
                if not runs:
                    continue
                if any("error" in r for r in runs):
                    print(f"| {base} | {eng} | {tree} | error {[r.get('error', '')[:80] for r in runs]} |")
                    continue
                first = ", ".join(f"{r['first']['plate']}/{r['first']['halo']}" for r in runs)
                last = ", ".join(f"{r['last']['plate']}/{r['last']['halo']}" for r in runs)
                gap = max(r["largestGap"] for r in runs)
                cuts = "; ".join(",".join(r["scrimCuts"]) or "none" for r in runs)
                print(f"| {base} | {eng} | {tree} | {first} | {last} | {gap} | {cuts} |")


def strip():
    print("\n| cell | engine | tree | at the release: px, --detent-t | px on the frames after the release (first 6) | last frame px; frames to the unmount | largest step | scrim after the release (first 4), last |")
    print("|---|---|---|---|---|---|---|---|")
    for cell in ("strip-mouse-modal0", "strip-touch-modal0", "strip-mouse-modal1", "strip-touch-modal1"):
        for eng in ("chromium", "webkit"):
            for tree in ("plain", "cure"):
                r = cells("strip", eng, tree).get(cell)
                if r is None:
                    continue
                if "error" in r:
                    print(f"| {cell} | {eng} | {tree} | error {r['error'][:80]} |")
                    continue
                a = r["atRelease"]
                sc = "none" if r["scrim"] and r["scrim"][0] is None else f"{r['scrim'][:4]}, {r['lastScrim']}"
                print(f"| {cell} | {eng} | {tree} | {a['plate']}, {round(float(a['t']), 4)} | {r['px'][:6]} | {r['lastPx']}; {r['exitFrames']} | {r['largestStep']} | {sc} |")


def lands():
    print("\n| engine | tree | plate px and scrim before the close | the frames around the close: [px, scrim] | last scrim before it goes; cuts |")
    print("|---|---|---|---|---|")
    for eng in ("chromium", "webkit"):
        for tree in ("plain", "cure"):
            r = cells("lands", eng, tree).get("lands")
            if r is None:
                continue
            if "error" in r:
                print(f"| {eng} | {tree} | error {r['error'][:80]} |")
                continue
            print(f"| {eng} | {tree} | {r['beforeClose']} | {r['aroundClose'][:6]} | {r['lastScrimBeforeGone']}; {r['cuts']} |")


SECTIONS = {"edge": edge, "strip": strip, "lands": lands}
for name in sys.argv[1:] or list(SECTIONS):
    SECTIONS[name]()
