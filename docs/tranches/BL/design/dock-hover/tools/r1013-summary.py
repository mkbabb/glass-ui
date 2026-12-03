#!/usr/bin/env python3
"""r1013-summary.py: every cell of tests-visual/release-10-1-3.spec.ts across the round-2 runs, per engine and tree,
read from the Playwright list lines in readings/r1013-<engine>-<tree>-run<N>.log (a killed run prints no report, so
the logs, not the JSON, are read). Each cell: its outcome in each run (P pass, F fail, T a fail that took a minute or
more, the test's own limit being 60 s, S skipped, - not in that run), then a verdict."""
import re, pathlib, collections

here = pathlib.Path(__file__).resolve().parent.parent / "readings"
line = re.compile(r"^\s+(✓|✘|-)\s+\d+ \[(\w+)\] › \S+ › (.+?)(?: \(([\d.]+(?:ms|s|m))\))?$")
cells = collections.OrderedDict()
runs = collections.defaultdict(set)
for log in sorted(here.glob("r1013-*-r2-*-run*.log")):
    m = re.match(r"r1013-(\w+)-(r2-\w+)-run(\d)\.log", log.name)
    if not m:
        continue
    engine, tree, run = m.group(1), m.group(2), int(m.group(3))
    runs[(engine, tree)].add(run)
    for raw in log.read_text().splitlines():
        hit = line.match(raw)
        if not hit:
            continue
        mark, _, title, took = hit.groups()
        out = "P" if mark == "✓" else "S" if mark == "-" else ("T" if took and took.endswith("m") else "F")
        cells.setdefault(title, {}).setdefault((engine, tree), {})[run] = out
print(__doc__.strip(), "\n")
for engine in ("chromium", "webkit"):
    for tree in ("r2-base", "r2-cure"):
        rs = sorted(runs[(engine, tree)])
        print(f"== {engine} {tree} (runs {', '.join(map(str, rs))})")
        tally = collections.Counter()
        for title, by in cells.items():
            seen = by.get((engine, tree), {})
            vals = list(seen.values())
            if not vals:
                verdict = "not read"
            elif all(v == "S" for v in vals):
                verdict = "skipped (Chromium only)"
            elif all(v == "P" for v in vals):
                verdict = "pass"
            elif "P" in vals and all(v in ("P", "T") for v in vals):
                verdict = "pass; timed out in another run"
            elif "P" in vals:
                verdict = "pass and fail"
            elif all(v == "T" for v in vals):
                verdict = "timed out in every read"
            else:
                verdict = "FAIL"
            tally[verdict] += 1
            row = " ".join(f"r{r}:{seen.get(r, '-')}" for r in rs)
            print(f"  {row:<16} {verdict:<32} {title[:160]}")
        print("  tally:", dict(tally), "\n")
