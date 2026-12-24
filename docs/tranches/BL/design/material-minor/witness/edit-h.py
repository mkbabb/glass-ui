def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
sub('src/components/button/styles.css',[('''    :where(.dark) .button {
        --_button-hover-step: 8%;
    }
''','''    :where(.dark) .button {
        --_button-hover-step: 8%;
    }

    /* In light the plate is the card at every rung, so the primary command stands out by
       its warm floor: the same floor, deeper and at a quarter, a tan plate one clear step
       under the secondary's cream. A host's own `--glass-capsule-fill` still wins. */
    .button[data-emphasis="primary"]:not(.dark *) {
        --glass-capsule-warm: oklch(0.55 0.07 70);
        --glass-capsule-warm-floor: 24%;
    }
''')])
sub('src/styles/glass/control-surfaces.css',[('''    .control-surface:hover:not(:disabled, [data-disabled]) {''','''    /* A field that is not a text box (a Select trigger, the Command field) draws the text
       field's own edge, the perimeter ink (_shared/field/control.css). A toggle item is
       not a field, and carries its on or off state here. */
    .control-surface:not([data-state="on"], [data-state="off"]) {
        --control-surface-rim: color-mix(
            in oklab,
            var(--foreground) calc(var(--ink-perimeter) * 100%),
            transparent
        );
    }
    .control-surface:hover:not(:disabled, [data-disabled]) {''')])
