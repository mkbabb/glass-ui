// What a grown Select hides is the words its copy stands for, and nothing else on the page.
// The rule once hid `[data-held]`, which a Slider and a NumberField carry while a hand holds
// them, so a held Slider went out of sight.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");

describe("the words a grown Select copies", () => {
    it("are marked and hidden by a name no held control carries", () => {
        const sheet = read("../../src/styles/glass/grow.css");
        const script = read("../../src/components/select/grow.ts");
        expect(sheet).toMatch(/\[data-copied\]\s*\{\s*visibility:\s*hidden/);
        expect(script).toContain('setAttribute("data-copied"');
        expect(sheet).not.toContain("[data-held]");
        expect(script).not.toContain("data-held");
    });
});
