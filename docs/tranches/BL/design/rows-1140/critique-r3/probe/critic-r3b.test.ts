/* The round 3 critic's probe of `moving` across a press (second seat). Copy into
   tests/components/deck/ of a tree at the cure and run:
     node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/deck/critic-r3b.test.ts
   The stand-ins are snap-travel.test.ts's own (happy-dom has no layout or Web Animations).
   It reads the slide recipe the CHANGELOG gives, `active && !moving`, for the member pressed
   for: at the press, once the strip is sent or seated, and at rest. */
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useDeck, useDeckSnap } from "@glass/components/deck";

const PITCH = 400;
let finishers: (() => void)[] = [];

function setReduced(on: boolean): void {
    window.matchMedia = vi.fn().mockImplementation((q: string) => ({
        matches: on && q.includes("reduce"), media: q, addEventListener: () => {}, removeEventListener: () => {},
        addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
}

function harness(n = 4) {
    const deck = useDeck(n);
    const strip = ref<HTMLElement | null>(null);
    let arm!: ReturnType<typeof useDeckSnap>;
    const Host = defineComponent({
        setup() {
            arm = useDeckSnap({ strip, deck });
            return { strip };
        },
        template: `<div ref="strip">${"<div />".repeat(n)}</div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { deck, el: wrapper.element as HTMLElement, moving: arm.moving };
}

beforeEach(() => {
    vi.useFakeTimers();
    finishers = [];
    HTMLElement.prototype.animate = function () {
        let done = (): void => {};
        const finished = new Promise<void>((resolve) => (done = resolve));
        finishers.push(() => done());
        return { finished, cancel: () => {} } as unknown as Animation;
    } as typeof HTMLElement.prototype.animate;
    (window as unknown as { onscrollend: null }).onscrollend = null;
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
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

async function pressFor2(reduced: boolean): Promise<boolean[]> {
    setReduced(reduced);
    const { deck, el, moving } = harness();
    vi.advanceTimersByTime(200);
    const running = () => deck.index.value === 2 && !moving.value;
    deck.go(2);
    await nextTick();
    const seen = [running()];
    finishers.forEach((f) => f()); // the out leg ends (reduced only): the strip seats
    await Promise.resolve();
    await nextTick();
    seen.push(running());
    el.dispatchEvent(new Event("scroll"));
    el.dispatchEvent(new Event("scrollend"));
    await nextTick();
    seen.push(running());
    return seen;
}

describe("round 3 critic (second seat): moving across a press", () => {
    it("with motion allowed, the slide pressed for starts once, at rest", async () => {
        expect(await pressFor2(false)).toEqual([false, false, true]);
    });
    it("under reduced motion, the slide pressed for starts once, at rest", async () => {
        expect(await pressFor2(true)).toEqual([false, false, true]);
    });
});
