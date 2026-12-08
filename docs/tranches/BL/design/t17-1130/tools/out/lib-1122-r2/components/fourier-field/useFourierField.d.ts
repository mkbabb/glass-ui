import { type Ref } from "vue";
import { type GpuBackend, type RendererStatus } from "../../composables/glass/webgpu/useGpuSubstrate.js";
import type { OklchStop } from "../../composables/color/index.js";
import { type FourierFieldConfig } from "./constants.js";
import type { MintedSpectrum } from "./renderer/mint.js";
export interface UseFourierFieldOptions {
    config: FourierFieldConfig;
    /** The minted spectrum (identity-stable until the source or seed changes). */
    getSpectrum: () => MintedSpectrum;
    /** The resolved palette stops as OKLCh. */
    getPalette: () => OklchStop[];
    /**
     * Whether the pointer drives the clock. ONE authority — the component's own
     * `interactive` prop — read live rather than copied into the config.
     */
    interactive: () => boolean;
    /** Hold the clock at its current parameter and never advance. */
    freeze?: () => boolean;
    /** `"capture"` → renderAt-only (the deterministic capture path). Default `"live"`. */
    mode?: "live" | "capture";
}
/** The handle a consumer wires its lifecycle and its transport against. */
export interface FourierFieldHandle {
    /** The resolved backend. Always `"webgpu"` where the field paints at all. */
    readonly backend: GpuBackend;
    /** Park the loop (the pause seam). */
    pause: () => void;
    /** Re-arm the loop. */
    resume: () => void;
    /** Re-arm a parked loop on demand. */
    wake: () => void;
    /** The live `prefers-reduced-motion: reduce` state. */
    readonly reducedMotion: boolean;
    /** The current loop parameter `head_t ∈ [0,1)`. */
    readonly headT: number;
    /**
     * The same parameter as a REACTIVE read, refreshed off the one clock at a rate a
     * reader (or a screen reader) can follow. It is a sample of the frame loop, never a
     * second one.
     */
    readonly headTLive: Readonly<Ref<number>>;
    readonly rendererStatus: Readonly<Ref<RendererStatus>>;
    /** Scrub the clock directly. Takes no spring — a hand's position is not a physics event. */
    setHeadT: (t: number) => void;
    /** Inject one flick impulse, in turns per second. Capped and floored like any other. */
    flick: (turnsPerSec: number) => void;
    dispose: () => void;
}
export declare function useFourierField(canvasRef: Ref<HTMLCanvasElement | null>, options: UseFourierFieldOptions): FourierFieldHandle;
