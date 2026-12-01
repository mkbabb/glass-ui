"""tables.py <engine>: the round-8 critic's copy (tools/critique8/tables.py) of round 5's tables.py, over tools/critique9/readings/
(trees c10-base, c10-cure, c10-ship; the exits of all three trees in exits-<engine>.json, whose
series rows are [t, dt, role, opacity, x]; and a table for exitsteady).

Reads critic5-<engine>.json (the round-4 critic's cells), critic4-<engine>.json (the round-3
critic's), round3-<engine>.json, ship-<engine>.json and squeeze-<engine>.json (round 3's probe),
round2-<engine>.json, round4-<engine>.json and round5-<engine>.json. Prints markdown.

A morph's frames are numbered from 1, the first frame painted with `data-morphing`; "frame n"
is the step into that frame, and its interval is the time since the frame before it.
"""
import json
import os
import sys

E = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(HERE, "readings")
LABEL = {"c10-base": "v11.1.1", "c10-cure": "this patch", "c10-ship": "the shipping stack"}
TREES = ("c10-base", "c10-cure")


def load(name, *more):
    """A run's cells, with an errored cell dropped; each later file (a rerun of some cells)
    fills in what the first lacks."""
    out = {}
    for n in (name, *more):
        p = os.path.join(R, n)
        if not os.path.exists(p):
            continue
        for t, cells in json.load(open(p))["cells"].items():
            for c, v in cells.items():
                if isinstance(v, dict) and "error" in v:
                    continue
                out.setdefault(t, {})[c] = v
    return out


def rng(xs, nd=2):
    xs = [x for x in xs if x is not None]
    if not xs:
        return "–"
    lo, hi = round(min(xs), nd), round(max(xs), nd)
    return f"{lo:g}" if lo == hi else f"{lo:g} to {hi:g}"


def over(ms):
    """The morphs whose largest face step exceeds 0.4, as 'step (frame n, interval ms)'."""
    out = []
    for m in ms:
        a = m.get("faceAt") or max((m.get(k) or {} for k in ("sMax", "sMin", "seal")), key=lambda x: x.get("max") or 0)
        if (m.get("face") or 0) > 0.4:
            prev = f", the one before {a['prevDt']} ms" if a.get("prevDt") is not None else ""
            out.append(f"{m['face']:g} (read in frame {a.get('frame', -1) + 1}: {a.get('dt')} ms{prev})")
    return "; ".join(out) if out else "none"


def morph_cells(ms):
    """Largest face step; its frames over 0.4; the plate's largest share in the first three
    frames; the faces' largest step in the first three frames."""
    ms = [m for m in ms if m]
    return (
        rng([m["face"] for m in ms]),
        over(ms),
        rng([m["first3"]["plate"] for m in ms]),
        rng([m["first3"]["face"] for m in ms]),
    )


HEAD = "| tree | morph | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |"
SEP = "| --- | --- | --- | --- | --- | --- |"


def morph_table(title, pick, trees=TREES):
    print(f"**{title}**\n")
    print(HEAD)
    print(SEP)
    for t in trees:
        rows = pick(t)
        if not rows:
            continue
        for kind in ("open", "close"):
            ms = [r.get(kind) for r in rows if r.get(kind)]
            if ms:
                print(f"| {LABEL[t]} | {kind} | " + " | ".join(morph_cells(ms)) + " |")
    print()


c5 = load(f"critic5-{E}.json")
c4 = load(f"critic4-{E}.json", f"critic4-rerun-{E}.json")
r3 = load(f"round3-{E}.json")
ex = load(f"exits-{E}.json")
ship = ex
sq = load(f"squeeze-{E}.json")
r2 = load(f"round2-{E}.json")
r4 = load(f"round4-{E}.json")
r5 = load(f"round5-{E}.json")
print(f"## {E}\n")

# ── the load cells: largest face step, its frame, the plate's first three frames ────────
if all("cpu" in r2.get(t, {}) for t in TREES):
    morph_table("`cpu` (Chromium's 4x CPU throttle; WebKit as the machine was), 6 opens and 6 closes" if E == "chromium" else "`cpu` (WebKit has no CPU throttle: the machine as it was), 6 opens and 6 closes", lambda t: r2[t]["cpu"]["morphs"])
if all("long" in r2.get(t, {}) for t in TREES):
    morph_table("`long`, an 80 ms task in the arming task", lambda t: r2[t]["long"]["morphs"]["arm"])
    morph_table("`long`, an 80 ms task in the morph's second frame", lambda t: r2[t]["long"]["morphs"]["second"])

if all("stale" in c4.get(t, {}) for t in TREES):
    names = {"arm": "the arming task", "first": "the first frame", "second": "the second frame"}
    for way in ("arm", "first", "second"):
        morph_table(f"`stale`, an 80 ms task in {names[way]}: on a fresh page and twice after a stretch at 80 ms frames and 1.2 s of rest",
                    lambda t, w=way: [x for x in c4[t]["stale"]["fresh"] + c4[t]["stale"]["stale"] if x["way"] == w])

for cell, title in (("mid", "an 80 ms task in the morph's fourth frame"), ("middrop", "the same, with 20 ms more in the second frame")):
    if all(cell in c4.get(t, {}) for t in TREES):
        held = " (Chromium's frames held near 60 Hz)" if E == "chromium" else ""
        morph_table(f"`{cell}`, {title}{held}, 3 opens and 3 closes", lambda t, c=cell: c4[t][c]["morphs"])

if all("quarter" in c5.get(t, {}) for t in TREES):
    print("**`quarter`** (the close 20 ms after an open that ran at 80 ms frames landed, or 400 ms after, or on a fresh page; an 80 ms task in the close's arming task or its first frame)\n")
    print("| tree | the task in | placement | largest face step in one frame | over 0.4: the step (the frame it was read in: that frame's interval, and the one before) | plate's largest share, first three frames | largest face step, first three frames |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    for t in TREES:
        for way, wl in (("arm", "the arming task"), ("first", "the first frame")):
            for lab, pick in (("fresh page", lambda x: not x["load"]), ("20 ms after", lambda x: x["load"] and x["gap"] == 20), ("400 ms after", lambda x: x["load"] and x["gap"] == 400)):
                ms = [x["close"] for x in c5[t]["quarter"] if x["way"] == way and pick(x) and x.get("close")]
                if ms:
                    print(f"| {LABEL[t]} | {wl} | {lab} | " + " | ".join(morph_cells(ms)) + " |")
    print()

if all("quarterexit" in c5.get(t, {}) for t in TREES):
    print("**`quarterexit`** (a Sheet closed 20 ms after a Dialog over it left a page painting every 80 ms, or 400 ms after, or on a fresh page)\n")
    print("| tree | the hold | fresh page: largest step (px) | 20 ms after | 400 ms after | first three frames' largest step (px), all placements |")
    print("| --- | --- | --- | --- | --- | --- |")
    for t in TREES:
        for way, wl in (("task", "an 80 ms close task"), ("first", "its first frame held 80 ms")):
            xs = [x for x in c5[t]["quarterexit"] if x["way"] == way]
            f = [x["sheetStepPx"] for x in xs if not x["load"]]
            a = [x["sheetStepPx"] for x in xs if x["load"] and x["gap"] == 20]
            b = [x["sheetStepPx"] for x in xs if x["load"] and x["gap"] == 400]
            first3 = []
            for x in xs:
                pts = [p[1] for p in x["series"] if p[1] is not None]
                first3.append(max([abs(pts[i] - pts[i - 1]) for i in range(1, min(4, len(pts)))] or [0]))
            print(f"| {LABEL[t]} | {wl} | {rng(f, 1)} | {rng(a, 1)} | {rng(b, 1)} | {rng(first3, 1)} |")
    print()

if all("stalexit" in c4.get(t, {}) for t in TREES):
    print("**`stalexit`** (the exit's second frame held 80 ms; fresh page, then after the surface opened at 80 ms frames and 1 s of rest)\n")
    print("| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |")
    print("| --- | --- | --- | --- |")
    for t in TREES:
        se = c4[t]["stalexit"]
        for which, key, unit in (("dialog", "largest", ""), ("sheet", "largestPx", " px")):
            f = [x[key] for x in se["fresh"] if x["which"] == which]
            s = [x[key] for x in se["stale"] if x["which"] == which]
            print(f"| {LABEL[t]} | {'Dialog (opacity)' if which == 'dialog' else 'Sheet (right, no detents)'} | {', '.join(f'{v:g}' for v in f)}{unit} | {', '.join(f'{v:g}' for v in s)}{unit} |")
    print()


# ── the rates ───────────────────────────────────────────────────────────────────────────
def steady_rows(st):
    by = {}
    for m in st["morphs"]:
        by.setdefault(m["busyMs"], []).append(m)
    out = {}
    for busy, ms in by.items():
        pick = lambda k2: [x[k][k2] for x in ms for k in ("open", "close") if x[k]]
        out[busy] = (pick("plateWithinHalfPxMs"), pick("medianFrameMs"), pick("morphingMs"))
    u = st["unloaded"]
    out[0] = ([u["open"]["plateWithinHalfPxMs"], u["close"]["plateWithinHalfPxMs"]], [u["open"]["medianFrameMs"], u["close"]["medianFrameMs"]], [u["open"]["morphingMs"], u["close"]["morphingMs"]])
    return out


if all("steady" in r3.get(t, {}) for t in TREES):
    b, c = steady_rows(r3["c10-base"]["steady"]), steady_rows(r3["c10-cure"]["steady"])
    print("**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)\n")
    print("| frame callback busy for | median frame, v11.1.1 / this patch (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch past v11.1.1's latest, in its median frames | this patch: `data-morphing` lasts (ms) |")
    print("| --- | --- | --- | --- | --- | --- |")
    for busy in sorted(b, key=lambda k: (k == 0, k)):
        if busy not in c:
            continue
        med = sorted(c[busy][1])[len(c[busy][1]) // 2]
        late = (max(c[busy][0]) - max(b[busy][0])) / med if med else None
        print(f"| {'nothing' if busy == 0 else f'{busy} ms'} | {rng(b[busy][1], 1)} / {rng(c[busy][1], 1)} | {rng(b[busy][0], 0)} | {rng(c[busy][0], 0)} | {late:.1f} | {rng(c[busy][2], 0)} |")
    print()


# ── the exits ───────────────────────────────────────────────────────────────────────────
def last_frame(x):
    """The time of the exit's last frame: the first frame at the end opacity (Dialog) or the
    end offset (Sheet) the run reached before the surface left."""
    rows = [r for r in x["series"] if r[3] is not None]
    if not rows:
        return None
    key = 3 if x["which"] == "dialog" else 4
    end = rows[-1][key]
    for r in rows:
        if r[key] == end:
            return r[0]
    return None


def exit_table(runs, trees):
    print("| tree | cell | surface | its clock (ms) | the exit's last frame after the close (ms) | `role=\"dialog\"` gone after the close (ms) | gone past its clock, in the page's frames | frames (ms) | largest opacity step |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in trees:
        for cell, lab in (("exit", "80 ms frames"), ("exitreduced", "80 ms frames, reduced motion"), ("exitlong", "one 80 ms frame")):
            if cell not in runs.get(t, {}) or "error" in runs[t][cell]:
                continue
            rows = list(runs[t][cell].values())[0]
            for which in ("dialog", "sheet"):
                rs = [x for x in rows if x["which"] == which]
                if not rs:
                    continue
                frames = [(x["overClockMs"] / x["frameMs"]) if x["overClockMs"] is not None and x["frameMs"] else None for x in rs]
                print(f"| {LABEL[t]} | {lab} | {'Dialog' if which == 'dialog' else 'Sheet (right, no detents)'} | {rs[0]['clockMs']:.0f} | {rng([last_frame(x) for x in rs], 0)} | {rng([x['goneMs'] for x in rs], 0)} | {rng(frames, 1)} | {rng([x['frameMs'] for x in rs], 1)} | {rng([x['largestOpacityStep'] for x in rs])} |")
    print()


exits = ex
if exits:
    print("**`exit`, `exitreduced`, `exitlong`** (each surface opened, left 1.6 s and closed from a task, three times)\n")
    exit_table(exits, [t for t in ("c10-base", "c10-cure", "c10-ship") if t in exits])


# ── what the rounds settled ─────────────────────────────────────────────────────────────
def o(v):
    if not v:
        return "–"
    if v["lowest"] == v["first"] and v.get("largestRise", 0) == 0 and v.get("largestFall", 0) == 0:
        return f"stays at {v['first']:g}"
    return f"first frame {v['first']:g}, lowest {v['lowest']:g}, largest rise {v['largestRise']:g}, largest fall {v['largestFall']:g}"


if all("keyed" in c4.get(t, {}) for t in TREES):
    print("**`keyed`** (a word replaced by a new element every 100 ms for 1.5 s, folded at rest)\n")
    print("| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        k = c4[t]["keyed"]
        print(f"| {LABEL[t]} | {k['lowest']:g} | {k['framesUnderHalf']} of {k['frames']} | {k['dipsUnderHalf']} | {k['largestFall']:g} |")
    print()

if all("ticker" in r3.get(t, {}) for t in TREES):
    print("**`ticker`, `badge`, `rest`** (folded at rest, per frame)\n")
    print("| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        c = r3[t]
        print(f"| {LABEL[t]} | {o(c['ticker'].get('every100ms'))} | {o(c['ticker'].get('every1000ms'))} | {o(c['badge'].get('svgBesideTheCount'))} | {o(c['rest'].get('glyphAtRest08'))} |")
    print()

if all("hoverfade" in r4.get(t, {}) for t in TREES):
    print("**`hoverfade`, `moved`, `swapglyph`** (folded at rest, per frame)\n")
    print("| tree | a glyph at 0.8 with its own opacity transition | the moved word / the other | the swapped glyph on show | its frames under 0.5 |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        c = r4[t]
        sw = c["swapglyph"]["glyphOnShow"]
        print(f"| {LABEL[t]} | {o(c['hoverfade']['glyphAt08WithItsOwnTransition'])} | {o(c['moved']['movedWord'])} / {o(c['moved']['otherWord'])} | {o(sw)} | {sw['framesUnderHalf'] if sw else '–'} of {sw['frames'] if sw else '–'} |")
    print()

r5t = [t for t in ("c10-base", "c10-cure") if "pulse" in r5.get(t, {})]
if r5t:
    print("**`pulse`, `bloom`** (a dot added beside the folded summary, per frame)\n")
    print("| tree | a dot with an endless pulse of its own | a dot that blooms in by its own animation, once |")
    print("| --- | --- | --- |")
    for t in r5t:
        print(f"| {LABEL[t]} | {o(r5[t]['pulse'].get('dot'))} | {o(r5[t]['bloom'].get('dot'))} |")
    print()

if all("rm" in c4.get(t, {}) for t in TREES):
    print("**`rm`** (reduced motion, 3 opens and 3 closes)\n")
    print("| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |")
    print("| --- | --- | --- | --- | --- |")
    for t in TREES:
        ms = [m[k] for m in c4[t]["rm"] for k in ("open", "close") if m.get(k)]
        print(f"| {LABEL[t]} | {rng([m['flaggedFrames'] for m in ms], 0)} | {rng([m['plateFramesMoving'] for m in ms], 0)} | {rng([m['full']['fadeMs'] for m in ms], 0)}, {rng([m['full']['largestStep'] for m in ms])} | {rng([m['summary']['fadeMs'] for m in ms], 0)}, {rng([m['summary']['largestStep'] for m in ms])} |")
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

rev = [t for t in TREES if "reverse" in r2.get(t, {})]
if rev:
    print("**`reverse`** (a reversal from a task at 0.35)\n")
    print("| tree | reversal | the plate's width step in each frame from the reversal (px) | largest face step in one frame |")
    print("| --- | --- | --- | --- |")
    for t in rev:
        c = r2[t]["reverse"]
        for k, lab in (("openReversed", "an open, by Escape at 0.35"), ("closeReversed", "a close, by a press on the seal at 0.35")):
            v = c.get(k)
            if v:
                steps = v.get("widthStepsFromReversal") or []
                print(f"| {LABEL[t]} | {lab} | {', '.join(f'{x:g}' for x in steps[:5])} | {(v.get('read') or {}).get('face', '–')} |")
    print()

sqt = sq
if sqt:
    print("**`squeeze`** (three-seat docks narrowed below the width each asks; the end seat focused by key)\n")
    print("| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in ("c10-base", "c10-cure", "c10-ship"):
        for x in (sqt.get(t, {}).get("squeeze") or []):
            a, f = x["rest"], x["focused"]
            scroll = a["range"] if a["overflowX"] != "visible" else 0
            print(f"| {LABEL[t]} | {x['n']} | {'yes' if a['fits'] else 'no'} | {a['overflowX']} | {scroll:g} | {a['range']:g} | {x['runMoved']:g} | {f['ringCutPx']:g} |")
    print()


# ── exitsteady: the exits at steady rates ───────────────────────────────────────────────
def frames_after(x, t_ms):
    """The page's frames between the clock's end and t_ms, by the run's own median frame."""
    return None if t_ms is None or not x["frameMs"] else (t_ms - x["clockMs"]) / x["frameMs"]


est = [t for t in ("c10-base", "c10-cure", "c10-ship") if "exitsteady" in ex.get(t, {})]
if est:
    print("**`exitsteady`** (each surface opened, left 1.6 s and closed from a task, three times per lane; a lane's frame callback busy for the ms shown)\n")
    print("| tree | lane | surface | median frame (ms) | its clock (ms) | the exit's last frame after the close (ms) | past its clock, in the page's frames | `role=\"dialog\"` gone after the close (ms) | past its clock, in the page's frames | largest opacity step |")
    print("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for t in est:
        for lane, rows in ex[t]["exitsteady"].items():
            for which in ("dialog", "sheet"):
                rs = [x for x in rows if x["which"] == which]
                if not rs:
                    continue
                lf = [last_frame(x) for x in rs]
                print(f"| {LABEL[t]} | {lane[4:]} ms | {'Dialog' if which == 'dialog' else 'Sheet (right, no detents)'} | {rng([x['frameMs'] for x in rs], 1)} | {rs[0]['clockMs']:.0f} | {rng(lf, 0)} | {rng([frames_after(x, l) for x, l in zip(rs, lf)], 2)} | {rng([x['goneMs'] for x in rs], 0)} | {rng([frames_after(x, x['goneMs']) for x in rs], 2)} | {rng([x['largestOpacityStep'] for x in rs])} |")
    print()
