# Round 3's edits to the tree, in one place. Each replacement must match exactly once.
import re
T='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm/'
def sub(p,*prs):
    t=open(T+p).read()
    for a,b,*n in prs:
        want=n[0] if n else 1
        assert t.count(a)==want,(p,a[:70],t.count(a)); t=t.replace(a,b)
    open(T+p,'w').write(t)

# A Select, a toggle item and the pill resolve the field fill at the control.
F='var(--control-surface-bg, var(--input-on-glass))'
sub('src/styles/tokens/glass.css',
('''    --control-surface-bg:        var(--input-on-glass);
''',''),
('''       material at rest instead of a per-control fork: the form-well fill,
       `--input-on-glass`, so a Select trigger holding a value and an Input beside it are
       one surface. Per-control recipes read these tokens and fork nothing. The hover is
       the page's ink at 8%, laid over the fill (glass/control-surfaces.css), so every
       control answers in lockstep in both modes. */''','''       material at rest instead of a per-control fork. The fill is the form-well's,
       `--input-on-glass`, read AT the control, so a Select trigger holding a value and an
       Input beside it are one surface wherever a host seats that fill.
       `--control-surface-bg` is the hook that replaces it on a Select trigger and a toggle
       item: it is unset here, since a value declared at this `:root` would freeze the
       page's own fill into every host. The hover is the page's ink at 8%, laid over the
       fill (glass/control-surfaces.css), so every control answers in lockstep in both
       modes. */'''),
# A base past the bound carries every rung with it.
('''       both from the inks, so a retune of an ink or a card that breaks one fails there. */
    --glass-bound: 0.892;''','''       both from the inks, so a retune of an ink or a card that breaks one fails there.

       A theme that raises `--glass-veil-base` to make its glass solid takes its menus, its
       dock and its popovers with it: the bound rises to 1 as the base does. In light the
       base already stands past the bound, so the rise covers the base's last 0.027; in
       dark the bound is the base once the base is the higher. */
    --glass-bound: max(0.892, 1 - 4 * (1 - var(--glass-veil-base)));'''))
sub('src/styles/tokens/dark-arm.css',
('''    /* Declared again here so a `.dark` island in a light page takes the dark fill: the
       `:root` copy is already the light one when it inherits. */
    --control-surface-bg:    var(--input-on-glass);
''',''),
('''       OKLab L 0.40. */
    --glass-bound: 0.77;''','''       OKLab L 0.40. A higher base is the bound. */
    --glass-bound: max(0.77, var(--glass-veil-base));'''))
sub('src/styles/glass/control-surfaces.css',
('`--glass-border-floating` rung, --control-surface-bg to `--input-on-glass`,','`--glass-border-floating` rung, the fill to `--input-on-glass`,'),
('        background: var(--control-surface-bg);','        background: '+F+';'),
('(the same `--control-surface-blur` pairs with `--control-surface-bg`)','(the same `--control-surface-blur` pairs with the fill)'),
('''geometry. The surface is the background colour, `--control-surface-bg`, the same
       fill the Input paints; a state is a wash of ink over it.''','''geometry. The surface is the background colour, `--input-on-glass` read here, the
       same fill the Input paints, unless `--control-surface-bg` names another; a state is
       a wash of ink over it.'''),
('        background-color: var(--control-surface-bg);','        background-color: '+F+';'))
sub('src/styles/glass/defined.css',
('the pill reads the shared --control-surface-bg REST\n       register.','the pill reads the shared REST fill\n       (glass/control-surfaces.css).'),
('        --glass-defined-plate: var(--control-surface-bg);','        --glass-defined-plate: '+F+';'),
('        background-color: var(--control-surface-bg);','        background-color: '+F+';'))
sub('src/components/toggle-group/styles.css',('            var(--control-surface-bg),','            '+F+','))

# A row's quieter words ride one registered ink, so whatever reads it tweens.
LEGS=[('--_row-muted','--engage-control-engage-release'),]
p='src/components/_shared/menu/menu.css'
t=open(T+p).read()
def one(a,b,n=1):
    global t
    assert t.count(a)==n,(a[:80],t.count(a)); t=t.replace(a,b)
one('''/* Imported after utilities.css so menu state wins at equal specificity. */
''','''/* Imported after utilities.css so menu state wins at equal specificity. */

/* A row's quieter ink and its error red (below). Registered, so a change of either tweens
   on the row's clock and carries every word and mark on the row that reads it. */
@property --_row-muted {
    syntax: "<color>";
    inherits: true;
    initial-value: transparent;
}
@property --_row-red {
    syntax: "<color>";
    inherits: true;
    initial-value: transparent;
}
''')
one('''        --_transition-reduced:
            background-color var(--duration-control)''','''        --_transition-reduced:
            --_row-muted var(--duration-control) var(--ease-standard),
            --_row-red var(--duration-control) var(--ease-standard),
            background-color var(--duration-control)''')
for c,n in (('release',2),):
    one(f'            background-color var(--engage-control-engage-{c}) var(--ease-standard),\n',
        f'            --_row-muted var(--engage-control-engage-{c}) var(--ease-standard),\n            --_row-red var(--engage-control-engage-{c}) var(--ease-standard),\n            background-color var(--engage-control-engage-{c}) var(--ease-standard),\n') if t.count(f'            background-color var(--engage-control-engage-{c}) var(--ease-standard),\n')==1 else None
t=re.sub(r'(transition:\n)( +)(background-color var\(--engage-control-engage-(attack|release)\))',lambda m:f'{m[1]}{m[2]}--_row-muted var(--engage-control-engage-{m[4]}) var(--ease-standard),\n{m[2]}--_row-red var(--engage-control-engage-{m[4]}) var(--ease-standard),\n{m[2]}{m[3]}',t)
a=t.index("    /* A row's quieter words (a shortcut"); b=t.index("    /* THE CURRENT PAGE'S ROW")
t=t[:a]+'''    /* A ROW'S OWN INKS. The tint takes a rung of contrast from the quieter words on it (a
       shortcut, an option's description), so on a tinted row they take the strong muted
       ink. The row holds that ink in `--_row-muted` and everything in the row reads it as
       `--muted-foreground`, whichever class sets the word, a site's own included. The
       row's words themselves tween as `color`. */
    .glass-menu-row {
        --_row-muted: var(--muted-foreground);
        --_row-red: var(--destructive);
    }
    :where(.glass-menu-row) > :where(*) {
        --muted-foreground: var(--_row-muted);
        --destructive: var(--_row-red);
    }
    .glass-menu-row:is(:focus, [data-highlighted], [data-state="open"]):not([data-disabled]),
    .glass-menu-row[aria-current="page"] {
        --_row-muted: var(--muted-foreground-strong);
    }

'''+t[b:]
one('''            --muted-foreground: var(--muted-foreground-strong);
            background: var(--menu-row-bg);''','''            --_row-muted: var(--muted-foreground-strong);
            background: var(--menu-row-bg);''')
one('            --muted-foreground: var(--accent-foreground);','            --_row-muted: var(--accent-foreground);')
open(T+p,'w').write(t)
