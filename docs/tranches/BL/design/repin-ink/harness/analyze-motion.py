# analyze-motion.py <frames.jsonl>...: per cell, step and target, what moved after the press.
#   fade  ms from the first frame that changed to the last, frames that changed, the largest
#         one-frame step as a share of the whole change
#   cut   the whole change landed in one frame (a change of 0.05 or more)
#   travel  a transform, rotate, translate or scale value other than the two ends, or a box
#         edge that moved by more than 0.5 px
# Run with python3 -I.
import json
import sys

IDENT = {None, "none", "matrix(1, 0, 0, 1, 0, 0)", "0deg", "1"}


def segments(frames):
    # Each step's frames, led by the last frame painted before its press (the baseline).
    marks = [i for i, f in enumerate(frames) if "mark" in f]
    for k, i in enumerate(marks):
        j = marks[k + 1] if k + 1 < len(marks) else len(frames)
        before = next((f for f in reversed(frames[:i]) if "mark" not in f), None)
        seg = ([before] if before else []) + [f for f in frames[i + 1 : j] if "mark" not in f]
        yield frames[i]["mark"], frames[i]["t"], seg


def scalar(seg, t0, get):
    vals = [(f["t"] - t0, get(f)) for f in seg]
    vals = [(t, v) for t, v in vals if v is not None]
    if len(vals) < 2:
        return None
    start, end = vals[0][1], vals[-1][1]
    changed = [(t, v) for (t, v), (_, p) in zip(vals[1:], vals[:-1]) if abs(v - p) > 1e-3]
    total = abs(end - start)
    peak = max((abs(v - p) for (_, v), (_, p) in zip(vals[1:], vals[:-1])), default=0)
    out = {"from": start, "to": end}
    if not changed:
        return out | {"moved": False}
    first = next(t for (t, v), (_, p) in zip(vals[1:], vals[:-1]) if abs(v - p) > 1e-3)
    out |= {"moved": True, "ms": round(changed[-1][0] - first + (vals[1][0] - vals[0][0]), 1), "frames": len(changed),
            "step": round(peak / total, 2) if total > 1e-3 else None, "at": round(first, 1)}
    out["cut"] = total >= 0.05 and len(changed) == 1
    return out


def travel(seg, get):
    vals = [get(f) for f in seg]
    vals = [v for v in vals if v is not None]
    if not vals:
        return []
    ends = {vals[0], vals[-1]}
    return sorted({v for v in vals if v not in ends and v not in IDENT})


def edges(seg, name):
    xs = [(f[name]["x"], f[name]["y"]) for f in seg if f.get(name) and "x" in f[name]]
    if not xs:
        return 0
    return round(max(max(abs(x - xs[0][0]), abs(y - xs[0][1])) for x, y in xs), 1)


def fmt(r):
    if r is None:
        return "absent"
    if not r.get("moved"):
        return f"still at {r['from']}"
    s = f"{r['from']}->{r['to']} over {r['ms']} ms in {r['frames']} frames, largest step {r['step']}"
    return s + (" CUT" if r["cut"] else "")


for path in sys.argv[1:]:
    for line in open(path):
        d = json.loads(line)
        print(f"\n== {d['label']} {d['engine']} {d['scheme']} {d['motion']} {d['cell']}" + (f" errors={d['errors']}" if d["errors"] else ""))
        for mark, t0, seg in segments(d["frames"]):
            if d["cell"] == "anim":
                for n in ("host", "slide", "zoom", "spin", "state", "spinner"):
                    if not any(f.get(n) for f in seg):
                        continue
                    if n == "spinner":
                        angs = [f[n]["ang"] for f in seg if f.get(n)]
                        print(f"  {mark:6} {n:7} angles {sorted(set(angs))[:3]}..{sorted(set(angs))[-3:]}: {len(set(angs))} distinct over {len(angs)} frames{' (turns)' if len(set(angs)) > 1 else ''}")
                        continue
                    op = scalar(seg, t0, lambda f: f[n]["op"] if f.get(n) else None)
                    tr = travel(seg, lambda f: (f[n]["tf"] if f.get(n) else None))
                    print(f"  {mark:6} {n:7} opacity {fmt(op)}; transform frames {len(tr)}{' (travel)' if tr else ''}; box moved {edges(seg, n)} px")
            elif d["cell"] in ("chev", "config"):
                names = ("dock", "disclosure", "select") if d["cell"] == "chev" else ("chevron",)
                for n in names:
                    if d["cell"] == "chev" and not mark.startswith(n):
                        continue
                    ro = travel(seg, lambda f: (f[n]["ro"] if f.get(n) else None))
                    ends = [f[n]["ro"] for f in seg if f.get(n)]
                    faces = [scalar(seg, t0, lambda f, k=k: f[n]["faces"][k] if f.get(n) and len(f[n]["faces"]) > k else None) for k in (0, 1)]
                    rot = scalar(seg, t0, lambda f: float(str(f[n]["ro"]).replace("deg", "")) if f.get(n) and str(f[n]["ro"]) not in ("none",) else (0.0 if f.get(n) else None))
                    print(f"  {mark:16} {n:10} rotate {ends[0] if ends else '-'}->{ends[-1] if ends else '-'}: {fmt(rot)}; between-values {len(ro)}")
                    if any(fc is not None for fc in faces):
                        print(f"  {'':16} {'':10} faces rest {fmt(faces[0])} | turned {fmt(faces[1])}")
                if d["cell"] == "config":
                    h = scalar(seg, t0, lambda f: f["region"]["h"] if f.get("region") else None)
                    op = scalar(seg, t0, lambda f: f["region"]["op"] if f.get("region") else None)
                    print(f"  {mark:16} region height {fmt(h)}")
                    print(f"  {mark:16} body opacity  {fmt(op)}")
                    by = scalar(seg, t0, lambda f: f["below"]["y"] if f.get("below") else None)
                    print(f"  {mark:16} line below y  {fmt(by)}")
            elif d["cell"] in ("tooltip", "scrim"):
                n = "tip" if d["cell"] == "tooltip" else "scrim"
                if d["cell"] == "tooltip":
                    seg = seg[1:]  # the hint is absent before its press; read from its first frame
                seen = [f[n]["op"] for f in seg if f.get(n)]
                op = scalar(seg, t0, lambda f: f[n]["op"] if f.get(n) else None)
                first = next(((round(f["t"] - t0, 1), f[n]["op"]) for f in seg if f.get(n)), None)
                print(f"  {mark:8} {n}: first frame {first}; {fmt(op)}; frames painted {len(seen)}; moved {edges(seg, n)} px")
