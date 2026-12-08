import { type Ref } from "vue";
import type { BackingSize } from "../../../composables/glass/webgpu/useGpuSubstrate.js";
import type { BlobConfig, MoodParams } from "../types.js";
import type { BlobMoodSystem } from "./useBlobMood.js";
import type { BlobPointer } from "./useBlobPointer.js";
import type { BlobSatelliteSystem } from "./useBlobSatellites.js";
type Rgb = [number, number, number];
/**
 * Per-frame state shared by the WebGPU and WebGL2 upload legs. The colours are the ones
 * this frame paints, gamma sRGB: each eases from what the last frame painted toward its
 * resolved value, so a new colour or palette never lands in one frame.
 */
export interface BlobFrameState {
    params: MoodParams;
    /** The base colour. */
    rgb: Rgb;
    simTimeMs: number;
    timeSec: number;
    /** The Fresnel rim colour. */
    rim: Rgb;
    /** The palette stops; empty falls back to the base colour. */
    stops: Rgb[];
    /** The explicit per-satellite shades, index-aligned; `null` keeps the derived shade. */
    satColors: (Rgb | null)[];
}
/** The exact terminal frame last drawn while the Blob engine was quiescent. */
export interface BlobSettledFrame {
    readonly timeSec: number;
    readonly simulationTimeMs: number;
    readonly buffer: {
        readonly width: number;
        readonly height: number;
        readonly dpr: number;
    };
    readonly simulationOrigin: {
        readonly x: 0.5;
        readonly y: 0.5;
    };
}
export declare function resolveBlobSettledFrame(frame: BlobFrameState | null, size: BackingSize | null): BlobSettledFrame | null;
interface BlobSimulationDeps {
    color: Ref<string>;
    rimColor: Ref<string>;
    paletteStops: Ref<string[]>;
    satelliteColors?: Ref<string[]>;
    mood: BlobMoodSystem;
    pointer: BlobPointer;
    satellites: BlobSatelliteSystem;
    config: BlobConfig;
    /**
     * Step the config the frame reads toward the live one by the wall clock, at the
     * given time constant; returns whether it has landed (`createConfigEase`).
     */
    easeConfig?: (nowMs: number, easeMs: number) => boolean;
    getReducedMotion: () => boolean;
    wake: () => void;
}
export declare function createBlobSimulation(deps: BlobSimulationDeps): {
    resolveFrame: (timeSec: number) => BlobFrameState;
    shouldContinue: () => boolean;
    /** A config still easing in: the loop draws on under reduced motion until it lands. */
    settling: () => boolean;
    recordBackingSize: (size: BackingSize) => void;
    recordDraw: (frame: BlobFrameState) => void;
    pause: () => void;
    resume: () => void;
    dispose: () => void;
    settled: Readonly<Ref<boolean, boolean>>;
    settledFrame: Readonly<Ref<{
        readonly timeSec: number;
        readonly simulationTimeMs: number;
        readonly buffer: {
            readonly width: number;
            readonly height: number;
            readonly dpr: number;
        };
        readonly simulationOrigin: {
            readonly x: 0.5;
            readonly y: 0.5;
        };
    } | null, {
        readonly timeSec: number;
        readonly simulationTimeMs: number;
        readonly buffer: {
            readonly width: number;
            readonly height: number;
            readonly dpr: number;
        };
        readonly simulationOrigin: {
            readonly x: 0.5;
            readonly y: 0.5;
        };
    } | null>>;
};
export {};
