import { computed, nextTick, onMounted, onScopeDispose, shallowRef, watch, type ComputedRef, type ShallowRef, type StyleValue } from "vue";
import { restingAnchor, type RestingAnchor } from "./anchor";
import type { OverlayAttrs } from "./content";
import { endHold, growPlacement, lenderOf, useGrowOrigin, useGrows, type Lender } from "./grow";
import { useAway } from "./grow-away";
import { readOrigin } from "./origin";
import { useTurnPress } from "./turn-press";

/**
 * A content element whose plate may grow, in one of two ways, read once per open before the
 * content mounts, so a plate never changes its kind while it is on the page.
 *
 * Under `grow` it lies over its trigger: what it is placed against and by, and which of its
 * attributes stay on it (its slot, its dock's stamp) and which go to the box inside
 * (`GrowPlate.vue`) that holds what the site writes.
 *
 * With an `origin` it rests where its own anchor places it and grows from that box
 * (`grow-away.ts`), as a Dialog does. The element keeps every attribute, and there is no box inside.
 */
export function useGrowHost(o: {
    open: () => boolean;
    trigger: () => HTMLElement | null | undefined;
    side: () => string;
    content: () => unknown;
    close: () => void;
}): {
    on: ComputedRef<boolean>;
    lender: Readonly<ShallowRef<Lender | null>>;
    /** What was pressed, which the plate is drawn as first. */
    pressed: Readonly<ShallowRef<HTMLElement | null>>;
    anchor: ComputedRef<RestingAnchor | undefined>;
    placement: ComputedRef<Partial<ReturnType<typeof growPlacement>>>;
    host: (attrs: OverlayAttrs) => Record<string, unknown>;
    body: (attrs: OverlayAttrs, style: unknown) => Record<string, unknown>;
    /** The content has left the page: a trip that is not over by then ends with it. */
    left: () => void;
} {
    const grows = useGrows();
    const origin = useGrowOrigin();
    const lender = shallowRef<Lender | null>(null);
    const pressed = shallowRef<HTMLElement | null>(null);
    /** This open grows from its `origin`, and the plate is not yet placed. */
    const from = shallowRef(false);
    const waits = shallowRef(true);
    let moving = false;
    let frame = 0;

    /** The content element: the one child of the popper's wrapper, which is what a ref to it gives. */
    const plate = () => {
        const el = o.content();
        if (!(el instanceof HTMLElement)) return null;
        return el.hasAttribute("data-reka-popper-content-wrapper") ? (el.firstElementChild as HTMLElement | null) : el;
    };
    const away = useAway({
        plate,
        origin,
        words: () => plate()?.children ?? [],
        // The popper's wrapper is the plate's box at rest, whatever carries the plate in it.
        stays: (el) => {
            const [box, seat] = [readOrigin(el), plate()?.parentElement?.getBoundingClientRect()];
            return !!box && !!seat && !(box.x >= seat.left && box.y >= seat.top && box.x + box.width <= seat.right && box.y + box.height <= seat.bottom);
        },
        landed: () => void (moving = false),
    });
    const press = useTurnPress({ open: o.open, box: () => readOrigin(origin()), moving: () => moving, shut: o.close });

    watch(
        o.open,
        (open) => {
            if (!open) return;
            moving = true;
            // Opened again on its way back: the trip under way turns round.
            if (from.value && away.present.value) return away.begin();
            from.value = origin() !== undefined;
            const trigger = o.trigger();
            pressed.value = !from.value && trigger && grows(trigger) ? trigger : null;
            lender.value = pressed.value && lenderOf(pressed.value);
            if (!from.value) return;
            press.listen();
            waits.value = true;
            away.begin();
        },
        { immediate: true, flush: "sync" },
    );
    /** The popper places the plate in the tasks after the mount; it sets out once it stands. */
    function go(): void {
        if (!from.value) return;
        cancelAnimationFrame(frame);
        if (!o.open()) {
            moving = true;
            return away.close();
        }
        if (!waits.value) return;
        frame = requestAnimationFrame(async () => {
            waits.value = false;
            await nextTick();
            if (o.open()) away.laid();
        });
    }
    onMounted(() => o.open() && go());
    watch(o.open, go, { flush: "post" });
    watch(away.present, (present) => present || endHold(plate()), { flush: "sync" });
    onScopeDispose(() => {
        if (!from.value) return;
        cancelAnimationFrame(frame);
        press.stop();
    });

    return {
        lender,
        pressed,
        on: computed(() => lender.value !== null),
        anchor: computed(() => (lender.value ? restingAnchor(lender.value.el) : undefined)),
        placement: computed(() => (lender.value ? growPlacement(lender.value, o.side()) : {})),
        host: (attrs) => {
            if (from.value)
                return {
                    ...attrs,
                    class: attrs.class.replace("glass-reveal", "grow-surface"),
                    "data-waits": waits.value ? "" : undefined,
                    onPointerupCapture: press.drop,
                    onClickCapture: press.drop,
                };
            if (!lender.value) return { ...attrs };
            const { class: _class, "data-glass-reveal": _reveal, ...rest } = attrs;
            return { ...rest, "data-seats": undefined, class: "grow-surface", style: undefined };
        },
        body: (attrs, style) => ({
            // The reveal is the windows' work here.
            class: attrs.class.replace("glass-reveal", ""),
            "data-glass-reveal": attrs["data-glass-reveal"],
            "data-seats": (attrs as { "data-seats"?: string })["data-seats"],
            style: style as StyleValue,
        }),
        left: () => {
            press.stop();
            if (away.present.value) away.end();
        },
    };
}
