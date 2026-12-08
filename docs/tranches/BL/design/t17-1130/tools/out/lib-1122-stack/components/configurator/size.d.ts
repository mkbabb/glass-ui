import type { ComputedRef } from "vue";
/**
 * Size axis for `<Configurator>` and `<ConfiguratorRow>`. Coarse-pointer state is a
 * `@media(pointer:coarse)` concern, not a scale rung.
 *
 * - `"sm"` — slightly tighter than the default for dense studios.
 * - `"md"` — the default; matches the `gap-1.5 py-2` recipe.
 * - `"lg"` — generous gap for demos and settings surfaces.
 *
 * The `<Configurator>` provides its `size` prop to descendants via
 * `provide`/`inject` (key: `configuratorSize`). A `<ConfiguratorRow>` may override
 * locally by setting its own `size` prop — prop wins over inject. When neither is
 * set, the row falls back to `md` and NO `data-size` attribute is emitted, so the
 * bare-row visual is bit-for-bit preserved.
 */
export type ConfiguratorSize = "sm" | "md" | "lg";
export declare const CONFIGURATOR_SIZE_KEY: import("vue").InjectionKey<ComputedRef<ConfiguratorSize>>;
export declare function provideConfiguratorSize(size: ComputedRef<ConfiguratorSize>): void;
/**
 * Befitting silent default — returns `null` when there is no ancestor
 * `<Configurator>`. The consumer null-coalesces to `undefined` so the
 * `:data-size` binding emits no attribute (bare-row visual preserved).
 */
export declare const useOptionalConfiguratorSize: () => ComputedRef<ConfiguratorSize> | null;
