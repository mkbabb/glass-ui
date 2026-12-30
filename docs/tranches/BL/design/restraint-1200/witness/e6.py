from ed import *
ed("src/components/sortable-list/styles.css",("""    /* THE LIFT SWELL, DERIVED — the press rung mirrored about unity. `--scale-press`
       (0.96) is the canonical iOS press; a lift is that same acknowledgement read in
       the other direction, so the swell is `2 − press` exactly and MOVES when the rung
       moves. Typing 1.04 anywhere would be a second figure for a rung that already has
       a token. Declared on BOTH roots because the ghost is body-appended and inherits
       nothing from the list it came from — one derivation, two scopes, zero copies. */
""","""    /* THE LIFT SWELL, the one place the figure is written. Declared on BOTH roots because
       the ghost is body-appended and inherits nothing from the list it came from. */
"""))
ed("src/components/sortable-list/motion.ts",(""" * `styles.css`, derived as the press rung mirrored about unity (`2 − --scale-press`).
 * A swell typed into JS would be a second figure for a rung that already has a token,
 * and it would not move when the rung moves.
""",""" * `styles.css`. A swell typed into JS would be a second figure for it.
"""))
ed("src/styles/tokens/manifest.ts",('"--opacity-disabled", \n','"--opacity-disabled",\n'))
ed("src/composables/motion/index.ts",("""// Single interruptible, coupled spring-press. Composes the
// private spring driver (the velocity-continuous re-seat) + `useLiquidFlex`
// (the volume-preserving reciprocal squish) + a `--press-t` drive write into one
// `pressStyle` object. Button, Card, and dock controls consume it. Keyframes-bearing →
// ships on `/motion` ONLY, never the root barrel (the SCC-trap discipline).
""",""))
ed("src/composables/motion/README.md",("    useLiquidPress,\n",""))
ed("src/composables/motion/core/index.ts",("consumers: useLiquidPress, useDragMorph","consumers: the dock's press, useDragMorph"),("(useLiquidPress and the drag primitives)","(the dock's press and the drag primitives)"))
ed("src/composables/motion/engage/engageLadder.ts",
("""//   2. §4's HOVER rung names `--scale-hover-btn (1.05)`. No such token exists on
//      disk (`--scale-press-sm` does; `--scale-hover-btn` does not). The ladder does
//      not mint it: a per-component hover scale is the component row's (#80 W-BUTTON),
//      and what the LADDER owns is the BUDGET the component must sit inside —
//      `HOVER_GEOMETRY_BUDGET` below, which the shipped `--scale-hover` (1.08)
//      exactly saturates.
""","""//   2. §4's HOVER rung names a hover scale. Glass draws none: a hover and a press are
//      tone. What the LADDER owns is the BUDGET a site's own hover scale must sit
//      inside, `HOVER_GEOMETRY_BUDGET` below.
"""),
(""" * so a component row's own token is checkable against the ladder without the ladder
 * knowing that component exists. The shipped `--scale-hover` (1.08) sits exactly on it.
""",""" * so a site's own hover scale is checkable against the ladder. Glass's own parts take none.
"""))
L="src/composables/motion/spring/useLiquidPress.ts"
ed(L,("// useLiquidPress: the ONE interruptible, coupled spring-press.\n","// useLiquidPress: the dock's interruptible, coupled spring-press. Every other part shows a\n// press as tone, so this is the dock's own and no entry publishes it.\n"),
("""only; never a layout property. The CSS `.tap-squish` `:active` scale remains the
//     no-JS/SSR floor; the JS reciprocal deform is the enhancement.""","""only; never a layout property. The dock's CSS `:active` scale remains the
//     no-JS/SSR floor; the JS reciprocal deform is the enhancement."""),
("""// Consumers configure this wrapper rather than composing its spring and reciprocal-flex
// leaves themselves. It ships on `/motion` only because the spring is keyframes-backed.
""","""// The dock configures this wrapper rather than composing its spring and reciprocal-flex
// leaves itself.
"""),
("""Default 0.03 (the button `--scale-press-sm` 0.97 magnitude — the
     * JS path AGREES with the CSS `.tap-squish active:scale` floor). A calmer surface""","""Default 0.03 (0.97 at full press). A calmer surface"""),
("0.97 at full press) so the JS path AGREES with the CSS `.tap-squish` floor — the\n        // JS is the ENHANCEMENT (the reciprocal deform), not a competing shrink.","0.97 at full press)."),
)
ed("src/styles/utilities/base-misc.css",("post-tap-squish tail","tail of base.css"))
ed("src/styles/utilities/base.css",("the post-tap-squish tail","the tail"))
p=T+"src/styles/utilities.css"; s=open(p).read(); s=s.replace("post-tap-squish seam","end of the pressable rows").replace("post-tap-squish tail","tail"); open(p,"w").write(s)
ed("scripts/regen-spring-tokens.mjs",("""// `--transition-liquid-spatial` is the curve the base interactive-atom recipes
// (`.interactive-item` / `.tap-squish` / the `btn-interactive` @utility) read on their
// SPATIAL (scale/translate/rotate) leg, so weight""","""// `--transition-liquid-spatial` is the curve a small part's SPATIAL
// (scale/translate/rotate) leg reads (`.control-bit__mark`), so weight"""))
ed("src/styles/tokens/sizing.css",("so a press lands a brief glass-darken rather than scaling alone","so the dock's press lands a brief glass-darken rather than scaling alone") )
ed("src/styles/tokens/scheme-motion.css",("""and
       the surface beat now tracks the press-squish window (the press is `tap-squish`/
       `useLiquidPress`'s coupled transform leg on the spring's own clock — P3 fade-
       coupled-to-transform). The bezier""","""a press being tone.
       The bezier"""))
ed("src/styles/tokens/motion-registers.css",("(the tap; useLiquidPress)","(a small part's touch answer)"))
ed("src/components/_shared/useMotionAxis.ts",("""press = the `.tap-squish` `:active` carve; drag""","""press = its tone; drag"""))
ed("src/components/chip/glass-chip.css",
('.glass-chip:is([data-selectable], [data-action]):not([data-state="on"], :disabled, [data-disabled]):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {',
 '.glass-chip:is([data-selectable], [data-action]):not([data-state="on"], :disabled, [data-disabled], :has(> .glass-chip__remove:active)):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {'),
('.glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):is(:active','.glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled], :has(> .glass-chip__remove:active)):is(:active'))
ed("src/components/select/styles.css",("""    [data-slot="select-trigger"] > span {""","""    [data-slot="select-trigger"] > span {""")
)
p=T+"src/components/select/styles.css"; s=open(p).read().rstrip(); assert s.endswith("}")
s=s[:-1].rstrip()+"""

    /* The two ends of a long list are controls: they answer a pointer and a press in the
       rows' own steps. */
    .select-scroll-button {
        transition: background-color var(--duration-fast) var(--ease-standard);
    }
    @media (hover: hover) {
        .select-scroll-button:hover {
            background-color: color-mix(in oklab, var(--foreground) calc(var(--fill-hover) * 100%), transparent);
        }
    }
    .select-scroll-button:is(:active, [data-press]) {
        background-color: color-mix(in oklab, var(--foreground) calc(var(--fill-selected) * 100%), transparent);
    }
}
"""; open(p,"w").write(s)
