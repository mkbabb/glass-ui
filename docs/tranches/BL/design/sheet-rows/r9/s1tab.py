"""s1tab.py <json...>: round 9's table of the press cells (lostall and linkdrag groups, the
round-7 critic's dragcancel and ctxcancel among them). One line per cell: build, engine, the
cell (end, lead, the page's habit), the box's movement from the press to its release (the first
pointerup, pointercancel or dragend after the press), where the release met the page, the
clicks on the link and on Clear, the menu and drag events, and where the box rested (the first
frame from which it held at its last place before the page click, from the press)."""
import json
import sys

REST = 337.61

for path in sys.argv[1:]:
    for r in json.load(open(path)):
        if r.get("group") not in ("lostall", "linkdrag"):
            continue
        habit = "nodrag" if r.get("nodrag") else "noctx" if r.get("noctx") else "-"
        cell = f"{r['group']}:{r.get('end') or 'link'}@{r.get('lead')}:{habit}"
        if r.get("error"):
            print(r["label"], r["engine"], cell, "ERROR", r["error"][:160])
            continue
        f = [x for x in (r.get("frames") or []) if x.get("top") is not None]
        marks = r.get("marks") or []
        d0 = next((m["t"] for m in marks if m["what"].startswith("pointerdown")), None)
        if d0 is None:
            print(r["label"], r["engine"], cell, "no press")
            continue
        u = next((m for m in marks if m["t"] > d0 and m["what"].split(":")[0] in ("pointerup", "pointercancel", "dragend")), None)
        span = [x["top"] for x in f if x["t"] >= d0 and (u is None or x["t"] <= u["t"])]
        moved = abs(span[-1] - span[0]) if span else None
        rel = f"{u['what']}@{round(u['t'] - d0)}" if u else "no release"
        clicks = [m["what"] for m in marks if m["what"].startswith("click:")]
        on = [c.split(":")[-1] for c in clicks]
        ev = [m["what"].split(":")[0] for m in marks if m["what"].split(":")[0] in ("contextmenu", "dragstart", "dragend")]
        pc = next((m["t"] for m in marks if m["what"] == "page-click"), None)
        before = [x for x in f if pc is None or x["t"] <= pc]
        rest = None
        if before:
            at = before[-1]["top"]
            first = next((x["t"] for x in before if x["t"] >= d0 and abs(x["top"] - at) < 0.05 and all(abs(y["top"] - at) < 0.05 for y in before if y["t"] >= x["t"])), None)
            rest = f"{at}@+{None if first is None else round(first - d0)}"
        print(
            r["label"], r["engine"], cell,
            f"moved={None if moved is None else round(moved, 2)}",
            f"release={rel}",
            f"clicks={on}",
            f"events={ev}",
            f"rest={rest}",
            "STRANDED" if before and abs(before[-1]["top"] - REST) > 0.05 else "",
        )
