# route13.py <rows.json>...: MEASURE-13 part H.3, RU-340: the 184 px route read per row from the `route` mark (the
# route that removes buttons): which seat the pointer rests on at the mark (the pointer log against each seat's box),
# each leaving seat's fade (its opacity through its ancestors, `eop`, from the mark to under 0.1), when each staying
# seat starts to travel (the first row it moves over 0.5 px), and the largest overlap of a staying seat's glyph box with
# a leaving seat's glyph box while that one is at 0.1 or more (ink10's quantity, on boxes).
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]
    # the fine scenario's route is its `route` mark; the coarse one opens the dock by a tap and routes once, under the
    # mark it names `route-back` (scenarios-m12/p10-seatset184-coarse.json)
    m = next((x for x in d["marks"] if x["name"] == "route"), None) or next(x for x in d["marks"] if x["name"] == "route-back")
    pre = [r for r in rows if r["t"] < m["t"]][-1]; after = [r for r in rows if r["t"] >= m["t"]][:90]
    seats = sorted({k for r in rows for k in r["el"] if k.startswith("seat#")}, key=lambda k: int(k[5:]))
    ptr = [p for p in d["ptrLog"] if p["t"] <= m["t"] and p["type"] != "pointermove" or (p["t"] <= m["t"] - 5)][-1:]  # where it rested, not a move made in the route's own instant
    on = None
    if ptr:
        px, py = ptr[0]["x"], ptr[0]["y"]
        for k in seats:
            e = pre["el"].get(k)
            if e and e.get("vb") and e["vb"][0] <= px <= e["vb"][2] and e["vb"][1] <= py <= e["vb"][3]: on = k
    eop = lambda r, k: (r["el"].get(k) or {}).get("eop", 0) or 0
    x = lambda r, k: ((r["el"].get(k) or {}).get("vb") or [None])[0]
    leaving = [k for k in seats if eop(pre, k) > 0.9 and eop(after[-1], k) < 0.1]
    staying = [k for k in seats if eop(pre, k) > 0.9 and eop(after[-1], k) > 0.9]
    fade = {k: next((round(r["t"] - m["t"], 1) for r in after if eop(r, k) < 0.1), None) for k in leaving}
    start = {k: next((round(r["t"] - m["t"], 1) for r in after if x(r, k) is not None and x(pre, k) is not None and abs(x(r, k) - x(pre, k)) > 0.5), None) for k in staying}
    worst, wat = 0.0, None
    for r in after:
        for s in staying:
            gs = (r["el"].get("glyph#" + s[5:]) or {}).get("vb")
            if not gs: continue
            for l in leaving:
                gl = (r["el"].get("glyph#" + l[5:]) or {}).get("vb")
                if not gl or eop(r, l) < 0.1: continue
                ov = max(0, min(gs[2], gl[2]) - max(gs[0], gl[0])) if min(gs[3], gl[3]) > max(gs[1], gl[1]) else 0
                if ov > worst: worst, wat = ov, (round(r["t"] - m["t"], 1), s, l, round(eop(r, l), 2))
    print(f"{f.split('/')[-2]} {f.split('/')[-1].split('.wi8')[0]}: pointer on {on}; leaving {leaving}, under 0.1 at {fade} ms; staying {staying}, first move at {start} ms; overlap at 0.1 or more {worst:.2f} px {wat or ''}")
