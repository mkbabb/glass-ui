// A new colour eases in: no frame moves it more than a fifth of its way, a colour across
// the wheel keeps its chroma on the way (no pass through grey), a ramp swung half the
// wheel turns as one, a stop otherwise takes its own shorter arc, a paused Blob's colour
// eases over held frames with the body still, and the ease lands on the resolved colour
// exactly.
import { effectScope, ref } from "vue";
import { afterEach, expect, it, vi } from "vitest";
import { BLOB_CONFIG_DEFAULTS } from "@glass/components/blob/types";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";
import {
    cssToOklch,
    deriveBlobPalette,
    oklchStopToHex,
    oklchToGammaRgb,
} from "@glass/composables/color";

const scopes: ReturnType<typeof effectScope>[] = [];
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    document.body.innerHTML = "";
    vi.useRealTimers();
    vi.restoreAllMocks();
});

function blob(from: string, stops: string[] = []) {
    const scope = effectScope();
    scopes.push(scope);
    const host = document.createElement("div");
    document.body.append(host);
    return scope.run(() => {
        const color = ref(from);
        const paletteStops = ref(stops);
        const wake = vi.fn();
        const sim = createBlobSimulation({
            color,
            rimColor: ref("#ffffff"),
            paletteStops,
            mood: useBlobMood(),
            pointer: useBlobPointer(ref(host)),
            satellites: useBlobSatellites(BLOB_CONFIG_DEFAULTS, from),
            config: BLOB_CONFIG_DEFAULTS,
            getReducedMotion: () => false,
            wake,
        });
        // The palette eases on the wall clock, the motion on the frame's time: a frame
        // advances the wall by `ms` and the frame's time by `fieldMs`.
        let wall = 1000;
        vi.spyOn(performance, "now").mockImplementation(() => wall);
        let t = 1;
        const frame = (ms = 1000 / 60, fieldMs = ms) => {
            wall += ms;
            return sim.resolveFrame((t += fieldMs / 1000));
        };
        const run = (n: number, ms = 1000 / 60) =>
            Array.from({ length: n }, () => frame(ms).rgb);
        return { color, paletteStops, sim, wake, frame, run };
    })!;
}

const lch = ([r, g, b]: number[]) =>
    cssToOklch(`color(srgb ${r!.toFixed(6)} ${g!.toFixed(6)} ${b!.toFixed(6)})`);
const lab = (rgb: number[]) => {
    const { L, C, h } = lch(rgb);
    return [L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)];
};
const dist = (p: number[], q: number[]) => Math.hypot(...p.map((v, i) => v - q[i]!));

function swing(from: string, to: string, frameMs = 1000 / 60) {
    const b = blob(from);
    const start = b.run(30).at(-1)!;
    b.color.value = to;
    const path = b.run(Math.ceil(3000 / frameMs), frameMs);
    const end = oklchToGammaRgb(cssToOklch(to));
    const steps = path.map((p, i) => dist(lab(p), lab(i ? path[i - 1]! : start)));
    // The way is the path the colour takes; along the hue it is longer than the chord.
    const travel = steps.reduce((sum, d) => sum + d, 0);
    return { start, path, end, travel, steps };
}

it("eases a colour across the wheel along its hue, keeping its chroma", () => {
    const s = swing("oklch(0.62 0.15 250)", "oklch(0.72 0.17 40)");
    const chroma = s.path.map((p) => lch(p).C);
    expect(Math.min(...chroma)).toBeGreaterThan(0.13);
    expect(Math.max(...s.steps)).toBeLessThan(0.2 * s.travel);
    expect(s.path.at(-1)).toEqual(s.end);
});

it("moves no frame more than a fifth of the way on a slow loop", () => {
    const s = swing("oklch(0.62 0.15 250)", "oklch(0.72 0.17 40)", 83);
    expect(Math.max(...s.steps)).toBeLessThan(0.2 * s.travel);
    expect(s.path.at(-1)).toEqual(s.end);
});

it("eases out of grey without a turn", () => {
    const s = swing("oklch(0.62 0 0)", "oklch(0.62 0.15 250)");
    const chroma = s.path.map((p) => lch(p).C);
    for (let i = 1; i < chroma.length; i++)
        expect(chroma[i]!).toBeGreaterThanOrEqual(chroma[i - 1]! - 1e-3);
    const hues = s.path.filter((p) => lch(p).C > 0.02).map((p) => lch(p).h);
    for (const h of hues) expect(Math.abs(h - 250)).toBeLessThan(3);
    expect(s.path.at(-1)).toEqual(s.end);
});

type Harmony = "analogous" | "triad" | "tetradic" | "complementary";
const ramp = (css: string, harmony: Harmony = "analogous") => {
    const seed = cssToOklch(css);
    return deriveBlobPalette(css, {
        stopCount: 4,
        harmony,
        chromaCeiling: Math.max(0.16, seed.C),
        bodyLightness: seed.L,
    }).map(oklchStopToHex);
};
const turn = (a: number, b: number) => ((b - a + 540) % 360) - 180;

it("turns every stop the base colour's way on a swing of half the wheel", () => {
    for (const [from, to] of [
        ["oklch(0.62 0.15 250)", "oklch(0.62 0.15 70)"],
        ["oklch(0.7 0.2 150)", "oklch(0.7 0.2 330)"],
    ] as const) {
        const b = blob(from, ramp(from));
        const start = b.frame();
        b.color.value = to;
        b.paletteStops.value = ramp(to);
        let f = start;
        for (let i = 0; i < 10; i++) f = b.frame();
        const way = Math.sign(turn(lch(start.rgb).h, lch(f.rgb).h));
        const ways = f.stops.map((p, i) => Math.sign(turn(lch(start.stops[i]!).h, lch(p).h)));
        expect(way).not.toBe(0);
        for (const w of ways) expect(w).toBe(way);
    }
});

it("turns each stop its own shorter arc when the seed and the harmony change together", () => {
    // Each case: the base colour's turn, then each stop's own shorter arc.
    for (const [from, fromH, to, toH] of [
        ["oklch(0.62 0.15 250)", "analogous", "oklch(0.62 0.15 340)", "tetradic"],
        ["oklch(0.62 0.15 250)", "analogous", "oklch(0.62 0.15 340)", "triad"],
        ["oklch(0.62 0.15 250)", "triad", "oklch(0.62 0.15 200)", "analogous"],
        ["oklch(0.7 0.15 150)", "analogous", "oklch(0.7 0.15 230)", "complementary"],
    ] as const) {
        const b = blob(from, ramp(from, fromH));
        let f = b.frame();
        for (let i = 0; i < 10; i++) f = b.frame();
        const start = f.stops.map((p) => lch(p).h);
        b.color.value = to;
        b.paletteStops.value = ramp(to, toH);
        let prev = start;
        const swept = start.map(() => 0);
        for (let i = 0; i < 240; i++) {
            const now = b.frame().stops.map((p) => lch(p).h);
            now.forEach((h, j) => (swept[j]! += turn(prev[j]!, h)));
            prev = now;
        }
        swept.forEach((travel, j) => {
            expect(Math.abs(travel)).toBeLessThanOrEqual(180);
            expect(Math.abs(travel - turn(start[j]!, prev[j]!))).toBeLessThan(1);
        });
    }
});

// The held frames a paused Blob asks for while its colour is on its way: each at the time
// its clock stopped, `ms` of wall time after the last. Returns the colours they paint and
// the body's time on each.
function heldFrames(b: ReturnType<typeof blob>, ms: number) {
    const frames: { rgb: number[]; simTimeMs: number }[] = [];
    for (let i = 0; i < 400; i++) {
        b.wake.mockClear();
        vi.advanceTimersByTime(20);
        if (!b.wake.mock.calls.length) break;
        expect(b.wake).toHaveBeenCalledTimes(1);
        const f = b.frame(ms, 0);
        frames.push({ rgb: f.rgb, simTimeMs: f.simTimeMs });
    }
    return frames;
}

it("eases a paused Blob's new colour over held frames, the body still", () => {
    vi.useFakeTimers();
    const from = "oklch(0.62 0.15 250)";
    const to = "oklch(0.72 0.17 40)";
    const b = blob(from);
    b.run(30);
    b.sim.pause();
    const rest = b.frame(1000 / 60, 0);
    b.color.value = to;
    // The colour change wakes the Blob (the renderer's watch), which paints a held frame.
    const first = b.frame(1000 / 30, 0);
    const held = [first, ...heldFrames(b, 1000 / 30)];
    const path = [rest.rgb, ...held.map((f) => f.rgb)];
    const steps = path.slice(1).map((p, i) => dist(lab(p), lab(path[i]!)));
    const travel = steps.reduce((sum, d) => sum + d, 0);
    expect(held.length).toBeGreaterThan(10);
    expect(Math.max(...steps)).toBeLessThan(0.2 * travel);
    for (const f of held) expect(f.simTimeMs).toBe(rest.simTimeMs);
    expect(path.at(-1)).toEqual(oklchToGammaRgb(cssToOklch(to)));
});

it("eases a colour changed during a pause's ease on through the held frames", () => {
    vi.useFakeTimers();
    const from = "oklch(0.62 0.15 250)";
    const to = "oklch(0.72 0.17 40)";
    const b = blob(from);
    const start = b.run(30).at(-1)!;
    b.sim.pause();
    b.color.value = to;
    const end = oklchToGammaRgb(cssToOklch(to));
    const chord = dist(lab(start), lab(end));
    // The pause's ease: the motion's clock slows to a stop over 24 frames, and the colour
    // keeps its own pace.
    let prev: number[] = start;
    for (let i = 24; i > 0; i--) {
        const f = b.frame(1000 / 60, ((1000 / 60) * i) / 24);
        expect(dist(lab(f.rgb), lab(prev))).toBeLessThan(0.2 * chord);
        prev = f.rgb;
    }
    expect(prev).not.toEqual(end);
    expect(b.wake).not.toHaveBeenCalled();
    // When those frames end, the Blob asks for held frames, one at a time, until the
    // colour lands; none moves it more than a fifth of the way.
    const held = heldFrames(b, 1000 / 30);
    expect(held.length).toBeGreaterThan(1);
    for (const f of held) {
        expect(dist(lab(f.rgb), lab(prev))).toBeLessThan(0.2 * chord);
        prev = f.rgb;
    }
    expect(prev).toEqual(end);
});
