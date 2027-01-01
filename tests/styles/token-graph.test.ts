import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { semanticTokens, tokenDomains } from "../../src/styles/tokens/manifest";

const sourceFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
        const path = join(dir, entry.name);
        return entry.isDirectory()
            ? sourceFiles(path)
            : /\.(?:css|ts|vue)$/.test(path) ? [path] : [];
    });

const source = sourceFiles(join(process.cwd(), "src"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
const css = sourceFiles(join(process.cwd(), "src"))
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n")
    .replace(/\/\*[\s\S]*?\*\//g, "");

/** The selector of the rule a declaration at `at` sits in. */
const selectorAt = (at: number): string => {
    for (let i = at, depth = 0; i >= 0; i--) {
        if (css[i] === "}") depth++;
        else if (css[i] === "{" && depth-- === 0) {
            return css.slice(Math.max(css.lastIndexOf("}", i), css.lastIndexOf("{", i - 1), css.lastIndexOf(";", i)) + 1, i).trim();
        }
    }
    return "";
};
/** Two rules never declare on one element when one names a class the other excludes. */
const disjoint = (a: string, b: string): boolean =>
    [[a, b], [b, a]].some(([x, y]) =>
        [...x.matchAll(/:not\((\.[\w-]+)\)/g)].some((m) => new RegExp(`\\${m[1]}(?![\\w-])`).test(y.replace(/:not\([^)]*\)/g, ""))),
    );

// Three registers hand a parent's private colours down: a plate its lifted ones, the box of a
// menu's rows the ones its tinted row takes, and a row all of its own. Each is written on the
// parent and read only by what stands in it, so the pair of declarations sits on two elements
// and closes no cycle on either.
const HANDED_DOWN =
    /var\(--_(?:plate-(?:on-)?(?:red|primary|info)|(?:lit|row)-(?:on-)?(?:red|primary|info|success|warning)|row-muted)\)/;

// token -> referenced token -> the selectors of the rules that declare that edge.
const declarations = new Map<string, Map<string, string[]>>();
for (const match of css.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
    if (HANDED_DOWN.test(match[2])) continue;
    const refs = declarations.get(match[1]) ?? new Map<string, string[]>();
    for (const ref of match[2].matchAll(/var\(\s*(--[\w-]+)/g)) refs.set(ref[1], [...(refs.get(ref[1]) ?? []), selectorAt(match.index!)]);
    declarations.set(match[1], refs);
}

const publicTokens = tokenDomains.flatMap((domain) => semanticTokens[domain]);
const definedTokens = new Set([
    ...declarations.keys(),
    ...Array.from(source.matchAll(/\[(--[\w-]+):/g), (match) => match[1]),
]);

describe("semantic token graph", () => {
    it("backs every published token with a source declaration, without duplicates", () => {
        expect(new Set(publicTokens).size).toBe(publicTokens.length);
        expect(publicTokens.filter((token) => !definedTokens.has(token))).toEqual([]);
    });

    it("contains no custom-property alias cycle", () => {
        const visiting = new Set<string>();
        const visited = new Set<string>();
        const cycles: string[] = [];

        // A cycle is one only where every two of its declarations in a row can meet on one
        // element (W-I.8 RU-139: a vertical dock's ends read its sides, a horizontal dock's
        // its block pad, under `.vertical` and `:not(.vertical)`).
        const meets = (ring: string[]) =>
            ring.slice(0, -2).every((a, i) => {
                const [b, c] = [ring[i + 1]!, ring[i + 2]!];
                return declarations.get(a)!.get(b)!.some((x) => declarations.get(b)!.get(c)!.some((y) => !disjoint(x, y)));
            });
        const visit = (token: string, path: string[]) => {
            if (visiting.has(token)) {
                const ring = path.slice(path.indexOf(token));
                if (meets([...ring, ring[1]!])) cycles.push([...ring, token].join(" -> "));
                return;
            }
            if (visited.has(token)) return;
            visiting.add(token);
            for (const ref of declarations.get(token)?.keys() ?? []) {
                if (declarations.has(ref)) visit(ref, [...path, ref]);
            }
            visiting.delete(token);
            visited.add(token);
        };

        for (const token of declarations.keys()) visit(token, [token]);
        expect(cycles).toEqual([]);
    });
});
