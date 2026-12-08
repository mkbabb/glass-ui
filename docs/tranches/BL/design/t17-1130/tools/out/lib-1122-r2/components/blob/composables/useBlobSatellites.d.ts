import type { BlobConfig, MetaballSource, MoodParams } from "../types.js";
/**
 * The satellite system — a small pool of orbiting metaball sources that
 * periodically merge into the body, get absorbed, then re-emerge on a fresh
 * orbit. Deterministic given `initialColor` (seeds the PRNG); `reseed` rekeys it.
 */
export declare function useBlobSatellites(config: BlobConfig, initialColor: string): {
    sources: MetaballSource[];
    tick: (now: number, mood: MoodParams, frozen?: boolean, wallMs?: number) => void;
    nudge: () => void;
    reseed: (color: string) => void;
    onPinch: (cb: (impulse: number) => void) => void;
    isQuiescent: () => boolean;
    nextEventMs: (now: number) => number;
    fading: () => boolean;
};
export type BlobSatelliteSystem = ReturnType<typeof useBlobSatellites>;
