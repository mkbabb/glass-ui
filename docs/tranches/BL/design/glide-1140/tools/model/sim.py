# A model of the seeking witness: transitions retarget from the drawn place at each
# write; frames read at k/hz. The rule decides each write's glide.
import math, sys

def bez(x1, y1, x2, y2):
    def f(x):
        if x <= 0: return 0.0
        if x >= 1: return 1.0
        lo, hi = 0.0, 1.0
        b = lambda a, c, t: 3*(1-t)**2*t*a + 3*(1-t)*t*t*c + t**3
        for _ in range(60):
            m = (lo+hi)/2
            if b(x1, x2, m) < x: lo = m
            else: hi = m
        return b(y1, y2, (lo+hi)/2)
    return f
LIN = lambda x: min(1, max(0, x))
SPRING = bez(0.163, 0, 0.228, 0.905)
SHORT = bez(0, 0, 0.2, 1)
def catch_curve(a):
    return bez(0.333, (1+a)/3, 0.667, 1-(1-a)/3)

PX = 3.0  # px per unit (approx; real ppu ~2.04)

class Thumb:
    def __init__(s, x): s.tr = None; s.x = x
    def pos(s, t):
        if not s.tr: return s.x
        a, b, t0, d, e = s.tr
        if d <= 0 or t >= t0 + d: return b
        return a + (b - a) * e((t - t0) / d)
    def left(s, t):
        if not s.tr: return 0
        a, b, t0, d, e = s.tr
        return max(0, t0 + d - t)
    def go(s, t, x, ms, e):
        p = s.pos(t)
        if ms <= 0: s.tr = None; s.x = x; return
        s.tr = (p, x, t, ms, e); s.x = x

class Rule:
    """The component's state, per variant."""
    def __init__(s, variant, reduced):
        s.v = variant; s.D = 100 if reduced else 200
        s.setE = SHORT if reduced else SPRING
        s.writtenAt = -1e9; s.lastSince = 0; s.catching = False; s.paced = False
        s.frameMs = 0
    def write(s, th, t):
        since = t - s.writtenAt; before = s.lastSince
        s.writtenAt = t; s.lastSince = since
        D = s.D
        if since >= 2*D:
            s.lastSince = 0; s.catching = True; s.paced = False
            return ('set', D, s.setE)
        left = th.left(t)
        v = s.v
        if v == 'cure':
            if s.catching and left > since:
                a = min(1, (left - since)/since)
                s.paced = False
                return ('catch', left, catch_curve(a) if a > 0 else LIN)
            span = max(since, before)
            fp = (not s.catching) and s.frameMs and span <= (1.9 if s.paced else 1.5)*s.frameMs
            glide = min(D, 1.5*span)
            ms = max(left, glide)
            if s.catching: ms = max(left, min(since, D))
            elif fp: ms = 0 if s.paced else max(left, since)
            s.catching = False; s.paced = bool(fp)
            return ('stream', ms, LIN)
        if v == 'trial':
            span = max(since, before)
            if (not s.catching) and s.frameMs and span <= (1.9 if s.paced else 1.5)*s.frameMs and left > since:
                s.catching = True
            if s.catching and left > since:
                a = min(1, (left - since)/since)
                s.paced = False
                return ('catch', left, catch_curve(a) if a > 0 else LIN)
            fp = (not s.catching) and s.frameMs and span <= (1.9 if s.paced else 1.5)*s.frameMs
            glide = min(D, 1.5*span)
            ms = max(left, glide)
            if s.catching: ms = max(left, min(since, D))
            elif fp: ms = 0 if s.paced else max(left, since)
            s.catching = False; s.paced = bool(fp)
            return ('stream', ms, LIN)
        return v(s, th, t, since, before, left)

def run(rule_variant, writes, hz, until, reduced, x0=20):
    th = Thumb(x0*PX); R = Rule(rule_variant, reduced)
    F = 1000/hz
    R.frameMs = F  # read after two frames; assume known
    frames = [(-1, th.pos(0))]; glides = []
    wi = 0; k = 0
    while k*F <= until + 1e-6:
        ft = k*F
        while wi < len(writes) and writes[wi][0] <= ft + 1e-3:
            t, val = writes[wi]; wi += 1
            kind, ms, e = R.write(th, t)
            th.go(t, val*PX, ms, e)
            glides.append((t, kind, round(ms, 1)))
        frames.append((ft, th.pos(ft)))
        k += 1
    return frames, glides
