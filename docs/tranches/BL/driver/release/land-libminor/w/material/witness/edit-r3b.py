T='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm/'
def sub(p,*prs):
    t=open(T+p).read()
    for a,b in prs:
        assert t.count(a)==1,(p,a[:70],t.count(a)); t=t.replace(a,b)
    open(T+p,'w').write(t)
M='src/components/_shared/menu/menu.css'
t=open(T+M).read()
a=t.index("    /* A ROW'S OWN INKS."); b=t.index("    /* THE CURRENT PAGE'S ROW")
t=t[:a]+'''    /* A ROW'S OWN INKS. The tint takes a rung of contrast from the quieter words on it (a
       shortcut, an option's description), so on a tinted row `--muted-foreground` is the
       strong muted ink. What stands in the row reads it, and the error red, through two
       registered colours that tween on the row's clock, so a word moves with the fill
       whichever class set it, a site's own included. The row's own words tween as
       `color`. */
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
        --muted-foreground: var(--muted-foreground-strong);
    }
    /* The red on a tinted row of a dark plate at the bound (glass/overlay-plate.css). */
    :where(.dark) :where(.glass-overlay-plate, [data-slot="select-content"]):where(:not([data-plate="firm"]))
        .glass-menu-row:is(:focus, [data-highlighted], [data-state="open"]):not([data-disabled]) {
        --destructive: oklch(from var(--_plate-red) max(l, 0.87) min(c, 0.08) h);
    }

'''+t[b:]
for x,y in (('            --_row-muted: var(--muted-foreground-strong);\n            background','            --muted-foreground: var(--muted-foreground-strong);\n            background'),
            ('            --_row-muted: var(--accent-foreground);\n','            --muted-foreground: var(--accent-foreground);\n            --destructive: var(--accent-foreground);\n')):
    assert t.count(x)==1,x; t=t.replace(x,y)
open(T+M,'w').write(t)
sub('src/styles/glass/overlay-plate.css',('''        --glass-veil-tier: var(--glass-bound);
    }
''','''        --glass-veil-tier: var(--glass-bound);
    }

    /* THE ERROR RED on these plates in dark. Over a bright ground the plate is a mid tone
       and the page's red reads 3.3:1 on it, so what stands in the plate takes the red
       lifted to 4.5:1 there, in its own hue: a site's red stays that site's, and one
       already this light is left as it is. The words on a red fill go dark with it. The
       plate holds the two colours and its children take them, since a property cannot read
       its own inherited value. In light the page's red holds as it stands. */
    :where(.dark) :where(.glass-overlay-plate, [data-slot="select-content"]):where(:not([data-plate="firm"])) {
        --_plate-red: oklch(from var(--destructive) max(l, 0.8) min(c, 0.12) h);
        --_plate-on-red: oklch(from var(--destructive-foreground) min(l, 0.22) c h);
    }
    :where(.dark) :where(.glass-overlay-plate, [data-slot="select-content"]):where(:not([data-plate="firm"])) > :where(*) {
        --destructive: var(--_plate-red);
        --destructive-foreground: var(--_plate-on-red);
    }
'''))
sub('README.md',('`--glass-bound` is the least alpha at which words on a plate read 4.5:1 over any ground. Menus, popovers, hints and a Select\'s list stand on it. Give it','`--glass-bound` is the least alpha at which glass\'s own words on a plate read 4.5:1 over any ground: the page\'s ink, its quieter inks and the error red, which menus, popovers, hints and a Select\'s list lift in dark to hold it. Those plates stand on the bound. An accent of your own is yours to check, and so is `--primary`: glass\'s violet reads 3.8:1 in a dark popover over pure white. The bound follows `--glass-veil-base` up: `1` makes every plate solid, menus included. Give it'))
sub('tests/styles/material-bound.test.ts',
('''describe("the glass bound holds the muted ink over any ground", () => {''','''/** The bound's own number, the first argument of its `max()`; a higher base lifts it. */
const bound = (source: string): number => Number(/^max\\(([\\d.]+),/.exec(read(source, "--glass-bound"))![1]);

describe("the glass bound holds the muted ink over any ground", () => {'''))
p='tests/styles/material-bound.test.ts'; t=open(T+p).read()
t=t.replace('Number(read(glass, "--glass-bound"))','bound(glass)').replace('Number(read(dark, "--glass-bound"))','bound(dark)')
t=t.replace('''// `--toggle-tint` takes any colour''','''describe("the error red holds on a dark plate at the bound, over white", () => {
    const strip = (f: string): string => readFileSync(f, "utf8").replace(/\\/\\*[\\s\\S]*?\\*\\//g, "");
    const lift = (source: string, name: string): Rgb => {
        const [, l, c] = new RegExp(`${name}: oklch\\\\(from [^)]*\\\\) max\\\\(l, ([\\\\d.]+)\\\\) min\\\\(c, ([\\\\d.]+)\\\\) h\\\\)`).exec(source)!;
        const [L, C, h] = read(dark, "--destructive").match(/[\\d.]+/g)!.map(Number);
        return rgb(`oklch(${Math.max(L, Number(l))} ${Math.min(C, Number(c))} ${h})`);
    };
    const plate = over(rgb(read(dark, "--glass-veil-ink")), bound(dark), [1, 1, 1]);
    it("at rest", () => {
        const red = lift(strip("src/styles/glass/overlay-plate.css"), "--_plate-red");
        expect(contrast(red, plate)).toBeGreaterThanOrEqual(4.5);
    });
    it("on a highlighted row", () => {
        const red = lift(strip("src/components/_shared/menu/menu.css"), "--destructive");
        const fill = Number(read(colours, "--fill-selected"));
        const row = over(rgb(read(dark, "--section-color-5")), fill, plate);
        expect(contrast(red, row)).toBeGreaterThanOrEqual(4.5);
    });
});

// `--toggle-tint` takes any colour''',1)
open(T+p,'w').write(t)
F='var(--control-surface-bg, var(--input-on-glass))'
p='tests/components/ui/toggle-group/ToggleGroup.test.ts'; t=open(T+p).read()
assert t.count('oklab, var(--control-surface-bg),')==1 and t.count('background-color: var(--control-surface-bg);')==1
t=t.replace('oklab, var(--control-surface-bg),','oklab, '+F+',').replace('background-color: var(--control-surface-bg);','background-color: '+F+';')
open(T+p,'w').write(t)
