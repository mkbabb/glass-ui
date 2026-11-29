"""tables.py <engine>: this round's ROOT tables for one engine, from tools/round4/readings/.

Reads critic-<engine>.json (the round-3 critic's cells), round3-<engine>.json (round 3's
probe), squeeze-<engine>.json, round4-<engine>.json (this round's cells) and, through
tools/round2/tables.py, round2-<engine>.json (round 2's probe). Prints markdown.
"""
import json
import os
import subprocess
import sys
import tempfile

E = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(HERE, "readings")
LABEL = {"r4-base": "v11.1.1", "r4-cure": "this patch", "r4-ovf": "overflow's patch", "r4-stack": "overflow's patch and this one"}
TREES = ("r4-base", "r4-cure")


def load(name):
    p = os.path.join(R, name)
    return json.load(open(p))["cells"] if os.path.exists(p) else {}


def rng(xs, nd=2):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "–"
    lo, hi = round(min(xs), nd), round(max(xs), nd)
    return f"{lo:g}" if lo == hi else f"{lo:g} to {hi:g}"


def lst(xs, nd=2):
    xs = [x for x in xs if x is not None]
    return ", ".join(f"{round(x, nd):g}" for x in xs) if xs else "–"


critic = load(f"critic-{E}.json")
r3 = load(f"round3-{E}.json")
sq = load(f"squeeze-{E}.json")
r4 = load(f"round4-{E}.json")
print(f"## {E}\n")

# ── stale: the dock's first motion after a slow stretch ─────────────────────────────────
if all("stale" in critic.get(t, {}) for t in TREES):
    print("**`stale`** (an 80 ms task at a motion's start; fresh page, then twice after one open and one close at 80 ms frames and 1.2 s of rest)\n")
    print("| tree | the task in | fresh page: largest face step, open / close | fresh page: plate's largest share, open / close | after a slow stretch: largest face step, opens / closes | after a slow stretch: plate's largest share, opens / closes |")
    print("| --- | --- | --- | --- | --- | --- |")
    names = {"arm": "the arming task", "first": "the first frame", "second": "the second frame"}
    for t in TREES:
        st = critic[t]["stale"]
        for way in ("arm", "first", "second"):
            f = [x for x in st["fresh"] if x["way"] == way]
            s = [x for x in st["stale"] if x["way"] == way]
            face = lambda xs, k: [x[k]["face"] for x in xs if x.get(k)]
            plate = lambda xs, k: [x[k]["plate"]["maxShare"] for x in xs if x.get(k)]
            print(f"| {LABEL[t]} | {names[way]} | {lst(face(f, 'open'))} / {lst(face(f, 'close'))} | {lst(plate(f, 'open'))} / {lst(plate(f, 'close'))} | {lst(face(s, 'open'))} / {lst(face(s, 'close'))} | {lst(plate(s, 'open'))} / {lst(plate(s, 'close'))} |")
    print()
    print("| tree | the slow stretch's frames (ms) |")
    print("| --- | --- |")
    for t in TREES:
        dts = [d for x in critic[t]["stale"]["stale"] for d in (x.get("slowDts") or [])]
        print(f"| {LABEL[t]} | {rng(dts, 0)} |")
    print()

if all("stalexit" in critic.get(t, {}) for t in TREES):
    print("**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)\n")
    print("| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |")
    print("| --- | --- | --- | --- |")
    for t in TREES:
        se = critic[t]["stalexit"]
        for which, key, unit in (("dialog", "largest", ""), ("sheet", "largestPx", " px")):
            f = [x[key] for x in se["fresh"] if x["which"] == which]
            s = [x[key] for x in se["stale"] if x["which"] == which]
            print(f"| {LABEL[t]} | {'Dialog (opacity)' if which == 'dialog' else 'Sheet (right, no detents)'} | {lst(f, 3)}{unit} | {lst(s, 3)}{unit} |")
    print()

for cell, title in (("mid", "an 80 ms task in the morph's fourth frame"), ("middrop", "the same, with 20 ms more in the second frame")):
    if all(cell in critic.get(t, {}) for t in TREES):
        print(f"**`{cell}`** ({title}; Chromium's frames held near 60 Hz)\n" if E == "chromium" else f"**`{cell}`** ({title})\n")
        print("| tree | largest face step, opens | closes | plate's largest share, opens / closes |")
        print("| --- | --- | --- | --- |")
        for t in TREES:
            ms = critic[t][cell]["morphs"]
            fo = [m["open"]["face"] for m in ms if m.get("open")]
            fc = [m["close"]["face"] for m in ms if m.get("close")]
            po = [m["open"]["plate"]["maxShare"] for m in ms if m.get("open")]
            pc = [m["close"]["plate"]["maxShare"] for m in ms if m.get("close")]
            print(f"| {LABEL[t]} | {rng(fo)} | {rng(fc)} | {rng(po)} / {rng(pc)} |")
        print()

if all("rm" in critic.get(t, {}) for t in TREES):
    print("**`rm`** (reduced motion, 3 opens and 3 closes)\n")
    print("| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        ms = [m[k] for m in critic[t]["rm"] for k in ("open", "close") if m.get(k)]
        print(f"| {LABEL[t]} | {rng([m['flaggedFrames'] for m in ms], 0)} | {rng([m['plateFramesMoving'] for m in ms], 0)} | {rng([m['full']['fadeMs'] for m in ms], 0)}, {rng([m['full']['largestStep'] for m in ms])} | {rng([m['summary']['fadeMs'] for m in ms], 0)}, {rng([m['summary']['largestStep'] for m in ms])} |")
    print()

if all("keyed" in critic.get(t, {}) for t in TREES):
    print("**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)\n")
    print("| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        k = critic[t]["keyed"]
        print(f"| {LABEL[t]} | {k['lowest']:g} | {k['framesUnderHalf']} of {k['frames']} | {k['dipsUnderHalf']} | {k['largestFall']:g} |")
    print()

if all(c in critic.get(t, {}) for t in TREES for c in ("prm", "prmoff")):
    print("**`prm`, `prmoff`** (computed clocks)\n")
    print("| tree | motion | as glass ships: overlay fade / menu fade / calm press / chevron | every `-settle` zeroed |")
    print("| --- | --- | --- | --- |")
    for t in TREES:
        for cell, lab in (("prmoff", "no reduced motion"), ("prm", "reduced motion")):
            c = critic[t][cell]
            g = lambda d: " / ".join(str(d[k]) for k in ("overlayOpacity", "menuOpacity", "calmPressScale", "chevronRotate"))
            print(f"| {LABEL[t]} | {lab} | {g(c['asGlass'])} | {g(c['settleZeroed'])} |")
    print()

# ── round 3's probe ─────────────────────────────────────────────────────────────────────
def steady_rows(st):
    by = {}
    for m in st["morphs"]:
        by.setdefault(m["busyMs"], []).append(m)
    out = {}
    for busy, ms in by.items():
        out[busy] = ([x[k]["plateWithinHalfPxMs"] for x in ms for k in ("open", "close") if x[k]], [x[k]["medianFrameMs"] for x in ms for k in ("open", "close") if x[k]], [x[k]["morphingMs"] for x in ms for k in ("open", "close") if x[k]])
    u = st["unloaded"]
    out[0] = ([u["open"]["plateWithinHalfPxMs"], u["close"]["plateWithinHalfPxMs"]], [u["open"]["medianFrameMs"], u["close"]["medianFrameMs"]], [u["open"]["morphingMs"], u["close"]["morphingMs"]])
    return out


if all("steady" in r3.get(t, {}) for t in TREES):
    b, c = steady_rows(r3["r4-base"]["steady"]), steady_rows(r3["r4-cure"]["steady"])
    print("**`steady`** (3 opens and 3 closes per rate, each after a rest; the plate within 0.5 px of its end)\n")
    print("| frame callback busy for | median frame (this patch, ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch: `data-morphing` lasts (ms) |")
    print("| --- | --- | --- | --- | --- |")
    for busy in sorted(b, key=lambda k: (k == 0, k)):
        if busy not in c:
            continue
        print(f"| {'nothing' if busy == 0 else f'{busy} ms'} | {rng(c[busy][1], 1)} | {rng(b[busy][0], 0)} | {rng(c[busy][0], 0)} | {rng(c[busy][2], 0)} |")
    print()

ex = [t for t in TREES if "exit" in r3.get(t, {})]
if ex:
    print("**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)\n")
    print("| tree | cell | surface | its clock (ms) | the close to `role=\"dialog\"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in ex:
        for cell, lab in (("exit", "80 ms frames"), ("exitreduced", "80 ms frames, reduced motion"), ("exitlong", "one 80 ms frame")):
            if cell not in r3[t] or "error" in r3[t][cell]:
                continue
            rows = list(r3[t][cell].values())[0]
            for which in ("dialog", "sheet"):
                rs = [x for x in rows if x["which"] == which]
                if rs:
                    print(f"| {LABEL[t]} | {lab} | {'Dialog' if which == 'dialog' else 'Sheet (right, no detents)'} | {rs[0]['clockMs']:.0f} | {rng([x['goneMs'] for x in rs], 0)} | {rng([x['overClockMs'] for x in rs], 0)} | {rng([x['frameMs'] for x in rs], 1)} | {rng([x['largestOpacityStep'] for x in rs])} |")
    print()


def o(v):
    if not v:
        return "–"
    if v["lowest"] == v["first"] and v.get("largestRise", 0) == 0 and v.get("largestFall", 0) == 0:
        return f"stays at {v['first']:g}"
    return f"first frame {v['first']:g}, lowest {v['lowest']:g}, largest rise {v['largestRise']:g}, largest fall {v['largestFall']:g}"


if all("ticker" in r3.get(t, {}) for t in TREES):
    print("**`ticker`, `badge`, `rest`** (folded at rest, per frame)\n")
    print("| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        c = r3[t]
        print(f"| {LABEL[t]} | {o(c['ticker'].get('every100ms'))} | {o(c['ticker'].get('every1000ms'))} | {o(c['badge'].get('svgBesideTheCount'))} | {o(c['rest'].get('glyphAtRest08'))} |")
    print()

if all("hoverfade" in r4.get(t, {}) for t in TREES):
    print("**this round's cells** (folded at rest, per frame)\n")
    print("| tree | `hoverfade`: a glyph at 0.8 with its own opacity transition | `moved`: the moved word / the other | `swapglyph`: the glyph on show | its frames under 0.5 |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        c = r4[t]
        sw = c["swapglyph"]["glyphOnShow"]
        print(f"| {LABEL[t]} | {o(c['hoverfade']['glyphAt08WithItsOwnTransition'])} | {o(c['moved']['movedWord'])} / {o(c['moved']['otherWord'])} | {o(sw)} | {sw['framesUnderHalf'] if sw else '–'} of {sw['frames'] if sw else '–'} |")
    print()

inf = [t for t in TREES if "inframe" in r3.get(t, {})]
if inf:
    print("**`inframe`** (an open reversed by Escape inside the frame the scalar passes 0.35)\n")
    print("| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |")
    print("| --- | --- | --- |")
    for t in inf:
        c = r3[t]["inframe"]
        print(f"| {LABEL[t]} | {', '.join(f'{x:g}' for x in c['widthStepsFromReversal'][:6])} | {rng(c['dts'], 1)} |")
    print()

if sq:
    print("**`squeeze`** (three-seat docks narrowed below the width each asks; the end seat focused by key)\n")
    print("| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in ("r4-base", "r4-ovf", "r4-cure", "r4-stack"):
        for x in (sq.get(t, {}).get("squeeze") or []):
            a, f = x["rest"], x["focused"]
            scroll = a["range"] if a["overflowX"] != "visible" else 0
            past = a["range"]
            print(f"| {LABEL[t]} | {x['n']} | {'yes' if a['fits'] else 'no'} | {a['overflowX']} | {scroll:g} | {past:g} | {x['runMoved']:g} | {f['ringCutPx']:g} |")
    print()

# ── round 2's probe, through its own tables ─────────────────────────────────────────────
p2 = os.path.join(R, f"round2-{E}.json")
if os.path.exists(p2):
    d = json.load(open(p2))
    d["cells"] = {"r2-base": d["cells"]["r4-base"], "r2-cure": d["cells"]["r4-cure"]}
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, dir=R) as fh:
        json.dump(d, fh)
        tmp = fh.name
    try:
        out = subprocess.run([sys.executable, os.path.join(HERE, "../round2/tables.py"), f"r2-base={tmp}", f"r2-cure={tmp}"], capture_output=True, text=True).stdout
    finally:
        os.remove(tmp)
    print("**round 2's probe** (`cpu`, `long`, `reverse`, `insert`)\n")
    print(out.replace("| round 2 |", "| this patch |"))
