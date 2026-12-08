/**
 * <DockSeparator>.
 *
 * An orientation-aware divider that demarcates dock item GROUPS (transport |
 * navigation | settings) for affordance hierarchy. The raw `.dock-separator`
 * class was axis-blind — a fixed VERTICAL 1px hairline that paints a useless
 * 1px-wide sliver in a column (vertical) dock and a single cell-sliver in a grid
 * dock. This primitive bundles the orientation contract the bare class could not:
 * it reads the dock `orientation` via `useOptionalDockContext()` and the
 * dock-root ancestor class (`.glass-dock.vertical`) drives the
 * PERPENDICULAR paint (dock.css) —
 *   - row dock (horizontal, default) → a vertical 1px rule
 *   - column dock (vertical)         → a horizontal 1px rule
 *
 * It is a thin oriented `<div>` (KISS); `data-orientation` is the explicit axis
 * marker (so the perpendicular paint resolves even when used inside a
 * `<DockLayerGroup>` that is not directly under a `.glass-dock.vertical`). It
 * renders outside a dock too (the optional context defaults to horizontal) — a
 * befitting-silent standalone render, not a violation.
 *
 * Decorative by role: `role="separator"` + `aria-orientation` give it a semantic
 * landmark without it being interactive (it has no four-state contract — a flex
 * gap rule, not a control).
 *
 * `anchor` promotes this separator to THE HAIRLINE — the line ARCHAEOLOGY E29
 * records the owner asking for ≥2×: a hairline that sits INSIDE the horizontal or
 * vertical dock. It is the same primitive and
 * the same one `--dock-hairline` colour; what changes is the SPAN — the anchored
 * form stretches across the cross extent of its LAYOUT ROOT instead of floating at
 * `--dock-separator-height` with a gap either side. The layout root is a `.glass-dock`
 * or a `<DockLayerGroup>` on its own (both arms are in layer-group.css, and the group
 * is a root here exactly as it is for every other rule in that partial). With neither
 * ancestor there is no cross extent to span and the anchored form paints as the plain
 * divider — the same befitting-silent standalone render, stated rather than promised.
 *
 * [BK #72] Until this cut `anchor` stamped a marker attribute and a modifier class
 * for a slot that existed in no file, and both
 * markers were read by exactly zero selectors and zero code — a prop that did
 * nothing. It does something now. A dock takes at most one hairline (one line across
 * a dock is the point of it); nothing enforces that but nothing needs to.
 */
type __VLS_Props = {
    /**
     * Promote this separator to the dock hairline: one 1px rule spanning the
     * cross extent of its layout root — a `.glass-dock` or a standalone
     * `<DockLayerGroup>` — in a row OR a column. Off by default: the plain
     * separator is the short group divider.
     */
    anchor?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    anchor: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
