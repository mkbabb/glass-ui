/** Mulberry32 — fast 32-bit seeded PRNG. Returns a `() => number` in [0, 1). */
export declare function mulberry32(seed: number): () => number;
/** Simple string → u32 hash (djb2). */
export declare function hashString(str: string): number;
