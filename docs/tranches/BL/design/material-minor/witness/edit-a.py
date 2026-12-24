import re,sys
def sub(p,pairs):
    t=open(p).read()
    for a,b in pairs:
        assert t.count(a)==1,(p,t.count(a),a[:90])
        t=t.replace(a,b)
    open(p,'w').write(t)
g='src/styles/tokens/glass.css'
t=open(g).read()
i=t.index('       §8  GLASS — ONE medium'); j=t.index('    --glass-veil-base: 0.14;')
t=t[:i]+'''       §8  GLASS — ONE medium, five thicknesses

       THE LIGHT LAW. The light veil is the theme's own card, painted at the rung's
       alpha, so a light plate over paper reads as paper and never as a grey wash. The
       least alpha a light plate takes is `--glass-bound`: there the muted ink
       (`--on-glass-muted`) reads 4.8:1 over a black ground, the worst a light plate can
       stand on, so words on any light plate hold over whatever is behind it. What the
       page still gives the plate is its colour, through the rest of the alpha and
       `saturate()`.

       THE DARK LAW. The dark veil is a warm near-black ink, and a thicker rung is a
       deeper one (tokens/dark-arm.css).

         rung      radius   alpha (light/dark)   band
         ────────  ──────   ──────────────────   ───────
         wash       10px      .892 / .10         content
         quiet      14px      .932 / .14         content
         resting    16px      .972 / .18         content   (the consumer plate)
         floating   20px      .892 / .22         chrome
         overlay    22px      .932 / .26         chrome

       A plate that carries text over content the page does not control (a menu, a
       Select's list, a popover, a hint) stands at `--glass-bound` in both modes
       (glass/overlay-plate.css). Any other surface asks for it by name:
       `--glass-veil-tier: var(--glass-bound)`.
       ═══════════════════════════════════════════════ */

    /* THE VEIL'S COLOUR — the one colour on the plate body. In light it is the card, so
       a theme that sets its own `--card` has its own glass; the dark arm declares an ink.
       It is a paint, not a word colour: a rule or a wash over a plate takes
       `--foreground`. */
    --glass-veil-ink: var(--card);

    /* THE BOUND — the least alpha at which text holds over any ground. Light: the card
       over black. Dark: the ink over white, where the muted ink reads 4.9:1 and the
       plate stays at OKLab L 0.40 or under. tests/styles/material-bound.test.ts solves
       both from the inks, so a retune of an ink or a card that breaks one fails there. */
    --glass-bound: 0.892;

    /* THE LADDER — one base, one step, five derived rungs. The content rungs are
       `base ± n·step`, and in light the thinnest of them is the bound. The chrome rungs
       stand one and two steps past the base and never past the bound's own two rungs, so
       in light a menu's ground is thinner glass than a card and still holds its words,
       and in dark, or under a base a site sets below the bound, they are the plain sums.

       THE SUBSTITUTION-VS-INHERITANCE SEAM: the composed `--glass-plate-{rung}` colors
       below resolve at THIS `:root`, so re-pointing `--glass-veil-base` on a DESCENDANT
       does not re-compose an inherited plate color. A per-scope retune composes the
       plate AT the element — `@utility glass-plate` (glass/veil.css) is that seam. */
'''+t[j:]
open(g,'w').write(t)
sub(g,[
('    --glass-veil-base: 0.14;','    --glass-veil-base: 0.972;'),
('    --glass-veil-floating: calc(var(--glass-veil-base) + 1 * var(--glass-veil-step));\n    --glass-veil-overlay:  calc(var(--glass-veil-base) + 2 * var(--glass-veil-step));',
 '    --glass-veil-floating: min(var(--glass-veil-base) + 1 * var(--glass-veil-step), var(--glass-bound));\n    --glass-veil-overlay:  min(var(--glass-veil-base) + 2 * var(--glass-veil-step), var(--glass-bound) + 1 * var(--glass-veil-step));'),
('''         • `-dim`      the centre-weighted dim. Rides the `--glass-plate-overlay` mix,
                       NOT `--overlay-scrim`; per-mode arms (light ~50% for parity with
                       the dark ~40% in tokens/dark-arm.css). */''',
'''         • `-dim`      the centre-weighted dim. Light: the scrim's ink at a tenth, never
                       a plate colour, which is the card here and would brighten the page
                       it covers. Dark: the overlay plate's ink at 40%
                       (tokens/dark-arm.css). */'''),
('color-mix(in oklab, var(--glass-plate-overlay) 50%, transparent);','color-mix(in oklab, var(--overlay-scrim-ink) 10%, transparent);'),
('''       is a RULED exemption with its ground on the surface.
         dock     −1  the sharpest''','''       is a RULED exemption with its ground on the surface. In light the dock and the
       crown stop at the bound and the sheet one step over it, as the chrome rungs do; the
       dialog is a room, solid in light, since a thinner plate over its own scrim passes
       the scrim through as grey.
         dock     −1  the sharpest'''),
('    --glass-veil-dock:    calc(var(--glass-veil-base) - 1 * var(--glass-veil-step));\n    --glass-veil-crown:   calc(var(--glass-veil-base) + 1 * var(--glass-veil-step));',
 '    --glass-veil-dock:    min(var(--glass-veil-base) - 1 * var(--glass-veil-step), var(--glass-bound));\n    --glass-veil-crown:   min(var(--glass-veil-base) + 1 * var(--glass-veil-step), var(--glass-bound));'),
('    --glass-veil-sheet:   calc(var(--glass-veil-base) + 2 * var(--glass-veil-step));',
'''    --glass-veil-sheet:   min(var(--glass-veil-base) + 2 * var(--glass-veil-step), var(--glass-bound) + 1 * var(--glass-veil-step));

    /* THE HELD FLOOR (glass/grasp.css). A held plate sheds to 0.6 of its rest alpha. In
       light it still carries words, so it never sheds below the bound; the dark ink
       sheds the whole band (tokens/dark-arm.css). */
    --glass-veil-floor:   var(--glass-bound);

    /* THE LIGHTEST A PLATE MAY READ over a backdrop whose luminance is known
       (`--glass-backdrop-luma`), as an sRGB tone from 0 to 1. The dark arm sets it; 1 is
       no ceiling, and a light plate needs none. */
    --glass-plate-ceiling: 1;'''),
('''    /* THE PLATE — one flat mix per rung, zero nested color-mix. The plate is the INK at
       the rung's alpha,''','''    /* THE PLATE — one flat mix per rung, zero nested color-mix. The plate is the VEIL at
       the rung's alpha,'''),
('         level 1   → the ink at the rung\'s own alpha (the glass identity)','         level 1   → the veil at the rung\'s own alpha (the glass identity)'),
('       additively — the plate still darkens-over-light for AA AND carries the data hue.','       additively — the plate keeps its veil for AA AND carries the data hue.'),
])
sub('src/styles/tokens/color-radius.css',[
('    --card: hsl(30 85% 96%);','''    /* 97%, one point over the value above: the light veil is this colour
       (tokens/glass.css), and at 96% a plate over the page read a shade under it. */
    --card: hsl(30 85% 97%);'''),
])
t=open('src/styles/tokens/light-dark.css').read()
t=t.replace('light-dark(hsl(30 85% 96%), hsl(26 22% 17%))','light-dark(hsl(30 85% 97%), hsl(26 22% 17%))')
open('src/styles/tokens/light-dark.css','w').write(t)
sub('src/composables/color/accent-tone-solve.ts',[('const DEFAULT_SURFACE = "hsl(30 85% 96%)";','const DEFAULT_SURFACE = "hsl(30 85% 97%)";'),('`hsl(30 85% 96%)` [','`hsl(30 85% 97%)` [')])
v='src/styles/glass/veil.css'
sub(v,[
('''   five derived rungs. This file declares the ONE recipe that turns a rung into paint,
   plus the observer-driven refinement that lets a measured-bright backdrop earn more
   ink than the rung's own.''','''   five derived rungs. The veil is the card in light and a near-black ink in dark. This
   file declares the ONE recipe that turns a rung into paint, plus the refinement that
   lets a measured-bright backdrop earn more veil than the rung's own.'''),
('''   THE EARNED DARKEN. `--glass-veil-rung` is the tier's own ink, clamped upward by the''','''   THE EARNED VEIL. `--glass-veil-rung` is the tier's own alpha, clamped upward by the'''),
('''   rung's own ink (the calm identity — a plate over an unknown backdrop never falsely
   darkens), and past the knee it earns up to TWO more rungs of ink, ceiling included.''','''   rung's own alpha (the calm identity — a plate over an unknown backdrop never moves
   falsely), and past the knee it earns up to TWO more rungs, ceiling included.'''),
])
sub('src/styles/glass/grasp.css',[
('''       `--glass-veil-rest: 1` and scales its strength by the rung. */''','''       `--glass-veil-rest: 1` and scales its strength by the rung.

       AND NEVER BELOW THE FLOOR, `--glass-veil-floor` (tokens/glass.css): a held light
       plate still carries words, so it keeps the bound, or its own rest alpha where a
       site rests it lower. The dark arm sets no floor. */'''),
('        --glass-veil-rung: calc(var(--glass-veil-rest) * 0.6);','''        --glass-veil-rung: max(
            var(--glass-veil-rest) * 0.6,
            min(var(--glass-veil-rest), var(--glass-veil-floor))
        );'''),
])
d='src/styles/tokens/dark-arm.css'
sub(d,[
('''       Two lines carry the whole dark ladder. The INK goes DEEPER (not lighter): a dark
       plate that lifts toward cream flattens its own silhouette into the page, and the
       rung must DIM in both modes for the ladder to be one ladder. The BASE moves +1
       step — the measured dark resting delta — and every rung follows it, because the
       rungs are arithmetic on the base.''','''       The dark veil is an INK, near-black and warm: a dark plate that lifts toward cream
       flattens its own silhouette into the page. The BASE is the measured dark resting
       rung, and every rung follows it, because the rungs are arithmetic on the base; the
       step is the light arm's.'''),
('    --glass-veil-base: 0.18;','''    --glass-veil-base: 0.18;
    /* The bound (tokens/glass.css): over white the muted ink reads 4.9:1 and the plate
       OKLab L 0.40. */
    --glass-bound: 0.77;
    --glass-veil-floor: 0;'''),
('''    --dock-control-active-bg: color-mix(in oklab, var(--foreground) 14%, transparent);''','''    --dock-control-active-bg: color-mix(in oklab, var(--foreground) 14%, transparent);
    --dock-layer-switcher-active: var(--glass-plate-floating);'''),
])
# state fills that read a plate colour: the light plate is the card, so a state is drawn in ink
sub('src/styles/tokens/sizing.css',[
('''       active is the tier above it, a glass surface the substrate shows through rather
       than a flat ink wash. A REGISTER change, not a magnitude knob. */
    --dock-control-hover-bg: var(--glass-plate-resting);
    --dock-control-active-bg: var(--glass-plate-floating);''','''       active is the tier above it. In light the steps are the page's ink, at the weights
       the plate colours gave them while the light veil was an ink; the plate is the card
       now, and a card on a card shows no state. The dark arm has its own three
       (tokens/dark-arm.css). */
    --dock-control-hover-bg: color-mix(in oklab, var(--foreground) 12%, transparent);
    --dock-control-active-bg: color-mix(in oklab, var(--foreground) 16%, transparent);'''),
('    --dock-layer-switcher-active: var(--glass-plate-floating);','    --dock-layer-switcher-active: color-mix(in oklab, var(--foreground) 16%, transparent);'),
('''       scale-press so a press lands a brief glass-darken rather than scaling alone.
       Auto-flips with `--foreground` / `--glass-plate-resting`. */
    --dock-control-press-bg: color-mix(
        in oklab,
        var(--glass-plate-resting),
        var(--foreground) 7%
    );''','''       scale-press so a press lands a brief glass-darken rather than scaling alone. */
    --dock-control-press-bg: color-mix(in oklab, var(--foreground) 18%, transparent);'''),
])
sub('src/styles/tokens/scale-paper.css',[
('''         glass-`--primary` over the floating tier the Checkbox already speaks, so the ring
         goes outline → filled glass disc (a real material step), warm-not-saturated. */
    --control-checked-bg: color-mix(in srgb, var(--primary) 88%, var(--glass-plate-floating));''','''         glass-`--primary` the Checkbox already speaks, so the ring goes outline → filled
         glass disc (a real material step), warm-not-saturated. Its own alpha, 90%, is
         what the mix with the floating plate gave it in both modes. */
    --control-checked-bg: rgb(from var(--primary) r g b / 90%);'''),
])
sub('src/styles/glass/glass-capsule.css',[
('''    .glass-capsule-track {
        background: var(--glass-plate-quiet);''','''    .glass-capsule-track {
        /* A well is drawn in ink: the light plate is the card, and a card on a card sinks
           nothing. In dark the quiet plate is an ink already. */
        background: color-mix(in oklab, var(--foreground) 8%, transparent);'''),
('''    /* ── SEATED: a control in a plate draws no plate of its own ──''','''    :where(.dark) .glass-capsule-track {
        background: var(--glass-plate-quiet);
    }

    /* ── SEATED: a control in a plate draws no plate of its own ──'''),
])
sub('src/components/configurator/styles.css',[
('''        /* the selected rung — re-point the capsule fill toward the quiet glass-tint
         * selected register via the documented override hook (NO new composite). */
        --glass-capsule-fill: var(--glass-plate-quiet);
    }''','''        /* the selected rung, in ink, via the documented override hook (NO new composite). */
        --glass-capsule-fill: color-mix(
            in oklab,
            var(--foreground) calc(var(--fill-selected) * 100%),
            transparent
        );
    }'''),
])
s='src/components/sheet/styles.css'
t=open(s).read()
a='''            oklch(from var(--glass-veil-ink) l c h / calc(var(--glass-veil-step) * 2));'''
assert t.count(a)==2
t=t.replace(a,'''            color-mix(in oklab, var(--foreground) calc(var(--ink-seam) * 100%), transparent);''')
i=t.index('     * THE INK IS α 0.08'); j=t.index('*/',i)
print(t[i:j])
t=t[:i]+'''     * THE INK is the in-content rule, `--ink-seam` (0.08), in the page's ink: the light
     * veil is the card, which would draw a cream line on cream. '''+t[j:]
assert t.count('var(--glass-plate-overlay)')==4
t=t.replace('var(--glass-plate-overlay)','var(--_halo-ink)')
t=t.replace('''    :where([data-slot="glass-graded-halo"]) {
        position: fixed;''','''    :where([data-slot="glass-graded-halo"]) {
        /* The shade the band grades: the scrim's ink at the overlay plate's weight in
           light, whose plate is the card and would draw a glow, and that plate in dark. */
        --_halo-ink: color-mix(in oklab, var(--overlay-scrim-ink) 22%, transparent);
        position: fixed;''',1)
t=t.replace('''    :where([data-slot="glass-graded-halo"]) {
        /* The shade''','''    :where([data-slot="glass-graded-halo"]) {
        /* The shade''',1)
open(s,'w').write(t)
sub('src/components/music-staff/styles.css',[
('''    /* The folio biases the ONE chromatic writer the plate has — the veil ink — toward
       the folio hue at the resting rung. It does NOT add a second cream layer over the
       rung: a plate carries exactly one plate-tint writer, and painting cream over
       glass is the additive read this material is built to refuse.''','''    /* The folio is the plate's one colour, the veil: the folio itself in light, its hue at
       the ink's depth in dark. It does NOT add a second cream layer over the rung.'''),
])
