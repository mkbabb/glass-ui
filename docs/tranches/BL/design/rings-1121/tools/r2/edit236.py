# edit236.py <tree>: round 2's completion of row 236 (every ring that restates the house
# ring rests clear and tweens its ink), as exact replacements in the tree's src.
import sys, os
T = sys.argv[1]
LEG = "outline-color var(--duration-instant) var(--ease-standard)"
REST = "var(--focus-ring-width) var(--_focus-ring-rest) transparent"
def rep(path, old, new, count=1):
    p = os.path.join(T, path)
    s = open(p).read()
    n = s.count(old)
    assert n == count, f"{path}: {n} matches for {old[:70]!r}"
    open(p, "w").write(s.replace(old, new))

# ── the shared rest: base.css ───────────────────────────────────────────────
rep("src/styles/utilities/base.css",
'''    /* The ring rests as a clear outline of its own width and offset, so focus tweens its
       ink in and out rather than cutting it. The tween weighs nothing: a control that
       writes its own `transition` lists `outline-color` in it, and this serves the rest. */
    .focus-ring {
        outline: var(--focus-ring-width) solid transparent;
        outline-offset: 2px;
    }''',
f'''    /* THE RING AT REST. Every ring rests as a clear outline of its own width and place,
       so focus tweens its ink in and out rather than cutting it, and no width or offset
       moves. A rule that draws a ring reads its resting style from `--_focus-ring-rest`:
       solid, or none under forced colours, where the clear ink would be painted in the
       system's. The tween weighs nothing: a control that writes its own `transition`
       lists `outline-color` in it, and this serves the rest. */
    :root {{
        --_focus-ring-rest: solid;
    }}
    @media (forced-colors: active) {{
        :root {{
            --_focus-ring-rest: none;
        }}
    }}
    .focus-ring {{
        outline: {REST};
        outline-offset: 2px;
    }}''')

# the popover plate utility
rep("src/styles/utilities/base.css",
'''           the same outline `.focus-ring` draws. */
    }
    .popover-content:focus-visible {''',
f'''           the same outline `.focus-ring` draws, at rest clear. */
        outline: {REST};
        outline-offset: 2px;
        transition: {LEG};
    }}
    .popover-content:focus-visible {{''')

# .interactive-item: rest, its lists and its reduced list
rep("src/styles/utilities/base.css",
'''        --_transition-reduced:
            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard),
            border-color var(--duration-control) var(--ease-standard),
            box-shadow var(--duration-control) var(--ease-standard);
        transition:
            background-color var(--engage-control-engage-release) var(--ease-standard),
            color var(--engage-control-engage-release) var(--ease-standard),
            border-color var(--engage-control-engage-release) var(--ease-standard),
            box-shadow var(--engage-control-engage-release) var(--ease-standard),
            /* The SPATIAL scale leg rides the''',
f'''        --_transition-reduced:
            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard),
            border-color var(--duration-control) var(--ease-standard),
            box-shadow var(--duration-control) var(--ease-standard),
            {LEG};
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition:
            background-color var(--engage-control-engage-release) var(--ease-standard),
            color var(--engage-control-engage-release) var(--ease-standard),
            border-color var(--engage-control-engage-release) var(--ease-standard),
            box-shadow var(--engage-control-engage-release) var(--ease-standard),
            {LEG},
            /* The SPATIAL scale leg rides the''')
rep("src/styles/utilities/base.css",
'''        .interactive-item:hover {
            background-color: color-mix(in srgb, var(--accent) 50%, transparent);
            transition:
                background-color var(--engage-control-engage-attack)
                    var(--ease-standard),
                color var(--engage-control-engage-attack) var(--ease-standard),
                border-color var(--engage-control-engage-attack) var(--ease-standard),
                box-shadow var(--engage-control-engage-attack) var(--ease-standard),
                scale''',
f'''        .interactive-item:hover {{
            background-color: color-mix(in srgb, var(--accent) 50%, transparent);
            transition:
                background-color var(--engage-control-engage-attack)
                    var(--ease-standard),
                color var(--engage-control-engage-attack) var(--ease-standard),
                border-color var(--engage-control-engage-attack) var(--ease-standard),
                box-shadow var(--engage-control-engage-attack) var(--ease-standard),
                {LEG},
                scale''')

# ── the menu row: every list it writes ──────────────────────────────────────
M = "src/components/_shared/menu/menu.css"
rep(M,
'''        --_transition-reduced:
            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard),
            border-color var(--duration-control) var(--ease-standard),
            box-shadow var(--duration-control) var(--ease-standard);
        min-block-size''',
f'''        --_transition-reduced:
            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard),
            border-color var(--duration-control) var(--ease-standard),
            box-shadow var(--duration-control) var(--ease-standard),
            {LEG};
        min-block-size''')
rep(M,
'''            box-shadow var(--engage-control-engage-release) var(--ease-standard),
            translate var(--spring-dock-duration) var(--spring-dock),''',
f'''            box-shadow var(--engage-control-engage-release) var(--ease-standard),
            {LEG},
            translate var(--spring-dock-duration) var(--spring-dock),''')
rep(M,
'''            box-shadow var(--engage-control-engage-attack) var(--ease-standard),
            translate var(--spring-dock-duration) var(--spring-dock),''',
f'''            box-shadow var(--engage-control-engage-attack) var(--ease-standard),
            {LEG},
            translate var(--spring-dock-duration) var(--spring-dock),''')
rep(M,
'''                box-shadow var(--engage-control-engage-attack) var(--ease-standard),
                translate var(--spring-dock-duration) var(--spring-dock),''',
f'''                box-shadow var(--engage-control-engage-attack) var(--ease-standard),
                {LEG},
                translate var(--spring-dock-duration) var(--spring-dock),''')

# ── the disclosure and menu triggers: r1's rests read the shared style ──────
rep("src/components/_shared/disclosure/disclosure.css",
'''        outline: var(--focus-ring-width) solid transparent;
        outline-offset: 2px;''',
f'''        outline: {REST};
        outline-offset: 2px;''')
rep("src/styles/glass/overlay-plate.css",
'''        outline: var(--focus-ring-width) solid transparent;
        outline-offset: var(--focus-ring-width);''',
f'''        outline: {REST};
        outline-offset: var(--focus-ring-width);''')

# ── the control surface's reduced list ──────────────────────────────────────
rep("src/styles/glass/control-surfaces.css",
'''            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard);
        transition:''',
f'''            background-color var(--duration-control) var(--ease-standard),
            color var(--duration-control) var(--ease-standard),
            {LEG};
        transition:''')

# ── the switch family's face ────────────────────────────────────────────────
C = "src/styles/glass/control-bit.css"
rep(C,
'''        box-shadow: var(--glass-rim-top), var(--glass-rim-bottom);
        /* Longhand legs on the FACE element.''',
f'''        box-shadow: var(--glass-rim-top), var(--glass-rim-bottom);
        /* The ring at rest (`.focus-ring`), on the face that carries it. */
        outline: {REST};
        outline-offset: 2px;
        /* Longhand legs on the FACE element.''')
rep(C,
'''       threading through the item. Declared AFTER the focus rule so the destructive
       recolour reaches the outline at equal specificity. */
    :is(.control-bit[data-invalid], [data-invalid] .control-bit) .control-bit__face {
        border-color: var(--destructive);
        outline-color: var(--destructive);
    }''',
'''       threading through the item. The ring rests clear on every face, so the
       destructive ink reaches the outline only under focus, from the arm after the
       focus rule, which outranks it. */
    :is(.control-bit[data-invalid], [data-invalid] .control-bit) .control-bit__face {
        border-color: var(--destructive);
    }
    :is(.control-bit[data-invalid], [data-invalid] .control-bit):focus-visible .control-bit__face {
        outline-color: var(--destructive);
    }''')

# ── the field ───────────────────────────────────────────────────────────────
F = "src/components/_shared/field/control.css"
rep(F,
'''        /* The ring's RESTING colour, at ZERO alpha. `outline-color`'s initial
           value is `currentColor` — fully opaque `--foreground` — so without
           this the transition below ran the ring from opaque INK down to the
           0.48 rung: the ring flashed in at full mass and faded back (measured
           mid-flight at 0.571). Interpolation is premultiplied, so a zero-alpha
           start fades IN without passing through a colour. */
        outline-color: transparent;''',
f'''        /* The ring at rest (`.focus-ring`): clear, at its width and place, so it fades
           in and out. `outline-color`'s initial value is `currentColor`, opaque ink, so
           a ring with no resting colour flashed in at full mass and faded back.
           Interpolation is premultiplied, so a zero-alpha start fades in without passing
           through a colour. */
        outline: {REST};
        outline-offset: 2px;''')

# ── the Slider (unlayered, so its own lists hold under reduced motion too) ──
S = "src/components/slider/styles.css"
rep(S,
'''    transition:
        background var(--duration-fast) var(--ease-standard),
        border-color var(--duration-fast) var(--ease-standard);
}''',
f'''    transition:
        background var(--duration-fast) var(--ease-standard),
        border-color var(--duration-fast) var(--ease-standard),
        {LEG};
}}''')
rep(S,
'''    transition:
        transform var(--spring-press-duration) var(--spring-press),
        box-shadow var(--duration-fast) var(--ease-standard);
}''',
f'''    transition:
        transform var(--spring-press-duration) var(--spring-press),
        box-shadow var(--duration-fast) var(--ease-standard),
        {LEG};
}}''')
rep(S,
'''.glass-slider:not([data-variant="spectrum"]):has(:focus-visible) .slider-track {''',
f'''/* Each ring rests clear at its place (`.focus-ring`), so focus tweens its ink: the
   track's, a range's ends' and the spectrum thumb's. */
.glass-slider:not([data-variant="spectrum"]) .slider-track,
.glass-slider[data-range]:not([data-variant="spectrum"]) .slider-thumb,
.glass-slider[data-variant="spectrum"] .slider-thumb {{
    outline: {REST};
    outline-offset: 2px;
}}

.glass-slider:not([data-variant="spectrum"]):has(:focus-visible) .slider-track {{''')

# ── the sortable handle ─────────────────────────────────────────────────────
rep("src/components/sortable-list/styles.css",
'''        color: oklch(from var(--foreground) l c h / var(--ink-perimeter));
        transition:
            color var(--spring-press-duration) var(--spring-press),
            scale var(--spring-press-duration) var(--spring-press);
    }''',
f'''        color: oklch(from var(--foreground) l c h / var(--ink-perimeter));
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition:
            color var(--spring-press-duration) var(--spring-press),
            {LEG},
            scale var(--spring-press-duration) var(--spring-press);
    }}''')

# ── the Timeline mark ───────────────────────────────────────────────────────
rep("src/components/timeline/Timeline.vue",
'''        /* Round at rest, so the focus ring follows the disc and focus changes no shape. */
        border-radius: var(--radius-pill);
        background: none;
        cursor: pointer;
    }''',
f'''        /* Round at rest, so the focus ring follows the disc and focus changes no shape. */
        border-radius: var(--radius-pill);
        background: none;
        cursor: pointer;
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition: {LEG};
    }}''')

# ── SegmentedTabs ───────────────────────────────────────────────────────────
G = "src/components/tabs/styles/segmented.css"
rep(G,
'''        --_transition-reduced: color var(--duration-control) var(--ease-standard);
        position: relative;''',
f'''        --_transition-reduced:
            color var(--duration-control) var(--ease-standard),
            {LEG};
        position: relative;''')
rep(G,
'''        color: color-mix(in oklab, var(--muted-foreground), var(--glass-capsule-warm) 12%);
        transition: color var(--duration-fast) var(--ease-standard);
    }''',
f'''        color: color-mix(in oklab, var(--muted-foreground), var(--glass-capsule-warm) 12%);
        transition:
            color var(--duration-fast) var(--ease-standard),
            {LEG};
    }}''')
rep(G,
'''    /* The house ring (utilities/base.css), drawn just inside the tab's own stadium: the
       strip's trim is narrower than a ring drawn outside it, and an overflowing strip
       clips at its edge. */
    .segmented-tab:focus-visible {''',
f'''    /* The house ring (utilities/base.css), drawn just inside the tab's own stadium: the
       strip's trim is narrower than a ring drawn outside it, and an overflowing strip
       clips at its edge. It rests clear at its place, so focus tweens its ink. */
    .segmented-tab {{
        outline: {REST};
        outline-offset: calc(-1 * var(--focus-ring-width));
    }}
    .segmented-tab:focus-visible {{''')
rep(G,
'''    .segmented-tabs--underline .segmented-tab:focus-visible {
        outline-offset: -4px;
    }''',
'''    .segmented-tabs--underline .segmented-tab,
    .segmented-tabs--underline .segmented-tab:focus-visible {
        outline-offset: -4px;
    }''')

# ── the option Card ─────────────────────────────────────────────────────────
rep("src/components/card/styles.css",
'''            border-color var(--engage-control-engage-release) var(--ease-standard),
            /* the SPATIAL leg rides the press spring, never the light clock */''',
f'''            border-color var(--engage-control-engage-release) var(--ease-standard),
            {LEG},
            /* the SPATIAL leg rides the press spring, never the light clock */''')
rep("src/components/card/styles.css",
'''    .card[role="option"]:focus-visible {
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: 2px;
    }''',
f'''    .card[role="option"] {{
        outline: {REST};
        outline-offset: 2px;
    }}
    .card[role="option"]:focus-visible {{
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: 2px;
    }}''')

# ── the command field and palette ───────────────────────────────────────────
K = "src/components/command/styles.css"
rep(K,
'''    .command__input-wrapper[data-register="field"] {
        flex: none;
        block-size: var(--control-h-md);
        border-radius: var(--radius-pill);
    }''',
f'''    .command__input-wrapper[data-register="field"] {{
        flex: none;
        block-size: var(--control-h-md);
        border-radius: var(--radius-pill);
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition: {LEG};
    }}''')
rep(K,
'''        border-block-end: 1px solid
            color-mix(in oklab, var(--foreground) calc(var(--ink-seam) * 100%), transparent);
        position: relative;
    }''',
f'''        border-block-end: 1px solid
            color-mix(in oklab, var(--foreground) calc(var(--ink-seam) * 100%), transparent);
        position: relative;
    }}

    /* The palette's ring (below) rests clear on its own layer, so focus tweens its ink. */
    .command__input-wrapper[data-register="palette"]::after {{
        content: "";
        position: absolute;
        inset: 4px;
        border-radius: calc(var(--radius-card) - 4px);
        outline: {REST};
        outline-offset: calc(-1 * var(--focus-ring-width));
        pointer-events: none;
        transition: {LEG};
    }}''')
rep(K,
'''    .command__input-wrapper[data-register="palette"]:has(.command__input:focus-visible)::after {
        content: "";
        position: absolute;
        inset: 4px;
        border-radius: calc(var(--radius-card) - 4px);
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: calc(-1 * var(--focus-ring-width));
        pointer-events: none;
    }''',
'''    .command__input-wrapper[data-register="palette"]:has(.command__input:focus-visible)::after {
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
    }''')

# ── the Dialog's close ──────────────────────────────────────────────────────
rep("src/components/dialog/styles.css",
'''        color: var(--foreground);
        cursor: pointer;
        isolation: isolate;
    }''',
f'''        color: var(--foreground);
        cursor: pointer;
        isolation: isolate;
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition: {LEG};
    }}''')

# ── the input bar ───────────────────────────────────────────────────────────
rep("src/styles/utilities/components.css",
'''        transition:
            box-shadow var(--duration-fast) var(--ease-standard),
            border-color var(--duration-fast) var(--ease-standard);
    }
    .input-bar:focus-within {''',
f'''        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition:
            box-shadow var(--duration-fast) var(--ease-standard),
            border-color var(--duration-fast) var(--ease-standard),
            {LEG};
    }}
    .input-bar:focus-within {{''')

# ── DarkModeToggle ──────────────────────────────────────────────────────────
rep("src/components/dark-mode-toggle/dark-mode-toggle.css",
'''        opacity: 0.8;
        cursor: pointer;
        transition:
            opacity var(--duration-fast) var(--ease-standard),
            background-color var(--duration-fast) var(--ease-standard),
            box-shadow var(--duration-fast) var(--ease-standard);
    }''',
f'''        opacity: 0.8;
        cursor: pointer;
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition:
            opacity var(--duration-fast) var(--ease-standard),
            background-color var(--duration-fast) var(--ease-standard),
            box-shadow var(--duration-fast) var(--ease-standard),
            {LEG};
    }}''')

# ── the enlarged view's trigger ─────────────────────────────────────────────
E = "src/components/expandable-container/styles.css"
rep(E,
'''        backdrop-filter: var(--glass-blur-wash);
        transition: color var(--duration-fast) var(--ease-standard);
    }''',
f'''        backdrop-filter: var(--glass-blur-wash);
        /* The ring at rest (`.focus-ring`). */
        outline: {REST};
        outline-offset: 2px;
        transition:
            color var(--duration-fast) var(--ease-standard),
            {LEG};
    }}''')
rep(E,
'''            --_transition-reduced: color var(--duration-control) var(--ease-standard);''',
f'''            --_transition-reduced:
                color var(--duration-control) var(--ease-standard),
                {LEG};''')

# ── Constellation and the music staff's own rings ───────────────────────────
rep("src/components/constellation/Constellation.vue",
'''    .constellation[role="button"]:focus-visible {
        outline: 2px solid var(--focus-ring-color);
        outline-offset: 2px;
    }''',
f'''    /* The ring rests clear at its place (`.focus-ring`), so focus tweens its ink. */
    .constellation[role="button"] {{
        outline: 2px var(--_focus-ring-rest) transparent;
        outline-offset: 2px;
        transition: {LEG};
    }}

    .constellation[role="button"]:focus-visible {{
        outline: 2px solid var(--focus-ring-color);
        outline-offset: 2px;
    }}''')
rep("src/components/music-staff/styles.css",
'''    .music-staff__window:focus-visible {
        outline: 2px solid var(--_music-staff-accent);
        outline-offset: 3px;
    }''',
f'''    /* The ring rests clear at its place (`.focus-ring`), so focus tweens its ink. */
    .music-staff__window {{
        outline: 2px var(--_focus-ring-rest) transparent;
        outline-offset: 3px;
        transition: {LEG};
    }}

    .music-staff__window:focus-visible {{
        outline: 2px solid var(--_music-staff-accent);
        outline-offset: 3px;
    }}''')

# ── DataTable rows and cards (roving `.focus-ring`) ─────────────────────────
D = "src/components/data-table/styles.css"
rep(D,
'''    .data-table-row-interactive {
        cursor: pointer;
        transition: background-color var(--duration-fast) var(--ease-standard);
    }''',
f'''    .data-table-row-interactive {{
        cursor: pointer;
        transition:
            background-color var(--duration-fast) var(--ease-standard),
            {LEG};
    }}''')
rep(D,
'''            border-color var(--duration-fast) var(--ease-standard),
            box-shadow var(--duration-fast) var(--ease-standard);
    }''',
f'''            border-color var(--duration-fast) var(--ease-standard),
            box-shadow var(--duration-fast) var(--ease-standard),
            {LEG};
    }}''')

# ── FadingScroll: the ring and the four bands that hold it whole ────────────
# The bands rest at no size and open to the ring's width with its ink, on its clock,
# so neither the ring nor the bands cut.
B = "src/styles/utilities/base-misc.css"
s = open(os.path.join(T, B)).read()
# the three resting masks gain the four bands at no size
s = s.replace("""        mask-image: linear-gradient(
            to right,
            transparent 0,
            black var(--fade-start),
            black calc(100% - var(--fade-end)),
            transparent 100%
        );
    }""", """        mask-image:
            linear-gradient(
                to right,
                transparent 0,
                black var(--fade-start),
                black calc(100% - var(--fade-end)),
                transparent 100%
            ),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black);
    }""")
s = s.replace("""        mask-image: linear-gradient(
            to bottom,
            transparent 0,
            black var(--fade-start),
            black calc(100% - var(--fade-end)),
            transparent 100%
        );
    }""", """        mask-image:
            linear-gradient(
                to bottom,
                transparent 0,
                black var(--fade-start),
                black calc(100% - var(--fade-end)),
                transparent 100%
            ),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black);
    }""")
open(os.path.join(T, B), "w").write(s)
rep(B,
"""    /* The port is a Tab stop. Its ring is the house ring, drawn inside the port, since
       the mask clips whatever paints outside the port's box. While it is focused, four
       more mask layers hold the ring's band opaque along each edge, so the fade keeps
       its place and the ring shows whole. */
    .fading-scroll:focus-visible {
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: calc(-1 * var(--focus-ring-width));
        mask-size:
            100% 100%,
            100% var(--focus-ring-width),
            100% var(--focus-ring-width),
            var(--focus-ring-width) 100%,
            var(--focus-ring-width) 100%;
        mask-position: 0 0, top, bottom, left, right;
        mask-repeat: no-repeat;
    }""",
f"""    /* The port is a Tab stop. Its ring is the house ring, drawn inside the port, since
       the mask clips whatever paints outside the port's box. Four more mask layers hold
       the ring's band opaque along each edge, so the fade keeps its place and the ring
       shows whole. At rest the ring is clear (`.focus-ring`) and the bands have no
       size; focus opens the bands as it inks the ring, on the ring's clock. */
    .fading-scroll {{
        outline: {REST};
        outline-offset: calc(-1 * var(--focus-ring-width));
        mask-size: 100% 100%, 100% 0, 100% 0, 0 100%, 0 100%;
        mask-position: 0 0, top, bottom, left, right;
        mask-repeat: no-repeat;
        /* Its legs under reduced motion too (utilities/a11y-overrides.css). */
        --_transition-reduced:
            {LEG},
            mask-size var(--duration-instant) var(--ease-standard);
        transition:
            {LEG},
            mask-size var(--duration-instant) var(--ease-standard);
    }}
    .fading-scroll:focus-visible {{
        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        mask-size:
            100% 100%,
            100% var(--focus-ring-width),
            100% var(--focus-ring-width),
            var(--focus-ring-width) 100%,
            var(--focus-ring-width) 100%;
    }}""")
rep(B,
"""    .fading-scroll--x:focus-visible {
        mask-image:
            linear-gradient(
                to right,
                transparent 0,
                black var(--fade-start),
                black calc(100% - var(--fade-end)),
                transparent 100%
            ),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black);
    }
    .fading-scroll--y:focus-visible {
        mask-image:
            linear-gradient(
                to bottom,
                transparent 0,
                black var(--fade-start),
                black calc(100% - var(--fade-end)),
                transparent 100%
            ),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black),
            linear-gradient(black, black);
    }

""", "")

# ── reduced motion: a ring's ink fades (it moves nothing) ───────────────────
A = "src/styles/utilities/a11y-overrides.css"
rep(A,
"""        :where(:root:not([data-glass-scheme-flip]))
            :where(
                .control-surface,""",
"""        /* A ring's ink fades as well: it moves nothing. A ring whose control states its
           own reduced list (below, which comes later and wins) carries the leg there. */
        :where(:root:not([data-glass-scheme-flip]))
            :where(
                .focus-ring,
                .disclosure-trigger,
                .menu__trigger,
                .popover-content,
                .input-bar,
                .card[role="option"],
                .command__input-wrapper,
                [data-slot="dialog-close"],
                .dark-mode-toggle-button,
                .sortable-handle,
                .tl__mark,
                .constellation,
                .music-staff__window
            ),
        :where(:root:not([data-glass-scheme-flip])) .command__input-wrapper::after {
            transition: outline-color var(--duration-instant) var(--ease-standard);
        }

        :where(:root:not([data-glass-scheme-flip]))
            :where(
                .control-surface,""")
rep(A,
"""                .segmented-tab,
                .expandable-container [data-part="trigger"]
            ) {""",
"""                .segmented-tab,
                .fading-scroll,
                .expandable-container [data-part="trigger"]
            ) {""")
rep(A,
"""   - A control (a control surface, a menu row, a dock control, a checkbox, radio or
     switch face and mark, a switch's thumb, a field, a tab, the enlarged view's trigger)""",
"""   - A focus ring's ink fades in and out on its own clock, as it does with motion on: a
     colour fade moves nothing.
   - A control (a control surface, a menu row, a dock control, a checkbox, radio or
     switch face and mark, a switch's thumb, a field, a tab, a scroller, the enlarged
     view's trigger)""")
# r1's resting arm under forced colours is the shared `--_focus-ring-rest` now
rep(A,
"""        /* A ring at rest is a clear outline (`.focus-ring`), and forced colours would
           paint it in the system ink; at rest it is none. */
        .focus-ring:not(:focus-visible),
        .disclosure-trigger:not(:focus-visible),
        .menu__trigger:not(:focus-visible) {
            outline-style: none;
        }

""", "")
print("ok")
