#!/usr/bin/env python3
"""verdict.py <reading.json>...: each row's witness, base against cure, per engine, scheme and motion.

Each line: the row, the cell's read, then `base | cure` for light and dark under reduce and under
no-preference. A number line reads `first->last mid=<frames between> ms=<span>` (sum.py); `still` is no
change at all. Where several readings name the same tree (a second pass), the last one given wins.
"""
import importlib.util
import json
import sys
from pathlib import Path

spec = importlib.util.spec_from_file_location("sumlib", Path(__file__).with_name("sum.py"))
src = Path(__file__).with_name("sum.py").read_text().replace("\nmain()\n", "\n")
sumlib = {}
exec(compile(src, "sum.py", "exec"), sumlib)
summarise, series = sumlib["summarise"], sumlib["series"]

cells = {}
for path in sys.argv[1:]:
    d = json.load(open(path))
    for cid, cell in d["cells"].items():
        name, tree, scheme, motion = cid.split("|")
        tree = "cure" if tree.startswith("cure") else tree
        cells[(d["engine"], name, tree, scheme, motion)] = cell


def step(cell, act):
    for st in cell.get("steps", []):
        if st["act"] == act:
            return st
    return None


def prop(cell, act, key, p):
    st = step(cell, act) if cell else None
    if not st:
        return "n/a"
    return summarise(series(st["rows"], key, p))


def vt(cell, act):
    st = step(cell, act) if cell else None
    if not st:
        return "n/a"
    anims = st["vt"]["anims"]
    if not anims:
        return "no transition: the page swaps bare"
    groups = sorted({a["pseudo"].split("(")[1].rstrip(")") for a in anims})
    durs = sorted({str(a["duration"]) for a in anims})
    names = sorted({a["name"] for a in anims if a["name"].startswith("gl-") or a["name"].startswith("-ua")})
    return f"{len(anims)} anims on {','.join(groups)}; ms {'/'.join(durs)}; {','.join(names)[:60]}"


def after(cell, key):
    if not cell or "after" not in cell:
        return "n/a"
    return str(cell["after"].get(key))


def edges(cell, key):
    st = step(cell, "collapse") if cell else None
    if not st:
        return "n/a"
    vals = {r["v"][key]["box-shadow"] for r in st["rows"] if r["v"].get(key)}
    return "/".join(sorted(vals)) or "absent"


def shadow_frames(cell):
    st = step(cell, "collapse") if cell else None
    if not st:
        return "n/a"
    rows = st["rows"]
    up = [r for r in rows if r["v"].get("glass")]
    ring = sum(1 for r in up if "0, 160, 0" in (r["v"]["root"] or {}).get("box-shadow", ""))
    return f"root shows the site's ring in {ring} of {len(up)} frames with copies up"


ROWS = [
    ("01 q7", "dialog", lambda c: f"open {prop(c, 'open', 'plate', 'opacity')}; close {prop(c, 'close', 'plate', 'opacity')}; travel {prop(c, 'open', 'plate', 'translate')}/{prop(c, 'open', 'plate', 'scale')}"),
    ("01 q7", "sheet", lambda c: f"open {prop(c, 'open', 'plate', 'opacity')}; close {prop(c, 'close', 'plate', 'opacity')}; travel {prop(c, 'open', 'plate', 'translate')}"),
    ("01 q7", "dsheet", lambda c: f"open {prop(c, 'open', 'plate', 'opacity')}; close {prop(c, 'close', 'plate', 'opacity')}; travel {prop(c, 'open', 'plate', 'transform')}"),
    ("02 ri-fades", "tooltip", lambda c: f"open {prop(c, 'open', 'plate', 'opacity')}; close {prop(c, 'close', 'plate', 'opacity')}"),
    ("02 ri-fades", "accordion", lambda c: f"open {prop(c, 'open', 'region', 'opacity')}"),
    ("03 fadeless", "fadeless", lambda c: f"slide {prop(c, 'show', 'slide', 'opacity')}; zoom {prop(c, 'show', 'zoom', 'opacity')}"),
    ("04 aurora", "aurora", lambda c: f"root {prop(c, 'show', 'root', 'opacity')}"),
    ("05 specular", "specular", lambda c: f"disable {prop(c, 'disable', 'light', 'opacity')}; enable {prop(c, 'enable', 'light', 'opacity')}"),
    ("06 controls", "pair", lambda c: f"table fill {prop(c, 'table', 'table', 'background-color')}"),
    ("06 controls", "toggle", lambda c: f"fill {prop(c, 'pickB', 'b', 'background-color')}; label {prop(c, 'pickB', 'b', 'color')}"),
    ("06 controls", "toggle-still", lambda c: f"an item whose own layered rule sets transition: none: fill {prop(c, 'pickC', 'c', 'background-color')}"),
    ("06 controls", "menurow", lambda c: f"row 2 {prop(c, 'key:ArrowDown', 'r2', 'background-color')}"),
    ("07 vt-reduced", "vt-rerank", lambda c: vt(c, "rerank")),
    ("07 vt-reduced", "vt-zoom", lambda c: f"zoom: {vt(c, 'zoom')} || back: {vt(c, 'back')}"),
    ("09 gm12-fading", "dock-vs", lambda c: f"{shadow_frames(c)}; after: style {after(c, 'rootShadow')!r} fading={after(c, 'rootFading')}"),
    ("09 gm12-fading", "dock-vf", lambda c: f"seat filter after a fold {after(c, 'seatFilter')!r} priority {after(c, 'seatPriority')!r}"),
    ("10 submenu", "submenu", lambda c: f"menu {after(c, 'menu')} sub {after(c, 'sub')}"),
    ("11 expandable", "expand", lambda c: f"close: root at home {prop(c, 'close', 'root', 'opacity')}; panel {prop(c, 'close', 'panel', 'opacity')}"),
    ("12 plate-ring", "dock-ps", lambda c: f"edge copies' shadow out {edges(c, 'edgeOut')} in {edges(c, 'edgeIn')}; their strength out {prop(c, 'collapse', 'edgeOut', 'filter')}, in {prop(c, 'collapse', 'edgeIn', 'filter')}"),
    ("reading: sheet-animate", "scrim", lambda c: f"show {prop(c, 'show', 'scrim', 'opacity')}; hide {prop(c, 'hide', 'scrim', 'opacity')}"),
]

engines = sorted({k[0] for k in cells})
for row, name, fn in ROWS:
    print(f"\n### {row} · {name}")
    for e in engines:
        for motion in ("reduce", "no-preference"):
            for scheme in ("light", "dark"):
                b = cells.get((e, name, "base", scheme, motion))
                c = cells.get((e, name, "cure", scheme, motion))
                if b is None and c is None:
                    continue
                print(f"- {e} {motion} {scheme}\n    base: {fn(b) if b and not b.get('error') else (b or {}).get('error')}\n    cure: {fn(c) if c and not c.get('error') else (c or {}).get('error')}")

# The view transitions' clocks with motion (row 171).
print("\n### 08 vt-clock · vt-rerank, with motion: each animation's pseudo-element and duration")
for e in engines:
    for tree in ("base", "cure"):
        c = cells.get((e, "vt-rerank", tree, "light", "no-preference"))
        st = step(c, "rerank") if c else None
        if st:
            print(f"- {e} {tree}: " + "; ".join(f"{a['pseudo'].replace('::view-transition-', '')} {a['duration']}" for a in st["vt"]["anims"]))

print("\n### reading: the OS scheme flip (row 163)")
for e in engines:
    for tree in ("base", "cure"):
        for scheme in ("light", "dark"):
            c = cells.get((e, "theme", tree, scheme, "no-preference"))
            if not c or "theme" not in c:
                continue
            th = c["theme"]
            gaps = [g for t, g in th["gaps"] if t >= th["flipAt"] - th["t0"] - 20]
            print(f"- {e} {tree} from {scheme}: flipped {th['dark']}->{th['darkAfter']}; worst frame {max(gaps):.1f} ms; frames over 17 ms: {sum(1 for g in gaps if g > 17)}; long tasks: {th.get('longtasks')}")
