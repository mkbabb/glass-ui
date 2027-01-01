import {
    computed,
    inject,
    onScopeDispose,
    provide,
    shallowReactive,
    watch,
    watchPostEffect,
    type ComputedRef,
    type InjectionKey,
} from "vue";

/* THE MODAL LAYERS, in the order they opened.
 *
 * A surface on the modal rung (a Dialog, a Sheet over its scrim, an enlarged
 * ExpandableContainer) stands above every one that opened before it. A `modal={false}`
 * Dialog has no scrim and takes its place all the same. Document order cannot say
 * which that is: a portal keeps the place its component mounted in, so a Dialog
 * declared before the Dialog that opens it lands earlier in `body` and, on the same
 * rung, paints under it. The order here is the order of opening.
 *
 * The open layer on top keeps the modal rung. Each scrim stands three steps per layer
 * below it above the overlay rung, so it dims every earlier layer; a covered layer's
 * plate stands one step above its own scrim, and what was opened from inside it one more.
 * With one layer open nothing moves:
 * its scrim is on the overlay rung and its plate on the modal rung. A layer leaves when
 * its scrim has gone, so the layer below takes its rung back only once nothing dims it.
 *
 * WHAT IS OPENED FROM INSIDE. A list, a menu, a popover or a hover card is drawn in `body`
 * beside the surface it was opened from, on the popover rung, which is under the modal one.
 * So each modal surface hands its rung down to what it holds (`useRung`): one step above
 * the plate, wherever the plate stands. What the page opened keeps the popover rung. */
const layers = shallowReactive<object[]>([]);

export interface ModalLayer {
    /** This layer's place in the opening order, from 0. */
    index: ComputedRef<number>;
    /** Whether a layer that opened later is still present above this one. */
    covered: ComputedRef<boolean>;
}

/** Where a list, a menu, a popover or a hover card stands: the class its plate takes, which a
 *  site's own `z-*` class still replaces, and the same rung as a value. Under a surface that
 *  opened later it stands at `z` whatever its class says. */
export interface Rung {
    class: string;
    z: string;
    covered?: boolean;
}
const PAGE: Rung = { class: "z-popover", z: "var(--z-popover)" };
/** Over the modal rung, or on a site's own `--z-popover` where that is higher. */
const INSIDE: Rung = {
    class: "z-[max(var(--z-popover),calc(var(--z-modal)+1))]",
    z: "max(var(--z-popover), calc(var(--z-modal) + 1))",
};
const RUNG: InjectionKey<ComputedRef<Rung>> = Symbol("glass-rung");
const page = computed(() => PAGE);

/**
 * The rung of a surface opened here. reka's popper reads the plate's z-index once, as it
 * mounts, and writes it on the box around the plate, which is what the page stacks. That
 * is right until the order says otherwise, so the box is marked with a rung of its own
 * (`[data-rung]`, glass/overlay-plate.css) while the surface it was opened in is covered,
 * the plate that opens there then included, and where the plate has changed its class
 * since. Otherwise the mark comes off and reka's reading stands, a site's class in it.
 * `opened` is anything that changes at each opening, which has a box of its own.
 */
export function useRung(opened: () => unknown, plate: () => unknown): ComputedRef<Rung> {
    const rung = inject(RUNG, page);
    let box: HTMLElement | null = null;
    let placedAs = "";
    watchPostEffect(() => {
        opened();
        const now = rung.value;
        const el = plate();
        const at =
            el instanceof Element
                ? el.closest<HTMLElement>("[data-reka-popper-content-wrapper]")
                : null;
        if (at !== box) {
            box = at;
            placedAs = now.class;
        }
        if (!box) return;
        const moved = now.class !== placedAs && box.firstElementChild;
        const z = now.covered ? now.z : moved ? getComputedStyle(moved).zIndex : null;
        if (z) box.style.setProperty("--_rung", z);
        box.toggleAttribute("data-rung", z !== null);
    });
    return rung;
}

/** Take a place in the modal order for as long as `present()` reads true, and hand down
 *  the rung of what is opened inside. On the server nothing takes a place: the order is
 *  shared by the whole module, and a render there has no page to stack. */
export function useModalLayer(present: () => boolean): ModalLayer {
    if (typeof document === "undefined")
        return { index: computed(() => 0), covered: computed(() => false) };
    const self = {};
    const leave = (): void => {
        const at = layers.indexOf(self);
        if (at !== -1) layers.splice(at, 1);
    };
    watch(
        present,
        (now) => {
            if (!now) leave();
            else if (!layers.includes(self)) layers.push(self);
        },
        { immediate: true, flush: "sync" },
    );
    onScopeDispose(leave);
    const index = computed(() => Math.max(0, layers.indexOf(self)));
    const covered = computed(() => {
        const at = layers.indexOf(self);
        return at !== -1 && at < layers.length - 1;
    });

    const outer = inject(RUNG, page);
    provide(
        RUNG,
        computed(() => {
            if (covered.value)
                return { ...INSIDE, z: coveredInsideZ(index.value), covered: true };
            return layers.includes(self) ? INSIDE : outer.value;
        }),
    );
    return { index, covered };
}

/** The z-index of the scrim of the layer at `index`. */
export function scrimZ(index: number): string {
    return `calc(var(--z-overlay) + ${3 * index})`;
}

/** The z-index of a covered layer's plate: one step above its own scrim. */
export function coveredZ(index: number): string {
    return `calc(var(--z-overlay) + ${3 * index + 1})`;
}

/** The z-index of what was opened from inside a covered layer: over its plate, under the
 *  next scrim. */
function coveredInsideZ(index: number): string {
    return `calc(var(--z-overlay) + ${3 * index + 2})`;
}
