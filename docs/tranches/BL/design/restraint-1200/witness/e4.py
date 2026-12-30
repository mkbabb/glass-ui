from ed import *
ed("src/components/button/Button.vue",("""// (styles.css); the box never moves. It never composes a ladder rung and a capsule at once: two plate classes on one element is two
// materials arguing, and the loser's border/shadow/backdrop die on the cascade with
// nobody able to read which one paints.
""","""// (styles.css); the box never moves. It never composes a ladder rung and a capsule at
// once: two plate classes on one element is two materials arguing, and the loser's
// border/shadow/backdrop die on the cascade with nobody able to read which one paints.
"""))
S="src/components/button/styles.css"
ed(S,('.button:is([data-emphasis="primary"], [data-emphasis="secondary"]):active:not(','.button:is([data-emphasis="primary"], [data-emphasis="secondary"]):is(:active, [data-press]):not('),
("""       one the words take. */
    .button[data-tone="destructive"]:is(
            [data-emphasis="primary"],
            [data-emphasis="secondary"]
        ):is(:active, [data-press]):not(""","""       one the words take. A toggle that is on wears the same plate, so the same ink. */
    .button[data-tone="destructive"]:is(
            [data-emphasis="primary"],
            [data-emphasis="secondary"]
        ):is(:active, [data-press], [aria-pressed="true"]:not([data-loading])):not("""),
(""":not(.dark *):is(:active, [data-press]):not(""",""":not(.dark *):is(:active, [data-press], [aria-pressed="true"]:not([data-loading])):not("""),
)
