import type { BlobMood, BlobConfig } from "./types.js";
/**
 * Blob — a gooey metaball creature on a WebGPU/WebGL2 canvas.
 *
 * Renders a pulsing SDF body with orbiting satellites that periodically merge in,
 * get absorbed, then re-emerge. Mood, pointer-attraction and a deterministic
 * satellite system drive the motion. The renderer composes the `createGpuSubstrate`
 * picker — the WebGPU-first `metaball.wgsl` primary OR the WebGL2 `metaball.frag`
 * fallback, selected once by `navigator.gpu`
 * feature-detect; it never bootstraps its own context.
 *
 * Color is resolved INTERNALLY through the `/color` leaf (`cssToOklch →
 * oklchToGammaRgb`): the blob paints the GAMMA-sRGB triple of the `color` prop. A
 * `lab()`/`oklch()`/`hsl()`/hex string resolves correctly; a `var(--token)` is
 * un-wrapped to a concrete string by the SFC's `resolveTokenColor` leaf BEFORE the
 * renderer sees it (the DOM-free renderer contract).
 *
 * Config is resolved with a loud discipline: either
 * `provide(BLOB_CONFIG_KEY, cfg)` from an ancestor OR pass an explicit `config`
 * prop. A mount with NEITHER throws — there is no silent reactive-defaults
 * synthesis. A consumer that genuinely wants the stock tuning passes
 * `BLOB_CONFIG_DEFAULTS` explicitly.
 */
type __VLS_Props = {
    /** Base CSS color string (a `var()`/`oklch()`/`lab()`/`hsl()`/hex form; resolved
     *  internally through the `/color` leaf to a gamma-sRGB triple). */
    color: string;
    /**
     * REQUIRED unless an ancestor `provide(BLOB_CONFIG_KEY, …)` supplies it.
     * The metaball tuning. Pass `BLOB_CONFIG_DEFAULTS` for the stock look.
     */
    config?: BlobConfig;
    /** Extra seed string mixed into the satellite PRNG for a unique-but-reproducible system. */
    seed?: string;
    /**
     * Declarative WCAG 2.2.2 pause seam. `v-model:paused` parks the
     * render loop (the substrate's `manual` suspend) when `true` and restarts it when
     * `false`. This is the EXACT shape `<DockBackgroundToggle>` wears — wire its
     * `@update:paused` to this `v-model` and the blob's animation stops/starts for ALL
     * users. The imperative `pause()`/`resume()` defineExpose handles bind the SAME
     * renderer seam (no parallel pause path); the prop owns the default.
     */
    paused?: boolean;
    /**
     * Accessible name for the optional press surface. Omit it for a decorative,
     * listener-free Blob; provide it to render a native button that owns pointer,
     * touch, Enter, and Space activation.
     */
    pressLabel?: string;
    /** Disables the optional press surface and pointer response. */
    disabled?: boolean;
};
declare function nudge(): void;
declare function setMood(m: BlobMood): void;
declare function pulse(): void;
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {
    nudge: typeof nudge;
    setMood: typeof setMood;
    pulse: typeof pulse;
    currentMood: Readonly<import("vue").Ref<BlobMood, BlobMood>>;
    pause: () => void;
    resume: () => void;
    settled: Readonly<import("vue").Ref<boolean, boolean>>;
    settledFrame: Readonly<import("vue").Ref<import(".").BlobSettledFrame | null, import(".").BlobSettledFrame | null>>;
    rendererStatus: Readonly<import("vue").Ref<import("../../index.js").RendererStatus, import("../../index.js").RendererStatus>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: () => any;
    rendererStatus: (status: import("../../index.js").RendererStatus) => any;
    "update:paused": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: (() => any) | undefined;
    onRendererStatus?: ((status: import("../../index.js").RendererStatus) => any) | undefined;
    "onUpdate:paused"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
