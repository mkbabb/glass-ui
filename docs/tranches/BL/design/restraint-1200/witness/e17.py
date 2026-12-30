from ed import *
C="src/components/chip/glass-chip.css"
ed(C,("""        .dark .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):hover {
            --_chip-lift: 100%;
            --accent-band-strength: calc(var(--chip-tint-floor) + 14%);
        }
""",""),("""    .dark .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled], :has(> .glass-chip__remove:active)):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        --_chip-lift: 100%;
        --accent-band-strength: calc(var(--chip-tint-floor) + 18%);
    }
""",""),("""One that is on is lit to white in light, so there a pointer dims that light
       to a quarter and a press puts it out, down to the band; in dark the band deepens. */""","""One that is on is lit over its band: a pointer dims that light to a
       quarter and a press puts it out. */"""))
