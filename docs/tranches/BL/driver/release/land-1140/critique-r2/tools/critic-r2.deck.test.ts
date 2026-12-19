import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDeck, useDeckSnap } from "@glass/components/deck";
import { Carousel, CarouselContent, CarouselItem } from "@glass/components/carousel";

/* The snap arm on the platform's own scroll-snap: the strip's own report never
   scrolls it again, a press holds the strip's reports once and reconciles where the
   strip rests, a press made while the reader's gesture settles waits for rest unless
   the reader takes the strip back or carries it past the member pressed for, the
   channel rests at velocity 0, and the Carousel's `v-model:active` moves the strip,
   from its first value on. happy-dom has no layout,
   so each member gets a pitch, the strip a scroll position, and the strip's reports
   come from a stand-in IntersectionObserver. */

const PITCH = 400;

let calls: ScrollToOptions[] = [];
let report: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null = null;

/** The strip's fades. happy-dom has no Web Animations, so each is a stand-in that
    finishes at once unless `holdDips` keeps it running until the test finishes it. */
interface Dip {
    keyframes: unknown;
    options: KeyframeAnimationOptions;
    finish: () => void;
    cancelled: boolean;
}
let dips: Dip[] = [];
let holdDips = false;

/** A finger at (x, y) with its identifier, as a browser lists it. */
const finger = (x: number, y = 100, identifier = 1): Touch => ({ clientX: x, clientY: y, identifier }) as Touch;

/** A touch event on `node`: `touches` lists every finger on the screen, `changedTouches`
    the ones that came down, moved or lifted, as a browser's do. */
function fire(node: EventTarget, type: string, touches: Touch[], changedTouches: Touch[]): void {
    node.dispatchEvent(new TouchEvent(type, { touches, changedTouches, bubbles: true }));
}

/** The one finger on the strip at (x, y), or lifted. */
function touchAt(el: HTMLElement, type: "touchstart" | "touchmove" | "touchend", x = 0, y = 0): void {
    fire(el, type, type === "touchend" ? [] : [finger(x, y)], [finger(x, y)]);
}

/** The strip reports member `i` as holding the viewport. */
function reportMember(strip: HTMLElement, i: number): void {
    report?.([{ target: strip.children[i]!, intersectionRatio: 1 }]);
}

function setReduced(on: boolean): void {
    window.matchMedia = vi.fn().mockImplementation((q: string) => ({
        matches: on && q.includes("reduce"),
        media: q,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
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

beforeEach(() => {
    vi.useFakeTimers();
    calls = [];
    report = null;
    dips = [];
    holdDips = false;
    HTMLElement.prototype.animate = function (keyframes: unknown, options?: unknown) {
        let done = (): void => {};
        const finished = new Promise<void>((resolve) => (done = resolve));
        const dip: Dip & { finished: Promise<void>; cancel: () => void } = {
            keyframes,
            options: options as KeyframeAnimationOptions,
            finish: () => done(),
            cancelled: false,
            finished,
            cancel: () => {
                dip.cancelled = true;
            },
        };
        dips.push(dip);
        if (!holdDips) done();
        return dip as unknown as Animation;
    } as typeof HTMLElement.prototype.animate;
    setReduced(false);
    (window as unknown as { onscrollend: null }).onscrollend = null;
    vi.stubGlobal(
        "IntersectionObserver",
        class {
            constructor(cb: (entries: Partial<IntersectionObserverEntry>[]) => void) {
                report = cb;
            }
            observe() {}
            disconnect() {}
        },
    );
    Object.defineProperty(HTMLElement.prototype, "offsetLeft", {
        configurable: true,
        get(this: HTMLElement) {
            const parent = this.parentElement;
            return parent ? Array.from(parent.children).indexOf(this) * PITCH : 0;
        },
    });
    Object.defineProperty(HTMLElement.prototype, "clientWidth", {
        configurable: true,
        get: () => PITCH,
    });
    Object.defineProperty(HTMLElement.prototype, "scrollWidth", {
        configurable: true,
        get(this: HTMLElement) {
            return this.children.length * PITCH;
        },
    });
    const offsets = new WeakMap<Element, number>();
    Object.defineProperty(HTMLElement.prototype, "scrollLeft", {
        configurable: true,
        get(this: HTMLElement) {
            return offsets.get(this) ?? 0;
        },
        set(this: HTMLElement, v: number) {
            offsets.set(this, v);
        },
    });
    HTMLElement.prototype.scrollTo = function (this: HTMLElement, o?: ScrollToOptions | number) {
        const opts = o as ScrollToOptions;
        calls.push(opts);
        if (typeof opts.left === "number") this.scrollLeft = opts.left;
        this.dispatchEvent(new Event("scroll"));
    } as typeof HTMLElement.prototype.scrollTo;
});
afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
});

// The critic's round 2: three presses, each made while the last seat settles.
function movingHarness() {
    const deck = useDeck(4);
    const strip = ref<HTMLElement | null>(null);
    let arm!: ReturnType<typeof useDeckSnap>;
    const Host = defineComponent({
        setup() {
            arm = useDeckSnap({ strip, deck });
            return { strip };
        },
        template: `<div ref="strip">${"<div />".repeat(4)}</div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { deck, el: wrapper.element as HTMLElement, moving: arm.moving };
}

describe("critic r2 — moving under reduced motion", () => {
    it("three presses, the second and third each while the last seat settles: each slide starts once, at its own seat", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, el, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        const ran: string[] = [];
        const look = (tag: string) => {
            const i = deck.index.value;
            if (!moving.value) ran.push(`${tag}:${i}@${el.scrollLeft / PITCH}`);
        };
        deck.go(1);
        await nextTick();
        look("press1");
        dips.at(-1)!.finish();
        await Promise.resolve();
        await nextTick();
        look("seat1");
        deck.go(2);
        await nextTick();
        look("press2");
        vi.advanceTimersByTime(160);
        look("rest1-during-dip2");
        deck.go(3);
        await nextTick();
        look("press3-during-dip2");
        for (const d of dips) d.finish();
        await Promise.resolve();
        await nextTick();
        look("seat3");
        vi.advanceTimersByTime(160);
        await nextTick();
        look("rest3");
        expect(ran).toEqual(["rest3:3@3"]);
    });

    it("a finger that drops a dip after an earlier seat's rest leaves moving down", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, el, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        deck.go(1);
        await nextTick();
        dips.at(-1)!.finish();
        await Promise.resolve();
        await nextTick();
        deck.go(2);
        await nextTick();
        vi.advanceTimersByTime(160);
        expect(moving.value).toBe(true);
        touchAt(el, "touchstart", 200, 100);
        await nextTick();
        expect(moving.value).toBe(false);
    });
});
