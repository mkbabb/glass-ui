import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import postcss from "postcss";
import { build, type Rollup } from "vite";
import { describe, expect, it } from "vitest";

import { PART_NEEDS, PART_SHEETS, partFiles, partOf } from "../../scripts/lib/part-sheets.mjs";
import { collectStyleClosure } from "../../vite.style-fold";
import { partSheets } from "../../vite.part-sheets";

/* A part's stylesheet ships with the part. `@mkbabb/glass-ui/styles` is the foundation:
   tokens, theme, material, type and motion. Each script that draws a part imports
   `./styles/<part>.css`, and the same file is an export for a page with no script to do it
   (a shadow root). */

const ROOT = process.cwd();
const COMPONENTS = resolve(ROOT, "src/components");
const DIST = join(ROOT, "dist");
const PARTS = Object.keys(PART_SHEETS);
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { exports: Record<string, string> };

const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
    );

describe("the table of parts", () => {
    it("lists files that exist, each once", () => {
        const files = PARTS.flatMap(partFiles);
        expect(files.filter((file) => !existsSync(file))).toEqual([]);
        expect(files.length).toBe(new Set(files).size);
        for (const needs of Object.values(PART_NEEDS)) for (const part of needs) expect(PARTS).toContain(part);
    });

    it("exports one sheet a part and no others beside the foundation's", () => {
        const sheets = Object.keys(pkg.exports).filter((key) => key.startsWith("./styles/"));
        const foundation = ["./styles/fonts", "./styles/font-files", "./styles/theme"];
        expect(sheets.filter((key) => !foundation.includes(key)).sort()).toEqual(
            PARTS.map((part) => `./styles/${part}`).sort(),
        );
        expect(pkg.exports).not.toHaveProperty("./styles.css");
        // TypeScript 6 refuses a side-effect import that resolves to no declaration.
        for (const [key, value] of Object.entries(pkg.exports as Record<string, { types?: string }>))
            if (key === "./styles" || key.startsWith("./styles/"))
                expect(value.types, key).toBe("./dist/stylesheet.d.ts");
    });

    it("keeps every part's file out of the foundation, and every template free of a listed file", () => {
        const foundation = readFileSync(join(ROOT, "src/styles/index.css"), "utf8");
        expect(foundation).not.toMatch(/@import\s+["'][^"']*components\//);
        expect(foundation).not.toMatch(/^@source/m);
        const listed = new Set(PARTS.flatMap(partFiles));
        const doubled = walk(COMPONENTS)
            .filter((file) => file.endsWith(".vue"))
            .flatMap((file) =>
                [...readFileSync(file, "utf8").matchAll(/(?:<style[^>]*\ssrc=|^import\s+)["'](\.[^"']+\.css)["']/gm)]
                    .filter(([, ref]) => listed.has(resolve(file, "..", ref)))
                    .map(([, ref]) => `${relative(ROOT, file)} ${ref}`),
            );
        expect(doubled).toEqual([]);
    });

    it("names the part of a template, of a listed file and of a shared folder", () => {
        expect(partOf(join(COMPONENTS, "button/Button.vue"))).toBe("button");
        expect(partOf(join(COMPONENTS, "button/Button.vue?vue&type=style&index=0&lang.css"))).toBe("button");
        expect(partOf(join(COMPONENTS, "_shared/menu/rowClass.ts"))).toBe("menu");
        expect(partOf(join(COMPONENTS, "_shared/class-names.ts"))).toBeNull();
        expect(partOf(join(ROOT, "src/styles/index.css"))).toBeNull();
    });

    // A site's `@layer components` holds its own rules over a sublayer's, wherever each loads.
    it("writes no rule of glass's in a site's own `components`", () => {
        const styles = (file: string): string[] =>
            file.endsWith(".css") ? [readFileSync(file, "utf8")] : [...readFileSync(file, "utf8").matchAll(/^<style[^>]*>\n([\s\S]*?)^<\/style>/gm)].map((match) => match[1]);
        const bare = [...walk(join(ROOT, "src/styles")), ...walk(COMPONENTS)]
            .filter((file) => /\.(?:css|vue)$/.test(file) && !file.startsWith(join(COMPONENTS, "dock")))
            .filter((file) => styles(file).some((css) => /@layer\s+components\s*\{/.test(css.replace(/\/\*[\s\S]*?\*\//g, ""))));
        expect(bare.map((file) => relative(ROOT, file))).toEqual([]);
    });

    it("refuses a stylesheet imported by hand from script", () => {
        expect([...collectStyleClosure(ROOT).copySources].filter((file) => !file.startsWith(join(ROOT, "src/styles")) && file.endsWith(".css"))).toEqual([]);
    });
});

describe("the source's own build", () => {
    it("gives a page that mounts a Card the Card's sheet and no other part's", async () => {
        const { default: vue } = await import("@vitejs/plugin-vue");
        const { default: tailwindcss } = await import("@tailwindcss/vite");
        const out = (await build({
            configFile: false,
            logLevel: "silent",
            plugins: [tailwindcss(), vue(), ...partSheets()],
            resolve: { alias: { "@glass": resolve(ROOT, "src") } },
            build: {
                write: false,
                lib: { entry: resolve(COMPONENTS, "card/index.ts"), formats: ["es"], fileName: "page" },
                rolldownOptions: { external: [/^(?:vue|reka-ui|@vueuse\/core|@lucide\/vue)$/, /^@mkbabb\//] },
            },
        })) as unknown as Rollup.RollupOutput[];
        const css = [out].flat(2)[0].output.filter((file) => file.type === "asset").map((file) => String(file.source)).join("\n");
        expect(css).toContain(".card.card");
        const layers = [...css.matchAll(/@layer ([^{;]+)/g)].flatMap(([, names]) => names.split(",").map((name) => name.trim()));
        expect([...new Set(layers)].filter((name) => name !== "properties")).toEqual(["theme", "base", "components.glass", "utilities", "reduced-motion", "print"]);
        expect(css).not.toContain(".glass-dock-");
        expect(css).not.toMatch(/\.button\b/);
        expect(css).not.toMatch(/:root\s*\{[^}]*--glass-/);
    }, 60_000);
});

// Build ACCEPTANCE: what follows reads `dist/`.
describe.skipIf(!existsSync(join(DIST, "styles/index.css")))("the published sheets", () => {
    const read = (file: string): string => readFileSync(join(DIST, file), "utf8");
    const chunks = existsSync(DIST) ? readdirSync(DIST).filter((file) => file.endsWith(".js")) : [];
    const sheetsOf = (code: string): string[] =>
        [...code.matchAll(/^import "\.\/styles\/([\w-]+)\.css";$/gm)].map((match) => match[1]);
    const LAYERS = readFileSync(join(ROOT, "src/styles/index.css"), "utf8").match(/^@layer ([^;{]+);/m)![1].replace(/\s+/g, "");

    it("opens each with the foundation's layer order, so either may load first", () => {
        for (const part of PARTS) {
            expect(read(`styles/${part}.css`).replace(/\s+/g, ""), part).toMatch(new RegExp(`^@layer${LAYERS};`));
        }
    });

    it("puts every rule under a site's own, and a token of `:root` at no weight", () => {
        const stray: string[] = [];
        for (const part of PARTS)
            postcss.parse(read(`styles/${part}.css`)).walkRules((rule) => {
                const at: postcss.AtRule[] = [];
                for (let up = rule.parent; up && up.type !== "root"; up = up.parent as typeof up) if (up.type === "atrule") at.push(up as postcss.AtRule);
                if (at.some(({ name }) => name === "keyframes") || rule.parent?.type === "rule") return;
                const layer = at.filter(({ name }) => name === "layer").at(-1)?.params;
                if (layer ? !/^(?:components\.glass|utilities(?:\.glass)?|reduced-motion|properties)$/.test(layer) : rule.selector !== ":where(:root)") stray.push(`${part} ${layer ?? "no layer"} ${rule.selector}`);
            });
        expect(stray).toEqual([]);
        for (const file of walk(join(DIST, "styles")).filter((name) => name.endsWith(".css"))) expect(readFileSync(file, "utf8"), file).not.toMatch(/@layer\s*components\s*\{/);
    });

    it("has each loaded by a script, and every scope id by the script that owns it", () => {
        const loaded = new Set(chunks.flatMap((chunk) => sheetsOf(read(chunk))));
        expect(PARTS.filter((part) => !loaded.has(part))).toEqual([]);
        const unloaded: string[] = [];
        for (const part of PARTS) {
            for (const [, id] of read(`styles/${part}.css`).matchAll(/\[data-v-([0-9a-f]{8})\]/g)) {
                const owners = chunks.filter((chunk) => read(chunk).includes(`data-v-${id}`));
                if (!owners.some((chunk) => sheetsOf(read(chunk)).includes(part))) unloaded.push(`${part} data-v-${id}`);
            }
        }
        expect(unloaded).toEqual([]);
    });

    const closure = (file: string, seen = new Set<string>()): Set<string> => {
        if (seen.has(file)) return seen;
        seen.add(file);
        for (const [, ref] of read(file).matchAll(/(?:import|export)\s*(?:[^"'();]*?from\s*)?["']\.\/([\w.-]+\.js)["']/g)) closure(ref, seen);
        return seen;
    };

    it("loads no part's sheet with the root, and one part's with its entry", () => {
        const sheets = (entry: string): string[] => [...new Set([...closure(entry)].flatMap((file) => sheetsOf(read(file))))].sort();
        expect(sheetsOf(read("glass-ui.js"))).toEqual([]);
        expect(sheets("button.js")).toEqual(["button", "dot-ring"]);
        expect(sheets("card.js")).toEqual(["card"]);
        expect(sheets("command.js")).toContain("menu");
        expect(sheets("toast.js")).toContain("feedback-tone");
    });

    // A shared class in one part's sheet is lost to every other part that wears it.
    it("leaves no class a script wears in a sheet its entry doesn't load", () => {
        const classes = (css: string): string[] => {
            const names: string[] = [];
            const sheet = postcss.parse(css);
            sheet.walkRules((rule) => {
                for (const [, name] of rule.selector.matchAll(/\.((?:\\.|[A-Za-z_-])(?:\\.|[\w-])*)/g)) names.push(name.replace(/\\(.)/g, "$1"));
            });
            sheet.walkAtRules("utility", (rule) => void names.push(rule.params));
            return names;
        };
        const foundation = new Set(
            walk(join(DIST, "styles"))
                .filter((file) => file.endsWith(".css") && !PARTS.includes(relative(join(DIST, "styles"), file).slice(0, -4)))
                .flatMap((file) => classes(readFileSync(file, "utf8"))),
        );
        const homes = new Map<string, Set<string>>();
        for (const part of PARTS)
            for (const name of classes(read(`styles/${part}.css`)))
                if (/[-_:[]/.test(name) && !foundation.has(name)) (homes.get(name) ?? homes.set(name, new Set()).get(name)!).add(part);
        const lost = new Set<string>();
        for (const entry of chunks.filter((file) => !/-[\w-]{8}\.js$/.test(file))) {
            const files = [...closure(entry)];
            const loaded = new Set(files.flatMap((file) => sheetsOf(read(file))));
            for (const file of files)
                for (const [, text] of read(file).matchAll(/["'`]([^"'`\n]*)["'`]/g))
                    for (const word of text.split(/\s+/)) {
                        const home = homes.get(word);
                        if (home && ![...home].some((part) => loaded.has(part))) lost.add(`${entry} wears ${word}, which is only in ${[...home].sort().join(", ")}`);
                    }
        }
        expect([...lost]).toEqual([]);
    });

    it("writes a part's rules in one place", () => {
        const foundation = [...walk(join(DIST, "styles"))].filter((file) => file.endsWith(".css") && !PARTS.includes(relative(join(DIST, "styles"), file).slice(0, -4)));
        const home = new Map<string, string>();
        const twice: string[] = [];
        for (const file of [...foundation, ...PARTS.map((part) => join(DIST, `styles/${part}.css`))]) {
            const seen = new Set<string>();
            postcss.parse(readFileSync(file, "utf8")).walkRules((rule) => {
                let at: postcss.Container | undefined = rule.parent as postcss.Container;
                const context: string[] = [];
                for (; at && at.type === "atrule"; at = at.parent as postcss.Container) context.push(`${(at as postcss.AtRule).name} ${(at as postcss.AtRule).params}`);
                // A utility is written in each sheet that uses it, as each file stands alone.
                if (context.some((name) => /^layer (?:utilities|properties)|keyframes/.test(name))) return;
                seen.add(`${context.join(" ")} ${rule.toString().replace(/\s+/g, "")}`);
            });
            for (const rule of seen) {
                if (home.has(rule)) twice.push(`${relative(DIST, home.get(rule)!)} and ${relative(DIST, file)}: ${rule.slice(0, 120)}`);
                else home.set(rule, file);
            }
        }
        expect(twice).toEqual([]);
    });

    it("has the shipped README name only files the build emits", () => {
        const line = readFileSync(join(ROOT, "README.md"), "utf8").split("\n").find((text) => /^npm run build\s/.test(text));
        expect(line).toBeTruthy();
        const named = [...line!.matchAll(/(?:dist\/)?([\w.-]+\.(?:js|css|d\.ts))\b/g)].map((match) => match[1]);
        expect(named.length).toBeGreaterThan(0);
        expect(named.filter((file) => !existsSync(join(DIST, file)))).toEqual([]);
    });
});
