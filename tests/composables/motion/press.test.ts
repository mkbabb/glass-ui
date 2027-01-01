import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick, ref } from "vue";
import { useLiquidPress } from "@glass/composables/motion/spring/useLiquidPress";
import { mountComposable } from "../../utils/mountComposable";

describe("useLiquidPress", () => {
    beforeEach(() => vi.useFakeTimers());

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    async function settle(frames = 90): Promise<void> {
        for (let i = 0; i < frames; i++) await vi.advanceTimersByTimeAsync(16);
    }

    it("owns the pointer press and release lifecycle", async () => {
        const mounted = mountComposable(() =>
            useLiquidPress({ response: 0.2, dampingFraction: 1, squish: false }),
        );

        expect(mounted.result.armed.value).toBe(true);
        mounted.result.handlers.onPointerdown();
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);
        expect(mounted.result.pressStyle.value.scale).toBeDefined();

        mounted.result.handlers.onPointerup();
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        expect(mounted.result.pressStyle.value.scale).toBeUndefined();
        mounted.unmount();
    });

    function leave(target: Element, at: { x: number; y: number }, buttons: number): PointerEvent {
        const event = new MouseEvent("pointerleave", { clientX: at.x, clientY: at.y, buttons }) as PointerEvent;
        Object.defineProperty(event, "currentTarget", { value: target });
        return event;
    }

    it("holds a press through a pointerleave that keeps the pointer on the control", async () => {
        const host = document.createElement("button");
        document.body.append(host);
        host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 40, bottom: 40, x: 0, y: 0, width: 40, height: 40, toJSON: () => ({}) }) as DOMRect;
        const mounted = mountComposable(() => useLiquidPress({ response: 0.2, dampingFraction: 1, squish: false }));

        mounted.result.handlers.onPointerdown();
        // An opening overlay takes the page's pointer: the pointer is still on the control.
        // (WebKit's leave reads no button down.)
        mounted.result.handlers.onPointerleave(leave(host, { x: 20, y: 20 }, 0));
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);

        // The button comes up elsewhere: the press lets go.
        window.dispatchEvent(new Event("pointerup"));
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
        host.remove();
    });

    it("lets a held press go on its own pointer's release, not another's", async () => {
        const host = document.createElement("button");
        document.body.append(host);
        host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 40, bottom: 40, x: 0, y: 0, width: 40, height: 40, toJSON: () => ({}) }) as DOMRect;
        const mounted = mountComposable(() => useLiquidPress({ response: 0.2, dampingFraction: 1, squish: false }));
        const pointer = (type: string, pointerId: number): PointerEvent => {
            const event = new MouseEvent(type, { button: 0 }) as PointerEvent;
            Object.defineProperty(event, "pointerId", { value: pointerId });
            return event;
        };

        mounted.result.handlers.onPointerdown(pointer("pointerdown", 1));
        mounted.result.handlers.onPointerleave(leave(host, { x: 20, y: 20 }, 0));
        // A second finger lifts: the first finger's press stays down.
        window.dispatchEvent(pointer("pointerup", 2));
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);

        window.dispatchEvent(pointer("pointerup", 1));
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
        host.remove();
    });

    it("lets a press go when its pointer slides off the control", async () => {
        const host = document.createElement("button");
        document.body.append(host);
        host.getBoundingClientRect = () => ({ left: 0, top: 0, right: 40, bottom: 40, x: 0, y: 0, width: 40, height: 40, toJSON: () => ({}) }) as DOMRect;
        const mounted = mountComposable(() => useLiquidPress({ response: 0.2, dampingFraction: 1, squish: false }));

        mounted.result.handlers.onPointerdown();
        await settle(4);
        mounted.result.handlers.onPointerleave(leave(host, { x: 60, y: 20 }, 1));
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
        host.remove();
    });

    it("handles keyboard activation and releases on blur", async () => {
        const mounted = mountComposable(() =>
            useLiquidPress({ response: 0.2, dampingFraction: 1 }),
        );

        mounted.result.handlers.onKeydown(
            new KeyboardEvent("keydown", { key: "Enter" }),
        );
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);

        mounted.result.handlers.onBlur();
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
    });

    it("releases a held press when disabled", async () => {
        const disabled = ref(false);
        const mounted = mountComposable(() =>
            useLiquidPress({
                response: 0.2,
                dampingFraction: 1,
                disabled,
            }),
        );

        mounted.result.press();
        await settle();
        expect(mounted.result.value.value).toBeGreaterThan(0.95);

        disabled.value = true;
        await nextTick();
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);

        mounted.result.press();
        await settle();
        expect(mounted.result.value.value).toBeLessThan(0.05);
        mounted.unmount();
    });

    it("re-seats an interrupted release without a value jump", async () => {
        const mounted = mountComposable(() =>
            useLiquidPress({ response: 0.3, dampingFraction: 0.7 }),
        );

        mounted.result.press();
        await vi.advanceTimersByTimeAsync(64);
        mounted.result.release();
        await vi.advanceTimersByTimeAsync(32);
        const beforeReseat = mounted.result.value.value;
        mounted.result.press();
        const afterReseat = mounted.result.value.value;

        expect(afterReseat).toBeCloseTo(beforeReseat, 6);
        await settle(180);
        expect(mounted.result.value.value).toBeGreaterThan(0.95);
        mounted.unmount();
    });

    // B7c C3-5: the cap read at rest. Z0's /sci phone profile put 248 ms of load on
    // `effectiveCap`'s `getComputedStyle` read, once per pressable control after its
    // template ref bound. At rest the stretch is 1 whatever the cap, so no read is owed.
    it("reads no computed style and tracks no element while at rest", async () => {
        const host = ref<HTMLElement | null>(null);
        const spy = vi.spyOn(window, "getComputedStyle");
        const mounted = mountComposable(() =>
            useLiquidPress({ el: host, response: 0.2, dampingFraction: 1 }),
        );

        const restStyle = mounted.result.pressStyle.value;
        expect(restStyle.scale).toBeUndefined();

        // The template ref binds after the first render: the press style must not
        // invalidate (no second render) and must not read the element's style.
        const el = document.createElement("button");
        document.body.appendChild(el);
        host.value = el;
        await nextTick();
        expect(mounted.result.pressStyle.value).toBe(restStyle);
        expect(spy).not.toHaveBeenCalledWith(el);

        // A press reads the element as it begins (the weight its cap couples to, and the
        // scale it is drawn at) and never again while the spring moves.
        mounted.result.press();
        await settle(4);
        expect(mounted.result.pressStyle.value.scale).toBeDefined();
        const reads = spy.mock.calls.filter(([target]) => target === el).length;
        expect(reads).toBe(2);
        await settle(8);
        void mounted.result.pressStyle.value;
        expect(spy.mock.calls.filter(([target]) => target === el).length).toBe(reads);

        mounted.unmount();
        el.remove();
    });

    // A site's own `scale` on the pressed element: the press shrinks from it, with no
    // first frame back at 1.
    it("shrinks from the scale the element is drawn at as the press begins", async () => {
        const el = document.createElement("button");
        el.style.setProperty("scale", "1.05");
        document.body.appendChild(el);
        const mounted = mountComposable(() =>
            useLiquidPress({ el: ref(el), squish: false, response: 0.2, dampingFraction: 1 }),
        );
        const scaleOf = () => parseFloat(String(mounted.result.pressStyle.value.scale));

        mounted.result.press();
        await vi.advanceTimersByTimeAsync(16);
        expect(scaleOf()).toBeGreaterThan(1.04);
        await settle();
        expect(scaleOf()).toBeCloseTo(1.05 * 0.97, 3);
        mounted.unmount();
        el.remove();
    });

    // The `:root` tempo is one shared value within a synchronous run: a scene of
    // pressable controls mounting together reads it once at most.
    it("reads the root tempo once for a scene of presses", async () => {
        const spy = vi.spyOn(window, "getComputedStyle");
        const rootReads = () =>
            spy.mock.calls.filter(([el]) => el === document.documentElement).length;
        const mounted = Array.from({ length: 12 }, () =>
            mountComposable(() => useLiquidPress({ squish: false })),
        );
        expect(rootReads()).toBeLessThanOrEqual(1);

        // A later scene reads the cascade afresh, once.
        await Promise.resolve();
        const before = rootReads();
        const scene = Array.from({ length: 12 }, () =>
            mountComposable(() => useLiquidPress({ squish: false })),
        );
        expect(rootReads()).toBeLessThanOrEqual(before + 1);
        for (const m of scene) m.unmount();
        for (const m of mounted) m.unmount();
    });

    // The staleness path, on a fresh reader. happy-dom holds a MutationObserver's report
    // callback only through a `WeakRef`, so after a garbage collection its observers stop
    // hearing mutations: the same test on happy-dom's observer lost the change about one
    // run in six. The observer here is the platform's contract (records queue on a
    // mutation, `takeRecords` hands them over), so the reader's own logic is what runs.
    it("reads the root tempo again after <html> changes, even in the same task", async () => {
        const pending: MutationRecord[] = [];
        class RecordingObserver {
            observe(target: Node, init: MutationObserverInit): void {
                if (target !== document.documentElement || !init.attributes) return;
                const set = Element.prototype.setAttribute;
                vi.spyOn(document.documentElement, "setAttribute").mockImplementation(function (
                    this: Element,
                    name: string,
                    value: string,
                ) {
                    set.call(this, name, value);
                    pending.push({ type: "attributes", attributeName: name } as MutationRecord);
                });
            }
            takeRecords(): MutationRecord[] {
                return pending.splice(0);
            }
            disconnect(): void {}
        }
        vi.resetModules();
        vi.stubGlobal("MutationObserver", RecordingObserver);
        const { motionTempo } = await import("@glass/composables/motion/core/motionTempo");
        const spy = vi.spyOn(window, "getComputedStyle");
        const rootReads = () =>
            spy.mock.calls.filter(([el]) => el === document.documentElement).length;

        for (let i = 0; i < 12; i++) motionTempo();
        expect(rootReads()).toBe(1);

        document.documentElement.setAttribute("data-tempo-probe", "");
        motionTempo();
        expect(rootReads()).toBe(2);
        motionTempo();
        expect(rootReads()).toBe(2);

        vi.unstubAllGlobals();
        document.documentElement.removeAttribute("data-tempo-probe");
    });

    // The shared value lasts one synchronous run. A rule inserted into a sheet, a width
    // query or a stylesheet that loads later change no attribute; the next run reads the
    // cascade. It leaves no timer behind.
    it("reads the root tempo again in the next run, leaving no timer", async () => {
        vi.resetModules();
        const { motionTempo } = await import("@glass/composables/motion/core/motionTempo");
        const spy = vi.spyOn(window, "getComputedStyle");
        const rootReads = () =>
            spy.mock.calls.filter(([el]) => el === document.documentElement).length;

        for (let i = 0; i < 12; i++) motionTempo();
        expect(rootReads()).toBe(1);
        expect(vi.getTimerCount()).toBe(0);
        await Promise.resolve();
        for (let i = 0; i < 12; i++) motionTempo();
        expect(rootReads()).toBe(2);
    });
});
