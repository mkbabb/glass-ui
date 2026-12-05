"""Reads the Blob lane's own film of color's hero at rest (30 s, Chromium on the GPU lane,
every drawn frame) for what the body does around the fission beat.

    python3 tools/film.py [cure|base]

The film is docs/tranches/BL/design/blob-1112/readings/film-{cure,film30-base}-chromium-gpu.json:
per frame, t (ms), the goo's area (px at one sample per CSS px), and its edge on 90 rays
from the canvas centre (px). The body's radius is read as the median of the 90 rays.
"""
import json, statistics as st, sys

which = sys.argv[1] if len(sys.argv) > 1 else "cure"
root = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112/readings/"
path = root + ("film-cure-chromium-gpu.json" if which == "cure" else "film30-base-chromium-gpu.json")
frames = json.load(open(path))["cells"]["hero"]["frames"]
T = [f["t"] / 1000 for f in frames]
A = [f["a"] for f in frames]
M = [st.median(f["r"]) for f in frames]

def turning(t0, t1, least=0.6):
    """Turning points of the median radius of at least `least` px, between t0 and t1."""
    out, held = [], None
    for i in range(1, len(T) - 1):
        if not (t0 <= T[i] <= t1):
            continue
        peak = M[i] >= M[i - 1] and M[i] > M[i + 1]
        dip = M[i] <= M[i - 1] and M[i] < M[i + 1]
        if (peak or dip) and (held is None or abs(M[i] - held) >= least):
            out.append((round(T[i], 3), round(M[i], 2)))
            held = M[i]
    return out

steps = [(abs(A[i] - A[i - 1]) / A[i - 1] * 100, T[i]) for i in range(1, len(A))]
over = [t for s, t in steps if s > 2]
print(f"film: {which}; frames {len(frames)}; {T[0]:.2f} s to {T[-1]:.2f} s")
print(f"area: least {min(A)}, median {st.median(A):.0f}, most {max(A)} px")
print(f"frames whose area changed by more than 2 %: {len(over)}"
      + (f", all between {min(over):.3f} s and {max(over):.3f} s" if over else ""))
print("largest area steps (% of the area, at s):", [(round(s, 2), round(t, 3)) for s, t in sorted(steps, reverse=True)[:8]])
print("median radius (px), and its turning points of 0.6 px or more:")
for a, b in [(0.3, 6.0), (6.0, 9.0), (9.0, 19.5), (19.5, 22.3), (22.3, 22.92), (22.92, 24.5), (24.5, 27.0), (27.0, 30.2)]:
    seg = [M[i] for i in range(len(T)) if a <= T[i] <= b]
    if not seg:
        continue
    tp = turning(a, b)
    print(f"  {a:5.2f} to {b:5.2f} s: {min(seg):.2f} to {max(seg):.2f} px, {len(tp)} turning points, {len(tp) / (b - a):.1f} a second")
print("the 0.6 s after the kick, turning points:", turning(22.3, 22.92))

# The satellites as drawn: runs of rays that stand 12 px or more past the body's own radius,
# with the body's radius on both sides. A ray reads the goo's outermost edge, so this is a
# bead standing out from the body, free or on a neck no wider than itself; it cannot tell which. A run of k
# rays at radius r spans about r * k * 4 degrees.
import math
from collections import Counter
widths = Counter()
spans = []
for f in frames:
    r = f["r"]; n = len(r); body = st.median(r)
    up = [x > body + 12 for x in r]
    if all(up) or not any(up):
        continue
    start = up.index(False)
    rr = r[start:] + r[:start]; uu = up[start:] + up[:start]
    j = 0
    while j < n:
        if uu[j]:
            k = j
            while k < n and uu[k]:
                k += 1
            # A bead: its neighbours on both sides are back at the body.
            if k - j <= 4 and rr[j - 1] < body + 4 and rr[k % n] < body + 4:
                widths[k - j] += 1
                spans.append(max(rr[j:k]) * math.radians(4) * (k - j))
            j = k
        else:
            j += 1
print("beads standing out from the body (rays wide: frames):", dict(sorted(widths.items())))
if spans:
    print(f"their span across: median {st.median(spans):.1f} px, 10th to 90th percentile {sorted(spans)[len(spans) // 10]:.1f} to {sorted(spans)[len(spans) * 9 // 10]:.1f} px (the wrapper is 180 px)")

# Goo past the wrapper's box. The wrapper is 180 px, so its edge on a ray at angle a from
# the centre is 90 / max(|cos a|, |sin a|) px. The film's page does not cut the canvas at
# the wrapper, so a ray longer than that is goo color's own page would cut.
past = 0
for f in frames:
    r = f["r"]; n = len(r)
    if any(x > 90 / max(abs(math.cos(2 * math.pi * i / n)), abs(math.sin(2 * math.pi * i / n))) for i, x in enumerate(r)):
        past += 1
print(f"frames with goo past the wrapper's box: {past} of {len(frames)} ({past / len(frames) * 100:.1f} %)")
