"""sum.py <suite> <log.jsonl>... — one verdict line per cell, then a count per log.

tap    the list, menu or popover reopens from its trigger and the value holds
over   a tap where the leaving menu stood reaches the page and picks nothing
press  the page's button takes the press while the popover leaves
move   a menu whose trigger moves during its fade moves 0 px
lf     leave-finished lands in the frame after the last painted frame
halo   the frost never shows more or less than the plate, and the arrival does not dip
"""
import json
import sys


def state_at_tap(r):
    """The surface's state in the last frame before the delayed tap, from the raw record."""
    if "stateAtTap" in r:
        return r["stateAtTap"]
    raw = r.get("raw") or {}
    downs = [i for i in raw.get("inputs", []) if i["kind"] == "pointerdown"]
    if len(downs) < 2:
        return None
    tap = downs[-1]
    before = [f for f in raw.get("frames", []) if f["n"] < tap["n"]]
    return before[-1].get("state", "gone") if before else None


def verdict(suite, r):
    if "error" in r:
        return None, "ERROR " + r["error"][:100]
    if suite in ("tap", "over") and "stateAtTap" not in r:
        r["stateAtTap"] = state_at_tap(r)
    if suite == "tap":
        if r.get("stateAtTap") == "open":
            return None, f"the close did not take (state open at the tap) tgt={r.get('tapTarget')}"
        ok = bool(r.get("reopened")) and r.get("value") == "Linear" and not r.get("picks")
        return ok, f"tap@{r.get('tapAt')} hit={r.get('hit')} tgt={r.get('tapTarget')} body={r.get('bodyPeAtTap')!r} reopen={r.get('reopened')} value={r.get('value')} picks={r.get('picks')}"
    if suite == "over":
        if r.get("stateAtTap") == "open":
            return None, f"the close did not take (state open at the tap) tgt={r.get('tapTarget')}"
        hit = r.get("hit") or ""
        ok = not r.get("picks") and not hit.startswith("menu") and hit != "popper-wrapper"
        return ok, f"tap@{r.get('tapAt')} hit={hit} tgt={r.get('tapTarget')} picks={r.get('picks')} value={r.get('value')}"
    if suite == "press":
        ok = r.get("presses") == 1
        return ok, f"tap@{r.get('tapAt')} hit={r.get('hit')} tgt={r.get('tapTarget')} presses={r.get('presses')}"
    if suite == "move":
        dx = r.get("dx")
        ok = dx is not None and dx <= 0.5 and (r.get("leaveFrames") or 0) > 1
        return ok, f"leaveFrames={r.get('leaveFrames')} dx={dx} dy={r.get('dy')}"
    if suite == "lf":
        if r.get("lfAt") is None and r.get("goneAt") is None and r.get("lastPaintedAt") is None:
            return None, "the close did not take (the surface never left)"
        d = r.get("lfFrameMinusLast")
        ok = d is not None and 0 <= d <= 2
        return ok, f"lf={r.get('lfAt')}ms last={r.get('lastPaintedAt')}ms(op {r.get('lastPaintedOp')}) gone={r.get('goneAt')} frames={d} opAtLf={r.get('opAtLf')}"
    if suite == "halo":
        m, dip = r.get("maxHaloMinusPlate"), r.get("arrivalDip")
        # The site's fade must reach the plate at all, and the frost must go with it.
        faded = (r.get("endPlate") if r.get("endPlate") is not None else 1) <= 0.05
        ok = m is not None and faded and m <= 0.02 and (dip or 0) <= 0.02
        return ok, f"|halo-plate|max={m} end plate/halo={r.get('endPlate')}/{r.get('endHalo')} arrivalDip={dip}"
    return None, ""


if __name__ == "__main__":
  suite = sys.argv[1]
  for path in sys.argv[2:]:
      counts = {True: 0, False: 0, None: 0}
      for line in open(path):
          r = json.loads(line)
          ok, text = verdict(suite, r)
          counts[ok] += 1
          tag = "GREEN" if ok else ("RED" if ok is False else "----")
          print(f"{r.get('engine', '?')[:2]} {r['scheme'][:1]}{r['motion'][:2]} {r['id']:20} {tag:5} {text}")
      print(f"== {path}: {counts[True]} green, {counts[False]} red, {counts[None]} errors")
