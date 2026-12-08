import type { OklchStop } from "../../composables/color/index.js";
import { type BasisComponent } from "./math.js";
import { type FourierFieldConfig } from "./constants.js";
import type { RendererStatus } from "../../composables/glass/webgpu/rendererStatus.js";
/**
 * FourierField — the drawing machine.
 *
 * Aurora is weather and the blob is a creature; this one is the substrate whose motion is
 * a CHECKABLE CLAIM. Every frame is the truncated inverse transform of a fixed spectrum,
 * `Σ c_k·e^{2πikt}`, and a reader can verify it: the rings are the terms, the chain is the
 * sum, the head is where the parameter currently is. Nothing decorative moves.
 *
 * The two payoffs are CLOSURE — every index is an integer, so the figure completes exactly
 * at `t = 1` — and ASSEMBLY — the spectrum is amplitude-ordered, so every step of the N
 * axis adds the largest remaining correction rather than the next arbitrary frequency.
 *
 * WebGPU only. There is one renderer, because a second one would be a second paint law,
 * and where WebGPU is absent the field declares it and paints nothing.
 */
type __VLS_Props = {
    /** The author config. Defaults to the shipped identity. */
    config?: FourierFieldConfig;
    /** An explicit spectrum. When absent, the config's `source` decides. */
    spectrum?: readonly BasisComponent[];
    /** Resolve the ramp as OKLCh (the studio themes it). Wins over `color`. */
    getPalette?: () => OklchStop[];
    /** Ambient-consumer colour seam — a token or a literal; derives a two-stop ramp. */
    color?: string;
    /** Seed for the generated spectrum. */
    seed?: string;
    /** Hold the clock. The figure stays live; only time stops. */
    freeze?: boolean;
    /**
     * The pointer scrubs and flicks the clock, and the host becomes a real slider.
     * `false` is the decor mount: no listeners, no role, no tab stop.
     */
    interactive?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {
    backend: () => import("../../index.js").GpuBackend;
    pause: () => void;
    resume: () => void;
    wake: () => void;
    setHeadT: (t: number) => void;
    /** The live loop parameter. Unwrapped on the exposed proxy, so a transport binds it. */
    headT: Readonly<import("vue").Ref<number, number>>;
    flick: (turnsPerSec: number) => void;
    rendererStatus: Readonly<import("vue").Ref<RendererStatus, RendererStatus>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    rendererStatus: (status: RendererStatus) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onRendererStatus?: ((status: RendererStatus) => any) | undefined;
}>, {
    seed: string;
    freeze: boolean;
    interactive: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
