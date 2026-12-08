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
export declare const FOCUSABLE_SELECTOR: string;
/**
 * The focused element, through open shadow roots. In a page whose glass sits in a shadow
 * root, `document.activeElement` is that root's outermost host; this is the element inside
 * it that holds focus. Every read of the focused element in the dock goes through it.
 */
export declare function deepActive(): Element | null;
