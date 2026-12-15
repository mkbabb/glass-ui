# h4read12.py <engine>: MEASURE-12 part H.4, the readers of the diag-carrier log banked with the rows (m12/probe12.mjs):
#   aim  RU-286 (M11): per aim of p3-seat-long-coarse (rows/m12-h4-aim.<engine>/take*/): from, to, d, the velocity before
#        and after legFloor; from the written offset per frame (the `write` log's `scroll`), the time from the aim to its
#        first crossing of `to` and to its landing (within 0.5 px of `to` and staying), beside the dock spring's own
#        first-crossing time for that d and v (the floor's event).
#   rev  RU-275: per reversal cell (rows/m12-h4-rev.<engine>/), the writes around the reversal mark: each region's
#        written translate against the plate edge it rides (persistent and layers by the start edge, persistent-end by
#        the end edge), and each placed leaving face's translate; the largest disagreement in the reversal's first rows.
#   dip  RU-276: p3-seatset-rm's dips (the seats each dip holds) beside the rows' ink overlap row (ink10's reading).
import glob, gzip, json, math, os, sys
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); E = sys.argv[1]; R = os.path.join(H, "..", "rows")
def load(f):
    raw = open(f, "rb").read(); return json.loads(gzip.decompress(raw) if f.endswith(".gz") else raw)
OMEGA = 2 * math.pi / 0.3; ZETA = 0.88; WD = OMEGA * math.sqrt(1 - ZETA * ZETA)
def step(x, v, dt):
    e = math.exp(-ZETA * OMEGA * dt); c = math.cos(WD * dt); s = math.sin(WD * dt); B = (v + ZETA * OMEGA * x) / WD
    return e * (x * c + B * s), e * (-ZETA * OMEGA * (x * c + B * s) + (-x * WD * s + B * WD * c))
def cross_time(d, v):
    x, vv, t = d, v, 0.0
    while t < 1.0:
        nx, vv = step(x, vv, 0.001); t += 0.001
        if nx * d <= 0: return t * 1000
        x = nx
    return None
print("== aim (RU-286)")
for f in sorted(glob.glob(os.path.join(R, f"m12-h4-aim.{E}", "take*", "*.rows.json*"))):
    d = load(f); log = d.get("h12") or []; t0 = d.get("h12t0") or 0
    marks = {m["name"]: m["t"] + t0 for m in d.get("marks", [])}
    aims = [e for e in log if e["k"] == "aim"]
    writes = [e for e in log if e["k"] == "write" and e.get("scroll") is not None]
    print(f"  {f.split('/')[-2]}: marks {', '.join(f'{k}@{v - t0:.0f}' for k, v in marks.items())}")
    for i, a in enumerate(aims):
        nxt = aims[i + 1]["t"] if i + 1 < len(aims) else float("inf")
        ws = [w for w in writes if a["t"] <= w["t"] < nxt]
        cross = next((w["t"] - a["t"] for w in ws if (w["scroll"] - a["to"]) * (a["from"] - a["to"]) <= 0), None)
        land = None
        for j, w in enumerate(ws):
            if abs(w["scroll"] - a["to"]) <= 0.5 and all(abs(x["scroll"] - a["to"]) <= 0.5 for x in ws[j:]): land = w["t"] - a["t"]; break
        spring = cross_time(a["d"], a["v1"]) if a["d"] else None
        cut = nxt != float("inf") and nxt - a["t"]
        print(f"    aim at {a['t'] - t0:.0f} ms: from {a['from']:.1f} to {a['to']:.1f} (d {a['d']:.1f}), v {a['v0']:.0f} -> {a['v1']:.0f} after the floor; written offset first crosses `to` {None if cross is None else round(cross, 1)} ms after, lands within 0.5 px {None if land is None else round(land, 1)} ms after; the spring's own first crossing for this d and v {None if spring is None else round(spring, 1)} ms{'' if not cut else f'; the next aim {cut:.0f} ms after'}")
print("== rev (RU-275)")
REVDIR = os.environ.get("REVDIR", f"m12-b3-rev.{E}")
for f in sorted(glob.glob(os.path.join(R, REVDIR, "*.rows.json*"))):
    d = load(f); log = d.get("h12") or []; t0 = d.get("h12t0") or 0
    mk = next((m for m in d.get("marks", []) if m["name"].startswith(("reverse", "return"))), None)
    if not mk: print(f"  {os.path.basename(f).split('.')[0]}: no reversal mark ({[m['name'] for m in d.get('marks', [])]})"); continue
    tm = mk["t"] + t0
    ws = [e for e in log if e["k"] == "write" and tm - 20 <= e["t"] <= tm + 60]
    rows = []
    for w in ws:
        el, er = w["edge"][0], w["edge"][1]
        dis = []
        for key, tx, ty, fresh in w["regions"]:
            ride = er if key == "persistent-end" else el
            dis.append(f"{key} {tx - ride:+.2f}")
        faces = ", ".join(f"{r}:{t}" for r, t in w["faces"])
        ret = ", ".join(f"{r[0]} q {r[1]:+.2f} (written {r[3] or 'none'})" for r in w.get("ret", []))
        stay = ", ".join(f"{c}: {t or 'none'}" for c, t in w.get("stay", []))
        rows.append(f"{w['t'] - tm:+.1f} ms: edge l {el:+.2f} r {er:+.2f}; region - edge: {'; '.join(dis)}; leaving {faces or 'none'}; returned {ret or 'none'}; entering {stay or 'none'}")
    print(f"  {os.path.basename(f).split('.')[0]} ({mk['name']} at {mk['t']:.0f} ms):")
    for r in rows[:6]: print("    " + r)
print("== dip (RU-276)")
for f in sorted(glob.glob(os.path.join(R, f"m12-h4-dip.{E}", "*.rows.json*"))):
    d = load(f); log = d.get("h12") or []; t0 = d.get("h12t0") or 0
    for e in log:
        if e["k"] == "dip": print(f"  dip at {e['t'] - t0:.0f} ms holds {e['seats']}")
    syncs = [e for e in log if e["k"] == "sync" and e["reason"] in ("content", "ro")]
    print(f"  {len(syncs)} content/ro syncs; marks {[(m['name'], round(m['t'])) for m in d.get('marks', [])]}")
