"""sum2.py <suite> <log.jsonl>...: round 2's verdicts, one line per cell, then a count per log.

Round 1's (../sum.py) for tap, over, press, move and halo, and for:
kbd      a key pressed at the trigger 60, 130 or 180 ms after Escape reopens the surface,
         the value holds and nothing is picked
kbdpick  a pick by Enter or Space picks once and the surface does not open again
lf       leave-finished lands in the frame after the content's last painted frame, or one
         or two frames later when every frame between paints nothing (opacity 0.005 or
         less, or no pixel on screen): the exit's own last frames (a fade's 0, a slide's
         edge). A longer run of unpainted frames (a spring ringing out of sight) is red.
focus    (edge) the page is hidden while the modal popover is open, and shown from the
         close's first frame
inner    (edge) a Select opened from the modal popover's plate is not hidden and takes focus
"""
import json
import sys

sys.path.insert(0, "..")
from sum import verdict as v1  # noqa: E402


def lf(r):
    if r.get("lfAt") is None and r.get("goneAt") is None and r.get("lastPaintedAt") is None:
        return None, "the close did not take"
    d, any_ = r.get("lfFrameMinusLast"), r.get("lfFrameMinusLastAny")
    raw = (r.get("raw") or {}).get("frames", [])
    ok = False
    if d == 1:
        ok = True
    elif d in (2, 3):
        lfn = next((i["n"] for i in r["raw"]["inputs"] if i["kind"] == "leave-finished"), None)
        mid = [f for f in raw if lfn is not None and lfn - d < f["n"] < lfn]
        blank = lambda f: f.get("op") is None or f["op"] <= 0.005 or not f.get("vis")
        ok = len(mid) == d - 1 and all(blank(f) for f in mid)
    elif d is None and r.get("lastPaintedAt") is None:
        ok = any_ == 1  # motion off: the last painted frame is the open one
    return ok, f"lf={r.get('lfAt')}ms last={r.get('lastPaintedAt')}ms(op {r.get('lastPaintedOp')}) gone={r.get('goneAt')} frames={d} any={any_} opAtLf={r.get('opAtLf')}"


def verdict(suite, r):
    if "error" in r:
        return None, "ERROR " + r["error"][:100]
    if suite == "kbd":
        ok = r.get("reopened") and r.get("value") == "Linear" and not r.get("picks")
        return ok, f"key@{r.get('keyAt')} state={r.get('stateAtKey')} focusLeaving={r.get('focusLeaving')} inert={r.get('inertLeaving')} reopen={r.get('reopened')} focusReopen={r.get('focusReopen')} value={r.get('value')} picks={r.get('picks')}"
    if suite == "kbdpick":
        once = r.get("value") == "Ease In" if r["s"] == "select" else r.get("picks") == ["Ease In"]
        ok = once and not r.get("reopenedAny") and r.get("after") != "open"
        return ok, f"value={r.get('value')} picks={r.get('picks')} reopened={r.get('reopenedAny')} after={r.get('after')} focus={r.get('focus')}"
    if suite == "lf":
        return lf(r)
    if suite == "edge":
        e = r.get("edge")
        if e == "focus":
            ok = r.get("pageHidden") and not r.get("pageHiddenAfterClose") and r.get("ahOffFrame") is not None and r["ahOffFrame"] <= 1 and r.get("focusAfterClose") == "trigger"
            return ok, f"hidden open={r.get('pageHidden')} after={r.get('pageHiddenAfterClose')} offFrame={r.get('ahOffFrame')} tabs={r.get('tabsInside')} script={r.get('scriptFocusHeld')} focusAfter={r.get('focusAfterClose')}"
        if e == "inner":
            ok = not r.get("listHidden") and r.get("focusInList") and r.get("pageHidden") and r.get("innerValue") == "Tier" and not r.get("pageHiddenAfter") and not r.get("anyHiddenAfter")
            return ok, f"list hidden={r.get('listHidden')} focus={r.get('focusInList')} page={r.get('pageHidden')} pick={r.get('innerValue')} after={r.get('pageHiddenAfter')} left={r.get('anyHiddenAfter')}"
        return None, json.dumps({k: r[k] for k in r if k not in ("raw", "q", "engine", "scheme", "motion", "id", "s", "device", "edge", "errors")})[:220]
    return v1(suite, r)


if __name__ == "__main__":
    suite = sys.argv[1]
    for path in sys.argv[2:]:
        counts = {True: 0, False: 0, None: 0}
        for line in open(path):
            r = json.loads(line)
            ok, text = verdict(suite, r)
            ok = None if ok is None else bool(ok)
            counts[ok] += 1
            tag = "GREEN" if ok else ("RED" if ok is False else "----")
            print(f"{r.get('engine', '?')[:2]} {r['scheme'][:1]}{r['motion'][:2]} {r['id']:22} {tag:5} {text}")
        print(f"== {path}: {counts[True]} green, {counts[False]} red, {counts[None]} unread")
