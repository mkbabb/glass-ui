import { computed } from "vue";
import type { ComputedRef, Ref } from "vue";
import type { SegmentedTabOption, SegmentedTabsResponsive } from "../types";

/**
 * What `:responsive` says of the strip and of the Select it folds to: the options the strip
 * draws, the value it marks, and the Select's name and class. When it folds is
 * `useStripFold`'s.
 */
export interface UseTabResponsiveParams<V extends string = string> {
    /** The `:responsive` prop: `false`, `true`, or a tuning object. */
    responsive: () => boolean | SegmentedTabsResponsive<V>;
    /** The full option list (the Select keeps all of them). */
    options: ComputedRef<SegmentedTabOption<V>[]>;
    model: Ref<V | undefined>;
}

export interface UseTabResponsiveReturn<V extends string = string> {
    /** The tuning object, or `null` where `:responsive` is `true` or `false`. */
    tuning: ComputedRef<SegmentedTabsResponsive<V> | null>;
    /** The value the strip marks. */
    stripValue: ComputedRef<V | undefined>;
    /** The options the strip draws. */
    stripOptions: ComputedRef<SegmentedTabOption<V>[]>;
    /** The accessible name of the Select. */
    selectLabel: ComputedRef<string>;
}

export function useTabResponsive<V extends string = string>(
    params: UseTabResponsiveParams<V>,
): UseTabResponsiveReturn<V> {
    const { responsive, options, model } = params;

    const tuning = computed(() => {
        const r = responsive();
        return typeof r === "object" ? r : null;
    });
    const subset = computed(() => tuning.value?.desktopOptions ?? null);
    const stripOptions = computed(() => subset.value ?? options.value);

    // A choice the strip's own subset leaves out marks the first enabled tab. A fully
    // disabled subset has no fabricated selection.
    const stripValue = computed(() => {
        if (!subset.value || subset.value.some((o) => o.value === model.value)) return model.value;
        return subset.value.find((option) => !option.disabled)?.value;
    });
    const selectLabel = computed(
        () =>
            tuning.value?.ariaLabel ??
            options.value.find((o) => o.value === model.value)?.label ??
            "Select",
    );

    return { tuning, stripValue, stripOptions, selectLabel };
}
