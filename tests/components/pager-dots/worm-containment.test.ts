// The worm layer contains layout, never paint.
//
// The worm seats on the bed's pip centres. A bare rail (`ring=false`) has no pad past
// its end pips, so paint containment clipped the active pip at index 0 and N-1 to a
// half-moon at the rail's box. happy-dom paints nothing, so this reads the shipped rule.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const sfc = readFileSync(join(process.cwd(), "src/components/pager-dots/PagerDots.vue"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");

describe("PagerDots worm layer", () => {
    it("contains layout only, so an end pip on a bare rail is whole", () => {
        const body = sfc.match(/\n\s*\.pager-worm-layer\s*\{([^}]*)\}/)?.[1] ?? "";
        expect(body).toMatch(/contain:\s*layout;/);
        expect(body).not.toMatch(/contain:[^;]*paint/);
    });
});
