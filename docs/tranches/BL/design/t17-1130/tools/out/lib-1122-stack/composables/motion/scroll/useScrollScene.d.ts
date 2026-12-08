import { type MaybeRefOrGetter, type Ref } from "vue";
import { type ScrollReader, type ScrollSource } from "./scrollReader.js";
/** The smoother register — a pure-lag low-pass (`SmoothProgress`) or an overshooting
 *  spring (`SpringProgress`). The FELT reveal wants the spring (it overshoots, then
 *  settles — the cartoon slam); the pure-lag legs (a progress number) want the smooth. */
export type ScrollSceneRegister = "smooth" | "spring";
export interface UseScrollSceneOptions {
    /**
     * The scroll source — an element with its own scroll port (the demo passes
     * `main.demo-main-scroller`), the Window, or null. Resolved by `createScrollReader`:
     * an HTMLElement listens on itself, else the document/window. Passed EXPLICITLY (the
     * reader does NOT auto-discover a scroller).
     */
    source: MaybeRefOrGetter<ScrollSource>;
    /**
     * Map a fresh reader read to the raw 0..1 target this scene tracks. Default: the
     * reader's own `position()/extent()` extent-relative progress. A pin passes a custom
     * mapper keyed off a per-tick `getBoundingClientRect` (the pin-slice ratio).
     */
    map?: (reader: ScrollReader) => number;
    /**
     * The liquid-weight scrub ∈ [0, 1] — how much lag the scroll carries. 0 = a 1:1 snap
     * (no weight); higher = heavier drift. Defaults to 1/φ ≈ 0.618 (the golden
     * liquid-weight rest); a call site overrides per scene. PRM → 0. Mapped to the engine
     * damping by `scrubToDamping` (a STATED function, no magic affine constants).
     */
    scrub?: number;
    /** The smoother register (default `smooth` — the pure-lag low-pass). */
    register?: ScrollSceneRegister;
    /**
     * For the `spring` register: the damping ratio ζ. < 1 overshoots (the felt slam).
     * Defaults to the `world` row's own damping — the substrate-travel register —
     * read from the table rather than restated. Ignored for `smooth`.
     */
    dampingFraction?: number;
    /** The element the damped value is written onto as a custom property (when bound). */
    bindEl?: MaybeRefOrGetter<HTMLElement | null>;
    /** The custom property name to write the damped 0..1 onto (e.g. `--scene-t`). */
    property?: string;
    /** Honor `prefers-reduced-motion: reduce` (scrub → 0, snap 1:1). Default true. */
    respectReducedMotion?: boolean;
}
export interface UseScrollSceneReturn {
    /** The spring-damped 0..1 progress (reactive). The single writer of every felt axis. */
    progress: Readonly<Ref<number>>;
    /** Force a coalesced re-read + re-target now (post-resize / layout shift). */
    recalculate: () => void;
    /** Detach the reader + stop the smoother. */
    dispose: () => void;
}
/**
 * The liquid-weight scroll spine. Composes the ONE `createScrollReader` + a keyframes.js
 * smoother (`SmoothProgress` / `SpringProgress`); on each coalesced scroll tick it sets the
 * smoother target to the mapped raw progress; the smoother converges with inertia and keeps
 * moving after scroll stops (the liquid weight). Writes the damped 0..1 to `progress` + the
 * optional `property` on `bindEl`.
 *
 * @example
 * ```ts
 * const { progress } = useScrollScene({
 *   source: () => document.querySelector<HTMLElement>("main.demo-main-scroller"),
 *   scrub: 0.618,
 *   bindEl: stageRef,
 *   property: "--scroll-t",
 * })
 * ```
 */
export declare function useScrollScene(options: UseScrollSceneOptions): UseScrollSceneReturn;
