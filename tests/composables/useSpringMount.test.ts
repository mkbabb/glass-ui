// UseSpringMount composable: spring-driven mount + drag-dismiss state.
//
// Validates the load-bearing pieces of the iOS Spring-Dialog/Sheet primitive:
// (a) `open` flips drive target 0↔1, (b) pointer drag re-seats target by
// pointer-y delta, (c) release above threshold fires `onDismiss` on settle,
// (d) release below threshold bounces back to 0, (e) mid-flight pointer
// re-target preserves spring continuity (no position jump on release —
// SpringProgress), (f) PRM bracket snaps to target without animating.

import { defineComponent, h, nextTick, ref } from "vue";
import { mount as vueMount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSpringMount, type SpringMountRef } from "@glass/composables/motion";
import * as useSpringModule from "@glass/composables/motion/spring/useSpring";
import * as exitClockModule from "@glass/composables/motion/spring/exitClock";
import { springPreset } from "@glass/composables/motion/spring/springPresets";

function mountHost(opts: {
    initialOpen?: boolean;
    dismissThreshold?: number;
    onDismiss?: () => void;
    respectReducedMotion?: boolean;
}) {
    const open = ref(opts.initialOpen ?? true);
    const captured: { value: SpringMountRef | null } = { value: null };

    const Host = defineComponent({
        setup() {
            const sm = useSpringMount({
                open,
                preset: "panel",
                dismissThreshold: opts.dismissThreshold,
                onDismiss: opts.onDismiss,
                respectReducedMotion: opts.respectReducedMotion,
            });
            captured.value = sm;
            return () => h("div", {
                "data-test": "host",
                style: "height: 400px",
            });
        },
    });

    const wrapper = vueMount(Host, { attachTo: document.body });
    if (!captured.value) throw new Error("useSpringMount did not capture");
    return { wrapper, open, sm: captured.value };
}

function makePointer(type: string, opts: { pointerId: number; clientY: number; button?: number; target: HTMLElement }): PointerEvent {
    const ev = new PointerEvent(type, {
        pointerId: opts.pointerId,
        button: opts.button ?? 0,
        clientY: opts.clientY,
        clientX: 0,
        bubbles: true,
    });
    // currentTarget is normally only set during real dispatch; the handlers
    // read it to find the host element. Stub it directly.
    Object.defineProperty(ev, "currentTarget", { value: opts.target, configurable: true });
    return ev;
}

function stubHostElement(el: HTMLElement, height = 400): void {
    el.getBoundingClientRect = () => ({
        height, width: 200, top: 0, bottom: height, left: 0, right: 200, x: 0, y: 0, toJSON: () => ({}),
    }) as DOMRect;
    el.setPointerCapture = () => {};
    el.releasePointerCapture = () => {};
    el.hasPointerCapture = () => true;
}

describe("useSpringMount", () => {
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

    it("pointer drag re-seats target by delta / sheet height", async () => {
        const { sm, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        const host = wrapper.element as HTMLElement;
        stubHostElement(host, 400);

        sm.dragHandlers.onPointerdown(makePointer("pointerdown", { pointerId: 1, clientY: 100, target: host }));
        expect(sm.isDragging.value).toBe(true);

        // Move down 80px → target ~ 80/400 = 0.2.
        sm.dragHandlers.onPointermove(makePointer("pointermove", { pointerId: 1, clientY: 180, target: host }));
        for (let i = 0; i < 30; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBeGreaterThan(0.1);
        expect(sm.position.value).toBeLessThan(0.3);
        wrapper.unmount();
    });

    it("releases above threshold fires onDismiss after settle (drag-dismiss path)", async () => {
        const onDismiss = vi.fn();
        const { sm, wrapper } = mountHost({ initialOpen: true, dismissThreshold: 0.3, onDismiss });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        const host = wrapper.element as HTMLElement;
        stubHostElement(host, 400);

        sm.dragHandlers.onPointerdown(makePointer("pointerdown", { pointerId: 1, clientY: 50, target: host }));
        // Drag down 200px → target 0.5, above the 0.3 threshold.
        sm.dragHandlers.onPointermove(makePointer("pointermove", { pointerId: 1, clientY: 250, target: host }));
        sm.dragHandlers.onPointerup(makePointer("pointerup", { pointerId: 1, clientY: 250, target: host }));

        // Spring settles to 1 → onDismiss fires.
        for (let i = 0; i < 120; i++) await vi.advanceTimersByTimeAsync(16);
        expect(onDismiss).toHaveBeenCalledTimes(1);
        expect(sm.position.value).toBeGreaterThan(0.95);
        wrapper.unmount();
    });

    it("releases below threshold bounces back to 0 (no dismiss)", async () => {
        const onDismiss = vi.fn();
        const { sm, wrapper } = mountHost({ initialOpen: true, dismissThreshold: 0.3, onDismiss });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        const host = wrapper.element as HTMLElement;
        stubHostElement(host, 400);

        sm.dragHandlers.onPointerdown(makePointer("pointerdown", { pointerId: 1, clientY: 50, target: host }));
        // Drag down 60px → target 0.15, below 0.3 threshold.
        sm.dragHandlers.onPointermove(makePointer("pointermove", { pointerId: 1, clientY: 110, target: host }));
        sm.dragHandlers.onPointerup(makePointer("pointerup", { pointerId: 1, clientY: 110, target: host }));

        for (let i = 0; i < 120; i++) await vi.advanceTimersByTimeAsync(16);
        expect(onDismiss).not.toHaveBeenCalled();
        expect(sm.position.value).toBeLessThan(0.05);
        wrapper.unmount();
    });

    it("mid-flight pointer re-target preserves spring continuity (no position jump on release)", async () => {
        const { sm, wrapper } = mountHost({ initialOpen: true });
        await nextTick();
        for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(16);
        const host = wrapper.element as HTMLElement;
        stubHostElement(host, 400);

        // Drag halfway down (0.5).
        sm.dragHandlers.onPointerdown(makePointer("pointerdown", { pointerId: 1, clientY: 0, target: host }));
        sm.dragHandlers.onPointermove(makePointer("pointermove", { pointerId: 1, clientY: 200, target: host }));

        // Let the spring catch up partially.
        for (let i = 0; i < 8; i++) await vi.advanceTimersByTimeAsync(16);
        const positionBefore = sm.position.value;
        // Release below threshold — spring re-targets to 0 from current position.
        // The hallmark of continuity: the position immediately after release
        // is essentially unchanged from before; only the target shifts.
        sm.dragHandlers.onPointerup(makePointer("pointerup", { pointerId: 1, clientY: 50, target: host }));
        await vi.advanceTimersByTimeAsync(16);
        const positionAfter = sm.position.value;
        // The continuity guarantee: no discontinuous jump (no spurious snap
        // to 0 or 1 on release — the spring keeps integrating from where it was).
        expect(Number.isFinite(positionBefore)).toBe(true);
        expect(Number.isFinite(positionAfter)).toBe(true);
        expect(Math.abs(positionAfter - positionBefore)).toBeLessThan(0.1);
        wrapper.unmount();
    });

    it("honours prefers-reduced-motion by snapping past entrance/drag without animation", async () => {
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

        const { sm, wrapper } = mountHost({ initialOpen: true, respectReducedMotion: true });
        await nextTick();
        await nextTick();
        // PRM fast-path: the entrance snaps to 0 immediately, no rAF needed.
        expect(sm.position.value).toBe(0);
        wrapper.unmount();
    });
});

// The `present` mount-hold. The spring, not a
// keyframe, owns unmount timing: `present` stays true through the exit and releases
// only once the dismiss-spring settles at the endpoint while the host is closed.
describe("useSpringMount — present mount-hold (SHEET-INTERRUPTIBLE-MOTION)", () => {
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

    it("holds present through the exit, then releases once the dismiss-spring settles — independent of pendingDismiss (no drag)", async () => {
        const onDismiss = vi.fn();
        const { sm, open, wrapper } = mountHost({ initialOpen: true, onDismiss });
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
        // No drag ever armed pendingDismiss, so onDismiss never fired — the present
        // release is a distinct branch from the drag-dismiss settle.
        expect(onDismiss).not.toHaveBeenCalled();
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
            respectReducedMotion: false,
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
            respectReducedMotion: true,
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

describe("useSpringMount — the row is read at each open", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("rides the row its preset getter names at the open, from where the surface stands", async () => {
        const spy = vi.spyOn(useSpringModule, "useSpring");
        const row = ref<"present" | "panel">("present");
        const open = ref(false);
        const Host = defineComponent({
            setup() {
                useSpringMount({ open, preset: () => row.value });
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

        row.value = "panel";
        open.value = true;
        await nextTick();
        const panel = springPreset("panel");
        expect(spy).toHaveBeenCalledTimes(2);
        expect(spy.mock.calls[1][1]).toMatchObject({
            response: panel.response,
            dampingFraction: panel.dampingFraction,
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
                useSpringMount({ open: ref(false) });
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

describe("useSpringMount — a held open", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("waits at the dismissed end while held, and enters from there once the hold lets go", async () => {
        const open = ref(false);
        const hold = ref(true);
        const captured: { value: SpringMountRef | null } = { value: null };
        const Host = defineComponent({
            setup() {
                captured.value = useSpringMount({ open, preset: "panel", hold: () => hold.value });
                return () => h("div");
            },
        });
        const wrapper = vueMount(Host, { attachTo: document.body });
        const sm = captured.value!;
        open.value = true;
        await nextTick();
        expect(sm.present.value).toBe(true);
        for (let i = 0; i < 30; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBe(1);

        hold.value = false;
        await nextTick();
        await vi.advanceTimersByTimeAsync(16);
        const first = sm.position.value;
        expect(first).toBeLessThan(1);
        expect(first).toBeGreaterThan(0.8);
        for (let i = 0; i < 90; i++) await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBeLessThan(0.01);
        wrapper.unmount();
    });

    it("lets a held open go when it closes before the hold does, never leaving the dismissed end", async () => {
        const open = ref(false);
        const hold = ref(true);
        const captured: { value: SpringMountRef | null } = { value: null };
        const Host = defineComponent({
            setup() {
                captured.value = useSpringMount({ open, preset: "panel", hold: () => hold.value });
                return () => h("div");
            },
        });
        const wrapper = vueMount(Host, { attachTo: document.body });
        const sm = captured.value!;
        open.value = true;
        await nextTick();
        for (let i = 0; i < 10; i++) await vi.advanceTimersByTimeAsync(16);
        open.value = false;
        await nextTick();
        const seen: number[] = [];
        for (let i = 0; i < 60; i++) {
            await vi.advanceTimersByTimeAsync(16);
            seen.push(sm.position.value);
        }
        expect(Math.min(...seen)).toBe(1);
        expect(sm.present.value).toBe(false);
        // The hold letting go after the close starts nothing.
        hold.value = false;
        await nextTick();
        await vi.advanceTimersByTimeAsync(16);
        expect(sm.position.value).toBe(1);
        expect(sm.present.value).toBe(false);
        wrapper.unmount();
    });
});

describe("useSpringMount — a held open's lead", () => {
    // Frames run by hand at 30 Hz on a clock that advances, and the row's exit clock is 250 ms
    // on a linear curve, so each frame moves a clock by 2/15.
    let now = 1000;
    let queue = new Map<number, FrameRequestCallback>();
    let id = 0;
    const frame = async () => {
        now += 1000 / 30;
        const run = [...queue.values()];
        queue = new Map();
        for (const cb of run) cb(now);
        await nextTick();
    };
    beforeEach(() => {
        now = 1000;
        queue = new Map();
        vi.spyOn(performance, "now").mockImplementation(() => now);
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            queue.set(++id, cb);
            return id;
        });
        vi.stubGlobal("cancelAnimationFrame", (n: number) => queue.delete(n));
        vi.spyOn(exitClockModule, "readExitClock").mockReturnValue({ ms: 250, ease: (k) => k });
    });
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    function held() {
        const open = ref(false);
        const hold = ref(true);
        const captured: { value: SpringMountRef | null } = { value: null };
        const Host = defineComponent({
            setup() {
                captured.value = useSpringMount({ open, preset: "panel", hold: () => hold.value });
                return () => h("div");
            },
        });
        const wrapper = vueMount(Host, { attachTo: document.body });
        return { wrapper, open, hold, sm: captured.value! };
    }

    it("comes in while the open is held, keeps coming in on its own clock when the hold lets go, and goes to the surface once the surface passes it", async () => {
        const { wrapper, open, hold, sm } = held();
        open.value = true;
        await nextTick();
        const waiting: number[] = [];
        for (let i = 0; i < 3; i++) {
            await frame();
            waiting.push(sm.lead.value);
            expect(sm.position.value).toBe(1);
        }
        expect(waiting[0]).toBeCloseTo(13 / 15, 6);
        expect(waiting[2]).toBeCloseTo(0.6, 6);

        hold.value = false;
        await nextTick();
        let handed = false;
        let last = sm.lead.value;
        for (let n = 4; n < 64; n++) {
            await frame();
            const p = sm.position.value;
            // The lead's own clock runs on through the release: it is n frames in.
            const own = Math.max(0, 1 - (2 * n) / 15);
            handed ||= p <= own;
            // Never behind the surface, and never ahead of its own clock: no frame cuts.
            expect(sm.lead.value).toBeCloseTo(handed ? p : Math.min(own, p), 9);
            // Until the surface takes it back it moves on every frame it has room to: it
            // never stops in mid-fade.
            if (!handed && own > 0) expect(sm.lead.value).toBeLessThan(last);
            last = sm.lead.value;
        }
        expect(handed).toBe(true);
        expect(sm.lead.value).toBe(sm.position.value);
        expect(sm.lead.value).toBeLessThan(0.01);
        wrapper.unmount();
    });

    it("leaves with the surface on one exit clock when the open closes while held", async () => {
        const { wrapper, open, sm } = held();
        open.value = true;
        await nextTick();
        for (let i = 0; i < 6; i++) await frame();
        expect(sm.lead.value).toBeCloseTo(0.2, 6);

        open.value = false;
        await nextTick();
        const seen: number[] = [sm.lead.value];
        let landed = -1;
        for (let i = 0; i < 20 && landed < 0; i++) {
            await frame();
            seen.push(sm.lead.value);
            expect(sm.position.value).toBe(1);
            if (!sm.present.value) landed = i;
        }
        for (let i = 1; i < seen.length; i++) expect(seen[i]).toBeGreaterThanOrEqual(seen[i - 1]);
        // 250 ms at 30 Hz is eight frames: the lead reaches the dismissed end on the eighth,
        // and the surface lets go when the exit clock ends, with the lead there.
        expect(seen.indexOf(1)).toBe(8);
        expect(landed).toBeGreaterThanOrEqual(7);
        expect(seen.at(-1)).toBe(1);
        wrapper.unmount();
    });

    it.each([
        ["", false],
        [" under reduced motion", true],
    ])(
        "comes in again on its own clock from where it stands when the open comes back before a close that carried it ends%s",
        async (_, reduced) => {
            if (reduced) {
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
            }
            const { wrapper, open, hold, sm } = held();
            open.value = true;
            await nextTick();
            for (let i = 0; i < 3; i++) await frame();
            hold.value = false;
            await nextTick();
            await frame();
            // The lead is still ahead of the surface, so the close carries the two on the exit's
            // clock; the open comes back two frames into it.
            expect(sm.lead.value).toBeLessThan(sm.position.value - 0.2);
            open.value = false;
            await nextTick();
            for (let i = 0; i < 2; i++) await frame();
            const from = sm.lead.value;
            expect(from).toBeGreaterThan(0.5);
            expect(from).toBeLessThan(sm.position.value - 0.2);

            open.value = true;
            await nextTick();
            let handed = false;
            let last = from;
            for (let n = 1; n < 64; n++) {
                await frame();
                const p = sm.position.value;
                // The lead's own clock again, from where it stood: n frames in.
                const own = Math.max(0, from * (1 - (2 * n) / 15));
                handed ||= p <= own;
                expect(sm.lead.value).toBeCloseTo(handed ? p : Math.min(own, p), 9);
                // It never stops in mid-fade until the surface takes it back.
                if (!handed && own > 0) expect(sm.lead.value).toBeLessThan(last);
                last = sm.lead.value;
            }
            expect(handed).toBe(true);
            expect(sm.lead.value).toBe(sm.position.value);
            expect(sm.lead.value).toBeLessThan(0.01);
            wrapper.unmount();
        },
    );

    it("waits again when the hold comes back while open, with the lead where it stands", async () => {
        const { wrapper, open, hold, sm } = held();
        hold.value = false;
        open.value = true;
        await nextTick();
        for (let i = 0; i < 90; i++) await frame();
        expect(sm.position.value).toBeLessThan(0.01);

        hold.value = true;
        await nextTick();
        expect(sm.position.value).toBe(1);
        for (let i = 0; i < 5; i++) {
            await frame();
            expect(sm.position.value).toBe(1);
            expect(sm.lead.value).toBeLessThan(0.01);
        }

        hold.value = false;
        await nextTick();
        await frame();
        const first = sm.position.value;
        expect(first).toBeLessThan(1);
        expect(first).toBeGreaterThan(0.8);
        expect(sm.lead.value).toBeLessThan(0.01);
        wrapper.unmount();
    });
});
