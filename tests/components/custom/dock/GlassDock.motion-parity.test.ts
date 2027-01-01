// What a dock says while it folds and opens: `isTransitioning` on its ref and `data-morphing`
// on its root are up from the change to the landing, whatever else ends on the way. The travel
// itself is the browser's (`Element.animate`, useDockGlass.ts); `travel.fixture.ts` plays it on
// the test's clock.
import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import GlassDock from "@glass/components/dock/GlassDock.vue";
import { playsAnimations, type Played } from "./travel.fixture";

/** Folded the dock is 52 wide, open 300, and 52 tall in both. */
const boxes = (el: Element) => {
    const root = el.closest(".glass-dock");
    if (!root) return { left: 0, top: 0, width: 1440, height: 900 };
    const width = root.classList.contains("collapsed") ? 52 : 300;
    return { left: 720 - width / 2, top: 800, width, height: 52 };
};
/** The width of the glass's outline in a frame of its travel: `path("M… ")`, its leftmost x to its rightmost. */
function outlineWidth(frame: Keyframe): number {
    const xs = [...String(frame.clipPath).matchAll(/(-?[\d.]+)[ ,](-?[\d.]+)/g)].map((m) => Number(m[1]));
    return Math.max(...xs) - Math.min(...xs);
}

describe("GlassDock isTransitioning", () => {
    let played: Played[];
    let restore: () => void;
    beforeEach(() => {
        vi.useFakeTimers();
        ({ played, restore } = playsAnimations(boxes));
    });
    afterEach(() => {
        restore();
        vi.useRealTimers();
        document.body.innerHTML = "";
    });

    async function dock() {
        const wrapper = mount(GlassDock, { attachTo: document.body, props: { collapse: "closed" } });
        // The dock reads where it stands in its first frame; a change before that lands at once.
        await vi.advanceTimersByTimeAsync(20);
        const vm = wrapper.vm as unknown as { expand(): void; collapse(): void; isTransitioning: boolean };
        const root = wrapper.get<HTMLElement>(".glass-dock").element;
        const turn = async (to: "expand" | "collapse") => {
            vm[to]();
            await wrapper.vm.$nextTick();
        };
        const glass = () => played.filter((p) => p.el.matches(".dock-glass") && !p.pseudo && "clipPath" in p.frames[0]!);
        return { wrapper, vm, root, turn, glass };
    }

    it("is up from the change to the landing, and a stray transitionend does not end it", async () => {
        const { wrapper, vm, root, turn } = await dock();
        await turn("expand");
        expect(vm.isTransitioning).toBe(true);
        expect(root.getAttribute("data-morphing")).toBe("");
        for (const name of ["box-shadow", "width"]) {
            const event = new Event("transitionend", { bubbles: true });
            Object.defineProperty(event, "propertyName", { value: name });
            root.dispatchEvent(event);
        }
        await vi.advanceTimersByTimeAsync(50);
        expect(vm.isTransitioning).toBe(true);
        await vi.advanceTimersByTimeAsync(3000);
        expect(vm.isTransitioning).toBe(false);
        expect(root.hasAttribute("data-morphing")).toBe(false);
        expect(root.classList).toContain("expanded");
        wrapper.unmount();
    });

    it("stays up across an open, a fold and an open, and comes down once", async () => {
        const { wrapper, vm, turn } = await dock();
        await turn("expand");
        await vi.advanceTimersByTimeAsync(48);
        await turn("collapse");
        await vi.advanceTimersByTimeAsync(48);
        await turn("expand");
        expect(vm.isTransitioning).toBe(true);
        await vi.advanceTimersByTimeAsync(3000);
        expect(vm.isTransitioning).toBe(false);
        wrapper.unmount();
    });

    it("turns round from where the glass is drawn", async () => {
        const { wrapper, turn, glass } = await dock();
        await turn("expand");
        const opening = glass().at(-1)!;
        expect(outlineWidth(opening.frames[0]!)).toBeCloseTo(52, 0);
        expect(outlineWidth(opening.frames.at(-1)!)).toBeCloseTo(300, 0);
        await vi.advanceTimersByTimeAsync(100);
        const due = opening.frames[Math.round((100 / opening.ms) * (opening.frames.length - 1))]!;
        await turn("collapse");
        const folding = glass().at(-1)!;
        expect(folding).not.toBe(opening);
        expect(opening.state).toBe("cancelled");
        const from = outlineWidth(folding.frames[0]!);
        expect(from).toBeGreaterThan(60);
        expect(from).toBeLessThan(299);
        // The nearest kept frame is up to half a sixtieth away: about 12 px at the spring's fastest.
        expect(Math.abs(from - outlineWidth(due))).toBeLessThan(13);
        expect(outlineWidth(folding.frames.at(-1)!)).toBeCloseTo(52, 0);
        wrapper.unmount();
    });

    it("lands at once when the reader asks for less motion on the way", async () => {
        const original = window.matchMedia;
        let reduced = false;
        const listeners = new Set<(event: MediaQueryListEvent) => void>();
        const media = {
            get matches() {
                return reduced;
            },
            media: "(prefers-reduced-motion: reduce)",
            addEventListener: (_: string, l: (event: MediaQueryListEvent) => void) => listeners.add(l),
            removeEventListener: (_: string, l: (event: MediaQueryListEvent) => void) => listeners.delete(l),
        } as unknown as MediaQueryList;
        Object.defineProperty(window, "matchMedia", { configurable: true, value: () => media });
        try {
            const { wrapper, vm, root, turn } = await dock();
            await turn("expand");
            await vi.advanceTimersByTimeAsync(32);
            expect(vm.isTransitioning).toBe(true);
            reduced = true;
            for (const l of listeners) l({ matches: true, media: media.media } as MediaQueryListEvent);
            await wrapper.vm.$nextTick();
            await vi.advanceTimersByTimeAsync(1);
            expect(vm.isTransitioning).toBe(false);
            expect(root.hasAttribute("data-morphing")).toBe(false);
            wrapper.unmount();
        } finally {
            Object.defineProperty(window, "matchMedia", { configurable: true, value: original });
        }
    });
});
