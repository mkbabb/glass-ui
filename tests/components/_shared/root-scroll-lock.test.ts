/**
 * The root lock keeps the page's width (`_shared/overlay/root-scroll-lock.ts`): where the
 * root's box widens as it is hidden (a page-styled bar whose gutter the engine gives up),
 * the lock pads the side whose edge moved by as much as it moved, and puts it back on
 * release. The side is the physical one the bar left, whatever the writing direction.
 *
 * A site holds the page through the same lock (`useRootScrollLock` on `/dom`), and the
 * last release waits for a finger on the screen to lift.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { effectScope, ref } from "vue";

import {
    acquireRootScrollLock,
    releaseRootScrollLock,
    useRootScrollLock as glassRootLock,
} from "@glass/components/_shared/overlay/root-scroll-lock";
import { useRootScrollLock } from "@glass/composables/dom";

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

/** A touch event as the lock reads it: its type, the fingers left on the screen, the
 *  element the finger pressed, and how many fingers the event itself starts or ends. */
function touch(
    type: "touchstart" | "touchend" | "touchcancel",
    fingers: number,
    target: EventTarget = document.body,
    changed = 1,
): void {
    const event = new Event(type, { bubbles: true });
    Object.defineProperty(event, "touches", { value: { length: fingers } });
    Object.defineProperty(event, "changedTouches", { value: { length: changed } });
    target.dispatchEvent(event);
}

/** Past the press's next task, when the lock reads whether the touch's start came. */
const nextTask = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 20));

/** A press as the lock reads it: `pointerdown`, of a touch, a pen or a mouse. */
function press(pointerType: "touch" | "pen" | "mouse", target: EventTarget = document.body): void {
    const event = new Event("pointerdown", { bubbles: true });
    Object.defineProperty(event, "pointerType", { value: pointerType });
    target.dispatchEvent(event);
}

describe("one lock for a site and for glass", () => {
    afterEach(() => {
        root.style.overflow = "";
        root.style.paddingLeft = "";
        root.style.paddingRight = "";
    });

    it("is glass's own lock on the /dom subpath", () => {
        expect(useRootScrollLock).toBe(glassRootLock);
    });

    it("counts a site's hold and glass's as one lock, released in either order", () => {
        const site = ref(true);
        const scope = effectScope();
        scope.run(() => useRootScrollLock(() => site.value));
        acquireRootScrollLock();
        site.value = false;
        expect(root.style.overflow).toBe("hidden");
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("");

        acquireRootScrollLock();
        site.value = true;
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("hidden");
        scope.stop();
        expect(root.style.overflow).toBe("");
    });

    it("follows active() alone outside a component, with no warning", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const on = ref(true);
        useRootScrollLock(() => on.value);
        expect(root.style.overflow).toBe("hidden");
        on.value = false;
        expect(root.style.overflow).toBe("");
        expect(warn).not.toHaveBeenCalled();
        warn.mockRestore();
    });
});

describe("the last release waits for the finger", () => {
    afterEach(() => {
        delete (root as { getBoundingClientRect?: unknown }).getBoundingClientRect;
        root.style.overflow = "";
        root.style.paddingLeft = "";
        root.style.paddingRight = "";
    });

    it("lets go at once with no finger down", () => {
        acquireRootScrollLock();
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("");
    });

    it("holds the root through a release under a finger, and lets go as it lifts", () => {
        acquireRootScrollLock();
        touch("touchstart", 1);
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("hidden");
        touch("touchend", 0);
        expect(root.style.overflow).toBe("");
    });

    it("waits for the last of two fingers, and takes a cancel as a lift", () => {
        acquireRootScrollLock();
        touch("touchstart", 1);
        touch("touchstart", 2);
        releaseRootScrollLock();
        touch("touchend", 1);
        expect(root.style.overflow).toBe("hidden");
        touch("touchcancel", 0);
        expect(root.style.overflow).toBe("");
    });

    it("keeps the root as it stands for a hold taken before the lift", () => {
        stubBar(15);
        acquireRootScrollLock();
        const padded = root.style.paddingRight;
        touch("touchstart", 1);
        releaseRootScrollLock();
        acquireRootScrollLock();
        expect(root.style.paddingRight).toBe(padded);
        touch("touchend", 0);
        expect(root.style.overflow).toBe("hidden");
        releaseRootScrollLock();
        expect(root.style.overflow).toBe("");
        expect(root.style.paddingRight).toBe("");
    });

    it("hears the lift of a finger whose element has left the page", () => {
        const scrim = document.createElement("div");
        document.body.append(scrim);
        acquireRootScrollLock();
        touch("touchstart", 1, scrim);
        releaseRootScrollLock();
        scrim.remove();
        touch("touchend", 0, scrim);
        expect(root.style.overflow).toBe("");
    });

    it("waits for a touch let go on its press, before the touch's start arrives", () => {
        // A press's pointerdown comes first, and a site that closes on it lets go then.
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            acquireRootScrollLock();
            press("touch");
            releaseRootScrollLock();
            expect(root.style.overflow).toBe("hidden");
            touch("touchstart", 1);
            touch("touchend", 0);
            expect(root.style.overflow).toBe("");
            acquireRootScrollLock();
            press("mouse");
            press("pen");
            releaseRootScrollLock();
            expect(root.style.overflow, "a mouse or a pen is no finger").toBe("");
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });

    it("hears a touch whose element left the page on its press, before the touch's start", () => {
        // A view that closes on the press takes its own backdrop with it: the touch's start
        // and end then go to an element out of the page, and never reach `window`.
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            const backdrop = document.createElement("div");
            document.body.append(backdrop);
            acquireRootScrollLock();
            press("touch", backdrop);
            releaseRootScrollLock();
            backdrop.remove();
            touch("touchstart", 1, backdrop);
            expect(root.style.overflow).toBe("hidden");
            touch("touchend", 0, backdrop);
            expect(root.style.overflow, "let go at the lift").toBe("");
            // The press's one-shot cancel listener is still on the element; once the root
            // is let go it counts no finger.
            touch("touchcancel", 1, backdrop);
            acquireRootScrollLock();
            releaseRootScrollLock();
            expect(root.style.overflow, "a listener left on the element").toBe("");
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });

    it("counts no finger for a press whose touch's start it never hears", async () => {
        // A closed shadow root shows the lock its host alone. The element pressed inside
        // it leaves the page on the press, and the touch's events go to that element.
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            const host = document.createElement("div");
            const inner = document.createElement("div");
            document.body.append(host);
            acquireRootScrollLock();
            press("touch", host);
            releaseRootScrollLock();
            expect(root.style.overflow, "held through the press's own task").toBe("hidden");
            touch("touchstart", 1, inner);
            await nextTask();
            expect(root.style.overflow, "let go once the start is not heard").toBe("");
            touch("touchend", 0, inner);
            host.remove();
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });

    it("still waits when the touch's start comes in the press's task", async () => {
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            acquireRootScrollLock();
            press("touch");
            releaseRootScrollLock();
            touch("touchstart", 1);
            await nextTask();
            expect(root.style.overflow).toBe("hidden");
            touch("touchend", 0);
            expect(root.style.overflow).toBe("");
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });

    it("lets go when a touch begins and no finger from before is on the screen", async () => {
        // The finger it waited for lifted where the lock could not hear it (an element that
        // left a closed shadow root after the touch began).
        const had = "ontouchstart" in window;
        if (!had) Object.defineProperty(window, "ontouchstart", { value: null, configurable: true });
        try {
            acquireRootScrollLock();
            press("touch");
            touch("touchstart", 1);
            releaseRootScrollLock();
            await nextTask();
            expect(root.style.overflow, "waits for the first finger").toBe("hidden");
            press("touch");
            touch("touchstart", 2);
            expect(root.style.overflow, "a second finger beside the first").toBe("hidden");
            touch("touchend", 1);
            expect(root.style.overflow).toBe("hidden");
            // The last end never reaches the lock. The next touch is the only finger down.
            press("touch");
            touch("touchstart", 1);
            expect(root.style.overflow, "let go as the next touch begins").toBe("");
            touch("touchend", 0);
        } finally {
            if (!had) delete (window as { ontouchstart?: unknown }).ontouchstart;
        }
    });

    it("stops listening once it lets go", () => {
        acquireRootScrollLock();
        releaseRootScrollLock();
        touch("touchstart", 1);
        acquireRootScrollLock();
        releaseRootScrollLock();
        expect(root.style.overflow, "a finger down before the hold is not counted").toBe("");
        touch("touchend", 0);
    });
});
