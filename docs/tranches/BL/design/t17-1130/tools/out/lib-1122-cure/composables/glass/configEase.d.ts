/** The ease's time constant, in ms: a change is 95% there after three of them. */
export declare const CONFIG_EASE_MS = 160;
/** Under reduced motion: 95% there in 120 ms, inside the 150 ms the reduced fades keep. */
export declare const CONFIG_EASE_REDUCED_MS = 40;
export interface ConfigEase<T> {
    /** The config this frame draws: `target`, eased from the last frame's by the time since it. */
    step(target: T, nowMs: number, easeMs: number): T;
    /** Draw `target` exactly from now on. */
    snap(target: T): T;
    /** Whether the last step drew its target. */
    readonly settled: boolean;
}
export declare function createConfigEase<T extends object>(whole?: ReadonlySet<string>): ConfigEase<T>;
