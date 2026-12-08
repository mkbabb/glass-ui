#!/usr/bin/env python3
"""summarize.py <probe.json>...: each Constellation cell's reading and its verdict.

pause: a new seed, then pause() 90 ms later. Holds when the held frames land the new field
  at full presence (its peak within 5% of the peak before) and then stop changing.
link / ceiling: a new link (132 -> 260) or opacity ceiling (1 -> 0.4). Holds when the change
  arrives (a tenth of the ink or more, 90% of it within 400 ms) and no frame takes more than
  0.35 of it (0.65 under reduced motion, where the ease is shorter).
"""
import json, sys

def pause_cell(r):
    if not r: return "no pause()", False
    p0 = r["before"]["peak"]; held = r["held"]
    last = held[-1]
    tail = [h["ink"] for h in held if h["t"] >= held[-1]["t"] - 400]
    still = (max(tail) - min(tail)) <= 0.01 * max(1, max(tail))
    land = last["peak"] / p0 if p0 else 0
    ok = land >= 0.95 and still
    return f"peak {r['before']['peak']} -> held {last['peak']} ({land:.2f}), ink {r['before']['ink']} -> {last['ink']}, still at the end {still}", ok

def change_cell(r, reduced):
    if not r: return "n/a", False
    b = r["before"]["ink"]; a = r["after"]
    end = sorted(x["ink"] for x in a[-5:])[2]
    total = end - b
    inks = [b] + [x["ink"] for x in a]
    steps = [abs(inks[i] - inks[i - 1]) for i in range(1, len(inks))]
    big = max(steps) / abs(total) if total else float("inf")
    t90 = next((x["t"] for x in a if abs(x["ink"] - b) >= 0.9 * abs(total)), None) if total else None
    arrived = abs(total) >= 0.1 * b and t90 is not None and t90 <= 400
    cap = 0.65 if reduced else 0.35
    ok = arrived and big <= cap
    first = (a[0]["ink"] - b) / total if total else 0
    return f"ink {b} -> {end} ({total / b:+.0%}), first frame {first:.2f} of it, largest frame {big:.2f}, 90% at {t90} ms over {sum(1 for s in steps if s > 0.02 * abs(total))} frames", ok

for path in sys.argv[1:]:
    rec = json.load(open(path))
    print(f"== {rec['engine']} {rec.get('version', '')} ({path.split('/')[-1]})")
    for name, cells in rec["builds"].items():
        for key, c in cells.items():
            red = key.endswith("reduced")
            if c.get("unready"): print(f"{name:6} {key:13} page not ready {c.get('errors')}"); continue
            rows = [("pause", *pause_cell(c.get("pauseMidChange")))]
            for k, label in (("link", "link"), ("ceiling", "ceiling"), ("linkPaused", "link, paused"), ("ceilingPaused", "ceiling, paused")):
                rows.append((label, *change_cell(c.get(k), red)))
            for label, text, ok in rows:
                print(f"{name:6} {key:13} {label:16} {'holds' if ok else 'FAILS'}  {text}")
            if c.get("errors"): print(f"{name:6} {key:13} errors {c['errors']}")
