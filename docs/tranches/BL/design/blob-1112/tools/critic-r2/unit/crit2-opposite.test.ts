// Critic round 2: a seed swung to (near) its complement, with color's own ramp (four
// analogous stops, its chroma ceiling and body lightness, written as hex as color writes
// them). Each stop eases along its own shorter arc: do the four turn the same way?
import { effectScope, ref } from "vue";
import { afterEach, expect, it } from "vitest";
import { BLOB_CONFIG_DEFAULTS } from "@glass/components/blob/types";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";
import { cssToOklch, deriveBlobPalette, oklchStopToHex } from "@glass/composables/color";

const scopes: ReturnType<typeof effectScope>[] = [];
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    document.body.innerHTML = "";
});

const ramp = (css: string) => {
    const seed = cssToOklch(css);
    return deriveBlobPalette(css, {
        stopCount: 4,
        harmony: "analogous",
        chromaCeiling: Math.max(0.16, seed.C),
        bodyLightness: seed.L,
    }).map(oklchStopToHex);
};
const turn = (a: number, b: number) => ((b - a + 540) % 360) - 180;
const lchOfRgb = ([r, g, b]: number[]) =>
    cssToOklch(`color(srgb ${r!.toFixed(6)} ${g!.toFixed(6)} ${b!.toFixed(6)})`);

it("four stops swung by about half the wheel", () => {
    const out: Record<string, unknown> = {};
    for (const [from, to] of [
        ["oklch(0.62 0.15 250)", "oklch(0.62 0.15 70)"],
        ["oklch(0.62 0.15 250)", "oklch(0.62 0.15 72)"],
        ["oklch(0.62 0.15 250)", "oklch(0.62 0.15 68)"],
        ["oklch(0.7 0.2 150)", "oklch(0.7 0.2 330)"],
    ] as const) {
        const a = ramp(from);
        const b = ramp(to);
        const turns = a.map((c, i) => Math.round(turn(cssToOklch(c).h, cssToOklch(b[i]!).h)));
        // Ease them in the simulation and read the stops at the middle of the travel.
        const scope = effectScope();
        scopes.push(scope);
        const host = document.createElement("div");
        document.body.append(host);
        const mid = scope.run(() => {
            const color = ref(from);
            const paletteStops = ref(a);
            const sim = createBlobSimulation({
                color,
                rimColor: ref("#ffffff"),
                paletteStops,
                mood: useBlobMood(),
                pointer: useBlobPointer(ref(host)),
                satellites: useBlobSatellites(BLOB_CONFIG_DEFAULTS, from),
                config: BLOB_CONFIG_DEFAULTS,
                getReducedMotion: () => false,
                wake: () => {},
            });
            let t = 1;
            for (let i = 0; i < 30; i++) sim.resolveFrame((t += 1 / 60));
            color.value = to;
            paletteStops.value = b;
            let f = sim.resolveFrame((t += 1 / 60));
            for (let i = 0; i < 10; i++) f = sim.resolveFrame((t += 1 / 60));
            return f.stops.map((s) => {
                const c = lchOfRgb(s);
                return [Math.round(c.h), +c.C.toFixed(3)];
            });
        })!;
        out[`${from} -> ${to}`] = { turns, stopsAt10Frames: mid };
    }
    console.log("CRIT2 opposite", JSON.stringify(out));
    expect(out).toBeTruthy();
});
