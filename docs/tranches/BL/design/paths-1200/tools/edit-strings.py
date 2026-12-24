"""Round 2: no class string of a part holds two utilities that contend. python3 edit-strings.py <tree>"""
import sys, re
R = sys.argv[1] + '/'
def sub(p, *pairs):
    s = open(R + p).read()
    for a, b in pairs:
        assert s.count(a) >= 1, (p, a)
        s = s.replace(a, b)
    open(R + p, 'w').write(s)

sub('src/components/chip/chipVariants.ts',
    ('justify-center font-sans select-none', 'justify-center select-none'),
    (' disabled:cursor-not-allowed', ''),
    ('''const SIZE = {
    xs: "gap-0.5 px-1 py-0.5 text-micro",''', '''/* The face is named beside each size whose class sets none: `text-caption` and `text-small`
 * carry their own. */
const SIZE = {
    xs: "gap-0.5 px-1 py-0.5 text-micro font-sans",'''),
    ('py-2 text-base",', 'py-2 text-base font-sans",'),
    ('''const SHAPE = {
    rounded: "",
    pill: "glass-chip--pill",
    cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro",
    icon: "glass-chip--icon aspect-square p-0",
} as const;
/* An icon Chip takes its box and type from here, never SIZE's padding: joined, SIZE's
 * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. */''',
'''/* A cell and an icon Chip take their box and type from here, never SIZE's: joined, SIZE's
 * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. */
const SHAPE = {
    rounded: "",
    pill: "glass-chip--pill",
    cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro font-sans",
    icon: "glass-chip--icon aspect-square p-0",
} as const;'''),
    ('size-6 text-micro"', 'size-6 text-micro font-sans"'),
    ('size-12 text-base"', 'size-12 text-base font-sans"'),
    ('''        shape === "icon" ? ICON_SIZE[size] : SIZE[size],''',
     '''        shape === "icon" ? ICON_SIZE[size] : shape !== "cell" && SIZE[size],'''))
sub('src/components/_shared/menu/rowClass.ts', (' data-[disabled]:cursor-not-allowed', ''))
sub('src/components/select/SelectTrigger.vue', ('w-full cursor-pointer items-center', 'w-full not-disabled:cursor-pointer items-center'))
sub('src/components/toast/ToastAction.vue', (' bg-transparent', ''),
    (' group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground', ''))
sub('src/components/easing/EasingCurve.vue',
    ('transition-[clip-path] ease-out-expo duration-slow motion-reduce:transition-none', 'motion-safe:transition-[clip-path] motion-safe:ease-out-expo motion-safe:duration-slow'),
    ('transition-[clip-path] ease-out-expo duration-0 motion-reduce:transition-none', 'motion-safe:transition-[clip-path] motion-safe:ease-out-expo motion-safe:duration-0'))
sub('src/components/table/TableHead.vue',
    ('''    <th
''', '''    <th
        data-slot="table-head"
'''),
    ('table-head text-left data-[align=center]:text-center data-[align=right]:text-right align-middle', 'table-head align-middle'))
sub('src/styles/typography/utilities.css',
    ('''    text-underline-offset: var(--mark-offset, 0.08em);
    text-decoration-skip-ink: auto;''', '''    text-underline-offset: var(--mark-offset, 0.08em);
    text-decoration-skip-ink: var(--mark-skip-ink, auto);'''),
    ('''    --mark-offset: 0.26em;
    text-decoration-skip-ink: none;''', '''    --mark-offset: 0.26em;
    --mark-skip-ink: none;'''))
p = 'src/styles/typography/semantic.css'; s = open(R + p).read()
for name in ('text-small', 'text-caption'):
    m = re.search(r'@utility %s \{.*?\n\}' % name, s, re.S)
    s = s.replace(m[0], m[0].replace('font-weight: 400;', 'font-weight: var(--tw-font-weight, 400);'))
m = re.search(r'@utility text-micro \{.*?\n\}', s, re.S)
s = s.replace(m[0], m[0].replace('line-height: 1.25;', 'line-height: var(--tw-leading, 1.25);'))
open(R + p, 'w').write(s)
p = 'src/components/table/styles.css'; s = open(R + p).read()
s = s.rstrip(); assert s.endswith('}')
s = s[:-1] + '''
    /* A head's text starts at the left, where the browser centres it, and `data-align` moves it. */
    [data-slot="table-head"] {
        text-align: left;

        &[data-align="center"] {
            text-align: center;
        }

        &[data-align="right"] {
            text-align: right;
        }
    }
}
'''
open(R + p, 'w').write(s)
sub('src/components/data-table/styles.css', ('a `th.table-head` reads the same `data-align` off its own class list.', "a head reads the same `data-align` in the Table's sheet."))
