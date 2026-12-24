"""Round 2: no pair rules; the build refuses contending classes; a site's theme values reach the parts."""
import sys
R = sys.argv[1] + '/'
p = R + 'vite.utility-emit.ts'; s = open(p).read()
def cut(s, a, b, new):
    i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
s = cut(s, " * WHERE THE RULES SIT.", " * The output is a function", ''' * WHERE THE RULES SIT. `@layer utilities.glass`: over every `@layer components` rule, as
 * a utility stands, and under every utility a site compiles for itself, whichever sheet
 * loads first. So a class a site passes to a part wins over the part's own.
 *
 * It also means a site that compiles a class glass wears lifts that one class over the
 * rest of glass's on the element: `text-left` over `data-[align=right]:text-right`. No
 * class string of glass's may hold two utilities that set one property at once, and
 * `contention` fails the build on one that does. Write the two so they never apply
 * together (`not-disabled:cursor-pointer disabled:cursor-not-allowed`), let the first read
 * what the second sets (`--tw-font-weight`), or put the rule in the part's stylesheet.
 *
''')
s = s.replace('''    /** The keyframes Tailwind's `--animate-*` defaults name, for those `css` reads. */
''', '''    /** The site's theme values `css` reads, for `compiledFor` to have Tailwind declare. */
    names(css: string): string[];
    /** The keyframes Tailwind's `--animate-*` defaults name, for those `css` reads. */
''').replace('`compiledFor`', '`themeReads`')
s = cut(s, " * Tailwind declares a theme value only", " */\nexport function themeDefaults", ''' * Tailwind declares a theme value only in a build that reads it, and a site's build does
 * not see a part's sheet. So the foundation, which the build does see, names the values the
 * parts read (`themeReads`), and a site's `@theme { --text-base: … }` reaches them. Each
 * `var()` holds the default too, for a page whose stylesheet no Tailwind compiled.
 *
 * A name glass bridges to a token of its own (`@theme inline`) is not named there. Declared
 * on `:root` it would fix `--color-primary` to the page's scheme inside a dark region, so a
 * site sets the token (`--primary`, `--font-stack-sans`) and not the bridge.
''')
s = s.replace('''    const frames = new Map<string, AtRule>();
    const tailwind''', '''    const frames = new Map<string, AtRule>();
    /** Names a site does not set in `@theme`: a bridge to a token, or glass's own clock. */
    const bridged = new Set<string>(["--default-transition-duration"]);
    const tailwind''')
s = s.replace('''            if (block && !/\\bstatic\\b/.test(block.params)) defaults.set(decl.prop, decl.value);
            else declared''', '''            if (block && !/\\bstatic\\b/.test(block.params)) defaults.set(decl.prop, decl.value);
            if (block && /\\binline\\b/.test(block.params)) bridged.add(decl.prop);
            else if (!block || /\\bstatic\\b/.test(block.params)) declared''')
s = s.replace('''        keyframes(css) {
''', '''        names(css) {
            const read = [...css.matchAll(/var\\(\\s*(--[\\w-]+)\\s*,/g)].map(([, name]) => name);
            return [...new Set(read)].filter((name) => defaults.has(name) && !bridged.has(name)).sort();
        },
        keyframes(css) {
''')
i = s.index('const SIDES = ["top"'); s = s[:i] + '''/** Has the site's Tailwind declare `names`: it looks for the read, and the rule matches nothing. */
export const themeReads = (names: string[]): string =>
    `@layer theme {\\n:not(*) {\\n--glass-theme-reads: ${names.map((name) => `var(${name})`).join(" ")};\\n}\\n}`;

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

/** What a rule paints: its selector without the class and the states it waits for. */
const subject = (selector: string): string =>
    selector.replace(CLASS_IN_SELECTOR, "").replace(/\\[[^\\]]*\\]/g, "").replace(/(?<!:):(?!:)[\\w-]+(?:\\((?:[^()]|\\([^()]*\\))*\\))?/g, "").trim();

/** `not-x:` against `x:`, or one attribute at two values: never on one element together. */
function apart(a: string, b: string): boolean {
    const variants = (name: string): string[] => name.split(/:(?![^[(]*[\\])])/).slice(0, -1);
    const [one, two] = [variants(a), variants(b)];
    const value = (variant: string) => /^(?:data|aria)-\\[([\\w-]+)=(.+)\\]$/.exec(variant);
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
    const css = [...rules].filter(([name]) => wanted.has(name)).map(([, rule]) => rule.css).join("");
    return css && lowered(`@layer utilities.glass {\\n${css}}`);
}
'''
s = s.replace(" type Container, type Rule }", " type Container, type Rule }")
open(p, 'w').write(s)
p = R + 'vite.part-sheets.ts'; s = open(p).read()
s = s.replace('classTokens, compileUtilities, themeDefaults, utilitySheet,', 'classTokens, compileUtilities, contention, themeDefaults, themeReads, utilitySheet,')
s = s.replace('''            const strings = new Map<string, string[][]>();
            const modules = new Map<string, string[][]>();
''', '''            const strings: string[][] = [];
''')
s = s.replace('''                    (strings.get(part) ?? strings.set(part, []).get(part)!).push(...found);
                    (modules.get(part) ?? modules.set(part, []).get(part)!).push(found.flat());
''', '''                    strings.push(...found);
''')
s = s.replace('''            const shared = new Set([''', '''            const contending = contention(utilities, strings);
            if (contending.length) {
                throw new Error(`part sheets: a site that compiles the first of these for itself would undo the second (vite.utility-emit.ts):\\n${contending.join("\\n")}`);
            }
            const shared = new Set([''')
s = s.replace('utilitySheet(utilities, own, strings.get(part) ?? [], modules.get(part) ?? [])', 'utilitySheet(utilities, own)')
s = s.replace('''            this.emitFile({
                type: "asset",
                fileName: "styles/components.css",
                source: `${utilities.machinery}\\n${utilitySheet(utilities, [...shared], strings.get(FOUNDATION) ?? [], modules.get(FOUNDATION) ?? [])}\\n`,
            });''', '''            const common = utilitySheet(utilities, shared);
            const reads = themeReads(defaults.names([common, ...sheets.values()].join("\\n")));
            this.emitFile({ type: "asset", fileName: "styles/components.css", source: `${utilities.machinery}\\n${reads}\\n${common}\\n` });''')
open(p, 'w').write(s)
