# g4dest13.py <rows.json[.gz]>...: MEASURE-13 part H.1, RU-351 (G-4's rest in a scrolling run gains its destination).
# At the rest after each mark (the last row before the next mark), the run's offset against its destination: the
# current seat's centre at the port's centre where the range reaches it, flush at an end otherwise (the offset clamped
# to 0 and the range); bound 0.5 px. The port is the run's box (`full`), its offset `full.sl[0]`; the current seat is
# the one seat whose own background is painted (`sl` absent in a row is offset 0: the sampler leaves it out) (the run's current fill under the twin of the mark), else the seat the
# run's mark lies on; the range is the last seat's far edge plus the port's reserve (the first seat's distance from the
# port's start at offset 0) less the port's far edge. Plants: g4-scroll and ru293-g4all (every centring path out), which
# the twelfth read as passing (the run resting at 0 px where the tip rests at 50) without the destination.
import gzip, json, sys
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
def alpha(c):
    if not c or c == "transparent": return 0.0
    if "/" in c: return float(c.rsplit("/", 1)[1].strip(" )") or 1)
    if c.startswith("rgba"): return float(c.rstrip(")").split(",")[-1])
    return 1.0
bad_all = 0
for f in sys.argv[1:]:
    d = load(f); rows = d["rows"]; marks = d["marks"]; out = []
    for j, m in enumerate(marks):
        t1 = marks[j + 1]["t"] if j + 1 < len(marks) else float("inf")
        seg = [r for r in rows if m["t"] <= r["t"] < t1]
        if not seg: continue
        r = seg[-1]; F = r["el"].get("full")
        if not F: out.append(f"{m['name']}: no port in the rows"); continue
        SL = lambda x: ((x["el"].get("full") or {}).get("sl") or [0, 0])[0]  # the sampler leaves `sl` out at offset 0
        sl = SL(r)
        tail = [x for x in seg if x["t"] >= seg[-1]["t"] - 60 and x["el"].get("full")]
        if len(tail) < 3 or max(abs(SL(x) - sl) for x in tail) > 0.5: out.append(f"{m['name']}: not at rest when the next mark comes (printed)"); continue
        seats = sorted(((int(k.split("#")[1]), e) for k, e in r["el"].items() if k.startswith("seat#") and e and e.get("w")), key=lambda x: x[0])
        if not seats: continue
        filled = [k for k, e in seats if alpha(e.get("c:background-color")) > 0.02]
        mk = r["el"].get("mark")
        cur = filled[0] if len(filled) == 1 else (min(seats, key=lambda s: abs((s[1]["x"] + s[1]["w"] / 2) - (mk["x"] + mk["w"] / 2)))[0] if mk and mk.get("w") else None)
        if cur is None: out.append(f"{m['name']}: no current seat read"); continue
        e = dict(seats)[cur]
        reserve = (seats[0][1]["x"] + sl) - F["x"]
        rng = (seats[-1][1]["x"] + seats[-1][1]["w"] + sl) + reserve - (F["x"] + F["w"])
        want = (e["x"] + sl + e["w"] / 2) - (F["x"] + F["w"] / 2)
        dest = min(max(want, 0), rng)
        off = abs(sl - dest); ok = off <= 0.5; bad_all += not ok
        out.append(f"{m['name']}: seat {cur} current, offset {sl} against its destination {dest:.1f} ({'centred' if 0 < want < rng else 'flush'}; range {rng:.1f}) -> {'pass' if ok else 'FAIL by %.1f px' % off}")
    print(f"{f.split('/')[-1].split('.')[0]} [{f.split('/')[-2]}] {f.split('.wi8.')[1].split('.')[0]}: " + "; ".join(out))
print(f"{bad_all} rest(s) off their destination")
