"""s1tab.py <json...>: the round-9 critic's table of the press cells (lostall and linkdrag
groups), r9/s1tab.py made side-aware. One line per cell: build, engine, the cell (end, lead, the
page's habit, side, modal, dark, Reduce Motion), the box's movement along its axis from the press
to its release (the first pointerup, pointercancel or dragend after the press), where the release
met the page, the clicks, the menu and drag events the page's marks saw, and where the box rested
(its last place before the page click, and from when, after the press)."""
import json
import sys

for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") not in ("lostall", "linkdrag"):
            continue
        side = r.get("s") == "side"
        axis = "left" if side else "top"
        habit = ",".join(k for k in ("nodrag", "noctx", "ctxbtn") if r.get(k)) or (f"ctxwin={r['ctxwin']}" if r.get("ctxwin") else "-")
        flags = "".join(x for x, k in (("S", "s"), ("N", "nm"), ("D", "dark"), ("R", "rm")) if r.get(k))
        cell = f"{r['group']}:{r.get('end') or 'link'}@{r.get('lead')}:{habit}{':' + flags if flags else ''}"
        if r.get("error"):
            print(r["label"], r["engine"], cell, "ERROR", r["error"][:160])
            continue
        f = [x for x in (r.get("frames") or []) if x.get(axis) is not None]
        marks = r.get("marks") or []
        d0 = next((m["t"] for m in marks if m["what"].startswith("pointerdown")), None)
        if d0 is None:
            print(r["label"], r["engine"], cell, "no press")
            continue
        u = next((m for m in marks if m["t"] > d0 and m["what"].split(":")[0] in ("pointerup", "pointercancel", "dragend")), None)
        span = [x[axis] for x in f if x["t"] >= d0 and (u is None or x["t"] <= u["t"])]
        moved = round(abs(span[-1] - span[0]), 2) if span else None
        rel = f"{u['what']}@{round(u['t'] - d0)}" if u else "no release"
        clicks = [m["what"].split(":")[-1] for m in marks if m["what"].startswith("click:")]
        ev = [m["what"].split(":")[0] for m in marks if m["what"].split(":")[0] in ("contextmenu", "dragstart", "dragend")]
        pc = next((m["t"] for m in marks if m["what"] == "page-click"), None)
        before = [x for x in f if pc is None or x["t"] <= pc]
        rest = None
        if before:
            at = before[-1][axis]
            first = next((x["t"] for x in before if x["t"] >= d0 and abs(x[axis] - at) < 0.05 and all(abs(y[axis] - at) < 0.05 for y in before if y["t"] >= x["t"])), None)
            rest = f"{at}@+{None if first is None else round(first - d0)}"
        op = [x.get("op") for x in f if x.get("op") is not None]
        print(r["label"], r["engine"], cell, f"moved={moved}", f"release={rel}", f"clicks={clicks}", f"events={ev}", f"rest={rest}", f"op={op[-1] if op else None}", f"errors={len(r.get('errors') or [])}")
