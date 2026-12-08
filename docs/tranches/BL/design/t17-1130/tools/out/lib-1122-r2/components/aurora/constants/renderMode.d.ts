export type AuroraRenderMode = "webgl" | "css" | "auto";
/**
 * Detect a SOFTWARE, CPU WebGL renderer (SwiftShader, llvmpipe, the Microsoft
 * Basic Render Driver) through the shared `probeWebGL2Renderer` capability helper,
 * so this consumer does not create another context.
 *
 * A full-viewport WebGL2 surface is a
 * compositor layer the rasteriser must re-raster on every composite. On a
 * software rasteriser that per-composite cost is so high that a REAL pointer
 * interaction — which forces a composite — starves the renderer's input ack and
 * the page goes UNRESPONSIVE (the headless-Chromium hang; the same severe jank a
 * GPU-blocklisted user feels). Neither a frame-cadence cap, a backing-store
 * shrink, nor a reduced-motion park cures it (all keep the live GL layer);
 * ONLY *not creating the WebGL surface* does. So a software renderer takes the
 * `"css"` substrate — the static gradient placeholder is a complete render of the
 * same palette, composites cheaply, and never stalls input. A blocklisted-GPU
 * user gets a smooth atmosphere instead of a janky/hanging one.
 *
 * A `null` probe (no WebGL2, extension masked, throw) returns `false` — we
 * never downgrade a renderer we cannot PROVE is software (the `"css"` path is the
 * conservative-but-lossy choice, so a false miss keeps the richer default).
 */
export declare function isSoftwareWebGLRenderer(): boolean;
/**
 * Resolve-mode options. The software-raster guard is the safe default; the named
 * escape is `forceWebGLUnderSoftwareRaster`.
 */
export interface ResolveRenderModeOptions {
    /**
     * Opt OUT of the universal software-raster guard. When `true`, a forced
     * `mode:"webgl"`/`mode:"capture"` arm ARMS the live WebGL2 surface even on a
     * detected software renderer (SwiftShader, llvmpipe, MS Basic Render) — for
     * a deterministic test that ACCEPTS the per-composite raster cost. Default
     * `false`: the guard is the SAFE default (a software-raster signal forces
     * `"css"` regardless of the requested mode, so a consumer who pins
     * `mode:"webgl"` on a headless, GPU-blocklisted device gets the static
     * ground, never the page-wedging hang). The escape is NAMED + recorded,
     * never silent.
     */
    forceWebGLUnderSoftwareRaster?: boolean;
}
/**
 * Resolve `"auto"` to a concrete substrate per device tier and apply the
 * software-raster guard to every GPU-arming mode.
 *
 * A software WebGL renderer (SwiftShader, llvmpipe, or MS Basic Render) forces `"css"`
 * for ANY WebGL-ARMING requested mode (`"webgl"` OR `"auto"`), not only `"auto"`.
 * A full-viewport software-rastered GL layer is so expensive to re-raster on every
 * composite that a pointer interaction starves the renderer's input ack and the
 * page becomes unresponsive. A consumer that pins `mode:"webgl"` or
 * `mode:"capture"` on such a device must still fall to the static ground, so the
 * probe runs BEFORE the `mode !== "auto"` short-circuit when the requested mode
 * would arm WebGL. The single ESCAPE is `options.forceWebGLUnderSoftwareRaster`
 * (default `false` — the guard is the safe default).
 *
 * `"auto"` arms the GPU unless the software-renderer guard fires. Core-count and
 * save-data heuristics do not select a static substrate.
 *
 * Reduced-motion is handled SOLELY by the substrate's live `matchMedia` freeze
 * (`createCanvasLifecycle` paints one static frame then parks and re-arms on
 * un-reduce), not by changing render mode. The only automatic `"css"` signal is
 * the software-raster guard.
 *
 * `isSoftwareWebGLRenderer()` returns `false`
 * on a real GPU (or a null probe — never a false downgrade), so a forced
 * `mode:"webgl"` on hardware passes through exactly as before.
 *
 * SSR, missing-API safe: if `navigator`, `window`, the probes are
 * unavailable we ASSUME a capable device and resolve `"webgl"` (the warm wash
 * still composites either way — the only question is whether it animates).
 *
 * Called ONCE at component setup — the device tier is a mount-time decision,
 * not a reactive one (a connection-type flip mid-session does not re-resolve;
 * the consumer remounts to re-evaluate, matching the deferred-arm contract).
 */
export declare function resolveRenderMode(mode: AuroraRenderMode, options?: ResolveRenderModeOptions): "webgl" | "css";
