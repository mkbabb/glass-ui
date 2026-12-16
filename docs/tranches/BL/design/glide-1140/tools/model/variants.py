import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from sim import LIN, catch_curve
def catch(s, left, since):
    a = min(1, (left - since)/since)
    return ('catch', left, catch_curve(a) if a > 0 else LIN)

# B1: drop the landing; the catch only out of a set (as the cure).
def B1(s, th, t, since, before, left):
    if s.catching and left > since:
        return catch(s, left, since)
    span = max(since, before); glide = min(s.D, 1.5*span)
    ms = max(left, glide)
    if s.catching: ms = max(left, min(since, s.D))
    s.catching = False
    return ('stream', ms, LIN)

# B2: drop the landing; any glide in flight with more time left than this write's own
# glide is caught (eased turn over its time left).
def B2(s, th, t, since, before, left):
    span = max(since, before); glide = min(s.D, 1.5*span)
    if left > glide:
        return catch(s, left, glide)
    return ('stream', max(left, glide), LIN)

# B3: B2 but catch measured against since (own interval)
def B3(s, th, t, since, before, left):
    span = max(since, before); glide = min(s.D, 1.5*span)
    if left > since and (s.catching or left > glide):
        s.catching = True
        return catch(s, left, since)
    s.catching = False
    return ('stream', max(left, glide), LIN)

# B6: B2, and a gap of D or more is no cadence: the write after it does not glide over it.
def B6(s, th, t, since, before, left):
    if before >= s.D: before = 0
    span = max(since, before); glide = min(s.D, 1.5*span)
    if left > glide:
        return catch(s, left, glide)
    return ('stream', max(left, glide), LIN)

# B8: B2 with a running mean of the stream's interval in place of the one before.
def mk_ema(alpha):
    def f(s, th, t, since, before, left):
        I = getattr(s, 'I', None)
        if I is None or before == 0 or before >= s.D: I = since
        else: I = I + (since - I)*alpha
        s.I = I
        span = max(since, I); glide = min(s.D, 1.5*span)
        if left > glide:
            return catch(s, left, glide)
        return ('stream', max(left, glide), LIN)
    return f
B8a = mk_ema(0.5); B8b = mk_ema(0.25)

# B9: running mean of the interval (1/4), no reset after a pause.
def mk_ema2(alpha, reset_pause):
    def f(s, th, t, since, before, left):
        I = getattr(s, 'I', 0)
        if before == 0 or (reset_pause and before >= s.D): I = since
        else: I = I + (since - I)*alpha
        s.I = I
        glide = min(s.D, 1.5*max(since, I))
        if left > glide:
            return catch(s, left, glide)
        return ('stream', max(left, glide), LIN)
    return f
B9 = mk_ema2(0.25, False); B9r = mk_ema2(0.25, True); B9h = mk_ema2(0.5, True)

from sim import bez
def catch3(s, left, glide):
    a = min(1, (left - glide)/glide)
    return ('catch', left, bez(0.333, (1+2*a)/3, 0.667, (2+a)/3) if a > 0 else LIN)
def B10(s, th, t, since, before, left):
    span = max(since, before); glide = min(s.D, 1.5*span)
    if left > glide: return catch3(s, left, glide)
    return ('stream', max(left, glide), LIN)
def B11(s, th, t, since, before, left):
    I = getattr(s, 'I', 0)
    I = since if before == 0 else I + (since - I)*0.25
    s.I = I
    glide = min(s.D, 1.5*max(since, I))
    if left > glide: return catch3(s, left, glide)
    return ('stream', max(left, glide), LIN)

def mk_b12(alpha, reset_pause, strong=True):
    def f(s, th, t, since, before, left):
        I = getattr(s, 'I', 0)
        I = since if (before == 0 or (reset_pause and before >= s.D)) else I + (since - I)*alpha
        s.I = I
        glide = min(s.D, 1.5*max(since, I))
        if left > glide: return (catch3 if strong else catch)(s, left, glide)
        return ('stream', max(left, glide), LIN)
    return f
B12 = mk_b12(0.25, True)
B13 = mk_b12(1/3, False)
B14 = mk_b12(0.2, False)

# MEAN: round 3's first form (cure4 at 48a7856): a running mean of weight 1/4.
def MEAN(s, th, t, since, before, left):
    m = getattr(s, 'm', 0)
    m = 0 if since >= s.D else (m + (since - m)/4 if m > 0 else since)
    s.m = m
    glide = min(s.D, 1.5*max(since, m))
    a = min(1, (left - glide)/glide) if left > glide else 0
    from sim import bez, LIN
    e = bez(0.333, (1+2*a)/3, 0.667, (2+a)/3) if a > 0 else LIN
    return ('js', max(left, glide), e)

# JS: the code as written in Slider.vue (the row): the stream's interval is the longest of
# its recent intervals, coming down an eighth of the way to a shorter one; a gap of three
# intervals, or of D, is a pause after which it is taken afresh.
def JS(s, th, t, since, before, left):
    m = getattr(s, 'iv', 0)
    pause = since >= s.D or (m > 0 and since > 3*m)
    if pause: m = 0
    elif since > m: m = since
    else: m += (since - m)/8
    s.iv = m
    glide = min(s.D, 1.5*max(since, m))
    a = min(1, (left - glide)/glide) if left > glide else 0
    from sim import bez, LIN
    e = bez(0.333, (1+2*a)/3, 0.667, (2+a)/3) if a > 0 else LIN
    return ('js', max(left, glide), e)
