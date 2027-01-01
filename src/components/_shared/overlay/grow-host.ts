import { computed, shallowRef, watch, type ComputedRef, type ShallowRef, type StyleValue } from "vue";
import { restingAnchor, type RestingAnchor } from "./anchor";
import type { OverlayAttrs } from "./content";
import { growPlacement, lenderOf, useGrows, type Lender } from "./grow";

/**
 * A content element whose plate may grow: what it is placed against and by, and which of its
 * attributes stay on it (its slot, its rung, its dock's stamp) and which go to the box inside
 * (`GrowPlate.vue`) that holds what the site writes. Read once per open, before the content
 * mounts, so a plate never changes its kind while it is on the page.
 */
export function useGrowHost(o: {
    open: () => boolean;
    trigger: () => HTMLElement | null | undefined;
    side: () => string;
    /** The class of the rung it was opened on (`useRung`). */
    rung: () => string;
}): {
    on: ComputedRef<boolean>;
    lender: Readonly<ShallowRef<Lender | null>>;
    anchor: ComputedRef<RestingAnchor | undefined>;
    placement: ComputedRef<Partial<ReturnType<typeof growPlacement>>>;
    host: (attrs: OverlayAttrs) => Record<string, unknown>;
    body: (attrs: OverlayAttrs, style: unknown) => Record<string, unknown>;
} {
    const grows = useGrows();
    const lender = shallowRef<Lender | null>(null);
    watch(
        o.open,
        (open) => {
            const trigger = o.trigger();
            if (open) lender.value = trigger && grows(trigger) ? lenderOf(trigger) : null;
        },
        { immediate: true, flush: "sync" },
    );
    return {
        lender,
        on: computed(() => lender.value !== null),
        anchor: computed(() => (lender.value ? restingAnchor(lender.value.el) : undefined)),
        placement: computed(() => (lender.value ? growPlacement(lender.value, o.side()) : {})),
        host: ({ class: _class, "data-reveal": _reveal, ...rest }) => ({
            ...rest,
            "data-seats": undefined,
            class: `grow-surface ${o.rung()}`,
            style: undefined,
        }),
        body: (attrs, style) => ({
            // The reveal is the windows' work here.
            class: attrs.class.replace("glass-reveal", ""),
            "data-reveal": attrs["data-reveal"],
            "data-seats": (attrs as { "data-seats"?: string })["data-seats"],
            style: style as StyleValue,
        }),
    };
}
