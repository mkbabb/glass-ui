import re
def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
sub('src/components/music-staff/styles.css',[('''        --glass-veil-ink: oklch(from var(--_music-staff-folio) 0.34 c h);
        border-radius: var(--radius-panel);
        color: var(--_music-staff-ink);
    }''','''        --glass-veil-ink: var(--_music-staff-folio);
        border-radius: var(--radius-panel);
        color: var(--_music-staff-ink);
    }
    :where(.dark) .music-staff[data-material="folio"] .music-staff__window {
        --glass-veil-ink: oklch(from var(--_music-staff-folio) 0.34 c h);
    }''')])
sub('src/components/sheet/styles.css',[('''    :where([data-slot="glass-graded-halo"][data-modal="false"]) {''','''    :where(.dark [data-slot="glass-graded-halo"]) {
        --_halo-ink: var(--glass-plate-overlay);
    }
    :where([data-slot="glass-graded-halo"][data-modal="false"]) {''')])
# the glass Button's hover and press: one fill step in both modes
p='src/components/button/styles.css'
t=open(p).read()
t=t.replace('''        /* The glass plate's hover step, read by the hover and by the reduced-motion
           press below, which steps on from it. */
        --button-hover-veil: calc(var(--glass-veil-resting) * 1.1);
''','')
i=t.index('        /* The glass plate answers hover the way a dock seat does:'); j=t.index('        .button[data-emphasis="quiet"]:hover:not(:disabled')
t=t[:i]+'''        /* The glass plate answers hover by its fill, which steps toward the foreground: by
           8% in dark, the dock seat's own dark hover (tokens/dark-arm.css), and by 12% in
           light, the seat's light one (tokens/sizing.css). The step is one mix on the
           capsule's rest fill (`--glass-capsule-rest`, glass/glass-capsule.css), so a
           host's own fill, the warm floor and a tone tint all step with it, on the
           tweened background-color. Neither endpoint is spelled as a `color-mix()`, and
           only the fill holds one, which WebKit applies. Nothing follows the pointer. */
        .button:is([data-emphasis="primary"], [data-emphasis="secondary"]):hover:not(
                :disabled,
                [aria-disabled="true"],
                [data-loading]
            ) {
            background-color: color-mix(
                in oklab,
                var(--glass-capsule-rest),
                var(--foreground) var(--_button-hover-step)
            );
        }

'''+t[j:]
i=t.index('    /* Under reduced motion a press keeps the box\'s size'); j=t.index('        /* A destructive glass Button\'s words step with its plate.')
t=t[:i]+'''    /* Under reduced motion a press keeps the box's size (`useLiquidPress` writes no
       scale there), so the glass arms show it as a fill step past the hover, twice the
       hover's: a coarse pointer has no hover, and a smaller step reads 1.6 to 2.4 in
       oklab past one, under what an eye takes for a press. */
    @media (prefers-reduced-motion: reduce) {
        .button:is([data-emphasis="primary"], [data-emphasis="secondary"]):active:not(
                :disabled,
                [aria-disabled="true"]
            ) {
            background-color: color-mix(
                in oklab,
                var(--glass-capsule-rest),
                var(--foreground) calc(2 * var(--_button-hover-step))
            );
        }

'''+t[j:]
t=t.replace('''        /* Its colour legs under reduced motion (utilities/a11y-overrides.css): the fill,''','''        /* The glass plate's hover step toward the foreground; a press doubles it. */
        --_button-hover-step: 12%;
        /* Its colour legs under reduced motion (utilities/a11y-overrides.css): the fill,''',1)
i=t.index('    .button[data-emphasis="quiet"],\n    .button[data-emphasis="text"] {\n        --button-edge: transparent;')
k=t.rindex('    /* ── The chromeless pair',0,i)
t=t[:k]+'''    :where(.dark) .button {
        --_button-hover-step: 8%;
    }

'''+t[k:]
open(p,'w').write(t)
# one field surface
sub('src/styles/tokens/glass.css',[
('''       material at rest instead of a per-control fork. The register adopts the WARMER
       rung (the no-gray choice); per-control recipes read these tokens and fork
       nothing. The hover lift is the quiet plate with its ink 35% of the way to the
       resting rung's alpha, so every control brightens in lockstep. It is one plate
       mix, not a mix of the two plates: a `color-mix()` whose two arms each hold a
       `color-mix()` aborts the page in WebKit. */
    --control-surface-bg:        var(--glass-plate-quiet);''','''       material at rest instead of a per-control fork: the form-well fill,
       `--input-on-glass`, so a Select trigger holding a value and an Input beside it are
       one surface. Per-control recipes read these tokens and fork nothing. The hover is
       the page's ink at 8%, laid over the fill (glass/control-surfaces.css), so every
       control answers in lockstep in both modes. */
    --control-surface-bg:        var(--input-on-glass);'''),
])
t=open('src/styles/tokens/glass.css').read()
t=re.sub(r'    --control-surface-bg-hover:  color-mix\(.*\n','    --control-surface-bg-hover:  color-mix(in oklab, var(--foreground) 8%, transparent);\n',t)
open('src/styles/tokens/glass.css','w').write(t)
sub('src/styles/tokens/dark-arm.css',[('''    /* (the recessed meter track's dark arm RETIRED''','''    /* Declared again here so a `.dark` island in a light page takes the dark fill: the
       `:root` copy is already the light one when it inherits. */
    --control-surface-bg:    var(--input-on-glass);
    /* (the recessed meter track's dark arm RETIRED''')])
sub('src/styles/glass/control-surfaces.css',[
('''       geometry. The hover lift brightens the fill one step toward the resting rung.
       The fill is `--control-surface-fill`, a registered colour, and the hover moves
       only it: it paints as the background colour here and as the plate layer of the
       defined skin (glass/defined.css, which keeps this background colour
       transparent), and either way the step tweens. A `background` shorthand on hover
       would swap the skin's gradient image for a flat colour in one frame. The fill''','''       geometry. The surface is the background colour, `--control-surface-bg`, the same
       fill the Input paints; a state is a wash of ink over it.
       The wash is `--control-surface-fill`, a registered colour, clear at rest, and a
       hover or a selection moves only it: it paints as the one image layer
       (glass/defined.css), so the step tweens. A `background` shorthand on hover
       would swap that image for a flat colour in one frame. The wash'''),
('''        --control-surface-fill: var(--control-surface-bg);
        background-color: var(--control-surface-fill);''','''        --control-surface-fill: transparent;
        background-color: var(--control-surface-bg);'''),
('''           `--glass-border-floating` 15%α rung, --control-surface-bg to `--glass-plate-quiet`,''','''           `--glass-border-floating` rung, --control-surface-bg to `--input-on-glass`,'''),
('''    /* A control surface that is on (a selected toggle item) draws its rim at 55% ink,
       so the selection reads in dark as well as light. */
    .control-surface[data-state="on"] {
        --control-surface-rim: color-mix(in oklab, var(--foreground) 55%, transparent);
    }''','''    /* A control surface that is on (a selected toggle item) draws its rim at 55% ink,
       so the selection reads in dark as well as light. The ink is the item's own
       (`--_on-ink`, toggle-group/styles.css), which a site may tint. */
    .control-surface[data-state="on"] {
        --control-surface-rim: color-mix(
            in oklab,
            var(--_on-ink, var(--foreground)) 55%,
            transparent
        );
    }'''),
('''    :is([data-seats], .glass-dock) .control-surface[data-state="off"] {
        --control-surface-rim: transparent;
    }''','''    :is([data-seats], .glass-dock) .control-surface[data-state="on"] {
        --control-surface-rim: color-mix(
            in oklab,
            var(--_on-ink, var(--foreground)) calc(var(--ink-perimeter) * 100%),
            transparent
        );
    }
    :is([data-seats], .glass-dock) .control-surface[data-state="off"] {
        --control-surface-rim: transparent;
    }'''),
])
sub('src/styles/glass/defined.css',[
('''    /* Per-family plate mapping — form controls read the shared
       --control-surface-bg REST register; a control surface reads its registered fill,
       which its hover moves, and paints this tier's rim through its registered rim,
       which a selected state moves (glass/control-surfaces.css). */''','''    /* Per-family plate mapping — the pill reads the shared --control-surface-bg REST
       register. A control surface needs no floor: its background colour is the field
       fill, and its one image is the state's wash. It paints this tier's rim through its
       registered rim, which a selected state moves (glass/control-surfaces.css). */'''),
('''        --glass-defined-plate: var(--control-surface-fill);
        --control-surface-rim''','''        background-color: var(--control-surface-bg);
        background-image: linear-gradient(
            var(--control-surface-fill),
            var(--control-surface-fill)
        );
        --control-surface-rim'''),
])
sub('src/components/_shared/field/control.css',[
('''           The shared control REST register handle. It resolves `--input-on-glass`,
           which is OPAQUE at HEAD''','''           The shared control REST register, `--input-on-glass`, which a Select trigger
           paints too (glass/control-surfaces.css), so the two are one surface. It is
           OPAQUE at HEAD'''),
])
# menu row
sub('src/components/_shared/menu/menu.css',[
('''       describe the row as "the quiet tier"; it never resolved a tier.) The fill reads
       the quiet rung's plate colour so the row still belongs to the ladder. */''','''       describe the row as "the quiet tier"; it never resolved a tier.) The fill is an
       ACCENT TINT, the warm amber at the selected fill's alpha: a plate colour over the
       menu's own plate paints nothing in light and next to nothing in dark, and a plain
       ink wash reads as a grey bar. A pressed row takes the tint at twice the alpha. */'''),
('        --menu-row-bg: var(--glass-plate-quiet);','        --menu-row-bg: oklch(from var(--section-color-5) l c h / var(--fill-selected));'),
('''           fill step: the row takes the plate one rung above its highlight while pressed,''','''           fill step: the row takes twice its highlight's tint while pressed,'''),
('            background: var(--glass-plate-resting);','            background: oklch(from var(--section-color-5) l c h / calc(2 * var(--fill-selected)));'),
])
# overlay plates at the bound, and the dark floor
sub('src/styles/glass/overlay-plate.css',[
('''    .glass-overlay-plate {
        --radius-ctx: var(--radius-card);''','''    /* THE TEXT FLOOR. These plates stand over content the page does not control, so they
       paint at the bound (tokens/glass.css) in both modes and their words, the muted
       ones included, hold 4.5:1 over any ground. The firm plate has its own recipe
       (glass/surface-axis.css). */
    .glass-overlay-plate:where(:not([data-plate="firm"])),
    [data-slot="select-content"]:where(:not([data-plate="firm"])) {
        --glass-veil-tier: var(--glass-bound);
    }

    .glass-overlay-plate {
        --radius-ctx: var(--radius-card);'''),
('''       The overlay rung's veil with the capsule's warm floor over it — two flat
       layers, both reading the ONE recipe. There is no adaptive-tint layer and no
       `--select-plate-alpha` solidity knob: the veil already carries the earned
       darken, and a second layer pushing the same plate the same way is the
       double-writer the material law forbids. A menu that needs more body needs a
       heavier RUNG.''','''       The veil at the bound (above) with the capsule's warm floor over it — two flat
       layers, both reading the ONE recipe. There is no adaptive-tint layer and no
       `--select-plate-alpha` solidity knob: a second layer pushing the same plate the
       same way is the double-writer the material law forbids.'''),
('''    [data-slot="select-content"] {
        --glass-veil-tier: var(--glass-veil-overlay);

''','''    [data-slot="select-content"] {
'''),
])
sub('src/styles/glass/veil.css',[
('''   `--glass-veil` is published as a nestable VALUE token''','''   THE PLATE'S CEILING. In dark a light backdrop shows through the ink, and two more
   rungs leave the plate far too light for a light ink. So where the backdrop's
   luminance is known, the rung also takes the alpha at which the plate reads no lighter
   than `--glass-plate-ceiling` (tokens/dark-arm.css, OKLab L 0.40): with the veil's tone
   v (0.055), the ceiling c and the backdrop's tone g, `1 - (c - v) / (g - v)`. It is 0
   where the backdrop is already under the ceiling, and in light the ceiling is 1, which
   asks for nothing. A dock keeps the clamp alone.

   `--glass-veil` is published as a nestable VALUE token'''),
])
t=open('src/styles/glass/veil.css').read()
i=t.index('    --glass-veil-rest: clamp('); j=t.index('    --glass-veil-rung: var(--glass-veil-rest);')
old=t[i:j]
inner=old[len('    --glass-veil-rest: '):].rstrip().rstrip(';')
inner=inner.replace('\n','\n    ')
new='''    --_backdrop-tone: calc(1.055 * pow(var(--glass-backdrop-luma, 0), 0.4167) - 0.055);
    --glass-veil-rest: max(
        '''+inner+''',
        1 - (var(--glass-plate-ceiling) - 0.055) /
            max(var(--_backdrop-tone) - 0.055, var(--glass-plate-ceiling) - 0.055)
    );
'''
t=t[:i]+new+t[j:]
t=t.replace('''@layer components {
    /* The five calm rungs''','''@layer components {
    /* A dock samples its own backdrop and keeps the clamp alone. */
    :where(.glass-dock) {
        --glass-plate-ceiling: 1;
    }

    /* The five calm rungs''')
open('src/styles/glass/veil.css','w').write(t)
sub('src/styles/tokens/dark-arm.css',[('''    --glass-veil-floor: 0;''','''    --glass-veil-floor: 0;
    --glass-plate-ceiling: 0.27;''')])
# the toggle tint
sub('src/components/toggle-group/styles.css',[
('''       0.20 and 0.24 are the ONLY two fill literals''','''       THE TINT. `--toggle-tint`, set on an item or on the group, is the colour of the
       on-state's three channels: the fill at 20%, the rim at 55%, and the words, 60%
       of the way from the page's ink to the tint so they stay legible on their own fill.
       Unset, all three are the page's ink. It paints nothing on an item that is off.

       0.20 and 0.24 are the ONLY two fill literals'''),
('''       (glass/control-surfaces.css:83-85), which mixes the resting plate 35% toward the
       next rung AND carries the `[data-disabled]` guard the lane's old copied hover
       rule was missing. Spelling 0.05 here would re-fork the register this cut spent
       its whole budget composing. THE CAVEAT, and it is why RT-84N is open:
       `--control-surface-bg` itself computes to `rgba(0, 0, 0, 0)` in light at HEAD,
       so the register's rest fill — and by derivation the hover mix above it — is
       carrying less than §3.5 assumed. That is #82 W-FIELD's register to answer, not
       this lane's to patch locally with a literal. */''','''       (glass/control-surfaces.css), an 8% wash of ink over the field fill, AND carries
       the `[data-disabled]` guard the lane's old copied hover rule was missing. The
       on-state's fill is that same wash, `--control-surface-fill`, so it lies over the
       field fill and tweens with the hover's. */'''),
('''        background-color: color-mix(in oklab, var(--foreground) 20%, transparent);
        color: var(--foreground);''','''        --_on-ink: color-mix(
            in oklab,
            var(--toggle-tint, var(--foreground)) 60%,
            var(--foreground)
        );
        --control-surface-fill: color-mix(
            in oklab,
            var(--toggle-tint, var(--foreground)) 20%,
            transparent
        );
        color: var(--_on-ink);'''),
('''        background-color: color-mix(in oklab, var(--foreground) 24%, transparent);''','''        --control-surface-fill: color-mix(
            in oklab,
            var(--toggle-tint, var(--foreground)) 24%,
            transparent
        );'''),
])
