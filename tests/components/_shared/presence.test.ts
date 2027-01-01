// How a Dialog and a Sheet are present: the entrance rides a spring from where the surface
// stands, the exit a tween, and the surface leaves the page when its own exit has run.

import { defineComponent, h, nextTick, ref } from "vue";
import { mount as vueMount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePresence, type Presence } from "@glass/components/_shared/overlay/presence";
import * as useSpringModule from "@glass/composables/motion/spring/useSpring";
import * as exitClockModule from "@glass/composables/motion/spring/exitClock";
import { springPreset } from "@glass/composables/motion/spring/springPresets";

function mountHost(opts: {
    initialOpen?: boolean;
}) {
    const open = ref(opts.initialOpen ?? true);
    const captured: { value: Presence | null } = { value: null };

    const Host = defineComponent({
        setup() {
            const sm = usePresence({
                open,
                preset: "bloom",
            });
            captured.value = sm;
            return () => h("div", {
                "data-test": "host",
                style: "height: 400px",
            });
        },
    });

    const wrapper = vueMount(Host, { attachTo: document.body });
    if (!captured.value) throw new Error("usePresence did not capture");
    return { wrapper, open, sm: captured.value };
}

function stubHostElement(el: HTMLElement, height = 400): void {
    el.getBoundingClientRect = () => ({
        height, width: 200, top: 0, bottom: height, left: 0, right: 200, x: 0, y: 0, toJSON: () => ({}),
    }) as DOMRect;
    el.setPointerCapture = () => {};
    el.releasePointerCapture = () => {};
    el.hasPointerCapture = () => true;
}

describe("usePresence", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("seats position at 1 (off-screen) before the entrance arms", () => {
        const { sm, wrapper } = mountHost({ initialOpen: true });
        // Before nextTick, the onMounted callback hasn't fired the target=0.
        expect(sm.position.value).toBe(1);
        wrapper.unmount();
    });

    it("drives position from 1 toward 0 once mounted with open=true", async () => {
        const { sm, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        await nextTick();
        // Run a number of frames; the spring should integrate toward 0.
        for (let i = 0; i < 60; i++) {
            await vi.advanceTimersByTimeAsync(16);
        }
        expect(sm.position.value).toBeLessThan(0.1);
        wrapper.unmount();
    });

    it("flips open → false drives position back to 1", async () => {
        const { sm, open, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) {
            await vi.advanceTimersByTimeAsync(16);
        }
        expect(sm.position.value).toBeLessThan(0.05);
        open.value = false;
        await nextTick();
        for (let i = 0; i < 80; i++) {
            await vi.advanceTimersByTimeAsync(16);
        }
        expect(sm.position.value).toBeGreaterThan(0.95);
        wrapper.unmount();
    });
});

// The `present` mount-hold. The spring, not a
// keyframe, owns unmount timing: `present` stays true through the exit and releases
// only once the dismiss-spring settles at the endpoint while the host is closed.
describe("usePresence — present mount-hold (SHEET-INTERRUPTIBLE-MOTION)", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("is present from the first frame when mounted open", () => {
        const { sm, wrapper } = mountHost({ initialOpen: true });
        expect(sm.present.value).toBe(true);
        wrapper.unmount();
    });

    it("holds present through the exit, then releases once the dismiss-spring settles", async () => {
        const { sm, open, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.present.value).toBe(true);

        open.value = false;
        await nextTick();
        // Mid-exit: still mounted while the spring rides toward the dismissed endpoint.
        await vi.advanceTimersByTimeAsync(16);
        expect(sm.present.value).toBe(true);
        expect(sm.position.value).toBeLessThan(0.95);

        for (let i = 0; i < 160; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBeGreaterThan(0.95);
        expect(sm.present.value).toBe(false);
        wrapper.unmount();
    });

    // U/B7b M1 repair round 1 (O-11, O-19): the hold ends when the surface reaches its dismissed
    // edge, not when the underdamped tail's velocity falls under 1e-3 units/s. Held to the tail, a
    // closed phone sheet kept its scrim mounted and the body scroll-locked for 1.5–1.9 s after it had
    // left the screen (served /bead, 16 of 16 closes), so the page ate the reader's next scroll or tap.
    it("releases present on the frame the exit reaches its dismissed edge, not after the velocity tail", async () => {
        const { sm, open, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        open.value = false;
        await nextTick();
        let edgeFrame = -1;
        let releaseFrame = -1;
        for (let i = 0; i < 400 && releaseFrame < 0; i++) {
            await vi.advanceTimersByTimeAsync(16);
            if (edgeFrame < 0 && sm.position.value >= 1 - 1e-3) edgeFrame = i;
            if (!sm.present.value) releaseFrame = i;
        }
        expect(edgeFrame).toBeGreaterThanOrEqual(0);
        expect(releaseFrame).toBeGreaterThanOrEqual(0);
        expect(releaseFrame - edgeFrame).toBeLessThanOrEqual(1);
        wrapper.unmount();
    });

    it("re-open before the exit settles keeps present true throughout (never unmounts mid-exit)", async () => {
        const { sm, open, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);

        open.value = false;
        await nextTick();
        for (let i = 0; i < 4; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.present.value).toBe(true);

        open.value = true; // re-open mid-exit, before the dismiss-spring settled
        await nextTick();
        for (let i = 0; i < 8; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.present.value).toBe(true);
        wrapper.unmount();
    });

    it("entrance interrupt: reversing open→false mid-flight continues from the current position — no snap to either endpoint (the FAIL-1 trace)", async () => {
        const { sm, open, wrapper } = mountHost({
            initialOpen: true,
        });
        await nextTick();
        // A few frames into the entrance (position 1 → 0): strictly mid-flight, with
        // velocity still carrying toward the mounted endpoint.
        for (let i = 0; i < 4; i++) await vi.advanceTimersByTimeAsync(16);
        const mid = sm.position.value;
        expect(mid).toBeGreaterThan(0);
        expect(mid).toBeLessThan(1);
        expect(sm.present.value).toBe(true);

        // Interrupt: reverse open → false while the entrance is still integrating.
        open.value = false;
        await nextTick();
        await vi.advanceTimersByTimeAsync(16);
        const afterInterrupt = sm.position.value;

        // Continuity: one frame after the reverse the position is a small spring step
        // from `mid` (measured ~0.07), NOT the tx=341→2 snap — a jump to fully-open (0)
        // would displace by |mid|, a jump to gone (1) by |1−mid|; this bound excludes
        // both. Preserved velocity carries it slightly FURTHER open for a frame first.
        expect(Math.abs(afterInterrupt - mid)).toBeLessThan(0.15);
        expect(afterInterrupt).toBeGreaterThan(0);
        expect(afterInterrupt).toBeLessThan(1);
        // present holds through the exit (the spring, not a keyframe, owns unmount).
        expect(sm.present.value).toBe(true);

        // It then rides on to the dismissed endpoint and releases present — the reverse
        // resolves to gone, not back to open.
        for (let i = 0; i < 200; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBeGreaterThan(0.95);
        expect(sm.present.value).toBe(false);
        wrapper.unmount();
    });

    it("PRM: close snaps position to 1 in-place AND releases present (the settle condition still fires with no isSettled edge)", async () => {
        const mql: MediaQueryList = {
            matches: true,
            media: "(prefers-reduced-motion: reduce)",
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
            dispatchEvent: vi.fn(() => true),
        };
        vi.stubGlobal("matchMedia", vi.fn(() => mql));
        Object.defineProperty(window, "matchMedia", {
            configurable: true,
            writable: true,
            value: vi.fn(() => mql),
        });

        const { sm, open, wrapper } = mountHost({
            initialOpen: true,
        });
        await nextTick();
        await nextTick();
        expect(sm.position.value).toBe(0);
        expect(sm.present.value).toBe(true);

        open.value = false;
        await nextTick();
        await nextTick();
        expect(sm.position.value).toBe(1);
        expect(sm.present.value).toBe(false);
        wrapper.unmount();
    });
});

describe("usePresence — the row is read at each open", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("rides the row its preset getter names at the open, from where the surface stands", async () => {
        const spy = vi.spyOn(useSpringModule, "useSpring");
        const row = ref<"present" | "bloom">("present");
        const open = ref(false);
        const Host = defineComponent({
            setup() {
                usePresence({ open, preset: () => row.value });
                return () => h("div");
            },
        });
        const wrapper = vueMount(Host, { attachTo: document.body });
        const present = springPreset("present");
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy.mock.calls[0][1]).toMatchObject({
            response: present.response,
            dampingFraction: present.dampingFraction,
            initial: 1,
        });

        row.value = "bloom";
        open.value = true;
        await nextTick();
        const bloom = springPreset("bloom");
        expect(spy).toHaveBeenCalledTimes(2);
        expect(spy.mock.calls[1][1]).toMatchObject({
            response: bloom.response,
            dampingFraction: bloom.dampingFraction,
            initial: 1,
        });

        // The same row at the next open builds nothing.
        open.value = false;
        await nextTick();
        open.value = true;
        await nextTick();
        expect(spy).toHaveBeenCalledTimes(2);
        wrapper.unmount();
    });

    it("rides bloom when no row is named, an entrance that never passes its rest", () => {
        const spy = vi.spyOn(useSpringModule, "useSpring");
        const Host = defineComponent({
            setup() {
                usePresence({ open: ref(false) });
                return () => h("div");
            },
        });
        const wrapper = vueMount(Host, { attachTo: document.body });
        const bloom = springPreset("bloom");
        expect(spy.mock.calls[0][1]).toMatchObject({
            response: bloom.response,
            dampingFraction: bloom.dampingFraction,
        });
        wrapper.unmount();
    });
});
