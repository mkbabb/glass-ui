/**
 * The one focusable-descendant selector. Sequential-focus candidates only:
 * `:not([disabled])` on the form controls, `tabindex="-1"` excluded (programmatic
 * targets are not part of the tab order a disclosure hands focus to).
 *
 * DELIBERATE NON-MEMBER: `useDockClickIntegrity`'s interactive-ancestor probe
 * (dock/composables/useDockClickIntegrity.ts) is a WIDER, different question — "was
 * this pointer event aimed at something interactive", which includes disabled controls,
 * `[role=button]` and `tabindex="-1"` targets. It must NOT fold onto this constant.
 */
export const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "summary",
    '[contenteditable="true"]',
    '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Whether it is on the page for a person to reach. False inside `display: none`, and inside a
 * region the browser skips (`hidden="until-found"`), which computed `display` and `visibility`
 * don't tell.
 */
export function shown(el: Element): boolean {
    return el.checkVisibility?.({ visibilityProperty: true }) ?? true;
}

/**
 * The focused element, through open shadow roots. In a page whose glass sits in a shadow
 * root, `document.activeElement` is that root's outermost host; this is the element inside
 * it that holds focus. The dock's reads of the focused element go through it, as do the
 * overlays', the Dialog's and the Sheet's, Tabs', the Slider's and PagerDots'.
 */
export function deepActive(): Element | null {
    let at = globalThis.document?.activeElement ?? null;
    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
    return at;
}
