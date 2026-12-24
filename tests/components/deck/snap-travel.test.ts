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

describe("useDeckSnap — the strip and the index", () => {
    it("commits a member the strip reports and never scrolls the strip to it again", async () => {
        const { deck, el } = harness();
        calls = [];
        el.scrollLeft = 300;
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(1);
        expect(calls).toHaveLength(0);
    });

    it("ignores a report of a member beside the one the strip rests on", async () => {
        const { deck, el } = harness();
        deck.go(1);
        await nextTick();
        el.dispatchEvent(new Event("scrollend"));
        reportMember(el, 2);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("scrolls a press to the member's own offset", async () => {
        const { deck } = harness();
        deck.go(2);
        await nextTick();
        expect(calls.at(-1)).toEqual({ left: 2 * PITCH, behavior: "smooth" });
    });

    it("releases a press's hold once, so an earlier press cannot drop a later one's", async () => {
        const { deck, el } = harness();
        deck.go(1);
        await nextTick();
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(500);
        deck.go(0);
        await nextTick();
        // The first press's 900 ms floor has passed; the second press still holds the
        // strip's reports, so the member it is leaving cannot commit back.
        vi.advanceTimersByTime(450);
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(0);
    });

    it("commits where the strip rests when the page took it elsewhere during a press", async () => {
        const { deck, el } = harness();
        deck.go(1);
        await nextTick();
        el.scrollLeft = 0;
        reportMember(el, 0);
        expect(deck.index.value).toBe(1);
        // Short of where it was sent, the strip is at rest only if it is still 150 ms later.
        el.dispatchEvent(new Event("scrollend"));
        expect(deck.index.value).toBe(1);
        vi.advanceTimersByTime(150);
        await nextTick();
        expect(deck.index.value).toBe(0);
    });

    it("under reduced motion seats a press at once", async () => {
        setReduced(true);
        const { deck } = harness();
        calls = [];
        deck.go(2);
        await nextTick();
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
    });

    it("under reduced motion holds a press made while the strip moves, and seats it at rest", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        expect(calls).toHaveLength(0);
        // The strip's own settle reports the member it is going to; the press holds it.
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(2);
        // A second press while the strip still moves changes where it seats.
        deck.go(3);
        await nextTick();
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scrollend"));
        await Promise.resolve(); // the seat comes at the end of the dip's out leg
        expect(calls).toEqual([{ left: 3 * PITCH, behavior: "instant" }]);
        expect(deck.index.value).toBe(3);
    });

    it("under reduced motion seats a waiting press once the strip has not scrolled for 150 ms", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        vi.advanceTimersByTime(140);
        expect(calls).toHaveLength(0);
        vi.advanceTimersByTime(20);
        await Promise.resolve(); // the seat comes at the end of the dip's out leg
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
    });
    it("under reduced motion takes no scrollend as rest until the wheel has paused", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        vi.advanceTimersByTime(20);
        deck.go(2);
        await nextTick();
        // The engine ends the wheel's scroll, but its snap is still to come.
        el.dispatchEvent(new Event("scrollend"));
        expect(calls).toHaveLength(0);
        // The snap starts before the wheel has paused, and the press seats at its end.
        vi.advanceTimersByTime(100);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(40);
        expect(calls).toHaveLength(0);
        el.dispatchEvent(new Event("scrollend"));
        await Promise.resolve(); // the seat comes at the end of the dip's out leg
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
        expect(deck.index.value).toBe(2);
    });

    it("under reduced motion seats a waiting press when the wheel pauses on a strip at rest", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        deck.go(2);
        await nextTick();
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(140);
        expect(calls).toHaveLength(0);
        vi.advanceTimersByTime(20);
        await Promise.resolve(); // the seat comes at the end of the dip's out leg
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
    });
    it("holds a waiting press under a finger, and drops it when the finger moves along the strip", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        // Nothing seats under a finger, even once the strip rests.
        touchAt(el, "touchstart", 200, 100);
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(300);
        expect(calls).toHaveLength(0);
        // A move within a tap's slop decides nothing; one along the strip drops the press,
        // and the strip commits the member it is on.
        touchAt(el, "touchmove", 205, 104);
        expect(deck.index.value).toBe(2);
        touchAt(el, "touchmove", 260, 104);
        await nextTick();
        expect(deck.index.value).toBe(1);
        // The reader swipes back to member 0, and nothing seats the strip afterwards.
        touchAt(el, "touchend");
        el.scrollLeft = 0;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(0);
    });

    it("keeps a waiting press under a finger that moves across the strip, and drops it on a lift with no move", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        // A page scroll begun on the strip: the press waits on, and seats once the strip rests.
        touchAt(el, "touchstart", 200, 300);
        touchAt(el, "touchmove", 202, 250);
        touchAt(el, "touchend");
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await Promise.resolve(); // the seat comes at the end of the dip's out leg
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
        expect(deck.index.value).toBe(2);
        el.dispatchEvent(new Event("scrollend"));
        // The next press waits for the strip, and a tap on it drops the press.
        el.scrollLeft = 700;
        el.dispatchEvent(new Event("scroll"));
        deck.go(3);
        await nextTick();
        touchAt(el, "touchstart", 200, 300);
        touchAt(el, "touchend");
        await nextTick();
        expect(deck.index.value).toBe(2);
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        expect(calls).toHaveLength(1);
    });

    it("keeps a waiting press through its wheel's coast, and drops it on a wheel turning back", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        // A page scroll passing over the strip, even with a sideways sliver, is not along
        // its axis.
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 1, deltaY: 60 }));
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 8 }));
        vi.advanceTimersByTime(100);
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(2);
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: -30 }));
        await nextTick();
        expect(deck.index.value).toBe(1);
        el.scrollLeft = 100;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(1000);
        el.dispatchEvent(new Event("scrollend"));
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(0);
    });

    it("drops a waiting press on a wheel the same way that starts after a pause", async () => {
        setReduced(true);
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        // The wheel pauses while the engine's snap still moves the strip; then a new wheel.
        for (const x of [340, 380, 390]) {
            vi.advanceTimersByTime(80);
            el.scrollLeft = x;
            el.dispatchEvent(new Event("scroll"));
        }
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        await nextTick();
        expect(deck.index.value).toBe(1);
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        expect(calls).toHaveLength(0);
    });

    it("with motion allowed sends a press made just after a wheel at once, and holds it past the wheel's scrollend", async () => {
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "smooth" }]);
        // The wheel's own scroll ends while the press's still travels.
        el.scrollLeft = 450;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(2);
        // Just after the wheel's pause another `scrollend` finds the strip short of the
        // member pressed for, and the press's scroll still runs: the hold stays.
        vi.advanceTimersByTime(160);
        el.scrollLeft = 600;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        el.scrollLeft = 700;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(2);
        vi.advanceTimersByTime(100);
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        expect(deck.index.value).toBe(2);
        expect(calls).toHaveLength(1);
    });

    it("commits where the strip rests when a press's hold ends on its floor while the strip moves", async () => {
        const { deck, el } = harness();
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        deck.go(2);
        await nextTick();
        // The press's own scrollend comes while the wheel is armed, so it is set aside.
        el.dispatchEvent(new Event("scrollend"));
        // A swipe carries the strip on, and its report of member 3 comes during the hold.
        vi.advanceTimersByTime(800);
        el.scrollLeft = 1100;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 3);
        await nextTick();
        expect(deck.index.value).toBe(2);
        // The floor ends the hold while the strip still moves; the strip rests after it.
        vi.advanceTimersByTime(100);
        el.scrollLeft = 1200;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(3);
        expect(calls).toHaveLength(1);
    });

    it("under reduced motion drops a waiting press once the reader's wheel carries the strip past it", async () => {
        setReduced(true);
        const { deck, el } = harness(6);
        calls = [];
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(1);
        await nextTick();
        // The same stroke carries on past member 1: the press drops, the strip commits where
        // it is, and nothing seats it afterwards.
        for (const x of [380, 420, 700, 1000, 1150]) {
            vi.advanceTimersByTime(16);
            el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
            el.scrollLeft = x;
            el.dispatchEvent(new Event("scroll"));
        }
        el.scrollLeft = 1200;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(3);
    });

    /** A wheel stroke with the strip at `at`, a press for member `k` there, the stroke on
        through `xs` (a wheel event a frame), then rest. */
    async function stroke(el: HTMLElement, deck: ReturnType<typeof useDeck>, k: number, at: number, xs: number[]) {
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = at;
        el.dispatchEvent(new Event("scroll"));
        deck.go(k);
        await nextTick();
        for (const x of xs) {
            vi.advanceTimersByTime(16);
            el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
            el.scrollLeft = x;
            el.dispatchEvent(new Event("scroll"));
        }
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(1000);
        await nextTick();
    }

    it("under reduced motion drops a press for the member the strip is nearest once another is nearer", async () => {
        setReduced(true);
        // The strip is a step past member 1 when the press for it is read.
        const { deck, el } = harness(6);
        calls = [];
        await stroke(el, deck, 1, 404, [440, 600, 900, 1150, 1200]);
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(3);
    });

    it("under reduced motion drops it at the strip's end too, where the last pitch is short", async () => {
        setReduced(true);
        // Member 5 rests 120 px past member 4, at the strip's end.
        const { deck, el } = harness(6);
        Object.defineProperty(el, "scrollWidth", { configurable: true, get: () => 6 * PITCH - 280 });
        calls = [];
        await stroke(el, deck, 4, 1604, [1640, 1680, 1720]);
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(5);
    });

    it("under reduced motion holds a press for a member behind the stroke, and seats it at rest", async () => {
        setReduced(true);
        const { deck, el } = harness(6);
        calls = [];
        await stroke(el, deck, 1, 804, [900, 1150, 1200]);
        expect(calls).toEqual([{ left: PITCH, behavior: "instant" }]);
        expect(deck.index.value).toBe(1);
    });

    it("commits the member the strip is at when the observer reports one at the far edge", async () => {
        const { deck, el } = harness(6);
        el.scrollLeft = 300;
        report?.([{ target: el.children[4]!, intersectionRatio: 0.8 }]);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("commits the member the strip rests on when its last report came before the midpoint", async () => {
        const { deck, el } = harness(6);
        // A strip that shows part of a card makes its last crossing at 150 px, still nearer
        // member 0, and the engine's snap takes it on to member 1 with no report.
        el.scrollLeft = 150;
        el.dispatchEvent(new Event("scroll"));
        report?.([{ target: el.children[2]!, intersectionRatio: 1 }]);
        await nextTick();
        expect(deck.index.value).toBe(0);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
        // A wheel's own scrollend is not rest; its pause on a strip that is still is.
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
        vi.advanceTimersByTime(150);
        await nextTick();
        expect(deck.index.value).toBe(2);
    });

    it("commits nothing under a finger held still past the midpoint, and commits at the lift's settle", async () => {
        const { deck, el } = harness();
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchmove", 90, 100);
        el.scrollLeft = 210;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(200);
        await nextTick();
        expect(deck.index.value).toBe(0);
        // The lift lets the engine's snap take the strip on to member 1.
        touchAt(el, "touchend");
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("commits nothing a drag carries the strip over, and at the lift the member under the finger", async () => {
        const { deck, el } = harness();
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchmove", 40, 100);
        el.scrollLeft = 260;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(0);
        // The lift commits the member the finger lifts over, before the strip settles.
        touchAt(el, "touchend");
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("commits a flick's coast once it passes the middle of a member, after the lift", async () => {
        const { deck, el } = harness();
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchmove", 200, 100);
        el.scrollLeft = 100;
        el.dispatchEvent(new Event("scroll"));
        touchAt(el, "touchend");
        await nextTick();
        expect(deck.index.value).toBe(0);
        el.scrollLeft = 260;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("hears the lift on the node the finger came down on once the page takes it out of the strip", async () => {
        const { deck, el } = harness();
        const kid = el.children[0] as HTMLElement;
        fire(kid, "touchstart", [finger(300)], [finger(300)]);
        fire(kid, "touchmove", [finger(40)], [finger(40)]);
        el.scrollLeft = 260;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        // The page swaps the slide's content as the strip moves, so the lift goes to a node
        // that is no longer in the strip.
        el.replaceChild(kid.cloneNode() as HTMLElement, kid);
        await nextTick();
        expect(deck.index.value).toBe(0);
        fire(kid, "touchend", [], [finger(40)]);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("commits a later wheel after a lift the strip never heard of its own", async () => {
        const { deck, el } = harness();
        const kid = el.children[0] as HTMLElement;
        fire(kid, "touchstart", [finger(300)], [finger(300)]);
        el.replaceChild(kid.cloneNode() as HTMLElement, kid);
        fire(kid, "touchend", [], [finger(300)]);
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 800 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(2);
    });

    // `touches` lists every finger on the screen, so a second finger anywhere must not hide
    // the lift of the finger on the strip.
    it("follows its own finger past a thumb resting outside the strip: it commits where it rests, and a later wheel", async () => {
        const { deck, el } = harness();
        const outside = document.createElement("div");
        document.body.append(outside);
        const thumb = finger(5, 100, 2);
        fire(outside, "touchstart", [thumb], [thumb]);
        fire(el, "touchstart", [thumb, finger(300)], [finger(300)]);
        fire(el, "touchmove", [thumb, finger(40)], [finger(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        fire(el, "touchend", [thumb], [finger(40)]);
        fire(outside, "touchend", [], [thumb]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        const lifted = deck.index.value;
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 400 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect([lifted, deck.index.value]).toEqual([1, 2]);
    });

    it("hears its finger's lift past a thumb put down outside the strip during the drag", async () => {
        const { deck, el } = harness();
        const outside = document.createElement("div");
        document.body.append(outside);
        const thumb = finger(5, 100, 2);
        fire(el, "touchstart", [finger(300)], [finger(300)]);
        fire(el, "touchmove", [finger(40)], [finger(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        fire(outside, "touchstart", [finger(40), thumb], [thumb]);
        fire(el, "touchend", [thumb], [finger(40)]);
        fire(outside, "touchend", [], [thumb]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        const lifted = deck.index.value;
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 400 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect([lifted, deck.index.value]).toEqual([1, 2]);
    });

    it("hears its finger's lift with a second finger on another slide, both swapped out by the page", async () => {
        const { deck, el } = harness();
        const a = el.children[0] as HTMLElement;
        const b = el.children[1] as HTMLElement;
        fire(a, "touchstart", [finger(300)], [finger(300)]);
        fire(b, "touchstart", [finger(300), finger(420, 100, 2)], [finger(420, 100, 2)]);
        fire(a, "touchmove", [finger(40), finger(160, 100, 2)], [finger(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        el.replaceChild(a.cloneNode() as HTMLElement, a);
        el.replaceChild(b.cloneNode() as HTMLElement, b);
        fire(a, "touchend", [finger(160, 100, 2)], [finger(40)]);
        fire(b, "touchend", [], [finger(160, 100, 2)]);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("hears the lift on the window when the node the finger came down on stops it there", async () => {
        const { deck, el } = harness();
        const kid = el.children[0] as HTMLElement;
        // The slide's own handler, added before any touch, ends the lift at its node.
        kid.addEventListener("touchend", (e) => e.stopImmediatePropagation());
        fire(kid, "touchstart", [finger(300)], [finger(300)]);
        fire(kid, "touchmove", [finger(40)], [finger(40)]);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(0);
        fire(kid, "touchend", [], [finger(40)]);
        await nextTick();
        expect(deck.index.value).toBe(1);
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 400 }));
        el.scrollLeft = 800;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 2);
        vi.advanceTimersByTime(400);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(2);
    });

    it("stops hearing the window once its finger has lifted", async () => {
        const { el } = harness();
        const removed = vi.spyOn(window, "removeEventListener");
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchend", 300, 100);
        expect(removed.mock.calls.filter(([type, , capture]) => type === "touchend" && capture === true)).toHaveLength(1);
        removed.mockRestore();
    });

    it("commits where the strip rests at a lift with no move, after a settle that ended under the finger", async () => {
        const { deck, el } = harness(6);
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchmove", 150, 100);
        el.scrollLeft = 150;
        el.dispatchEvent(new Event("scroll"));
        report?.([{ target: el.children[2]!, intersectionRatio: 1 }]);
        await nextTick();
        expect(deck.index.value).toBe(0);
        touchAt(el, "touchend");
        el.scrollLeft = 250;
        el.dispatchEvent(new Event("scroll"));
        touchAt(el, "touchstart", 200, 100);
        vi.advanceTimersByTime(16);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        vi.advanceTimersByTime(400);
        await nextTick();
        touchAt(el, "touchend");
        vi.advanceTimersByTime(1000);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("with motion allowed holds a press made while the reader's swipe settles, then scrolls", async () => {
        const { deck, el } = harness();
        calls = [];
        touchAt(el, "touchstart", 300, 100);
        touchAt(el, "touchmove", 100, 100);
        touchAt(el, "touchend");
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        deck.go(2);
        await nextTick();
        expect(calls).toHaveLength(0);
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(2);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scrollend"));
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "smooth" }]);
        // A press during the strip's own travel retargets it at once.
        deck.go(3);
        await nextTick();
        expect(calls.at(-1)).toEqual({ left: 3 * PITCH, behavior: "smooth" });
    });
});

describe("useDeckSnap — the dip, a press under reduced motion", () => {
    const out = (d: Dip | undefined) => (d?.keyframes as { opacity: number[] }).opacity.at(-1);

    it("fades the strip out, seats it while hidden, and fades it back in, 100 ms each way", async () => {
        setReduced(true);
        holdDips = true;
        const { deck } = harness();
        calls = [];
        deck.go(2);
        await nextTick();
        expect(calls).toHaveLength(0);
        expect(dips).toHaveLength(1);
        expect(out(dips[0])).toBe(0);
        expect(dips[0]!.options.duration).toBe(100);
        dips[0]!.finish();
        await Promise.resolve();
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
        expect(dips[0]!.cancelled).toBe(true);
        expect(dips[1]!.keyframes).toEqual([{ opacity: expect.any(Number) }, {}]);
        expect(dips[1]!.options.duration).toBe(100);
        expect(deck.index.value).toBe(2);
    });

    it("moves the seat on a press during the out leg, and starts no second dip", async () => {
        setReduced(true);
        holdDips = true;
        const { deck } = harness();
        calls = [];
        deck.go(2);
        await nextTick();
        deck.go(3);
        await nextTick();
        expect(dips).toHaveLength(1);
        dips[0]!.finish();
        await Promise.resolve();
        expect(calls).toEqual([{ left: 3 * PITCH, behavior: "instant" }]);
    });

    it("turns round on a press back to the member on show, and seats nothing", async () => {
        setReduced(true);
        holdDips = true;
        const { deck } = harness();
        calls = [];
        deck.go(2);
        await nextTick();
        deck.go(0);
        await nextTick();
        expect(dips[0]!.cancelled).toBe(true);
        expect(dips[1]!.keyframes).toEqual([{ opacity: expect.any(Number) }, {}]);
        dips[0]!.finish();
        await Promise.resolve();
        expect(calls).toHaveLength(0);
        expect(deck.index.value).toBe(0);
    });

    it("drops the press when a finger comes down during the out leg, and commits where the strip is", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, el } = harness();
        calls = [];
        deck.go(2);
        await nextTick();
        touchAt(el, "touchstart", 200, 100);
        await nextTick();
        expect(dips[0]!.cancelled).toBe(true);
        expect(deck.index.value).toBe(0);
        dips[0]!.finish();
        await Promise.resolve();
        expect(calls).toHaveLength(0);
    });

    it("fades out from what the strip shows on a press during the in leg", async () => {
        setReduced(true);
        holdDips = true;
        const { deck } = harness();
        calls = [];
        deck.go(1);
        await nextTick();
        dips[0]!.finish();
        await Promise.resolve();
        deck.go(2);
        await nextTick();
        expect(dips[1]!.cancelled).toBe(true);
        expect(out(dips[2])).toBe(0);
        dips[2]!.finish();
        await Promise.resolve();
        expect(calls.at(-1)).toEqual({ left: 2 * PITCH, behavior: "instant" });
    });

    it("throws on an out curve that does not parse with the strip live, and commits where the reader takes it", async () => {
        setReduced(true);
        const { deck, el } = harness();
        HTMLElement.prototype.animate = function () {
            throw new TypeError("not a valid easing");
        } as typeof HTMLElement.prototype.animate;
        const errors: unknown[] = [];
        try {
            deck.go(2);
            await nextTick();
        } catch (error) {
            errors.push(error);
        }
        expect(errors).toHaveLength(1);
        el.scrollLeft = PITCH;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("turns round with the strip on show when the in curve does not parse", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, el } = harness();
        deck.go(2);
        await nextTick();
        const animate = HTMLElement.prototype.animate;
        HTMLElement.prototype.animate = function (this: HTMLElement, keyframes, options) {
            if (Array.isArray(keyframes)) throw new TypeError("not a valid easing");
            return animate.call(this, keyframes, options);
        } as typeof HTMLElement.prototype.animate;
        const errors: unknown[] = [];
        try {
            deck.go(0);
            await nextTick();
        } catch (error) {
            errors.push(error);
        }
        expect(errors).toHaveLength(1);
        expect(dips[0]!.cancelled).toBe(true);
        el.scrollLeft = PITCH;
        el.dispatchEvent(new Event("scroll"));
        reportMember(el, 1);
        await nextTick();
        expect(deck.index.value).toBe(1);
    });

    it("dips nothing with motion allowed, nor at mount", async () => {
        const { deck } = harness();
        deck.go(2);
        await nextTick();
        expect(dips).toHaveLength(0);
        expect(calls.at(-1)).toEqual({ left: 2 * PITCH, behavior: "smooth" });
    });
});

describe("useDeckSnap — the strip at rest", () => {
    it("feeds a zero velocity at the strip's scrollend", () => {
        const { deck, el } = harness();
        vi.advanceTimersByTime(1000);
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(16);
        el.scrollLeft = 380;
        el.dispatchEvent(new Event("scroll"));
        expect(deck.velocity.value).not.toBe(0);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scrollend"));
        expect(deck.velocity.value).toBe(0);
        expect(deck.position.value).toBe(1);
    });

    it("stands an idle floor in for scrollend where the engine has none", () => {
        delete (window as unknown as { onscrollend?: null }).onscrollend;
        const { deck, el } = harness();
        vi.advanceTimersByTime(1000);
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(16);
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        expect(deck.velocity.value).not.toBe(0);
        vi.advanceTimersByTime(160);
        expect(deck.velocity.value).toBe(0);
    });
});

describe("useDeckSnap — moving", () => {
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

    it("rises with the strip's first scroll and falls at its scrollend", () => {
        const { el, moving } = movingHarness();
        el.dispatchEvent(new Event("scrollend"));
        expect(moving.value).toBe(false);
        el.scrollLeft = 120;
        el.dispatchEvent(new Event("scroll"));
        expect(moving.value).toBe(true);
        el.dispatchEvent(new Event("scrollend"));
        expect(moving.value).toBe(false);
    });

    it("rises at a press and falls 150 ms after the last scroll where no scrollend comes", async () => {
        const { deck, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        deck.go(2);
        await nextTick();
        expect(moving.value).toBe(true);
        vi.advanceTimersByTime(150);
        expect(moving.value).toBe(false);
    });

    // A slide that starts its figure on `active && !moving` starts it once a press lands.
    async function pressFor2(reduced: boolean): Promise<boolean[]> {
        setReduced(reduced);
        holdDips = true;
        const { deck, el, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        const running = () => deck.index.value === 2 && !moving.value;
        deck.go(2);
        await nextTick();
        const seen = [running()];
        for (const d of dips) d.finish();
        await Promise.resolve();
        await nextTick();
        seen.push(running());
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        seen.push(running());
        return seen;
    }

    it("with motion allowed, the slide pressed for runs once, at rest", async () => {
        expect(await pressFor2(false)).toEqual([false, false, true]);
    });

    it("under reduced motion, rises at the press and holds through the seat, so the slide pressed for runs once, at rest", async () => {
        expect(await pressFor2(true)).toEqual([false, false, true]);
    });

    it("under reduced motion falls when a press back to the member on show turns the dip round", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        deck.go(2);
        await nextTick();
        expect(moving.value).toBe(true);
        deck.go(0);
        await nextTick();
        expect(moving.value).toBe(false);
    });

    // A second press made while the last seat settles: that seat's rest, read once its
    // scroll has been still for the idle floor, comes during the new dip's out leg.
    it("under reduced motion holds moving through a press made while the last seat settles, so the slide pressed for runs once, at rest", async () => {
        setReduced(true);
        holdDips = true;
        const { deck, el, moving } = movingHarness();
        vi.advanceTimersByTime(200);
        const running = () => deck.index.value === 2 && !moving.value;
        deck.go(1);
        await nextTick();
        dips[0]!.finish();
        await Promise.resolve();
        await nextTick();
        deck.go(2);
        await nextTick();
        const seen = [running()];
        vi.advanceTimersByTime(200);
        seen.push(running());
        for (const d of dips) d.finish();
        await Promise.resolve();
        await nextTick();
        seen.push(running());
        el.dispatchEvent(new Event("scrollend"));
        await nextTick();
        seen.push(running());
        expect(seen).toEqual([false, false, false, true]);
    });

    it("hands each slide the strip's moving beside active", async () => {
        const seen: boolean[] = [];
        const Host = defineComponent({
            components: { Carousel, CarouselContent, CarouselItem },
            setup: () => ({ seen }),
            template: `<Carousel><CarouselContent><CarouselItem :index="0" v-slot="{ moving }">{{ seen.push(moving) && "" }}</CarouselItem></CarouselContent></Carousel>`,
        });
        mount(Host, { attachTo: document.body });
        await nextTick();
        expect(seen.at(-1)).toBe(false);
    });
});

describe("Carousel — v-model:active", () => {
    function carousel(start: number) {
        const active = ref(start);
        const Host = defineComponent({
            components: { Carousel, CarouselContent, CarouselItem },
            setup: () => ({ active }),
            template: `
                <Carousel v-model:active="active" aria-label="Slides">
                    <CarouselContent>
                        <CarouselItem v-for="i in 4" :key="i" :index="i - 1">{{ i }}</CarouselItem>
                    </CarouselContent>
                </Carousel>`,
        });
        const wrapper = mount(Host, { attachTo: document.body });
        const state = () => wrapper.findAll('[data-slot="carousel-item"]').map((m) => m.attributes("data-state"));
        return { active, state };
    }

    it("moves the strip when the model is written from outside", async () => {
        const { active, state } = carousel(0);
        await nextTick();
        active.value = 2;
        await nextTick();
        await nextTick();
        expect(calls.at(-1)).toEqual({ left: 2 * PITCH, behavior: "smooth" });
        expect(state()[2]).toBe("active");
    });

    it("seats a non-zero first value at once", async () => {
        const { active, state } = carousel(2);
        await nextTick();
        await nextTick();
        expect(calls).toEqual([{ left: 2 * PITCH, behavior: "instant" }]);
        expect(state()[2]).toBe("active");
        expect(active.value).toBe(2);
    });
});
