import { ref, watch, type Ref } from "vue";

export interface FoundRegion {
    open: () => boolean;
    /** Whether closed content stays in the page. Where it doesn't, only a find is heard. */
    kept: () => boolean;
    el: () => HTMLElement | null | undefined;
    /** The trigger, or its id. */
    trigger: () => HTMLElement | string | null;
    disabled?: () => boolean;
    /** Open the region through its model, as a press on its trigger would. */
    show: () => void;
}

const HANDS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

/**
 * Keep a region where the browser has just scrolled it while the item that closes for it
 * (a single Accordion's) gives up its height above. The browser's own anchoring loses part
 * of a pixel a frame, and not every engine has it. A person who takes the page ends it, and
 * a page that scrolls smoothly is still on its way, so it is left alone.
 */
function holdPlace(el: HTMLElement): void {
    let port = el.parentElement;
    while (port && !(/auto|scroll/.test(getComputedStyle(port).overflowY) && port.scrollHeight > port.clientHeight)) {
        port = port.parentElement;
    }
    const scroller = (port ?? document.scrollingElement) as HTMLElement | null;
    if (!scroller || getComputedStyle(scroller).scrollBehavior === "smooth") return;
    const anchor = scroller.style.overflowAnchor;
    const at = el.getBoundingClientRect().top;
    const until = performance.now() + 1500;
    let held = true;
    const letGo = () => void (held = false);
    for (const hand of HANDS) window.addEventListener(hand, letGo, { capture: true, passive: true });
    scroller.style.overflowAnchor = "none";
    // The regions that can move this one: those closing in the box that scrolls it. Each is
    // asked for its own animations, since a page-wide list sorts every one on the page.
    const within = port ?? (el.getRootNode() as Document | ShadowRoot);
    let quiet = 0;
    const frame = () => {
        const closing = [...within.querySelectorAll('.disclosure-content[data-armed][data-state="closed"]')]
            .flatMap((region) => region.getAnimations?.() ?? [])
            .some((a) => (a as CSSAnimation).animationName === "disclosure-close" && a.playState === "running");
        quiet = closing ? 0 : quiet + 1;
        if (held) {
            const moved = el.getBoundingClientRect().top - at;
            if (Math.abs(moved) >= 0.5) scroller.scrollBy({ top: moved, behavior: "instant" });
        }
        if (held && quiet < 4 && performance.now() < until) return void requestAnimationFrame(frame);
        scroller.style.overflowAnchor = anchor;
        for (const hand of HANDS) window.removeEventListener(hand, letGo, { capture: true });
    };
    requestAnimationFrame(frame);
}

/**
 * A control that is only hidden keeps the focus until the browser drops it to the page's body,
 * which an overlay's focus scope never hears of. It goes to the region's trigger, and where
 * that can't take it to the nearest box round the region that can, such as a Dialog.
 */
function handFocusOver(el: HTMLElement, trigger: HTMLElement | string | null): void {
    const root = el.getRootNode() as Document | ShadowRoot;
    if (!root.activeElement || !el.contains(root.activeElement)) return;
    const first = typeof trigger === "string" ? root.getElementById?.(trigger) : trigger;
    first?.focus({ preventScroll: true });
    for (let to = el.parentElement; to && el.contains(root.activeElement); to = to.parentElement) {
        to.focus({ preventScroll: true });
    }
}

/**
 * The browser reaches inside a closed region (`hidden="until-found"`) in two ways: a find, a
 * link or a text fragment, which it announces with `beforematch`, and a form's failed check,
 * which has to put focus on the field it failed on. Both open the region.
 *
 * `found` is true from that moment until the region closes. The sheets read it to open the
 * region at its full height and fade it in: the browser scrolls to the words at once, and a
 * height still growing would carry them out of view.
 */
export function useFoundRegion(region: FoundRegion): {
    found: Readonly<Ref<boolean>>;
    /** Whether the region should open; reka's own regions open themselves on it. */
    onBeforematch: (event: Event) => boolean;
    onInvalid: (event: Event) => void;
} {
    const found = ref(false);
    let checking = false;
    watch(region.open, (open) => void (open || (found.value = false)), { flush: "sync" });

    // As the region closes, and for whoever steps into it on its way.
    let closing: AbortController | undefined;
    watch(
        region.open,
        (open) => {
            closing?.abort();
            const el = region.el();
            if (open || !el || !region.kept()) return;
            const over = () => handFocusOver(el, region.trigger());
            over();
            closing = new AbortController();
            el.addEventListener("focusin", over, { signal: closing.signal });
        },
        { flush: "post" },
    );

    /* The event bubbles, so a region that holds the one found hears it too and is left as it
       is. A region that stays closed after all, one that is disabled or that its site holds
       shut, is hidden again: the browser has already shown it. */
    function onBeforematch(event: Event): boolean {
        const el = event.currentTarget as HTMLElement;
        const opens = event.target === el && !region.disabled?.();
        // Ahead of reka's own listener on the same element, which would toggle the region.
        if (!opens) event.stopImmediatePropagation();
        if (event.target === el) {
            // A link's target takes the focus next, and the region opens a frame later: the
            // focus is no longer one that stepped into a closing region.
            closing?.abort();
            found.value = opens;
            // On the element at once: the browser scrolls before the next render.
            if (opens) el.setAttribute("data-found", "true");
            requestAnimationFrame(() => {
                if (opens) holdPlace(el);
                requestAnimationFrame(() => {
                    if (region.open()) return;
                    found.value = false;
                    handFocusOver(el, region.trigger());
                    el.setAttribute("hidden", "until-found");
                });
            });
        }
        return opens;
    }

    /* The browser gives focus to the first field that failed, and only to one it can reach,
       as soon as every field has said so. The region is reachable for that long, and opens
       if the focus came to it. A check that moves no focus (`checkValidity()`) opens
       nothing. */
    function onInvalid(event: Event): void {
        const el = event.currentTarget as HTMLElement;
        if (checking || region.open() || !region.kept()) return;
        checking = true;
        closing?.abort();
        const hidden = el.getAttribute("hidden");
        const inert = el.inert;
        el.removeAttribute("hidden");
        el.inert = false;
        // WebKit asks whether a field can take focus of the last layout it made.
        void el.offsetHeight;
        const field = () => {
            const at = (el.getRootNode() as Document | ShadowRoot).activeElement;
            return at && el.contains(at) ? at : null;
        };
        requestAnimationFrame(() => {
            checking = false;
            if (region.open()) return;
            if (!field()) {
                if (hidden !== null) el.setAttribute("hidden", hidden);
                el.inert = inert;
                return;
            }
            found.value = true;
            if (!region.disabled?.()) region.show();
            requestAnimationFrame(() => {
                field()?.scrollIntoView({ block: "nearest" });
                // A region its site holds shut keeps the field in sight all the same: the
                // form can't be sent without it.
                if (!region.open()) found.value = false;
            });
        });
    }

    return { found, onBeforematch, onInvalid };
}
