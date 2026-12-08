import { type ComputedRef } from "vue";
export interface ModalLayer {
    /** This layer's place in the opening order, from 0. */
    index: ComputedRef<number>;
    /** Whether a layer that opened later is still present above this one. */
    covered: ComputedRef<boolean>;
}
/** Take a place in the modal order for as long as `present()` reads true. On the
 *  server nothing takes a place: the order is shared by the whole module, and a render
 *  there has no page to stack. */
export declare function useModalLayer(present: () => boolean): ModalLayer;
/** The z-index of the scrim of the layer at `index`. */
export declare function scrimZ(index: number): string;
/** The z-index of a covered layer's plate: one step above its own scrim. */
export declare function coveredZ(index: number): string;
