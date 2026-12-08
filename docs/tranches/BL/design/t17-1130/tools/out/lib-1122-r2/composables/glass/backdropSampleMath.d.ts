/** WCAG relative luminance of an sRGB triple [0..255]. */
export declare function relLuminance(r: number, g: number, b: number): number;
/**
 * Composite a straight-alpha sRGB pixel [r,g,b] at coverage `a` (0..1) OVER an
 * opaque sRGB `underlay` triple → the resolved opaque sRGB [r,g,b] (source-over).
 * The animated field is a TRANSLUCENT canvas; the perceived backdrop is the field
 * painted over the REAL opaque page beneath it, so the underlay MUST be the actual
 * page color — a dark page and a light page under the SAME translucent field yield
 * DISTINCT composited luma. A hardcoded white underlay collapses that distinction
 * (the born-RED). This is the luma→tint axis input, NOT a second opacity axis.
 */
export declare function compositeOver(r: number, g: number, b: number, a: number, underlay: readonly [number, number, number]): [number, number, number];
/** Parse a `rgb()/rgba()` string → [r,g,b,a] (the un-wrapped concrete form). */
export declare function parseRgb(str: string): [number, number, number, number] | null;
export declare function isCanvas(v: unknown): v is HTMLCanvasElement;
