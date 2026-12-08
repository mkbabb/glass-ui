import type { CancellationToken } from "../types.js";
export declare function createCancellationToken(): CancellationToken;
/** Resolves `true` if elapsed normally, `false` if cancelled. */
export declare function sleep(ms: number, token: CancellationToken): Promise<boolean>;
/** Uniform noise around base: `base * (1 + uniform(-variance, +variance))`, clamped to [min, max]. */
export declare function stochasticDelay(base: number, variance: number, min?: number, max?: number): number;
/** Accelerating backspace delay: gets faster with each consecutive backspace. */
export declare function backspaceDelay(base: number, variance: number, index: number, acceleration: number): number;
/** Pick n-gram size. Fixed number passthrough, or geometric distribution biased small. */
export declare function pickNgramSize(config: number | {
    min: number;
    max: number;
}): number;
/** Uniform random integer in [min, max] (inclusive). */
export declare function randomInRange(min: number, max: number): number;
