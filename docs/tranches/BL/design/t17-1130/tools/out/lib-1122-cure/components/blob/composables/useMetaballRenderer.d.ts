import { type Ref } from "vue";
import { type RendererStatus } from "../../../composables/glass/webgpu/useGpuSubstrate.js";
import type { BlobConfig } from "../types.js";
import type { BlobMoodSystem } from "./useBlobMood.js";
import type { BlobPointer } from "./useBlobPointer.js";
import type { BlobSatelliteSystem } from "./useBlobSatellites.js";
import { type BlobSettledFrame } from "./blobSimulation.js";
interface UseMetaballRendererOptions {
    canvasRef: Ref<HTMLCanvasElement | null>;
    /** The base color, ALREADY un-wrapped to a CONCRETE string by the SFC (DOM-free). */
    color: Ref<string>;
    /**
     * The Fresnel rim color, ALREADY un-wrapped to a CONCRETE string by the SFC
     * The renderer does not reach the DOM for the `var()` cascade;
     * the SFC's `resolveTokenColor` leaf does ALL un-wrapping before the renderer sees
     * it). A `var(--token)` rim arrives here already resolved to `rgb(...)`.
     */
    rimColor: Ref<string>;
    /**
     * The multi-stop palette, already unwrapped to concrete strings by the SFC.
     * An empty list falls back to the base color (`uStopCount <= 1`).
     */
    paletteStops: Ref<string[]>;
    /**
     * the OPTIONAL per-satellite explicit shades,
     * ALREADY un-wrapped to CONCRETE strings by the SFC (mirroring `paletteStops`).
     * Absent/EMPTY → the derived palette shade (the GL seam stays OFF, byte-identical).
     */
    satelliteColors?: Ref<string[]>;
    mood: BlobMoodSystem;
    pointer: BlobPointer;
    satellites: BlobSatelliteSystem;
    config: BlobConfig;
    /** Step the config `config` reads toward the live one; see `createBlobSimulation`. */
    easeConfig?: (nowMs: number, easeMs: number) => boolean;
    /**
     * Reveal-bloom consumer door, paired with `AuroraRuntimeOptions.revealBloom`.
     * chromatic runtimes). The one-shot cold-first-VISIBLE `filter`-bloom
     * (`data-substrate-reveal` → `@keyframes substrate-reveal-bloom`). Defaults
     * `true` — the blob keeps a materialize entrance, but the keyframe is now
     * PALETTE-HONEST (brightness/saturate never dip below 1, viz-reveal.css), so it
     * never transits a `brightness<1`/`saturate<1` gray veil over
     * the chromatic field. A consumer or arrival-sync host
     * opts out with `false`.
     */
    revealBloom?: boolean;
}
/** The component-facing renderer controls — pause/resume + wake the demand loop. */
interface UseMetaballRendererReturn {
    pause: () => void;
    resume: () => void;
    /**
     * re-arm the demand-parked loop on demand (the public twin
     * of the internal `color`/`paletteStops` wake watchers). The SFC's pointer-wake
     * wire calls this so a first hover over a fully-parked blob (all satellites
     * orbiting → the quiescence gate has parked the rAF) repaints on the
     * SAME frame instead of waiting up to an orbit horizon for the next scheduled
     * satellite wake (root cause 2). It is the EXISTING substrate wake
     * handle — NO new rAF, NO second wake path (the single-substrate-loop invariant).
     */
    wake: () => void;
    /**
     * Public quiescence seam. `true`
     * IFF the engine is at rest: the mood is settled, the pointer is at rest, AND no
     * satellite is mid-transition (merging, absorbed, emerging, FISSIONING) —
     * i.e. zero in-flight fission beat. Derived from the SAME predicate the demand
     * gate (`shouldContinue`) reads to decide whether to park — NO parallel busy-flag
     * (the U3 single-signal discipline; the seam READS what the engine already knows,
     * no second physics). A consumer parks ITS OWN idle/arming logic only while
     * `settled` is true, so an armed-but-idle hero never freezes mid-split (the
     * value.js 2.7s-idle-vs-5.2s-fission-beat mismatch this closes). READ-ONLY — a
     * consumer observes it, never writes it.
     */
    settled: Readonly<Ref<boolean>>;
    /** Last quiescent frame actually drawn by either backend; `null` before settle. */
    settledFrame: Readonly<Ref<BlobSettledFrame | null>>;
    readonly rendererStatus: Readonly<Ref<RendererStatus>>;
}
/**
 * The Blob renderer composes `createGpuSubstrate`: the WebGPU-first
 * `metaball.wgsl` primary or the WebGL2
 * `metaball.frag.ts` fallback, selected ONCE by `navigator.gpu` feature-detect. Both
 * backends compose the same `createCanvasLifecycle` leaf, so demand-driven
 * scheduling + offscreen-park + live-PRM-freeze are byte-identical across backends.
 *
 * This module owns ONLY the metaball-specific concerns: compiling the shader, building
 * the quad + uniform cache (the WebGL2 `buildMetaballProgram` leaf) OR the WGSL pipeline
 * + the typed-struct uniform buffer (the WGSL `createBlobWGPUSetup` leaf), and the
 * per-frame engine upload derived from shared simulation state. `blobSimulation`
 * owns the clocks, quiescence, scheduled wake, and `resolveFrame(timeSec)` that returns the
 * settled
 * `BlobFrameState`; the WebGL2 `drawFrame` and the WGSL `frame` both call it, so the
 * physics is substrate-agnostic and only the upload+draw leg differs. The generic
 * lifecycle (context creation, the suspend/resume model, the demand-driven rAF loop, the
 * tab-visibility owner, the ResizeObserver, and the context-loss self-heal) lives in the
 * substrate; this renderer threads its behaviour through the substrate's
 * `setupGL`/`setupWGPU`/`frame`/`shouldContinue`/`resize`/`teardown` callbacks. It does
 * NOT call `getContext("webgl2")`/`navigator.gpu` itself (the single-bootstrap contract).
 *
 * Color is resolved INTERNALLY through the `/color` leaf (`cssToOklch →
 * oklchToGammaRgb`) — the GAMMA-sRGB triple fed straight into the base-color uniform
 * directly. The renderer is DOM-free: it never unwraps
 * a `var(--token)` — the SFC's `resolveTokenColor` leaf does that BEFORE handing
 * concrete strings here.
 */
export declare function useMetaballRenderer(options: UseMetaballRendererOptions): UseMetaballRendererReturn;
export {};
