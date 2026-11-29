"""summary.py <probe.json>: one block per cell and tree from tools/round2/probe.mjs."""
import json
import sys

d = json.load(open(sys.argv[1]))
eng = d["engine"]


def rng(xs):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "-"
    lo, hi = min(xs), max(xs)
    return f"{lo:g}" if lo == hi else f"{lo:g} to {hi:g}"


def morphs(rows, label):
    for kind in ("open", "close"):
        ms = [r[kind] for r in rows if r.get(kind)]
        if not ms:
            print(f"  {label} {kind}: none")
            continue
        face = [m["face"] for m in ms]
        over = sum(1 for f in face if f > 0.4)
        f3 = [m["first3"]["face"] for m in ms]
        plate = [m["plate"]["maxShare"] for m in ms]
        p3 = [m["first3"]["plate"] for m in ms]
        both = [m["both"] for m in ms]
        dts = [max(m["dts"]) for m in ms]
        dur = [m["ms"] for m in ms]
        print(
            f"  {label} {kind} (n={len(ms)}): face step {rng(face)} ({over} over 0.4); "
            f"first three frames {rng(f3)}; plate share {rng(plate)} (first three {rng(p3)}); "
            f"both {rng(both)}; longest of first 4 intervals {rng(dts)} ms; morph {rng(dur)} ms"
        )


for tree, cells in d["cells"].items():
    print(f"== {eng} {tree}")
    for name, c in cells.items():
        if "error" in c:
            print(f" {name}: ERROR {c['error']}")
            continue
        if name == "cpu":
            print(f" cpu (throttle {c['throttle']}x)")
            morphs(c["morphs"], "")
        elif name == "long":
            print(f" long ({c['busyMs']} ms task)")
            morphs(c["morphs"]["arm"], "arm")
            morphs(c["morphs"]["second"], "second frame")
        elif name == "reverse":
            for k in ("openReversed", "closeReversed"):
                r = c[k]
                rd = r["read"] or {}
                print(
                    f" reverse {k}: fired {r['fired']}; width steps from the reversal {r['widthStepsFromReversal']}; "
                    f"face step {rd.get('face')}; plate share {rd.get('plate', {}).get('maxShare')}"
                )
        elif name == "insert":
            def s(x):
                if not x:
                    return "-"
                return (
                    f"first {x['first']}, lowest {x['lowest']}, frames under 0.99 {x['framesUnder']}, "
                    f"to full {x['msToFull']} ms, largest rise {x['largestRise']}, largest fall {x['largestFall']}"
                )

            print(f" insert, state {c['state']}")
            print(f"  add, stayed: {s(c['add']['stayed'])}")
            print(f"  add, arrived: {s(c['add']['arrived'])}")
            print(f"  remove, stayed: {s(c['remove']['stayed'])}")
            print(f"  text changed: {s(c['text']['changed'])}")
            print(f"  filled after empty: {s(c['fill']['arrived'])}")
            print(f"  add then open ({c['addThenOpen']['morphFrames']} morph frames): {s(c['addThenOpen']['arrived'])}")
            if "ownEntrance" in c:
                print(f"  own entrance (dock {c['ownEntrance']['state']}), stayed: {s(c['ownEntrance']['stayed'])}")
                print(f"  own entrance, arrived: {s(c['ownEntrance']['arrived'])}")
            if "ownFade" in c:
                print(f"  own fade, stayed: {s(c['ownFade']['stayed'])}")
                print(f"  own fade, arrived: {s(c['ownFade']['arrived'])}")
