import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDeck, useDeckSnap } from "@glass/components/deck";

/* The snap arm's two settle laws (U/HERO, WebKit 2287 misregistration):
   - the continuous channel rests at velocity 0 once the strip stops, so the
     interior lag cannot hold a member's content off its seat;
   - a programmatic page turn jumps to the member's exact offset and lets the
     members travel on the glass dock spring, instead of the engine's smooth scroll. */

const PITCH = 400;

function harness() {
    const deck = useDeck(4);
    const strip = ref<HTMLElement | null>(null);
    const Host = defineComponent({
        setup() {
            useDeckSnap({ strip, deck });
            return { strip };
        },
        template: `<div ref="strip"><div /><div /><div /><div /></div>`,
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { deck, wrapper };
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

let calls: ScrollToOptions[] = [];

beforeEach(() => {
    vi.useFakeTimers();
    calls = [];
    // jsdom has no layout: give each member a pitch and the strip a scroll position.
    Object.defineProperty(HTMLElement.prototype, "offsetLeft", {
        configurable: true,
        get(this: HTMLElement) {
            const parent = this.parentElement;
            return parent ? Array.from(parent.children).indexOf(this) * PITCH : 0;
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
    document.body.innerHTML = "";
});

describe("useDeckSnap — a programmatic turn", () => {
    it("jumps to the member's exact offset, never a smooth scroll", async () => {
        setReduced(false);
        const { deck } = harness();
        deck.go(2);
        await nextTick();
        const last = calls.at(-1)!;
        expect(last.left).toBe(2 * PITCH);
        expect(last.behavior).toBe("instant");
    });

    it("travels the members on the dock spring from the distance they jumped", async () => {
        setReduced(false);
        const { deck, wrapper } = harness();
        deck.go(1);
        await nextTick();
        const member = wrapper.element.children[0] as HTMLElement;
        expect(member.style.transition).toContain("translate var(--spring-dock-duration) var(--spring-dock)");
        // The members are released toward their seat (translate 0) on the spring.
        expect(member.style.translate).toBe("0px 0");
    });

    it("jumps with no travel under reduced motion", async () => {
        setReduced(true);
        const { deck, wrapper } = harness();
        deck.go(3);
        await nextTick();
        const member = wrapper.element.children[0] as HTMLElement;
        expect(calls.at(-1)!.left).toBe(3 * PITCH);
        expect(member.style.translate ?? "").toBe("");
        expect(member.style.transition ?? "").toBe("");
    });
});

describe("useDeckSnap — the strip at rest", () => {
    it("feeds a zero velocity once the scroll stops, so no lag holds", async () => {
        setReduced(false);
        const { deck, wrapper } = harness();
        const el = wrapper.element as HTMLElement;
        // A reader's swipe: two scroll frames 16 ms apart, the last with real velocity.
        vi.advanceTimersByTime(1000);
        el.scrollLeft = 300;
        el.dispatchEvent(new Event("scroll"));
        vi.advanceTimersByTime(16);
        el.scrollLeft = 390;
        el.dispatchEvent(new Event("scroll"));
        expect(Math.abs(deck.velocity.value)).toBeGreaterThan(0);
        // The idle floor (an engine with no `scrollend`).
        vi.advanceTimersByTime(200);
        expect(deck.velocity.value).toBe(0);
        // And `scrollend`, where it fires.
        el.scrollLeft = 400;
        el.dispatchEvent(new Event("scroll"));
        el.dispatchEvent(new Event("scrollend"));
        expect(deck.velocity.value).toBe(0);
        expect(deck.position.value).toBeCloseTo(1, 5);
    });
});
