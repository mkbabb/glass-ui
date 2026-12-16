#!/usr/bin/env python3
"""scan.py <scan.json> [out.md]: the opaque scan (witness.mjs --cells scan) as a table: per
view, how many story pages were read with the switch set, and every element outside a dock
whose backdrop-filter is not `none`, by kind, with its pages; the dock's elements apart."""
import json, sys
from collections import defaultdict
d = json.load(open(sys.argv[1]))
lines = [f"{d['engine']}: {d['dist']}, {d['at']}", ""]
for view, rows in sorted(d["cells"]["scan"].items()):
    pages = [r for r in rows.values() if "out" in r]
    errs = [k for k, r in rows.items() if "error" in r]
    switched = sum(1 for r in pages if r["switched"] == "opaque")
    out, dock = defaultdict(set), defaultdict(set)
    for route, r in rows.items():
        for z in r.get("out", []):
            (dock if z["dock"] else out)[f"`{z['el'][:70]}` {z['b'][:40]}"].add(route)
    lines.append(f"## {view}: {len(pages)} pages read, {switched} with the switch set, {len(errs)} errors")
    lines.append("")
    lines.append(f"Outside a dock: {sum(len(v) for v in out.values())} element-pages, {len(out)} kinds.")
    for k, v in sorted(out.items(), key=lambda kv: -len(kv[1])):
        lines.append(f"- {k} on {len(v)} pages ({', '.join(sorted(v)[:4])}{'…' if len(v) > 4 else ''})")
    lines.append("")
    lines.append(f"In a dock: {sum(len(v) for v in dock.values())} element-pages, {len(dock)} kinds.")
    for k, v in sorted(dock.items(), key=lambda kv: -len(kv[1]))[:12]:
        lines.append(f"- {k} on {len(v)} pages")
    lines.append("")
text = "\n".join(lines)
print(text)
if len(sys.argv) > 2:
    open(sys.argv[2], "w").write(text + "\n")
