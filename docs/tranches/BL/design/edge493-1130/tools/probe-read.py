#!/usr/bin/env python3
"""probe-read.py <probe.jsonl>...: names each end of each static- or held-dock cell the
critic's probe (tools/critic/probe.mjs) reads by the colour it equals, with the spec's
tolerance (under 1.5 on 0 to 255 per channel, alpha scaled by 255): dock
(--glass-border-dock), floating (--glass-border-floating), host (the host's literal) or
knob (the end knob's literal). One line per engine, build, scheme and cell: t = 0, t = 1."""
import json
import re
import sys


def rgba(c):
    n = [float(x) for x in re.findall(r"-?[\d.]+(?:e-?\d+)?", c)]
    k = 255 if c.startswith("color(") else 1
    return [n[0] * k, n[1] * k, n[2] * k, n[3] if len(n) > 3 else 1.0]


def same(a, b):
    x, y = rgba(a), rgba(b)
    return max(*(abs(x[i] - y[i]) for i in range(3)), abs(x[3] - y[3]) * 255) < 1.5


CELLS = ["static", "staticHostFloating", "staticHostDock", "staticExpandedKnob",
         "staticExpandedKnobHostFloating", "staticCollapsedKnob", "heldExpandedKnob"]
for path in sys.argv[1:]:
    for line in open(path):
        r = json.loads(line)
        refs = {"dock": r["dockToken"], "floating": r["floatingToken"], "host": r["host"], "knob": r["knob"]}
        name = lambda c: next((k for k, v in refs.items() if same(c, v)), c)
        ends = "  ".join(f"{cell}={'/'.join(name(e) for e in r[cell])}" for cell in CELLS)
        print(f"{r['engine']} {r['build']} {r['scheme']} crashed={r['crashed']}  {ends}")
