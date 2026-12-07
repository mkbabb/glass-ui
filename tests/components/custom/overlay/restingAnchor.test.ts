import { afterEach, describe, expect, it, vi } from "vitest";

import { restingAnchor } from "@glass/components/_shared/overlay";

/* A dock trigger shrinks to 0.96 about its centre on a press. The overlay it opens is
   placed against the box the trigger rests in, so the overlay holds still through the
   press. */
describe("restingAnchor", () => {
    afterEach(() => vi.restoreAllMocks());

    const trigger = (scale: string, origin = "50px 22px") => {
        const el = document.createElement("button");
        const painted = scale === "none" ? new DOMRect(100, 50, 100, 44) : new DOMRect(102, 50.88, 96, 42.24);
        vi.spyOn(el, "getBoundingClientRect").mockReturnValue(painted);
        const real = window.getComputedStyle;
        vi.spyOn(window, "getComputedStyle").mockImplementation((node, pseudo) =>
            node === el
                ? ({ scale, transformOrigin: origin, width: "100px", height: "44px", boxSizing: "border-box" } as CSSStyleDeclaration)
                : real(node, pseudo),
        );
        return el;
    };

    it("undoes the trigger's own press scale about its origin", () => {
        const rest = restingAnchor(trigger("0.96"))!.getBoundingClientRect();
        expect(rest.x).toBeCloseTo(100);
        expect(rest.y).toBeCloseTo(50);
        expect(rest.width).toBeCloseTo(100);
        expect(rest.height).toBeCloseTo(44);
    });

    it("undoes it about an origin off the centre", () => {
        // Scaled about the top-left corner, the painted box keeps that corner.
        const el = trigger("0.96", "0px 0px");
        vi.mocked(el.getBoundingClientRect).mockReturnValue(new DOMRect(100, 50, 96, 42.24));
        const rest = restingAnchor(el)!.getBoundingClientRect();
        expect(rest.x).toBeCloseTo(100);
        expect(rest.y).toBeCloseTo(50);
        expect(rest.width).toBeCloseTo(100);
    });

    it("reads a trigger with no scale as it paints, and gives one anchor per trigger", () => {
        const el = trigger("none");
        const anchor = restingAnchor(el)!;
        expect(anchor.getBoundingClientRect()).toEqual(new DOMRect(100, 50, 100, 44));
        expect(anchor.contextElement).toBe(el);
        expect(restingAnchor(el)).toBe(anchor);
        expect(restingAnchor(null)).toBeUndefined();
    });
});
