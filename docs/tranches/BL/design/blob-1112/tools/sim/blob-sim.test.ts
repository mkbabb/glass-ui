// The blob lane's math film: drives the shipped satellite system and mood arc at 60 Hz
// on a config, as the renderer's resolveFrame drives them at rest (no pointer, tempo 1),
// and records every frame where a satellite's centre moves farther than the orbit can
// carry it in one frame. Each such frame names the phase change it happened on.
// Copied into <tree>/tests/__bl/ by sim.sh; writes BL_SIM_OUT.
import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { useBlobSatellites } from "../../src/components/blob/composables/useBlobSatellites";
import { useBlobMood } from "../../src/components/blob/composables/useBlobMood";
import { BLOB_CONFIG_DEFAULTS, type BlobConfig } from "../../src/components/blob/types";

function hero(): BlobConfig {
    const b = structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig;
    return {
        ...b,
        geometry: { ...b.geometry, bodyRadius: 0.29, orbitRadius: 0.4, satelliteRadius: 0.15, eccentricity: 0.03, satelliteCount: 4 },
        surface: { ...b.surface, fissionAmp: 0.8, shadow: false },
    };
}

type MoodCue = [number, "idle" | "happy" | "curious" | "sleepy" | "excited"];

function film(cfg: BlobConfig, seed: string, seconds: number, wrapperPx: number, cues: MoodCue[] = []) {
    const mood = useBlobMood();
    // The angular speed of each orbiting satellite, frame to frame (rad/s): the orbit
    // asks for 0.08 to 0.24 rad/s times the mood's 0.58 to 2.2.
    const spin: number[] = [];
    const prevAngle: (number | null)[] = [];
    const sats = useBlobSatellites(cfg, seed);
    const dt = 1000 / 60;
    let sim = 0;
    const prev: { x: number; y: number; phase: string }[] = [];
    const steps: number[] = [];
    const events: Record<string, unknown>[] = [];
    const transitions: Record<string, number> = {};
    for (let f = 0; f < seconds * 60; f++) {
        sim += dt;
        for (const [at, m] of cues) if (Math.abs(sim - at * 1000) < dt / 2) mood.setMood(m);
        mood.update({ pointerActive: false, clicked: false, idleMs: sim });
        mood.tick(dt);
        const phasesBefore = (sats as unknown as { sources: unknown[] }).sources.length;
        void phasesBefore;
        sats.tick(sim, mood.params.value);
        const internals = sats.sources;
        for (let i = 0; i < internals.length; i++) {
            const s = internals[i]!;
            const p = prev[i];
            const phase = s.fissioning ? "fissioning" : s.opacity === 0 ? "absorbed" : "other";
            if (p && f > 0) {
                const d = Math.hypot(s.x - p.x, s.y - p.y) * wrapperPx;
                if (s.opacity > 0 && p.phase !== "absorbed") steps.push(d);
                if (d > 2 && s.opacity > 0) {
                    const key = `${p.phase}->${phase}`;
                    transitions[key] = (transitions[key] ?? 0) + 1;
                    events.push({
                        t: Math.round(sim),
                        sat: i,
                        from: p.phase,
                        to: phase,
                        stepPx: Math.round(d * 10) / 10,
                        fromR: Math.round(Math.hypot(p.x, p.y) * 1000) / 1000,
                        toR: Math.round(Math.hypot(s.x, s.y) * 1000) / 1000,
                        angleDeg: Math.round(((Math.atan2(s.y, s.x) - Math.atan2(p.y, p.x)) * 180) / Math.PI),
                        mood: mood.currentMood.value,
                    });
                }
            }
            prev[i] = { x: s.x, y: s.y, phase };
            const orbiting = !s.fissioning && s.opacity === 0.75 && s.radius === cfg.geometry.satelliteRadius;
            const ang = orbiting ? Math.atan2(s.y, s.x) : null;
            const pa = prevAngle[i];
            if (ang !== null && pa !== null && pa !== undefined) {
                let d = ang - pa;
                if (d > Math.PI) d -= 2 * Math.PI;
                if (d < -Math.PI) d += 2 * Math.PI;
                spin.push((d * 1000) / dt);
            }
            prevAngle[i] = ang;
        }
    }
    steps.sort((a, b) => a - b);
    const q = (p: number) => Math.round(steps[Math.floor(p * (steps.length - 1))]! * 1000) / 1000;
    const fast = spin.filter((w) => w > 1.0).length;
    const back = spin.filter((w) => w < -0.2).length;
    const r3 = (n: number) => Math.round(n * 1000) / 1000;
    return {
        seed,
        seconds,
        wrapperPx,
        cues,
        stepPx: { median: q(0.5), p99: q(0.99), p999: q(0.999), max: q(1) },
        spin: { frames: spin.length, maxRadPerS: r3(Math.max(...spin)), minRadPerS: r3(Math.min(...spin)), over1RadPerS: fast, backwardUnder0_2: back },
        transitions,
        events,
    };
}

it("films the satellites", () => {
    const out = process.env.BL_SIM_OUT!;
    const cells = {
        hero: [film(hero(), "oklch(0.62 0.15 250)", 600, 180), film(hero(), "#3a7bd5", 600, 180)],
        defaults: [film(structuredClone(BLOB_CONFIG_DEFAULTS) as BlobConfig, "oklch(0.62 0.15 250)", 600, 180)],
        // color's moods on a visit: a hover (curious), a scrub (excited), rest (sleepy), a
        // save (happy), then the arc again.
        moods: [
            film(hero(), "oklch(0.62 0.15 250)", 90, 180, [[20, "curious"], [26, "excited"], [32, "sleepy"], [45, "happy"], [55, "idle"], [70, "excited"], [74, "sleepy"]]),
        ],
    };
    writeFileSync(out, JSON.stringify(cells, null, 1));
});
