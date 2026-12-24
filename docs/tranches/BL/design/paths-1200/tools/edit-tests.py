import re,os
def rd(p): return open(p).read()
def wr(p,s): open(p,'w').write(s)
def sub(p,*pairs):
    s=rd(p)
    for a,b in pairs:
        assert a in s,(p,a[:80]); s=s.replace(a,b)
    wr(p,s)
p='tests/public-surface.spec.ts'; s=rd(p)
s=s.replace('import * as Sidebar from "@@SB@@";\n','')
a=s.index('    // The `ProgressiveSidebar` SFC is gone;'); b=s.index('    {\n        subpath: "dark-mode-toggle"',a); s=s[:a]+s[b:]
s=s.replace('''        expect(manifest.exports["./styles.css"]).toBe("./dist/component-styles.css");
''','''        expect(manifest.exports).not.toHaveProperty("./styles.css");
''')
a=s.index('    it("ships exactly the style closure, the chunk sheets and the two generated members"'); b=s.index('    it("rejects packed CSS drift',a)
s=s[:a]+'''    it("ships exactly the foundation's sheets, one a part and the shared utilities", () => {
        expect(built, buildHint).toBe(true);
        const styles = resolve(process.cwd(), "src/styles");
        const expected = [
            ...[...collectStyleClosure(process.cwd()).copySources]
                .filter((path) => path.endsWith(".css"))
                .map((path) => `styles/${relative(styles, path)}`),
            ...Object.keys(PART_SHEETS).map((part) => `styles/${part}.css`),
            "styles/components.css",
        ];
        const shipped = filesUnder("dist").filter((file) => file.endsWith(".css"));
        expect(shipped.sort()).toEqual([...new Set(expected)].sort());
    });

'''+s[b:]
s=s.replace('withoutKnown.delete("dist/component-styles.css");','withoutKnown.delete("dist/styles/components.css");').replace('"packed CSS closure is missing component-styles.css"','"packed CSS closure is missing styles/components.css"')
i=s.index('import * as PopoverSurface'); 
s=s.replace('import { collectStyleClosure }','import { PART_SHEETS } from "../scripts/lib/part-sheets.mjs";\nimport { collectStyleClosure }',1)
wr(p,s)
p='tests/styles/typed-track-seam.test.ts'; s=rd(p)
a=s.index('describe("W4 typed-seam — the component-only export is completed'); m=re.search(r'\n\}\);\n',s[a:]); block=s[a:a+m.end()]
s=s[:a]+'''describe("W4 typed-seam — the registers are the foundation's", () => {
    it("carries the well, the flow and the value marks in `./styles`, and ships no second entry", () => {
        const pkg = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8"));
        expect(pkg.exports["./styles"]).toBe("./dist/styles/index.css");
        expect(pkg.exports).not.toHaveProperty("./styles.css");
        const names = [...collectStyleClosure(ROOT).copySources].map((file) => relative(resolve(ROOT, "src/styles"), file));
        for (const register of ["track-well.css", "glass/track-flow.css", "glass/value-marks.css"]) {
            expect(names).toContain(register);
        }
    });
});
'''+s[a+m.end():]
s=s.replace('import { resolve } from "node:path";','import { relative, resolve } from "node:path";').replace('import { Slider } from "@glass/components/slider";\n','import { Slider } from "@glass/components/slider";\n\nimport { collectStyleClosure } from "../../vite.style-fold";\n')
wr(p,s)
sub('tests/styles/feedback-motion.test.ts',('''        expect(STYLE_ENTRY).toContain(
            '@import "../components/_shared/feedback/dot-ring.css";',
        );''','''        expect(PART_SHEETS["dot-ring"]).toEqual(["_shared/feedback/dot-ring.css"]);'''),('it("is reached by the shipped stylesheet','it("is published as a sheet of its own'))
sub('tests/components/table.contract.test.ts',('''        // the main cascade carries it, so a plain table needs no component import
        expect(css("src/styles/index.css")).toContain('@import "../components/table/styles.css";');
''','''        // the part's own sheet carries it, which the Table's script imports
        expect(PART_SHEETS.table).toEqual(["table/styles.css"]);
'''))
sub('tests/components/sortable-list/battery.test.ts',('''        // the lane ships as a per-component sheet the SFCs import from script (atlas U/B7 F5)
        for (const sfc of ["SortableList.vue", "SortableItem.vue", "SortableHandle.vue"]) {
            expect(read(sfc), `${sfc} does not import the lane`).toContain('import "./styles.css";');
            expect(read(sfc), `${sfc} keeps a style block`).not.toMatch(/<style\\b/);
        }
''','''        // the lane is the part's one sheet
        for (const sfc of ["SortableList.vue", "SortableItem.vue", "SortableHandle.vue"]) {
            expect(read(sfc), `${sfc} keeps a style block`).not.toMatch(/<style\\b/);
        }
        expect(PART_SHEETS["sortable-list"]).toEqual(["sortable-list/styles.css"]);
'''))
IMP='import { PART_SHEETS } from "%sscripts/lib/part-sheets.mjs";\n'
for p,up in [('tests/styles/feedback-motion.test.ts','../../'),('tests/components/table.contract.test.ts','../../'),('tests/components/sortable-list/battery.test.ts','../../../')]:
    s=rd(p); ms=list(re.finditer(r'^import [^;]+;\n',s,re.M)); e=ms[-1].end(); s=s[:e]+IMP%up+s[e:]; wr(p,s)
p='tests/gates/orphan-css-partial.test.ts'; s=rd(p)
s=s.replace('import { libraryEntryMap } from "../../scripts/lib/subpath-policy.mjs";','import { PART_SHEETS, partFiles } from "../../scripts/lib/part-sheets.mjs";\nimport { libraryEntryMap } from "../../scripts/lib/subpath-policy.mjs";')
s=s.replace('const roots = declaredCssRoots(pkg);','''/** A part's published sheet is built from the files `PART_SHEETS` lists, not copied from one. */
const isPartSheet = (root: string): boolean => {
    const name = /src\\/styles\\/([\\w-]+)\\.css$/.exec(root)?.[1];
    return name !== undefined && Object.hasOwn(PART_SHEETS, name);
};
const roots = [...declaredCssRoots(pkg).filter((root) => !isPartSheet(root)), ...Object.keys(PART_SHEETS).flatMap(partFiles)];''')
wr(p,s)
os.remove('tests/styles/component-sheets.test.ts'); os.remove('tests/styles/sfc-sheets.test.ts')
for p in ['tests/styles/emitted-own-utilities.test.ts','tests/styles/emitted-utility-vars.test.ts']: pass
p='tests/styles/emitted-own-utilities.test.ts'; s=rd(p)
a=0; b=s.index('import { existsSync')
s='''// Glass's own `@utility` classes ride the published sheets.
//
// The utility emit (`vite.utility-emit.ts`) compiles every class a published chunk names
// against glass's theme and its `@utility` names, and writes each to the sheet of the part
// that names it, or to `dist/styles/components.css` for a shared module. A site scans none
// of glass's files, so a class with no rule here has no rule on the page.
//
// Build ACCEPTANCE: it reads `dist/`, as `emitted-utility-vars.test.ts` does.

'''+s[b:]
s=s.replace('const COMPONENTS = join(DIST, "styles/components.css");','''const COMPONENTS = join(DIST, "styles/components.css");
const emittedCss = (): string =>
    ["components", ...Object.keys(PART_SHEETS)].map((name) => readFileSync(join(DIST, `styles/${name}.css`), "utf8")).join("\\n");''')
s=s.replace('import { collectStyleClosure } from "../../vite.style-fold";','import { PART_SHEETS } from "../../scripts/lib/part-sheets.mjs";\nimport { collectStyleClosure } from "../../vite.style-fold";')
s=s.replace('readFileSync(COMPONENTS, "utf8")','emittedCss()').replace("utilities in the emitted components.css","utilities in the published sheets")
s=s.replace('''/** Every class token a shipped chunk or a chunk's SFC sheet carries in a string literal. */''','''/** Every class token a shipped chunk carries in a string literal. */''').replace('file.endsWith(".js") || file.endsWith(".css")','file.endsWith(".js")')
wr(p,s)
p='tests/styles/emitted-utility-vars.test.ts'; s=rd(p)
b=s.index('import { existsSync')
s='''// The emitted utilities' bytes: every custom property a published sheet's utilities read is
// either defined somewhere in the shipped cascade or carries a `var()` fallback. Glass
// declares none of Tailwind's defaults for a site, so a reference with no fallback resolves
// to nothing on the page: a transition of 0s, a pad of none.
//
// Every property is held to it, glass's own inline-set ones too. The runtime-set families
// below are the only exemptions, named one by one.
//
// Build ACCEPTANCE: with no `dist/` on disk there is nothing to accept, so it skips.

'''+s[b:]
s=s.replace('const COMPONENTS = join(DIST, "styles/components.css");','''const COMPONENTS = join(DIST, "styles/components.css");

/** The utilities of every published sheet: its rules in the `utilities` layers. */
function emittedUtilities(): string {
    const out: string[] = [];
    for (const name of ["components", ...Object.keys(PART_SHEETS)]) {
        postcss.parse(readFileSync(join(DIST, `styles/${name}.css`), "utf-8")).walkAtRules("layer", (layer) => {
            if (layer.nodes && /^utilities\\b/.test(layer.params)) out.push(layer.toString());
        });
    }
    return out.join("\\n");
}''').replace('readFileSync(COMPONENTS, "utf-8")','emittedUtilities()')
s=s.replace('import { describe, expect, it } from "vitest";\n','import { describe, expect, it } from "vitest";\n\nimport { PART_SHEETS } from "../../scripts/lib/part-sheets.mjs";\n',1)
a=s.index('    // PKT-1 — the felt-duration'); b=s.index('    const emittedDurations',a)
s=s[:a]+'''    // The duration every `.transition-*` utility reads comes from the house clock
    // (`--duration-fast`), with Tailwind's 150ms behind it, so a site that retunes the clock
    // governs the emitted utilities. `themeDefaults` in `vite.utility-emit.ts` sets it.
'''+s[b:]
s=s.replace("""        // The default chain is the one `houseAlias` governs: it is the emission that
        // carries `--default-transition-duration`, Tailwind's own axis. THIS is the arm
        // whose stated bite — delete `houseAlias` in `vite.utility-emit.ts` → RED —
        // survives the split untouched.
""","")
wr(p,s)
