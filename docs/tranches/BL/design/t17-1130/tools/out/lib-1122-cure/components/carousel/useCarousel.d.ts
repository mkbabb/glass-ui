import { type Ref } from "vue";
import type { CarouselContext, CarouselEmits, CarouselProps } from "./types.js";
export declare function useProvideCarousel(props: CarouselProps, emits: CarouselEmits, active: Ref<number>): CarouselContext;
export declare function useCarousel(): CarouselContext;
