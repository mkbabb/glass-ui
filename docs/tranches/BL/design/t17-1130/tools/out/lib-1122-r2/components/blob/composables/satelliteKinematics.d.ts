import type { SatelliteInternal } from "../types.js";
/**
 * The stateless satellite KINEMATICS leaf — the
 * orbit, eccentricity, wobble math.
 *
 * Every function here is PURE: it takes the PRNG, the geometry, and the tempo
 * clock as EXPLICIT parameters and owns NO closure state, NO `SpringProgress`,
 * NO Vue reactivity, and NO module-level mutable state. The satellite pool +
 * the phase state-machine live in the driver (`useBlobSatellites.ts`), which
 * COMPOSES these — one writer of the satellite state (the driver), and the
 * kinematics math beside it (this leaf). The `rng` is passed IN, never owned:
 * the seed, reseed discipline stays with the stateful driver.
 */
declare function createSatellite(rng: () => number, index: number, orbitRadius: number, eccentricity: number, now: number): SatelliteInternal;
declare function orbitPos(s: SatelliteInternal, now: number, orbitSpeedScale: number, wobbleScale: number): {
    x: number;
    y: number;
};
declare function randomizeOrbit(s: SatelliteInternal, rng: () => number, orbitRadius: number, eccentricity: number, now: number): void;
export { createSatellite, orbitPos, randomizeOrbit };
