#!/usr/bin/env python3
"""dockx_table.py <readings/r2>: the B1 witness table. Each of the critic's eleven dockx.mjs
cells and this round's eleven dockx-r2.mjs cells, by engine: "draws", "crashes at load" or
"crashes at the turn". Writes table.dockx.md beside the readings and prints it."""
import json
import pathlib
import sys

O = pathlib.Path(sys.argv[1])
ENGINES = [("chromium", "Chromium"), ("webkit", "WebKit 2311"), ("webkit-2370", "WebKit 2370")]


def state(r):
    if r.get("crashed"):
        return "**crashes at the turn**" if r.get("crashedAt") == "turn" else "**crashes at load**"
    if r.get("error"):
        return "error: " + r["error"][:60]
    return "draws"


def load(stem, eng):
    p = O / f"{stem}.{eng}.json"
    if not p.exists():
        return None
    d = json.loads(p.read_text())
    return d.get("version"), d["rows"], d.get("partial", False)


out = []
for stem, title in (("dockx", "The critic's eleven cells (critic-r1/dockx.mjs), live, fine 1440"),
                    ("dockx-r2", "This round's eleven cells (tools/dockx-r2.mjs), live, fine 1440")):
    runs = {eng: load(stem, eng) for eng, _ in ENGINES}
    out.append(f"### {title}\n")
    vers = ", ".join(f"{name} {runs[eng][0]}" for eng, name in ENGINES if runs[eng])
    out.append(f"Engines as they name themselves: {vers}.\n")
    out.append("| cell | scheme | " + " | ".join(n for _, n in ENGINES) + " |")
    out.append("|---|---|" + "---|" * len(ENGINES))
    base = next(r for r in runs.values() if r)[1]
    for i, r in enumerate(base):
        scheme = r["theme"] + (f" → {r['turn']}" if r.get("turn") else "")
        cells = []
        for eng, _ in ENGINES:
            run = runs[eng]
            if not run or i >= len(run[1]):
                cells.append("unread")
                continue
            rr = run[1][i]
            assert rr["cell"] == r["cell"] and rr["theme"] == r["theme"], (eng, i)
            cells.append(state(rr))
        out.append(f"| {r['cell']} | {scheme} | " + " | ".join(cells) + " |")
    partial = [n for eng, n in ENGINES if runs[eng] and runs[eng][2]]
    if partial:
        out.append(f"\nPartial runs: {', '.join(partial)}.")
    out.append("")
text = "\n".join(out)
(O / "table.dockx.md").write_text(text)
print(text)
