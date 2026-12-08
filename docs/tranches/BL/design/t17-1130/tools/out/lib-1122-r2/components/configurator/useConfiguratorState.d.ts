import { type ComputedRef } from "vue";
import type { ConfiguratorPreset } from "./Configurator.vue.js";
export type ConfiguratorCloneMode = "commit-on-write" | "per-preset";
export interface ConfiguratorStateOptions<T> {
    readonly presets: readonly ConfiguratorPreset<T>[];
    readonly initialPreset?: string;
    /**
     * Optional deep-clone hook. The default uses `structuredClone`. Pass a
     * custom cloner for shapes that contain unclonable values (functions,
     * DOM nodes, etc.).
     */
    readonly clone?: (value: T) => T;
    /**
     * Optional equality check used by `isDirty`. Default uses JSON-string
     * equality; sufficient for plain config objects but not for shapes
     * that contain non-serialisable fields.
     */
    readonly equals?: (a: T, b: T) => boolean;
    /**
     * Clone-mode strategy. Default `"commit-on-write"` (single live config;
     * preset switch overwrites). Use `"per-preset"` (aurora shape:
     * per-preset clone map; edits persist per slot across switches).
     */
    readonly cloneMode?: ConfiguratorCloneMode;
}
export interface ConfiguratorState<T> {
    /** Reactive live config. */
    readonly config: T;
    /** Current preset id (or `undefined` if `presets` is empty). */
    readonly activePreset: ComputedRef<string | undefined>;
    /** True when `config` diverges from the active preset's baseline. */
    readonly isDirty: ComputedRef<boolean>;
    /** Switch to a preset by key. */
    selectPreset(key: string): void;
    /** Restore `config` to the active preset's baseline. */
    resetCurrent(): void;
    /**
     * Advance to the next preset id (wraps). Pass `-1` to cycle backwards.
     * No-op for empty presets.
     */
    cyclePreset(direction?: 1 | -1): void;
    /** Look up a preset by key, or `undefined`. */
    getPreset(key: string): ConfiguratorPreset<T> | undefined;
}
export declare function useConfiguratorState<T extends object>(options: ConfiguratorStateOptions<T>): ConfiguratorState<T>;
