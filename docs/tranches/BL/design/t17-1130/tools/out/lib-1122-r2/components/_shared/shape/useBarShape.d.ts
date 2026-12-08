import { type Ref } from "vue";
/** `"bar"` while the element is past its rung, `undefined` otherwise: bind it to
 *  `data-shape`. */
export declare function useBarShape(target: Ref<HTMLElement | null>): Readonly<Ref<"bar" | undefined>>;
