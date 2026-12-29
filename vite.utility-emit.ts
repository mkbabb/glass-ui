import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import tailwindcss from "@tailwindcss/postcss";
import postcss, { type AtRule, type Container, type Rule } from "postcss";

import type { StyleClosure } from "./vite.style-fold";
import { lowered } from "./vite.targets";

const require_ = createRequire(import.meta.url);

/**
 * vite.utility-emit — glass's own utilities, compiled in glass's build.
 *
 * A part's class strings name Tailwind utilities (`rounded-surface`, `px-4`), and Tailwind
 * writes a rule only for a class it scans. A site's scan does not reach a package in
 * `node_modules`, so glass compiles the classes its parts use against its own theme and
 * ships the rules: each part's in the part's sheet, the shared modules' in the
 * foundation (vite.part-sheets.ts decides which). No site scans glass's files.
 *
 * The compile takes `source(none)`, one `@source inline` line a class, and every
 * `@utility` the source declares. Of its output it keeps the utility rules and the
 * `--tw-*` machinery; the reset and the theme block are glass's or the site's already.
 * A site still builds with Tailwind: the token layer ships as `@theme` blocks.
 *
 * WHERE THE RULES SIT. `@layer utilities.glass`: over every `@layer components` rule, as
 * a utility stands, and under every utility a site compiles for itself, whichever sheet
 * loads first. So a class a site passes to a part wins over the part's own.
 *
 * One kind sits higher: a rule for a disabled or an invalid control, in `@layer utilities`.
 * There a site's `border-border` would hide the red edge of an invalid Select. Its selector
 * weighs two classes and one element (`guarded`): over a class the site writes plain or for one
 * other state (`focus-visible:border-border`), in either load order. A class the site writes
 * for the same state (`aria-invalid:border-border`) replaces glass's: `cn` drops the first of
 * the two, so a part that wears a guarded class joins its strings and the site's with `cn`.
 *
 * It also means a site that compiles a class glass wears lifts that one class over the
 * rest of glass's on the element: `text-left` over `data-[align=right]:text-right`. No
 * class string of glass's may hold two utilities that set one property at once, and
 * `contention` fails the build on one that does. Write the two so they never apply
 * together (`not-disabled:cursor-pointer disabled:cursor-not-allowed`), let the first read
 * what the second sets (`--tw-font-weight`), or put the rule in the part's stylesheet.
 *
 * The output is a function of the class set: sorted input, no dates.
 */
export interface Utilities {
    /** Class → its rules, each in the at-rules it stands in, the classes in Tailwind's order. */
    rules: Map<string, { css: string; rules: Rule[] }>;
    /** The `--tw-*` registrations and initial values, and the keyframes the rules name. */
    machinery: string;
}

/** A word Tailwind may have a rule for: it settles which do. Not a `[glass-ui:dock]` log tag, which it would take for a property. */
const WORD = /^(?!\[(?:glass-ui|typewriter):)[!*@[a-z-][^{};<\\]*$/i;

/** The words of each string in a compiled module that may be classes, a list for each string. */
export function classTokens(code: string): string[][] {
    const lists: string[][] = [];
    for (const [, text] of code.matchAll(/["'`]([^"'`\n]*?)["'`]/g)) {
        const list = text.split(/\s+/).filter((word) => word.length <= 120 && /[a-z]/i.test(word) && WORD.test(word));
        if (list.length) lists.push(list);
    }
    return lists;
}

export interface ThemeDefaults {
    /** The theme's font names again, not `inline`: `font-sans` reads `var(--font-sans)`. */
    fonts: string;
    /** Gives each `var()` of a theme value its default as fallback. */
    fill(css: Container): void;
    /** The site's theme values `css` reads, for `themeReads` to have Tailwind declare. */
    names(css: string): string[];
    /** The keyframes Tailwind's `--animate-*` defaults name, for those `css` reads. */
    keyframes(css: Container): AtRule[];
}

/**
 * The theme's defaults, for CSS that compiles apart from the site's stylesheet.
 *
 * Tailwind declares a theme value only in a build that reads it, and a site's build does
 * not see a part's sheet. So the foundation, which the build does see, names the values the
 * parts read (`themeReads`), and a site's `@theme { --text-base: … }` reaches them. Each
 * `var()` holds the default too, for a page whose stylesheet no Tailwind compiled.
 *
 * A name glass bridges to a token of its own (`@theme inline`) is not named there. Declared
 * on `:root` it would fix `--color-primary` to the page's scheme inside a dark region, so a
 * site sets the token (`--primary`) and not the bridge. The font names are the exception: a
 * face doesn't follow the scheme, and glass's type classes read them by name already.
 */
export function themeDefaults(root: string, closure: StyleClosure): ThemeDefaults {
    const defaults = new Map<string, string>();
    const frames = new Map<string, AtRule>();
    /** Names a site does not set in `@theme`: a bridge to a token, or glass's own clock. */
    const bridged = new Set<string>(["--default-transition-duration"]);
    const tailwind = resolve(dirname(require_.resolve("tailwindcss/package.json")), "theme.css");
    postcss.parse(readFileSync(tailwind, "utf-8")).walkAtRules("theme", (theme) => {
        theme.walkDecls((decl) => {
            if (decl.prop.startsWith("--")) defaults.set(decl.prop, decl.value);
        });
        theme.walkAtRules("keyframes", (rule) => {
            frames.set(rule.params.trim(), rule);
        });
    });
    // Glass's own theme values come the same way, but for a `static` block, which Tailwind
    // always declares. A name glass sets in a plain rule is on the page.
    const ownFrames = new Set<string>();
    const declared = new Set<string>();
    const fonts = new Map<string, string>();
    /** `@theme static` names. A site that sets one again in a plain `@theme` takes the `static`
        off it, and Tailwind then declares it only where it is read. */
    const fixed = new Set<string>();
    for (const path of closure.cssSources) {
        const source = postcss.parse(readFileSync(path, "utf-8"));
        source.walkDecls((decl) => {
            if (!decl.prop.startsWith("--")) return;
            const block = decl.parent?.type === "atrule" && (decl.parent as AtRule).name === "theme" ? (decl.parent as AtRule) : null;
            if (block && !/\bstatic\b/.test(block.params)) defaults.set(decl.prop, decl.value);
            if (block && /\binline\b/.test(block.params)) {
                if (decl.prop.startsWith("--font-")) fonts.set(decl.prop, decl.value);
                else bridged.add(decl.prop);
            }
            if (block && /\bstatic\b/.test(block.params)) fixed.add(decl.prop);
            if (!block || fixed.has(decl.prop)) declared.add(decl.prop);
        });
        source.walkAtRules("keyframes", (rule) => {
            ownFrames.add(rule.params.trim());
        });
    }
    for (const prop of declared) defaults.delete(prop);
    // Every `.transition-*` reads this duration, so it follows glass's own clock.
    if (defaults.has("--default-transition-duration")) {
        defaults.set("--default-transition-duration", "var(--duration-fast, 150ms)");
    }

    const filled = (value: string): string => {
        let output = "";
        for (let index = 0; index < value.length; index++) {
            if (!value.startsWith("var(", index)) {
                output += value[index];
                continue;
            }
            let depth = 0;
            let end = index;
            for (; end < value.length; end++) {
                if (value[end] === "(") depth++;
                else if (value[end] === ")" && --depth === 0) break;
            }
            const body = value.slice(index + 4, end);
            const comma = body.indexOf(",");
            const property = body.slice(0, comma === -1 ? undefined : comma).trim();
            const authored = comma === -1 ? "" : `,${filled(body.slice(comma + 1))}`;
            const fallback = defaults.get(property);
            output += `var(${property}${authored || (fallback ? `, ${fallback}` : "")})`;
            index = end;
        }
        return output;
    };
    return {
        fonts: `@theme {\n${[...fonts].map(([name, value]) => `${name}: ${value};`).join("\n")}\n}`,
        fill(css) {
            css.walkDecls((decl) => {
                if (decl.value.includes("var(")) decl.value = filled(decl.value);
            });
        },
        names(css) {
            const read = [...css.matchAll(/var\(\s*(--[\w-]+)/g)].map(([, name]) => name);
            return [...new Set(read)].filter((name) => (defaults.has(name) || fixed.has(name)) && !bridged.has(name)).sort();
        },
        keyframes(css) {
            const names = new Set<string>();
            css.walkDecls((decl) => {
                for (const [, property] of decl.value.matchAll(/var\(\s*(--animate-[\w-]+)/g)) {
                    names.add((defaults.get(property) ?? "").trim().split(/\s+/)[0]);
                }
            });
            return [...names].sort().flatMap((name) => (frames.has(name) && !ownFrames.has(name) ? [frames.get(name)!.clone()] : []));
        },
    };
}

export async function compileUtilities(root: string, tokens: Set<string>, closure: StyleClosure, theme: ThemeDefaults): Promise<Utilities> {
    const themePath = resolve(root, "src/styles/theme.css");
    const safelist = [...tokens].sort();

    // Glass's own `@utility` names join the compile, so a class string may use one
    // (`shadow-cartoon`, `transition-control`). Nothing else of those sheets is taken.
    const ownUtilities = closure.orderedCssSources
        .flatMap((path) => {
            const rules: string[] = [];
            postcss.parse(readFileSync(path, "utf-8")).walkAtRules("utility", (rule) => {
                rules.push(rule.toString());
            });
            return rules;
        })
        .join("\n");
    const inlineLines = safelist.map((token) => `@source inline("${token}");`).join("\n");
    const input = `@import "tailwindcss" source(none);\n@import "${themePath}";\n${theme.fonts}\n${ownUtilities}\n${inlineLines}\n`;
    const compiled = await postcss([tailwindcss({ optimize: false })]).process(input, { from: themePath, to: undefined });
    const parsed = postcss.parse(compiled.css);

    const kept = postcss.root();
    parsed.walkAtRules("layer", (node) => {
        if (node.params === "utilities") node.nodes?.forEach((child) => kept.append(child.clone()));
    });
    parsed.walkAtRules("property", (node) => {
        if (node.params.startsWith("--tw-")) kept.append(node.clone());
    });
    // Of the `@supports` blocks, only the one that sets `--tw-*` initial values.
    parsed.walkAtRules("supports", (node) => {
        const declared: string[] = [];
        node.walkDecls((decl) => {
            declared.push(decl.prop);
        });
        if (declared.length && declared.every((prop) => prop.startsWith("--tw-"))) kept.append(node.clone());
    });

    theme.fill(kept);
    for (const frames of theme.keyframes(kept)) kept.append(frames);

    const rules: Utilities["rules"] = new Map();
    const machinery: string[] = [];
    for (const node of kept.nodes) {
        if (node.type === "atrule" && /^(?:property|supports|keyframes)$/.test(node.name) && !holdsClass(node)) {
            machinery.push(node.toString());
            continue;
        }
        const own = node.type === "rule" ? [node] : [];
        if (node.type === "atrule") node.walkRules((rule) => void own.push(rule));
        for (const rule of own) {
            if (rule.parent?.type === "rule") continue;
            const name = [...rule.selector.matchAll(new RegExp(CLASS_IN_SELECTOR, "g"))]
                .map(([, found]) => found.replace(/\\(.)/g, "$1"))
                .find((found) => tokens.has(found));
            if (!name) throw new Error(`utility emit: a compiled rule names no class: ${rule.toString().slice(0, 80)}`);
            const entry = rules.get(name) ?? rules.set(name, { css: "", rules: [] }).get(name)!;
            entry.css += `${within(rule, (isGuarded(name) ? guarded(rule) : rule).toString())}\n`;
            entry.rules.push(rule);
        }
    }
    return { rules, machinery: machinery.join("\n") };
}

/** `md:disabled:p-1` → `md`, `disabled`. */
const variantsOf = (name: string): string[] => name.split(/:(?![^[(]*[\])])/).slice(0, -1);

/** A class for a control that is disabled or invalid, by any spelling of the state. */
const isGuarded = (name: string): boolean =>
    variantsOf(name).some((variant) => !variant.startsWith("not-") && /(?:^|[-[])(?:disabled|invalid)(?![\w-])/.test(variant));

/** `.name:disabled` as `.name:not(html.html):where(:disabled)`: two classes and an element, whatever the state is. */
const guarded = (rule: Rule): Rule =>
    rule.clone({ selector: rule.selector.replace(/^(\.(?:\\.|[^\\\s:.[>+~,()])+)(?!::)([:[](?:(?!::)[^])*)/, "$1:not(html.html):where($2)") });

const CLASS_IN_SELECTOR = /\.((?:\\.|[^\\\s:.[>+~,()])+)/;

const holdsClass = (node: AtRule): boolean => {
    let found = false;
    node.walkRules((rule) => {
        if (rule.selector.includes(".")) found = true;
    });
    return found;
};

/** `css` inside the at-rules `rule` stands in. */
function within(rule: Rule, css: string): string {
    let out = css;
    for (let at = rule.parent; at?.type === "atrule"; at = at.parent as typeof at) {
        const { name, params } = at as AtRule;
        out = `@${name} ${params} {\n${out}\n}`;
    }
    return out;
}

/** Has the site's Tailwind declare `names`: it looks for the read, and the rule matches nothing. */
export const themeReads = (names: string[]): string =>
    `@layer theme {\n:not(*) {\n--glass-theme-reads: ${names.map((name) => `var(${name})`).join(" ")};\n}\n}`;

const SIDES = ["top", "right", "bottom", "left"];
const LONGHANDS: Record<string, string[]> = {
    padding: SIDES.map((side) => `padding-${side}`),
    margin: SIDES.map((side) => `margin-${side}`),
    inset: SIDES,
    "border-width": SIDES.map((side) => `border-${side}-width`),
    border: ["border-style", "border-color", ...SIDES.map((side) => `border-${side}-width`)],
    gap: ["row-gap", "column-gap"],
    overflow: ["overflow-x", "overflow-y"],
    font: ["font-size", "font-weight", "line-height"],
    background: ["background-color", "background-image"],
    transition: ["transition-property", "transition-duration", "transition-timing-function"],
};
const LOGICAL: Record<string, string[]> = {
    inline: ["left", "right"], "inline-start": ["left"], "inline-end": ["right"],
    block: ["top", "bottom"], "block-start": ["top"], "block-end": ["bottom"],
};
const longhands = (prop: string): string[] => {
    const logical = /^(padding|margin|inset|border)-((?:inline|block)(?:-start|-end)?)(-width)?$/.exec(prop);
    if (!logical) return LONGHANDS[prop] ?? [prop];
    const [, box, axis, width] = logical;
    return LOGICAL[axis].map((side) => (box === "inset" ? side : `${box}-${side}${width ?? ""}`));
};

/** What a rule paints: its selector without the class and the states it waits for. A `*:`
    class is `:is(.name > *)`, the element's children. */
const subject = (selector: string): string =>
    /^:is\(.*[>\s]\s*\*\)/.test(selector) ? "*" : selector.replace(CLASS_IN_SELECTOR, "").replace(/\[[^\]]*\]/g, "").replace(/(?<!:):(?!:)[\w-]+(?:\((?:[^()]|\([^()]*\))*\))?/g, "").trim();

/** `not-x:` against `x:`, or one attribute at two values: never on one element together. */
function apart(a: string, b: string): boolean {
    const [one, two] = [variantsOf(a), variantsOf(b)];
    const value = (variant: string) => /^(?:data|aria)-\[([\w-]+)=(.+)\]$/.exec(variant);
    return one.some((x) => two.some((y) => {
        if (x === `not-${y}` || y === `not-${x}` || /^motion-(safe|reduce)$/.test(x) && /^motion-(safe|reduce)$/.test(y) && x !== y) return true;
        const [left, right] = [value(x), value(y)];
        return !!left && !!right && left[1] === right[1] && left[2] !== right[2];
    }));
}

/**
 * The class strings that hold two utilities a site could reorder: both set one property of
 * one element, to different values, and the first does not read what the second sets. The
 * build stops on them (WHERE THE RULES SIT, above).
 */
export function contention({ rules }: Utilities, strings: string[][]): string[] {
    const order = new Map([...rules.keys()].map((name, index) => [name, index]));
    const written = (name: string) => rules.get(name)!.rules.map((rule) => {
        const set = new Map<string, string>();
        rule.walkDecls((decl) => {
            for (const prop of longhands(decl.prop)) set.set(prop, decl.value);
        });
        return { on: subject(rule.selector), set };
    });
    const found = new Set<string>();
    for (const list of strings) {
        const worn = [...new Set(list)].filter((name) => rules.has(name)).sort((a, b) => order.get(a)! - order.get(b)!);
        for (const [index, later] of worn.entries()) {
            for (const earlier of worn.slice(0, index)) {
                if (apart(earlier, later)) continue;
                const clash = written(earlier).some((under) => written(later).some((over) =>
                    under.on === over.on && [...over.set].some(([prop, value]) => {
                        const first = under.set.get(prop);
                        if (first === undefined || first === value || prop.startsWith("--tw-")) return false;
                        return ![...over.set.keys()].some((name) => name.startsWith("--") && first.includes(`var(${name}`));
                    })));
                if (clash) found.add(`"${earlier}" and "${later}" in "${list.join(" ")}"`);
            }
        }
    }
    return [...found];
}

/** The utilities one sheet carries, `names` once each, in Tailwind's order. */
export function utilitySheet({ rules }: Utilities, names: Iterable<string>): string {
    const wanted = new Set(names);
    const css = (guard: boolean) => [...rules].filter(([name]) => wanted.has(name) && isGuarded(name) === guard).map(([, rule]) => rule.css).join("");
    const layer = (name: string, body: string) => body && `@layer ${name} {\n${body}}\n`;
    const sheet = layer("utilities.glass", css(false)) + layer("utilities", css(true));
    return sheet && lowered(sheet);
}
