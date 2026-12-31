import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import DockControl from "@glass/components/dock/DockControl.vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

/**
 * The hover intent counts from a pointer move, not from the enter. A page scrolled under a
 * still pointer carries an in-flow dock under it, and the engine sends the dock an enter
 * with no move behind it, so that enter opens nothing until the pointer moves.
 *
 * Each engine orders the enter and the move that caused it differently (read in Chromium
 * 149, Firefox 151 and Playwright WebKit 26.5), and every one sends the dock's own
 * `pointerenter` before that move. The cells replay each order. The engine half is the
 * lane's browser witness.
 */

const wrappers: VueWrapper[] = [];

function mountDock(props: Record<string, unknown> = {}) {
    const w = mount(GlassDock, {
        props,
        slots: {
            default: () => [h(DockControl, { "aria-label": "Options" }, () => "o")],
            collapsed: () => h("span", "…"),
        },
        attachTo: document.body,
    });
    wrappers.push(w);
    return w;
}

const expanded = (w: VueWrapper) => w.classes().includes("expanded");

interface At {
    x: number;
    y: number;
    dx?: number;
    dy?: number;
    pointerType?: string;
}

// W-I.8 R-2 (RU-3), restated at M0: the dock reads a move from client coordinates, so each
// event carries the point in both frames.
function fire(el: EventTarget, type: string, at: At, init: MouseEventInit = {}) {
    const e = new MouseEvent(type, { screenX: at.x, screenY: at.y, clientX: at.x, clientY: at.y, ...init });
    Object.defineProperties(e, {
        movementX: { value: at.dx ?? 0 },
        movementY: { value: at.dy ?? 0 },
        pointerType: { value: at.pointerType ?? "mouse" },
    });
    el.dispatchEvent(e);
}

const bubbles = { bubbles: true };

/** A pointer move on the page outside the dock: where the pointer last stood. It bubbles,
 *  as a pointer move does, to the page-wide record (W-I.8 RU-3). */
const standAt = (x: number, y: number) => fire(document.body, "pointermove", { x, y, dx: 1 }, bubbles);

type Order = "chromium" | "gecko" | "webkit";

/** A real move into the dock, as each engine dispatches it. Playwright's WebKit reports
 *  no movement; the other two report the move's. */
function moveIn(el: Element, order: Order, at: At) {
    const move = { ...at, dx: order === "webkit" ? 0 : (at.dx ?? 40), dy: order === "webkit" ? 0 : (at.dy ?? 40) };
    const pointerMove = () => fire(el, "pointermove", move, bubbles);
    if (order === "chromium") {
        fire(el, "pointerover", at, bubbles);
        fire(el, "pointerenter", at);
        fire(el, "mouseover", at, bubbles);
        fire(el, "mouseenter", at);
        pointerMove();
    } else if (order === "gecko") {
        fire(el, "pointerover", at, bubbles);
        fire(el, "pointerenter", at);
        pointerMove();
        fire(el, "mouseover", at, bubbles);
        fire(el, "mouseenter", at);
    } else {
        fire(el, "pointerover", at, bubbles);
        fire(el, "mouseover", at, bubbles);
        fire(el, "pointerenter", at);
        fire(el, "mouseenter", at);
        pointerMove();
    }
}

/** The dock scrolled under a still pointer: the enter and no move, and in WebKit a move to
 *  the same screen point with no movement. */
function comeUnder(el: Element, order: Order, at: At) {
    fire(el, "pointerover", at, bubbles);
    fire(el, "pointerenter", at);
    fire(el, "mouseover", at, bubbles);
    fire(el, "mouseenter", at);
    if (order === "webkit") fire(el, "pointermove", { x: at.x, y: at.y }, bubbles);
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe.each<Order>(["chromium", "gecko", "webkit"])("the hover intent, in %s's order", (order) => {
    it("a move into the dock opens it after the wait, counted from that move", async () => {
        const w = mountDock();
        standAt(40, 40);
        moveIn(w.element, order, { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(expanded(w), "open before the wait").toBe(false);
        vi.advanceTimersByTime(40);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("a dock scrolled under a still pointer stays shut, and the first move opens it", async () => {
        const w = mountDock();
        standAt(120, 300);
        comeUnder(w.element, order, { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w), "open with no move").toBe(false);
        fire(w.element, "pointermove", { x: 124, y: 300, dx: order === "webkit" ? 0 : 4 }, bubbles);
        vi.advanceTimersByTime(HOVER_INTENT_MS - 20);
        await nextTick();
        expect(expanded(w), "open before the wait from the move").toBe(false);
        vi.advanceTimersByTime(40);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    // W-I.8 R-2 (RU-3), restated at M0: the record is page-wide and outlives a dock, so the
    // point the page does not know is the one it lost (here, a blur). The page's very first
    // pointer event keeps RU-3's rule: it differs from none seen, so it counts.
    it("a move into the dock where the page does not know the pointer opens it once it reports movement", async () => {
        const w = mountDock();
        window.dispatchEvent(new Event("blur"));
        moveIn(w.element, order, { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        // Playwright's WebKit reports no movement, so the move is not told from the scroll.
        expect(expanded(w)).toBe(order !== "webkit");
        fire(w.element, "pointermove", { x: 123, y: 300 }, bubbles);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("a touch enter and move start nothing", async () => {
        const w = mountDock();
        standAt(40, 40);
        moveIn(w.element, order, { x: 120, y: 300, dx: 30, dy: 30, pointerType: "touch" });
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w)).toBe(false);
    });

    it("a pointer crossing from one dock straight into another opens the second", async () => {
        const a = mountDock();
        const b = mountDock();
        standAt(40, 40);
        moveIn(a.element, order, { x: 100, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(a)).toBe(true);
        a.element.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: b.element }));
        moveIn(b.element, order, { x: 140, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(b)).toBe(true);
    });
});

describe("the page forgets where the pointer stood when it stops seeing its moves", () => {
    const frame = () => {
        const f = document.createElement("iframe");
        document.body.append(f);
        return f;
    };
    let hidden = false;
    beforeEach(() => {
        hidden = false;
        Object.defineProperty(document, "visibilityState", {
            configurable: true,
            get: () => (hidden ? "hidden" : "visible"),
        });
    });
    afterEach(() => {
        delete (document as { visibilityState?: unknown }).visibilityState;
        for (const f of document.querySelectorAll("iframe")) f.remove();
    });

    const cases: ReadonlyArray<readonly [string, () => void]> = [
        ["the pointer goes into a frame", () => fire(frame(), "pointerover", { x: 120, y: 200 }, bubbles)],
        ["the pointer leaves the page", () => fire(document.body, "pointerout", { x: 120, y: -4 }, { bubbles: true, relatedTarget: null })],
        [
            "a native drag starts (the pointerout to nothing it sends)",
            () => {
                document.body.dispatchEvent(new Event("dragstart", bubbles));
                fire(document.body, "pointerout", { x: 0, y: 0 }, { bubbles: true, relatedTarget: null });
            },
        ],
        ["a context menu opens", () => fire(document.body, "contextmenu", { x: 120, y: 200 }, bubbles)],
        [
            "a select's list opens",
            () => {
                const select = document.createElement("select");
                document.body.append(select);
                fire(select, "pointerdown", { x: 120, y: 200 }, bubbles);
                select.remove();
            },
        ],
        ["the window loses focus", () => window.dispatchEvent(new Event("blur"))],
        [
            "the page is hidden",
            () => {
                hidden = true;
                document.dispatchEvent(new Event("visibilitychange", bubbles));
            },
        ],
    ];

    it.each(cases)("%s: a dock that then comes under the pointer stays shut until it moves", async (_, stopSeeing) => {
        const w = mountDock();
        standAt(120, 200);
        stopSeeing();
        // The pointer moved where the page could not see it, and the page scrolled the dock
        // under it there.
        comeUnder(w.element, "chromium", { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w), "open with no move the page saw").toBe(false);
        fire(w.element, "pointermove", { x: 123, y: 300, dx: 3 }, bubbles);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("a pointer seen again counts as before: a move into the dock opens it", async () => {
        const w = mountDock();
        standAt(120, 200);
        window.dispatchEvent(new Event("blur"));
        standAt(60, 60);
        moveIn(w.element, "webkit", { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });
});

describe("what else opens and closes the dock", () => {
    it("a leave inside the wait cancels it", async () => {
        const w = mountDock();
        standAt(40, 40);
        moveIn(w.element, "chromium", { x: 120, y: 300 });
        vi.advanceTimersByTime(HOVER_INTENT_MS / 2);
        w.element.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w)).toBe(false);
    });

    it("focus inside still opens it at once", async () => {
        const w = mountDock();
        w.element.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("an enter that only sends the compatibility event arms the intent; a move inside opens it", async () => {
        const w = mountDock();
        w.element.dispatchEvent(new MouseEvent("mouseenter"));
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w), "open with no move").toBe(false);
        fire(w.element, "pointermove", { x: 5, y: 5 }, bubbles);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("a longer hoverIntent counts from the move as well", async () => {
        const w = mountDock({ hoverIntent: 300 });
        standAt(120, 300);
        comeUnder(w.element, "webkit", { x: 120, y: 300 });
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(expanded(w), "open with no move").toBe(false);
        fire(w.element, "pointermove", { x: 124, y: 300 }, bubbles);
        vi.advanceTimersByTime(280);
        await nextTick();
        expect(expanded(w), "open before the intent from the move").toBe(false);
        vi.advanceTimersByTime(40);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    // W-I.8 R-2 (C2-13, RU-6), restated at M0: a fold the idle window started is not a
    // dismissal, so a real move inside opens the dock again after the wait.
    it("a dock opened by focus and folded under the resting pointer opens again on a move inside", async () => {
        const w = mountDock();
        standAt(120, 300);
        comeUnder(w.element, "chromium", { x: 120, y: 300 });
        w.element.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        await nextTick();
        expect(expanded(w)).toBe(true);
        w.element.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
        vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS + 50);
        await nextTick();
        expect(expanded(w), "folded after focus left").toBe(false);
        fire(w.element, "pointermove", { x: 122, y: 300, dx: 2 }, bubbles);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });
});
