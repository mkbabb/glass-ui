# Row 219's three hunks that 11.2.0's patch cannot carry onto 11.1.2 (no tint tween there).
import sys
root = sys.argv[1]
def edit(rel, pairs):
    p = f"{root}/{rel}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (rel, old[:80])
        s = s.replace(old, new)
    open(p, "w").write(s)

edit("src/components/slider/Slider.vue", [(
'''const { isHeld } = useDockHold(getRootEl, { enabled: () => intent === null });
''',
'''// A disabled slider takes no hold: a press on it changes nothing it shows or reports.
const { isHeld } = useDockHold(getRootEl, {
    enabled: () => !props.disabled && intent === null,
});
''')])

s = open(f"{root}/src/components/slider/styles.css").read()
a = s.index("   THE RELEASE CARRIES THE GRASP REGISTER'S INK CHANNEL, and must.")
b = s.index(".glass-slider:not(:active):not([data-held]) .slider-range {")
s = s[:a] + "   THE RELEASE: the approach strength eases home on the fast clock. */\n" + s[b:]
old = '''.glass-slider:not(:active):not([data-held]) .slider-range {
    transition:
        --glass-veil-rung calc(0.21s * var(--motion-tempo)) var(--ease-standard),
        --liquid-fill-strength'''
new = '''.glass-slider:not(:active):not([data-held]) .slider-range {
    transition:
        --liquid-fill-strength'''
assert s.count(old) == 1
s = s.replace(old, new)
open(f"{root}/src/components/slider/styles.css", "w").write(s)

p = f"{root}/src/styles/glass/liquid-fill.css"
s = open(p).read()
a = s.index("        /* ── THE GRASP REGISTER'S INK HALF, LIVE ON THIS HOST")
b = s.index("        /* The warm tinted glass fill")
s = s[:a] + s[b:]
pairs = [
('''           capsule amber — the lib identity; the brand/phase hue is the consumer's).
           The mix % is the strength SCALED BY THE RUNG: at rest the rung is 1 and the
           value is byte-identical to the pinned form; held it is 0.6× and the warm
           cylinder thins so the field behind it comes forward with the blur. */''',
'''           capsule amber — the lib identity; the brand/phase hue is the consumer's). */'''),
('''            var(--liquid-fill-tint, var(--glass-capsule-warm))
                calc(var(--liquid-fill-strength, 88%) * var(--glass-veil-rung)),''',
'''            var(--liquid-fill-tint, var(--glass-capsule-warm))
                var(--liquid-fill-strength, 88%),'''),
('''        /* The grasp register's host inputs (glass/grasp.css). The fill IS the quiet
           rung, so the held optic derives 1.625× from the quiet radius and the rest
           carrier restores this surface's OWN resting filter — a consumer that
           re-points `--liquid-fill-blur` moves both, because the rest carrier reads the
           same knob. */
        --glass-grasp-rest-filter: var(--liquid-fill-blur, var(--glass-blur-quiet));
        --glass-grasp-radius: var(--glass-blur-quiet-radius);
''', ''),
('''        /* NO background channel in this shorthand. The ink rides `--glass-veil-rung`
           alone: engage is the register's true 0ms step and release lerps the RUNG on
           the register's own clock (glass/grasp.css), with the color-mix above
           recomputing from it each frame. A `transition: background` here would make
           the engage shed EASE in the `[data-held]`-without-`:active` window (the
           passive touchstart acquire suppresses activation) — the two-clock defect. */
''', ''),
]
for old, new in pairs:
    assert s.count(old) == 1, old[:80]
    s = s.replace(old, new)
open(p, "w").write(s)
