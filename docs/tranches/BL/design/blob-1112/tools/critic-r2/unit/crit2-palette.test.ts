// Critic round 2: the palette's ease when the stop count changes, and a colour change
// inside an eased pause.
import { effectScope, ref } from "vue";
import { afterEach, expect, it } from "vitest";
import { BLOB_CONFIG_DEFAULTS } from "@glass/components/blob/types";
import { createBlobSimulation } from "@glass/components/blob/composables/blobSimulation";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobPointer } from "@glass/components/blob/composables/useBlobPointer";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";

const scopes: ReturnType<typeof effectScope>[] = [];
afterEach(() => {
    for (const s of scopes.splice(0)) s.stop();
    document.body.innerHTML = "";
});

const four = ["oklch(0.6 0.15 220)", "oklch(0.65 0.15 240)", "oklch(0.7 0.15 260)", "oklch(0.75 0.15 280)"];

function blob(stops: string[]) {
    const scope = effectScope();
    scopes.push(scope);
    const host = document.createElement("div");
    document.body.append(host);
    return scope.run(() => {
        const color = ref("oklch(0.62 0.15 250)");
        const paletteStops = ref(stops);
        const sim = createBlobSimulation({
            color,
            rimColor: ref("#ffffff"),
            paletteStops,
            mood: useBlobMood(),
            pointer: useBlobPointer(ref(host)),
            satellites: useBlobSatellites(BLOB_CONFIG_DEFAULTS, color.value),
            config: BLOB_CONFIG_DEFAULTS,
            getReducedMotion: () => false,
            wake: () => {},
        });
        let t = 1;
        const step = () => {
            t += 1 / 60;
            return sim.resolveFrame(t);
        };
        return { color, paletteStops, sim, step };
    })!;
}

it("a palette that drops or gains a stop", () => {
    const out: Record<string, unknown> = {};
    for (const [name, next] of [
        ["4 to 3", four.slice(0, 3)],
        ["4 to 0", []],
        ["3 to 4", four],
    ] as const) {
        const b = blob(name === "3 to 4" ? four.slice(0, 3) : four);
        for (let i = 0; i < 30; i++) b.step();
        const before = b.step();
        b.paletteStops.value = [...next];
        const after = b.step();
        out[name] = {
            countBefore: before.stops.length,
            countAfterOneFrame: after.stops.length,
            lastStopBefore: before.stops.at(-1)?.map((v) => +v.toFixed(3)),
            lastStopAfter: after.stops.at(-1)?.map((v) => +v.toFixed(3)),
        };
    }
    console.log("CRIT2 stop-count", JSON.stringify(out));
    expect(out).toBeTruthy();
});

it("a colour change inside the eased pause", () => {
    const b = blob(four);
    for (let i = 0; i < 30; i++) b.step();
    const before = b.step().rgb.map((v) => +v.toFixed(3));
    b.sim.pause(); // the Blob's pause: the canvas clock keeps drawing for 0.4 s
    b.color.value = "oklch(0.72 0.17 40)";
    const after = b.step().rgb.map((v) => +v.toFixed(3));
    console.log("CRIT2 colour-in-pause", JSON.stringify({ before, after }));
    expect(after).toBeTruthy();
});
