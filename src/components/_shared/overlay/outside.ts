import { computed, shallowRef, watch, type ComputedRef, type ShallowRef } from "vue";
import type { DockPortalAttrs } from "./participation";
import { useRootScrollLock } from "./root-scroll-lock";
import { useSheetWidth } from "./sheet-width";

/**
 * THE TOUCH OUTSIDE. On touch a gesture begun on an open glass surface never moves the
 * page behind it, at any width: a phone held upright or sideways, and a tablet.
 *
 * The input decides, not the width. A surface that opens while the primary pointer is
 * coarse, or that a touch opened, takes the touch outside until it closes; a surface a
 * mouse opened on a fine pointer leaves the page as it was, however narrow the window.
 * The input is read once, as the surface opens.
 *
 * A modal Dialog or Sheet has its touch outside already: its scrim holds the page
 * through the root lock and takes the tap. Every other surface takes the root lock here
 * while it is open on touch, unless it is modal, since a modal menu holds the page
 * through reka's lock and a modal popover holds it itself. `overscroll-behavior:
 * contain` on the plate cannot hold the page: WebKit applies it only to a box whose
 * content overflows (webkit.org/b/243452), so a list that fits, and any part of a plate
 * outside its list, hands a swipe to the page. WebKit has no hold scoped to the plate
 * in CSS, so the lock holds a swipe begun beside the surface as well. iOS turns the
 * page's pan back on while the keyboard is up, so a swipe then can still move the page.
 *
 * A Select, a menu and a click Popover, modal or not, also lay a clear layer under the
 * plate (`outsideAttrs`), as an iPhone's menu and popover take the touch beside them:
 * the tap that closes the surface lands on the layer and presses nothing under it. A
 * modal menu turns `body`'s pointer events off, and in WebKit a tap on a spot with no
 * pointer events sends no click; the layer answers it. A modal popover lays the layer
 * with a mouse too, while it is open. The layer stands on its plate's own rung
 * (`useRung`): `--z-popover` on the page, and over the Dialog, the Sheet or the enlarged
 * figure it was opened in, so there too the tap closes it and presses nothing. A
 * `modal={false}` Sheet or Dialog lays no layer: the page beside it stays live to a
 * tap, as beside an iPhone's nonmodal sheet, so a site can keep the sheet open while
 * the reader works the page. A sheet whose tap beside should only close it is a modal
 * one, whose scrim takes that tap.
 *
 * The hold ends at the logical close, so the page is live while the surface leaves. The
 * hover arm of a Popover is a hint a fine pointer opened and has no root here: it holds
 * nothing.
 */
const COARSE_QUERY = "(pointer: coarse)";

let lastPointerType = "";
let noting = false;
/** What the press that is down went through. */
let pressed: readonly EventTarget[] = [];

function notePointer(event: PointerEvent): void {
    lastPointerType = event.pointerType;
    pressed = event.composedPath();
}
function noteRelease(): void {
    pressed = [];
}

/** Passive listeners for the document, laid by the first surface set up. */
function notePointers(): void {
    if (noting || typeof document === "undefined") return;
    const note = { capture: true, passive: true };
    document.addEventListener("pointerdown", notePointer, note);
    document.addEventListener("pointerup", noteRelease, note);
    document.addEventListener("pointercancel", noteRelease, note);
    noting = true;
}

/** Whether the reader is on touch: the primary pointer is coarse, or the last press
 *  was a touch. */
function onTouch(): boolean {
    if (lastPointerType === "touch") return true;
    return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia(COARSE_QUERY).matches
    );
}

export function useOverlayOutside(
    open: () => boolean,
    modal: () => boolean = () => false,
): {
    sheet: Readonly<ShallowRef<boolean>>;
    layer: ComputedRef<boolean>;
    held: ComputedRef<boolean>;
} {
    notePointers();
    const sheet = useSheetWidth(open);
    const touch = shallowRef(false);
    watch(
        open,
        (isOpen) => {
            if (isOpen) touch.value = onTouch();
        },
        { immediate: true, flush: "sync" },
    );
    const layer = computed(() => open() && touch.value);
    const held = computed(() => layer.value && !modal());
    useRootScrollLock(() => held.value);
    return { sheet, layer, held };
}

/**
 * The outside listens for click. On a touch, reka's outside press waits for the click
 * that ends the tap (`DismissableLayer`), and WebKit sends that click only to an element
 * that answers one. Apple's Safari Web Content Guide, Handling Events: "If the user taps
 * a nonclickable element, no events are generated." With this listener the tap's click
 * reaches the document, and reka closes the surface on it.
 */
export function answerTap(): void {}

/**
 * The clear layer, stacked at `zIndex` and authored before its plate in the same portal.
 * Its box is inline, so it covers the viewport whatever stylesheet the page loads.
 *
 * It carries reka's layer marker, `data-dismissable-layer`. reka counts a press as
 * inside a surface when the pressed element sits in that surface's layer or in a layer
 * that comes after it in the document. The surface this layer belongs to comes after it,
 * so a press on the layer is outside and closes it. A surface it was opened from comes
 * before it, so the same press is inside that one, which stays open.
 *
 * A surface a dock opened passes its portal stamp (`useDockParticipation`): a pointer
 * that moves onto the layer, or a tap on it, has not left the dock.
 */
export function outsideAttrs(
    zIndex: string,
    portal: DockPortalAttrs = {},
): Record<string, unknown> {
    return {
        ...portal,
        "data-slot": "overlay-outside",
        "data-dismissable-layer": "",
        "aria-hidden": "true",
        style: { position: "fixed", inset: "0", zIndex, pointerEvents: "auto" },
        onClick: answerTap,
    };
}

/**
 * Cancels an outside event that passed through `trigger`: the press is the trigger's
 * own, and its click toggles the surface. reka tests `trigger.contains(event.target)`
 * from a listener on the document, which sees a press inside a shadow root as a press
 * on the outermost host; the press's composed path holds every node it crossed.
 * So is the focus that press moves: WebKit gives a pressed button none, and it goes to
 * the nearest thing above it that takes some.
 */
export function keepTriggerPress(event: Event, trigger?: Element | null): void {
    const { detail } = event as CustomEvent<{ originalEvent?: Event } | null>;
    if (!trigger) return;
    const source = detail?.originalEvent;
    if (source?.composedPath().includes(trigger) || (source?.type === "focusin" && pressed.includes(trigger)))
        event.preventDefault();
}
