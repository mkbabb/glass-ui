#!/usr/bin/env python3
"""r3-compare.py: the edge colours of each WebKit build's r3-cells reading against
Chromium's, cell by cell, at the forced t of 0, 0.5 and 1, after the dark turn and held.
A colour is parsed from `color(srgb r g b / a)` or `oklab(l a b / a)`, and two colours are
compared in the same space only. The figure is the largest channel difference, in 8-bit
levels (x 255). Prints one line per build and the worst cell."""
import json, re, sys

L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131/logs"
NUM = r"-?[\d.]+(?:e-?\d+)?"


def parse(s):
    if not s:
        return None
    m = re.match(rf"(color\(srgb|oklab\()\s*({NUM})\s+({NUM})\s+({NUM})(?:\s*/\s*({NUM}))?", s)
    if not m:
        return None
    return m.group(1), [float(x) for x in m.group(2, 3, 4)] + [float(m.group(5)) if m.group(5) else 1.0]


def reads(row):
    out = {}
    for k in ("t0", "t05", "t1"):
        if row.get("at"):
            out[k] = row["at"][k][0]
        if row.get("dark"):
            out["dark " + k] = row["dark"][k][0]
    if row.get("held"):
        out["held t1"] = row["held"]["t1"][0]
    return out


def load(engine):
    with open(f"{L}/r3-cells.{engine}.json") as f:
        j = json.load(f)
    return j["version"], {r["id"]: r for r in j["rows"]}


cv, chrome = load("chromium")
for engine in sys.argv[1:] or ["webkit", "webkit-2336", "webkit-2359", "webkit-2388"]:
    version, rows = load(engine)
    worst, n, skipped = (0.0, None), 0, 0
    for cid, row in rows.items():
        if row["crashed"] or row["error"]:
            continue
        ref = reads(chrome[cid])
        for k, v in reads(row).items():
            a, b = parse(v), parse(ref.get(k))
            if not a or not b or a[0] != b[0]:
                skipped += 1
                continue
            d = max(abs(x - y) for x, y in zip(a[1], b[1])) * 255
            n += 1
            if d > worst[0]:
                worst = (d, f"{cid} {k}: {v} against {ref.get(k)}")
    drew = sum(1 for r in rows.values() if not r["crashed"] and not r["error"])
    print(f"{engine} ({version}): {drew} of {len(rows)} cells draw; {n} colours compared with Chromium {cv}, "
          f"largest difference {worst[0]:.2f} of a level{f' ({worst[1]})' if worst[1] else ''}; {skipped} not compared")
