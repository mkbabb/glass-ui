# cont15.py [--quiet] [--reduced] [--reduced-ms N] [--branch 0|1] <file>...  |  cont15.py --pair: the fifteenth pass, H.2 (RU-434 as
# amended M14-1), the successor of m14/cont14.py. On an open or a fold that is not reversed, a row of a record is RED when
# any of these holds, for each edge of the glass and each icon, word and always-shown seat painted at 0.1 or more:
#   (a) a jump: its step is over twice the larger neighbouring step plus 0.5 px, and over the clock's share of the row's
#       own time, times the travel, plus 0.5 px;
#   (b) a jump over several rows: its step, whatever its neighbours do, is over the clock's share of the row's time plus
#       one row interval, times the travel, plus 0.5 px;
#   (c) a wrong way: it goes back from the furthest place it has reached by more than 0.5 px (the spring's own overshoot
#       of the end, 1.15 times the preset's, is left out);
#   (d) a held thing: its travel is under 2 px and it leaves its first place by more than 0.5 px.
# travel is the track's own first-to-last painted distance. The clock's share of a time is the largest part of a travel the
# act's clock covers in it: 1.15 times the dock spring's (m13/judge13.mjs's anyBound: springPreset("dock") from the source,
# a row held to 33 ms as the dock's own frameStep holds it), and under Reduce Motion the same figure from the reduced
# clock's length and curve (readExitClock("dock", true): the record's `reducedMs`, else --reduced-ms, 0.43 s x 0.293 = 126, on --exit-curve).
# Records: any JSON (or .gz) whose records carry `rows` ({t, plate: [l, r] or [l, t, r, b], els?: {name: [l, t, r, b,
# opacity]}, edges?: {name: value} for a second plate, src?, stale?}); `reduced: true` (or --reduced for all) picks the reduced clock. An element is read by its centre on each axis, over
# each unbroken stretch in which it paints. One line per record; every RED track is named with its clause. `--pair` is the
# 66.6 + 33.3 px plant on an icon, on both clocks, in frames of 8, 16 and 33 ms with the first of up to 50.
import gzip, json, math, os, re, sys
A = sys.argv[1:]
def opt(n, d):
    if n in A: i = A.index(n); v = A[i + 1]; del A[i:i + 2]; return v
    return d
RMS = float(opt("--reduced-ms", 126)); BR = opt("--branch", None); RED_ALL = "--reduced" in A; QUIET = "--quiet" in A; PAIR = "--pair" in A
A = [x for x in A if not x.startswith("--")]
W = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"
m = re.search(r'name: "dock",\s*response: ([\d.]+),\s*dampingFraction: ([\d.]+)', open(W + "/src/composables/motion/spring/springPresets.ts").read())
R, Z = float(m[1]), float(m[2]); W0 = 2 * math.pi / R; WD = W0 * math.sqrt(1 - Z * Z)
prog = lambda t: 1 - math.exp(-Z * W0 * t) * (math.cos(WD * t) + Z * W0 / WD * math.sin(WD * t)) if t > 0 else 0.0
c = re.search(r"--exit-curve: cubic-bezier\(([^)]*)\)", open(W + "/src/styles/tokens/motion-registers.css").read())
X1, Y1, X2, Y2 = map(float, c[1].split(","))
def bez(k):
    if k <= 0: return 0.0
    if k >= 1: return 1.0
    lo, hi = 0.0, 1.0; at = lambda a, b, t: 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3
    for _ in range(24):
        q = (lo + hi) / 2
        if at(X1, X2, q) < k: lo = q
        else: hi = q
    return at(Y1, Y2, (lo + hi) / 2)
TAB = {"spring": [prog(i / 2000) for i in range(3000)]}
OVS = max(TAB["spring"]) - 1; CAP = 1000 / 30; memo = {}
def share(dt, clock):
    key = (round(dt * 4), clock)
    if key not in memo:
        if clock not in TAB: TAB[clock] = [bez(i / 2 / clock) for i in range(int(2 * clock) + 400)]
        T = TAB[clock]; n = max(1, round(dt * 2)); memo[key] = 1.15 * max(T[min(i + n, len(T) - 1)] - T[i] for i in range(len(T)))
    return min(1.15, memo[key])
def judge(ts, xs, clock, iv):
    T = xs[-1] - xs[0]; tr = abs(T); red = []; big = (0, 0)
    st = [xs[i] - xs[i - 1] for i in range(1, len(xs))]
    for i, s in enumerate(st):
        if abs(s) > abs(big[0]): big = (s, ts[i + 1], ts[i + 1] - ts[i])
    if tr < 2:
        d = max(xs, key=lambda x: abs(x - xs[0])); off = d - xs[0]
        if abs(off) > 0.5: red.append(("d", off, ts[xs.index(d)], "held, off its place"))
        return tr, big, red
    sg = 1 if T > 0 else -1; far = 0.0; lim = tr * (1 + 1.15 * OVS) + 0.5; back = (0, None)
    for i, s in enumerate(st):
        dt = min(ts[i + 1] - ts[i], CAP); nb = max([abs(st[j]) for j in (i - 1, i + 1) if 0 <= j < len(st)] or [0])
        a = abs(s) > 2 * nb + 0.5 and abs(s) > share(dt, clock) * tr + 0.5
        b = abs(s) > share(dt + iv, clock) * tr + 0.5
        if a or b: red.append(("a" if a else "", s, ts[i + 1], f"in {ts[i + 1] - ts[i]:.1f} ms, neighbours {nb:.2f}") if not b else ("ab" if a else "b", s, ts[i + 1], f"in {ts[i + 1] - ts[i]:.1f} ms, neighbours {nb:.2f}, bound {share(dt + iv, clock) * tr + 0.5:.2f}"))
    for i, x in enumerate(xs):
        p = sg * (x - xs[0]); q = min(p, tr) if p <= lim else p
        if far - q > max(back[0], 0.5): back = (far - q, ts[i])
        far = max(far, q)
    if back[1] is not None: red.append(("c", -sg * back[0], back[1], "the wrong way"))
    return tr, big, red
def tracks(rows):
    out = []; n = len(rows[0]["plate"]) if rows and rows[0].get("plate") else 0
    names = ["start", "end"] if n == 2 else ["left", "top", "right", "bottom"]
    # a capsule that comes out of the plate splits the glass in two at a seam: the glass's outer edges are the union's, and the
    # seam's two sides are tracks of their own from the frame it opens (its first frame has the two plates touching)
    cap = lambda r: ((r.get("edges") or {}).get("capsule left"), (r.get("edges") or {}).get("capsule right"))
    for e in range(n):
        v = []
        for r in rows:
            if not r.get("plate"): continue
            x = r["plate"][e]; l, q = cap(r)
            if l is not None and names[e] in ("left", "start"): x = min(x, l)
            if l is not None and names[e] in ("right", "end"): x = max(x, q)
            v.append((r["t"], x))
        out.append((f"glass {names[e]}", [v]))
    if any(cap(r)[0] is not None for r in rows):
        S = [(r["t"], *((r["plate"][-2 if n == 4 else 1], cap(r)[0]) if cap(r)[0] >= r["plate"][0] + 1 else (cap(r)[1], r["plate"][0]))) for r in rows if cap(r)[0] is not None]
        out += [("the seam, one side", [[(t, x) for t, x, _ in S]]), ("the seam, the other side", [[(t, y) for t, _, y in S]])]
    for k in sorted({k for r in rows for k in (r.get("els") or {})}):
        for ax, i in (("x", 0), ("y", 1)):
            runs, cur = [], []
            for r in rows:
                q = (r.get("els") or {}).get(k)
                if q and q[4] >= 0.1: cur.append((r["t"], (q[i] + q[i + 2]) / 2))
                elif cur: runs.append(cur); cur = []
            if cur: runs.append(cur)
            out.append((f"{k} {ax}", runs))
    return out
def recs(d):
    if isinstance(d, list): return [x for x in d if isinstance(x, dict) and x.get("rows")]
    for k in ("cells", "records", "meta", "frames", "rows"):
        if isinstance(d.get(k), list): return [x for x in d[k] if isinstance(x, dict) and x.get("rows")]
    return []
def run(r):
    fr = [q for q in r["rows"] if q.get("src", "frame") == "frame" and not q.get("stale") and (q.get("plate") or q.get("els"))]
    clock = float(r.get("reducedMs") or RMS) if r.get("reduced") or RED_ALL else "spring"
    ds = sorted(fr[i]["t"] - fr[i - 1]["t"] for i in range(1, len(fr))); iv = ds[len(ds) // 2] if ds else 8.3
    ne, reds, tops = 0, [], []
    for name, runs in tracks(fr):
        if r.get("reversed"):  # an act turned back mid-travel: its two legs are judged apart, split where each track turns
            legs = []
            for v in runs:
                if len(v) < 6: continue
                k = max(range(len(v)), key=lambda i: abs(v[i][1] - v[0][1])); legs += [v[:k + 1], v[k:]] if 2 <= k <= len(v) - 3 else [v]
            runs = legs
        for v in runs:
            if len(v) < 3: continue
            ne += 1; tr, big, red = judge([a for a, _ in v], [b for _, b in v], clock, iv)
            tops.append((abs(big[0]), name, tr)); reds += [(name, tr, *q) for q in red]
    return len(fr), ne, reds, tops
if __name__ == "__main__":
    if PAIR:
        bad = 0
        for clock in ("spring", RMS):
            for f1 in (8.3, 16.7, 33, 50):
                for f2 in (8.3, 16.7, 33):
                    t, x = [0, 8.3, 16.6], [0, 0, 0]
                    for dt, v in ((f1, 66.6), (f2, 99.9), (8.3, 100), (8.3, 100), (8.3, 100)): t.append(t[-1] + dt); x.append(v)
                    _, _, red = judge(t, x, clock, 8.3); ok = any("b" in q[0] for q in red); bad += not ok
                    print(f"66.6 + 33.3 px in {f1} + {f2} ms on {'the spring' if clock == 'spring' else f'the reduced clock ({clock:.0f} ms)'}: {'RED by (b)' if ok else 'NOT RED'}")
        sys.exit(1 if bad else 0)
    te = tn = tr_ = 0; redt = set()
    for f in A:
        try: d = json.load(gzip.open(f) if f.endswith(".gz") else open(f))
        except Exception as e: print(f"{f}: unreadable ({e})"); continue
        for k, r in enumerate(recs(d)):
            if BR is not None and str(r.get("branch")) != BR: continue
            n, ne, reds, tops = run(r); tn += 1; te += ne; names = {q[0] for q in reds}; tr_ += len(names)
            if QUIET and not reds: continue
            lab = " ".join(str(r.get(q)) for q in ("cell", "variant", "row", "scheme", "phase", "w", "how", "branch", "label", "take") if r.get(q) is not None)
            top = max(tops) if tops else (0, "-", 0)
            print(f"{os.path.basename(os.path.dirname(f))}/{os.path.basename(f)} | {lab} | {n} rows, {ne} tracks, largest step {top[0]:.2f} px ({top[1]}, of {top[2]:.1f}) -> {'GREEN' if not reds else 'RED'}")
            seen = {}
            for q in reds: seen.setdefault(q[0], []).append(q)
            for nm, qs in list(seen.items())[:14]:
                print(f"    {nm} (travel {qs[0][1]:.2f}): " + "; ".join(f"({c_}) {s:+.2f} px at {t} ms, {why}" for _, _, c_, s, t, why in qs[:3]))
    print(f"{tn} records, {te} tracks; {tr_} tracks RED" if tn else "NOT READ: no record with rows"); sys.exit(0 if tn and not tr_ else 1)
