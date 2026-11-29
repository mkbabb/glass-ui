"""tables.py <engine>: this round's ROOT tables for one engine, from tools/round3/readings/.

Reads probe-<engine>-cure.json (this patch, and v11.1.1 where the run holds it),
probe-<engine>.json (Chromium's first run: v11.1.1, and the patch with the shortest-of-three
cap), probe-<engine>-steady.json (the steady cell at five rates, both trees, when present),
squeeze-<engine>.json and exit-ps-<engine>.json.
"""
import json
import os
import sys

E = sys.argv[1]
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "readings")
LABEL = {"c4-base": "v11.1.1", "c4-cure": "this patch", "c4-ovf": "overflow's patch", "c4-stack": "overflow's patch and this one", "c4-ps": "phone-scroll's patch and this one"}


def load(name):
    p = os.path.join(R, name)
    return json.load(open(p))["cells"] if os.path.exists(p) else {}


def rng(xs, nd=0):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "–"
    f = lambda v: f"{v:.{nd}f}"
    lo, hi = f(min(xs)), f(max(xs))
    return lo if lo == hi else f"{lo} to {hi}"


cure = load(f"probe-{E}-cure.json")
first = load(f"probe-{E}.json")
steady_run = load(f"probe-{E}-steady.json")
cells = {}
for src in (first, cure, steady_run):
    for t, c in src.items():
        cells.setdefault(t, {})
# the cure's cells from the final run; v11.1.1's from whichever run holds it
for t in ("c4-base", "c4-cure"):
    for src in ((cure, first) if t == "c4-cure" else (cure, first)):
        if t in src:
            for k, v in src[t].items():
                cells[t].setdefault(k, v)
if steady_run:
    for t, c in steady_run.items():
        if "steady" in c:
            cells[t]["steady"] = c["steady"]
shortest = first.get("c4-cure", {}).get("steady") if E == "chromium" else None


def steady_rows(st):
    by = {}
    for m in st["morphs"]:
        by.setdefault(m["busyMs"], []).append(m)
    out = {}
    for busy, ms in by.items():
        lands = [x[k]["plateWithinHalfPxMs"] for x in ms for k in ("open", "close") if x[k]]
        dts = [d for x in ms for k in ("open", "close") if x[k] for d in (x[k].get("dts") or [])]
        med = [x[k]["medianFrameMs"] for x in ms for k in ("open", "close") if x[k]]
        out[busy] = (lands, dts, med)
    u = st["unloaded"]
    out[0] = ([u["open"]["plateWithinHalfPxMs"], u["close"]["plateWithinHalfPxMs"]], [], [u["open"]["medianFrameMs"], u["close"]["medianFrameMs"]])
    return out


def frames_text(dts, med):
    if dts:
        # the two most common intervals, to the frame grid
        b = {}
        for d in dts:
            k = round(d / (25 / 3)) * (25 / 3)
            b[k] = b.get(k, 0) + 1
        top = sorted(b.items(), key=lambda kv: -kv[1])
        n = len(dts)
        parts = [f"{k:.0f} ms ({100 * c / n:.0f} %)" for k, c in top[:3] if c / n >= 0.1]
        return ", ".join(parts)
    return f"median {rng(med, 1)} ms"


print(f"## {E}\n")
if "steady" in cells.get("c4-base", {}) and "steady" in cells.get("c4-cure", {}):
    b, c = steady_rows(cells["c4-base"]["steady"]), steady_rows(cells["c4-cure"]["steady"])
    s = steady_rows(shortest) if shortest else None
    head = "| frame callback busy for | frames (this patch's morphs) | v11.1.1: the plate lands (ms) |"
    head += " the shortest of the last three (ms) |" if s else ""
    head += " this patch (ms) |"
    print(head)
    print("|" + " --- |" * (head.count("|") - 1))
    for busy in sorted(b, key=lambda k: (k == 0, k)):
        if busy not in c:
            continue
        label = "nothing" if busy == 0 else f"{busy} ms"
        row = f"| {label} | {frames_text(c[busy][1], c[busy][2])} | {rng(b[busy][0])} |"
        if s:
            row += f" {rng(s[busy][0]) if busy in s else '–'} |"
        row += f" {rng(c[busy][0])} |"
        print(row)
    print()

if any("exit" in cells.get(t, {}) for t in cells):
    ps = load(f"exit-ps-{E}.json")
    print("| tree | cell | surface | its clock (ms) | the close to `role=\"dialog\"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    srcs = [(t, cells[t]) for t in ("c4-base", "c4-cure") if t in cells] + [(t, c) for t, c in ps.items()]
    for t, c in srcs:
        for cell, lab in (("exit", "80 ms frames"), ("exitreduced", "80 ms frames, reduced motion"), ("exitlong", "one 80 ms frame")):
            if cell not in c or "error" in c[cell]:
                continue
            rows = list(c[cell].values())[0]
            for which in ("dialog", "sheet"):
                rs = [r for r in rows if r["which"] == which]
                if not rs:
                    continue
                print(f"| {LABEL[t]} | {lab} | {'Dialog' if which == 'dialog' else 'Sheet (right, no detents)'} | {rs[0]['clockMs']:.0f} | {rng([r['goneMs'] for r in rs])} | {rng([r['overClockMs'] for r in rs])} | {rng([r['frameMs'] for r in rs], 1)} | {rng([r['largestOpacityStep'] for r in rs], 2)} |")
    print()

fold = [t for t in ("c4-base", "c4-cure") if "ticker" in cells.get(t, {})]
if fold:
    print("| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |")
    print("| --- | --- | --- | --- | --- |")
    def o(v):
        if not v:
            return "–"
        if v["lowest"] == v["first"] and v["largestRise"] == 0 and v["largestFall"] == 0:
            return f"stays at {v['first']:g}"
        return f"first frame {v['first']:g}, lowest {v['lowest']:g}, largest rise {v['largestRise']:g}, largest fall {v['largestFall']:g}"
    for t in fold:
        c = cells[t]
        print(f"| {LABEL[t]} | {o(c['ticker'].get('every100ms'))} | {o(c['ticker'].get('every1000ms'))} | {o(c['badge'].get('svgBesideTheCount'))} | {o(c['rest'].get('glyphAtRest08'))} |")
    print()

inf = [t for t in ("c4-base", "c4-cure") if "inframe" in cells.get(t, {})]
if inf:
    print("| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |")
    print("| --- | --- | --- |")
    for t in inf:
        c = cells[t]["inframe"]
        print(f"| {LABEL[t]} | {', '.join(f'{x:g}' for x in c['widthStepsFromReversal'][:6])} | {rng(c['dts'], 1)} |")
    print()

sq = load(f"squeeze-{E}.json")
srcs = [(t, cells[t]["squeeze"]) for t in ("c4-base", "c4-cure") if "squeeze" in cells.get(t, {})] + [(t, c["squeeze"]) for t, c in sq.items() if "squeeze" in c]
if srcs:
    print("| tree | narrower by | fits | run's overflow | sideways range at rest (px) | the end seat focused by key: run moved (px) | its ring cut (px) |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    order = {"c4-base": 0, "c4-ovf": 1, "c4-cure": 2, "c4-stack": 3}
    for t, rows in sorted(srcs, key=lambda kv: order.get(kv[0], 9)):
        for r in rows:
            a, f = r["rest"], r["focused"]
            rngpx = a["range"] if a["overflowX"] != "visible" else 0
            print(f"| {LABEL[t]} | {r['n']} | {'yes' if a['fits'] else 'no'} | {a['overflowX']} | {rngpx:g} | {r['runMoved']:g} | {f['ringCutPx']:g} |")
    print()
