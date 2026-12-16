// A new FourierField config, ramp or figure arrives over frames. The renderer reads the
// config and the ramp through an ease the field steps before each frame; a new spectrum
// fades the field out, is taken at the bottom and fades back in. While any of it moves,
// the field tells its loop it is still settling.
import { effectScope, shallowRef } from "vue";
import { afterEach, expect, it, vi } from "vitest";

import type { OklchStop } from "@glass/composables/color";

interface Captured {
    config: { trailArc: number; intensity: number };
    getSpectrum: () => unknown;
    getPalette: () => OklchStop[];
    settling: () => boolean;
    onFrame: (timeSec: number) => void;
}
const renderer = vi.hoisted(() => ({ opts: null as null | Captured, reduced: false }));
vi.mock("@glass/components/fourier-field/renderer/wgpu", () => ({
    createFourierWGPUSetup: (o: Captured) => {
        renderer.opts = o;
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
        get reducedMotion() {
            return renderer.reduced;
        },
    }),
}));

import { useFourierField } from "@glass/components/fourier-field/useFourierField";
import { DEFAULT_FOURIER_CONFIG } from "@glass/components/fourier-field/constants";

const scopes: ReturnType<typeof effectScope>[] = [];
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
    renderer.opts = null;
    renderer.reduced = false;
});

async function field() {
    const canvas = document.createElement("canvas");
    document.body.append(canvas);
    const live = {
        config: { ...DEFAULT_FOURIER_CONFIG, respectReducedMotion: false },
        spectrum: { figure: "a" } as unknown,
        palette: [{ L: 0.7, C: 0.15, h: 350 }] as OklchStop[],
    };
    const scope = effectScope();
    scopes.push(scope);
    scope.run(() =>
        useFourierField(shallowRef(canvas), {
            config: live.config,
            getSpectrum: () => live.spectrum as never,
            getPalette: () => live.palette,
            interactive: () => false,
        }),
    );
    await Promise.resolve();
    let now = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    const opts = renderer.opts!;
    let t = 0;
    const frame = () => {
        now += 1000 / 60;
        opts.onFrame((t += 1 / 60));
    };
    for (let i = 0; i < 4; i++) frame();
    return { live, opts, frame };
}

it("eases an edit and a new ramp in over frames, the hue the short way round", async () => {
    const { live, opts, frame } = await field();
    expect(opts.settling()).toBe(false);
    live.config.trailArc = 0.8;
    live.palette = [{ L: 0.7, C: 0.15, h: 10 }];
    frame();
    expect(opts.settling()).toBe(true);
    expect(opts.config.trailArc).toBeGreaterThan(0.43);
    expect(opts.config.trailArc).toBeLessThan(0.5);
    const h = opts.getPalette()[0]!.h;
    expect(h > 350 || h < 10).toBe(true);
    for (let i = 0; i < 90; i++) frame();
    expect(opts.config.trailArc).toBe(0.8);
    expect(opts.getPalette()[0]!.h).toBe(10);
    expect(opts.settling()).toBe(false);
});

it("fades the field out for a new figure, takes it at the bottom and fades back in", async () => {
    const { live, opts, frame } = await field();
    const before = opts.getSpectrum();
    live.spectrum = { figure: "b" };
    const path: { b: boolean; i: number }[] = [];
    for (let i = 0; i < 120; i++) {
        frame();
        path.push({ b: opts.getSpectrum() === live.spectrum, i: opts.config.intensity });
    }
    expect(before).not.toBe(live.spectrum);
    const taken = path.findIndex((p) => p.b);
    expect(taken).toBeGreaterThan(3);
    expect(path.slice(0, taken).every((p, n) => n === 0 || p.i < path[n - 1]!.i)).toBe(true);
    expect(path[taken]!.i).toBeLessThanOrEqual(0.02);
    expect(path[taken + 1]!.i).toBeGreaterThan(path[taken]!.i);
    expect(path.at(-1)!.i).toBe(1);
    expect(opts.settling()).toBe(false);
});

it("is 95% there inside 150 ms under reduced motion", async () => {
    renderer.reduced = true;
    const { live, opts, frame } = await field();
    live.config.trailArc = 0.8;
    for (let i = 0; i < 9; i++) frame();
    expect(opts.config.trailArc).toBeGreaterThan(0.43 + 0.95 * (0.8 - 0.43));
    for (let i = 0; i < 12; i++) frame();
    expect(opts.config.trailArc).toBe(0.8);
    expect(opts.settling()).toBe(false);
});
