/**
 * Aurora uniform bridge — the reactive-config → GL-uniform translation seam.
 *
 * Owns the sealed enum↔shader-int dispatch maps and the per-config uniform upload.
 * Each map is `as const` constrained by a `satisfies Record<Union, number>` so a
 * NEW union member is a COMPILE error until it gets a slot — no silent stale-Record
 * gap where a fresh enum value uploads `undefined`.
 *
 * Crayon is a first-class medium (`uMedium == 4`), not a stroke mode: the
 * shader has a dedicated `mediumCrayon()` body (DRY wax-on-tooth). `MEDIUM_ID` carries
 * the `crayon: 4` slot and `StrokeMode` no longer has a `crayon` member — the legacy
 * `oil` + `strokeMode:"crayon"` peer-route is REMOVED (clean break); a crayon surface
 * selects `medium:"crayon"`.
 *
 * The pre-allocated upload buffers live in the bridge: a slider drag refills them
 * in place rather than allocating ~8 Float32Arrays per frame.
 */
import type { OklchStop } from "../../../composables/color/index.js";
import type { UniformLocations } from "./glSetup.js";
/**
 * the aurora cursor UNIFORM shape (the `uCursor*` upload inputs). The
 * retired `cursorModel.ts` `CursorState` is GONE — the cursor is now the mapped readout of
 * the shared `usePointerVelocityField` (`auroraCursorMapping`): x/y = the mass-spring
 * attractor (0..1, CSS-top — the bridge flips Y), and strength is the CPU-folded steady
 * engagement plus bounded burst. Both engines consume the same four values.
 */
export interface AuroraCursorUniforms {
    x: number;
    y: number;
    strength: number;
    radius: number;
}
export declare const AURORA_CURSOR_UNIFORM_REST: AuroraCursorUniforms;
import { type AuroraConfig } from "../constants/presets.js";
export declare const MEDIUM_ID: {
    readonly smooth: 0;
    readonly pastel: 1;
    readonly watercolor: 2;
    readonly oil: 3;
    readonly crayon: 4;
    readonly vangogh: 5;
    readonly "oil-pastel": 6;
    readonly kuwahara: 7;
    readonly metal: 8;
    readonly "metal-gradient": 9;
};
export declare const HUE_PATH_ID: {
    readonly shorter: 0;
    readonly longer: 1;
    readonly increasing: 2;
    readonly decreasing: 3;
};
export declare const FLOW_ID: {
    readonly none: 0;
    readonly radial: 1;
    readonly swirl: 2;
    readonly diagonal: 3;
    readonly multi: 4;
    readonly tensor: 5;
};
export declare const STROKE_ORIENT_ID: {
    readonly flow: 0;
    readonly tensor: 1;
};
export declare const WARP_ID: {
    readonly fbm: 0;
    readonly cellular: 1;
    readonly hybrid: 2;
    readonly curl: 3;
};
export declare const AURORA_CATCH_LIGHT_ANCHOR: OklchStop;
/**
 * The effective `uMedium` integer for a config: a pure identity map over the
 * medium union (the `oil` + `strokeMode:"crayon"` peer-route is REMOVED; crayon is its
 * own first-class `medium:"crayon"`). `medium` is total over `MEDIUM_ID` (the
 * `satisfies` guarantees it), so this never resolves `undefined`.
 */
export declare function resolveMediumId(cfg: AuroraConfig): number;
/**
 * The `uStrokeOrient` integer for a config. The painterly mediums (`vangogh`,
 * `oil-pastel`, `crayon`) FORCE the structure-tensor orientation regardless of the
 * config's `strokeOrient` field — their marks must hug the color zones (the
 * congruent-to-real-works contract). Every other medium honors the config's
 * `strokeOrient` (default `"flow"`). `kuwahara` also forces
 * tensor: the anisotropic Kuwahara kernel is squeezed along the structure-tensor
 * minor eigenvector, so the orientation source must be the tensor field.
 */
export declare function resolveStrokeOrientId(cfg: AuroraConfig): number;
/**
 * Build the per-config uniform uploader bound to a program's uniform location
 * cache + cursor state. Returns `uploadConfig` — call it to push a fresh
 * `AuroraConfig` into the live program. The cursor uniforms are initialised here
 * and re-sent per frame by the frame loop.
 *
 * Y-origin: config authoring is CSS-top-origin (0 = top); the bridge flips Y at
 * the uniform boundary (`flipY`).
 */
export declare function createUniformBridge(gl: WebGL2RenderingContext, prog: WebGLProgram, U: UniformLocations, opaquePresentation?: boolean): (cfg: AuroraConfig) => void;
