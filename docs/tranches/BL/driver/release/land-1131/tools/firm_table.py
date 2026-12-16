#!/usr/bin/env python3
"""firm_table.py: N5's table, the firm plate at 390 (a dock menu and a Select), from
readings/firm.{base,fix}.{chromium,webkit}.json: per cell, the plate, the red seated there,
and the drawn ratio of a plain item, a red item at rest and a red item highlighted, v11.3.0
-> the head, each with its ink on its ground."""
import json
import pathlib

R = pathlib.Path(__file__).resolve().parent.parent / "readings"
out = [
    "| engine | cell | plate | red seated (head) | plain item | red item at rest | red item highlighted |",
    "|---|---|---|---|---|---|---|",
]
for engine in ("chromium", "webkit"):
    docs = {}
    for label in ("base", "fix"):
        p = R / f"firm.{label}.{engine}.json"
        if p.exists():
            docs[label] = {r["cell"]: r for r in json.loads(p.read_text())["results"]}
    if "fix" not in docs:
        continue
    for cell, f in docs["fix"].items():
        b = docs.get("base", {}).get(cell, {})
        if "error" in f:
            out.append(f"| {engine} | {cell} | error: {f['error'][:60]} | | | | |")
            continue

        def pair(k):
            x, y = b.get(k) or {}, f.get(k) or {}
            return f"{x.get('drawn', '–')} → {y.get('drawn', '–')} ({y.get('ink')} on {y.get('ground')})"

        out.append(
            f"| {engine} | {cell} | {f.get('plate')} | `{f.get('red')}` | {pair('plainRest')} | {pair('redRest')} | {pair('redHighlighted')} |"
        )
(R / "table.firm.md").write_text("\n".join(out) + "\n")
print("\n".join(out))
