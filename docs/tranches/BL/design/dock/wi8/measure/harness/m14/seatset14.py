# seatset14.py <rows.json[.gz]>...: MEASURE-14 part H.2, the seat-set first row restated for the hold route (RU-387 as
# amended M13-4). On a route that removes seats painting inside the kept seats' new box (the `route`/`route-back` mark,
# else `remove`), read per row from the mark (m13/route13.py's quantities: each leaving seat's opacity through its
# ancestors `eop`, each staying seat's first move over 0.5 px, the plate's first change over 0.05 px):
#   (b)  the leaving fade shows within two row intervals of the mark (RU-19 (b));
#   hold the glass's and the kept seats' first move within two row intervals of the last leaving icon under 0.1;
#   ceil the last leaving icon under 0.1, and the glass's first move, no later than the exchange window's own 0.1 crossing
#        on the dock's clock (u, from 1, on springPreset("dock")'s spring, read from the source; w(f) < 0.1 once
#        f > 0.495) plus two row intervals of that engine (M13-4's absolute ceiling).
# The row interval is the take's median. Printed per take with each time; RED on any clause.
import gzip, json, sys, math, re, statistics, os
src = open("/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/src/composables/motion/spring/springPresets.ts").read()
m = re.search(r'name: "dock",\s*response: ([\d.]+),\s*dampingFraction: ([\d.]+)', src); RESP, ZETA = float(m[1]), float(m[2])
OM = 2 * math.pi / RESP; WD = OM * math.sqrt(1 - ZETA * ZETA)
def u(t): return math.exp(-ZETA * OM * t) * (math.cos(WD * t) + ZETA * OM / WD * math.sin(WD * t))
T01 = next(k / 10 for k in range(1, 20000) if u(k / 10000) < 1 - 0.55 * 0.9)  # ms at which f = 1 - u passes 0.495 (w(f) = 1 - f/0.55 under 0.1)
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
allok = True
print(f"the dock's spring: response {RESP}, damping {ZETA}; the exchange window's 0.1 crossing at {T01:.1f} ms on its clock")
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]
    mk = next((x for x in d["marks"] if x["name"] == "route"), None) or next((x for x in d["marks"] if x["name"] == "route-back"), None) or next((x for x in d["marks"] if x["name"] == "remove"), None)
    if not mk: print(f"{f}: no route mark"); continue
    pre = [r for r in rows if r["t"] < mk["t"]][-1]; after = [r for r in rows if r["t"] >= mk["t"]][:90]
    iv = statistics.median([b["t"] - a["t"] for a, b in zip(rows, rows[1:]) if b["t"] > a["t"]])
    seats = sorted({k for r in rows for k in r["el"] if k.startswith("seat#")}, key=lambda k: int(k[5:]))
    eop = lambda r, k: (r["el"].get(k) or {}).get("eop", 0) or 0
    x = lambda r, k: ((r["el"].get(k) or {}).get("vb") or [None])[0]
    leaving = [k for k in seats if eop(pre, k) > 0.9 and eop(after[-1], k) < 0.1]
    staying = [k for k in seats if eop(pre, k) > 0.9 and eop(after[-1], k) > 0.9]
    rel = lambda r: r["t"] - mk["t"]
    fade0 = next((rel(r) for r in after if any(eop(r, k) < eop(pre, k) - 0.01 for k in leaving)), None)
    last01 = max([next((rel(r) for r in after if eop(r, k) < 0.1), math.inf) for k in leaving] or [None])
    kept = min([next((rel(r) for r in after if x(r, k) is not None and x(pre, k) is not None and abs(x(r, k) - x(pre, k)) > 0.5), math.inf) for k in staying] or [math.inf])
    pl = lambda r: r["el"].get("plate") or {}
    glass = next((rel(r) for r in after if abs((pl(r).get("x") or 0) - (pl(pre).get("x") or 0)) > 0.05 or abs((pl(r).get("w") or 0) - (pl(pre).get("w") or 0)) > 0.05), math.inf)
    ceil = T01 + 2 * iv
    # the hold route: a leaving seat painted (at the mark) inside the kept seats' new box (the plate at rest after the
    # route); on any other route RU-387 leaves judge13's 34 ms first row standing
    end = pl(after[-1]); px0, px1 = (end.get("x") or 0), (end.get("x") or 0) + (end.get("w") or 0)
    inside = [k for k in leaving if (pre["el"].get(k) or {}).get("vb") and pre["el"][k].get("vis") and min(pre["el"][k]["vb"][2], px1) - max(pre["el"][k]["vb"][0], px0) > 1]
    if not inside:
        first = min(glass, kept)
        ok = math.isfinite(first) and first <= 34.5
        allok &= ok
        eng = "webkit" if ".webkit." in f else "chromium"
        print(f"{os.path.basename(os.path.dirname(f))}/{os.path.basename(f).split('.wi8')[0]} {eng} ({mk['name']}): no leaving seat paints inside the kept seats' new box, so the 34 ms first row stands: first move {first:.1f} ms -> {'GREEN' if ok else 'RED'}")
        continue
    v = []
    if not leaving: v.append("no leaving seat read")
    if fade0 is None or fade0 > 2 * iv + 0.5: v.append(f"the fade shows at {fade0} ms (bound {2 * iv:.1f})")
    if last01 is not None and math.isfinite(last01):
        for nm, t in (("glass", glass), ("kept seats", kept)):
            if math.isfinite(t) and abs(t - last01) > 2 * iv + 0.5: v.append(f"{nm} first move {t:.1f} ms, {t - last01:+.1f} from the last leaving icon under 0.1 (bound two rows, {2 * iv:.1f})")
        if last01 > ceil + 0.5: v.append(f"the last leaving icon under 0.1 at {last01:.1f} ms over the ceiling {ceil:.1f}")
    if math.isfinite(glass) and glass > ceil + 0.5: v.append(f"the glass's first move {glass:.1f} ms over the ceiling {ceil:.1f}")
    allok &= not v
    eng = "webkit" if ".webkit." in f else "chromium"
    print(f"{os.path.basename(os.path.dirname(f))}/{os.path.basename(f).split('.wi8')[0]} {eng} ({mk['name']}, row {iv:.1f} ms): leaving {leaving} fade shows {fade0} ms, last under 0.1 {last01} ms; glass first move {glass} ms, kept seats {kept} ms; ceiling {ceil:.1f} ms -> {'GREEN' if not v else 'RED: ' + '; '.join(v)}")
print("every take within RU-387's clause" if allok else "a take over RU-387's clause")
