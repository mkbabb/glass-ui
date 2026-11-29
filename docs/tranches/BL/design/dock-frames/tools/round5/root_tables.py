"""root_tables.py: the tables round 5's section of ROOT.md gives, both engines side by side.
Each engine's every table is `tables.py <engine>` (readings/tables-<engine>.md)."""
import json, os

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "readings")
ENGINES = ("chromium", "webkit")


def load(name, *more):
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


D = {e: dict(c5=load(f"critic5-{e}.json"), c4=load(f"critic4-{e}.json", f"critic4-rerun-{e}.json"),
             r2=load(f"round2-{e}.json"), r3=load(f"round3-{e}.json"), ship=load(f"ship-{e}.json")) for e in ENGINES}


def at(m):
    a = m.get("faceAt") or max((m.get(k) or {} for k in ("sMax", "sMin", "seal")), key=lambda x: x.get("max") or 0)
    return a.get("frame", -1) + 1, a.get("dt"), a.get("prevDt")


def picks(e):
    """(label, morph kind, tree -> list of morph records) for the load table."""
    d = D[e]
    out = []
    for kind in ("open", "close"):
        out.append(("`cpu`", kind, lambda t, d=d, k=kind: [m[k] for m in d["r2"].get(t, {}).get("cpu", {}).get("morphs", []) if m.get(k)]))
    for way, lab in (("arm", "`long`: 80 ms in the arming task"), ("second", "`long`: 80 ms in the second frame")):
        for kind in ("open", "close"):
            out.append((lab, kind, lambda t, d=d, w=way, k=kind: [m[k] for m in d["r2"].get(t, {}).get("long", {}).get("morphs", {}).get(w, []) if m.get(k)]))
    for cell, lab in (("mid", "`mid`: 80 ms in the fourth frame"), ("middrop", "`middrop`: the same, 20 ms more in the second")):
        for kind in ("open", "close"):
            out.append((lab, kind, lambda t, d=d, c=cell, k=kind: [m[k] for m in d["c4"].get(t, {}).get(c, {}).get("morphs", []) if m.get(k)]))
    for way, wl in (("arm", "arming task"), ("first", "first frame")):
        for plab, pk in (("fresh page", lambda x: not x["load"]), ("20 ms after a stretch", lambda x: x["load"] and x["gap"] == 20), ("400 ms after", lambda x: x["load"] and x["gap"] == 400)):
            out.append((f"`quarter`: 80 ms in the {wl}, {plab}", "close", lambda t, d=d, w=way, p=pk: [x["close"] for x in d["c5"].get(t, {}).get("quarter", []) if x["way"] == w and p(x) and x.get("close")]))
    names = {"arm": "arming task", "first": "first frame", "second": "second frame"}
    for way in ("arm", "first", "second"):
        for kind in ("open", "close"):
            out.append((f"`stale`: 80 ms in the {names[way]}, fresh page and after a stretch", kind, lambda t, d=d, w=way, k=kind: [x[k] for x in (d["c4"].get(t, {}).get("stale", {}).get("fresh", []) + d["c4"].get(t, {}).get("stale", {}).get("stale", [])) if x["way"] == w and x.get(k)]))
    return out


def cell(ms):
    if not ms:
        return "–"
    return f"{rng([m['face'] for m in ms])} ({rng([m['first3']['plate'] for m in ms])})"


def load_table():
    print("| cell | morph | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |")
    print("| --- | --- | --- | --- | --- | --- |")
    rows = {}
    for e in ENGINES:
        for lab, kind, f in picks(e):
            rows.setdefault((lab, kind), {})[e] = (cell(f("r5-base")), cell(f("r5-cure")))
    for (lab, kind), v in rows.items():
        c = v.get("chromium", ("–", "–")); w = v.get("webkit", ("–", "–"))
        print(f"| {lab} | {kind} | {c[0]} | {c[1]} | {w[0]} | {w[1]} |")
    print()
    print("Over 0.4 on this patch (the step; the frame it was read in, that frame's interval and, where the reader kept it, the one before):\n")
    for e in ENGINES:
        seen = []
        for lab, kind, f in picks(e):
            hits = [f"{m['face']:g} (frame {at(m)[0]}: {at(m)[1]} ms" + (f", after {at(m)[2]} ms)" if at(m)[2] is not None else ")") for m in f("r5-cure") if (m.get("face") or 0) > 0.4]
            if hits:
                seen.append(f"{lab.split(':')[0]} {kind}: " + ", ".join(hits))
        print(f"- {e.capitalize() if e == 'chromium' else 'WebKit'}: " + ("; ".join(seen) if seen else "none") + ".")
    print()


def steady_table():
    print("| frame callback busy for | engine | median frame (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | past v11.1.1's latest (page's frames) | the same, less v11.1.1's 16.7 ms first step |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    names = {31: "31 ms", 20: "20 ms", 14: "14 ms", 10: "10 ms", 0: "nothing"}
    for busy in (31, 20, 14, 10, 0):
        for e in ENGINES:
            def lands(t):
                st = D[e]["r3"].get(t, {}).get("steady")
                if not st:
                    return [], []
                if busy == 0:
                    u = st["unloaded"]
                    return [u[k]["plateWithinHalfPxMs"] for k in ("open", "close")], [u[k]["medianFrameMs"] for k in ("open", "close")]
                ms = [m for m in st["morphs"] if m["busyMs"] == busy]
                return [m[k]["plateWithinHalfPxMs"] for m in ms for k in ("open", "close") if m[k]], [m[k]["medianFrameMs"] for m in ms for k in ("open", "close") if m[k]]
            b, _ = lands("r5-base"); c, fr = lands("r5-cure")
            if not b or not c:
                continue
            med = sorted(fr)[len(fr) // 2]
            late = (max(c) - max(b)) / med
            print(f"| {names[busy]} | {'Chromium' if e == 'chromium' else 'WebKit'} | {rng(fr, 0)} | {rng(b, 0)} | {rng(c, 0)} | {late:.1f} | {(max(c) - max(b) - 16.7) / med:.1f} |")
    print()


def exit_table():
    print("| engine | tree | Dialog, 180 ms | Sheet, 250 ms | Dialog, reduced motion | Sheet, reduced motion (200 ms) | one 80 ms frame: Dialog / Sheet |")
    print("| --- | --- | --- | --- | --- | --- | --- |")
    lab = {"r5-base": "v11.1.1", "r5-cure": "this patch", "r5-ship": "the shipping stack"}
    for e in ENGINES:
        for t in ("r5-base", "r5-cure", "r5-ship"):
            src = D[e]["ship"] if t == "r5-ship" else D[e]["r3"]
            cells = src.get(t, {})
            def gone(cell, which, clock, bound=False):
                runs = [x for x in (cells.get(cell, {}).get("runs") or []) if x.get("which") == which]
                g = [x.get("dialogGoneMs") for x in runs if x.get("dialogGoneMs") is not None]
                fr = [x.get("medianFrameMs") for x in runs if x.get("medianFrameMs")]
                if not g:
                    return "–"
                med = sorted(fr)[len(fr) // 2] if fr else None
                if bound:
                    # the capped clock on that page: on frames slower than 30 Hz each covers 33 ms,
                    # so the run takes ceil(clock / 33) frames and its last comes that many less one
                    # of the page's frames after its first; on a fast page a lone 80 ms frame adds
                    # what it overran past 33 ms
                    cap = 1000 / 30
                    if med and med > cap:
                        n = -(-clock // cap)
                        return f"{n:.0f} frames: the first + {(n - 1) * med:.0f}"
                    return f"{clock + 80 - cap:.0f}"
                return rng(g, 0)
            if not cells:
                continue
            if t == "r5-cure":
                b = lambda c, w, k: gone(c, w, k, True)
                print(f"| {'Chromium' if e == 'chromium' else 'WebKit'} | the capped clock on that page | {b('exit', 'dialog', 180)} | {b('exit', 'sheet', 250)} | {b('exitreduced', 'dialog', 180)} | {b('exitreduced', 'sheet', 200)} | {b('exitlong', 'dialog', 180)} / {b('exitlong', 'sheet', 250)} |")
            print(f"| {'Chromium' if e == 'chromium' else 'WebKit'} | {lab[t]} | {gone('exit', 'dialog', 180)} | {gone('exit', 'sheet', 250)} | {gone('exitreduced', 'dialog', 180)} | {gone('exitreduced', 'sheet', 200)} | {gone('exitlong', 'dialog', 180)} / {gone('exitlong', 'sheet', 250)} |")
    print()


def exit_steps_table():
    print("| cell | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |")
    print("| --- | --- | --- | --- | --- |")
    rows = []
    for way, wl in (("task", "an 80 ms close task"), ("first", "its first frame held 80 ms")):
        for plab, pk in (("fresh page", lambda x: not x["load"]), ("20 ms after the stretch", lambda x: x["load"] and x["gap"] == 20), ("400 ms after", lambda x: x["load"] and x["gap"] == 400)):
            rows.append((f"`quarterexit`, Sheet, {wl}, {plab} (px)", lambda e, t, w=way, p=pk: rng([x["sheetStepPx"] for x in D[e]["c5"].get(t, {}).get("quarterexit", []) if x["way"] == w and p(x)], 1)))
    for which, key, unit in (("dialog", "largest", "opacity"), ("sheet", "largestPx", "px")):
        for when in ("fresh", "stale"):
            rows.append((f"`stalexit`, {'Dialog' if which == 'dialog' else 'Sheet'}, second frame held 80 ms, {'fresh page' if when == 'fresh' else 'after a slow stretch and 1 s of rest'} ({unit})",
                         lambda e, t, w=which, k=key, n=when: rng([x[k] for x in (D[e]["c4"].get(t, {}).get("stalexit", {}).get(n) or []) if x["which"] == w], 3 if k == "largest" else 1)))
    for lab, f in rows:
        print(f"| {lab} | {f('chromium', 'r5-base')} | {f('chromium', 'r5-cure')} | {f('webkit', 'r5-base')} | {f('webkit', 'r5-cure')} |")
    print()


if __name__ == "__main__":
    import sys
    which = sys.argv[1:] or ["load", "exitsteps", "steady", "exits"]
    for w in which:
        {"load": load_table, "exitsteps": exit_steps_table, "steady": steady_table, "exits": exit_table}[w]()
