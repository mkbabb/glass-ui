from ed import *
C="src/components/chip/glass-chip.css"
ed(C,("""        .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):hover {
            --accent-band-strength: calc(var(--chip-tint-floor) + 14%);
        }
""","""        .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):hover {
            --_chip-lift: 25%;
            color: var(--foreground);
        }
        .dark .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):hover {
            --_chip-lift: 100%;
            --accent-band-strength: calc(var(--chip-tint-floor) + 14%);
        }
"""),("""is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        --accent-band-strength: calc(var(--chip-tint-floor) + 18%);
    }
""","""is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        --_chip-lift: 0%;
        color: var(--foreground);
    }
    .dark .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled], :has(> .glass-chip__remove:active)):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        --_chip-lift: 100%;
        --accent-band-strength: calc(var(--chip-tint-floor) + 18%);
    }
"""),("""       foreground under a pointer, and twice as far under a press, where the words take the
       full ink. */""","""       foreground under a pointer, and twice as far under a press, where the words take the
       full ink. One that is on is lit to white in light, so there a pointer dims that light
       to a quarter and a press puts it out, down to the band; in dark the band deepens. */"""),
("""        opacity: var(--chip-flood-t);
        transition: opacity var(--duration-normal) var(--ease-out) 60ms;""","""        opacity: calc(var(--chip-flood-t) * var(--_chip-lift, 100%));
        transition: opacity var(--duration-fast) var(--ease-standard);"""))
