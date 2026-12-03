// The critic's unit: a view that closes on a touch's press and whose pressed element (its own
// backdrop) leaves the page before the touch's start arrives. A browser runs microtasks between
// the press's pointerdown and its touchstart, so a v-if backdrop is gone by then, and the
// touch's start and end go to a node outside the page: they never reach `window`.
import { afterEach, describe, expect, it } from "vitest";
import { acquireRootScrollLock, releaseRootScrollLock } from "@glass/components/_shared/overlay/root-scroll-lock";

const root = document.documentElement;

function touch(type: "touchstart" | "touchend", fingers: number, target: EventTarget): void {
    const event = new Event(type, { bubbles: true });
    Object.defineProperty(event, "touches", { value: { length: fingers } });
    target.dispatchEvent(event);
}

function press(target: EventTarget): void {
    const event = new Event("pointerdown", { bubbles: true });
    Object.defineProperty(event, "pointerType", { value: "touch" });
    target.dispatchEvent(event);
}

describe("a press whose element leaves before the touch's start", () => {
    afterEach(() => {
        root.style.overflow = "";
    });

    it("lets the root go when that finger lifts", () => {
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            const backdrop = document.createElement("div");
            document.body.append(backdrop);
            acquireRootScrollLock();
            press(backdrop);
            releaseRootScrollLock(); // the view closes on the press
            backdrop.remove(); // and its backdrop leaves with it
            touch("touchstart", 1, backdrop);
            touch("touchend", 0, backdrop);
            expect(root.style.overflow, "the root is let go at the lift").toBe("");
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });
});
