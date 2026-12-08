import { type Ref } from "vue";
import { type TravelParts } from "./travel.js";
import type { SidePlacement } from "../motion.js";
export interface UseSheetDetentsOptions {
    /** The reka root's open state. */
    open: Readonly<Ref<boolean>>;
    /** The anchored edge — decides the drag axis and its toward-open sign. */
    side: () => SidePlacement;
    /** The ascending, non-empty detent ladder. */
    ladder: () => readonly number[];
    /** The active rung (`v-model:detent`); the engine writes the settled rung back. */
    detent: Ref<number | null>;
    /** Ask the host to close (routes through the consumer's `v-model:open`). */
    requestClose: () => void;
}
export interface UseSheetDetentsReturn {
    /** The live size fraction. Bound as `--detent-t`; also the scrim's input. While the
     *  sheet slides in or out it is the size the box rests at, and the slide is the
     *  transform's; on its own, with no box to slide, it is how much of that box is in. */
    t: Readonly<Ref<number>>;
    /** The fraction the box is sized at: the size it holds while it slides, else `t`. */
    size: Readonly<Ref<number>>;
    /** The sheet's opacity while it fades in or out under reduced motion; null otherwise. */
    opacity: Readonly<Ref<number | null>>;
    /** Mount hold — true until the close has run: the slide out past the edge, or the
     *  fade out under reduced motion. */
    present: Readonly<Ref<boolean>>;
    /** True while a pointer drag is in flight. */
    dragging: Readonly<Ref<boolean>>;
    /** Settle to the nearest rung (the keyboard + external-write seam). */
    snapTo(fraction: number): void;
    /** Bind on the sheet root; decides for itself whether the press is a drag. */
    onPointerdown(event: PointerEvent): void;
}
/** What the sheet hands the engine beside its options: the elements the open and the
 *  close slide (null where nothing slides; without them a leg lands at once), and the
 *  scrim's opacity at a scalar and a floor, for the slide's fade. Not part of the
 *  package's surface: `SheetContent` imports it from this module. */
export interface SheetSlide {
    parts: () => TravelParts | null;
    scrim: (t: number, floor: number) => number;
}
/** The engine with the sheet's slide, and the scrim's floor: below it the scrim scales
 *  with `t` down to 0; 0 once the sheet is up. While a slide runs, its keyframes carry
 *  the floor. */
export interface SheetSlideReturn extends UseSheetDetentsReturn {
    floor: Readonly<Ref<number>>;
}
export declare function useSheetDetents(options: UseSheetDetentsOptions): UseSheetDetentsReturn;
/** The engine as the sheet runs it: `useSheetDetents` with the slide, and the floor. */
export declare function useSheetSlide(options: UseSheetDetentsOptions, sheet: SheetSlide | null): SheetSlideReturn;
