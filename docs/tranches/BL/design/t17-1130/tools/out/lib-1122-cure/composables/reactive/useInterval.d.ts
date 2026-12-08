import { type Ref } from "vue";
export interface UseIntervalOptions {
    /** Start the interval immediately. Default: true. */
    immediate?: boolean;
}
export interface UseIntervalControls {
    /** True while an interval is running. */
    readonly isActive: Readonly<Ref<boolean>>;
    /** Start the interval, replacing any running interval. */
    start: (delay?: number) => void;
    /** Alias for start(). */
    restart: (delay?: number) => void;
    /** Stop the running interval. */
    stop: () => void;
    /** Alias for stop(), useful when replacing clearInterval(). */
    clear: () => void;
}
/**
 * Vue-scope-aware setInterval replacement.
 *
 * Safe to call outside setup/effect scopes. In a scope it auto-cleans on
 * disposal; outside a scope callers use the returned controls explicitly.
 */
export declare function useInterval(callback: () => void, delay?: number, options?: UseIntervalOptions): UseIntervalControls;
