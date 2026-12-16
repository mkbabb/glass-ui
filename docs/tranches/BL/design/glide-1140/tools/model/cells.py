import sys, math
sys.path.insert(0, __import__('os').path.dirname(__file__))
import sim
from sim import run
sim.PX = 2.04
PX = 2.04
X = lambda v: v*PX
r2 = lambda n: round(n, 2)
def steps(fr): return [(fr[i+1][0], fr[i+1][1]-fr[i][1]) for i in range(len(fr)-1)]
def stream_writes(hzW, until, speed=0.05, v0=20):
    iv = 1000/hzW; return [(k*iv, v0+speed*(k+1)*iv) for k in range(int(until/iv)+1)]
def drag_writes(pattern, until, v0=20):
    F = 1000/60; w=[]; f=0; i=0
    while f*F <= until:
        f += pattern[i % len(pattern)]; i += 1
        w.append((f*F, v0 + 0.5*f/PX))
    return w
def grid(hz, speed, plan, v0=20):
    F = 1000/hz; w=[]; paused=0; prev=None
    for a,b,n in plan:
        if prev is not None: paused += max(0, a-prev-F)  # spans a frame apart touch
        prev = b
        k = math.ceil(a/F - 1e-6)
        while k*F <= b + 1e-6:
            w.append((k*F, v0 + speed*(k*F - paused))); k += n
    return w
def D(red): return 100 if red else 200

def c_set(V, hz, red):
    ok = True; out = {}
    for name, to in [('mid', 80), ('end', 100)]:
        fr, g = run(V, [(0, to)], hz, 400, red)
        xs = [x for _, x in fr]
        between = sum(1 for x in xs if X(20)+0.5 < x < X(to)-0.5)
        mono = all(xs[i] >= xs[i-1]-0.05 for i in range(1, len(xs)))
        out[name] = (between, mono)
        ok &= between >= (2 if red else 3) and mono
    return ok, out

def c_stream(V, hz, red):
    own = 0.05*PX*(1000/hz); out = {}; okb = oke = True
    for hzW in [10, 20, 30, 60]:
        iv = 1000/hzW; w = stream_writes(hzW, 1000)
        fr, g = run(V, w, hz, 1000, red)
        st = steps(fr); lastT = w[-1][0]
        win = [s for t, s in st if D(red)+iv <= t <= lastT]
        mx = r2(max(win)); holds = sum(1 for s in win if s < 0.05)
        ownIv = 0.05*PX*iv
        # trail after D
        def latest(t):
            v = 20
            for tw, vw in w:
                if tw <= t+1e-6: v = vw
            return v
        trail = r2(max(X(latest(t)) - x for t, x in fr if D(red) <= t <= lastT))
        startPeak = r2(max(s for t, s in st if t <= D(red)+1e-6))
        if hzW <= 30:
            okb &= mx <= r2(own+1) and holds == 0
        if hzW >= 20:
            oke &= trail <= r2(1.5*ownIv+0.5)
        out[hzW] = dict(max=mx, own=r2(own), holds=holds, trail=trail, ivpx=r2(ownIv), startPeak=startPeak)
    return okb and oke, out

def c_display(V, hz, red):
    w = stream_writes(hz, 600); fr, g = run(V, w, hz, 600, red)
    F = 1000/hz; lastT = w[-1][0]; own = 0.05*PX*F
    def latest(t):
        v = 20
        for tw, vw in w:
            if tw <= t+1e-6: v = vw
        return v
    win = [(t, x) for t, x in fr if D(red)+2*F <= t <= lastT]
    lagF = max((X(latest(t)) - x)/own for t, x in win)
    st = [s for t, s in steps(fr) if D(red)+2*F <= t <= lastT]
    off = [s for s in st if abs(s-own) > 0.5]
    return len(off) <= 1, dict(lagFrames=r2(lagF), maxStepRatio=r2(max(st)/own), off=len(off))

def c_linked(V, hz, red):
    out = {}; ok = True
    for name, pat in [('even', [2]), ('uneven', [2,2,1,3,2,2,2,1,3,2])]:
        w = drag_writes(pat, 1200); fr, g = run(V, w, hz, 1200, red)
        lastT = w[-1][0]; own = 0.5*(60/hz)
        win = [s for t, s in steps(fr) if D(red)+100 <= t <= lastT]
        holds = sum(1 for s in win if s < 0.02); mx = r2(max(win))
        ok &= holds == 0 and mx <= own+0.25
        out[name] = dict(holds=holds, max=mx, own=own)
    return ok, out

def c_presets(V, hz, red):
    fr, g = run(V, [(0, 80), (50, 40)], hz, 450, red)
    st = steps(fr)
    first = max([abs(s) for t, s in st if t <= 50] + [0])
    jump = max(abs(s) for t, s in st if t > 50)
    ends = g[1][0] + g[1][2]
    return jump <= max(1.5*first, 0.5) and ends >= D(red)-0.5, dict(first=r2(first), jump=r2(jump), ends=r2(ends))

def wread(fr, frm, to, own):
    st = [(t, s) for t, s in steps(fr) if frm+1e-6 < t <= to+1e-6]
    mx = max(s for t, s in st)
    return r2(mx/own), sum(1 for t, s in st if s < -0.05), [r2(s/own) for t, s in st[:16]]

def c_resume(V, hz, red):
    out = {}; ok = True
    for sp in [0.05, 0.12]:
        gap = 1.5*D(red)
        w = grid(hz, sp, [(0, 300, 1), (300+gap, 600+gap, 1)])
        fr, g = run(V, w, hz, 660+gap, red)
        own = sp*PX*1000/hz
        ratio, back, seq = wread(fr, 300+gap, 600+gap, own)
        ok &= ratio <= 1 + 1/own and back == 0
        out[sp] = (ratio, seq)
    return ok, out

def c_accel(V, hz, red):
    out = {}; ok = True
    for sp in [0.05, 0.12]:
        w = grid(hz, sp, [(0, 300, 2), (300+1000/hz, 600, 1)])
        fr, g = run(V, w, hz, 660, red)
        own = sp*PX*1000/hz
        ratio, back, seq = wread(fr, 300, 600, own)
        ok &= ratio <= 2 + 1/own and back == 0
        out[sp] = (ratio, seq)
    return ok, out

def c_dropped(V, hz, red):
    out = {}; ok = True; F = 1000/hz
    for sp in [0.05, 0.12]:
        skip = round(350/F)*F
        w = [x for x in grid(hz, sp, [(0, 600, 1)]) if abs(x[0]-skip) > 1e-3]
        fr, g = run(V, w, hz, 660, red)
        own = sp*PX*F
        ratio, back, seq = wread(fr, skip+F, 600, own)
        ok &= ratio <= 2 + 1/own and back == 0
        out[sp] = (ratio, seq)
    return ok, out

def c_quant(V, hz, red):
    F = 1000/hz; q = hz*5/6; w = []; last = None; k = 0
    while k*F <= 900+1e-6:
        v = 20 + math.floor(k*F/(1000/q) + 1e-9)
        if v != last: w.append((k*F, min(v, 100)))
        last = v; k += 1
    fr, g = run(V, w, hz, 960, red)
    st = [s for t, s in steps(fr) if D(red)+2*F < t <= min(900, 790 if hz == 120 else 900)]
    mx = max(st); holds = sum(1 for s in st if abs(s) < 0.05)
    return mx <= 1.5*PX, dict(ratio=r2(mx/PX), holds=holds, n=len(st), seq=[r2(s/PX) for s in st[:14]])

CELLS = dict(set=c_set, stream=c_stream, display=c_display, linked=c_linked, presets=c_presets,
             resume=c_resume, accel=c_accel, dropped=c_dropped, quant=c_quant)

def report(V, verbose=False, only=None):
    tot = {}
    for name, c in CELLS.items():
        if only and name not in only: continue
        for hz in [60, 120]:
            for red in [False, True]:
                ok, info = c(V, hz, red)
                tot.setdefault(name, []).append(ok)
                if verbose or not ok:
                    print(f"{'G' if ok else 'R'} {name} {hz} {'red' if red else '   '} {info}")
    print(' '.join(f"{k}:{sum(v)}/{len(v)}" for k, v in tot.items()))
