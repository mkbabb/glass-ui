// The FourierField's clock as a pointer enters its host: the shipped field, its pointer
// field and its clock, driven through the field's own pointer listeners and frame
// callback at 60 Hz. The pointer last rested at the field's centre. A pointer entering
// behind the drawing (from the left) does not stop the clock, and one entering ahead of
// it (from the right) does not lurch it: the clock reads only the hand's own scrub.
import { effectScope, shallowRef } from "vue";
import { afterEach, expect, it, vi } from "vitest";

// The renderer never stands up here; the field's frame callback is captured and driven.
const renderer = vi.hoisted(() => ({ onFrame: null as ((timeSec: number) => void) | null }));
vi.mock("@glass/components/fourier-field/renderer/wgpu", () => ({
    createFourierWGPUSetup: (o: { onFrame?: (timeSec: number) => void }) => {
        renderer.onFrame = o.onFrame ?? null;
        return () => {
            throw new Error("no device in this test");
        };
    },
    createFourierUnsupportedSetup: () => () => {
        throw new Error("unsupported");
    },
}));
vi.mock("@glass/composables/glass/webgpu/useGpuSubstrate", () => ({
    createGpuSubstrate: () => ({
        backend: "webgpu",
        armAsync: async () => {},
        arm: () => {},
        presize: () => {},
        suspend: () => {},
        resume: () => {},
        wake: () => {},
        renderAt: () => {},
        dispose: () => {},
        reducedMotion: false,
    }),
}));

import { useFourierField } from "@glass/components/fourier-field/useFourierField";
import { DEFAULT_FOURIER_CONFIG, FOURIER_PERIOD_S } from "@glass/components/fourier-field/constants";

const scopes: ReturnType<typeof effectScope>[] = [];
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    document.body.innerHTML = "";
    renderer.onFrame = null;
});

const SPECTRUM = { terms: [] } as never;
const WIDTH = 400;
const HEIGHT = 200;
const DT = 1 / 60;

// The clock's rate on each of the first 36 frames after the pointer enters at `enterX`
// (a fraction of the width) and drifts by `drift` widths a second.
async function enter(enterX: number, drift: number): Promise<number[]> {
    const host = document.createElement("div");
    const canvas = document.createElement("canvas");
    host.append(canvas);
    document.body.append(host);
    host.getBoundingClientRect = () =>
        ({ left: 0, top: 0, right: WIDTH, bottom: HEIGHT, width: WIDTH, height: HEIGHT, x: 0, y: 0 }) as DOMRect;
    const scope = effectScope();
    scopes.push(scope);
    const field = scope.run(() =>
        useFourierField(shallowRef(canvas), {
            config: { ...DEFAULT_FOURIER_CONFIG, respectReducedMotion: false },
            // Read each frame only to notice a new figure.
            getSpectrum: () => SPECTRUM,
            getPalette: () => [],
            interactive: () => true,
        }),
    )!;
    // The field binds its listeners and builds its renderer on the next microtask.
    await Promise.resolve();
    const onFrame = renderer.onFrame!;
    let t = 0;
    // At rest, the pointer field at the centre.
    for (let i = 0; i < 120; i++) onFrame((t += DT));
    const at = (x: number) => ({ clientX: x * WIDTH, clientY: HEIGHT / 2 });
    host.dispatchEvent(new PointerEvent("pointerenter", at(enterX)));
    const rates: number[] = [];
    let x = enterX;
    let head = field.headT;
    for (let i = 0; i < 36; i++) {
        host.dispatchEvent(new PointerEvent("pointermove", at(x)));
        x += drift * DT;
        onFrame((t += DT));
        rates.push((((field.headT - head) % 1) + 1) % 1 / DT);
        head = field.headT;
    }
    return rates;
}

const REST = 1 / FOURIER_PERIOD_S;

it("keeps the clock running when the pointer enters behind the drawing", async () => {
    for (const drift of [0.3, 0]) {
        const rates = await enter(0.02, drift);
        expect(Math.min(...rates)).toBeGreaterThan(0);
        expect(Math.max(...rates)).toBeLessThan(3 * REST);
    }
});

it("does not lurch the clock when the pointer enters ahead of the drawing", async () => {
    const rates = await enter(0.98, -0.3);
    expect(Math.min(...rates)).toBeGreaterThan(0);
    expect(Math.max(...rates)).toBeLessThan(3 * REST);
});
