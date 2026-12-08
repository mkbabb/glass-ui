import { type Ref } from "vue";
export interface UseTimerOptions {
    /** Start the timeout immediately. Default: true. */
    immediate?: boolean;
}
export interface UseTimerControls {
    /** True while a timeout is pending. */
    readonly isActive: Readonly<Ref<boolean>>;
    /** Schedule the timeout, replacing any pending timeout. */
    start: (delay?: number) => void;
    /** Alias for start(). */
    restart: (delay?: number) => void;
    /** Cancel the pending timeout. */
    stop: () => void;
    /** Alias for stop(), useful when replacing clearTimeout(). */
    clear: () => void;
}
/**
 * Vue-scope-aware setTimeout replacement.
 *
 * Safe to call outside setup/effect scopes. In a scope it auto-cleans on
 * disposal; outside a scope callers use the returned controls explicitly.
 */
export declare function useTimer(callback: () => void, delay?: number, options?: UseTimerOptions): UseTimerControls;
