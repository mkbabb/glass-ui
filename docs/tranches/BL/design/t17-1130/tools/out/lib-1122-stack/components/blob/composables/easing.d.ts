/** Quadratic ease-in-out (the useBlobMood mood cross-fade curve). */
export declare function easeInOut(t: number): number;
/** Quadratic ease-in (the satellite spawn ramp). */
export declare function easeIn(t: number): number;
/** Quadratic ease-out (the satellite retract ramp). */
export declare function easeOut(t: number): number;
/** The end of the fission beat's anticipation (its gather), as a fraction of the beat. */
export declare const FISSION_GATHER_END = 0.3;
export declare function fissionSnap(t: number): number;
