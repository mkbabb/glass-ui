import { computed, nextTick, onBeforeUnmount, shallowRef, watch } from "vue";
import { injectSelectRootContext } from "reka-ui";
import { restingAnchor } from "../_shared/overlay/anchor";
import { useAway } from "../_shared/overlay/grow-away";
import { endHold, FADE, type Point } from "../_shared/overlay/grow";
import { readOrigin } from "../_shared/overlay/origin";
import { useTurnPress } from "../_shared/overlay/turn-press";
import type { AnchorBox } from "../_shared/overlay/leaving-popper";

const EDGE = 16;

/** The box of an element's words, which its padding is no part of. */
function wordsOf(el: Element): DOMRect {
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    return box.width > 0 ? box : el.getBoundingClientRect();
}

/** Whether an element is seen: `sr-only` leaves it a pixel. */
const drawn = (el: HTMLElement): boolean => el.offsetWidth > 1 && el.offsetHeight > 1;

/**
 * A LIST THAT GROWS FROM ITS FIELD (`grow` on the Select; `_shared/overlay/grow-away.ts`). The
 * list lies over the field, the chosen option where the value stood, and goes back into the
 * field with the option pressed coming home. Those words stand whole all the way: a copy of
 * the value holds their place, over the plate, while the option's own wait under it. Where
 * the window has no room for that the list keeps 16 px from its edge and scrolls to them.
 */
export function useSelectGrow(o: {
    /** Whether this open grows: asked once, as it opens. */
    grows: () => boolean;
    /** What it grows from: the field, or the box round it the site places the list against. */
    field: () => HTMLElement | null;
    list: () => HTMLElement | null;
}) {
    const root = injectSelectRootContext(null);
    const open = () => root?.open.value ?? false;
    const { field } = o;
    const on = shallowRef(false);
    const waits = shallowRef(true);
    /** How far the list stands from its field, and how wide it is at least. */
    const seat = shallowRef<{ x: number; y: number; width: number } | null>(null);
    let gap: Point | null = null;
    let copy: HTMLElement | null = null;
    let held: HTMLElement[] = [];

    const port = () => o.list()?.querySelector<HTMLElement>('[data-slot="select-viewport"]') ?? null;
    const chosen = () => {
        const option = o.list()?.querySelector('[role="option"][data-state="checked"]');
        const id = option?.getAttribute("aria-labelledby");
        return (id && option?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)) || null;
    };
    const first = () => {
        const option = o.list()?.querySelector('[role="option"]');
        const id = option?.getAttribute("aria-labelledby");
        return (id && option?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)) || null;
    };
    /** The value as it is seen. A site may draw it with words of its own and keep glass's for a
     *  screen reader alone (`sr-only`): then it is the words in the field that say the same. */
    const value = () => {
        const own = (root?.valueElement?.value as HTMLElement | undefined) ?? null;
        if (!own || !document.timeline || drawn(own)) return own;
        const says = own.textContent?.trim();
        const same = [...(field()?.querySelectorAll<HTMLElement>("*") ?? [])].filter((el) => el.textContent?.trim() === says && !el.contains(own) && drawn(el));
        return same.at(-1) ?? null;
    };
    /** Where the value stands once the field is let go: a press has the field a little smaller. */
    const atRest = (el: Element) => {
        const [words, trigger] = [wordsOf(el), field()!];
        const [drawn, box] = [trigger.getBoundingClientRect(), restingAnchor(trigger)!.getBoundingClientRect()];
        const k = drawn.width > 0 ? box.width / drawn.width : 1;
        return new DOMRect(box.left + (words.left - drawn.left) * k, box.top + (words.top - drawn.top) * k, words.width * k, words.height * k);
    };
    const seen = (el: Element) => {
        const [a, b] = [el.getBoundingClientRect(), port()?.getBoundingClientRect()];
        return !b || (a.top >= b.top - 1 && a.bottom <= b.bottom + 1);
    };

    function drop(): void {
        copy?.remove();
        copy = null;
        for (const el of held) el.removeAttribute("data-grow-copied");
        held = [];
    }
    /** Lay a copy of the value over the option that says the same. Under Reduce Motion nothing
     *  travels, so there is none: the option fades with its list, and the field keeps its words. */
    function hold(option: HTMLElement): void {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return drop();
        const [words, plate] = [value(), o.list()];
        const wrapper = plate?.parentElement;
        if (!words || !wrapper) return;
        const was = copy;
        copy = document.createElement("span");
        copy.className = "grow-value";
        copy.setAttribute("aria-hidden", "true");
        const style = getComputedStyle(words);
        for (const name of ["font", "letter-spacing", "line-height", "color", "text-transform"]) copy.style.setProperty(name, style.getPropertyValue(name));
        copy.append(...[...words.childNodes].map((node) => node.cloneNode(true)));
        const [at, box, own] = [wordsOf(option), wrapper.getBoundingClientRect(), atRest(words)];
        copy.style.zIndex = String((Number.parseInt(getComputedStyle(plate).zIndex, 10) || 0) + 1);
        Object.assign(copy.style, { left: `${at.left - box.left}px`, top: `${at.top + at.height / 2 - own.height / 2 - box.top}px`, width: `${Math.max(own.width, words.offsetWidth)}px`, height: `${own.height}px`, lineHeight: `${own.height}px` });
        if (was) was.replaceWith(copy);
        else wrapper.append(copy);
        // Let go with the field it was pressed in.
        const raw = wordsOf(words);
        if (!was && Math.abs(raw.width - own.width) > 0.1)
            copy.animate?.([{ transform: `translate(${raw.left - own.left}px, ${raw.top - own.top}px) scale(${raw.width / own.width})` }, { transform: "none" }], { duration: FADE, easing: "ease-out" });
        for (const el of held) el.removeAttribute("data-grow-copied");
        // The copy is the one that is drawn, so the words are never there twice.
        held = [option, words];
        for (const el of held) el.setAttribute("data-grow-copied", "");
    }

    const away = useAway({
        plate: o.list,
        origin: field,
        words: () => o.list()?.children ?? [],
        riders: () => (copy ? [copy] : []),
        gap: () => gap,
        landed: () => {
            moving = false;
            drop();
        },
    });
    let moving = false;
    // A second press on the field, as it opens, is the field's and no pick (`turn-press.ts`).
    const press = useTurnPress({ open, box: () => readOrigin(field()), moving: () => moving, shut: () => root?.onOpenChange(false) });

    async function set(): Promise<void> {
        await nextTick();
        const [plate, trigger] = [o.list(), field()];
        if (!plate || !trigger || !open()) return;
        // A document that plays no animation (a test's) measures nothing: the list is where it lands.
        if (!document.timeline) {
            waits.value = false;
            return away.laid();
        }
        const box = restingAnchor(trigger)!.getBoundingClientRect();
        const option = chosen() ?? first();
        const words = value();
        const own = plate.getBoundingClientRect();
        const at = option ? wordsOf(option) : own;
        const to = words ? atRest(words) : box;
        const height = Math.min(plate.offsetHeight, window.innerHeight - 2 * EDGE);
        const keep = (n: number, most: number) => Math.max(EDGE, Math.min(n, most));
        const rtl = getComputedStyle(trigger).direction === "rtl";
        const inset = rtl ? own.right - at.right : at.left - own.left;
        // With no words to meet, the list's own edge lies on the field's.
        const lead = !words ? inset : rtl ? box.right - to.right : to.left - box.left;
        const out = Math.max(0, inset - lead);
        const width = Math.max(plate.offsetWidth, box.width + out);
        const x = keep(rtl ? box.right + out - width : box.left - out, document.documentElement.clientWidth - EDGE - width);
        const y = keep(to.top + to.height / 2 - (at.top + at.height / 2 - own.top), window.innerHeight - EDGE - height);
        seat.value = { x: x - box.left, y: y - box.top, width };
        await nextTick();
        await new Promise((r) => requestAnimationFrame(r));
        if (!open() || !o.list()) return;
        const view = port();
        const mark = chosen();
        if (view && option) {
            const off = wordsOf(option);
            view.scrollTop += off.top + off.height / 2 - (to.top + to.height / 2);
        }
        if (mark && seen(mark)) {
            // The list rests on a whole pixel, or off the field where the window has no room: it
            // sets out from where the value stands all the same.
            const at = wordsOf(mark);
            if (words) gap = [to.left - at.left, to.top + to.height / 2 - at.top - at.height / 2];
            hold(mark);
        }
        waits.value = false;
        await nextTick();
        away.laid();
    }

    watch(
        open,
        (is) => {
            if (!is) return;
            moving = true;
            if (!away.present.value) {
                on.value = !!field() && o.grows();
                waits.value = true;
                seat.value = null;
                gap = null;
                if (!on.value) return;
                press.listen();
                away.begin();
                void set();
            } else if (on.value) away.begin();
        },
        { flush: "sync", immediate: true },
    );
    // After the render that writes the value chosen into the field.
    watch(
        open,
        (is) => {
            if (is || !on.value) return;
            const [option, words] = document.timeline ? [chosen(), value()] : [];
            if (option && words && seen(option) && !waits.value) {
                const [a, b] = [copy ? copy.getBoundingClientRect() : wordsOf(option), atRest(words)];
                gap = copy ? null : [b.left - a.left, b.top + b.height / 2 - a.top - a.height / 2];
                hold(option);
            } else drop();
            away.close();
        },
        { flush: "post" },
    );
    watch(
        away.present,
        (present) => {
            if (present) return;
            drop();
            endHold(o.list());
        },
        { flush: "sync" },
    );
    onBeforeUnmount(() => {
        press.stop();
        drop();
    });

    const reference: AnchorBox = {
        get contextElement() {
            return field() ?? undefined;
        },
        getBoundingClientRect: () => {
            const box = restingAnchor(field())?.getBoundingClientRect() ?? new DOMRect();
            const at = seat.value;
            return at ? new DOMRect(box.left + at.x, box.top + at.y, at.width, 0) : box;
        },
    };
    return {
        on,
        waits,
        /** The list has left the page: a trip that is not over by then ends with it. */
        left: () => {
            press.stop();
            if (away.present.value) away.end();
        },
        /** The press that turned the list round picks nothing in it; the one that opened it may slide to an option. */
        drop: (event: MouseEvent) => press.drop(event, false),
        /** One object for each seat, so the popper places the list again. */
        reference: computed(() => (seat.value ? { ...reference, contextElement: field() ?? undefined } : reference)),
    };
}
