"""press_cmp.py <engine>: the critic's press witness on its own builds (logs/press.{rows,tip}.<engine>.json)
against the landing's (readings/press.{rows,fix}.<engine>.json): every reading, the largest gap,
the held-down reads under 4.5:1 on each build, and any press that did not engage :active."""
import json
import sys

R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131"
eng = sys.argv[1]


def load(path):
    out = {}
    for r in json.load(open(path))["results"]:
        if r.get("error") or r.get("crashed"):
            out[(r["cell"], "ERROR")] = r.get("error") or "crashed"
            continue
        for k, v in r.items():
            if isinstance(v, dict) and "drawn" in v:
                out[(r["cell"], k)] = v
    return out


for mine, theirs in (("rows", "rows"), ("tip", "fix")):
    a = load(f"{R}/critic-r1/logs/press.{mine}.{eng}.json")
    b = load(f"{R}/readings/press.{theirs}.{eng}.json")
    keys = sorted(set(a) | set(b))
    gaps = []
    for k in keys:
        if k not in a or k not in b:
            print(f"{mine}: {k} only in {'mine' if k in a else 'theirs'}")
            continue
        if isinstance(a[k], str) or isinstance(b[k], str):
            print(f"{mine}: {k} error {a[k]!r} / {b[k]!r}")
            continue
        gaps.append((abs(a[k]["drawn"] - b[k]["drawn"]), k, a[k]["drawn"], b[k]["drawn"]))
    gaps.sort(reverse=True)
    held = [(k, v["drawn"], v.get("active")) for k, v in a.items() if not isinstance(v, str) and k[1].endswith("press")]
    under = [h for h in held if h[1] < 4.5]
    noact = [h for h in held if not h[2]]
    lo = min(held, key=lambda h: h[1])
    print(f"{eng} {mine}: {len(gaps)} paired readings, largest gap {gaps[0][0]:.2f} at {gaps[0][1]} ({gaps[0][2]} vs {gaps[0][3]})")
    print(f"  held down: {len(held)} reads, {len(under)} under 4.5, lowest {lo[1]} at {lo[0]}, {len(noact)} without :active")
