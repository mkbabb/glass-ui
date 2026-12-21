# turn14.py <rows.json[.gz]>...: MEASURE-14 part H.2, the swap's turn clause (1) by path (RU-404 as amended M13-7). For
# each pointerup the page stamped (m14/probe14.mjs's `upraf` in the rows' h12 log: the pointerup's own time and the time
# of the first requestAnimationFrame callback asked in its task), the new target's write is the first `dock:write` mark
# after the first `dock:read` that follows the pointerup (h12perf, the diag build's marks, on the page's clock). The take
# is on path when that write lands before that first frame callback. Each take printed with the write's ms after the
# pointerup and the callback's; a pointerup with no read after it before the next pointer event is printed "no write".
import gzip, json, sys, os
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
allok, n = True, 0
for f in sys.argv[1:]:
    d = load(f); ups = [x for x in (d.get("h12") or []) if isinstance(x, dict) and x.get("k") == "upraf"]
    marks = d.get("h12perf") or []
    if not ups: print(f"{f}: no pointerup stamps (not probe14's rows)"); continue
    name = os.path.basename(f).split(".wi8")[0]; eng = "webkit" if ".webkit." in f else "chromium"; take = os.path.basename(os.path.dirname(f))
    res = []
    for i, u in enumerate(ups):
        nxt = ups[i + 1]["up"] if i + 1 < len(ups) else float("inf")
        rd = next((m for m in marks if m["n"] == "dock:read" and m["t"] >= u["up"] and m["t"] < nxt), None)
        if not rd: continue
        wr = next((m for m in marks if m["n"] == "dock:write" and m["t"] >= rd["t"]), None)
        if not wr: continue
        ok = wr["t"] < u["raf"]; n += 1; allok &= ok
        res.append(f"up@{u['up']:.0f}: {rd['d'].get('reason') if rd.get('d') else '?'} read +{rd['t'] - u['up']:.1f}, write +{wr['t'] - u['up']:.1f}, first frame callback +{u['raf'] - u['up']:.1f} -> {'on path' if ok else 'LATE (after the frame)'}")
    print(f"{take} {eng} {name}: " + ("; ".join(res) or "no write after any pointerup"))
print(f"{n} writes read; " + ("every take on path" if allok else "a take late"))
