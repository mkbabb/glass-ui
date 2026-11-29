# summarize.py <record/r2>: prints round 2's tables from the probe records.
#   python3 -I harness/r2/summarize.py record/r2
import json
import os
import sys

R = sys.argv[1]
G = ["dark-busy", "dark-plain", "light-busy", "light-plain"]


def load(name):
    p = os.path.join(R, name)
    return json.load(open(p)) if os.path.exists(p) else None


def gate3(engine):
    d = load(f"gate3-{engine}.json")
    if not d:
        return
    print(f"\n## 3-level gate, {engine} ({d.get('version')})")
    for g in G:
        if g not in d["grounds"]:
            continue
        for tree in ("base", "cure"):
            r = d["grounds"][g].get(tree)
            if not r:
                continue
            cells = []
            for lay in ("ground", "dock"):
                s = r[lay]["seat"]["delta"]
                i = r[lay]["icon"]["delta"]
                p = r[lay]["primary"]["delta"]
                cells.append(f"{lay}: seat {s:+.1f} icon {i:+.1f} ({i - s:+.1f}) primary {p:+.1f} ({p - s:+.1f})")
            print(f"{g:12} {tree:5} " + " | ".join(cells))


def sweep(engine):
    d = load(f"sweep-{engine}.json")
    if not d:
        return
    print(f"\n## light sweep, {engine} ({d.get('version')})")
    for g, c in d["grounds"].items():
        for name, r in c.items():
            cells = []
            for lay in ("ground", "dock"):
                s = r[lay]["seat"]["delta"]
                i = r[lay]["icon"]["delta"]
                p = r[lay]["primary"]["delta"]
                cells.append(f"{lay}: seat {s:+.1f} icon {i:+.1f} ({i - s:+.1f}) prim {p:+.1f} ({p - s:+.1f})")
            print(f"{g:12} {name:40} " + " | ".join(cells))


def state(engine):
    d = load(f"state-{engine}.json")
    if not d:
        return
    print(f"\n## state light, {engine} ({d.get('version')})")
    for g in G:
        if g not in d["grounds"]:
            continue
        for tree in ("base", "cure"):
            t = d["grounds"][g][tree]
            parts = []
            for k in ("select-away", "deselect-away", "select-on", "deselect-on", "mount", "card"):
                s = t[k]
                parts.append(f"{k} {s['from']:.2f}->{s['to']:.2f} f{s['frames']} {s['largestShare']}/{s['largestShare60']} max{s['max']:.2f}")
            f = t["flash"]
            parts.append(f"flash start {f['opacityAtStart']} (transition {f['transition']}) max {f['maxPixelDelta']} over8 {f['pixelsOver8']}")
            if "position" in t:
                parts.append("position " + " ".join(f"{k}:{v}" for k, v in t["position"].items()))
            tc = t["touch"]
            parts.append(f"touch {tc['before']}->{tc['after']} hover {tc['hoverMatches']} media {tc['hoverMedia']}")
            print(f"{g:12} {tree:5} " + "; ".join(parts))


def witness(engine):
    print(f"\n## witness, {engine}")
    for g in G:
        for tree in ("base", "cure"):
            d = load(f"witness-{tree}-{engine}-{g}.json")
            if not d:
                continue
            r = d["grounds"][g]
            if "hover" in r:
                h = r["hover"]
                print(f"{g:12} {tree:5} hover seat {h['seat']['delta']:+.1f} icon {h['icon']['delta']:+.1f} primary {h['primary']['delta']:+.1f}")
            if "frames" in r:
                for host, props in r["frames"].items():
                    for prop, io in props.items():
                        a, b = io["in"], io["out"]
                        if a["change"] == 0 and b["change"] == 0:
                            print(f"{'':19}{host:14} {prop:17} no change")
                            continue
                        print(f"{'':19}{host:14} {prop:17} in f{a['frames']:>2} {a['largest']:.3f}/{a['largest60']:.3f} {a['ms']:>5}ms | out f{b['frames']:>2} {b['largest']:.3f}/{b['largest60']:.3f} {b['ms']:>5}ms")
            if "state" in r:
                for host, s in r["state"].items():
                    if host == "thumb":
                        print(f"{'':19}state {host:14} {s['content']} {s['opacity']}")
                        continue
                    print(f"{'':19}state {host:14} " + " ".join(f"{k}:{v['content']}/{v['opacity']}" for k, v in s.items()))
            if "card" in r:
                for host, c in r["card"].items():
                    print(f"{'':19}card {host:12} band {c['ratio'] * 100:+.2f}% central {c['centralChanged']}")
            if "pointer" in r:
                p = r["pointer"]
                print(f"{'':19}pointer seat style '{p['seatStyle']}' armed {p['armed']['opacity']} {p['armed']['style']}")


for e in ("chromium", "webkit"):
    sweep(e)
    gate3(e)
    state(e)
    witness(e)


def ranges(engine):
    """Per host and property: the range over the four grounds, in and out."""
    acc = {}
    for g in G:
        for t in ("base", "cure"):
            d = load(f"witness-{t}-{engine}-{g}.json")
            if not d:
                continue
            for host, props in d["grounds"][g].get("frames", {}).items():
                for p, io in props.items():
                    for k in ("in", "out"):
                        acc.setdefault((host, p, t), []).append(io[k])
    if not acc:
        return
    print(f"\n## per-frame ranges over the four grounds, in and out, {engine}")
    for (h, p, t), v in sorted(acc.items()):
        if max(s["change"] for s in v) == 0:
            print(f"{h:14} {p:17} {t:5} no change")
            continue
        f = [s["frames"] for s in v]
        a = [s["largest"] for s in v]
        b = [s["largest60"] for s in v]
        ms = [s["ms"] for s in v]
        print(f"{h:14} {p:17} {t:5} frames {min(f)}-{max(f)}, largest per frame {min(a):.3f}-{max(a):.3f}, per 60 Hz frame {min(b):.3f}-{max(b):.3f}, {min(ms):.0f}-{max(ms):.0f} ms")


for e in ("chromium", "webkit"):
    ranges(e)
