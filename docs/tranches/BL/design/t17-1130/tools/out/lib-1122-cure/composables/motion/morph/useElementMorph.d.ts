import { type ComponentPublicInstance, type Ref } from "vue";
import { type SpringPresetName } from "../spring/springPresets.js";
/** A measured endpoint, or the morphed surface's own settled box. */
export type MorphEndpoint = Ref<HTMLElement | ComponentPublicInstance | null> | "self";
/** The registers the FLIP runner drives: coordinated travel (the default), the fired
 *  deploy, and the room-sized bloom its `useLiquidReveal` leaf defaults to. */
export type ElementMorphPreset = Extract<SpringPresetName, "dock" | "panel" | "bloom">;
export interface MorphChannels {
    opacity?: boolean;
    blur?: number;
}
export interface UseElementMorphOptions {
    /** Where the episode starts. At least one endpoint normally owns `"self"`. */
    source: MorphEndpoint;
    /** Where the episode settles. */
    destination: MorphEndpoint;
    channels?: MorphChannels;
    preset?: ElementMorphPreset;
    respectReducedMotion?: boolean;
    onSettled?: () => void;
    onFrame?: (progress: number) => void;
}
export interface ElementMorphMeasurement {
    readonly travelPx: number;
    readonly scaleX: number;
    readonly scaleY: number;
    readonly durationMs: number;
}
export interface UseElementMorphReturn {
    play: () => void;
    cancel: () => void;
    clear: (el?: HTMLElement | null) => void;
    /** Seat the explicit source→destination geometry without starting a clock. */
    seat: (progress: number) => void;
    /** Drive a gesture offset through this same spatial writer. */
    offset: (x: number, y: number) => void;
    /** Re-measure and retarget an in-flight episode from its live frame. */
    refresh: () => void;
    playing: Readonly<Ref<boolean>>;
    progress: Readonly<Ref<number>>;
    measurement: Readonly<Ref<ElementMorphMeasurement | null>>;
}
export declare function lockSpatialTransition(el: HTMLElement): () => void;
export declare function prefersReducedMotion(): boolean;
/**
 * A single explicit-endpoint FLIP owner for reveal, bloom, receive and gesture
 * configurations. Replacements and resizes retarget from the last painted frame;
 * disappearing foreign endpoints retain the last valid geometry.
 */
export declare function useElementMorph(surface: Ref<HTMLElement | ComponentPublicInstance | null>, options: UseElementMorphOptions): UseElementMorphReturn;
