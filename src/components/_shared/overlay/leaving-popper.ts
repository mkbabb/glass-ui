import { computed, onBeforeUnmount, shallowRef, watch, type ComputedRef } from "vue";
import { deepActive } from "../focus";
import { keepTriggerPress } from "./outside";

type Box = Pick<DOMRect, "x" | "y" | "width" | "height" | "top" | "right" | "bottom" | "left">;
type Anchor = Element | AnchorBox | null | undefined;

/** A box on the page a popper can place against, as floating-ui reads one. */
export interface AnchorBox {
    getBoundingClientRect(): Box;
    contextElement?: Element;
}

/**
 * A leaving popper holds where it is and takes nothing, as a leaving Sheet and Dialog do.
 * `reference` is the live anchor while open (set from the mount: reka hands a prop down
 * only if it was set then), the held box (`latch`) from the close; a reopen glides it back.
 * `inert` while closed. The close hands focus in the content (or a sub-menu it opened) to
 * the trigger, or with none to where it was at the open, and lifts reka's hide of the page
 * from that node's line; a reopen hands both back. At the unmount, focus left there or on
 * `body` goes to the trigger in place of reka's return, unless a press outside moved it.
 * A press on the trigger is never outside, shadow root or not (`keepTriggerPress`).
 */
export function useLeavingPopper(o: {
    open: () => boolean;
    anchor: () => Anchor;
    trigger: () => HTMLElement | null | undefined;
    /** The content, or an element around it, while it is mounted. */
    content: () => unknown;
    /** True when the close came from a pointer, so the trigger takes focus without the
     * keyboard ring (a pointer pick leaves the trigger as a click leaves a button). */
    quiet?: () => boolean;
}): {
    reference: ComputedRef<Element | AnchorBox | undefined>;
    inert: ComputedRef<"" | undefined>;
    outside: (event: Event) => void;
    closeAutoFocus: (event: Event) => void;
} {
    const held = shallowRef<Latch | null>(null);
    let focused: HTMLElement | null = null;
    let opener: Element | null = null;
    let lifted: Element[] = [];
    let kept = false;
    let frame = 0;
    const content = (el = o.content()) => (el instanceof Element && el.isConnected ? el : null);
    // The node in the content holding `el`: itself, or the row its sub-menu opened from,
    // found in the tree that holds the sub-menu.
    const own = (el: Element | null): Element | null => {
        const sub = el?.closest('[data-slot="menu-sub-content"]')?.getAttribute("aria-labelledby");
        const tree = el?.getRootNode() as Document | ShadowRoot | undefined;
        return !el || content()?.contains(el) ? el : own(sub ? (tree?.getElementById(sub) ?? null) : null);
    };
    const trigger = () => o.trigger() ?? (opener instanceof HTMLElement ? opener : null);
    const lost = (active = deepActive()) => active === document.body || !!own(active);
    const hand = (to: HTMLElement) =>
        to.focus({ preventScroll: true, focusVisible: o.quiet?.() ? false : undefined });
    // Each frame while mounted: closed, the box takes in a re-lay; open, it glides home.
    const tick = () => {
        const h = held.value;
        if (!h || !content() || (o.open() && h.glide(o.anchor()))) return unlatch();
        if (o.open()) held.value = { ...h };
        else h.read();
        frame = requestAnimationFrame(tick);
    };
    const follow = (event: Event) => held.value?.follow(event);
    const unlatch = () => {
        held.value = null;
        cancelAnimationFrame(frame);
        removeEventListener("scroll", follow, { capture: true });
    };

    watch(
        o.open,
        (open) => {
            const active = deepActive();
            if (open) {
                if (content()) lifted.forEach((n) => n.setAttribute("aria-hidden", "true"));
                else unlatch();
                lifted = [];
                kept = false;
                opener = active;
                return;
            }
            held.value ??= latch(o.anchor());
            cancelAnimationFrame(frame);
            if (held.value) {
                frame = requestAnimationFrame(tick);
                addEventListener("scroll", follow, { capture: true, passive: true });
            }
            focused = kept ? null : (own(active) as HTMLElement | null);
        },
        { flush: "sync" },
    );
    watch(
        o.open,
        (open) => {
            const to = trigger();
            if (open) {
                if (focused?.isConnected && deepActive() === to)
                    focused.focus({ preventScroll: true });
                focused = null;
            } else if (to && focused && lost()) {
                for (let node: Element | null = to; node; node = node.parentElement)
                    if (node.matches('[aria-hidden="true"][data-aria-hidden]')) {
                        node.removeAttribute("aria-hidden");
                        lifted.push(node);
                    }
                hand(to);
            }
        },
        { flush: "post" },
    );
    onBeforeUnmount(unlatch);
    return {
        reference: computed(() => held.value ?? o.anchor() ?? undefined),
        inert: computed(() => (o.open() ? undefined : "")),
        outside: (event) => {
            keepTriggerPress(event, o.trigger());
            if (!event.defaultPrevented) kept = true;
        },
        closeAutoFocus: (event) => {
            const to = trigger();
            if (event.defaultPrevented || !to) return;
            event.preventDefault();
            if (!kept && lost()) hand(to);
        },
    };
}

type Latch = AnchorBox & { read(): void; follow(e: Event): void; glide(to: Anchor): boolean };

/**
 * The anchor's box at the close, moved only by a scroll of a box its element sits in, by
 * the anchor's travel since the last read. A read is taken each frame unless such a box has
 * scrolled since its last event (it reports a frame later), so a re-lay moves nothing, and
 * a sticky bar, a fixed dock or a consumer's own box holds.
 */
function latch(anchor: Anchor): Latch | null {
    if (!anchor) return null;
    const el = anchor instanceof Element ? anchor : anchor.contextElement;
    const scrolled = () => {
        let s = "";
        for (let n = el?.parentElement; n; n = n.parentElement) s += `${n.scrollTop} ${n.scrollLeft} `;
        return s;
    };
    let [at, mark] = [anchor.getBoundingClientRect(), scrolled()];
    const box = new DOMRect(at.x, at.y, at.width, at.height);
    const keys = ["x", "y", "width", "height"] as const;
    return {
        contextElement: el,
        getBoundingClientRect: () => box,
        read: () => (at = scrolled() === mark ? anchor.getBoundingClientRect() : at),
        follow: (event) => {
            if (!el || !(event.target as Node).contains(el)) return;
            const now = anchor.getBoundingClientRect();
            box.x += now.x - at.x;
            box.y += now.y - at.y;
            [at, mark] = [now, scrolled()];
        },
        glide: (to) => {
            const end = to?.getBoundingClientRect() ?? box;
            keys.forEach((k) => (box[k] += (end[k] - box[k]) / 3));
            return keys.every((k) => Math.abs(end[k] - box[k]) < 0.2);
        },
    };
}
