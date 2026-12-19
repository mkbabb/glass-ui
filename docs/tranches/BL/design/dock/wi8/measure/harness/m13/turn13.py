# turn13.py <rows-glob>...: MEASURE-13 part H.1, RU-339 as amended M13. The swap's turn by when it starts, two clauses
# in place of judge11m's position floor (printed beside, as RU-339 asks):
#   (1) the new target is written in the press's own frame: from the `pointerup` (the rows' pointer log) to the first
#       `dock:write` performance mark after the first `dock:read` that follows it, at most one frame interval (the
#       rows' median). Read only where the rows carry the marks (`h12perf`, m13/probe13.mjs on a build with
#       VITE_DOCK_HOLD=1, which turns the source's MARKS on and nothing else: the diag build of the measured source).
#   (2) on the edge whose target moves most in the swap (the root's layout edge before and after: judge11m's own
#       target read), the edge's velocity leaves the unturned path's by more than the reader's own spread within two
#       frame intervals of the press. The unturned path is the dock preset's spring (springPresets.ts, judge11m's
#       stepQ) toward the old target, fixed at the last row before the press by its place there and the velocity
#       that row and the one before it give an ideal spring (the step is linear, so the earlier row solves it); the
#       spread is the largest velocity residual of the same reader over the six rows after a path fixed seven rows
#       before the press. Beside it, the onset the TURNED path predicts for that change (the same spring toward the new target),
#       so a short target change cannot pass or fail by its geometry: where that predicted onset is itself over two
#       intervals the clause is printed "cannot fail on this swap" with it.
# The position floor's time (judge11m's leaveMs for that edge) is printed beside. Out: logs/m13-turn.txt.
import glob, gzip, json, math, re, statistics, sys
SRC = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip/src/composables/motion/spring/springPresets.ts"
m = re.search(r'name: "dock",\s*response: ([\d.]+),\s*dampingFraction: ([\d.]+)', open(SRC).read())
RESP, ZETA = float(m.group(1)), float(m.group(2))
W = 2 * math.pi / RESP; D = W * math.sqrt(1 - ZETA * ZETA)
def stepQ(x, v, dt):
    e = math.exp(-ZETA * W * dt); c = math.cos(D * dt); s = math.sin(D * dt); B = (v + ZETA * W * x) / D
    return e * (x * c + B * s), e * (-ZETA * W * (x * c + B * s) + (-x * D * s + B * D * c))
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
edge = lambda b, k: None if not b or b.get("x") is None else {"L": b["x"], "R": b["x"] + b["w"], "T": b["y"], "B": b["y"] + b["h"]}[k]

def anchor(rows, q, k_pos, target):
    """the spring's state at row q toward target, its velocity solved from rows q-1 and q (the step is linear in
    place and velocity, so the row before fixes the velocity exactly for an ideal spring)"""
    dt = (rows[q - 1]["t"] - rows[q]["t"]) / 1000
    m00, m10 = stepQ(1, 0, dt); m01, m11 = stepQ(0, 1, dt)
    X = k_pos[q] - target
    return X, ((k_pos[q - 1] - target) - m00 * X) / m01

def path(rows, q0, X0, V0, target, upto, switch=None):
    """places from row q0 (X0 from target, V0 px/s) at each later row's time; with switch=(t, target2) the target
    changes at time t (between rows), the place and velocity carried"""
    X, V, tp, out = X0, V0, rows[q0]["t"], {q0: target + X0}
    tg = target
    for q in range(q0 + 1, upto):
        t = rows[q]["t"]
        if switch and tp < switch[0] <= t:
            X, V = stepQ(X, V, (switch[0] - tp) / 1000); X += tg - switch[1]; tg = switch[1]; tp = switch[0]
        X, V = stepQ(X, V, (t - tp) / 1000); tp = t; out[q] = tg + X
    return out

def vel(rows, pos, q): return (pos[q] - pos[q - 1]) / (rows[q]["t"] - rows[q - 1]["t"])

res_all = []
for f in sorted(set(sum((glob.glob(g) for g in sys.argv[1:]), []))):
    d = load(f); rows = d["rows"]; marks = {mk["name"]: mk for mk in d.get("marks", [])}
    mk = marks.get("third")
    if not mk: continue
    ups = [p for p in d.get("ptrLog", []) if p["type"] == "pointerup" and p["t"] >= mk["t"] - 5]
    if not ups: continue
    up = ups[0]["t"]
    gaps = [rows[i]["t"] - rows[i - 1]["t"] for i in range(1, len(rows))]; med = statistics.median(gaps)
    mi = next(i for i, r in enumerate(rows) if r["t"] >= up)
    best = None
    for k in ("L", "R", "T", "B"):
        oldT = edge(rows[mi - 1]["el"].get("dock"), k); newT = oldT
        for q in range(mi, min(len(rows), mi + 60)):
            Lq = edge(rows[q]["el"].get("dock"), k)
            if Lq is not None and oldT is not None and abs(Lq - oldT) > 0.5: newT = Lq; break
        if oldT is None: continue
        if best is None or abs(newT - oldT) > abs(best[2] - best[1]): best = (k, oldT, newT)
    k, oldT, newT = best
    at = lambda q: edge(rows[q]["el"].get("plate"), k)
    act = {q: at(q) for q in range(max(0, mi - 8), min(len(rows), mi + 30)) if at(q) is not None}
    # the reader's spread: the path fixed at seven rows before the press, its velocity residuals over the next six
    qa = mi - 7; X0, V0 = anchor(rows, qa, act, oldT)
    pre = path(rows, qa, X0, V0, oldT, mi)
    spread = max(abs(vel(rows, act, q) - vel(rows, pre, q)) for q in range(qa + 1, mi))
    # from the last row before the press: the unturned path, and the turned one (the target changed at the pointerup)
    qb = mi - 1; X1, V1 = anchor(rows, qb, act, oldT); upto = min(len(rows), mi + 30)
    un = path(rows, qb, X1, V1, oldT, upto); tu = path(rows, qb, X1, V1, oldT, upto, switch=(up, newT))
    onset = next((rows[q]["t"] - up for q in range(mi, upto) if q in act and q - 1 in act and abs(vel(rows, act, q) - vel(rows, un, q)) > spread), None)
    expect = next((rows[q]["t"] - up for q in range(mi, upto) if abs(vel(rows, tu, q) - vel(rows, un, q)) > spread), None)
    floor = next((rows[q]["t"] - up for q in range(mi, upto) if q in act and abs(act[q] - un[q]) > 0.25), None)
    bound = 2 * med
    if expect is None or expect > bound: v2 = f"cannot fail on this swap (the turned path's own onset {expect if expect is None else round(expect, 1)} ms)"
    else: v2 = "pass" if onset is not None and onset <= bound else "FAIL"
    # (1): the write in the press's own frame, where the rows carry the source's marks
    perf = d.get("h12perf"); t0 = d.get("h12t0") or 0; w1 = None
    if perf:
        upA = up + t0
        rd = next((p for p in perf if p["n"] == "dock:read" and p["t"] >= upA), None)
        wr = next((p for p in perf if p["n"] == "dock:write" and rd and p["t"] >= rd["t"]), None)
        w1 = None if not wr else wr["t"] - upA
        v1 = "no write" if w1 is None else ("pass" if w1 <= med else "FAIL")
        r1 = f"(1) the write {('%.1f' % w1) if w1 is not None else None} ms after the pointerup (read: {rd['d'] if rd else None}), bound one interval {med:.1f} ms -> {v1}"
    else: r1 = "(1) not read on these rows (no source marks)"
    cell = f.split("/")[-1].split(".")[0]; eng = f.split(".wi8.")[1].split(".")[0]; take = f.split("/")[-2]
    print(f"{cell} {eng} {take}: edge {k} target {oldT:.1f} -> {newT:.1f} ({newT - oldT:+.1f} px); spread {spread * 1000:.1f} px/s; "
          f"(2) onset {None if onset is None else round(onset, 1)} ms after the press, bound {bound:.1f} ms (two intervals), the turned path's own onset {None if expect is None else round(expect, 1)} ms -> {v2}; "
          f"{r1}; the position floor (0.25 px) at {None if floor is None else round(floor, 1)} ms, printed")
