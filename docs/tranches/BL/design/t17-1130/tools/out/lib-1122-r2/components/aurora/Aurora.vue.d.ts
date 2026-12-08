import type { AuroraRuntimeOptions } from "./composables/runtime.js";
import { type AuroraConfig } from "./constants/presets.js";
import { type AuroraRenderMode } from "./constants/renderMode.js";
import type { RendererStatus } from "../../composables/glass/webgpu/rendererStatus.js";
/**
 * Aurora — a painterly procedural background.
 *
 * Renders into a single canvas sized to its container via ResizeObserver.
 * Config is reactive; the composable watches it deeply and re-uploads
 * uniforms on change. Cursor interaction is deliberately not wired here —
 * use `useCursorInteraction` (or call the exposed `setCursor` API) against
 * the container element so the consumer controls pointer policy.
 *
 * Lazy-arm: by default GPU initialization is deferred past the consumer's
 * first paint. Until the runtime arms, a palette-derived GROUND placeholder
 * (`auroraFallbackGround`, the field-sampled nuclei glow) paints the first frame
 * with zero JS and zero GPU; the canvas cross-fades in over it once armed. The
 * ground is derived from the same palette and nuclei the GPU path uploads, so
 * frame 0 is palette-colored and the live canvas warms into it without a tone
 * jump. The placeholder stays mounted underneath as the natural static surface.
 * Capture and thumbnail-baking consumers pass `runtimeOptions.initStrategy: "eager"` (or
 * `mode: "capture"`) to begin acquisition immediately, then await `armAsync()`
 * before reading a deterministic frame.
 *
 * Device/context and shader setup failures remain explicit through
 * `rendererStatus`. Pass `onInitError` (or install Vue's app error handler) to
 * receive the attributed error as well. A failed runtime never marks the live
 * canvas armed, so the palette ground remains visible.
 *
 * `opacityCeiling` is the outer compositing envelope:
 * `1.0` (default) for hero surfaces, `~0.5` for quiet content-over-aurora
 * routes where form/text density would otherwise compete with the drift.
 * It applies once around the stacked placeholder + canvas field so their
 * internal cross-fade rides under the clamped ceiling and the config's pigment
 * `alpha` remains an orthogonal authoring concern.
 */
type __VLS_Props = {
    /**
     * Aurora field configuration (palette, nuclei, warp, media). Optional —
     * omit it and the canonical `DEFAULT_AURORA_CONFIG` painterly look
     * renders. Pass a full config to author a custom field,
     * or a preset object from `./constants/presets`. The default is supplied via a
     * `withDefaults` factory so each mount gets its own (un-shared) object.
     */
    config?: AuroraConfig;
    runtimeOptions?: AuroraRuntimeOptions;
    onInitError?: (err: Error) => void;
    /**
     * Adaptive render substrate. The warm wash always composites; only the
     * substrate adapts:
     *   - `"webgl"` — arm the animated GPU path; the runtime prefers WebGPU
     *     and supports WebGL2.
     *   - `"css"`   — never arm a GPU; the `auroraFallbackGround` palette-
     *     derived ground stays the permanent surface (the warm wash
     *     composites, it just does not animate).
     *   - `"auto"` (default) — resolves to `"webgl"` on every device EXCEPT a
     *     detected SOFTWARE renderer (SwiftShader, llvmpipe, MS Basic Render),
     *     which falls to `"css"` (the page-wedging-software-raster guard and sole
     *     `"css"` signal). Reduced motion is handled solely by
     *     the substrate's live `matchMedia` freeze (one static frame then park,
     *     re-arms on un-reduce). Resolved once at setup; SSR, missing-API safe
     *     (assumes capable → `"webgl"` when the probes are unavailable).
     */
    renderMode?: AuroraRenderMode;
    /**
     * Per-route aurora saturation clamp.
     *
     * The config's `alpha` field is pigment opacity for the painted image.
     * Live presentation applies it once as canvas opacity over the palette
     * ground; capture keeps it in the transparent GPU buffer. `opacityCeiling`
     * is the *outer envelope* — the
     * maximum compositing opacity the aurora surface (placeholder +
     * canvas) is allowed to reach against page content. It applies once
     * to their shared root; the internal cross-fade remains a full `0` to
     * `1` handoff.
     *
     * Defaults to `1.0` (the dial route — full brand register). Quiet
     * content-over-aurora routes (survey, thankyou, admin-login) opt in
     * to `0.5` so the drift recedes behind form/text density. Clamped to
     * `[0, 1]` defensively.
     */
    opacityCeiling?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {
    config: AuroraConfig;
    canvasRef: import("vue").Ref<HTMLCanvasElement | null, HTMLCanvasElement | null>;
    setCursor: (x: number, y: number, strength?: number) => void;
    clearCursor: () => void;
    setCursorRadius: (r: number) => void;
    renderAt: (t: number) => void;
    pause: () => void;
    resume: () => void;
    isArmed: Readonly<import("vue").Ref<boolean, boolean>>;
    isSettled: Readonly<import("vue").Ref<boolean, boolean>>;
    rendererStatus: Readonly<import("vue").Ref<RendererStatus, RendererStatus>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    rendererStatus: (status: RendererStatus) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onRendererStatus?: ((status: RendererStatus) => any) | undefined;
}>, {
    config: AuroraConfig;
    renderMode: AuroraRenderMode;
    opacityCeiling: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
