import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/glass/glass-chip.css", "utf8");
const at = (sel: string) => css.indexOf(sel);

describe("a pill Chip is round-ended at every size", () => {
    it("takes the stadium corner over the capsule's 32 px pill", () => {
        expect(css).toMatch(/\.glass-chip\.glass-capsule\s*\{\s*border-radius:\s*var\(--radius-stadium\);/);
    });
    it("leaves the cell's card corner and the icon's circle in force after it", () => {
        expect(at(".glass-chip.glass-capsule {")).toBeGreaterThan(-1);
        expect(at(".glass-chip.glass-capsule {")).toBeLessThan(at(".glass-chip--cell.glass-capsule"));
        expect(at(".glass-chip.glass-capsule {")).toBeLessThan(at(".glass-chip--icon.glass-capsule"));
    });
});
