import { baseSizeCss } from "./vite.base-size";
import {
    cpSync,
    existsSync,
    readdirSync,
    readFileSync,
    statSync,
    writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";

import postcss, { type Container } from "postcss";

import { minifyCss } from "./scripts/lib/minify-css.mjs";
// @ts-ignore — the runtime policy is an intentionally untyped shared ESM leaf.
import { buildEntrySet, CSS_FONT_EXPORTS, readTree } from "./scripts/lib/subpath-policy.mjs";
import { PART_SHEETS, partFiles } from "./scripts/lib/part-sheets.mjs";

/**
 * vite.style-fold — the published stylesheets of the foundation.
 *
 * `collectStyleClosure` walks every stylesheet the package's entries reach, so the utility
 * compile knows which names glass declares. `copyStyleAssets` copies the foundation
 * (`src/styles`) and the woff2 files its `@font-face` rules point at; the parts' sheets are
 * written by vite.part-sheets.ts. The passes after it put every backdrop declaration in its
 * prefixed pair and strip comments.
 *
 * FONTS ARE FILES. `src/styles/fonts.css` points at `../fonts/<family>/<face>.woff2`, and
 * `dist/` keeps the two folders side by side, so the URL is the same in both. A site's
 * bundler hashes and copies the files it follows. A site that links the package with
 * `file:` adds the linked `dist` to Vite's `server.fs.allow`.
 */

/** Where the shared utilities enter the index: ahead of the terminal accessibility mode. */
const COMPONENTS_SHEET = "components.css";

export function importSharedUtilities(distStyles: string): void {
    const path = resolve(distStyles, "index.css");
    const css = readFileSync(path, "utf-8");
    const mode = /^@import\s+["']\.\/accessibility\.css["'];/m.exec(css);
    if (!mode) throw new Error("style fold: styles/index.css does not import the accessibility mode");
    writeFileSync(path, `${css.slice(0, mode.index)}@import "./${COMPONENTS_SHEET}";\n${css.slice(mode.index)}`, "utf-8");
}

export type StyleClosure = {
    sources: Set<string>;
    copySources: Set<string>;
    cssSources: Set<string>;
    fontSources: Set<string>;
    fontRoots: string[];
    orderedCssSources: string[];
};

function filesUnder(root: string): string[] {
    if (!existsSync(root)) return [];
    return readdirSync(root, { recursive: true })
        .map((path) => resolve(root, path.toString()))
        .filter((path) => {
            try {
                return statSync(path).isFile();
            } catch {
                return false;
            }
        });
}

function resolveSourceReference(from: string, reference: string): string | null {
    const clean = reference.split(/[?#]/, 1)[0];
    if (!clean.startsWith(".")) return null;
    const base = resolve(dirname(from), clean);
    const candidates = [
        base,
        `${base}.css`,
        `${base}.ts`,
        `${base}.js`,
        `${base}.vue`,
        `${base}.svg`,
        `${base}.woff2`,
        `${base}.woff`,
        `${base}.ttf`,
        `${base}.otf`,
        `${base}.png`,
        `${base}.jpg`,
        `${base}.jpeg`,
        `${base}.gif`,
        `${base}.webp`,
        resolve(base, "index.css"),
        resolve(base, "index.ts"),
    ];
    return candidates.find((path) => existsSync(path) && statSync(path).isFile()) ?? null;
}

/**
 * A script specifier resolves the way the bundler resolves it: the exact path, else a
 * module extension or a directory index. An extensionless specifier never names a
 * sheet, so `import { isAriaInvalid } from "../_shared/field/control"` is `control.ts`,
 * not the `control.css` beside it (which ships only through its `<style src>` in the
 * SFC bundle). The CSS-first order of `resolveSourceReference` is for CSS references.
 */
function resolveScriptReference(from: string, reference: string): string | null {
    const clean = reference.split(/[?#]/, 1)[0];
    if (!clean.startsWith(".")) return null;
    const base = resolve(dirname(from), clean);
    const candidates = [
        base,
        `${base}.ts`,
        `${base}.js`,
        `${base}.vue`,
        resolve(base, "index.ts"),
        resolve(base, "index.js"),
    ];
    return candidates.find((path) => existsSync(path) && statSync(path).isFile()) ?? null;
}

function isCodeBearingSource(path: string): boolean {
    return /\.(?:vue|jsx?|tsx?|mjs|mts|cjs|cts)$/.test(path);
}

function cssReferences(source: string): string[] {
    const cleaned = source
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/url\(\s*(["'])data:[\s\S]*?\1\s*\)/g, "");
    const references: string[] = [];
    const importPattern = /@import\s+(?:url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)|"([^"]+)"|'([^']+)')/g;
    for (const match of cleaned.matchAll(importPattern)) {
        const reference = match.slice(1).find(Boolean);
        if (reference) references.push(reference);
    }
    const urlPattern = /url\(\s*["']?([^"')\s]+)["']?\s*\)/g;
    for (const match of cleaned.matchAll(urlPattern)) references.push(match[1]);
    return references;
}

function localCssProperties(source: string): { produced: Set<string>; consumed: Set<string> } {
    const parsed = postcss.parse(source);
    const produced = new Set<string>();
    const consumed = new Set<string>();
    parsed.walkDecls((decl) => {
        if (decl.prop.startsWith("--")) produced.add(decl.prop);
        for (const match of decl.value.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) consumed.add(match[1]);
    });
    return { produced, consumed };
}

type InlineStyle = { id: string; owner: string; source: string };

function inlineStyles(path: string): InlineStyle[] {
    const source = readFileSync(path, "utf8");
    const styles: InlineStyle[] = [];
    let index = 0;
    for (const match of source.matchAll(/^[ \t]*<style\b([^>]*)>([\s\S]*?)^[ \t]*<\/style>/gim)) {
        const attributes = match[1] ?? "";
        if (/\bsrc\s*=/.test(attributes)) continue;
        styles.push({ id: `${path}#style-${index++}`, owner: path, source: match[2] ?? "" });
    }
    return styles;
}

function visitVue(
    path: string,
    visitCss: (path: string) => void,
    visitInlineCss: (style: InlineStyle) => void,
    visitScript: (path: string) => void,
): void {
    const source = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    for (const match of source.matchAll(/<style\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
        const css = resolveSourceReference(path, match[1]);
        if (css) visitCss(css);
        else throw new Error(`${path}: dangling SFC style reference ${match[1]}`);
    }
    for (const style of inlineStyles(path)) visitInlineCss(style);
    for (const match of source.matchAll(/(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)) {
        const reference = match[1] ?? match[2];
        if (!reference.startsWith(".")) continue;
        const target = resolveScriptReference(path, reference);
        if (!target) throw new Error(`${path}: dangling SFC/script reference ${reference}`);
        if (target.endsWith(".css")) throw new Error(`${path}: a part's stylesheet is listed in scripts/lib/part-sheets.mjs, not imported: ${reference}`);
        if (/\.(?:vue|ts|js)$/.test(target)) visitScript(target);
    }
}

type FontRoot = { sourceRoot: string; targetPrefix: string };

function declaredStyleRoots(root: string): { cssRoots: string[]; fontRoots: FontRoot[] } {
    const cssRoots: string[] = [];
    const fontRoots: FontRoot[] = [];
    for (const target of Object.values(CSS_FONT_EXPORTS) as string[]) {
        const relativeTarget = target.replace(/^\.\/dist\//, "");
        const wildcard = relativeTarget.indexOf("*");
        if (wildcard !== -1) {
            fontRoots.push({
                sourceRoot: resolve(root, "src", relativeTarget.slice(0, wildcard)),
                targetPrefix: relativeTarget.slice(0, wildcard),
            });
        } else if (relativeTarget.endsWith(".css")) {
            const source = resolve(root, "src", relativeTarget);
            if (existsSync(source)) cssRoots.push(source);
        }
    }
    return { cssRoots: [...new Set(cssRoots)], fontRoots };
}

function declaredFontSource(reference: string, fontRoots: FontRoot[]): string | null {
    const normalized = reference.replace(/^@mkbabb\/glass-ui\//, "");
    for (const { sourceRoot, targetPrefix } of fontRoots) {
        if (!normalized.startsWith(targetPrefix)) continue;
        const candidate = resolve(sourceRoot, normalized.slice(targetPrefix.length));
        if (!candidate.startsWith(`${sourceRoot}/`)) return null;
        return candidate;
    }
    return null;
}

export function collectStyleClosure(root: string): StyleClosure {
    const { cssRoots: declaredCssRoots, fontRoots: declaredFontRoots } = declaredStyleRoots(root);
    const sources = new Set<string>();
    const copySources = new Set<string>();
    const cssSources = new Set<string>();
    const orderedCssSources: string[] = [];
    const fontSources = new Set<string>();
    const addCopySource = (path: string, owner: string): void => {
        if (isCodeBearingSource(path)) {
            throw new Error(`${owner}: code-bearing source cannot be a published style asset ${path}`);
        }
        copySources.add(path);
    };
    const cssNodes = new Map<string, { id: string; owner: string; source: string; file: string | null }>();
    for (const path of filesUnder(resolve(root, "src")).filter((path) => path.endsWith(".css"))) {
        cssNodes.set(path, { id: path, owner: path, source: readFileSync(path, "utf8"), file: path });
    }
    for (const path of filesUnder(resolve(root, "src")).filter((path) => path.endsWith(".vue"))) {
        for (const style of inlineStyles(path)) cssNodes.set(style.id, { ...style, file: null });
    }
    const producers = new Map<string, Set<string>>();
    for (const node of cssNodes.values()) {
        for (const property of localCssProperties(node.source).produced) {
            const paths = producers.get(property) ?? new Set<string>();
            paths.add(node.id);
            producers.set(property, paths);
        }
    }
    const analyzedCss = new Set<string>();
    const publishedCss = new Set<string>();
    const visitCssNode = (
        node: { id: string; owner: string; source: string; file: string | null },
        publish = false,
    ): void => {
        if (!node) return;
        if (node.file && !existsSync(node.file)) throw new Error(`style closure: missing source ${node.file}`);
        const analyze = !analyzedCss.has(node.id);
        const promote = publish && !publishedCss.has(node.id);
        if (!analyze && !promote) return;
        if (analyze) analyzedCss.add(node.id);
        if (promote) publishedCss.add(node.id);
        if (node.file && analyze) {
            sources.add(node.file);
            cssSources.add(node.file);
            orderedCssSources.push(node.file);
        }
        if (node.file && promote) addCopySource(node.file, node.owner);
        if (analyze) {
            for (const property of localCssProperties(node.source).consumed) {
                for (const producer of producers.get(property) ?? []) {
                    const producerNode = cssNodes.get(producer);
                    if (producerNode) visitCssNode(producerNode);
                }
            }
        }
        for (const reference of cssReferences(node.source)) {
            const font = declaredFontSource(reference, declaredFontRoots);
            if (font) {
                if (!existsSync(font)) throw new Error(`${node.owner}: dangling font reference ${reference}`);
                sources.add(font);
                fontSources.add(font);
                if (publish) addCopySource(font, node.owner);
                continue;
            }
            if (/^(?:[a-z][a-z+.-]*:|#|\/\/|\/|var\()/i.test(reference)) continue;
            const target = resolveSourceReference(node.owner, reference);
            if (!target) throw new Error(`${node.owner}: dangling CSS reference ${reference}`);
            sources.add(target);
            if (declaredFontRoots.some(({ sourceRoot }) => target.startsWith(`${sourceRoot}/`))) fontSources.add(target);
            if (target.endsWith(".css")) {
                const targetNode = cssNodes.get(target) ?? {
                    id: target,
                    owner: target,
                    source: readFileSync(target, "utf8"),
                    file: target,
                };
                cssNodes.set(target, targetNode);
                visitCssNode(targetNode, publish);
            } else if (publish) addCopySource(target, node.owner);
        }
    };
    const visitCss = (path: string, publish = false): void => {
        if (!existsSync(path)) throw new Error(`style closure: missing source ${path}`);
        const node = cssNodes.get(path) ?? {
            id: path,
            owner: path,
            source: readFileSync(path, "utf8"),
            file: path,
        };
        cssNodes.set(path, node);
        visitCssNode(node, publish);
    };
    const visitInlineCss = (style: InlineStyle): void => {
        const node = cssNodes.get(style.id);
        if (node) visitCssNode(node);
    };
    const visitingScripts = new Set<string>();
    const visitScript = (path: string): void => {
        if (!path || visitingScripts.has(path) || !existsSync(path)) return;
        visitingScripts.add(path);
        sources.add(path);
        if (path.endsWith(".vue")) {
            visitVue(path, visitCss, visitInlineCss, visitScript);
            return;
        }
        const source = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
        for (const match of source.matchAll(/(?:import|export)\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)) {
            const reference = match[1] ?? match[2];
            if (!reference.startsWith(".")) continue;
            const target = resolveScriptReference(path, reference);
            if (!target) throw new Error(`${path}: dangling public reference ${reference}`);
            if (/\.(?:vue|ts|js)$/.test(target)) visitScript(target);
            else addCopySource(target, path);
        }
    };
    for (const source of Object.values(buildEntrySet(readTree({ repoRoot: root })).entries) as string[]) {
        visitScript(resolve(root, source));
    }
    for (const part of Object.keys(PART_SHEETS)) for (const path of partFiles(part)) visitCss(path);
    for (const path of declaredCssRoots) {
        if (!existsSync(path)) throw new Error(`style closure: declared CSS root is missing ${path}`);
        visitCss(path, true);
    }
    return {
        sources,
        copySources,
        cssSources,
        fontSources,
        fontRoots: declaredFontRoots.map(({ sourceRoot }) => sourceRoot),
        orderedCssSources,
    };
}

export function copyStyleAssets(root: string, closure: StyleClosure, outputRoot: string): string {
    const distStyles = resolve(outputRoot, "styles");
    const copyFilter = (sourceRoot: string) => (source: string): boolean => {
        if (source === sourceRoot || closure.copySources.has(source)) return true;
        if (!existsSync(source)) return false;
        if (!statSync(source).isDirectory()) return false;
        return [...closure.copySources].some((candidate) => candidate.startsWith(`${source}/`));
    };
    for (const name of ["styles", "fonts"]) {
        const from = resolve(root, "src", name);
        cpSync(from, resolve(outputRoot, name), { recursive: true, filter: copyFilter(from) });
    }
    return distStyles;
}

/** Every `.css` under each root — a root may be a directory to walk or a single file. */
function cssFilesUnder(...roots: string[]): string[] {
    return roots.flatMap((root) => {
        if (!existsSync(root)) return [];
        if (statSync(root).isFile()) return root.endsWith(".css") ? [root] : [];
        return filesUnder(root).filter((path) => path.endsWith(".css"));
    });
}

/**
 * normalizeBackdropFilterPairs — normalize the shipped CSS after Vite/Lightning emits
 * it. Source and generated bundles may contain either leg; the pass makes every
 * surviving declaration an adjacent, same-value pair in canonical order. Runs
 * after the cpSync, SFC fold, utility emit, and font inline so it covers the
 * complete shipped cascade. Idempotent for an already canonical pair.
 *
 * WHY BOTH LEGS, EMITTED AT BUILD: Safari ≤17 implements the webkit-only form, so
 * the shipped policy is that every backdrop declaration carries both — including
 * `backdrop-filter: none` resets — rather than a source-side `@supports` restatement
 * (the collapsed capability ladder, `glass/a11y-fallback.css`). The lexical minifier
 * is prefix-blind and preserves the normalized pair; the shipped bytes are asserted
 * by G-GLASS-HAS-FROST arm (b) in `tests/styles/backdrop-prefix-normalization.test.ts`.
 */
export function normalizeBackdropFilterPairs(css: string): string {
    const stylesheet = postcss.parse(css);

    const normalizeContainer = (container: Container) => {
        for (let index = 0; index < (container.nodes?.length ?? 0); index++) {
            const node = container.nodes?.[index];
            if (
                !node ||
                node.type !== "decl" ||
                (node.prop !== "backdrop-filter" && node.prop !== "-webkit-backdrop-filter")
            ) {
                continue;
            }

            const next = container.nodes?.[index + 1];
            if (
                node.prop === "-webkit-backdrop-filter" &&
                next?.type === "decl" &&
                next.prop === "backdrop-filter" &&
                next.value === node.value &&
                next.important === node.important
            ) {
                index++;
                continue;
            }

            if (
                node.prop === "backdrop-filter" &&
                next?.type === "decl" &&
                next.prop === "-webkit-backdrop-filter" &&
                next.value === node.value &&
                next.important === node.important
            ) {
                node.prop = "-webkit-backdrop-filter";
                next.prop = "backdrop-filter";
                index++;
                continue;
            }

            if (node.prop === "-webkit-backdrop-filter") {
                node.cloneAfter({ prop: "backdrop-filter" });
            } else {
                node.cloneBefore({ prop: "-webkit-backdrop-filter" });
            }
            index++;
        }
    };

    normalizeContainer(stylesheet);
    stylesheet.walk((node) => {
        if (node.type === "rule" || node.type === "atrule") {
            normalizeContainer(node);
        }
    });

    return stylesheet.toString();
}

/**
 * normalizeShippedBackdropPairs — apply the pass in place over the emitted CSS.
 * Each path is a directory (walked for `.css`) or a single `.css` file.
 */
export function normalizeShippedBackdropPairs(...paths: string[]): void {
    for (const path of cssFilesUnder(...paths)) {
        const src = readFileSync(path, "utf-8");
        const out = normalizeBackdropFilterPairs(src);
        if (out !== src) writeFileSync(path, out, "utf-8");
    }
}

/** Every shipped sheet's `rem` on `--ui-base-size` (vite.base-size.ts), in place. */
export function baseSizeStyleAssets(...cssRoots: string[]): void {
    for (const path of cssFilesUnder(...cssRoots)) {
        const src = readFileSync(path, "utf-8");
        const out = baseSizeCss(src);
        if (out !== src) writeFileSync(path, out, "utf-8");
    }
}

/**
 * minifyStyleAssets — strip the comments and whitespace of every published sheet.
 *
 * Lexical on purpose (`scripts/lib/minify-css.mjs`): the foundation ships Tailwind source
 * directives (`@theme`, `@utility`, `@apply`) for the site's own build, both legs of each
 * backdrop pair and `@supports` fallbacks, and a structural minifier would drop or fail on
 * those. Runs last. `src/` keeps its comments.
 */
export function minifyStyleAssets(...cssRoots: string[]): void {
    for (const path of cssFilesUnder(...cssRoots)) {
        const src = readFileSync(path, "utf-8");
        const min = minifyCss(src);
        if (min !== src) writeFileSync(path, min, "utf-8");
    }
}
