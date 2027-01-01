import {
    computed,
    getCurrentInstance,
    inject,
    nextTick,
    onMounted,
    onScopeDispose,
    provide,
    shallowReactive,
    shallowRef,
    watch,
    type ComputedRef,
    type CSSProperties,
    type InjectionKey,
} from "vue";
import { suspendShortcuts } from "../../../composables/keyboard/suspend";
import { deepActive } from "../focus";
import type { PointerDownOutsideEvent } from "../interaction";
import {
    around,
    gapOf,
    holds,
    hostOf,
    OVERLAY_HOST,
    OVERLAYS,
    raisedBoxes,
    type OverlayRole,
} from "./contract";
import { useTeleportTarget } from "./shadow-modal";

/**
 * THE OPEN OVERLAYS, in the order they opened. The contract (`contract.ts`) says how each
 * role behaves; this carries it out, once for all of them.
 *
 * ESCAPE. reka closes its top layer from a `keydown` listener on `window` and never marks
 * the key, so a page's own Escape shortcut ran as well. The newest open overlay takes the
 * key on `document` instead, after every element on its way and every other `document`
 * listener has had it (a field that clears first keeps it, and so does a panel inside the
 * overlay) and before any `window` listener: it asks its own `escapeKeyDown` listeners,
 * marks the key and, unless one of them kept it open, closes. reka's listener finds the key
 * marked and does nothing. A reka layer glass doesn't draw, inside the overlay or after it
 * in the page, is above it and keeps the key.
 *
 * A Dialog or a Sheet that isn't modal stands beside a live page. When its listeners keep
 * it open on a key pressed outside it, the key goes on, unmarked, to the overlay under it
 * and then to the page.
 *
 * KEYS. A modal overlay owns the keyboard while it is open: every shortcut the page had
 * registered rests until it closes (`suspendShortcuts`).
 */
interface Layer {
    role: OverlayRole;
    element: () => Element | null;
    modal: () => boolean;
    /** Whether it leaves Escape to the overlay under it. */
    passes: () => boolean;
    /** Whether the key is this overlay's to take. */
    claims: (event: KeyboardEvent) => boolean;
    ask: (event: KeyboardEvent) => void;
    outside: (event: PointerDownOutsideEvent) => void;
    close: () => void;
}
const stack: Layer[] = [];

const OPEN_LAYER =
    '[data-dismissable-layer]:not([data-state="closed"], [data-slot="overlay-outside"])';

/** The element reka knows `layer` by: its content, or the layer inside a popper's wrapper. */
const layerOf = (el: Element): Element =>
    el.matches("[data-dismissable-layer]")
        ? el
        : (el.querySelector("[data-dismissable-layer]") ??
          el.closest("[data-dismissable-layer]") ??
          el);

function strangerAbove(el: Element): boolean {
    const own = new Set(stack.map((l) => l.element()).filter((e) => e !== null).map(layerOf));
    return [...document.querySelectorAll(OPEN_LAYER)].some(
        (other) =>
            !own.has(other) &&
            !other.contains(el) &&
            !!(el.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING),
    );
}

/** Whether `layer`'s listeners keep it open, with the key itself left unmarked. */
function declines(layer: Layer, event: KeyboardEvent): boolean {
    let kept = false;
    const preventDefault = (): void => void (kept = true);
    Object.defineProperty(event, "preventDefault", { configurable: true, value: preventDefault });
    layer.ask(event);
    Reflect.deleteProperty(event, "preventDefault");
    return kept;
}

/** Puts the listener below last on `document` for this key, whoever listened since. */
function seatLast(event: KeyboardEvent): void {
    if (event.key !== "Escape") return;
    document.removeEventListener("keydown", onKeydown);
    document.addEventListener("keydown", onKeydown);
}

function onKeydown(event: KeyboardEvent): void {
    // A `document` listener that stops the key keeps it from the overlay, marked or not.
    if (event.key !== "Escape" || event.defaultPrevented || event.cancelBubble) return;
    for (const layer of [...stack].reverse()) {
        const el = layer.element();
        // A submenu that isn't drawn, or a surface on its way out, leaves the key to the next.
        if (!el?.isConnected || layerOf(el).matches('[data-state="closed"]')) continue;
        if (strangerAbove(layerOf(el)) || !layer.claims(event)) return;
        if (layer.passes()) {
            layer.ask(event);
            if (event.defaultPrevented) return;
            continue;
        }
        const beside =
            OVERLAYS[layer.role].host === "top" &&
            !layer.modal() &&
            !holds(el, event.composedPath()[0] as Node);
        if (beside && declines(layer, event)) continue;
        if (!beside) layer.ask(event);
        const kept = event.defaultPrevented;
        event.preventDefault();
        if (!kept) layer.close();
        return;
    }
}

/** The outside press reka would report, for a press this document never heard: its target is
 *  the frame that took the focus, or the page's root. */
function unheardPress(at: Element): PointerDownOutsideEvent {
    const aimed = <E extends Event>(event: E): E => (at.dispatchEvent(event), event);
    const originalEvent = aimed(new PointerEvent("glass:unheard-press"));
    return aimed(
        new CustomEvent("dismissableLayer.pointerDownOutside", {
            cancelable: true,
            detail: { originalEvent },
        }),
    );
}

/* A press in another document reaches this one only as the window losing its focus: to a
   frame in the page, or, in a framed page, to the page round it. A framed page can't tell
   that from the reader leaving for another window, which closes the overlay too. */
function onBlur(): void {
    setTimeout(() => {
        const at = deepActive();
        const frame = at?.matches("iframe, object, embed") ? at : null;
        if (!frame && (window.parent === window || document.hasFocus())) return;
        for (const layer of [...stack].reverse()) {
            const el = layer.element();
            if (frame && el && holds(el, frame)) return;
            if (OVERLAYS[layer.role].frame) {
                const press = unheardPress(frame ?? document.documentElement);
                layer.outside(press);
                if (!press.defaultPrevented) layer.close();
            } else if (layer.modal()) return;
        }
    });
}

function join(layer: Layer): void {
    if (stack.length === 0) {
        window.addEventListener("keydown", seatLast, true);
        document.addEventListener("keydown", onKeydown);
        window.addEventListener("blur", onBlur);
    }
    stack.push(layer);
}
function leave(layer: Layer): void {
    const at = stack.indexOf(layer);
    if (at === -1) return;
    stack.splice(at, 1);
    if (stack.length > 0) return;
    window.removeEventListener("keydown", seatLast, true);
    document.removeEventListener("keydown", onKeydown);
    window.removeEventListener("blur", onBlur);
}

/** The overlay a component is drawn inside, for what it opens to stand above. */
interface Around {
    element: () => Element | null;
    z: () => string;
}
/* A RAISED BOX: a `popover="manual"` element the size of the screen in the browser's top
   layer. A modal Dialog's or Sheet's and the toasts' is `OverlayLayer.vue`'s; an anchored
   overlay opened from a native box has one made for it below. */
export const TOP_LAYER =
    typeof HTMLElement !== "undefined" && "showPopover" in HTMLElement.prototype;

export const LAYER_STYLE = {
    position: "fixed",
    inset: "0",
    width: "auto",
    height: "auto",
    maxWidth: "none",
    maxHeight: "none",
    margin: "0",
    padding: "0",
    border: "0",
    overflow: "visible",
    background: "none",
    color: "inherit",
    contain: "layout",
    pointerEvents: "none",
} as const satisfies CSSProperties;

/** Shows `box` over every other box, the focus left where it is. `showPopover()` focuses the
 *  first `autofocus` element inside, ahead of the focus trap, which then took that element
 *  for what had opened the Dialog. So nothing inside is marked `autofocus` while it runs. */
export function showOnTop(box: HTMLElement): void {
    const marked = [...box.querySelectorAll("[autofocus]")].map(
        (el) => [el, el.getAttribute("autofocus") ?? ""] as const,
    );
    for (const [el] of marked) el.removeAttribute("autofocus");
    if (box.matches(":popover-open")) box.hidePopover();
    box.showPopover();
    for (const [el, value] of marked) el.setAttribute("autofocus", value);
}

/** What is opened from a dock is drawn outside it, where the sizes the dock sets do not reach: its
 *  icons' go with it. */
const DOCK_SIZES = ["--dock-icon-glyph", "--dock-control-glyph-size"];
function dockSizes(from: Element | null | undefined): Record<string, string> {
    const dock = from?.closest(".glass-dock, [data-glass-dock-portal]");
    if (!dock) return {};
    const style = getComputedStyle(dock);
    return Object.fromEntries(DOCK_SIZES.map((name) => [name, style.getPropertyValue(name).trim()]).filter(([, size]) => size));
}

const AROUND: InjectionKey<Around | null> = Symbol("glass-overlay-around");

export interface OverlayLayer {
    /** The `z-index` it stands at. */
    z: ComputedRef<string>;
    /** The sizes of the dock it was opened from. */
    dock: ComputedRef<Record<string, string>>;
    /** Those, and its place for the stylesheet, `--overlay-z`. */
    style: ComputedRef<Record<string, string>>;
    /** The box its portal goes to; undefined for the site's own (`teleportTo`, or `body`). */
    to: ComputedRef<HTMLElement | undefined>;
    /** The gap to its trigger, in px, for a popper given no `sideOffset`. */
    gap: ComputedRef<number>;
    /** For reka's `escapeKeyDown`: every key but the one already asked about. */
    onEscapeKeyDown: (event: KeyboardEvent) => void;
    /** For reka's `interactOutside`: keeps the overlay through a press or a focus that isn't
     *  beside it. */
    keepOutside: (event: Event) => void;
    /** Whether a Dialog or a Sheet is drawn in a layer of its own over the page
     *  (`OverlayLayer.vue`): a modal one is, and so is one opened over a modal one or from
     *  inside a box the page has raised. */
    raised: ComputedRef<boolean>;
}

/**
 * Takes a place among the open overlays while `open()`, and gives back the contract's
 * answers for it. Where it stands is read at each open and kept through the leave.
 */
export function useOverlayLayer(o: {
    role: OverlayRole;
    open: () => boolean;
    /** The overlay's element; anything else while it isn't drawn. */
    element: () => unknown;
    close: () => void;
    /** Asks the overlay's `escapeKeyDown` listeners. */
    emit?: (event: KeyboardEvent) => void;
    /** Asks its `pointerDownOutside` and `interactOutside` listeners. */
    outside?: (event: PointerDownOutsideEvent) => void;
    /** Whether the page rests while it is open. */
    modal?: () => boolean;
    /** What opened it, or what it is placed against. Where that says nothing, its place is
     *  read from where its component is written. */
    trigger?: () => unknown;
    /** True for a part that stands in the page for as long as it is there, a palette's list:
     *  Escape has nothing of it to close, so inside another overlay it closes that one. */
    stands?: () => boolean;
    /** False for a key that isn't this overlay's to take. */
    claims?: (event: KeyboardEvent) => boolean;
    /** Whether it is round what it holds. Default always; an ExpandableContainer is only
     *  while it is enlarged. */
    raised?: () => boolean;
    /** False for one drawn where it is written, with no portal. */
    portal?: () => boolean;
}): OverlayLayer {
    const rule = OVERLAYS[o.role];
    const instance = getCurrentInstance();
    const parent = inject(AROUND, null);
    const siteTarget = useTeleportTarget();
    const element = (): Element | null => {
        const el = o.element();
        return typeof Element !== "undefined" && el instanceof Element ? el : null;
    };
    const place = shallowRef<{ to?: HTMLElement; z: string; gap: number; dock: Record<string, string> }>({
        z: `var(${rule.z})`,
        gap: 0,
        dock: {},
    });
    const overModal = shallowRef(false);
    const fromRaised = shallowRef(false);
    let under = new Set<Element>();

    /* A layer of its own in a native popover or dialog. Made empty at the open, so the portal
       fills it, and gone once the overlay has left it. */
    let box: HTMLElement | null = null;
    let tidy = (): void => {};
    function boxIn({ parent, slot }: Home, raise: boolean): HTMLElement {
        // Reopened as it leaves: it is still in there.
        if (box?.isConnected && box.parentNode === parent) return box;
        const made = document.createElement("div");
        if (slot) made.slot = slot;
        if (raise) {
            made.dataset.slot = "overlay-layer";
            made.setAttribute(OVERLAY_HOST, "");
            made.setAttribute("popover", "manual");
            Object.assign(made.style, LAYER_STYLE);
        } else made.style.display = "contents";
        parent.append(made);
        if (raise) showOnTop(made);
        const emptied = new MutationObserver(() => tidyMade());
        const tidyMade = (): void => {
            if (box === made && o.open()) return;
            // A closed Select keeps one empty element in its portal.
            if ([...made.children].some((el) => el.childElementCount > 0)) return;
            emptied.disconnect();
            if (box === made) {
                box = null;
                place.value = { ...place.value, to: undefined };
            }
            // The portal leaves it in the next patch.
            void nextTick(() => made.remove());
        };
        emptied.observe(made, { childList: true });
        box = made;
        tidy = tidyMade;
        return made;
    }

    function read(): void {
        const trigger = o.trigger?.();
        const written = (instance?.vnode.el as Node | null | undefined) ?? null;
        const from = trigger instanceof Node && trigger.isConnected ? trigger : written;
        const top = rule.host === "top";
        const host = hostOf(from, top) ?? hostOf(written, top);
        fromRaised.value = top && (hostOf(from) ?? hostOf(written)) !== null;
        if (top) under = raisedBoxes(from, deepActive());
        // A site that already draws its overlays inside that box keeps them there.
        const site = siteTarget();
        const kept = host && site && holds(host, site) ? (site as unknown as ParentNode) : null;
        const native =
            TOP_LAYER &&
            !top &&
            (o.portal?.() ?? true) &&
            host &&
            !host.hasAttribute(OVERLAY_HOST);
        const home = host && !kept ? homeOf(holds(host, from) ? from : written, host) : null;
        const over = parent?.element();
        const above = over ? Number.parseInt(getComputedStyle(over).zIndex, 10) : Number.NaN;
        place.value = {
            to: native
                ? boxIn(home ?? { parent: kept!, slot: "" }, true)
                : home?.slot
                  ? boxIn(home, false)
                  : (home?.parent as HTMLElement | undefined),
            z: !parent
                ? `var(${rule.z})`
                : `max(var(${rule.z}), calc(${Number.isNaN(above) ? parent.z() : above} + 1))`,
            gap: gapOf(o.role, from instanceof Element ? from : from?.parentElement),
            dock: dockSizes(from instanceof Element ? from : from?.parentElement),
        };
    }

    let asked: KeyboardEvent | null = null;
    const self: Layer = {
        role: o.role,
        element,
        modal: () => o.modal?.() ?? false,
        passes: () => (o.stands?.() ?? false) && !!parent?.element(),
        claims: (event) => o.claims?.(event) ?? true,
        ask: (event) => {
            asked = event;
            o.emit?.(event);
        },
        outside: (event) => o.outside?.(event),
        close: o.close,
    };
    let wake: (() => void) | null = null;
    const rest = (on: boolean): void => {
        if (!on) {
            wake?.();
            wake = null;
        } else wake ??= suspendShortcuts();
    };
    watch(
        o.open,
        (open) => {
            if (typeof window === "undefined") return;
            leave(self);
            if (open) {
                overModal.value = pageIsCovered();
                read();
                join(self);
            } else void nextTick(() => tidy());
        },
        { immediate: true, flush: "sync" },
    );
    // Raised in setup, ahead of the content: what the content registers stays live.
    watch(() => typeof window !== "undefined" && o.open() && self.modal(), rest, {
        immediate: true,
        flush: "sync",
    });
    // One open from its first render had no trigger to read before this.
    onMounted(() => o.open() && read());
    onScopeDispose(() => {
        leave(self);
        rest(false);
        box = null;
        void nextTick(() => tidy());
    });

    const isAround = (): boolean => o.raised?.() ?? true;
    provide(AROUND, {
        element: () => (isAround() ? element() : (parent?.element() ?? null)),
        z: () => (isAround() ? place.value.z : (parent?.z() ?? "0")),
    });
    return {
        z: computed(() => place.value.z),
        dock: computed(() => place.value.dock),
        style: computed(() => ({ "--overlay-z": place.value.z, ...place.value.dock })),
        to: computed(() => place.value.to),
        gap: computed(() => place.value.gap),
        onEscapeKeyDown: (event) => {
            if (event !== asked) return o.emit?.(event);
            // Asked, kept open and passed on. reka closes it unless the key reads as marked,
            // which it reads next, once: the page's own listeners after it find it unmarked.
            if (!event.defaultPrevented) markForNextRead(event);
        },
        raised: computed(() => self.modal() || overModal.value || fromRaised.value),
        keepOutside: (event) => {
            if (!rule.dock) return;
            const { detail } = event as CustomEvent<{ originalEvent?: Event } | null>;
            const origin = detail?.originalEvent;
            // reka answers a touch at its click, when the press has no path left to read.
            let at = (origin?.composedPath()[0] ?? origin?.target) as Node | null | undefined;
            for (; at; at = around(at)) {
                if (!(at instanceof Element)) continue;
                if (
                    (!self.modal() && at.classList.contains("glass-dock")) ||
                    (raisedBeside(at, element()) && (self.modal() || !under.has(at)))
                )
                    return event.preventDefault();
            }
        },
    };
}

function markForNextRead(event: Event): void {
    const get = (): boolean => Reflect.deleteProperty(event, "defaultPrevented");
    Object.defineProperty(event, "defaultPrevented", { configurable: true, get });
}

/** Where in a native box an overlay goes, and the slot it takes there. */
interface Home {
    parent: ParentNode;
    slot: string;
}

/**
 * The place in `box` an overlay opened from `from` goes to, in the tree `from` is styled in:
 * a stylesheet reaches one tree, and an element with a shadow root draws only the children
 * it has a slot for. That is `box` where the two share a tree. Where a shadow root lies
 * between, it is the outermost node of the opener's tree still inside the box, and there the
 * slot that draws the way down to the opener, so the overlay is drawn wherever the opener is.
 * An opener that is itself that node is a control, so the overlay goes beside it, in its slot.
 */
function homeOf(from: Node | null, box: HTMLElement): Home {
    const root = from?.getRootNode();
    if (!from || root === box.getRootNode() || box.hasAttribute(OVERLAY_HOST))
        return { parent: box, slot: "" };
    let at = from;
    let below = from;
    for (let n: Node | null = from; n && n !== box; n = around(n))
        if (n !== at && n.getRootNode() === root) [below, at] = [at, n];
    return {
        parent: (at === from ? from.parentNode : (at as Node & ParentNode)) ?? box,
        slot: (below as Element).slot ?? "",
    };
}

/** Whether `at` is a raised box that doesn't hold the overlay: a native popover or dialog, or
 *  another overlay's layer. A press that reaches one beside a modal is over it, since a modal
 *  covers the rest; beside a live Sheet it can be the box the Sheet was opened from, or any
 *  that was up before it. A Slider's body, which glass raises where it stands, isn't one. */
function raisedBeside(at: Element, overlay: Element | null): boolean {
    if (!(at instanceof HTMLElement) || at.closest('[data-slot="slider"]')) return false;
    return hostOf(at) === at && !holds(at, overlay);
}

/* THE RAISED LAYERS (`OverlayLayer.vue`), in the order they were raised. */
const raised = shallowReactive<object[]>([]);

/** Whether any modal layer stands over the page. */
export const pageIsCovered = (): boolean => raised.length > 0;
/** How many layers have been raised: the toasts go back on top at each. */
export const raises = shallowRef(0);

/** Takes a place in the order of raising while `on()`. Its place, from 0. */
export function useRaised(on: () => boolean): ComputedRef<number> {
    const self = {};
    const drop = (): void => {
        const at = raised.indexOf(self);
        if (at !== -1) raised.splice(at, 1);
    };
    watch(
        on,
        (now) => {
            if (typeof window === "undefined") return;
            drop();
            if (now) {
                raised.push(self);
                raises.value += 1;
            }
        },
        { immediate: true, flush: "sync" },
    );
    onScopeDispose(drop);
    return computed(() => Math.max(0, raised.indexOf(self)));
}
