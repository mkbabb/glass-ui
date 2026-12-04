// The round 3 critic's unit cells, read on the base and on the stack (copied into
// <tree>/tests/__c3 by tools/critic-r3/unit.sh).
//   1. The substrate's fall from WebGPU to WebGL2 (an adapter request that resolves
//      null) after a pause made before the canvas armed, as useMetaballRenderer now
//      applies a Blob's `paused`: frames while paused, and frames after the play.
//   2. The same on the WebGPU path, the control.
//   3. 127a: the seed and the harmony changed in one call. Each stop's hue travel until
//      the palette settles, against the stop's own shorter arc.
import { effectScope, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createGpuSubstrate } from "@glass/composables/glass/webgpu/useGpuSubstrate";
import { __resetSharedGpuDeviceForTest } from "@glass/composables/glass/webgpu/useWebGPUCanvas";
import { BLOB_CONFIG_DEFAULTS } from "@glass/components/blob/types";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";
import { cssToOklch, deriveBlobPalette, oklchStopToHex } from "@glass/composables/color";

describe("the fall to WebGL2 after a pause made before arm", () => {
    let rafQueue: Array<() => void>;
    beforeEach(() => {
        __resetSharedGpuDeviceForTest();
        rafQueue = [];
        vi.stubGlobal("requestAnimationFrame", (cb: () => void) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });
        vi.stubGlobal("cancelAnimationFrame", vi.fn());
        vi.stubGlobal(
            "ResizeObserver",
            class {
                observe() {}
                disconnect() {}
            },
        );
        vi.stubGlobal("performance", { now: () => 1000 });
        vi.stubGlobal("document", {
            hidden: false,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        });
        vi.stubGlobal("window", {});
    });
    afterEach(() => vi.unstubAllGlobals());

    const pump = (count: () => number, n: number) => {
        const before = count();
        for (let i = 0; i < n; i++) rafQueue.shift()?.();
        return count() - before;
    };
    function canvas(getCtx: (id: string) => unknown) {
        return {
            getContext: vi.fn((id: string) => getCtx(id)),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            width: 0,
            height: 0,
            getBoundingClientRect: () => ({ width: 120, height: 60 }),
            parentElement: null,
            dispatchEvent: vi.fn(() => true),
        } as unknown as HTMLCanvasElement;
    }

    // As useMetaballRenderer drives it: its own `paused` gates shouldContinue, the
    // substrate is suspended before armAsync, and the play lifts both.
    async function blobLike(adapter: "none" | "stub") {
        const gpu =
            adapter === "none"
                ? { requestAdapter: vi.fn(async () => null), getPreferredCanvasFormat: () => "bgra8unorm" }
                : {
                      requestAdapter: vi.fn(async () => ({
                          requestDevice: async () => ({
                              lost: new Promise(() => {}),
                              pushErrorScope: vi.fn(),
                              popErrorScope: vi.fn(async () => null),
                              addEventListener: vi.fn(),
                              removeEventListener: vi.fn(),
                              destroy: vi.fn(),
                          }),
                          info: { vendor: "Apple", architecture: "M3", description: "Metal" },
                      })),
                      getPreferredCanvasFormat: () => "bgra8unorm",
                  };
        vi.stubGlobal("navigator", { gpu });
        const gl = { getExtension: () => null } as unknown as WebGL2RenderingContext;
        const gpuCtx = { configure: vi.fn(), unconfigure: vi.fn() };
        const c = canvas((id) => (id === "webgl2" ? gl : id === "webgpu" ? gpuCtx : null));
        let frames = 0;
        let paused = true;
        const hooks = () => ({
            frame: () => void (frames += 1),
            shouldContinue: () => !paused,
            resize: vi.fn(),
        });
        const s = createGpuSubstrate(c, { dprPolicy: 1, setupWGPU: hooks, setupGL: hooks });
        s.suspend("manual");
        await s.armAsync().catch(() => undefined);
        const whilePaused = pump(() => frames, 30);
        paused = false;
        s.resume("manual");
        const afterPlay = pump(() => frames, 30);
        const backend = s.backend;
        s.dispose();
        return { backend, whilePaused, afterPlay };
    }

    it("plays a Blob mounted paused on the WebGL2 net it fell to", async () => {
        const r = await blobLike("none");
        console.log("fall:", JSON.stringify(r));
        expect(r.backend).toBe("webgl2");
        expect(r.whilePaused).toBeLessThanOrEqual(1);
        expect(r.afterPlay).toBeGreaterThan(10);
    });

    it("control: plays a Blob mounted paused on WebGPU", async () => {
        const r = await blobLike("stub");
        console.log("webgpu:", JSON.stringify(r));
        expect(r.backend).toBe("webgpu");
        expect(r.whilePaused).toBeLessThanOrEqual(1);
        expect(r.afterPlay).toBeGreaterThan(10);
    });

    // A substrate surface with no pause of its own (an Aurora): paused before arm.
    it("holds a pause made before arm on the WebGL2 net it fell to", async () => {
        vi.stubGlobal("navigator", {
            gpu: { requestAdapter: vi.fn(async () => null), getPreferredCanvasFormat: () => "bgra8unorm" },
        });
        const gl = { getExtension: () => null } as unknown as WebGL2RenderingContext;
        const c = canvas((id) => (id === "webgl2" ? gl : null));
        let frames = 0;
        const hooks = () => ({ frame: () => void (frames += 1), shouldContinue: () => true, resize: vi.fn() });
        const s = createGpuSubstrate(c, { dprPolicy: 1, setupWGPU: hooks, setupGL: hooks });
        s.suspend("manual");
        await s.armAsync().catch(() => undefined);
        const whilePaused = pump(() => frames, 30);
        console.log("aurora-like fall:", JSON.stringify({ backend: s.backend, whilePaused }));
        s.dispose();
        expect(whilePaused).toBeLessThanOrEqual(1);
    });
});

describe("127a: the seed and the harmony changed together", () => {
    const scopes: ReturnType<typeof effectScope>[] = [];
    afterEach(() => {
        for (const sc of scopes.splice(0)) sc.stop();
        document.body.innerHTML = "";
        vi.restoreAllMocks();
    });

    const ramp = (css: string, harmony: "analogous" | "triad" | "tetradic" | "complementary") => {
        const seed = cssToOklch(css);
        return deriveBlobPalette(css, {
            stopCount: 4,
            harmony,
            chromaCeiling: Math.max(0.16, seed.C),
            bodyLightness: seed.L,
        }).map(oklchStopToHex);
    };
    const turn = (a: number, b: number) => ((b - a + 540) % 360) - 180;
    const hueOf = ([r, g, b]: number[]) =>
        cssToOklch(`color(srgb ${r!.toFixed(6)} ${g!.toFixed(6)} ${b!.toFixed(6)})`).h;

    function travel(from: string, fromH: Parameters<typeof ramp>[1], to: string, toH: Parameters<typeof ramp>[1]) {
        const scope = effectScope();
        scopes.push(scope);
        const host = document.createElement("div");
        document.body.append(host);
        return scope.run(() => {
            const color = ref(from);
            const paletteStops = ref(ramp(from, fromH));
            const sim = createBlobSimulation({
                color,
                rimColor: ref("#ffffff"),
                paletteStops,
                mood: useBlobMood(),
                pointer: useBlobPointer(ref(host)),
                satellites: useBlobSatellites(BLOB_CONFIG_DEFAULTS, from),
                config: BLOB_CONFIG_DEFAULTS,
                getReducedMotion: () => false,
                wake: vi.fn(),
            });
            let wall = 1000;
            vi.spyOn(performance, "now").mockImplementation(() => wall);
            let t = 1;
            const frame = () => {
                wall += 1000 / 60;
                return sim.resolveFrame((t += 1 / 60));
            };
            let f = frame();
            for (let i = 0; i < 10; i++) f = frame();
            const start = f.stops.map(hueOf);
            const baseStart = hueOf(f.rgb);
            color.value = to;
            paletteStops.value = ramp(to, toH);
            const swept = start.map(() => 0);
            let prev = start;
            let baseSwept = 0;
            let basePrev = baseStart;
            for (let i = 0; i < 240; i++) {
                f = frame();
                const now = f.stops.map(hueOf);
                now.forEach((h, j) => (swept[j]! += turn(prev[j]!, h)));
                prev = now;
                const bh = hueOf(f.rgb);
                baseSwept += turn(basePrev, bh);
                basePrev = bh;
            }
            const own = start.map((h, j) => turn(h, prev[j]!));
            return {
                baseSwept: Math.round(baseSwept),
                swept: swept.map(Math.round),
                ownShorterArc: own.map(Math.round),
            };
        })!;
    }

    it("turns no stop more than half the wheel", () => {
        const cases = [
            ["oklch(0.62 0.15 250)", "analogous", "oklch(0.62 0.15 340)", "tetradic"],
            ["oklch(0.62 0.15 250)", "analogous", "oklch(0.62 0.15 340)", "triad"],
            ["oklch(0.62 0.15 250)", "triad", "oklch(0.62 0.15 200)", "analogous"],
            ["oklch(0.7 0.15 150)", "analogous", "oklch(0.7 0.15 230)", "complementary"],
        ] as const;
        const out = cases.map(([a, ah, b, bh]) => ({ case: `${a} ${ah} -> ${b} ${bh}`, ...travel(a, ah, b, bh) }));
        for (const o of out) console.log("stops:", JSON.stringify(o));
        const worst = Math.max(...out.flatMap((o) => o.swept.map(Math.abs)));
        console.log("largest stop travel:", worst);
        expect(worst).toBeLessThanOrEqual(185);
    });
});
