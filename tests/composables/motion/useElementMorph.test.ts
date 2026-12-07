import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { effectScope, ref, type EffectScope } from "vue";
import { useElementMorph } from "@glass/composables/motion/morph/useElementMorph";

// jsdom resolves no `var()`, so the row's exit clock is given here: 200 ms, linear.
vi.mock("@glass/composables/motion/spring/exitClock", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@glass/composables/motion/spring/exitClock")>()),
    readExitClock: () => ({ ms: 200, ease: (k: number) => k }),
}));

function installManualRAF() {
    let nextId = 1;
    const callbacks = new Map<number, FrameRequestCallback>();
    const request = vi.fn((callback: FrameRequestCallback) => {
        const id = nextId++;
        callbacks.set(id, callback);
        return id;
    });
    const cancel = vi.fn((id: number) => callbacks.delete(id));

    vi.stubGlobal("requestAnimationFrame", request);
    vi.stubGlobal("cancelAnimationFrame", cancel);

    return {
        callbacks,
        request,
        cancel,
        flushNext(now: number) {
            const [id, callback] = callbacks.entries().next().value ?? [];
            if (id === undefined || !callback) return;
            callbacks.delete(id);
            callback(now);
        },
    };
}

function stubRect(el: HTMLElement, rect: Partial<DOMRect>): void {
    el.getBoundingClientRect = () =>
        ({
            x: 0,
            y: 0,
            width: 100,
            height: 100,
            top: 0,
            left: 0,
            right: 100,
            bottom: 100,
            toJSON: () => ({}),
            ...rect,
        }) as DOMRect;
}

async function flushPromises(): Promise<void> {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
}

describe("useElementMorph", () => {
    let scope: EffectScope;

    beforeEach(() => {
        scope = effectScope();
    });

    afterEach(() => {
        scope.stop();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("stops the old managed playback before a replacement becomes the writer", async () => {
        const raf = installManualRAF();
        const surface = document.createElement("div");
        const target = document.createElement("div");
        stubRect(surface, { x: 20, y: 20, width: 200, height: 120 });
        stubRect(target, { x: 300, y: 80, width: 40, height: 40 });

        const onSettled = vi.fn();
        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: ref(target),
            destination: "self",
            respectReducedMotion: false,
            onSettled,
        }))!;

        morph.play();
        const firstFrame = raf.request.mock.results[0]?.value as number;
        morph.play();

        expect(raf.cancel).toHaveBeenCalledWith(firstFrame);
        expect(raf.callbacks.size).toBe(1);

        await flushPromises();
        expect(morph.playing.value).toBe(true);
        expect(surface.style.transitionProperty).toBe("none");
        expect(onSettled).not.toHaveBeenCalled();

        morph.cancel();
        expect(raf.callbacks.size).toBe(0);
        expect(surface.style.transitionProperty).toBe("");
        expect(surface.style.transform).toBe("");
        await flushPromises();
        expect(onSettled).not.toHaveBeenCalled();
    });

    it("retargets from its live frame and retains valid geometry after source removal", async () => {
        const raf = installManualRAF();
        const surface = document.createElement("button");
        const source = document.createElement("button");
        document.body.append(surface, source);
        let surfaceRect = { x: 40, y: 30, width: 180, height: 90 };
        surface.getBoundingClientRect = () =>
            ({
                ...surfaceRect,
                top: surfaceRect.y,
                left: surfaceRect.x,
                right: surfaceRect.x + surfaceRect.width,
                bottom: surfaceRect.y + surfaceRect.height,
                toJSON: () => ({}),
            }) as DOMRect;
        stubRect(source, { x: 8, y: 12, width: 44, height: 44 });
        const sourceRef = ref<HTMLElement | null>(source);
        const onSettled = vi.fn();
        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: sourceRef,
            destination: "self",
            respectReducedMotion: false,
            onSettled,
        }))!;

        surface.focus();
        morph.play();
        raf.flushNext(0);
        // Inside the `dock` row's 0.43 s settle.
        raf.flushNext(200);
        const liveTransform = surface.style.transform;

        surfaceRect = { x: 64, y: 48, width: 240, height: 120 };
        morph.refresh();
        expect(surface.style.transform).toBe(liveTransform);
        expect(raf.cancel).toHaveBeenCalled();

        sourceRef.value = null;
        morph.refresh();
        expect(morph.playing.value).toBe(true);
        expect(document.activeElement).toBe(surface);

        raf.flushNext(480);
        raf.flushNext(4_000);
        await flushPromises();
        expect(morph.playing.value).toBe(false);
        expect(surface.style.transform).toBe("");
        expect(onSettled).toHaveBeenCalledTimes(1);
        document.body.replaceChildren();
    });

    it("settles once and releases its transition lock after managed playback", async () => {
        const raf = installManualRAF();
        const surface = document.createElement("div");
        const target = document.createElement("div");
        stubRect(surface, { width: 200, height: 120 });
        stubRect(target, { x: 100, width: 50, height: 50 });

        const onSettled = vi.fn();
        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: ref(target),
            destination: "self",
            respectReducedMotion: false,
            onSettled,
        }))!;

        morph.play();
        raf.flushNext(0);
        raf.flushNext(2_000);
        await flushPromises();

        expect(morph.playing.value).toBe(false);
        expect(morph.progress.value).toBe(1);
        expect(surface.style.transitionProperty).toBe("");
        expect(surface.style.transform).toBe("");
        expect(onSettled).toHaveBeenCalledTimes(1);
    });
    it("runs on its row's settle clock rather than four responses", () => {
        installManualRAF();
        const surface = document.createElement("div");
        const target = document.createElement("div");
        document.body.append(surface, target);
        stubRect(surface, { width: 200, height: 120 });
        stubRect(target, { x: 100, width: 50, height: 50 });

        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: ref(target),
            destination: "self",
            preset: "bloom",
            respectReducedMotion: false,
        }))!;

        morph.play();
        // `--spring-bloom-settle` is 0.58s; four responses were 1680 ms.
        expect(morph.measurement.value?.durationMs).toBeCloseTo(580, 6);
        morph.cancel();
        document.body.replaceChildren();
    });

    function twoTriggers() {
        const raf = installManualRAF();
        const surface = document.createElement("div");
        const twin = document.createElement("div");
        const first = document.createElement("button");
        const second = document.createElement("button");
        document.body.append(surface, twin, first, second);
        for (const el of [surface, twin]) stubRect(el, { x: 200, y: 200, width: 240, height: 160 });
        stubRect(first, { x: 10, y: 10, width: 40, height: 40 });
        stubRect(second, { x: 600, y: 500, width: 40, height: 40 });
        const sourceRef = ref<HTMLElement>(first);
        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: sourceRef,
            destination: "self",
            preset: "bloom",
            respectReducedMotion: false,
        }))!;
        // The plate's first frame from the second trigger, from a morph of its own.
        const fromSecond = () => {
            const fresh = scope.run(() => useElementMorph(ref(twin), {
                source: ref(second),
                destination: "self",
                preset: "bloom",
                respectReducedMotion: false,
            }))!;
            fresh.play();
            const frame = { transform: twin.style.transform, opacity: twin.style.opacity };
            fresh.cancel();
            return frame;
        };
        return { raf, surface, second, sourceRef, morph, fromSecond };
    }

    // Each frame's transform and opacity, run until the plate stands at `until` or 40 frames.
    function framesUntil(raf: ReturnType<typeof installManualRAF>, surface: HTMLElement, from: number, until: string) {
        const frames: { transform: string; opacity: number }[] = [];
        for (let i = 1; i <= 40 && surface.style.transform !== until; i++) {
            raf.flushNext(from + 16 * i);
            frames.push({ transform: surface.style.transform, opacity: Number(surface.style.opacity) });
        }
        return frames;
    }

    it("carries a reveal from the same trigger on from the frame on screen", () => {
        const { raf, surface, morph } = twoTriggers();
        morph.play();
        raf.flushNext(0);
        raf.flushNext(120);
        const live = { transform: surface.style.transform, opacity: surface.style.opacity };
        morph.play();
        expect({ transform: surface.style.transform, opacity: surface.style.opacity }).toEqual(live);
        morph.cancel();
        document.body.replaceChildren();
    });

    it("lets the plate leave from the frame on screen before a reveal from a new trigger", () => {
        const { raf, surface, sourceRef, second, morph, fromSecond } = twoTriggers();
        const seat = fromSecond();
        morph.play();
        raf.flushNext(0);
        raf.flushNext(120);
        const live = { transform: surface.style.transform, opacity: Number(surface.style.opacity) };
        expect(live.opacity).toBeGreaterThan(0.3);

        vi.spyOn(performance, "now").mockReturnValue(1000);
        sourceRef.value = second;
        morph.play();
        // Nothing moves in the call itself.
        expect(surface.style.transform).toBe(live.transform);
        expect(Number(surface.style.opacity)).toBe(live.opacity);

        const frames = framesUntil(raf, surface, 1000, seat.transform);
        const leaving = frames.slice(0, -1);
        // The plate fades where it stands, frame by frame, to nothing...
        expect(leaving.length).toBeGreaterThan(4);
        for (const f of leaving) expect(f.transform).toBe(live.transform);
        for (let i = 1; i < leaving.length; i++) {
            expect(leaving[i].opacity).toBeLessThan(leaving[i - 1].opacity);
            expect(leaving[i - 1].opacity - leaving[i].opacity).toBeLessThan(0.2);
        }
        expect(leaving.at(-1)!.opacity).toBe(0);
        // ...and only then stands at the new trigger, unseen, to bloom from it.
        expect(surface.style.transform).toBe(seat.transform);
        expect(surface.style.opacity).toBe(seat.opacity);
        expect(morph.playing.value).toBe(true);
        morph.cancel();
        document.body.replaceChildren();
    });

    it("lets a plate at rest leave before it blooms again", async () => {
        const { raf, surface, sourceRef, second, morph, fromSecond } = twoTriggers();
        const seat = fromSecond();
        morph.play();
        raf.flushNext(0);
        raf.flushNext(2_000);
        await flushPromises();
        expect(morph.playing.value).toBe(false);
        expect(surface.style.opacity).toBe("1");

        vi.spyOn(performance, "now").mockReturnValue(5000);
        sourceRef.value = second;
        morph.play();
        expect(surface.style.opacity).toBe("1");
        const frames = framesUntil(raf, surface, 5000, seat.transform);
        expect(frames[0].transform).toBe("translate(0px, 0px) scale(1, 1)");
        expect(frames[0].opacity).toBeLessThan(1);
        expect(frames.at(-2)!.opacity).toBe(0);
        expect(surface.style.transform).toBe(seat.transform);
        morph.cancel();
        document.body.replaceChildren();
    });

    it("blooms at once from a new trigger when its host hid the plate at rest", async () => {
        // A ResizeObserver whose deliveries the test makes: each instance, what it observes, and
        // whether it is still connected.
        const observers: { el: Element | null; live: boolean; fire: (w: number, h: number) => void }[] = [];
        vi.stubGlobal(
            "ResizeObserver",
            class {
                private rec: (typeof observers)[number];
                constructor(callback: ResizeObserverCallback) {
                    this.rec = {
                        el: null,
                        live: true,
                        fire: (width, height) =>
                            callback(
                                [{ contentRect: { width, height } } as ResizeObserverEntry],
                                this as unknown as ResizeObserver,
                            ),
                    };
                    observers.push(this.rec);
                }
                observe(el: Element) {
                    this.rec.el = el;
                }
                unobserve() {}
                disconnect() {
                    this.rec.live = false;
                }
            },
        );
        const { raf, surface, sourceRef, second, morph, fromSecond } = twoTriggers();
        const seat = fromSecond();
        morph.play();
        raf.flushNext(0);
        raf.flushNext(2_000);
        await flushPromises();
        expect(surface.style.opacity).toBe("1");

        // The host hides the plate (`v-show`): its box goes to nothing, and it shows again.
        const watching = observers.filter((o) => o.live && o.el === surface);
        expect(watching).toHaveLength(1);
        watching[0].fire(0, 0);
        sourceRef.value = second;
        morph.play();
        // No leave: the plate stands at the new trigger, unseen, in the call itself.
        expect(surface.style.transform).toBe(seat.transform);
        expect(surface.style.opacity).toBe(seat.opacity);
        morph.cancel();
        document.body.replaceChildren();
    });

    it("lands a second reveal at once under reduced motion, as the first", () => {
        vi.spyOn(window, "matchMedia").mockImplementation(
            (query: string) => ({ matches: query.includes("reduce"), media: query }) as MediaQueryList,
        );
        const surface = document.createElement("div");
        const first = document.createElement("button");
        const second = document.createElement("button");
        document.body.append(surface, first, second);
        stubRect(surface, { x: 200, y: 200, width: 240, height: 160 });
        stubRect(first, { x: 10, y: 10, width: 40, height: 40 });
        stubRect(second, { x: 600, y: 500, width: 40, height: 40 });
        installManualRAF();
        const sourceRef = ref<HTMLElement>(first);
        const morph = scope.run(() => useElementMorph(ref(surface), {
            source: sourceRef,
            destination: "self",
            preset: "bloom",
        }))!;
        morph.play();
        sourceRef.value = second;
        morph.play();
        expect(morph.playing.value).toBe(false);
        expect(surface.style.transform).toBe("");
        expect(surface.style.opacity).toBe("1");
        document.body.replaceChildren();
    });
});
