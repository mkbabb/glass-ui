import type { Ref } from "vue";
import type { UseDockExpandedSizeReturn } from "./dockMorphMeasure.js";
/**
 * The dock collapse/expand morph has one job: project the current outer face
 * onto the shared `--dock-morph-t` spring. Controlled face swaps belong to
 * `DockCrossfade`; they do not register with, or resize, the dock shell.
 */
export interface UseDockMorphOrchestratorOptions {
    /** The `.glass-dock` root carrying the shared scalar. */
    rootEl: Ref<HTMLElement | null>;
    /** The outer collapsed/expanded face id. */
    outerActiveLayer: Ref<string>;
    /** Notifies the shell when the spring arms and settles. */
    onMorphActiveChange?: (active: boolean) => void;
    /**
     * The morph's geometry (`useDockExpandedSize`). `first` reads the painted boxes
     * before the posture's DOM is patched; `measure` reads the endpoints from the posture
     * just patched in, before `[data-morphing]` reserves one; `anchor` pins the origins
     * once the morph is armed, so its first frame paints what `first` read (O-110);
     * `release` clears them at settle.
     */
    geometry: Pick<UseDockExpandedSizeReturn, "first" | "measure" | "anchor" | "release" | "fade">;
}
export interface UseDockMorphOrchestratorReturn {
    /** The outer face that currently owns layout and interaction. */
    outerCurrentLayer: Readonly<Ref<string>>;
    /** The face fading out, or null after settle. */
    outerLeavingLayer: Readonly<Ref<string | null>>;
}
/**
 * Drive the outer collapsed/expanded pair from the sole dock spring. Mid-flight
 * reversals complement both position and velocity so the painted trajectory is
 * continuous; reduced motion seats the same endpoint immediately.
 */
export declare function useDockMorphOrchestrator(options: UseDockMorphOrchestratorOptions): UseDockMorphOrchestratorReturn;
