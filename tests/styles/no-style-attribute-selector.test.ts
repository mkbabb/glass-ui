// No selector in the source reads the `style` attribute. One in a stylesheet makes the
// browser check it on every inline style write anywhere on the page, and in a `:has()` it
// goes back over the written element's ancestors too. Springs, sliders and docks write
// inline styles on every frame.
import postcss from "postcss";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
// A query is run once, when it is called, and leaves nothing for a later write to check.
const QUERIES = { "composables/motion/route/useRouteTransition.ts": 1 };

const CSS_STYLE = /\[\s*(?:\*?\|)?style\s*(?:[~|^$*]?=|\])/i;
/** In script and markup `list[style]` is an index, so only a compared or quoted one counts. */
const TEXT_STYLE = /\[\s*style\s*[~|^$*]?=|["'`][^"'`\n]*(?<![\w)\]])\[\s*style\s*\]/gi;

function inSheet(css: string): string[] {
    const hits: string[] = [];
    postcss.parse(css).walk((node) => {
        const text = node.type === "rule" ? node.selector : node.type === "atrule" ? node.params : "";
        if (CSS_STYLE.test(text)) hits.push(text.replace(/\s+/g, " "));
    });
    return hits;
}
const COMMENT = /\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(?<!:)\/\/.*$/gm;
const inText = (text: string) => text.replace(COMMENT, "").match(TEXT_STYLE) ?? [];

describe("selectors that read the style attribute", () => {
    it("are found in every form a source file can hold", () => {
        for (const css of ['a:has(> b:not([style*="display: none"])) {}', "a[ style ] {}", '@custom-variant x (&[style^="a"]);'])
            expect(inSheet(css), css).toHaveLength(1);
        expect(inSheet("/* a[style] */ a { color: red }")).toHaveLength(0);
        for (const text of ['<p class="[&[style*=none]]:p-0" />', 'el.matches("[style]")'])
            expect(inText(text), text).toHaveLength(1);
        expect(inText("const a = MAP[style]; // [style=x]")).toHaveLength(0);
    });

    it("are in no file of src but the one query", () => {
        const found: Record<string, number> = {};
        for (const name of readdirSync(SRC, { recursive: true, encoding: "utf8" })) {
            if (!/\.(?:css|vue|ts)$/.test(name)) continue;
            const text = readFileSync(join(SRC, name), "utf8");
            const hits = name.endsWith(".css") ? inSheet(text) : inText(text);
            if (hits.length) found[relative(SRC, join(SRC, name))] = hits.length;
        }
        expect(found).toEqual(QUERIES);
    });
});
