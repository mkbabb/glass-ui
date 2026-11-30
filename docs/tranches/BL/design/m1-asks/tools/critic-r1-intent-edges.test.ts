import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import DockControl from "@glass/components/dock/DockControl.vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";
import { DOCK_COLLAPSE_DELAY_MS, HOVER_INTENT_MS } from "@glass/components/dock/constants";

const wrappers: VueWrapper[] = [];
function mountDock() {
    const w = mount(GlassDock, {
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
function move(el: Element, x: number, y: number, dx = 0, dy = 0) {
    const e = new MouseEvent("pointermove", { bubbles: true, screenX: x, screenY: y });
    Object.defineProperties(e, {
        movementX: { value: dx },
        movementY: { value: dy },
        pointerType: { value: "mouse" },
    });
    el.dispatchEvent(e);
}
const enter = (el: Element, x: number, y: number) =>
    el.dispatchEvent(new MouseEvent("mouseenter", { screenX: x, screenY: y }));
const leave = (el: Element) =>
    el.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe("critic: edges of the first-move intent", () => {
    it("move-then-enter order (one move in, then the pointer rests): opens after the wait", async () => {
        const w = mountDock();
        move(document.body, 40, 40, 1, 0);
        // An engine that dispatches the move before the compatibility mouseenter.
        move(w.element, 120, 300, 80, 260);
        enter(w.element, 120, 300);
        vi.advanceTimersByTime(HOVER_INTENT_MS * 10);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("move-then-enter order, then one more move: opens", async () => {
        const w = mountDock();
        move(document.body, 40, 40, 1, 0);
        move(w.element, 120, 300, 80, 260);
        enter(w.element, 120, 300);
        move(w.element, 121, 300, 1, 0);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(w)).toBe(true);
    });

    it("a pointer crossing from one dock straight into another opens the second", async () => {
        const a = mountDock();
        const b = mountDock();
        move(document.body, 40, 40, 1, 0);
        enter(a.element, 100, 300);
        move(a.element, 100, 300, 60, 260);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(a)).toBe(true);
        leave(a.element);
        enter(b.element, 140, 300);
        move(b.element, 140, 300, 40, 0);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        expect(expanded(b)).toBe(true);
    });

    it("an arm left from a still enter survives a focus-opened fold: a later move inside reopens", async () => {
        const w = mountDock();
        move(document.body, 120, 300, 1, 0);
        enter(w.element, 120, 300); // came under a still pointer: armed
        w.element.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        await nextTick();
        expect(expanded(w)).toBe(true);
        w.element.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
        vi.advanceTimersByTime(DOCK_COLLAPSE_DELAY_MS + 50);
        await nextTick();
        expect(expanded(w), "folded after focus left").toBe(false);
        move(w.element, 122, 300, 2, 0);
        vi.advanceTimersByTime(HOVER_INTENT_MS + 20);
        await nextTick();
        // Not a fault either way: on the head no enter follows, so nothing opens.
        expect(expanded(w), "REOPEN-AFTER-FOLD").toBe(true);
    });
});
