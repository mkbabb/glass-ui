# Row 150 on 11.1.2's slider sheet (no tint tween there): the fill is never scaled.
import sys
p = sys.argv[1]
s = open(p).read()
def rep(old, new):
    global s
    assert s.count(old) == 1, old[:90]
    s = s.replace(old, new)
rep('''.glass-slider {
    --slider-range-origin: left center;
    position: relative;''', '''.glass-slider {
    position: relative;''')
rep('''.glass-slider[data-inverted],
.glass-slider:dir(rtl) {
    --slider-range-origin: right center;
}

.glass-slider:dir(rtl)[data-inverted] {
    --slider-range-origin: left center;
}

''', '')
a = s.index("/* THE WEIGHT-TRAIN.")
b = s.index("   IT ALSO CARRIES THE GRASP REGISTER'S INK CHANNEL, and must.")
s = s[:a] + '''/* THE FILL HOLDS ITS SHAPE UNDER THE HAND. Its end is the thumb's circle (the cap
   above), so the fill is never scaled: a held fill that widened and squashed ran its
   end past the thumb and off the finger.
   THE RELEASE CARRIES THE GRASP REGISTER'S INK CHANNEL, and must.''' + s[b + len("   IT ALSO CARRIES THE GRASP REGISTER'S INK CHANNEL, and must."):]
rep('''.glass-slider:not(:active):not([data-held]) .slider-range {
    transition:
        transform var(--duration-normal) var(--ease-cartoon-punch),
        --glass-veil-rung''', '''.glass-slider:not(:active):not([data-held]) .slider-range {
    transition:
        --glass-veil-rung''')
rep('''@media (prefers-reduced-motion: reduce) {
    .glass-slider:active .slider-range,
    .glass-slider[data-held] .slider-range {
        --motion-weight: 0;
        transform: scale(1, 0.97);
    }
}

''', '')
rep('''.glass-slider[data-orientation="vertical"]:active .slider-range,
.glass-slider[data-orientation="vertical"][data-held] .slider-range {
    --smear: calc(var(--atom-drag-v, 0) * var(--motion-weight, 0.618));
    transform: scale(
        calc(0.94 - 0.06 * var(--smear)),
        calc(1.02 + 0.16 * var(--smear))
    );
    transform-origin: center bottom;
}

.glass-slider[data-orientation="vertical"][data-inverted] .slider-range {
    transform-origin: center top;
}

''', '')
rep('''@media (prefers-reduced-motion: reduce) {
    .glass-slider[data-orientation="vertical"]:active .slider-range,
    .glass-slider[data-orientation="vertical"][data-held] .slider-range {
        transform: scale(0.97, 1);
    }
}

''', '')
open(p, "w").write(s)
