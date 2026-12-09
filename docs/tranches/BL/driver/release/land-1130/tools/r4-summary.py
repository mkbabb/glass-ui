#!/usr/bin/env python3
"""r4-summary.py <cbrowser-*.txt...>: each witness run's cells, passed or failed, by file, and the
readings its failures carry (the largest step after against the largest before, or the anchor's
gap from a load's), with the round 3 critic's printed lines."""
import json, re, sys

CELL = re.compile(r"^\s*([✓×])\s+(\S+)\s+>\s+at (\d+) px\s+>\s+dark (\w+)\s+>\s+(.*?)\s+\d+ms$")
for path in sys.argv[1:]:
    text = open(path, encoding="utf-8").read()
    counts = {}
    for line in text.splitlines():
        m = CELL.match(line)
        if not m:
            continue
        mark, file, width, dark, name = m.groups()
        key = ("critic" if "r4-critic" in file else "repo", re.sub(r"by (pause|freeze|reduce)\b", "by <hold>", name))
        c = counts.setdefault(key, [0, 0])
        c[0 if mark == "✓" else 1] += 1
    print(path.rsplit("/", 1)[-1])
    for (file, name), (ok, bad) in sorted(counts.items()):
        print(f"  {file:6} pass {ok:2} fail {bad:2}  {name}")
    jumps, gaps = [], []
    for m in re.finditer(r"AssertionError: (\{.*?\}): expected ([\d.]+) to be less", text):
        try:
            d = json.loads(m.group(1))
        except json.JSONDecodeError:
            continue
        if "live" in d:
            gaps.append(round(float(m.group(2)), 2))
        elif "before" in d:
            jumps.append((round(float(m.group(2)), 2), round(max(d["before"]), 2) if d["before"] else None))
    if jumps:
        print("  failed steps (after, largest of the last four before):", jumps)
    if gaps:
        print("  failed anchor gaps:", gaps)
    for line in text.splitlines():
        if line.startswith("critic3-browser"):
            print("  " + line)
