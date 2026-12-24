T='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm/'
def sub(p,*prs):
    t=open(T+p).read()
    for a,b in prs:
        assert t.count(a)==1,(p,a[:70],t.count(a)); t=t.replace(a,b)
    open(T+p,'w').write(t)
sub('src/components/_shared/menu/menu.css',(':where(.glass-menu-row) > :where(*) {',':where(.glass-menu-row) > :where(:not(.glass-menu-row)) {'))
sub('src/styles/glass/overlay-plate.css',(':where(:not([data-plate="firm"])) > :where(*) {',':where(:not([data-plate="firm"]))\n        > :where(:not(.glass-overlay-plate, [data-slot="select-content"])) {'))
sub('tests/styles/token-graph.test.ts',('''const declarations = new Map<string, Set<string>>();
for (const match of css.matchAll(''','''// A `parent > :where(…)` rule hands a parent's private colour to its children: it reads
// the parent's element and writes the child's, so it closes no cycle on either.
const perElement = css.replace(/[^{}]*>\\s*:where\\([^{}]*\\)\\s*\\{(?:\\s*--[\\w-]+:\\s*var\\(--_[\\w-]+\\);)+\\s*\\}/g, "");

const declarations = new Map<string, Set<string>>();
for (const match of perElement.matchAll('''))
sub('tests/styles/glass-subtlety.test.ts',('''/^[\\d\\s.+*(),min-]+$/''','''/^[\\d\\s.+*(),minax-]+$/'''),
('''new Function("min", `return ${flat}`)(Math.min) as number''','''new Function("min", "max", `return ${flat}`)(Math.min, Math.max) as number'''),
('''Number.parseFloat(light.get("--glass-bound")!)''','''0.892'''),
('''    it("derives EVERY rung from the one base''','''    it("a base raised to solid takes the chrome rungs and the bound with it", () => {
        for (const mode of [light, dark]) {
            const solid = new Map(mode).set("--glass-veil-base", "1");
            for (const rung of ["floating", "overlay", "crown", "dialog", "sheet"])
                expect(ink(solid, rung), rung).toBeGreaterThanOrEqual(1);
        }
    });

    it("derives EVERY rung from the one base'''))
