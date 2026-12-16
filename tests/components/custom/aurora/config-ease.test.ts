// A config change reaches the frames on an ease. Its numbers arrive over frames; a change
// of shader branch (a medium) fades the field down to its ground, is taken there, and
// fades the field back; a capture draws each config exactly. Read through the WebGL 2
// setup's own config reads and uploads, with the engine itself stubbed.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { effectScope } from "vue";

const substrate = vi.hoisted(() => ({ create: vi.fn() }));
const gl = vi.hoisted(() => ({
    deps: null as null | { getConfig: () => import("@glass/components/aurora/constants/presets").AuroraConfig },
    uploads: 0,
}));

vi.mock("@glass/components/aurora/constants/renderMode", () => ({
    isSoftwareWebGLRenderer: () => false,
}));
vi.mock("@glass/composables/glass/webgpu/useGpuSubstrate", () => ({
    createGpuSubstrate: substrate.create,
}));
vi.mock("@glass/components/aurora/composables/glSetup", () => ({
    createAuroraGLSetup: (deps: {
        getConfig: () => never;
        registerConfigUploader: (fn: (c: unknown) => void) => void;
    }) => () => {
        gl.deps = deps;
        deps.registerConfigUploader(() => void (gl.uploads += 1));
        return { frame: () => {}, shouldContinue: () => false, resize: () => {} };
    },
}));

import { createAurora } from "@glass/components/aurora/composables/runtime";
import { DEFAULT_AURORA_CONFIG, type AuroraConfig } from "@glass/components/aurora/constants/presets";

const handle = {
    backend: "webgl2",
    arm: vi.fn(),
    armAsync: vi.fn(async () => undefined),
    suspend: vi.fn(),
    resume: vi.fn(),
    wake: vi.fn(),
    renderAt: vi.fn(),
    dispose: vi.fn(),
    presize: vi.fn(),
    reducedMotion: false,
};

let clock = 1000;
beforeEach(() => {
    clock = 1000;
    gl.deps = null;
    gl.uploads = 0;
    handle.reducedMotion = false;
    substrate.create.mockReset().mockReturnValue(handle);
    vi.spyOn(performance, "now").mockImplementation(() => clock);
});
afterEach(() => vi.restoreAllMocks());

const A: AuroraConfig = { ...DEFAULT_AURORA_CONFIG, alpha: 0.8, warpAmount: 0.1, medium: "smooth" };

async function armed(options: Parameters<typeof createAurora>[2] = {}) {
    const canvas = document.createElement("canvas");
    const scope = effectScope();
    const runtime = scope.run(() =>
        createAurora(canvas, A, { forceWebGLUnderSoftwareRaster: true, ...options }),
    )!;
    const opts = substrate.create.mock.calls[0]![1];
    await opts.prepare("webgl2");
    const hooks = opts.setupGL({} as WebGL2RenderingContext);
    let t = 0;
    const frame = () => {
        clock += 1000 / 60;
        hooks.frame((t += 1 / 60));
        // The frames draw one config object, eased in place: read it as this frame drew it.
        return { config: { ...gl.deps!.getConfig() }, opacity: Number(canvas.style.opacity) };
    };
    frame();
    return { runtime, hooks, frame, canvas, scope };
}

it("eases a number to a new config over frames, uploading each", async () => {
    const { runtime, hooks, frame } = await armed();
    runtime.update({ ...A, warpAmount: 0.5 });
    expect(runtime.settling).toBe(true);
    const uploads = gl.uploads;
    const path = Array.from({ length: 90 }, () => frame().config.warpAmount);
    expect(path[0]).toBeGreaterThan(0.1);
    expect(path[0]).toBeLessThan(0.2);
    expect(path.at(-1)).toBe(0.5);
    expect(gl.uploads - uploads).toBeGreaterThan(10);
    expect(hooks.settling?.()).toBe(false);
    expect(runtime.settling).toBe(false);
});

it("fades the field down to its ground to change its medium, then back", async () => {
    const { runtime, frame } = await armed();
    runtime.update({ ...A, medium: "watercolor" });
    const path = Array.from({ length: 120 }, frame);
    const bottom = path.findIndex((f) => f.config.medium === "watercolor");
    expect(bottom).toBeGreaterThan(3);
    // Until the bottom the old medium paints, fading; it is taken there, nearly clear.
    expect(path.slice(0, bottom).every((f) => f.config.medium === "smooth")).toBe(true);
    expect(path[bottom]!.opacity).toBeLessThan(0.05);
    for (let i = 1; i < bottom; i++) expect(path[i]!.opacity).toBeLessThan(path[i - 1]!.opacity);
    expect(path.at(-1)!.opacity).toBe(0.8);
    expect(runtime.settling).toBe(false);
});

it("under reduced motion, keeps the ease on a shorter clock", async () => {
    handle.reducedMotion = true;
    const { runtime, frame } = await armed();
    runtime.update({ ...A, warpAmount: 0.5 });
    const path = Array.from({ length: 30 }, () => frame().config.warpAmount);
    expect(path[0]).toBeGreaterThan(0.1);
    expect(path[0]).toBeLessThan(0.5);
    expect(path.at(-1)).toBe(0.5);
});

it("draws each config exactly in a capture", async () => {
    const { runtime } = await armed({ mode: "capture" });
    runtime.update({ ...A, warpAmount: 0.5, medium: "oil" });
    expect(gl.deps!.getConfig().warpAmount).toBe(0.5);
    expect(gl.deps!.getConfig().medium).toBe("oil");
    expect(runtime.settling).toBe(false);
});
