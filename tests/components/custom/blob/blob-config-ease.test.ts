// A new Blob config arrives over frames. The renderer and the satellites read the config
// through an ease the renderer steps before each frame; a satellite past a new count
// merges into the body before it goes, and one added emerges from it.
import { mount } from "@vue/test-utils";
import { effectScope, readonly, ref } from "vue";
import { afterEach, expect, it, vi } from "vitest";

const renderer = vi.hoisted(() => ({
    options: null as null | Record<string, unknown>,
    wake: vi.fn(),
}));
vi.mock("@glass/components/blob/composables/useMetaballRenderer", () => ({
    useMetaballRenderer: (options: Record<string, unknown>) => {
        renderer.options = options;
        return {
            pause: vi.fn(),
            resume: vi.fn(),
            wake: renderer.wake,
            settled: readonly(ref(true)),
            settledFrame: readonly(ref(null)),
        };
    },
}));

import Blob from "@glass/components/blob/Blob.vue";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig } from "@glass/components/blob/types";
import { BASE_OPACITY } from "@glass/components/blob/constants";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";

afterEach(() => {
    renderer.options = null;
    vi.clearAllMocks();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

const withRadius = (bodyRadius: number): BlobConfig => ({
    ...BLOB_CONFIG_DEFAULTS,
    geometry: { ...BLOB_CONFIG_DEFAULTS.geometry, bodyRadius },
});

it("eases the config the renderer reads to a new one, and wakes the loop for it", async () => {
    const wrapper = mount(Blob, {
        props: { color: "#c98f67", config: withRadius(0.22) },
        attachTo: document.body,
    });
    const options = renderer.options as {
        config: BlobConfig;
        easeConfig: (nowMs: number, easeMs: number) => boolean;
    };
    await wrapper.setProps({ config: withRadius(0.3) });
    expect(renderer.wake).toHaveBeenCalled();
    expect(options.config.geometry.bodyRadius).toBe(0.22);
    let now = 1000;
    const path = Array.from({ length: 90 }, () => {
        const landed = options.easeConfig((now += 1000 / 60), 160);
        return { r: options.config.geometry.bodyRadius, landed };
    });
    expect(path[0]!.r).toBeGreaterThan(0.22);
    expect(path[0]!.r).toBeLessThan(0.24);
    expect(path[0]!.landed).toBe(false);
    expect(path.at(-1)).toEqual({ r: 0.3, landed: true });
    wrapper.unmount();
});

function simulation(
    reduced: boolean,
    easeConfig: (nowMs: number, easeMs: number) => boolean,
    config: BlobConfig = BLOB_CONFIG_DEFAULTS,
) {
    const scope = effectScope();
    const host = document.createElement("div");
    document.body.append(host);
    return scope.run(() =>
        createBlobSimulation({
            color: ref("#c98f67"),
            rimColor: ref("#ffffff"),
            paletteStops: ref([]),
            mood: useBlobMood(),
            pointer: useBlobPointer(ref(host)),
            satellites: useBlobSatellites(config, "#c98f67"),
            config: BLOB_CONFIG_DEFAULTS,
            easeConfig,
            getReducedMotion: () => reduced,
            wake: vi.fn(),
        }),
    )!;
}

it("steps the ease before each frame, shorter under reduced motion, and settles only once it lands", () => {
    for (const [reduced, ms] of [[false, 160], [true, 40]] as const) {
        let left = 3;
        const easeMs: number[] = [];
        const sim = simulation(reduced, (_now, e) => {
            easeMs.push(e);
            return --left <= 0;
        });
        let t = 1;
        sim.resolveFrame((t += 1 / 60));
        expect(sim.settling()).toBe(true);
        sim.resolveFrame((t += 1 / 60));
        sim.resolveFrame((t += 1 / 60));
        expect(sim.settling()).toBe(false);
        expect(easeMs).toEqual([ms, ms, ms]);
    }
});

it("merges a satellite past a new count into the body before it goes, and emerges one added", () => {
    const config = structuredClone(BLOB_CONFIG_DEFAULTS);
    config.geometry.satelliteCount = 3;
    const sats = useBlobSatellites(config, "#c98f67");
    const mood = useBlobMood().params.value;
    let now = 0;
    const tick = (ms: number) => {
        for (let i = 0; i < ms / 16; i++) sats.tick((now += 16), mood);
    };
    tick(500);
    expect(sats.sources).toHaveLength(3);

    config.geometry.satelliteCount = 1;
    tick(200);
    // Two merge in, still drawn, fading as they reach the body.
    expect(sats.sources).toHaveLength(3);
    tick(config.satellites.mergeDuration + 200);
    expect(sats.sources).toHaveLength(1);

    config.geometry.satelliteCount = 2;
    tick(16);
    expect(sats.sources).toHaveLength(2);
    expect(sats.sources[1]!.opacity).toBeLessThan(BASE_OPACITY);
    tick(config.satellites.emergeDuration + 200);
    expect(sats.sources[1]!.opacity).toBe(BASE_OPACITY);
});

it("on a clock that does not run, fades a satellite out where it stands and one added in", () => {
    const config = structuredClone(BLOB_CONFIG_DEFAULTS);
    config.geometry.satelliteCount = 3;
    const sats = useBlobSatellites(config, "#c98f67");
    const mood = useBlobMood().params.value;
    let now = 0;
    for (let i = 0; i < 30; i++) sats.tick((now += 16), mood);
    const held = sats.sources.map((s) => ({ x: s.x, y: s.y }));
    // Frozen from here: the sim clock stands, the wall clock runs 16 ms a frame.
    const frame = () => sats.tick(now, mood, true, 16);

    config.geometry.satelliteCount = 1;
    frame();
    expect(sats.sources).toHaveLength(3);
    expect(sats.fading()).toBe(true);
    expect(sats.sources[2]!.opacity).toBeGreaterThan(0);
    expect(sats.sources[2]!.opacity).toBeLessThan(BASE_OPACITY);
    expect({ x: sats.sources[2]!.x, y: sats.sources[2]!.y }).toEqual(held[2]);
    for (let i = 0; i < 9; i++) frame();
    expect(sats.sources).toHaveLength(1);
    expect(sats.fading()).toBe(false);

    config.geometry.satelliteCount = 2;
    frame();
    expect(sats.sources).toHaveLength(2);
    expect(sats.sources[1]!.opacity).toBeGreaterThan(0);
    expect(sats.sources[1]!.opacity).toBeLessThan(BASE_OPACITY / 2);
    for (let i = 0; i < 8; i++) frame();
    expect(sats.sources[1]!.opacity).toBe(BASE_OPACITY);
    expect(sats.fading()).toBe(false);
});

it("under reduced motion, draws on while a satellite fades, then settles", () => {
    const config = structuredClone(BLOB_CONFIG_DEFAULTS);
    let wall = 1000;
    vi.spyOn(performance, "now").mockImplementation(() => wall);
    const sim = simulation(true, () => true, config);
    let t = 1;
    const frame = () => {
        wall += 1000 / 60;
        sim.resolveFrame((t += 1 / 60));
    };
    frame();
    expect(sim.settling()).toBe(false);
    config.geometry.satelliteCount = config.geometry.satelliteCount - 1;
    frame();
    expect(sim.settling()).toBe(true);
    for (let i = 0; i < 9; i++) frame();
    expect(sim.settling()).toBe(false);
});
