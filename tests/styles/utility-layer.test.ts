import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import postcss from "postcss";
import { beforeAll, describe, expect, it } from "vitest";

import { collectStyleClosure } from "../../vite.style-fold";
import { classTokens, compileUtilities, contention, themeDefaults, themeReads, utilitySheet, type ThemeDefaults, type Utilities } from "../../vite.utility-emit";

/* A part's utilities sit in `utilities.glass`, under every utility a site writes, so a class
   a site passes wins and a site's own markup keeps its own rules. That holds while no class
   string of glass's needs one of its utilities to beat another. The rules for a disabled or
   an invalid control sit in `utilities`, over a site's plain class and its class for one
   other state. */

const ROOT = process.cwd();
const SAMPLES = {
    contending: [
        "p-4 py-10",
        "bg-transparent hover:bg-secondary",
        "text-left data-[align=right]:text-right",
        "cursor-pointer disabled:cursor-not-allowed",
        "text-small font-sans",
        "transition-colors motion-reduce:transition-none",
        "table-cell [&:has([role=checkbox])]:pr-0",
        "grid-cols-[0_1fr] has-[>svg]:grid-cols-[1fr_1fr]",
    ],
    settled: [
        "px-4 py-10",
        "ps-7 pe-2",
        "text-small font-medium",
        "text-caption font-semibold",
        "text-micro leading-snug",
        "transition-colors duration-slow ease-out",
        "not-disabled:cursor-pointer disabled:cursor-not-allowed",
        "motion-safe:transition-colors motion-reduce:transition-none",
        "data-[swipe=end]:translate-x-4 data-[swipe=move]:translate-x-2",
        "text-foreground *:data-[slot=note]:text-muted-foreground",
        "not-has-[>svg]:grid-cols-[0_1fr] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr]",
        "table-cell has-[[role=checkbox]]:[--table-cell-pe:0px]",
        "text-foreground [&>svg]:text-muted-foreground placeholder:text-muted-foreground",
        "mark-underline mark-clear",
    ],
};
const words = (text: string): string[] => text.split(" ");

const sources = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory() ? sources(join(dir, entry.name)) : /\.(?:vue|ts)$/.test(entry.name) ? [join(dir, entry.name)] : [],
    );

let theme: ThemeDefaults;
let utilities: Utilities;
let worn: string[][];
beforeAll(async () => {
    const closure = collectStyleClosure(ROOT);
    theme = themeDefaults(ROOT, closure);
    worn = sources(join(ROOT, "src")).flatMap((file) =>
        classTokens(readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|^\s*\/\/.*$/gm, "")),
    );
    utilities = await compileUtilities(ROOT, new Set([...worn, ...Object.values(SAMPLES).flat().map(words)].flat()), closure, theme);
}, 60_000);

describe("a class string holds no two utilities a site could reorder", () => {
    it.each(SAMPLES.contending)("finds %s", (text) => {
        expect(contention(utilities, [words(text)])).toHaveLength(1);
    });
    it.each(SAMPLES.settled)("passes %s", (text) => {
        expect(contention(utilities, [words(text)])).toEqual([]);
    });
    it("passes every string in src", () => {
        expect(contention(utilities, worn)).toEqual([]);
    });
});

describe("where the rules sit", () => {
    it("writes one class a rule, all in utilities.glass", () => {
        const layers = new Set<string>();
        const doubled: string[] = [];
        const css = utilitySheet(utilities, words("p-4 py-10 text-small font-medium hover:bg-secondary"));
        postcss.parse(css).walkRules((rule) => {
            for (let at = rule.parent; at?.type === "atrule"; at = at.parent as typeof at)
                if ((at as postcss.AtRule).name === "layer") layers.add((at as postcss.AtRule).params);
            if ((rule.selector.match(/\.(?:\\.|[\w-])+/g) ?? []).length !== 1) doubled.push(rule.selector);
        });
        expect([...layers]).toEqual(["utilities.glass"]);
        expect(doubled).toEqual([]);
    });

    // Two classes and one element: over `border-border` and `focus-visible:border-border`.
    const GUARDED = /^\.(?:\\.|[\w-])+:not\(html\.html\):where\(.*(?:disabled|invalid).*\)$/;
    const inUtilities = (css: string): string[] => {
        const selectors: string[] = [];
        postcss.parse(css).walkAtRules("layer", (layer) => {
            if (layer.params === "utilities") layer.walkRules((rule) => void selectors.push(...rule.selectors));
        });
        return selectors;
    };

    it.each([
        "aria-invalid:border-(--destructive)",
        "user-invalid:border-(--destructive)",
        "focus-visible:aria-invalid:shadow-(--invalid-ring)",
        "disabled:opacity-disabled",
        "data-[disabled]:pointer-events-none",
        "group-data-[disabled]:opacity-50",
    ])("lifts %s over a site's plain class and its class for another state", async (name) => {
        const compiled = await compileUtilities(ROOT, new Set([name]), collectStyleClosure(ROOT), theme);
        const css = utilitySheet(compiled, [name]);
        expect(css).not.toContain("utilities.glass");
        expect(inUtilities(css)).toEqual([expect.stringMatching(GUARDED)]);
    });

    it("leaves not-disabled: and a resting class where they were", () => {
        const css = utilitySheet(utilities, ["not-disabled:cursor-pointer", "p-4"]);
        expect(inUtilities(css)).toEqual([]);
    });

    it("has a published sheet write nothing else into the site's own utilities", () => {
        const dist = join(ROOT, "dist/styles");
        if (!existsSync(dist)) return;
        const found = readdirSync(dist).filter((name) => name.endsWith(".css")).flatMap((file) => inUtilities(readFileSync(join(dist, file), "utf8")));
        expect(found.filter((selector) => !GUARDED.test(selector))).toEqual([]);
        expect(found.length).toBeGreaterThan(5);
    });
});

describe("the classes a string names", () => {
    it("are read whatever they open with", () => {
        const text = "[&_tr]:border-b *:data-[slot=note]:p-1 has-[>svg]:gap-x-3 [clip-path:inset(-60%_-2%)] @max-sm:p-2 !p-3 -mt-1";
        expect(classTokens(`cn('${text}')`)).toEqual([words(text)]);
        expect(classTokens(`warn("[glass-ui:dock] gone")`)).toEqual([["gone"]]);
    });

    // Tailwind's own scan of the built scripts is what a site's `@source` line read on 11.x.
    it("each have a published rule where Tailwind has one", async () => {
        const dist = join(ROOT, "dist");
        if (!existsSync(join(dist, "styles"))) return;
        const { default: tailwindcss } = await import("@tailwindcss/postcss");
        const named = (css: string): Set<string> => {
            const names = new Set<string>();
            postcss.parse(css).walkAtRules("layer", (layer) => {
                if (/^utilities/.test(layer.params))
                    layer.walkRules((rule) => {
                        for (const [, name] of rule.selector.matchAll(/\.((?:\\.|[^\\\s:.[>+~,()])+)/g)) names.add(name.replace(/\\(.)/g, "$1"));
                    });
            });
            return names;
        };
        const scanned = named((await postcss([tailwindcss({ optimize: false })]).process(
            `@import "tailwindcss" source(none);\n@import "${join(ROOT, "src/styles/index.css")}";\n@source "${dist}/*.js";`,
            { from: join(ROOT, "src/styles/site.css") },
        )).css);
        const sheets = readdirSync(join(dist, "styles")).filter((name) => name.endsWith(".css"));
        const shipped = named(sheets.map((name) => readFileSync(join(dist, "styles", name), "utf8")).join("\n"));
        // A sentence may hold a class's name (`invert`, in a shader's comment); a class list is mostly classes.
        // A bare word in script (`"hidden"`) is a value.
        const strings = new Set(
            readdirSync(dist)
                .filter((name) => name.endsWith(".js"))
                .flatMap((name) => classTokens(readFileSync(join(dist, name), "utf8")))
                .filter((list) => list.some((word) => /[-:[]/.test(word)))
                .filter((list) => list.filter((word) => scanned.has(word)).length * 2 >= list.length)
                .flat(),
        );
        expect(scanned.size).toBeGreaterThan(200);
        expect([...scanned].filter((name) => strings.has(name) && !shipped.has(name))).toEqual([]);
    }, 60_000);
});

describe("a site's theme values", () => {
    it("are named where the site's Tailwind reads, and a bridge to a token is not", () => {
        const css = utilitySheet(utilities, words("font-medium px-4 [&_p]:leading-relaxed")) + ".x{border-radius:var(--radius-button);font-family:var(--font-text, serif);color:var(--color-primary, red);transition-duration:var(--default-transition-duration, 1s)}";
        const names = theme.names(css);
        expect(names).toEqual(expect.arrayContaining(["--font-weight-medium", "--leading-relaxed", "--radius-button", "--spacing"]));
        expect(names).toContain("--font-text");
        expect(names).not.toContain("--color-primary");
        expect(names).not.toContain("--default-transition-duration");
        expect(themeReads(names)).toContain("var(--leading-relaxed)");
    });

    it("reach a font class by name", () => {
        const css = utilitySheet(utilities, ["font-sans", "font-mono"]);
        expect(css).toMatch(/var\(--font-sans,\s*var\(--font-stack-sans\)\)/);
        expect(css).toMatch(/var\(--font-mono,\s*var\(--font-stack-mono\)\)/);
    });

    it("are declared by a site's Tailwind that reads none of them itself", async () => {
        const { default: tailwindcss } = await import("@tailwindcss/postcss");
        const site = async (reads: string): Promise<string> =>
            (await postcss([tailwindcss({ optimize: false })]).process(
                `@import "tailwindcss" source(none);\n@import "${join(ROOT, "src/styles/theme.css")}";\n${reads}\n@theme { --text-base: 2rem; --radius-button: 3px; }`,
                { from: join(ROOT, "src/styles/site.css") },
            )).css;
        const declared = await site(themeReads(["--radius-button", "--text-base"]));
        expect(declared).toContain("--text-base: 2rem");
        expect(declared).toContain("--radius-button: 3px");
        expect(await site("")).not.toMatch(/--text-base: 2rem|--radius-button: 3px/);
    });
});
