// The site's opaque switch, `data-glass="opaque"` on `<html>`, flipped while a page is
// shown: every surface eases over the effect clock, and none keeps a backdrop filter at
// rest. These cases hold the lines in the sheets; the paint is read frame by frame in a
// browser, in both engines.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (rel: string): string =>
    readFileSync(join(process.cwd(), rel), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const fallback = read("src/styles/glass/a11y-fallback.css");
const BLURS = ["wash", "quiet", "resting", "floating", "overlay"].map((r) => `--glass-blur-${r}`);
const CLOCK = "var(--duration-fast) var(--ease-standard)";

/** The body of the first block that `head` opens, by brace matching. */
const block = (css: string, head: RegExp): string => {
    const m = head.exec(css);
    if (!m) return "";
    let depth = 1;
    let i = m.index + m[0].length;
    for (; i < css.length && depth > 0; i += 1) {
        if (css[i] === "{") depth += 1;
        else if (css[i] === "}") depth -= 1;
    }
    return css.slice(m.index + m[0].length, i - 1);
};

describe("a runtime flip of the opaque switch", () => {
    it("eases the level and the grain at the root, on the effect clock", () => {
        const root = block(fallback, /:where\(:root\)\s*\{/);
        expect(root).toMatch(new RegExp(`--glass-level ${CLOCK.replace(/[()]/g, "\\$&")}`));
        expect(root).toMatch(new RegExp(`--glass-grain-opacity ${CLOCK.replace(/[()]/g, "\\$&")}`));
        const regs = read("src/styles/tokens/property-regs.css");
        expect(block(regs, /@property --glass-grain-opacity\s*\{/)).toMatch(/syntax:\s*"<number>"/);
        expect(block(regs, /@property --glass-level\s*\{/)).toMatch(/syntax:\s*"<number>"/);
    });

    it("sets no blur token at the root, so each blur thins with the level", () => {
        const sw = block(fallback, /:root\[data-glass="opaque"\],\s*:root\[data-glass-power="low"\]\s*\{/);
        expect(sw).toMatch(/--glass-level:\s*0;/);
        expect(sw).toMatch(/--glass-grain-opacity:\s*0;/);
        for (const t of BLURS) expect(sw, t).not.toContain(t);
    });

    it("lands each blur at none once the level has reached 0, from <body>, and at the deep rung and the veil", () => {
        const q = block(fallback, /@container style\(--glass-level: 0\)\s*\{/);
        const body = block(q, /:where\(:root:is\(\[data-glass="opaque"\], \[data-glass-power="low"\]\)\) > body\s*\{/);
        for (const t of [...BLURS, "--control-surface-blur"]) expect(body, t).toMatch(new RegExp(`${t}:\\s*none;`));
        const deep = block(read("src/styles/glass/deep.css"), /@container style\(--glass-level: 0\)\s*\{/);
        expect(deep).toMatch(/:where\(:root:is\(\[data-glass="opaque"\], \[data-glass-power="low"\]\)\) :is\(\.glass-deep, \[data-surface="veil"\]\)/);
        for (const t of [...BLURS, "--veil-clarity"]) expect(deep, t).toMatch(new RegExp(`${t}:\\s*none;`));
    });

    it("fades the strong scrim's halo and then takes it away", () => {
        const sheet = read("src/components/sheet/styles.css");
        const halo = block(sheet, /:where\(:root:is\(\[data-glass="opaque"\], \[data-glass-power="low"\]\) \[data-slot="glass-graded-halo"\]\)\s*\{/);
        expect(halo).toMatch(/opacity:\s*0 !important;/);
        expect(halo).toMatch(/display:\s*none;/);
        expect(halo).toMatch(/opacity var\(--duration-fast\) var\(--ease-standard\),\s*display var\(--duration-fast\) allow-discrete/);
    });
});
