#!/usr/bin/env python3
"""verdict.py <reading.json>... (round 3, from the round-2 critic's verdict-c2.py): every step cell's every read, base (r3b) against the cure (r3c), per
engine, motion and scheme. A line per cell, step, element and property: `base | cure` for light and for dark,
each in sum.py's words with a colour's or a transform's two ends left out. For a view-transition cell, each
step's animations on each tree (their pseudo-elements, names and durations). The OS scheme flip's figures last.
Where several readings name the same tree and cell, the last one given wins."""
import json
import re
import sys
from pathlib import Path

src = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121/tools/sum.py").read_text().replace("\nmain()\n", "\n")
lib = {}
exec(compile(src, "sum.py", "exec"), lib)
summarise, series = lib["summarise"], lib["series"]
TREE = {"crit4-base": "base", "crit4-cure": "cure"}

cells, order = {}, []
for path in sys.argv[1:]:
    d = json.load(open(path))
    for cid, cell in d["cells"].items():
        name, tree, scheme, motion = cid.split("|")
        cells[(d["engine"], name, TREE.get(tree, tree), scheme, motion)] = cell
        if name not in order:
            order.append(name)

short = lambda s: re.sub(r" \[.*\]$", "", s)


def reads(cell):
    out = []
    for st in (cell or {}).get("steps", []):
        keys = {}
        for r in st["rows"]:
            for k, v in r["v"].items():
                if isinstance(v, dict):
                    keys.setdefault(k, list(v))
        for k, props in keys.items():
            for p in props:
                out.append((st["act"], k, p))
    return out


def val(cell, act, k, p):
    if cell is None:
        return "n/a"
    if cell.get("error"):
        return "error"
    for st in cell.get("steps", []):
        if st["act"] == act:
            return short(summarise(series(st["rows"], k, p)))
    return "n/a"


def vt(cell):
    if not cell or cell.get("error"):
        return "n/a" if not cell else "error"
    parts = []
    for st in cell.get("steps", []):
        anims = (st.get("vt") or {}).get("anims")
        if anims is None:
            continue
        if not anims:
            parts.append(f"{st['act']}: no transition")
            continue
        parts.append(f"{st['act']}: " + "; ".join(f"{a['pseudo'].replace('::view-transition-', '')} {a['name']} {a['duration']}" for a in anims))
    return " || ".join(parts) or "n/a"


engines = sorted({k[0] for k in cells})
for name in order:
    print(f"\n### {name}")
    for e in engines:
        for motion in ("reduce", "no-preference"):
            row = {s: (cells.get((e, name, "base", s, motion)), cells.get((e, name, "cure", s, motion))) for s in ("light", "dark")}
            if all(b is None and c is None for b, c in row.values()):
                continue
            print(f"- {e} {motion}")
            seen = []
            for b, c in row.values():
                for r in reads(b) + reads(c):
                    if r not in seen:
                        seen.append(r)
            for act, k, p in seen:
                if p == "view-transition-name" and False:
                    continue
                print(f"    {act} {k}.{p}: " + "; ".join(f"{s} {val(b, act, k, p)} | {val(c, act, k, p)}" for s, (b, c) in row.items()))
            if any((b or {}).get("steps") and any("vt" in st for st in b["steps"]) for b, _ in row.values()) or any((c or {}).get("steps") and any("vt" in st for st in c["steps"]) for _, c in row.values()):
                for s, (b, c) in row.items():
                    print(f"    vt {s} base: {vt(b)}\n    vt {s} cure: {vt(c)}")
            for s, (b, c) in row.items():
                for t, cell in (("base", b), ("cure", c)):
                    if cell and cell.get("after"):
                        print(f"    after {s} {t}: {json.dumps(cell['after'])[:200]}")
                    if cell and cell.get("theme"):
                        th = cell["theme"]
                        gaps = [g for tt, g in th["gaps"] if tt >= th["flipAt"] - th["t0"] - 20]
                        print(f"    flip {s} {t}: worst frame {max(gaps):.1f} ms; frames over 17 ms {sum(1 for g in gaps if g > 17)}; long tasks {th.get('longtasks')}")
