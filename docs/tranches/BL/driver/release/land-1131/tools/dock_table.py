#!/usr/bin/env python3
"""dock_table.py: the dock cells' table from readings/dock.fix.{chromium,webkit,webkit-2370}.json:
per cell, alive or crashed in each engine, with the edge at t = 0.5 where the page draws. A
cell that crashes in 2311 is the one read again in 2370."""
import json
import re
import pathlib

R = pathlib.Path(__file__).resolve().parent.parent / "readings"
ENG = [("chromium", "Chromium"), ("webkit", "WebKit 2311"), ("webkit-2370", "WebKit 2370")]
docs, heads = {}, []
for key, name in ENG:
    p = R / f"dock.fix.{key}.json"
    if p.exists():
        d = json.loads(p.read_text())
        docs[key] = {r["id"]: r for r in d["rows"]}
        heads.append(f"{name} ({d.get('version')})")
    else:
        heads.append(f"{name} (no reading)")


def cell(r):
    if r is None:
        return "–"
    if r.get("crashed"):
        return "**crashes**"
    if r.get("error"):
        return f"error: {r['error'][:50]}"
    t05 = (r.get("at") or {}).get("t05") or ["-"]
    return f"draws, t.5 `{t05[0]}`"


ids = []
for key, _ in ENG:
    for i in docs.get(key, {}):
        if i not in ids:
            ids.append(i)
out = ["| cell (knobs, mode, scheme) | " + " | ".join(heads) + " |", "|---|" + "---|" * len(ENG)]
for i in ids:
    out.append(f"| {i} | " + " | ".join(cell(docs.get(k, {}).get(i)) for k, _ in ENG) + " |")
full = [o.replace(" | live | ", ", live, ").replace(" | static | ", ", static, ").replace(" | light | ", ", light, ").replace(" | dark | ", ", dark, ") for o in out]

# The compact table: one row per cell and mode, over its schemes and widths; per engine how
# many of the variants draw or crash, and whether the drawn edges at t = 0.5 agree with the
# other engines' where both draw.
groups = {}
for i in ids:
    name, mode = i.split(" | ")[:2]
    groups.setdefault((name, mode), []).append(i)
short = ["| cell | mode | variants | " + " | ".join(h.split(" (")[0] for h in heads) + " | edge at t = 0.5 where both draw |", "|---|---|---|" + "---|" * len(ENG) + "---|"]
for (name, mode), members in groups.items():
    cols, agree = [], True
    for k, _ in ENG:
        rs = [docs.get(k, {}).get(m) for m in members]
        if not any(rs):
            cols.append("–")
            continue
        c = sum(1 for r in rs if r and r.get("crashed"))
        e = sum(1 for r in rs if r and r.get("error") and not r.get("crashed"))
        d = sum(1 for r in rs if r and not r.get("crashed") and not r.get("error"))
        bits = [f"draws {d}" if d else "", f"**crashes {c}**" if c else "", f"error {e}" if e else ""]
        cols.append(", ".join(b for b in bits if b))
    for m in members:
        vals = {k: ((docs.get(k, {}).get(m) or {}).get("at") or {}).get("t05", [None])[0] for k, _ in ENG}
        nums = [[float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", v)] for v in vals.values() if v]
        # Chromium writes seven digits and WebKit six; the same colour within 0.005 a channel.
        if any(len(n) != len(nums[0]) or any(abs(a - b) > 0.005 for a, b in zip(n, nums[0])) for n in nums):
            agree = False
    short.append(f"| {name.replace('rule: ', '').replace('state: ', '')} | {mode} | {len(members)} | " + " | ".join(cols) + f" | {'the same within 0.005' if agree else 'differ'} |")
(R / "table.dock.md").write_text("\n".join(short) + "\n\n" + "\n".join(full) + "\n")
print("\n".join(short))
