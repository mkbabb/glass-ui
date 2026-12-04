// Critic round 1 witness: the satellite system read through a live config view (row
// 126's Proxy), with the satellite count lowered while a fission beat runs on a
// satellite the lower count removes. Counts the beats before and after, against the
// same change made while no beat runs.
import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { useBlobSatellites } from "../../src/components/blob/composables/useBlobSatellites";
import { useBlobMood } from "../../src/components/blob/composables/useBlobMood";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig } from "../../src/components/blob/types";

function hero(count: number): BlobConfig {
    const b = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    return {
        ...b,
        geometry: { ...b.geometry, bodyRadius: 0.29, orbitRadius: 0.4, satelliteRadius: 0.15, eccentricity: 0.03, satelliteCount: count },
        surface: { ...b.surface, fissionAmp: 0.8, shadow: false },
    };
}

function run(seed: string, duringBeat: boolean) {
    let current = hero(4);
    const live = new Proxy({} as BlobConfig, {
        get: (_t, k) => Reflect.get(current, k),
        has: (_t, k) => Reflect.has(current, k),
    });
    const mood = useBlobMood();
    const sats = useBlobSatellites(live, seed);
    const dt = 1000 / 60;
    let sim = 0;
    let swappedAt = -1;
    let swappedIndex = -1;
    const beatsBefore: number[] = [];
    const beatsAfter: number[] = [];
    const prevFiss: boolean[] = [];
    for (let f = 0; f < 900 * 60; f++) {
        sim += dt;
        mood.update({ pointerActive: false, clicked: false, idleMs: sim });
        mood.tick(dt);
        sats.tick(sim, mood.params.value);
        const src = sats.sources;
        for (let i = 0; i < src.length; i++) {
            const starts = src[i]!.fissioning && !prevFiss[i];
            if (starts) (swappedAt < 0 ? beatsBefore : beatsAfter).push(Math.round(sim / 100) / 10);
            prevFiss[i] = src[i]!.fissioning;
        }
        if (swappedAt < 0 && sim > 60_000) {
            const idx = src.findIndex((s) => s.fissioning);
            if (duringBeat ? idx >= 2 : idx < 0) {
                const n = duringBeat ? idx : 2;
                current = hero(n);
                swappedAt = Math.round(sim / 100) / 10;
                swappedIndex = idx;
                prevFiss.length = n;
            }
        }
    }
    return { seed, duringBeat, swappedAtS: swappedAt, fissioningIndexAtSwap: swappedIndex, countAfter: current.geometry.satelliteCount, beatsBefore: beatsBefore.length, beatsAfter: beatsAfter.length, firstBeatsAfterS: beatsAfter.slice(0, 5) };
}

it("films fission across a count change", () => {
    const out = [
        run("oklch(0.62 0.15 250)", true),
        run("oklch(0.62 0.15 250)", false),
        run("#3a7bd5", true),
        run("#3a7bd5", false),
    ];
    if (process.env.BL_OUT) writeFileSync(process.env.BL_OUT, JSON.stringify(out, null, 1));
    console.log(JSON.stringify(out, null, 1));
});
