// The one owner of the three engagement attributes. A component says that it is held or
// engaged and binds the value it gets; the press is read from the document.
//
//   data-glass-press  the part under a primary press, by pointer or by key
//   data-held         a control whose value the hand is holding
//   data-engaged      a surface engaged for as long as it shows
//
// The press is written on a site's own markup too, any control that wears `data-engagement`,
// so its name carries the library's prefix.

/** `:data-held` for a control the hand holds. */
export const heldMark = (held: boolean): true | undefined => held || undefined;

/** `:data-engaged` for a surface engaged for as long as it shows. */
export const engagedMark = (engaged: boolean): "" | undefined => (engaged ? "" : undefined);

/** Whether a control takes no press: by its own state, or by a fieldset around it. */
export const isDisabled = (el: Element): boolean =>
    el.matches(':disabled, [data-disabled], [aria-disabled="true"]');

const shownOn = new WeakMap<Element, () => Element | undefined>();

/** Shows a control's press on the part that draws it (a pager's pip for its clear target),
 *  in place of the control. */
export function showPressOn(control: Element, part: () => Element | undefined): void {
    shownOn.set(control, part);
}

const PRESS_ATTR = "data-glass-press";
/** A press shows for at least this long, so a tap is seen. */
const PRESS_FLOOR_MS = 120;
const PRESSABLE =
    '[data-engagement="pressed"], [data-engagement="chosen"], [data-engagement="disclosed"]';
/** Where a press stops: a part that says what it is, or a site's own control. */
const ANSWERS =
    "[data-engagement], a[href], button, input, select, textarea, summary, [contenteditable]";

let installed = false;
let marked: Element | null = null;
let since = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function lift(): void {
    clearTimeout(timer);
    marked?.removeAttribute(PRESS_ATTR);
    marked = null;
}

function release(): void {
    if (!marked) return;
    clearTimeout(timer);
    timer = setTimeout(lift, Math.max(0, PRESS_FLOOR_MS - (performance.now() - since)));
}

function press(el: Element | undefined): void {
    lift();
    if (!el?.matches(PRESSABLE) || isDisabled(el)) return;
    const part = shownOn.get(el)?.() ?? el;
    // A site's own mark of this name stays the site's.
    if (part.hasAttribute(PRESS_ATTR)) return;
    marked = part;
    since = performance.now();
    part.setAttribute(PRESS_ATTR, "");
}

const answers = (node: EventTarget): node is Element =>
    node instanceof Element && node.matches(ANSWERS);

/**
 * Starts the press mark. One set of passive listeners on the document serves every control,
 * however many ask.
 */
export function installPress(): void {
    if (installed || typeof document === "undefined") return;
    installed = true;
    const passive = { capture: true, passive: true } as const;
    document.addEventListener(
        "pointerdown",
        (event) => {
            if (!event.isPrimary || event.button !== 0) return;
            // The nearest part that answers takes the press: a field inside a pressable
            // row is not a press on the row.
            press(event.composedPath().find(answers));
        },
        passive,
    );
    document.addEventListener(
        "keydown",
        (event) => {
            if (event.repeat || (event.key !== " " && event.key !== "Enter")) return;
            // A key acts on the focused element alone.
            const [target] = event.composedPath();
            press(target instanceof Element ? target : undefined);
        },
        passive,
    );
    // A native drag takes the pointer over, of a selection that runs through the control's words
    // for one. Chromium says so with `pointercancel`; WebKit sends `dragstart` and no release.
    for (const type of ["pointerup", "pointercancel", "dragstart", "keyup"] as const) {
        document.addEventListener(type, release, passive);
    }
    window.addEventListener("blur", lift);
}
