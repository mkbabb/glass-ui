/* The round 3 critic's logic probes for useDeckSnap's touch arm. Copy into
   tests/components/deck/ of a tree at v11.3.0 or the cure and run:
     node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/deck/critic-r3.test.ts
   The stand-ins are snap-travel.test.ts's own (happy-dom has no layout). */
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useDeck, useDeckSnap } from "@glass/components/deck";

const PITCH = 400;
let report: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null = null;

const finger = (x: number, y = 100, identifier = 1): Touch => ({ clientX: x, clientY: y, identifier }) as Touch;
function fire(node: EventTarget, type: string, touches: Touch[], changedTouches: Touch[]): void {
    node.dispatchEvent(new TouchEvent(type, { touches, changedTouches, bubbles: true, composed: true }));
}
function reportMember(strip: HTMLElement, i: number): void {
    report?.([{ target: strip.children[i]!, intersectionRatio: 1 }]);
}
function harness(n = 4) {
    const deck = useDeck(n);
    const strip = ref<HTMLElement | null>(null);
    const Host = defineComponent({
        setup() {
            useDeckSnap({ strip, deck });
            return { strip };
        },
        template: `<div ref="strip">${"<div />".repeat(n)}</div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { deck, el: wrapper.element as HTMLElement };
}
function wheelTo(el: HTMLElement, i: number): void {
    el.dispatchEvent(new WheelEvent("wheel", { deltaX: PITCH }));
    el.scrollLeft = i * PITCH;
    el.dispatchEvent(new Event("scroll"));
    reportMember(el, i);
    vi.advanceTimersByTime(400);
    el.dispatchEvent(new Event("scrollend"));
}

beforeEach(() => {
    vi.useFakeTimers();
    report = null;
    window.matchMedia = vi.fn().mockImplementation((q: string) => ({
        matches: false, media: q, addEventListener: () => {}, removeEventListener: () => {},
        addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
    (window as unknown as { onscrollend: null }).onscrollend = null;
    vi.stubGlobal("IntersectionObserver", class {
        constructor(cb: (entries: Partial<IntersectionObserverEntry>[]) => void) { report = cb; }
        observe() {}
        disconnect() {}
    });
    Object.defineProperty(HTMLElement.prototype, "offsetLeft", { configurable: true, get(this: HTMLElement) {
        const p = this.parentElement; return p ? Array.from(p.children).indexOf(this) * PITCH : 0; } });
    Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => PITCH });
    Object.defineProperty(HTMLElement.prototype, "scrollWidth", { configurable: true, get(this: HTMLElement) { return this.children.length * PITCH; } });
    const offsets = new WeakMap<Element, number>();
    Object.defineProperty(HTMLElement.prototype, "scrollLeft", { configurable: true,
        get(this: HTMLElement) { return offsets.get(this) ?? 0; }, set(this: HTMLElement, v: number) { offsets.set(this, v); } });
    HTMLElement.prototype.scrollTo = function (this: HTMLElement, o?: ScrollToOptions | number) {
        if (typeof o === "object" && o.left !== undefined) this.scrollLeft = o.left;
    } as typeof HTMLElement.prototype.scrollTo;
});

describe("round 3 critic: the strip's fingers", () => {
    // Two fingers on the strip; the first lifts while the second carries the strip on past
    // the middle of the next member. A finger is still on the strip, so nothing commits
    // until it lifts (the row's "under a finger the Carousel commits nothing").
    it("commits nothing while a second finger on the strip carries it on after the first lifts", async () => {
        const { deck, el } = harness();
        const kid = el.children[0] as HTMLElement;
        fire(kid, "touchstart", [finger(300)], [finger(300)]);
        fire(kid, "touchstart", [finger(300), finger(340, 100, 2)], [finger(340, 100, 2)]);
        fire(kid, "touchmove", [finger(220), finger(260, 100, 2)], [finger(220), finger(260, 100, 2)]);
        el.scrollLeft = 80;
        el.dispatchEvent(new Event("scroll"));
        fire(kid, "touchend", [finger(260, 100, 2)], [finger(220)]);
        await nextTick();
        const atFirstLift = deck.index.value;
        fire(kid, "touchmove", [finger(20, 100, 2)], [finger(20, 100, 2)]);
        el.scrollLeft = 320;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        const underSecond = deck.index.value;
        fire(kid, "touchend", [], [finger(20, 100, 2)]);
        await nextTick();
        expect([atFirstLift, underSecond, deck.index.value]).toEqual([0, 0, 1]);
    });

    // The touched node lives in a slide's open shadow root and the component swaps it as
    // the strip moves. At the strip the touch's target is the host; the lift goes to the
    // inner node, now out of the document, and reaches neither the host nor the strip.
    it("commits a later wheel after a lift lost inside a slide's shadow root", async () => {
        const { deck, el } = harness();
        const host = el.children[0] as HTMLElement;
        const root = host.attachShadow({ mode: "open" });
        const inner = document.createElement("canvas");
        root.append(inner);
        fire(inner, "touchstart", [finger(300)], [finger(300)]);
        fire(inner, "touchmove", [finger(40)], [finger(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        root.replaceChild(document.createElement("img"), inner);
        fire(inner, "touchend", [], [finger(40)]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        const lifted = deck.index.value;
        wheelTo(el, 2);
        await nextTick();
        expect([lifted, deck.index.value]).toEqual([1, 2]);
    });
});
