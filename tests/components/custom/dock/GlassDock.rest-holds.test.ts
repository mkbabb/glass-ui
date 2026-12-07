import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref } from "vue";

import {
    useDockState,
    type UseDockStateReturn,
} from "@glass/components/dock/composables/useDockState";

// A dock whose last hold lets go while the pointer rests on it stays open: the idle
// window lapses into no fold, and the leave starts it again. A screen with no hovering
// pointer keeps the window as it was. happy-dom tracks no hover, so the root's `:hover`
// and the `(hover: hover)` query are set by hand.
const DELAY = 1000;
const GRACE = 800;
const mounted: Array<() => void> = [];

function mountDock(opts: { canHover: boolean; resting: boolean; press?: boolean }) {
    vi.spyOn(window, "matchMedia").mockImplementation(
        (q: string) => ({ matches: q === "(hover: hover)" && opts.canHover, media: q }) as MediaQueryList,
    );
    let handle!: UseDockStateReturn;
    let root!: HTMLElement;
    const Host = defineComponent({
        setup() {
            const rootEl = ref<HTMLElement | null>(null);
            handle = useDockState({
                rootEl,
                collapseDelay: DELAY,
                expandOn: opts.press ? "press" : "hover",
            });
            return () => h("div", { ref: rootEl });
        },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    root = wrapper.element as HTMLElement;
    const matches = root.matches.bind(root);
    Object.defineProperty(root, "matches", {
        value: (s: string) => (s === ":hover" ? opts.resting : matches(s)),
    });
    mounted.push(() => wrapper.unmount());
    return handle;
}

function openThenRelease(handle: UseDockStateReturn) {
    handle.expand();
    handle.keepOpen();
    handle.release();
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    for (const u of mounted.splice(0)) u();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("useDockState: a resting pointer holds the dock open", () => {
    it("folds nothing when the window lapses under a resting pointer; the leave folds it", () => {
        const opts = { canHover: true, resting: true };
        const handle = mountDock(opts);
        openThenRelease(handle);
        vi.advanceTimersByTime(GRACE + DELAY + 50);
        expect(handle.expanded.value).toBe(true);
        vi.advanceTimersByTime(10 * DELAY);
        expect(handle.expanded.value).toBe(true);

        opts.resting = false;
        handle.onMouseLeave();
        vi.advanceTimersByTime(DELAY - 50);
        expect(handle.expanded.value).toBe(true);
        vi.advanceTimersByTime(100);
        expect(handle.expanded.value).toBe(false);
    });

    it("folds after the window when the pointer is off the dock", () => {
        const handle = mountDock({ canHover: true, resting: false });
        openThenRelease(handle);
        vi.advanceTimersByTime(GRACE + DELAY + 50);
        expect(handle.expanded.value).toBe(false);
    });

    it("keeps the window on a press dock, which no leave would start again", () => {
        const handle = mountDock({ canHover: true, resting: true, press: true });
        openThenRelease(handle);
        vi.advanceTimersByTime(GRACE + DELAY + 50);
        expect(handle.expanded.value).toBe(false);
    });

    it("keeps the window on a screen with no hovering pointer, where a tap leaves :hover set", () => {
        const handle = mountDock({ canHover: false, resting: true });
        openThenRelease(handle);
        vi.advanceTimersByTime(GRACE + DELAY + 50);
        expect(handle.expanded.value).toBe(false);
    });
});
