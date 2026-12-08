import type { LazyLoaderOptions } from "./types.js";
export declare function useLazyLoader(totalCount: number, options?: LazyLoaderOptions): {
    visibleCount: import("vue").Ref<number, number>;
    loadSentinel: import("vue").Ref<HTMLElement | null, HTMLElement | null>;
};
