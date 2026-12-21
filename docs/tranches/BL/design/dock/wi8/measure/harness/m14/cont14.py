# cont14.py [--min-travel PX] <file>...: MEASURE-14 part H.2, B's continuity clause (RU-384 as amended M13-1; RU-385 as
# amended M13-3; the ready list's in-row line): no row's step of a plate edge exceeds twice the larger of that edge's steps
# in the rows either side, plus 0.5 px. Rows are the painted frames (`src: "frame"`, not stale) of each q29frames record
# (owner13's and its m14 copy's JSON), or of any JSON whose records carry `rows` with `plate: [l, r]` (the gregg cells of
# m14/rails14.mjs). A record whose plate travels less than --min-travel (default 2 px) is printed "no travel". Per record
# and edge: the worst row as a fraction of its bound, and its step and neighbours; the record is GREEN when every row of
# both edges is within (fraction 1 or less).
import gzip, json, sys, os
args = sys.argv[1:]; MIN = 2.0
if "--min-travel" in args: i = args.index("--min-travel"); MIN = float(args[i + 1]); del args[i:i + 2]
def load(f): return json.load(gzip.open(f) if f.endswith(".gz") else open(f))
def recs(d):
    if isinstance(d, list): return [x for x in d if isinstance(x, dict) and x.get("rows")]
    if isinstance(d, dict):
        for k in ("cells", "records", "meta", "frames", "rows"):
            if isinstance(d.get(k), list): return [x for x in d[k] if isinstance(x, dict) and x.get("rows")]
    return []
def judge(rows):
    fr = [r for r in rows if r.get("src", "frame") == "frame" and not r.get("stale") and r.get("plate")]
    out = {}
    for e, name in ((0, "start"), (1, "end")):
        xs = [r["plate"][e] for r in fr]
        if len(xs) < 3 or max(xs) - min(xs) < MIN: out[name] = None; continue
        st = [xs[i] - xs[i - 1] for i in range(1, len(xs))]
        worst = (0, None)
        for i in range(len(st)):
            nb = [abs(st[j]) for j in (i - 1, i + 1) if 0 <= j < len(st)]
            bound = 2 * max(nb or [0]) + 0.5
            q = abs(st[i]) / bound
            if q > worst[0]: worst = (q, i, st[i], [st[j] if 0 <= j < len(st) else None for j in (i - 1, i + 1)], fr[i + 1].get("t"))
        out[name] = worst
    return out, len(fr)
allok, nrec = True, 0
for f in args:
    try: d = load(f)
    except Exception as e: print(f"{f}: unreadable ({e})"); continue
    for r in recs(d):
        res, n = judge(r["rows"]); nrec += 1
        lab = " ".join(str(r.get(k)) for k in ("row", "cell", "scheme", "phase", "w", "how", "branch", "label") if r.get(k) is not None)
        parts = []; ok = True
        for name, w in res.items():
            if w is None: parts.append(f"{name} no travel"); continue
            q, i, s, nb, t = w
            if i is None: parts.append(f"{name} no step"); continue
            ok &= q <= 1
            parts.append(f"{name} worst {q:.2f} of its bound (step {s:+.2f} px at {t} ms, neighbours {', '.join('-' if x is None else f'{x:+.2f}' for x in nb)})")
        allok &= ok
        print(f"{os.path.basename(os.path.dirname(f))}/{os.path.basename(f)} | {lab} | {n} painted rows | {'; '.join(parts)} -> {'GREEN' if ok else 'RED'}")
print(f"{nrec} records read; " + ("every record within the clause" if allok else "a record over the clause") if nrec else "NOT READ: no record with rows")
