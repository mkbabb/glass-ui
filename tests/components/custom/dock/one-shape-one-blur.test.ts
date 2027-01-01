// A dock keeps its shape in every state and blurs the page once. In 11.6.1 its ends turned squarer
// while its row had more to show, and a chosen icon's own blur drew a ring round its fill.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const styles = join(process.cwd(), "src/components/dock/styles/");
const css = readdirSync(styles, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(styles + file, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""))
    .join("\n");

describe("a dock", () => {
    it("names no corner for a scrolling end, and animates none", () => {
        expect(css).not.toMatch(/--dock-cap-cut/);
        expect([...css.matchAll(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g)].filter((m) => /radius/.test(m[0]))).toEqual([]);
    });

    it("blurs the page in one place, its glass", () => {
        const blurs = [...css.matchAll(/([^{};]+)\{[^{}]*?\bbackdrop-filter:(?!\s*none)[^;]+;/g)].map((m) => m[1]!.trim());
        expect(blurs).toEqual([".glass-dock > .dock-glass"]);
    });
});
