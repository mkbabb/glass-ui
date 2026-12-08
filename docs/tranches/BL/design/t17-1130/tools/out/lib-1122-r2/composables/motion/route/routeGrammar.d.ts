import type { SpringPresetName } from "../spring/springPresets.js";
/** The four nav classes. One mechanism each; a navigation is exactly one of them. */
export type RouteNavClass = "route" | "zoom" | "lateral" | "collapse";
/**
 * A row is what the mechanism and the CSS mirror both READ. Nothing that neither reads
 * belongs here: whether a window travels is `nav !== "route"` at the one site that needs
 * it (`useRouteTransition`), and which channels a class moves is the recipe body's own
 * keyframe list in `styles/view-transition.css` — a second copy of either would be prose
 * in a type position, drifting the moment one of them is retuned.
 */
export interface RouteNavRow {
    readonly nav: RouteNavClass;
    /** The spring row the FOREGROUND binds, or `null` where the class takes a bezier. */
    readonly foreground: SpringPresetName | null;
    /** The bezier a `null`-foreground class takes instead (§7 — an exit is never a spring). */
    readonly ease: "--ease-in" | null;
    /** The row the WORLD recedes/recovers on; `null` where no world moves. */
    readonly world: SpringPresetName | null;
    /** The class's foreground clock: `duration` on an entrance, `exit-duration` on an exit. */
    readonly clock: "duration" | "exit-duration";
    /** The world starts only after the foreground is gone — an exit's recovery order. */
    readonly worldWaitsForForeground: boolean;
    readonly comment: string;
}
/** The grammar. Order is the reading order of the record, not a precedence. */
export declare const ROUTE_GRAMMAR: readonly RouteNavRow[];
/**
 * The measured constants of the codex row, carried in ONE table.
 *
 * Every one traces to `EXEMPLARS-CODEX.md` rows I4 (`:131`, the icon↔app morph) and I4b
 * (`:132`, the windowing transition). They are measurements of a corpus, not derivations,
 * so they cannot be re-derived from the spring table — which is exactly why they are
 * fenced here rather than sprinkled. Three of the four are mirrored into
 * `tokens/motion-registers.css` for the recipe to read, and those two sites are the whole
 * census: `route-motion.test.ts` reads every stylesheet under `src/` and every module on
 * the `composables/motion` surface, comments and string literals stripped, and reds on a
 * third site or on a `--route-*` token declared in a second file.
 */
export declare const ROUTE_CONSTANTS: {
    /** I4: "the tapped icon alone scales to 1.57× in 42ms, razor sharp, z-lifted". */
    readonly inhaleScale: 1.57;
    /** I4, the same beat's window. The label is already gone by the time it ends. */
    readonly inhaleMs: 42;
    /** I4b: "parallax ~1:8". The world's travel behind a window that flies. */
    readonly parallax: number;
    /** I4: "opacity held then CUT at the last tenth" — the hold ends at 90% of the exit. */
    readonly opacityCutAt: 0.9;
};
/** Look one class up by name. */
export declare function routeNav(nav: RouteNavClass): RouteNavRow;
/** The curve the foreground rides: a spring row's curve, or the exit bezier. */
export declare function foregroundCurveToken(row: RouteNavRow): string;
/**
 * The foreground's clock. An exit reverses `zoom`, so it reads THAT row's exit reader —
 * BK #26's law that a register binds the exit reader of its own entering row, which is
 * what stops a recede outlasting the arrival it undoes.
 */
export declare function foregroundClockToken(row: RouteNavRow): string;
/** The world's clock, or `null` where no world moves. */
export declare function worldClockToken(row: RouteNavRow): string | null;
