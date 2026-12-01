/**
 * The root lock keeps the page's width (`_shared/overlay/root-scroll-lock.ts`): where the
 * root's box widens as it is hidden (a page-styled bar whose gutter the engine gives up),
 * the lock pads the side whose edge moved by as much as it moved, and puts it back on
 * release. The side is the physical one the bar left, whatever the writing direction.
 */
import { afterEach, describe, expect, it } from "vitest";

import {
    acquireRootScrollLock,
    releaseRootScrollLock,
} from "@glass/components/_shared/overlay/root-scroll-lock";

const root = document.documentElement;

/** The root's laid-out box: `lost` narrower on `side` until the root is hidden, as a
 *  bar there takes that much room and the engine gives up its gutter once it is. */
function stubBar(lost: number, side: "left" | "right" = "right"): void {
    root.getBoundingClientRect = () => {
        const kept = root.style.overflow === "hidden" ? 0 : lost;
        const left = side === "left" ? kept : 0;
        const right = side === "right" ? 1280 - kept : 1280;
        return { left, right, width: right - left } as DOMRect;
    };
}

const flat = (value: string) => value.replace(/\s+/g, "");

describe("the root lock and the page's width", () => {
    afterEach(() => {
        delete (root as { getBoundingClientRect?: unknown }).getBoundingClientRect;
        root.removeAttribute("dir");
        root.style.overflow = "";
        root.style.paddingLeft = "";
        root.style.paddingRight = "";
    });

    it("pads the right side by the width the root gains there, and lets it go", () => {
        stubBar(15);
        acquireRootScrollLock();
        expect(root.style.overflow).toBe("hidden");
        expect(flat(root.style.paddingRight)).toMatch(/calc\(.*\+15px\)/);
        expect(root.style.paddingLeft).toBe("");
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("");
        expect(root.style.paddingRight).toBe("");
    });

    it("pads the right side in a right-to-left page whose bar stays on the right", () => {
        root.setAttribute("dir", "rtl");
        stubBar(15, "right");
        acquireRootScrollLock();
        expect(flat(root.style.paddingRight)).toMatch(/calc\(.*\+15px\)/);
        expect(root.style.paddingLeft).toBe("");
        releaseRootScrollLock();
        expect(root.style.paddingRight).toBe("");
    });

    it("pads the left side where the bar sat on the left", () => {
        root.setAttribute("dir", "rtl");
        stubBar(15, "left");
        acquireRootScrollLock();
        expect(flat(root.style.paddingLeft)).toMatch(/calc\(.*\+15px\)/);
        expect(root.style.paddingRight).toBe("");
        releaseRootScrollLock();
        expect(root.style.paddingLeft).toBe("");
    });

    it("pads nothing where the gutter holds", () => {
        stubBar(0);
        acquireRootScrollLock();
        expect(root.style.overflow).toBe("hidden");
        expect(root.style.paddingLeft).toBe("");
        expect(root.style.paddingRight).toBe("");
        releaseRootScrollLock();
    });

    it("measures once for nested holds and restores the page's own value last", () => {
        stubBar(15);
        root.style.paddingRight = "3px";
        acquireRootScrollLock();
        const held = root.style.paddingRight;
        acquireRootScrollLock();
        expect(root.style.paddingRight).toBe(held);
        releaseRootScrollLock();
        expect(root.style.paddingRight).toBe(held);
        releaseRootScrollLock();
        expect(root.style.paddingRight).toBe("3px");
        expect(root.style.overflow).toBe("");
    });
});
