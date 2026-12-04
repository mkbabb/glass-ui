// Lowering the satellite count while the satellite it removes is mid-split hands the
// split back, so the colony keeps splitting.
import { expect, it } from "vitest";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig } from "@glass/components/blob/types";
import { useBlobMood } from "@glass/components/blob/composables/useBlobMood";
import { useBlobSatellites } from "@glass/components/blob/composables/useBlobSatellites";

function splitting(): BlobConfig {
    const b = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    b.geometry = { ...b.geometry, satelliteCount: 4 };
    b.surface = { ...b.surface, fissionAmp: 0.8 };
    return b;
}

it("keeps splitting after a count change cuts the satellite mid-split", () => {
    const config = splitting();
    const mood = useBlobMood();
    const sats = useBlobSatellites(config, "oklch(0.62 0.15 250)");
    const dt = 1000 / 60;
    let now = 0;
    let cutAt = -1;
    let splitsAfter = 0;
    const was: boolean[] = [];
    while (now < 900_000 && (cutAt < 0 || now - cutAt < 300_000)) {
        now += dt;
        mood.update({ pointerActive: false, clicked: false, idleMs: now });
        mood.tick(dt);
        sats.tick(now, mood.params.value);
        sats.sources.forEach((s, i) => {
            if (cutAt >= 0 && s.fissioning && !was[i]) splitsAfter += 1;
            was[i] = s.fissioning === true;
        });
        if (cutAt < 0) {
            const i = sats.sources.findIndex((s) => s.fissioning);
            if (i >= 1) {
                config.geometry.satelliteCount = i;
                was.length = i;
                cutAt = now;
            }
        }
    }
    expect(cutAt).toBeGreaterThan(0);
    expect(splitsAfter).toBeGreaterThan(0);
});
