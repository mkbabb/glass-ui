// The knob's colour hook. A scrubber's thumb node paints nothing (a single value is
// thumbless by default); where a knob is drawn, `.slider-knob` paints
// `var(--slider-thumb-bg, var(--background))`, so a site recolours the knob by token as it
// recolours the fill with `--slider-range-bg`, and with the token unset the paint is the
// page's colour, which reads on the accent fill. The forced-colors block keeps its own
// system colours.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/components/slider/styles.css"), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
);

/** The body of the first top-level rule whose selector is exactly `selector`. */
const body = (selector: string): string => {
    const m = css.match(new RegExp(`(^|\\})\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`));
    return m?.[2] ?? "";
};

describe("slider thumb colour token", () => {
    it("the thumb node paints nothing, and the knob reads --slider-thumb-bg over --background", () => {
        expect(body(".glass-slider .slider-thumb")).toMatch(/background:\s*none;/);
        expect(body(".slider-knob")).toMatch(/background:\s*var\(--slider-thumb-bg,\s*var\(--background\)\);/);
        expect(body(".slider-knob")).toMatch(/pointer-events:\s*none;/);
    });

    it("no other thumb rule paints a bare --card", () => {
        expect(css).not.toMatch(/background:\s*var\(--card\)\s*;/);
    });

    it("forced colours still paint the knob Canvas", () => {
        const forced = css.slice(css.indexOf("@media (forced-colors: active)"));
        expect(forced).toMatch(/\.slider-knob \{[^}]*background: Canvas;/);
    });
});
