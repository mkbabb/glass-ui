import { readFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";

import postcss from "postcss";
import type { Plugin } from "vite";

import { isPartFile, partFiles, partOf, PART_NEEDS, PART_SHEETS } from "./scripts/lib/part-sheets.mjs";
import { collectStyleClosure } from "./vite.style-fold";
import { classTokens, compileUtilities, contention, themeDefaults, themeReads, utilitySheet, type ThemeDefaults } from "./vite.utility-emit";
import { lowered } from "./vite.targets";

/**
 * vite.part-sheets — each part's styles load with the part.
 *
 * `./styles` is the foundation. What a part needs beyond it is one stylesheet named for
 * the part (`scripts/lib/part-sheets.mjs`), and the script that draws the part imports it:
 *
 *     import "./styles/button.css";
 *
 * so a page pays for a part when it renders one, and a site writes no import and no
 * Tailwind `@source` for it. The same sheets are exported as
 * `@mkbabb/glass-ui/styles/<part>` for a page that takes its CSS without the script, a
 * shadow root's adopted sheet for one.
 *
 * `partSheets` puts a part's listed files into the module graph, from source and in the
 * library build alike, so the demo loads them as a site does. `publishPartSheets` is the
 * library build's half: it takes the compiled CSS out of the graph, writes the sheets,
 * and gives each chunk its imports.
 */

/** A template file itself, not one of the blocks Vue asks for by query. */
const isTemplate = (id: string): boolean => id.endsWith(".vue");

/** A part's stylesheet asked for on its own, not through a `<style src>`. */
const isBare = (id: string): boolean => !/[?&]vue(?:&|$)/.test(id);

/** The layer order the foundation declares. Every sheet opens with it, since a part's sheet
    may load first, and the first mention of a layer fixes its rank. */
function layerOrderOf(foundation: string): string {
    const order = readFileSync(foundation, "utf8").match(/^@layer [^;{]+;/m);
    if (!order) throw new Error("part sheets: src/styles/index.css declares no @layer order");
    return order[0];
}

/** The dock's files write their rules in `components` and its tokens on `:root`. This gives them
    what every other part writes for itself: rules in `components.glass`, and tokens a site's own
    `:root` beats in either order. The dock's own rename makes it a no-op, and then it goes. */
function settled(css: string): string {
    const sheet = postcss.parse(css);
    sheet.walkAtRules("layer", (layer) => {
        if (layer.nodes && layer.params.trim() === "components") layer.params = "components.glass";
    });
    for (const node of sheet.nodes) if (node.type === "rule" && node.selector === ":root") node.selector = ":where(:root)";
    return sheet.toString();
}

/** A part's file with its own relative `@import`s written in place. */
const flat = (path: string): string =>
    readFileSync(path, "utf8").replace(/^@import\s+["'](\.[^"']+)["'];/gm, (_match, ref: string) => flat(resolve(dirname(path), ref)));

/** `css` with Tailwind's default behind each theme value it reads. */
function filled(css: string, defaults: ThemeDefaults): string {
    const sheet = postcss.parse(css);
    defaults.fill(sheet);
    return sheet.toString();
}

export function partSheets(): Plugin[] {
    let root = process.cwd();
    let foundation = "";
    let defaults: ThemeDefaults;
    return [
        {
            name: "glass-ui:part-sheet-context",
            enforce: "pre",
            configResolved(config) {
                root = config.root;
                foundation = resolve(root, "src/styles/index.css");
            },
            buildStart() {
                defaults = themeDefaults(root, collectStyleClosure(root));
            },
            // A part's file compiles alone, so it reads the foundation's theme and
            // `@utility` names by reference: `@apply glass-plate` resolves, and nothing of
            // the foundation is written into the part.
            load(id) {
                if (!isPartFile(id) || !isBare(id)) return null;
                const path = id.split("?", 1)[0];
                const css = filled(partOf(path) === "dock" ? settled(flat(path)) : flat(path), defaults);
                return `${layerOrderOf(foundation)}\n@reference "${foundation}";\n${css}`;
            },
            // A template's `<style>` block, which Vue has read and nothing has compiled.
            transform(code, id) {
                if (!/[?&]type=style\b/.test(id) || !partOf(id)) return null;
                return { code: `${layerOrderOf(foundation)}\n${filled(code, defaults)}`, map: null };
            },
        },
        {
            name: "glass-ui:part-sheet-imports",
            transform(code, id) {
                if (!isTemplate(id)) return null;
                const part = partOf(id);
                if (!part) return null;
                const files = [...(PART_NEEDS[part] ?? []), part].flatMap(partFiles);
                if (!files.length) return null;
                return { code: files.map((path) => `import ${JSON.stringify(path)};\n`).join("") + code, map: null };
            },
        },
    ];
}

const RANK = new Map(Object.keys(PART_SHEETS).map((part, index) => [part, index]));
const byRank = (a: string, b: string): number =>
    (RANK.get(a) ?? RANK.size) - (RANK.get(b) ?? RANK.size) || (a < b ? -1 : a > b ? 1 : 0);

/** The classes a stylesheet's selectors name. */
function classesIn(css: string): Set<string> {
    const names = new Set<string>();
    postcss.parse(css).walkRules((rule) => {
        for (const match of rule.selector.matchAll(/\.((?:\\.|[A-Za-z_-])(?:\\.|[\w-])*)/g)) {
            names.add(match[1].replace(/\\/g, ""));
        }
    });
    return names;
}

export function publishPartSheets(): Plugin {
    let root = process.cwd();
    let layerOrder = "";
    /** Compiled CSS by module: a listed file, or a template's `<style>` block. */
    const compiled = new Map<string, string>();

    return {
        name: "glass-ui:publish-part-sheets",
        apply: "build",
        configResolved(config) {
            root = config.root;
            layerOrder = layerOrderOf(resolve(root, "src/styles/index.css"));
        },
        transform(code, id) {
            if (!/\.css(?:$|\?)|[?&]type=style\b/.test(id) || !id.startsWith(resolve(root, "src"))) return null;
            compiled.set(id, code);
            return { code: "", map: null, moduleSideEffects: false };
        },
        generateBundle: { order: "post", async handler(_options, bundle) {
            const chunks = Object.values(bundle).filter((output) => output.type === "chunk");

            // 1. The rules each part writes itself: its listed files in order, then its
            //    templates' blocks by file name, so a moved file keeps its place. A block
            //    two templates share by `<style src>` is one block.
            const authored = new Map<string, string[]>();
            const seen = new Set<string>();
            const add = (id: string, css: string): void => {
                const part = partOf(id);
                if (!part) throw new Error(`part sheets: ${id} belongs to no part, and only a part's styles load with script`);
                const scope = /[?&]scoped=/.test(id) ? id : id.split("?", 1)[0];
                if (seen.has(scope)) return;
                seen.add(scope);
                (authored.get(part) ?? authored.set(part, []).get(part)!).push(css);
            };
            for (const part of Object.keys(PART_SHEETS)) {
                for (const path of partFiles(part)) {
                    const id = [...compiled.keys()].find((key) => key.split("?", 1)[0] === path && isBare(key));
                    if (!id) throw new Error(`part sheets: ${path} is listed for ${part} and no template of the build loads it`);
                    add(id, compiled.get(id)!);
                }
            }
            const closure = collectStyleClosure(root);
            const defaults = themeDefaults(root, closure);
            const blocks = [...compiled.keys()].filter((id) => !isBare(id));
            for (const id of blocks.sort((a, b) => (basename(a) < basename(b) ? -1 : 1))) {
                add(id, lowered(compiled.get(id)!.replace(layerOrder, "")));
            }

            // 2. The utilities each part's class strings name. A class the foundation
            //    already carries is not written again.
            const tokens = new Map<string, Set<string>>();
            const strings: string[][] = [];
            const FOUNDATION = "";
            for (const chunk of chunks) {
                for (const [id, module] of Object.entries(chunk.modules)) {
                    if (!module.code) continue;
                    const part = partOf(id) ?? FOUNDATION;
                    // In script a bare word (`"hidden"`, `"blur"`) is a value or an event before it is a
                    // class, so outside a template a string counts when one of its words is compound.
                    const found = classTokens(module.code).filter((list) => isTemplate(id.split("?", 1)[0]) || list.some((word) => /[-:[]/.test(word)));
                    const all = tokens.get(part) ?? tokens.set(part, new Set()).get(part)!;
                    for (const list of found) for (const token of list) all.add(token);
                    strings.push(...found);
                }
            }
            const utilities = await compileUtilities(root, new Set([...tokens.values()].flatMap((set) => [...set])), closure, defaults);
            const contending = contention(utilities, strings);
            if (contending.length) {
                throw new Error(`part sheets: a site that compiles the first of these for itself would undo the second (vite.utility-emit.ts):\n${contending.join("\n")}`);
            }
            const shared = new Set([...(tokens.get(FOUNDATION) ?? [])].filter((token) => utilities.rules.has(token)));
            const sheets = new Map<string, string>();
            for (const part of new Set([...authored.keys(), ...tokens.keys()])) {
                if (part === FOUNDATION) continue;
                const own = [...(tokens.get(part) ?? [])].filter((token) => utilities.rules.has(token) && !shared.has(token));
                const css = [
                    ...(authored.get(part) ?? []),
                    utilitySheet(utilities, own),
                ].filter(Boolean).join("\n");
                if (css) sheets.set(part, css);
            }
            const names = Object.keys(PART_SHEETS);
            const undeclared = [...sheets.keys()].filter((part) => !names.includes(part));
            const empty = names.filter((part) => !sheets.has(part));
            if (undeclared.length || empty.length) {
                throw new Error(
                    `part sheets: scripts/lib/part-sheets.mjs and this build disagree` +
                        `${undeclared.length ? `; not listed: ${undeclared.sort().join(", ")}` : ""}` +
                        `${empty.length ? `; listed and empty: ${empty.join(", ")}` : ""}`,
                );
            }
            // Vite leaves an empty sheet where a chunk is named for its stylesheet.
            for (const [name, output] of Object.entries(bundle)) {
                if (output.type === "asset" && name.endsWith(".css")) delete bundle[name];
            }
            for (const [part, css] of sheets) {
                this.emitFile({ type: "asset", fileName: `styles/${part}.css`, source: `${layerOrder}\n${css}\n` });
            }
            const common = utilitySheet(utilities, shared);
            const reads = themeReads(defaults.names([common, ...sheets.values()].join("\n")));
            this.emitFile({ type: "asset", fileName: "styles/components.css", source: `${utilities.machinery}\n${reads}\n${common}\n` });

            // 3. A chunk imports the sheet of each part it draws: one whose template it
            //    holds, or whose classes a string of the part's script names (a `cva` map a
            //    site calls without the component). A one-word class is too common in script
            //    to count: `expanded` is a state before it is a class.
            const classes = new Map(
                [...sheets].map(([part, css]) => [part, new Set([...classesIn(css)].filter((name) => /[-_:[]/.test(name)))]),
            );
            for (const chunk of chunks) {
                const needed = new Set<string>();
                for (const [id, module] of Object.entries(chunk.modules)) {
                    const part = partOf(id);
                    if (!part || !module.code) continue;
                    const own = classes.get(part);
                    const drawn = isTemplate(id.split("?", 1)[0]) || (own && classTokens(module.code).some((list) => list.some((token) => own.has(token))));
                    if (!drawn) continue;
                    if (own) needed.add(part);
                    for (const other of PART_NEEDS[part] ?? []) needed.add(other);
                    for (const css of this.getModuleInfo(id)?.importedIds ?? []) {
                        const from = compiled.has(css) ? partOf(css) : null;
                        if (from) needed.add(from);
                    }
                }
                chunk.code = [...needed].sort(byRank).map((part) => `import "./styles/${part}.css";\n`).join("") + chunk.code;
            }
        } },
    };
}
