export { default as Carousel } from "./Carousel.vue";
export { default as CarouselContent } from "./CarouselContent.vue";
export { default as CarouselItem } from "./CarouselItem.vue";
export { default as CarouselPager } from "./CarouselPager.vue";
export { default as CarouselPlayToggle } from "./CarouselPlayToggle.vue";

export { useCarousel, useProvideCarousel } from "./useCarousel";
export { useCarouselAutoplay, AUTOPLAY_TOGGLE_ATTR } from "./useCarouselAutoplay";
export type { CarouselAutoplay, UseCarouselAutoplayOptions } from "./useCarouselAutoplay";

// The member projection's three laws, pure and testable: the distance function
// (lifted intact — it was the one piece of the old engine shaped like a law), the
// travel-clock scale, and the bounded velocity lag. The Carousel itself draws its
// scale in CSS and writes no lag; these are for a consumer that projects its own.
export {
    memberDistance,
    memberScale,
    memberLag,
    MEMBER_SCALE_DROP,
    MEMBER_LAG_TAU_S,
    MEMBER_LAG_CEIL,
} from "./projection";

export type {
    CarouselContext,
    CarouselEmits,
    CarouselProjection,
    CarouselProps,
} from "./types";
