from ed import *
B="src/components/button/Button.vue"
ed(B,
("""// whose rim is its light; no gleam follows the pointer. A pressed or expanded glass
// Button keeps the still, centred state light (glass/material.css). It never composes
// a ladder rung""","""// whose rim is its light. A hover, a press and an on toggle are fill steps
// (styles.css); the box never moves. It never composes a ladder rung"""),
("    type CSSProperties,\n    type ComponentPublicInstance,\n",""),
('import { asElement } from "../../composables/motion/core/asElement";\nimport { useLiquidPress } from "../../composables/motion/spring/useLiquidPress";\n',""),
('"button tap-squish focus-ring"','"button focus-ring"'),
('        :ref="captureHost"\n',""),
("""        :data-press-armed="press.armed ? '' : undefined"
        :data-pressing="hostStyle.scale ? '' : undefined"
""",""),
('        :style="hostStyle"\n',""),
)
cut(B,"const hostEl = ref","const hostClass")
cut(B,'        @pointerdown="press','    >\n        <!-- The lib')
S="src/components/button/styles.css"
ed(S,
("the press reads `--scale-press-sm`, the tone reads","the tone reads"),
("a disabled state fade there. No\n           scale. */","a disabled state fade there. */"),
("        scale: 1;\n        --scale-press: var(--scale-press-sm);\n",""),
("            outline-color var(--duration-instant) var(--ease-standard),\n            scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);","            outline-color var(--duration-instant) var(--ease-standard);"),
("""    /* The press answers on EVERY carrier, not only the glass ones: the glass arms take
       the squish (and under reduced motion the fill step below), the quiet arm steps its
       fill from the transient rung to the persistent one, the text arm gains the
       transient fill under its accent. One drive, three carriers. A held quiet Button's
       words take the ink a hover gives them, which a touch has no hover to set. */
""","""    /* A press is tone on every arm, by pointer or by key (`data-press`,
       composables/motion/engage/engageMarks.ts): the glass arms double the hover's step
       (below), the quiet arm steps its fill from the transient rung to the persistent one,
       the text arm gains the transient fill under its accent. A held quiet Button's words
       take the ink a hover gives them, which a touch has no hover to set. */
"""),
)
s=open(T+S).read()
i=s.index("        /* THE MERGED LIST, AUTHORED"); j=s.index("        transition:",i)
s=s[:i]+s[j:]
i=s.index("    /* While script writes a press's"); j=s.index("    /* A glass Button is a positioned box",i)
s=s[:i]+s[j:]
s=s.replace("]:active:not(","]:is(:active, [data-press]):not(").replace("            ):active:not(","            ):is(:active, [data-press]):not(").replace(":not(.dark *):active:not(",":not(.dark *):is(:active, [data-press]):not(")
i=s.index("    /* Under reduced motion a press keeps the box's size"); j=s.index("    /* ── The box axis",i)
blk=s[i:j]
body=blk[blk.index("    @media (prefers-reduced-motion: reduce) {\n")+len("    @media (prefers-reduced-motion: reduce) {\n"):].rstrip()
assert body.endswith("}"); body=body[:-1].rstrip()
body="\n".join(l[4:] if l.startswith("    ") else l for l in body.split("\n"))
new="""    /* A glass toggle that is on keeps the press's step, twice the hover's. A pointer adds
       half a step over it and a press a whole one, so on, hovered and held stay apart. A
       toggle that is loading reads as off, as a quiet one does. */
    .button:is([data-emphasis="primary"], [data-emphasis="secondary"])[aria-pressed="true"]:not([data-loading]) {
        --_button-step: 2;
        background-color: color-mix(
            in oklab,
            var(--glass-capsule-rest),
            var(--foreground) calc(var(--_button-step) * var(--_button-hover-step))
        );
    }

    @media (hover: hover) {
        .button:is([data-emphasis="primary"], [data-emphasis="secondary"])[aria-pressed="true"]:hover:not(
                :disabled,
                [aria-disabled="true"],
                [data-loading]
            ) {
            --_button-step: 2.5;
        }
    }

    /* The glass arms' press is a fill step past the hover, twice the hover's: a coarse
       pointer has no hover, and a smaller step reads 1.6 to 2.4 in oklab past one, under
       what an eye takes for a press. */
"""+body+"""

    .button:is([data-emphasis="primary"], [data-emphasis="secondary"])[aria-pressed="true"]:is(:active, [data-press]):not(
            :disabled,
            [aria-disabled="true"],
            [data-loading]
        ) {
        background-color: color-mix(
            in oklab,
            var(--glass-capsule-rest),
            var(--foreground) calc(3 * var(--_button-hover-step))
        );
    }

"""
s=s[:i]+new+s[j:]
open(T+S,"w").write(s)
