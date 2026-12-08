import { type Ref } from "vue";
import { type ConfigSource } from "./configSource.js";
import type { AuroraConfig } from "../constants/presets.js";
export interface CursorInteractionOptions {
    /** Fires `setCursor(x,y,strength)` for continuous swirl. */
    setCursor: (x: number, y: number, strength?: number) => void;
    clearCursor: () => void;
    /**
     * Nucleus-ring hit fraction: a nucleus is "hit" when distance ≤ radius × this.
     * 0.35 matches the overlay's default ring thickness.
     */
    hitFraction?: number;
}
/**
 * Wires pointer events on the stage element to (a) continuous cursor swirl,
 * and (b) CRUD on `getCfg().nuclei` — spawn (alt-click), remove (shift-click /
 * right-click), drag, delete key.
 *
 * Accepts the config as a plain object, ref, or getter; every pointer event
 * re-resolves the current config, so CRUD always targets the active preset
 * even after a preset switch swaps the underlying config reference.
 */
export declare function useCursorInteraction(stageRef: Ref<HTMLElement | null>, configSource: ConfigSource<AuroraConfig>, options: CursorInteractionOptions): {
    isDragging: () => number | null;
};
