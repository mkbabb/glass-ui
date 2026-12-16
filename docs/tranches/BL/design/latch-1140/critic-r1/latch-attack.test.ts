// The critic's unit attacks on the latch (round 1). Copied into the critic's tree at
// tests/composables/motion/ and run there; it is not part of any patch.
import { effectScope } from "vue";
import { describe, expect, it } from "vitest";
import { TestIntersectionObserver } from "../../setup";
import { latchNext, useScrollLatch, type LatchRules, type LatchSignal, type LatchUnit } from "@glass/composables/motion/scroll/useScrollLatch";

const margins = (from: number) => TestIntersectionObserver.instances.slice(from).map((o) => o.options?.rootMargin);

describe("the root's options across two setting scopes", () => {
    it("an inner scope that ends gives the root back the outer scope's options", () => {
        const root = document.body.appendChild(document.createElement("section"));
        const before = TestIntersectionObserver.instances.length;
        const shell = effectScope();
        shell.run(() => useScrollLatch({ root, inset: 56 }).observe(root.appendChild(document.createElement("div")), () => {}));
        const page = effectScope();
        page.run(() => useScrollLatch({ root, inset: 56, upward: false }));
        page.stop();
        // The shell still holds a 56 px bar: no pair of observers at the defaults.
        expect(margins(before)).toEqual(["-56px 0px 0px 0px", "-120px 0px -25% 0px"]);
        shell.stop();
    });

    it("a call that sets only `upward` keeps the inset another call set", () => {
        const root = document.body.appendChild(document.createElement("section"));
        const before = TestIntersectionObserver.instances.length;
        const shell = effectScope();
        shell.run(() => useScrollLatch({ root, inset: 56 }).observe(root.appendChild(document.createElement("div")), () => {}));
        const page = effectScope();
        page.run(() => useScrollLatch({ root, upward: false }));
        expect(margins(before)).toEqual(["-56px 0px 0px 0px", "-120px 0px -25% 0px"]);
        page.stop();
        shell.stop();
    });
});

describe("the entering edge after a jump that lands a unit across the line", () => {
    // A unit that went out by the foot lands, in one jump, with its top 80 px down an
    // 800 px root under a 56 px bar: under the bar's edge, above the 64 px line.
    const RULES: LatchRules = { inset: 56, line: 64, upward: true };
    const outBelow: LatchUnit = { state: "out", from: "end" };
    const edge: LatchSignal = { observer: "edge", rootTop: 56, rootBottom: 800, rootFoot: 800, top: 80, bottom: 280, intersecting: true, ratio: 1 };
    const line: LatchSignal = { observer: "line", rootTop: 120, rootBottom: 600, rootFoot: 800, top: 80, bottom: 280, intersecting: true, ratio: 0.8 };
    it("the two observers name the same edge", () => {
        expect(latchNext(outBelow, line, RULES)?.from).toBe(latchNext(outBelow, edge, RULES)?.from);
    });
});
