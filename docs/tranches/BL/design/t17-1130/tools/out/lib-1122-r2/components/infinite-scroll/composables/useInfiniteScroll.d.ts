import type { InfiniteScrollOptions, InfiniteScrollReturn } from "./types.js";
/**
 * Composable for infinite scroll with IntersectionObserver.
 *
 * Watches a sentinel element at the bottom of the scrollable area.
 * When it enters the viewport and `hasMore` is true / `isLoading` is false,
 * the `onLoadMore` callback fires.
 */
export declare function useInfiniteScroll(options: InfiniteScrollOptions): InfiniteScrollReturn;
