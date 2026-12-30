from ed import *
import re
SC=",\n            scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);"
SC16=",\n                scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);"
# ---- menu
p=T+"src/components/_shared/menu/menu.css"; s=open(p).read()
print("menu legs",s.count(SC),s.count(SC16)); s=s.replace(SC,";").replace(SC16,";")
i=s.index("        /* THE FULL LEG SET IS LOAD-BEARING"); j=s.index("        transition:",i)
s=s[:i]+"""        /* THE FULL LEG SET IS LOAD-BEARING, and this rule is where it is decided.
           `transition` is a SHORTHAND: it RESETS the property list. On every row that
           composes both classes (rowClass.ts, the four DropdownMenu items, CommandItem)
           this list is the one that paints, and any leg missing here is a leg with zero
           frames whatever base.css declares.
           The clocks are the ladder's and are not minted here: the LIGHT legs ride
           `control-engage`'s RELEASE (the cooling — its ATTACK belongs to the hover rule
           below, because a transition reads its clock from the state it lands IN), and the
           lift rides the dock spring. */
"""+s[j:]
s=s.replace(""" (It is NOT `.tap-squish:active`: not one of the six rows
       that compose `.interactive-item` composes `.tap-squish`.) The lift""","""
       The lift""")
a=s.index("        /* The press keeps the row's size here"); b=s.index("    }\n}\n",a)
s=s[:a].rstrip()+"\n    }\n}\n"+s[b+len("    }\n}\n"):]
s=s.replace("""state report along with the motion — suppressing
               motion may not remove the acknowledgement. Same direction `.tap-squish`'s own
               PRM arm takes: the transform retires, the light answers. The lift is
               neutralized""","""state report along with the motion — suppressing
               motion may not remove the acknowledgement. The lift is neutralized""")
rm=s.index("    @media (prefers-reduced-motion: reduce) {\n        .glass-menu-row.glass-menu-row")
s=s[:rm]+"""    /* THE PRESS IS TONE. The row takes twice its highlight's tint while pressed, by finger,
       pointer or key, on the attack clock. Twice the tint leaves no room for a quieter ink,
       so while pressed every word on the row takes the row's own. */
    .glass-menu-row:is(:active, [data-press]):not([data-disabled]) {
        --muted-foreground: var(--accent-foreground);
        --destructive: var(--accent-foreground);
        --primary: var(--accent-foreground);
        --info: var(--accent-foreground);
        --success: var(--accent-foreground);
        --warning: var(--accent-foreground);
        background: oklch(from var(--section-color-5) l c h / calc(2 * var(--fill-selected)));
        color: var(--accent-foreground);
    }

"""+s[rm:]
open(p,"w").write(s)
# ---- base.css
p=T+"src/styles/utilities/base.css"; s=open(p).read()
s=s.replace("focus-ring, hairline-accent, interactive-item, tap-squish.","focus-ring, hairline-accent, interactive-item.")
s=s.replace("Interactive item (hover bg + focus ring + active scale)","Interactive item (hover and press fill + focus ring)")
s=s.replace("""       such recipe therefore carries the coherent set — `.tap-squish` / `.button` below,
       and `.glass-menu-row`""","""       such recipe therefore carries the coherent set, as `.glass-menu-row`
       does""")
s=s.replace("""        /* identity base */
        scale: 1;
        /* A row is pressed""","""        /* A row is pressed""")
i=s.index(",\n            /* The SPATIAL scale leg rides the"); j=s.index("    }\n",i); s=s[:i]+";\n"+s[j:]
i=s.index("       THE TOUCH ANSWER IS THE CONSUMER'S"); j=s.index("    @media (hover: hover) {",i)
s=s[:i]+"       The press below is outside the guard: it is the answer on touch. */\n"+s[j:]
s=s.replace(SC16,";")
i=s.index("    .interactive-item:active {"); j=s.index("    .interactive-item:disabled",i)
s=s[:i]+"""    /* The press deepens the hover's wash to the whole accent, by pointer or by key. */
    .interactive-item:is(:active, [data-press]) {
        background-color: var(--accent);
    }
"""+s[j:]
i=s.index("    /* ── Tap-squish"); s=s[:i].rstrip()+"\n}\n"
open(p,"w").write(s)
# ---- btn.css
p=T+"src/styles/utilities/btn.css"; s=open(p).read()
i=s.index("/* ── Hover scale ──"); j=s.index("/* ── Control transition recipe",i); s=s[:i]+s[j:]
s=s.replace("cluster — scale-on-hover, transition","cluster — transition")
s=s.replace("(no\n   `transform` leg — the press-squish is `.tap-squish`/`useLiquidPress`'s spring\n   job, the canonical split)","(no\n   `transform` leg: a press is tone)")
open(p,"w").write(s)
# ---- card
p=T+"src/components/card/styles.css"; s=open(p).read()
s=s.replace(",\n            /* the SPATIAL leg rides the press spring, never the light clock */\n            scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);",";").replace(SC16,";")
s=s.replace("""           list is restated rather than duration-patched — a bare
           `transition-duration` here would drag the SPATIAL press leg onto the
           light clock, and the two channels are not interchangeable. */""","""           list is restated. */""")
i=s.index("    /* Press is the SHIPPED vocabulary"); j=s.index("    /* ── ANATOMY",i)
s=s[:i]+"""    /* A press is a fill step, by pointer or by key: the card takes one hover rung past its
       hovered fill, selected or not. */
    .card[role="option"]:is(:active, [data-press]) {
        --card-fill: oklch(from var(--foreground) l c h / calc(var(--fill-hover) * 2));
    }

    .card[role="option"][data-selected="true"]:is(:active, [data-press]) {
        --card-fill: oklch(
            from var(--foreground) l c h / calc(var(--fill-hover) * 2 + var(--fill-selected))
        );
    }

"""+s[j:]
open(p,"w").write(s)
# ---- dialog
D="src/components/dialog/styles.css"
ed(D,
("            background-color var(--duration-fast) var(--ease-standard),\n            scale var(--spring-press-duration) var(--spring-press);\n    }\n\n    /* Hover and press are","            background-color var(--duration-fast) var(--ease-standard);\n    }\n\n    /* Hover and press are"),
("            scale: var(--scale-hover);\n",""),
('    :where([data-slot="dialog-close"]):active::before {','    :where([data-slot="dialog-close"]):is(:active, [data-press])::before {'),
("        scale: var(--scale-press);\n",""),
)
# ---- pager
P="src/components/pager-dots/PagerDots.vue"
ed(P,
("            background-color var(--duration-fast) var(--ease-standard),\n            scale var(--spring-press-duration) var(--spring-press);","            background-color var(--duration-fast) var(--ease-standard);"),
("            background: var(--pager-dot-hover);\n            scale: 1.14;","            background: var(--pager-dot-hover);"),
("    .goo-dot[data-press]::before {\n        scale: 0.97;","    .goo-dot[data-press]::before {\n        background: color-mix(in srgb, var(--foreground) 88%, transparent);"),
("""before this: the hover token was declared and README-promised with zero rules
       to read it, and the press squish scaled a childless transparent box. The pip is
       what a reader sees, so the pip is what responds — one step brighter and one
       step larger under the pointer, and it gives under the press. */""","""before this. The pip is what a reader sees, so the pip is what responds: one
       step nearer the ink under the pointer, and one more under a press. */"""),
)
# ---- sortable
S="src/components/sortable-list/styles.css"
ed(S,
("""            outline-color var(--duration-instant) var(--ease-standard),
            scale var(--spring-press-duration) var(--spring-press);
    }

    /* The grip""","""            background-color var(--duration-fast) var(--ease-standard),
            outline-color var(--duration-instant) var(--ease-standard);
    }

    /* The grip"""),
)
cut(S,"    .sortable-handle:active {","    /* The ONE house focus register","""    /* A press shows as a fill behind the glyph. */
    .sortable-handle:active {
        color: var(--foreground);
        background-color: oklch(from var(--foreground) l c h / var(--fill-selected));
    }

""")
# ---- control-bit
C="src/styles/glass/control-bit.css"
ed(C,
('<XRoot class="control-bit tap-squish" data-invalid=…>','<XRoot class="control-bit" data-invalid=…>'),
("""        /* Longhand legs on the FACE element. The host declares none, so no shorthand
           anywhere in this lane can clobber `.tap-squish`'s scale leg. */
""","""        /* The legs of the FACE element. The host declares none. */
"""),
("""paints a control as permanently pointed-at; `.tap-squish` is the coarse
       pointer's answer and every shell composes it. Both""","""paints a control as permanently pointed-at. The press is the coarse
       pointer's answer. Both"""),
(":not(:disabled, [data-disabled]):active .control-bit__face {",":not(:disabled, [data-disabled]):is(:active, [data-press]) .control-bit__face {"),
("""elsewhere. Both rungs answer on FILL rather than on scale, and that is a
       derivation, not a preference: `--lq-stretch-x` on a 20px object is 1.2px and
       4% of a 20px painted face is 0.8px, so a bit is below the scale channel's
       legible floor and the fill channel is the only one that can carry the answer.
""","""elsewhere. Both rungs answer on FILL.
"""),
)
s=open(T+C).read(); i=s.index("   NO TRANSITION TARGETS THE HOST"); j=s.index("   TOKENS MINTED: NONE",i)
s=s[:i]+"""   NO TRANSITION TARGETS THE HOST (ADJ-4 / G-BIT-ONE). Face, mark and thumb are
   different elements with their own transitions, and the press is the face's fill.

"""+s[j:]
open(T+C,"w").write(s)
for f in("checkbox/Checkbox.vue","switch/Switch.vue","radio-group/RadioGroupItem.vue","select/SelectTrigger.vue","configurator/ConfiguratorRow.vue"):
    q=T+"src/components/"+f; s=open(q).read()
    print(f,len(re.findall(r" tap-squish|tap-squish ",s))); s=re.sub(r"tap-squish | tap-squish","",s); open(q,"w").write(s)
ed("src/components/configurator/ConfiguratorLayer.vue",
("""                    // Glass-atoms section trigger: tap-squish press-spring +
                    // transition-control surface cross-fade + the canonical
                    // focus-ring under the full four-state contract. The press
                    // springs on the same register every band atom uses.
""","""                    // The section trigger: the control family's colour cross-fade
                    // (hover and press are fills, styles.css) and the focus ring.
"""),("'tap-squish transition-control","'transition-control"))
ed("src/components/configurator/styles.css",
("""                transparent
            );
        }
    }
    .configurator-layer-body[data-dividers]""","""                transparent
            );
        }
    }

    /* The press of both, outside the hover's guard: it is the answer on touch. */
    :is([data-slot="configurator-reset"], .configurator-layer-trigger):is(:active, [data-press]) {
        background: color-mix(
            in oklab,
            var(--foreground) calc(var(--fill-selected) * 100%),
            transparent
        );
        color: var(--foreground);
    }

    .configurator-layer-body[data-dividers]"""),
("""    .configurator-preset-chip.is-active {
""","""    @media (hover: hover) {
        .configurator-preset-chip:hover {
            background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 8%);
        }
    }
    .configurator-preset-chip:is(:active, [data-press]) {
        background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 16%);
    }
    .configurator-preset-chip.is-active {
"""))
# ---- control surface
ed("src/styles/glass/control-surfaces.css",
("""        --control-surface-fill: var(--control-surface-bg-hover);
    }

    /* SEATED""","""        --control-surface-fill: var(--control-surface-bg-hover);
    }
    /* The press deepens the hover's wash to the selected rung, by pointer or by key. */
    .control-surface:is(:active, [data-press]):not(:disabled, [data-disabled]) {
        --control-surface-fill: color-mix(
            in oklab,
            var(--foreground) calc(var(--fill-selected) * 100%),
            transparent
        );
    }

    /* SEATED"""),
("""        --control-surface-fill: color-mix(in oklab, var(--_tile-tone) 11%, transparent);
        background-color: transparent;
    }
""","""        --control-surface-fill: color-mix(in oklab, var(--_tile-tone) 11%, transparent);
        background-color: transparent;
    }
    .toggle-group__item.control-surface[data-shape="cell"]:is([aria-checked="true"], [aria-pressed="true"]):is(:active, [data-press]):not(:disabled) {
        --control-surface-fill: color-mix(in oklab, var(--_tile-tone) 14%, transparent);
        background-color: transparent;
    }
"""))
ed("src/components/toggle-group/styles.css",
("""        --_on-step: 4%;
        --control-surface-fill: transparent;
    }
""","""        --_on-step: 4%;
        --control-surface-fill: transparent;
    }

    /* A press: an item that is off lays the register's deeper wash under full ink, and one
       that is on takes its tint one step further. */
    .toggle-group__item[data-state="off"]:is(:active, [data-press]):not(:disabled) {
        color: var(--foreground);
    }
    .toggle-group__item[data-state="on"]:is(:active, [data-press]):not(:disabled) {
        --_on-step: 8%;
        --control-surface-fill: transparent;
    }
"""),
("the control surface's fill step; nothing scales on press;","the control surface's fill step, and so is the press;"))
# ---- tabs
ed("src/components/tabs/styles/segmented.css",
("""    .segmented-tab.is-disabled {
        opacity: 0.4;""","""    /* A press takes the label the rest of the way to the ink it arrives in. */
    .segmented-tabs .segmented-tab:not([data-active], .is-disabled):is(:active, [data-press]) {
        color: var(--foreground);
    }

    .segmented-tab.is-disabled {
        opacity: 0.4;"""),
("""        color: color-mix(in oklab, var(--foreground) 70%, transparent);
    }
}""","""        color: color-mix(in oklab, var(--foreground) 70%, transparent);
    }
    .segmented-tabs--underline .segmented-tab:is(:active, [data-press]) {
        color: var(--foreground);
    }
}"""))
# ---- disclosure
ed("src/components/_shared/disclosure/disclosure.css",
("""        background: var(--control-surface-bg-hover);
    }
""","""        background: var(--control-surface-bg-hover);
    }

    .disclosure-group-trigger:is(:active, [data-press]):not(:disabled, [data-disabled]) {
        background: color-mix(in oklab, var(--foreground) calc(var(--fill-selected) * 100%), transparent);
    }
"""))
# ---- data table
ed("src/components/data-table/styles.css",
("""    .data-table-sort > span {
        flex""","""    .data-table-sort:is(:active, [data-press]) {
        color: var(--foreground);
        background-color: color-mix(
            in oklab,
            var(--foreground) calc(var(--fill-selected) * 100%),
            transparent
        );
    }

    .data-table-sort > span {
        flex"""),
("""        background: var(--surface-tint-8);
    }
""","""        background: var(--surface-tint-8);
    }
    .data-table-row-interactive[data-press] {
        background: var(--surface-tint-15);
    }
"""),
("""        --data-table-stuck-tint: var(--surface-tint-8);
    }
""","""        --data-table-stuck-tint: var(--surface-tint-8);
    }
    .data-table-viewport[data-scrolled-inline] > table > tbody > .data-table-row-interactive[data-press] > :first-child {
        --data-table-stuck-tint: var(--surface-tint-15);
    }
"""))
# ---- expandable
ed("src/components/expandable-container/styles.css",
("""    .expandable-container [data-part="trigger"]:hover {
        color: var(--foreground);
    }
""","""    .expandable-container [data-part="trigger"]:hover {
        color: var(--foreground);
    }

    .expandable-container [data-part="trigger"]:is(:active, [data-press]) {
        color: var(--foreground);
        background-color: color-mix(in oklab, var(--card), var(--foreground) 12%);
    }
"""),
("""            color var(--duration-fast) var(--ease-standard),
            outline-color var(--duration-instant) var(--ease-standard);
    }

    .expandable-container [data-part="trigger"][data-position="left"]""","""            color var(--duration-fast) var(--ease-standard),
            background-color var(--duration-fast) var(--ease-standard),
            outline-color var(--duration-instant) var(--ease-standard);
    }

    .expandable-container [data-part="trigger"][data-position="left"]"""),
("""                color var(--duration-control) var(--ease-standard),
                outline-color""","""                color var(--duration-control) var(--ease-standard),
                background-color var(--duration-control) var(--ease-standard),
                outline-color"""))
# ---- toast action, scroll button
ed("src/components/toast/ToastAction.vue",("hover:bg-secondary disabled","hover:bg-secondary active:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_12%)] data-press:bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_12%)] disabled"))
ed("src/components/select/SelectScrollButton.vue",('"flex min-h-11 cursor-default items-center justify-center"','"select-scroll-button flex min-h-11 cursor-default items-center justify-center"'))
# ---- chip
ed("src/components/chip/glass-chip.css",
("""    /* A selected Chip keeps its size""","""    /* A Chip that takes a press answers it as a Button does: its plate steps toward the
       foreground under a pointer, and twice as far under a press, where the words take the
       full ink. */
    .glass-chip:is([data-selectable], [data-action]) {
        --_chip-step: 12%;
    }
    .dark .glass-chip:is([data-selectable], [data-action]) {
        --_chip-step: 8%;
    }
    @media (hover: hover) {
        .glass-chip:is([data-selectable], [data-action]):not([data-state="on"], :disabled, [data-disabled]):hover {
            background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) var(--_chip-step));
            color: var(--muted-foreground-strong);
        }
        .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):hover {
            --accent-band-strength: calc(var(--chip-tint-floor) + 14%);
        }
    }
    .glass-chip:is([data-selectable], [data-action]):not([data-state="on"], :disabled, [data-disabled]):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) calc(2 * var(--_chip-step)));
        color: var(--foreground);
    }
    .glass-chip[data-selectable][data-state="on"]:not(:disabled, [data-disabled]):is(:active, [data-press], :has(> .glass-chip__toggle[data-press])) {
        --accent-band-strength: calc(var(--chip-tint-floor) + 18%);
    }

    /* A selected Chip keeps its size"""),
("""        background: color-mix(in srgb, currentColor 10%, oklch(0.9 0.05 75 / 0));
        cursor: pointer;
    }
""","""        background: color-mix(in srgb, currentColor 10%, oklch(0.9 0.05 75 / 0));
        cursor: pointer;
        transition:
            background-color var(--duration-fast) var(--ease-standard),
            outline-color var(--duration-instant) var(--ease-standard);
    }

    .glass-chip__remove:is(:active, [data-press]) {
        background: color-mix(in srgb, currentColor 24%, oklch(0.9 0.05 75 / 0));
    }
"""))
# ---- dark mode toggle
ed("src/components/dark-mode-toggle/DarkModeToggle.vue",
("import { computed, mergeProps, ref, useAttrs, watchEffect }","import { computed, useAttrs, watchEffect }"),
('import { useLiquidPress } from "../../composables/motion/spring/useLiquidPress";\n',""),
("const button = ref<HTMLElement | null>(null);\nconst press = useLiquidPress({ el: button, squish: false });\n",""),
("/* A wrapper's own pointer, key and blur handlers run first, then the press's: the two\n   are chained, never one written over the other. */\n",""),
('        ref="button"\n',""),
("        :data-press-armed=\"press.armed.value ? '' : undefined\"\n        :style=\"press.pressStyle.value\"\n        v-bind=\"mergeProps(forwardedAttrs, press.handlers)\"\n",'        v-bind="forwardedAttrs"\n'))
ed("src/components/dark-mode-toggle/dark-mode-toggle.css",("""            opacity: 1;
        }
    }
""","""            opacity: 1;
        }
    }

    .dark-mode-toggle-button:is(:active, [data-press]) {
        background: var(--surface-tint-18);
        opacity: 1;
    }
"""))
# ---- easing
cut("src/components/easing/EasingPicker.vue","                <!-- THE PRESS ANSWER.","                <circle\n","""                <!-- A held handle answers in tone: a pointer-captured drag suppresses
                     `:active`, so the drag state is the press here. -->
""")
ed("src/components/easing/EasingPicker.vue",
("""                        'focus-ring tap-squish fill-foreground stroke-background',
                        '[transform-box:fill-box] motion-reduce:transition-none',
                        dragIndex === index
                            ? 'cursor-grabbing scale-(--scale-press)'
                            : 'cursor-grab',
""","""                        'focus-ring stroke-background transition-[fill,outline-color] duration-(--duration-fast)',
                        dragIndex === index
                            ? 'cursor-grabbing fill-foreground/70'
                            : 'cursor-grab fill-foreground',
"""),('                    data-press-armed=""\n',""))
cut("src/components/easing/README.md","The handles answer a press with","## Preview authority","""The handles answer a press in tone: a held handle's fill steps back from the full ink, with
`grab` and `grabbing`. A pointer-captured drag suppresses `:active`, so the drag state is the
press here.

Under `prefers-reduced-motion: reduce` the sweep is never armed: the finished plot arrives on
the frame the curve changes, with no un-drawn state to see.

""")
# ---- timeline
TL="src/components/timeline/Timeline.vue"
ed(TL,('import { useLiquidPress } from "../../composables/motion/spring/useLiquidPress";\n',""),
('                    :style="pressed === i ? press.pressStyle.value : undefined"\n',""),
("onMarkLeave(seg); endPress()","onMarkLeave(seg)"),
('                    @pointerdown="onMarkDown($event, i)"\n                    @pointerup="endPress()"\n                    @pointercancel="endPress()"\n',""),
("    maxStretch: () => scaleHover(),","    maxStretch: () => MAX_SWELL,"),
("capped at\n       `--scale-hover` and paired","capped at\n       `MAX_SWELL` and paired"),
("""        /* The hover's swell and fill ease on the control family's clock, which never
           overshoots. */
        transition:
            scale var(--engage-control-engage-release) var(--ease-standard),
            background-color""","""        /* A hover and a press are fills, on the control family's clock. */
        transition:
            background-color"""),
("""            scale: var(--scale-hover);
            background: color-mix(
                in oklab,
                var(--tl-accent) calc(var(--fill-hover) * 100%),
                var(--card)
            );
        }

        .tl__mark[data-state="completed"]:hover .tl__disc {
            background: var(--tl-accent);
        }
    }
""","""            background: color-mix(
                in oklab,
                var(--tl-accent) calc(var(--fill-selected) * 100%),
                var(--card)
            );
        }

        .tl__mark[data-state="completed"]:hover .tl__disc {
            background: color-mix(in oklab, var(--tl-accent), var(--foreground) 10%);
        }
    }

    /* A press takes the disc twice as far as a hover, by pointer or by key. */
    .tl__mark:is(:active, [data-press]) .tl__disc {
        background: color-mix(
            in oklab,
            var(--tl-accent) calc(2 * var(--fill-selected) * 100%),
            var(--card)
        );
    }

    .tl__mark[data-state="completed"]:is(:active, [data-press]) .tl__disc {
        background: color-mix(in oklab, var(--tl-accent), var(--foreground) 20%);
    }
"""),
("        .tl__mark:hover .tl__disc {\n            scale: 1;\n        }\n\n        /* The disc holds its size, and its fill still fades, on the control clock. */","        /* The disc's fill still fades, on the control clock. */"),
)
cut(TL,"// ── PRESS: the public register","// ── #detail: the effective span")
cut(TL,"/**\n * The cap for ALL THREE","/**\n * THE MENISCUS","""/** The cap of the meniscus stretch and of the swell of a mark the front crosses. */
const MAX_SWELL = 1.08;

const rootRef = ref<HTMLElement>();

""")
# ---- tokens
p=T+"src/styles/tokens/scale-paper.css"; s=open(p).read()
i=s.index("    --scale-hover: 1.08;"); j=s.index("    /* The indicator's OWN travel",i)
s=s[:i]+"""    /* The dock seats' press. */
    --scale-press-dock: 0.96;

"""+s[j:]; open(p,"w").write(s)
ed("src/styles/tokens/manifest.ts",('"--scale-hover", "--scale-press",',''))
ed("src/composables/motion/index.ts",('export * from "./spring/useLiquidPress";\n',''))
ed("src/index.ts",("useSpring, useLiquidPress,                 ","useSpring,                                 "))
ed("src/components/sortable-list/styles.css",("calc(2 - var(--scale-press))","1.04"))
