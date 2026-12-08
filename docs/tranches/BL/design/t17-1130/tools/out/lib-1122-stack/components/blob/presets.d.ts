import type { BlobConfig } from "./types.js";
/** OKLab-L ink-floor bracket expressed as `[min, max]`. */
export declare const LIGHTNESS_FLOOR_BRACKET: readonly [number, number];
/** The default derived-palette OKLab-L floor (mid-bracket). */
export declare const LIGHTNESS_FLOOR_DEFAULT = 0.15;
/**
 * Clamp a lightness-floor value into the {@link LIGHTNESS_FLOOR_BRACKET} `[0.12, 0.20]`.
 * A non-finite, omitted value resolves to {@link LIGHTNESS_FLOOR_DEFAULT} (0.15). Pass
 * the result to `deriveBlobPalette`'s `lightnessFloor` so a consumer/HERO body never
 * derives below the ink floor NOR above the deep-body ceiling — the bracket is the
 * contract, the atom is the knob.
 */
export declare function clampLightnessFloor(v?: number): number;
export declare const BLOB_HERO: BlobConfig;
