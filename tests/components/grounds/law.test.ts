// The ink law: each ink stands its target off the paper, and a word keeps 4.5 over it.
import { describe, expect, it } from "vitest";
import { contrast, solveInks, type GroundColours, type Rgb } from "@glass/components/grounds/law";

const hex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as unknown as Rgb;
const over = (p: Rgb, i: Rgb, a: number): Rgb => p.map((v, k) => Math.round(v + (i[k]! - v) * a)) as unknown as Rgb;
const L = { fine: 1.08, fifth: 1.3, link: 1.4, linkLit: 1.9 };
const D = { fine: 1.15, fifth: 1.45, link: 1.7, linkLit: 2.3 };
const PAGES: [string, GroundColours, Record<string, number>][] = [
    ["glass, light", { paper: [252, 244, 238], word: [28, 25, 23], quiet: [124, 102, 80], ink: [133, 88, 43] }, L],
    ["glass, dark", { paper: [21, 15, 10], word: [233, 230, 226], quiet: [172, 160, 145], ink: [236, 203, 158] }, D],
    ["atlas, Paper", { paper: hex("#fdf3ea"), word: hex("#2d1f16"), quiet: hex("#6f6056"), ink: hex("#2d1f16") }, L],
    ["atlas, White", { paper: hex("#ffffff"), word: hex("#2d1f16"), quiet: hex("#6f6056"), ink: hex("#2d1f16") }, L],
    ["atlas, Dark", { paper: hex("#1f150d"), word: hex("#e9e4da"), quiet: hex("#aca397"), ink: hex("#e9e4da") }, D],
];

describe.each(PAGES)("the inks on %s", (_, c, want) => {
    const inks = solveInks(c);
    it("stand their targets off the paper", () => {
        for (const k of ["fine", "fifth", "link", "linkLit"] as const)
            expect(Math.abs(contrast(over(c.paper, c.ink, inks[k]), c.paper) - want[k]!)).toBeLessThan(0.03);
        expect(inks.fine).toBeLessThan(inks.fifth);
        expect(inks.node[0]).toBeLessThan(inks.node[1]);
        expect(inks.node[1]).toBeLessThan(inks.node[2]);
    });
    it("leave quiet words 4.5 over a fine line, and the page's ink 4.5 over anything, under the hand too", () => {
        expect(contrast(c.quiet, over(c.paper, c.ink, inks.fine))).toBeGreaterThanOrEqual(4.5);
        for (const a of [inks.fifth, inks.linkLit, ...inks.node, ...inks.lit])
            expect(contrast(c.word, over(c.paper, c.ink, a))).toBeGreaterThanOrEqual(4.5);
    });
    it("only ever go down with a ceiling", () => {
        const half = solveInks(c, 0.5);
        expect(half.fifth).toBeLessThan(inks.fifth);
        expect(half.node[2]).toBeLessThan(inks.node[2]);
        expect(solveInks(c, 0).node[2]).toBeLessThan(0.01);
    });
});

it("takes the quiet ink's room for a fine line where the page leaves less than it asks", () => {
    // Glass's own quiet ink on its page, a shade paler.
    const c: GroundColours = { paper: [251, 250, 248], word: [28, 25, 23], quiet: [132, 110, 88], ink: [133, 88, 43] };
    const { fine } = solveInks(c);
    expect(contrast(over(c.paper, c.ink, fine), c.paper)).toBeLessThan(1.08);
    expect(contrast(c.quiet, over(c.paper, c.ink, fine))).toBeGreaterThanOrEqual(4.5);
});
