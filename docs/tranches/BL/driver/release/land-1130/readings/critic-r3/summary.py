"""Critic round 3: each browser reading file summarized: passes and fails by test name (the cell's
width and scheme dropped), and the offscreen and pinNode readings with the first steps after.
Run: python3 -I summary.py <reading.txt>..."""
import json
import re
import sys
from collections import Counter

for path in sys.argv[1:]:
    text = open(path, encoding="utf-8").read()
    print(f"== {path.rsplit('/', 1)[-1]}")
    tally = Counter()
    for mark, name in re.findall(r"^ ([✓×]) (?:\S+ > )+?(?:at \d+ px(?:, dark \w+)? > )(?:dark \w+ > )?(?:under Reduce Motion, the clock is read in the surface's own tree > )?(.+?) \d+ms$", text, re.M):
        tally[(name, mark)] += 1
    for (name, mark), n in sorted(tally.items()):
        print(f"  {'pass' if mark == '✓' else 'FAIL'} {n:2d}  {name}")
    for kind, blob in re.findall(r"^critic3-browser (\w+) (\{.*\})$", text, re.M):
        d = json.loads(blob)
        if kind == "offscreen":
            print(f"  offscreen {d['width']} dark={d['dark']}: before {d['before']} held {d['heldTravel']} first after {d['after'][:4]} max {d['maxAfter']}")
        else:
            print(f"  pinNode {d['width']} dark={d['dark']}: pin before {d['pinBefore']} node 7 after {d['after'][:4]}")
    m = re.search(r"Tests\s+(.*)", text)
    print("  " + (m.group(0) if m else "no total"))
