#!/usr/bin/env python3
"""r5-summary.py <vitest verbose output...>: round 5's witness runs, file by file: passed and failed
cells, and the readings each failure carries, grouped by the cell's kind."""
import json, re, sys

def ranges(xs):
    xs = [x for x in xs if x is not None]
    return f"{min(xs):.2f} to {max(xs):.2f}" if xs else "-"

for path in sys.argv[1:]:
    text = open(path, encoding="utf-8", errors="replace").read()
    print(f"== {path.rsplit('/', 1)[-1]}")
    m = re.search(r"Tests\s+(.*)", text)
    print("  ", m.group(1).strip() if m else "no tally")
    kinds = {}
    for line in text.splitlines():
        t = re.match(r"\s+([✓×↓])\s+\S+\.test\.ts > (.*?)(?: \d+ms)?$", line)
        if not t:
            continue
        name = re.sub(r"at \d+ px > dark (true|false) > ", "", t.group(2))
        name = re.sub(r"\(motion [a-z-]+\)", "(motion)", name)
        kinds.setdefault(name, {"✓": 0, "×": 0, "↓": 0})[t.group(1)] += 1
    for name, c in kinds.items():
        if c["✓"] or c["×"]:
            print(f"   {c['✓']:>2} green {c['×']:>2} red  {name[:110]}")
    dips, same, critic, held = [], [], [], []
    for line in text.splitlines():
        a = re.match(r"AssertionError: (\{.*\}): expected", line)
        if not a:
            continue
        try:
            d = json.loads(a.group(1))
        except json.JSONDecodeError:
            continue
        if "end" in d and "load" in d:
            dips.append((d["end"][0], d["load"][0], d["end"][2], d["load"][2]))
        elif "end" in d and "loaded" in d:
            dips.append((d["end"]["index"], d["loaded"]["index"], d["end"]["armed"], d["loaded"]["armed"]))
        elif "after" in d and len(d["after"]) == 16:
            (critic if "width" in d else same).append((d["before"], d["after"]))
        elif "after" in d:
            held.append((d["before"], d["after"]))
    if dips:
        print(f"   count dip (both files), red: end index {sorted(set(x[0] for x in dips))} against a load's {sorted(set(x[1] for x in dips))}; armed {sorted(set(x[2] for x in dips))} against {sorted(set(x[3] for x in dips))}")
    if same:
        print(f"   named again mid-leg, red: before {ranges([s for b, _ in same for s in b])} px a frame; still frames after {sorted(set(sum(1 for s in a if s == 0) for _, a in same))} of 16")
    if critic:
        print(f"   the critic's pinNodeSame, red: before {ranges([s for b, _ in critic for s in b])} px a frame; still frames after {sorted(set(sum(1 for s in a if s == 0) for _, a in critic))} of 16")
    if held:
        print(f"   named again under a hold, red: before {ranges([s for b, _ in held for s in b])} px a frame; after the release {sorted(set(sum(1 for s in a if s == 0) for _, a in held))} still of the first {len(held[0][1])}")
