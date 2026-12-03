// The compact dock icon button meets the coarse-pointer target with a hit-slop.
//
// It opts out of the box floor to keep its compact paint, and so took a 29 to 34px
// target on a phone. It now takes the dock triggers' transparent centred slop, which
// grows the pointer target and paints nothing. On the inline axis it grows only by the
// ring's reach, the room the run reserves past its end seats, so the run gains no scroll
// width. happy-dom runs no media queries, so this reads the shipped rule.
import { readFileSync } from "node:fs";
import postcss from "postcss";
import { describe, expect, it } from "vitest";

const sheet = postcss.parse(
    readFileSync("src/components/dock/styles/controls/touch-floor.css", "utf8"),
);

describe("compact dock icon button on a coarse pointer", () => {
    it("is in the slop's selector list, positioned, with the slop's own size", () => {
        const coarse: postcss.Rule[] = [];
        sheet.walkAtRules("media", (m) => {
            if (/pointer:\s*coarse/.test(m.params)) m.walkRules((r) => void coarse.push(r));
        });
        const flat = (r: postcss.Rule) => r.selector.replace(/\s+/g, " ");
        const slop = coarse.find((r) => flat(r).endsWith("::after") && flat(r).includes(".dock-icon-button--compact"));
        expect(slop).toBeTruthy();
        expect(slop!.toString()).toMatch(/inline-size:\s*max\(100%,\s*var\(--dock-touch-target/);
        expect(slop!.toString()).toMatch(/block-size:\s*max\(100%,\s*var\(--dock-touch-target/);
        expect(slop!.toString()).not.toMatch(/background|border|box-shadow/);
        const host = coarse.find(
            (r) =>
                flat(r).startsWith(":is(") &&
                !flat(r).endsWith("::after") &&
                flat(r).includes(".dock-icon-button--compact"),
        );
        expect(host?.toString()).toMatch(/position:\s*relative/);
    });

    it("grows the inline axis only by the ring's reach, so the run gains no scroll width", () => {
        const own: postcss.Rule[] = [];
        sheet.walkAtRules("media", (m) => {
            if (/pointer:\s*coarse/.test(m.params))
                m.walkRules((r) => void (r.selector.trim() === ".dock-icon-button--compact::after" && own.push(r)));
        });
        expect(own).toHaveLength(1);
        expect(own[0]!.toString().replace(/\s+/g, " ")).toMatch(
            /inline-size: max\( 100%, min\(var\(--dock-touch-target, 2\.75rem\), 100% \+ 2 \* var\(--dock-ring-reserve, 4px\)\) \)/,
        );
        expect(own[0]!.toString()).not.toMatch(/block-size/);
    });
});
