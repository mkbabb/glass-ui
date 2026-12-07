// A splitting Blob moves no satellite farther in a frame than its orbit and wobble carry
// it: the split starts from where the bead is drawn and ends onto its orbit, and a mood
// change keeps each satellite's angle.
import { expect, it } from "vitest";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig, type BlobMood } from "@glass/components/blob/types";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";

// A hero register that splits: body 0.29, orbit 0.40, satellites 0.15, fission at 0.8.
function hero(): BlobConfig {
    const b = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    b.geometry = {
        ...b.geometry,
        bodyRadius: 0.29,
        orbitRadius: 0.4,
        satelliteRadius: 0.15,
        eccentricity: 0.03,
        satelliteCount: 4,
    };
    b.surface = { ...b.surface, fissionAmp: 0.8, shadow: false };
    return b;
}

/** The largest step any drawn satellite takes in a frame, in px of a 180 px Blob. */
function largestStep(seconds: number, cues: [number, BlobMood][] = []) {
    const mood = useBlobMood();
    const sats = useBlobSatellites(hero(), "oklch(0.62 0.15 250)");
    const dt = 1000 / 60;
    const prev: { x: number; y: number; on: boolean; split: boolean }[] = [];
    let largest = 0;
    let splits = 0;
    for (let now = dt; now <= seconds * 1000; now += dt) {
        for (const [at, m] of cues) if (Math.abs(now - at * 1000) < dt / 2) mood.setMood(m);
        mood.update({ pointerActive: false, clicked: false, idleMs: now });
        mood.tick(dt);
        sats.tick(now, mood.params.value);
        sats.sources.forEach((s, i) => {
            const p = prev[i];
            if (p?.on && s.opacity > 0)
                largest = Math.max(largest, Math.hypot(s.x - p.x, s.y - p.y) * 180);
            if (s.fissioning && !p?.split) splits += 1;
            prev[i] = { x: s.x, y: s.y, on: s.opacity > 0, split: s.fissioning === true };
        });
    }
    return { largest, splits };
}

it("splits with no jump at a split's start or end", () => {
    const { largest, splits } = largestStep(120);
    expect(splits).toBeGreaterThan(1);
    expect(largest).toBeLessThan(3);
});

it("keeps each satellite's angle through a mood change", () => {
    const { largest } = largestStep(40, [
        [10, "excited"],
        [16, "sleepy"],
        [24, "happy"],
        [30, "idle"],
    ]);
    expect(largest).toBeLessThan(3);
});
