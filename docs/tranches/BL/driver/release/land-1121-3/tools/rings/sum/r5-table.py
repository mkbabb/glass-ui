"""table.py <reads.json>: LANDING's round 5 frame table for one engine's Reduce Motion read: per step,
ink and fill in light and dark, base / head (frames strictly between the first value and the last; 'cut'
when it changed with none between, 'no step' when it did not change)."""
import json, sys
d = json.load(open(sys.argv[1]))
C = d["cells"]
def f(s, p):
    if s is None or "frames" not in s: return "not read"
    v = s[p]
    if v["steps"] == 0: return "no step"
    return "cut" if v["mid"] == 0 else str(v["mid"])
def pair(c, steps, p, scheme):
    out = []
    for st in steps:
        b = C[f"base-{scheme}"].get(c, {}).get(st)
        k = C[f"head-{scheme}"].get(c, {}).get(st)
        fb, fk = f(b, p), f(k, p)
        out.append(fb if fb == fk == "no step" else f"{fb} / {fk}")
    return ", ".join(out) if len(set(out)) > 1 or len(out) == 1 else out[0] if all(o == "no step" for o in out) else ", ".join(out)
ROWS = [
    ("a destructive quiet Button, pointer enters", "145", "tw", ["dq-enter"]),
    ("the same, pressed, then released", "older", "tw", ["dq-press", "dq-release"]),
    ("the same, pointer leaves", "145", "tw", ["dq-leave"]),
    ("a destructive quiet toggle turns on, then off", "144, 145", "tw", ["t-dq-tog-on", "t-dq-tog-off"]),
    ("a neutral quiet toggle on the page turns on, then off", "144, 145", "tw", ["t-nq-tog-on", "t-nq-tog-off"]),
    ("the same on a light card", "144, 145", "tw", ["c-nq-tog-on", "c-nq-tog-off"]),
    ("coarse pointer: a neutral quiet Button held, then released", "145", "twc", ["t-nq-off-press", "t-nq-off-release"]),
    ("coarse pointer: a destructive quiet Button held, then released", "145", "twc", ["t-dq-off-press", "t-dq-off-release"]),
    ("a secondary Button pressed from its hover, then released", "147", "tw", ["t-sec-press", "t-sec-release"]),
    ("a primary Button pressed from its hover, then released", "147", "tw", ["t-pri-press", "t-pri-release"]),
    ("a destructive text Button pressed", "older", "tw", ["dt-press"]),
]
print(f"<!-- {d['engine']} reduced={d['reduced']} -->")
print("| Step | Row | Ink, light | Fill, light | Ink, dark | Fill, dark |")
print("|---|---|---|---|---|---|")
for name, row, c, steps in ROWS:
    print(f"| {name} | {row} | " + " | ".join(pair(c, steps, p, sc) for sc in ("light", "dark") for p in ("color", "backgroundColor")) + " |")
media = {c: C["head-light"].get(c, {}).get("media") for c in ("tw", "twc", "ring")}
print("media:", media)
for sc in ("light", "dark"):
    r = {t: C[f"{t}-{sc}"].get("ring", {}) for t in ("base", "head")}
    print(sc, "ring in/out:", " ".join(f"{t}:{f(r[t].get('in'), 'outlineColor')},{f(r[t].get('out'), 'outlineColor')}" for t in r))
