/**
 * Aurora frame loop — the per-frame draw + the render-demand gate.
 *
 * the retired `cursorModel.ts` is GONE. The cursor is now the mapped
 * readout of the SHARED `usePointerVelocityField` (`auroraCursorMapping`): the mass-spring
 * attractor is the cursor position, `engagement · strength` the attraction (so the
 * cursor-local luminance lean reads on the `smooth` medium, not a dead swirl axis), with
 * the derived burst folded into that strength on the CPU. The field is FED `tick(deltaMs)`
 * from THIS loop (the one-loop discipline — no own
 * rAF) and FREEZES under PRM via the MASTER TEMPO SCALAR (`tick(0)`).
 *
 * `drawFrame` re-sends the per-frame cursor + time uniforms and issues the single
 * full-screen-triangle draw. `needsAnimation` is the demand gate: `false` under
 * reduced-motion (the static frame draws once, then parks), `false` at steady-state (no
 * drift axis above its own amplitude floor AND the field settled — the next frame is
 * pixel-identical), and `true` while drift is live or the field is still easing
 * (engagement, speed, burst, attractor motion above ε). The drift half is
 * `isAuroraDriftLive` — the ONE predicate this loop and both WGSL loops share.
 */
import type { UniformLocations } from "./glSetup.js";
import type { AuroraCursorUniforms } from "./uniformBridge.js";
import { type AuroraConfig } from "../constants/presets.js";
import type { UsePointerVelocityField } from "../../../composables/motion/pointer/usePointerVelocityField.js";
/** The at-rest scalars a config-less cursor read seeds (strength ceiling + influence radius). */
export interface AuroraCursorScalars {
    /** The active-strength ceiling (cfg.strength; scaled by engagement). */
    strength: number;
    /** The influence radius (0.05..0.5). */
    radius: number;
    /** The bounded contribution of the pointer-field burst. */
    amplitude: number;
}
export interface FrameLoopDeps {
    gl: WebGL2RenderingContext;
    prog: WebGLProgram;
    uniforms: UniformLocations;
    /**
     * the shared viz-pointer-physics field (the ONE cursor source). FED
     * `tick(deltaMs)` from THIS callback (the one-loop discipline — no own rAF). The
     * `auroraCursorMapping` projects its readout onto the `uCursor*` uniforms.
     */
    pointerField: UsePointerVelocityField;
    /** The cursor strength ceiling + radius (the runtime's imperative setters write these). */
    getCursorScalars: () => AuroraCursorScalars;
    /** The live config (drift uniforms gate the demand loop). */
    getConfig: () => AuroraConfig;
    /** Reduced-motion intent — parks the loop after one static frame. */
    getReducedMotion: () => boolean;
    /** Resolve shader time without altering the pointer field's real frame delta. */
    getRenderTime: (elapsedSec: number) => number;
}
export interface FrameLoop {
    /** Advance the field THEN draw — the per-frame step. */
    frame: (timeSec: number) => void;
    /** Demand gate — is there live motion to render on the next frame? */
    needsAnimation: () => boolean;
}
/**
 * Map an ALREADY-TICKED shared pointer field onto the aurora `uCursor*` uniform shape (the
 * ONE cursor projection both backends — WebGL2 frameLoop + WGSL wgpuSetup — share). The
 * iOS-27 gel snap-back augments the field burst before `auroraCursorMapping` folds it
 * into strength. Both shader engines consume the resulting four-value cursor shape.
 */
export declare function mapAuroraCursor(pointerField: UsePointerVelocityField, scalars: AuroraCursorScalars, tempo: number): AuroraCursorUniforms;
/**
 * The demand-gate liveness over the shared field state (the retired `cursorIsLive` over the
 * field) — engaged, moving, bursting, attractor mid-settle.
 */
export declare function auroraFieldLive(pointerField: UsePointerVelocityField): boolean;
export declare function createFrameLoop(deps: FrameLoopDeps): FrameLoop;
