from ed import *
R="src/styles/glass/reveal.css"
p=T+R; s=open(p).read()
def r(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: print("!!",c,repr(a[:90])); return
    s=s.replace(a,b)
r("its scale and blur knobs are neutral. The\n * tooltip register's are neutral too and its slide is 0 by default,","its scale knob is neutral. The\n * tooltip register's is neutral too and its slide is 0 by default,")
i=s.index(" *   (c) BLUR-SETTLE"); j=s.index(" *\n * Uses the `scale:`",i)
s=s[:i]+" *\n * One motion and its fade: a surface enters sharp, and one that scales does not slide.\n"+s[j:]
r("The fade and the blur are beziers, so they keep\n           a length of their own and do not read the spring's clock.","The fade is a bezier, so it keeps a length of\n           its own and does not read the spring's clock.")
r("""        /* The materialize channels — the register bundle's scale-from / decongest-blur /
           edge-slide. The overlay default moves on its slide (0.5rem) alone: its scale
           and blur knobs are neutral, so it does not shrink, squash or blur on the way
           in or out. The entrance's @starting-style reads the scale and blur knobs, and
           the closed state the slide (with a defensive fallback for a non-supporting
           engine). */""","""        /* The materialize channels: the scale a surface enters from and its edge slide.
           The overlay default moves on its slide (0.5rem) alone: its scale knob is
           neutral. The entrance's `@starting-style` reads both. */""")
s=s.replace("        --glass-reveal-blur: 0px;\n","")
i=s.index("        /* The SQUISH channel"); j=s.index("        transform-origin: var(--reka",i); s=s[:i]+s[j:]
r("        --lq-stretch-x: 1;\n        --lq-stretch-y: 1;\n","",2)
r("""the EFFECTS legs (opacity/filter blur-
           settle) on the no-overshoot ease-out. ONE coherent glide. The blur rides
           `filter` (the surface's own pixels) NOT `backdrop-filter` (which would
           clobber the resting glass-floating plate blur). */
        transition-property: scale, translate, opacity, filter, display, overlay;
        transition-duration: var(--reveal-clock), var(--reveal-clock),
            var(--reveal-fade-clock), var(--reveal-fade-clock),
            var(--reveal-clock), var(--reveal-clock);
        transition-timing-function: var(--reveal-spring), var(--reveal-spring),
            var(--reveal-fade), var(--ease-out), linear, linear;""","""the fade on the no-overshoot ease-out. ONE coherent glide. */
        transition-property: scale, translate, opacity, display, overlay;
        transition-duration: var(--reveal-clock), var(--reveal-clock),
            var(--reveal-fade-clock), var(--reveal-clock), var(--reveal-clock);
        transition-timing-function: var(--reveal-spring), var(--reveal-spring),
            var(--reveal-fade), linear, linear;""")
r("(spring/clock/scale/blur/slide/exit-clock)","(spring/clock/scale/slide/exit-clock)")
r("so\n       every bloom channel is neutral here — no scale, no squish, no blur, no slide —","so\n       every bloom channel is neutral here — no scale, no slide —")
r("""spring-clocked scale/fade/blur-settle
       interpolates FROM the closed values). `filter: blur(0)` clarifies the surface;
       the resting `glass-floating` backdrop-filter is untouched. The `translate` leg""","""spring-clocked scale and fade
       interpolate FROM the closed values). The `translate` leg""")
r("        opacity: 1;\n        filter: blur(0);\n        /* Reka mounts the","        opacity: 1;\n        /* Reka mounts the")
r("(the opacity/blur pop)","(the opacity pop)")
r("the base carve drops scale/translate/filter from","the base carve drops scale/translate from")
r("""            scale: calc(var(--glass-reveal-enter-scale, 0.94) * var(--lq-stretch-x, 1.06))
                calc(var(--glass-reveal-enter-scale, 0.94) * var(--lq-stretch-y, 0.945));
            opacity: 0;
            filter: blur(var(--glass-reveal-blur));
""","""            scale: var(--glass-reveal-enter-scale);
            opacity: 0;
""")
r("its size and its focus as it goes. The bloom (scale, squish and blur) and the\n           side's slide","its size and its focus as it goes. The bloom and the side's slide")
r("        opacity: 0;\n        filter: blur(0);\n        /* The exit is a TRANSITION","        opacity: 0;\n        /* The exit is a TRANSITION")
s=s.replace("scale, translate, opacity, filter, clip-path","scale, translate, opacity, clip-path")
r("""            var(--reveal-exit-clock), var(--reveal-exit-clock), var(--spring-bloom-duration),""","""            var(--reveal-exit-clock), var(--spring-bloom-duration),""")
r("""            var(--reveal-exit-curve), var(--reveal-exit-curve), var(--spring-bloom), linear,""","""            var(--reveal-exit-curve), var(--spring-bloom), linear,""")
r("There is no blur and no fade\n       in:","There is no fade\n       in:")
r("a barely-there 0.97\n                 bloom, decongest blur OFF (a calm mild reduction; only the register","a barely-there 0.97\n                 bloom and no slide (a calm mild reduction; only the register")
r("        --glass-reveal-enter-scale: 0.97;\n","        --glass-reveal-enter-scale: 0.97;\n        --glass-reveal-slide: 0px;\n")
r("transform/blur frames (the vestibular floor the PRM","transform frames (the vestibular floor the PRM")
r("        translate: none;\n        filter: blur(0);\n","        translate: none;\n",2)
r("(scale → none, translate → none) and the blur-settle to none —\n * ZERO transform/blur frames.","(scale → none, translate → none) —\n * ZERO transform frames.")
r("            /* The decongest snaps to clear (`filter: blur(0)`); the resting\n               `glass-floating` backdrop-filter plate blur is UNTOUCHED. */\n            filter: blur(0);\n","")
r("            translate: none;\n            filter: blur(0);\n            /* The exit fades ONLY (no transform/blur frames","            translate: none;\n            /* The exit fades ONLY (no transform frames")
open(p,"w").write(s)
print([l for l in s.split("\n") if "blur" in l or "filter" in l or "lq-" in l])
# liquid-enter
p=T+"src/styles/glass/liquid-enter.css"; s=open(p).read()
r("""`--spring-present`, which lands without passing its rest. It keeps its own size and
   stays sharp: `--lq-stretch-x`, `--lq-stretch-y` and `--lq-enter-blur` rest at 1, 1 and
   0px, for a host that drives them. Under""","""`--spring-present`, which lands without passing its rest. It keeps its own size and
   stays sharp. Under""")
r("""    /* The channel substrate — the public start knobs, shared with `.glass-reveal`
       (which keys the same `--lq-enter-*` names so the MOUNT recipe + the reka
       closed→open TRANSITION speak ONE grammar, no fork). */
""","")
i=s.index("        --lq-enter-blur: 0px;"); j=s.index("        /* The register's beat",i); s=s[:i]+s[j:]
r("""and so do the beziers
           that ride it (the display arm, the CEL register), so "launch beat N+1 as beat
           N hits 62%" holds on each of them.""","""and so does the
           bezier that rides it (the display arm), so "launch beat N+1 as beat N hits 62%"
           holds on it too.""")
r("            transform-origin: var(--lq-enter-origin);\n","")
r("                scale: var(--lq-stretch-x, 1) var(--lq-stretch-y, 1);\n","")
r("                filter: blur(var(--lq-enter-blur, 0px));\n            }\n            100% {\n                opacity: 1;\n                scale: 1 1;\n                translate: 0 0;\n                filter: blur(0);\n","            }\n            100% {\n                opacity: 1;\n                translate: 0 0;\n")
i=s.index("    /* ── CEL register"); j=s.index("/* The `--spring-*` tokens are single",i); s=s[:i].rstrip()+"\n}\n\n"+s[j:]
i=s.index("   Under `prefers-reduced-motion: reduce` the entrance keeps"); j=s.index("@layer components.glass {",i)
s=s[:i]+"""   Under `prefers-reduced-motion: reduce` the entrance keeps the FADE and drops the rise
   and the stagger in ONE arm (opacity is not a vestibular trigger). One calm paint on
   150 ms, delay → 0, `!important` so the reduced-motion fallback, a later layer, does not
   cut it. */
"""+s[j:]
r("        .liquid-enter,\n        .liquid-enter.is-cel {","        .liquid-enter {")
i=s.index("        .liquid-enter.is-cel > .cartoon-cast {"); j=s.index("        @keyframes gl-liquid-enter-reduced",i); s=s[:i]+s[j:]
open(p,"w").write(s); print(s[-2600:])
# animations
p=T+"src/styles/animations.css"; s=open(p).read()
r("""scale 1 → (the
 * register's enter scale × its squish), opacity 1 → 0 and filter blur(0) → its blur, all
 * three across the whole clock, on the duration and curve of the rule that names it. NO
 * `translate`, so it never clobbers a centred Dialog's translate. Compositor-only
 * (scale, opacity and filter), so it never""","""scale 1 → the
 * register's enter scale and opacity 1 → 0, both across the whole clock, on the duration
 * and curve of the rule that names it. NO `translate`, so it never clobbers a centred
 * Dialog's translate. Compositor-only, so it never""")
r("        scale: 1 1;\n        opacity: 1;\n        filter: blur(0);\n","        scale: 1 1;\n        opacity: 1;\n")
r("""        scale: calc(var(--glass-reveal-enter-scale, 0.94) * var(--lq-stretch-x, 1.06))
            calc(var(--glass-reveal-enter-scale, 0.94) * var(--lq-stretch-y, 0.945));
        opacity: 0;
        filter: blur(var(--glass-reveal-blur, 4px));
""","""        scale: var(--glass-reveal-enter-scale, 0.94);
        opacity: 0;
""")
r("""            /* The surface enters sharp: `--top-layer-enter-blur` rests at 0px. */
            filter: blur(var(--top-layer-enter-blur, 0px));
            transition-property: opacity, scale, filter, display, overlay;""","""            transition-property: opacity, scale, display, overlay;""")
r("               the scale/blur re-point to the register via the","               the scale re-points to the register via the")
r("""matches the reka Dialog enter. The filter leg
               keeps the no-overshoot `--ease-out` (EFFECTS), while scale uses the
               register spring (SPATIAL); being a bezier, it runs a length of its own, 0.3 s
               (scaled by `--motion-tempo`), so it lands before the `bloom` row's 0.37 s.
               Hover""","""matches the reka Dialog enter.
               Hover""")
r("""            transition-duration: var(--enter-overlay-clock),
                var(--enter-overlay-clock), calc(var(--duration-normal) * var(--motion-tempo)),
                var(--enter-overlay-clock), var(--enter-overlay-clock);
            transition-timing-function: var(--enter-overlay-spring), var(--enter-overlay-spring),
                var(--ease-out), linear, linear;""","""            transition-duration: var(--enter-overlay-clock);
            transition-timing-function: var(--enter-overlay-spring), var(--enter-overlay-spring),
                linear, linear;""")
r("transition-property: opacity, scale, filter;","transition-property: opacity, scale;")
r("            scale: 1;\n            filter: blur(0);\n","            scale: 1;\n")
r("                filter: blur(var(--top-layer-enter-blur, 0px));\n","")
i=s.index("/* The ink. Two of TR#30's"); j=s.index("@keyframes glass-vaporize-ink {",i)
s=s[:i]+"""/* The ink fades and stays sharp.
 *
 * THE COLLAPSE DIES AT 40% OF TRAVEL, WITH ITS ALPHA FLOORED AT 0.30. The floor is where
 * the collapse ENDS, not where the ink stops: here the residue evaporates with the panel —
 * alpha reaches 0 exactly where the dim channel lands (1.36 / 1.72 of the travel), so
 * nothing is left standing on a transparent plate for the remaining beat.
 *
 * The stops are derived, never chosen: `dissolveGrammar.ts` holds the constants and
 * `tests/styles/dissolve.test.ts` reds if any stop here drifts from the arithmetic.
 *
 * THE 100% STOP IS LOAD-BEARING. A property that stops appearing in the keyframe list does
 * NOT hold its last value — css-animations-1 synthesises an implicit 100% keyframe from the
 * element's UNDERLYING value, so an `opacity` whose last stop is 79.07% interpolates back
 * up to 1 over the remaining fifth of the travel and the dead toast comes back. */
"""+s[j:]
r("        opacity: 1;\n        filter: blur(0);\n    }\n    23.256% {\n        filter: blur(var(--vap-ink-blur));\n    }\n","        opacity: 1;\n    }\n")
r("        opacity: 0;\n        filter: blur(var(--vap-ink-blur));\n","        opacity: 0;\n")
i=s.index("/* The reduced-motion ink:"); s2=s[i:]; k=s2.index("\n}\n")+3
# end of keyframes = first line that is exactly "}"
s=s[:i].rstrip()+"\n"+s2[k:]
open(p,"w").write(s); print(s[-900:]); print([l for l in s.split("\n") if " filter:" in l])
# dissolve
p=T+"src/styles/glass/dissolve.css"; s=open(p).read()
i=s.index("        /* ── The ink (TR#30"); j=s.index("        --vap-ink-floor: 0.3;",i)
s=s[:i]+"""        /* The ink's fade collapses by 40% of the travel, with its alpha floored at 0.30. It
           stays sharp. */
"""+s[j:]
r("    /* The ink — one animation on the full travel, blur-led, dying at 40% and evaporating\n       with the panel.","    /* The ink — one fade on the full travel, dying at 40% and evaporating with the\n       panel.")
r("and, per side, a `translate` — and a register may still set a `scale` or a `filter`\n       there.","and, per side, a `translate` — and a register may still set a `scale` there.")
r("        translate: none;\n        filter: none;\n","        translate: none;\n")
r(""" * The vaporize is transform-free, so there is no spatial channel to snap: what this carve
 * removes is the ink's BLUR ramp, which is a visual-motion trigger without being a
 * vestibular one. The plate's release, the filter's and the fade SURVIVE —""",""" * The vaporize is transform-free, so there is no spatial channel to snap. The plate's
 * release, the filter's and the fade SURVIVE —""")
r("            animation-name: glass-vaporize-ink-reduced !important;","            animation-name: glass-vaporize-ink !important;")
open(p,"w").write(s)
# property regs
p=T+"src/styles/tokens/property-regs.css"; s=open(p).read()
i=s.index("/* The ink's blur peak"); j=s.index("/* The gap from a trigger",i); s=s[:i]+s[j:]; open(p,"w").write(s)
# grammar
p=T+"src/composables/motion/dissolve/dissolveGrammar.ts"; s=open(p).read()
r("""of the travel, its alpha floors at 0.30 on the way, and its blur peaks at half the
 * element's own height. `transform-free`""","""of the travel and its alpha floors at 0.30 on the way. `transform-free`""")
r("The other three are TR#30's amendments","The other two are TR#30's amendments")
r("    /** Amendment: the ink's blur peaks at half the element's own block size. */\n    inkBlurHeightRatio: 0.5,\n","")
i=s.index("/**\n * Where the ink's blur peaks"); j=s.index("/**\n * The panel — plate",i); s=s[:i]+s[j:]
open(p,"w").write(s)
# tokens
M="src/styles/tokens/motion-registers.css"
ed(M,("    /* A surface enters sharp. */\n    --enter-overlay-blur: 0px;\n",""),("    --enter-menu-blur: 0px;\n    --enter-menu-slide: 0.5rem;\n",""),("    --enter-tooltip-blur: 0px;\n",""))
ed("src/styles/tokens/scroll-tokens.css",("    --top-layer-enter-blur: var(--enter-overlay-blur);\n",""),("The scale/blur knobs\n       SOURCE the register","The scale knob\n       SOURCES the register"),("overlay register unless overridden, --top-layer-enter-blur (0px) included. */","overlay register unless overridden. */"))
ed("src/components/switch/styles.css",(""" No manufactured stretch
         * rides with it: `--lq-stretch-x` on a 20px thumb is 1.2px, and minting a 1.25
         * to make it visible is a value invented against no law (R12, routed to
         * MOTION-CANON LAW-0c). Honest travel on a correct clock. The plate""",""" The plate"""))
ed("src/styles/glass.css",("""   (the four coupled channels as @keyframes-on-mount + the `.is-cel` cel-slam + the
   lagging cartoon cast). @import-ed AFTER reveal.css (it extends the same
   `--lq-enter-*` channel substrate the `.glass-reveal` TRANSITION floor speaks). */""","""   (a rise and its fade as @keyframes on mount). @import-ed AFTER reveal.css. */"""))
ed("DESIGN.md",("""with `--cartoon-press-t` driven from `useLiquidPress({ pressVar: "--cartoon-press-t" })` on the `./motion` subpath. `.cartoon""","""with `--cartoon-press-t` written from 0 to 1 by the surface's own script. `.cartoon"""))
p=T+"DESIGN.md"; s=open(p).read(); i=s.index("The second shipped path takes no scalar"); j=s.index("The travel stays compositor-only",i); s=s[:i]+s[j:]; open(p,"w").write(s)
# timeline detail as a transition from @starting-style
TL="src/components/timeline/Timeline.vue"
ed(TL,("""        animation: tl-detail var(--spring-dock-duration) var(--spring-dock) both;
    }

    /* The pane it replaces fades out under it, in the same cell. The fade is a filter, so
       it starts from whatever the pane shows, its own arrival included. */
    .tl__detail.tl-detail-leave-active {
        transition: filter var(--duration-fast) var(--ease-standard);
    }

    .tl__detail.tl-detail-leave-to {
        filter: opacity(0);
    }
""","""        transition:
            opacity var(--spring-dock-duration) var(--spring-dock),
            translate var(--spring-dock-duration) var(--spring-dock);

        @starting-style {
            opacity: 0;
            translate: calc(var(--tl-dir) * var(--_tl-sign) * var(--space-atom)) 0;
        }
    }

    /* The pane it replaces fades out under it, in the same cell, from whatever it shows,
       its own arrival included. */
    .tl__detail.tl-detail-leave-active {
        transition-duration: var(--duration-fast), var(--spring-dock-duration);
        transition-timing-function: var(--ease-standard), var(--spring-dock);
    }

    .tl__detail.tl-detail-leave-to {
        opacity: 0;
    }
"""),
("            animation-duration: 0.15s !important;\n        }\n\n        .tl__detail.tl-detail-leave-active {","            transition: opacity 0.15s var(--exit-curve) !important;\n        }\n\n        .tl__detail.tl-detail-leave-active {"))
cut(TL,"@keyframes tl-detail {","/* ── PRM ──")
