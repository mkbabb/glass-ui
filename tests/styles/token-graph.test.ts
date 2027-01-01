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

// Three registers hand a parent's private colours down: a plate its lifted ones, the box of a
// menu's rows the ones its tinted row takes, and a row all of its own. Each is written on the
// parent and read only by what stands in it, so the pair of declarations sits on two elements
// and closes no cycle on either.
const HANDED_DOWN =
    /var\(--_(?:plate-(?:on-)?(?:red|primary|info)|(?:lit|row)-(?:on-)?(?:red|primary|info|success|warning)|row-muted)\)/;
const perElement = css
    .split(";")
    .filter((declaration) => !HANDED_DOWN.test(declaration))
    .join(";");

const declarations = new Map<string, Set<string>>();
for (const match of perElement.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
    const refs = declarations.get(match[1]) ?? new Set<string>();
    for (const ref of match[2].matchAll(/var\(\s*(--[\w-]+)/g)) refs.add(ref[1]);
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

        const visit = (token: string, path: string[]) => {
            if (visiting.has(token)) {
                cycles.push([...path.slice(path.indexOf(token)), token].join(" -> "));
                return;
            }
            if (visited.has(token)) return;
            visiting.add(token);
            for (const ref of declarations.get(token) ?? []) {
                if (declarations.has(ref)) visit(ref, [...path, ref]);
            }
            visiting.delete(token);
            visited.add(token);
        };

        for (const token of declarations.keys()) visit(token, [token]);
        expect(cycles).toEqual([]);
    });
});
