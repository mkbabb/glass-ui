import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDeck } from "@glass/components/deck";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPlayToggle,
    useCarouselAutoplay,
    AUTOPLAY_TOGGLE_ATTR,
} from "@glass/components/carousel";

/* The one-pass autoplay: each hold and the reading latch, one at a time. The
   composable is mounted over a bare deck core so the timer is the only clock. */

const INTERVAL = 7000;

function harness(total = 4) {
    let api!: ReturnType<typeof useCarouselAutoplay>;
    const deck = useDeck(total);
    const Host = defineComponent({
        setup() {
            const root = ref<HTMLElement | null>(null);
            api = useCarouselAutoplay(deck, root, { interval: INTERVAL });
            return { root };
        },
        template: `<div ref="root"><button class="dot">dot</button><button ${AUTOPLAY_TOGGLE_ATTR} class="toggle">t</button><p class="cap">caption words</p></div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { deck, wrapper, api: () => api, el: wrapper.element as HTMLElement };
}

function setReduced(on: boolean) {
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

describe("useCarouselAutoplay", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        setReduced(false);
    });
    afterEach(() => {
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    it("advances one member per interval and stops at the last: one pass, no wrap", async () => {
        const { deck, api, wrapper } = harness(3);
        expect(api().playing.value).toBe(true);
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(1);
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(2);
        expect(api().playing.value).toBe(false);
        vi.advanceTimersByTime(INTERVAL * 3);
        await nextTick();
        expect(deck.index.value).toBe(2);
        wrapper.unmount();
    });

    it("holds while the pointer is over the root, and resumes when it leaves", async () => {
        const { deck, el, wrapper } = harness();
        el.dispatchEvent(new Event("pointerenter"));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL * 2);
        await nextTick();
        expect(deck.index.value).toBe(0);
        el.dispatchEvent(new Event("pointerleave"));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(1);
        wrapper.unmount();
    });

    it("holds while focus is inside the root", async () => {
        const { deck, el, wrapper } = harness();
        el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL * 2);
        await nextTick();
        expect(deck.index.value).toBe(0);
        el.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(1);
        wrapper.unmount();
    });

    it("holds while the tab is hidden", async () => {
        const { deck, wrapper } = harness();
        Object.defineProperty(document, "visibilityState", {
            configurable: true,
            get: () => "hidden",
        });
        document.dispatchEvent(new Event("visibilitychange"));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL * 2);
        await nextTick();
        expect(deck.index.value).toBe(0);
        Object.defineProperty(document, "visibilityState", {
            configurable: true,
            get: () => "visible",
        });
        document.dispatchEvent(new Event("visibilitychange"));
        await nextTick();
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(1);
        wrapper.unmount();
    });

    it("holds while less than half of the root is in view", async () => {
        let callback: IntersectionObserverCallback | null = null;
        const Original = globalThis.IntersectionObserver;
        globalThis.IntersectionObserver = class {
            constructor(cb: IntersectionObserverCallback) {
                callback = cb;
            }
            observe() {}
            unobserve() {}
            disconnect() {}
            takeRecords() {
                return [];
            }
        } as unknown as typeof IntersectionObserver;
        try {
            const { deck, wrapper } = harness();
            callback!(
                [{ intersectionRatio: 0.3 } as IntersectionObserverEntry],
                {} as IntersectionObserver,
            );
            await nextTick();
            vi.advanceTimersByTime(INTERVAL * 2);
            await nextTick();
            expect(deck.index.value).toBe(0);
            callback!(
                [{ intersectionRatio: 0.8 } as IntersectionObserverEntry],
                {} as IntersectionObserver,
            );
            await nextTick();
            vi.advanceTimersByTime(INTERVAL);
            await nextTick();
            expect(deck.index.value).toBe(1);
            wrapper.unmount();
        } finally {
            globalThis.IntersectionObserver = Original;
        }
    });

    it.each([
        ["a press on a dot or chevron", (el: HTMLElement) =>
            el.querySelector(".dot")!.dispatchEvent(new Event("pointerdown", { bubbles: true }))],
        ["a paging key", (el: HTMLElement) =>
            el.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }))],
        ["a sideways wheel", (el: HTMLElement) =>
            el.dispatchEvent(new WheelEvent("wheel", { deltaX: 40, deltaY: 2, bubbles: true }))],
    ])("latches off for the visit after %s", async (_name, act) => {
        const { deck, el, api, wrapper } = harness();
        act(el);
        await nextTick();
        expect(api().playing.value).toBe(false);
        vi.advanceTimersByTime(INTERVAL * 3);
        await nextTick();
        expect(deck.index.value).toBe(0);
        wrapper.unmount();
    });

    it("latches when the reader selects caption text", async () => {
        const { el, api, wrapper } = harness();
        const text = el.querySelector(".cap")!.firstChild!;
        const range = document.createRange();
        range.setStart(text, 0);
        range.setEnd(text, 7);
        const selection = document.getSelection()!;
        selection.removeAllRanges();
        selection.addRange(range);
        document.dispatchEvent(new Event("selectionchange"));
        await nextTick();
        expect(api().playing.value).toBe(false);
        selection.removeAllRanges();
        wrapper.unmount();
    });

    it("a vertical wheel is page scroll, not reading", async () => {
        const { el, api, wrapper } = harness();
        el.dispatchEvent(new WheelEvent("wheel", { deltaX: 0, deltaY: 60, bubbles: true }));
        await nextTick();
        expect(api().playing.value).toBe(true);
        wrapper.unmount();
    });

    it("the pause control's own press does not latch, and toggle pauses and resumes", async () => {
        const { deck, el, api, wrapper } = harness();
        el.querySelector(".toggle")!.dispatchEvent(new Event("pointerdown", { bubbles: true }));
        await nextTick();
        expect(api().playing.value).toBe(true);
        api().toggle();
        await nextTick();
        expect(api().playing.value).toBe(false);
        vi.advanceTimersByTime(INTERVAL * 2);
        await nextTick();
        expect(deck.index.value).toBe(0);
        api().toggle();
        await nextTick();
        expect(api().playing.value).toBe(true);
        vi.advanceTimersByTime(INTERVAL);
        await nextTick();
        expect(deck.index.value).toBe(1);
        wrapper.unmount();
    });

    it("never plays under reduced motion", async () => {
        setReduced(true);
        const { deck, api, wrapper } = harness();
        expect(api().playing.value).toBe(false);
        vi.advanceTimersByTime(INTERVAL * 2);
        await nextTick();
        expect(deck.index.value).toBe(0);
        wrapper.unmount();
    });

    it("leaves no timer behind on unmount", async () => {
        const { wrapper } = harness();
        expect(vi.getTimerCount()).toBe(1);
        wrapper.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });
});

describe("CarouselPlayToggle", () => {
    beforeEach(() => setReduced(false));

    it("names the action it takes and flips on press", async () => {
        const Fixture = defineComponent({
            components: { Carousel, CarouselContent, CarouselItem, CarouselPlayToggle },
            template: `
                <Carousel aria-label="Dashboards" :autoplay="7000">
                    <CarouselContent>
                        <CarouselItem :index="0">A</CarouselItem>
                        <CarouselItem :index="1">B</CarouselItem>
                        <CarouselItem :index="2">C</CarouselItem>
                    </CarouselContent>
                    <CarouselPlayToggle />
                </Carousel>`,
        });
        const wrapper = mount(Fixture, { attachTo: document.body });
        await nextTick();
        await nextTick();
        const button = wrapper.get('[data-slot="carousel-play-toggle"]');
        expect(button.attributes("aria-label")).toBe("Pause the slides");
        expect(button.attributes("aria-pressed")).toBeUndefined();
        expect(button.attributes(AUTOPLAY_TOGGLE_ATTR)).toBe("");
        await button.trigger("click");
        expect(button.attributes("aria-label")).toBe("Play the slides");
        await button.trigger("click");
        expect(button.attributes("aria-label")).toBe("Pause the slides");
        wrapper.unmount();
    });

    it("a carousel without autoplay offers nothing to play", async () => {
        const Fixture = defineComponent({
            components: { Carousel, CarouselContent, CarouselItem, CarouselPlayToggle },
            template: `
                <Carousel>
                    <CarouselContent>
                        <CarouselItem :index="0">A</CarouselItem>
                        <CarouselItem :index="1">B</CarouselItem>
                    </CarouselContent>
                    <CarouselPlayToggle />
                </Carousel>`,
        });
        const wrapper = mount(Fixture, { attachTo: document.body });
        await nextTick();
        const button = wrapper.get('[data-slot="carousel-play-toggle"]');
        expect(button.attributes("disabled")).toBeDefined();
        expect(button.attributes("aria-label")).toBe("Play the slides");
        wrapper.unmount();
    });
});

describe("Carousel v-model:active", () => {
    it("a write from outside moves the core: a sibling dot rail pages the strip", async () => {
        const active = ref(0);
        let deckIndex = () => -1;
        const Fixture = defineComponent({
            components: { Carousel, CarouselContent, CarouselItem },
            setup: () => ({ active, grab: (d: { index: { value: number } }) => (deckIndex = () => d.index.value) }),
            template: `
                <Carousel v-model:active="active" v-slot="{ deck }">
                    <span :data-grab="grab(deck)" />
                    <CarouselContent>
                        <CarouselItem :index="0">A</CarouselItem>
                        <CarouselItem :index="1">B</CarouselItem>
                        <CarouselItem :index="2">C</CarouselItem>
                    </CarouselContent>
                </Carousel>`,
        });
        const wrapper = mount(Fixture, { attachTo: document.body });
        await nextTick();
        active.value = 2;
        await nextTick();
        expect(deckIndex()).toBe(2);
        expect(wrapper.findAll('[data-slot="carousel-item"]')[2]!.attributes("data-state")).toBe("active");
        wrapper.unmount();
    });
});
