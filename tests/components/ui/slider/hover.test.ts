// A slider's hover rules apply only where the pointer hovers. A tap leaves the page's
// last pointer over the slider, and `:hover` keeps matching until the next tap lands
// elsewhere, so an unguarded rule would hold its hover look after every tap.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const live = readFileSync("src/components/slider/styles.css", "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
);

/** The stylesheet split into its `@media (hover: hover)` blocks and the rest. */
function split(css: string): { guarded: string; rest: string } {
    let guarded = "";
    let rest = css;
    for (let at = rest.indexOf("@media (hover: hover)"); at >= 0; at = rest.indexOf("@media (hover: hover)")) {
        let depth = 0;
        let end = rest.indexOf("{", at);
        for (; end < rest.length; end++) {
            if (rest[end] === "{") depth++;
            else if (rest[end] === "}" && --depth === 0) break;
        }
        guarded += rest.slice(at, end + 1);
        rest = rest.slice(0, at) + rest.slice(end + 1);
    }
    return { guarded, rest };
}

describe("a slider's hover rules", () => {
    it("sit under (hover: hover), so a tap leaves no hover look", () => {
        const { guarded, rest } = split(live);
        // The fill has no hover look of its own: a resting mouse grows the ground.
        expect(guarded).not.toContain(":hover .slider-range");
        expect(guarded).toContain(":hover .slider-thumb");
        expect(rest).not.toContain(":hover");
    });
});
