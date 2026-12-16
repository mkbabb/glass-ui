#!/usr/bin/env python3
"""sites-judge.py <out.md> <label-engine.json>...: round 3's sites readings (sites-probe.mjs)
as tables. One table a site mode, a column a build and engine, a row a part with its drawn
corner (px, the radius the engine paints, at most half the box) and height. Then the menu
row's bound in every cell (never rounder than its plate less the plate's pad, never under
the 4 px floor, never over the control corner) and the cross-engine differences."""
import json, sys
from collections import Counter, defaultdict

out_path, files = sys.argv[1], sys.argv[2:]
runs = []
for f in files:
    d = json.load(open(f))
    runs.append((f"{d['label'].replace('r3-sites-', '')} {d['engine']}", d))

PARTS = ["btnXs", "btnSm", "btnMd", "btnLg", "btnIcon", "tgItem", "indicator", "input", "textarea", "trigger",
         "chip", "chipPill", "badge", "well", "close", "card", "cmd", "cmdRow", "dialog", "sheet",
         "popover", "popInput", "menu", "menuRow", "select", "option", "hint", "toast"]
MODE = {"": "glass's defaults", "pill": "`--radius-control: var(--radius-pill)`", "stadium": "`--radius-control: var(--radius-stadium)`",
        "kf": "keyframes.js today: `--radius-pill: 1rem; --radius-card: 1rem`",
        "kfs": "keyframes.js, the letter's line: `--radius-pill: 1rem; --radius-surface: 1rem`",
        "ha": "Home Assistant today: `[data-slot=dialog-content].sheet { --radius-ctx: var(--radius-3xl) }`, `.sheet` on both plates",
        "has": "Home Assistant, the letter's line: `.sheet { --radius-surface: var(--radius-3xl) }`",
        "tr": "the tracker today: `--radius-card: var(--radius-3xl)`",
        "trs": "the tracker, the letter's line: `--radius-surface: var(--radius-3xl)`",
        "inv": "the invitation today: `--radius: .875rem; --radius-card: 1.75rem; --radius-dialog: 1.75rem; --radius-field: 1.125rem`",
        "invs": "the invitation, the letter's line: `--radius: .875rem; --radius-surface: 1.75rem; --radius-field: 1.125rem`"}

def key(c):
    return (c["site"], c["w"], c["pointer"], c["scheme"])

# merged[(site, w, pointer, scheme)][run][part] = "drawn/h", taking each part from the cell
# where it is drawn (the controls from the cell with no overlay, each overlay from its cell)
merged = defaultdict(lambda: defaultdict(dict))
rowchecks = []
for name, d in runs:
    for c in d["results"]:
        if "error" in c:
            merged[key(c)][name][f"error {c['which']}"] = c["error"][:60]
            continue
        m = c["m"]
        for p in PARTS:
            v = m.get(p)
            if v is None:
                continue
            cell = merged[key(c)][name]
            if p not in cell or c["which"] == "":
                cell[p] = f"{v['drawn']:g}/{v['h']:g}"
        for row, plate, inset in (("menuRow", "menu", "menuRowInset"), ("cmdRow", "cmd", "cmdRowInset")):
            r, pl, ins = m.get(row), m.get(plate), m.get(inset)
            if not r or not pl or ins is None:
                continue
            relay = max(4.0, pl["drawn"] - ins)
            ok = r["drawn"] <= pl["drawn"] + 0.01 and r["drawn"] <= relay + 0.01 and r["drawn"] >= 3.99
            rowchecks.append((name, c["site"] or "defaults", c["which"] or "page", c["w"], c["pointer"], c["scheme"], row, r["drawn"], pl["drawn"], ins, ok))

lines = [f"# The sites page, round 3", "", "Drawn corner / height in px, from `tools/sites-probe.mjs`. Runs: " + ", ".join(f"`{n}`" for n, _ in runs) + ".", ""]
names = [n for n, _ in runs]
for k in sorted(merged, key=lambda k: (list(MODE).index(k[0]) if k[0] in MODE else 99, -k[1], k[3])):
    site, w, pointer, scheme = k
    lines += [f"## {MODE.get(site, site)}, {w} {pointer}, {scheme}", "", "| part | " + " | ".join(names) + " |", "|---" * (len(names) + 1) + "|"]
    parts = [p for p in PARTS if any(p in merged[k][n] for n in names)] + sorted({p for n in names for p in merged[k][n] if p.startswith("error")})
    for p in parts:
        lines.append(f"| {p} | " + " | ".join(merged[k][n].get(p, "") for n in names) + " |")
    lines.append("")

lines += ["## The menu row's bound, every cell", "", "A row holds when it is no rounder than its plate, no rounder than the plate's corner less its inset from the plate's edge (floored at 4), and not under 4.", ""]
bad = [r for r in rowchecks if not r[-1]]
by = defaultdict(lambda: [0, 0])
for r in rowchecks:
    by[r[0]][0] += 1
    by[r[0]][1] += 0 if r[-1] else 1
for n in names:
    lines.append(f"- `{n}`: {by[n][0]} row readings, {by[n][1]} over the bound")
over = Counter((r[0], r[6], r[7], r[8], r[9]) for r in bad)
for (run, row, drawn, plate, inset), n in sorted(over.items()):
    lines.append(f"  - `{run}`: {row} {drawn:g} in a {plate:g} px plate, {inset:g} px from its edge, {n} cells")
lines.append("")

lines += ["## Chromium against WebKit", ""]
pairs = defaultdict(dict)
for n, d in runs:
    build, engine = n.rsplit(" ", 1)
    pairs[build][engine] = n
for build, e in pairs.items():
    if "chromium" in e and "webkit" in e:
        diff, total = [], 0
        for k in merged:
            a, b = merged[k][e["chromium"]], merged[k][e["webkit"]]
            for p in set(a) | set(b):
                if p.startswith("error"):
                    continue
                total += 1
                da, db = a.get(p, "-").split("/")[0], b.get(p, "-").split("/")[0]
                try:
                    same = abs(float(da) - float(db)) < 0.6
                except ValueError:
                    same = da == db
                if not same:
                    diff.append(f"{k[0] or 'defaults'} {k[1]} {k[2]} {k[3]} {p}: {a.get(p)} against {b.get(p)}")
        lines.append(f"- `{build}`: {total} corners, {len(diff)} differ by more than half a pixel")
        lines += [f"  - {x}" for x in diff[:40]]
open(out_path, "w").write("\n".join(lines) + "\n")
print(f"wrote {out_path}: {len(rowchecks)} row readings, {len(bad)} over the bound")
