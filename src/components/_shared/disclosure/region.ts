import { computed, nextTick, ref, watch, type ComputedRef, type Ref } from "vue";
import { useFoundRegion } from "./found";

export interface DisclosureRegionOptions {
    open: () => boolean;
    /** Closed content stays in the page, hidden, where the browser can find it. */
    kept: () => boolean;
    /** Closed content stays mounted, at no height and out of reach. */
    forceMount: () => boolean;
    disabled: () => boolean;
    trigger: () => HTMLElement | string | null;
    /** Open the region through its model, as a press on its trigger would. */
    show: () => void;
}

export interface DisclosureRegion {
    /** The region's element. */
    region: Ref<HTMLElement | null>;
    /** Whether the content is in the page. */
    rendered: ComputedRef<boolean>;
    /** The region's state, its hold on focus and its listeners. */
    bind: ComputedRef<Record<string, unknown>>;
}

/** The height engine's row, and the fade that stands for it under reduced motion. */
const LEGS = new Set(["grid-template-rows", "opacity"]);

/**
 * The one height engine: a region whose height is its grid row, `1fr` open and `0fr` closed
 * (disclosure.css). Nothing is measured. The row resolves to the content's own height, and a
 * transition starts from the current value, so a press mid-way turns the motion round where it
 * stands. This holds the content in the page until the row has closed, and arms the transition
 * only while a change of state is on its way, so a region that mounts open, or that a hidden
 * tab shows again, stands where it belongs.
 */
export function useDisclosureRegion(options: DisclosureRegionOptions): DisclosureRegion {
    const { open, kept, forceMount, disabled, trigger, show } = options;
    const region = ref<HTMLElement | null>(null);
    const shut = ref(!open());
    const armed = ref(false);
    const { found, onBeforematch, onInvalid } = useFoundRegion({
        open,
        kept,
        el: () => region.value,
        trigger,
        disabled,
        show,
    });

    let turn = 0;
    watch(open, async (next) => {
        const mine = ++turn;
        armed.value = true;
        if (next) shut.value = false;
        await nextTick();
        // The region's own travel: what it holds may never come to rest (a spinner).
        const travel = (region.value?.getAnimations?.() ?? []).filter((animation) =>
            LEGS.has((animation as CSSTransition).transitionProperty),
        );
        await Promise.allSettled(travel.map((animation) => animation.finished));
        if (mine !== turn) return;
        armed.value = false;
        if (!open()) shut.value = true;
    });

    // A disabled region can't be opened by a find, nor by a form that needs a field in it, so
    // what it holds leaves the page unless it is force-mounted.
    const leaves = computed(() => !kept() || (!forceMount() && disabled()));
    const held = computed(() => forceMount() && !kept());
    const present = computed(() => held.value || !shut.value);

    return {
        region,
        rendered: computed(() => present.value || !leaves.value),
        bind: computed(() => ({
            hidden: present.value ? undefined : leaves.value ? "" : "until-found",
            inert: (held.value && !open()) || undefined,
            "aria-hidden": (held.value && !open()) || undefined,
            "data-state": open() ? "open" : "closed",
            "data-disabled": disabled() ? "" : undefined,
            "data-armed": armed.value || undefined,
            "data-found": found.value || undefined,
            onBeforematch: (event: Event) => void (onBeforematch(event) && show()),
            onInvalidCapture: onInvalid,
        })),
    };
}
