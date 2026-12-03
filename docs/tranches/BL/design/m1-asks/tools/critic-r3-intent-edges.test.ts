// The round-3 critic's edge cells for M-13 over M-10 (copied into a tree's
// tests/components/custom/dock/ to run). Each cell replays an engine's event order with
// screen points and movement, as GlassDock.intent-move.test.ts does.
import { mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";

import DockControl from "@glass/components/dock/DockControl.vue";
import GlassDock from "@glass/components/dock/GlassDock.vue";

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
}
function fire(el: EventTarget, type: string, at: At, init: MouseEventInit = {}) {
    const e = new MouseEvent(type, { screenX: at.x, screenY: at.y, ...init });
    Object.defineProperties(e, {
        movementX: { value: at.dx ?? 0 },
        movementY: { value: at.dy ?? 0 },
        pointerType: { value: "mouse" },
    });
    el.dispatchEvent(e);
}
const bubbles = { bubbles: true };
const standAt = (x: number, y: number) => fire(document.body, "pointermove", { x, y, dx: 1 });
function moveInGecko(el: Element, at: At) {
    fire(el, "pointerover", at, bubbles);
    fire(el, "pointerenter", at);
    fire(el, "pointermove", { ...at, dx: 40, dy: 40 }, bubbles);
    fire(el, "mouseover", at, bubbles);
    fire(el, "mouseenter", at);
}
function moveInWebKit(el: Element, at: At) {
    fire(el, "pointerover", at, bubbles);
    fire(el, "mouseover", at, bubbles);
    fire(el, "pointerenter", at);
    fire(el, "mouseenter", at);
    fire(el, "pointermove", at, bubbles);
}
function moveInChromium(el: Element, at: At) {
    fire(el, "pointerover", at, bubbles);
    fire(el, "pointerenter", at);
    fire(el, "mouseover", at, bubbles);
    fire(el, "mouseenter", at);
    fire(el, "pointermove", { ...at, dx: 40, dy: 40 }, bubbles);
}
function comeUnderWebKit(el: Element, at: At) {
    fire(el, "pointerover", at, bubbles);
    fire(el, "pointerenter", at);
    fire(el, "mouseover", at, bubbles);
    fire(el, "mouseenter", at);
    fire(el, "pointermove", at, bubbles);
}
const tick = async (ms: number) => {
    vi.advanceTimersByTime(ms);
    await nextTick();
};

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const w of wrappers.splice(0)) w.unmount();
    vi.clearAllTimers();
    vi.useRealTimers();
});

describe("critic r3: hoverIntent over M-13", () => {
    it("a 300 ms intent: a pointer that moves in and leaves at 150 ms opens nothing", async () => {
        const w = mountDock({ hoverIntent: 300 });
        standAt(40, 40);
        moveInGecko(w.element, { x: 120, y: 300 });
        await tick(150);
        w.element.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
        await tick(1000);
        expect(expanded(w)).toBe(false);
    });

    it("a 0 ms intent: a dock scrolled under a still pointer stays shut, a move opens it at once", async () => {
        const w = mountDock({ hoverIntent: 0 });
        standAt(120, 300);
        comeUnderWebKit(w.element, { x: 120, y: 300 });
        await tick(500);
        expect(expanded(w), "open with no move").toBe(false);
        fire(w.element, "pointermove", { x: 123, y: 300 }, bubbles);
        await tick(1);
        expect(expanded(w)).toBe(true);
    });

    it("an intent changed while the dock is armed is the one the move starts", async () => {
        const w = mountDock({ hoverIntent: 300 });
        standAt(120, 300);
        comeUnderWebKit(w.element, { x: 120, y: 300 });
        await w.setProps({ hoverIntent: 30 });
        fire(w.element, "pointermove", { x: 124, y: 300 }, bubbles);
        await tick(29);
        expect(expanded(w)).toBe(false);
        await tick(2);
        expect(expanded(w)).toBe(true);
    });
});

describe("critic r3: a dock mounted after the last one left", () => {
    it("Chromium's order: a move into it opens it, from the move's own movement", async () => {
        const a = mountDock();
        standAt(40, 40);
        a.unmount();
        wrappers.splice(wrappers.indexOf(a), 1);
        const b = mountDock();
        moveInChromium(b.element, { x: 120, y: 300 });
        await tick(80);
        expect(expanded(b)).toBe(true);
    });

    it("WebKit's order (no movement): the move into it arms only; the next move opens it", async () => {
        const a = mountDock();
        standAt(40, 40);
        a.unmount();
        wrappers.splice(wrappers.indexOf(a), 1);
        const b = mountDock();
        moveInWebKit(b.element, { x: 120, y: 300 });
        await tick(200);
        expect(expanded(b), "one move into a newly mounted dock").toBe(false);
        fire(b.element, "pointermove", { x: 122, y: 300 }, bubbles);
        await tick(80);
        expect(expanded(b)).toBe(true);
    });

    it("WebKit's order with another dock still mounted: one move into it opens it", async () => {
        const a = mountDock();
        const keep = mountDock();
        standAt(40, 40);
        a.unmount();
        wrappers.splice(wrappers.indexOf(a), 1);
        const b = mountDock();
        moveInWebKit(b.element, { x: 120, y: 300 });
        await tick(80);
        expect(expanded(b)).toBe(true);
        expect(expanded(keep)).toBe(false);
    });

    it("WebKit's order: a move made before the first dock mounts does not count", async () => {
        standAt(40, 40);
        const b = mountDock();
        moveInWebKit(b.element, { x: 120, y: 300 });
        await tick(200);
        expect(expanded(b), "one move into the page's first dock").toBe(false);
    });
});
