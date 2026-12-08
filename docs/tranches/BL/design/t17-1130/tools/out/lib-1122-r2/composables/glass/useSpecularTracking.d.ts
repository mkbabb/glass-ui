import { ref, type CSSProperties } from "vue";
/**
 * `useSpecularTracking` is the pointer-anchored moving-specular writer shared by
 * Card and DockControl.
 *
 * On pointer-move it writes the cursor position (`--mouse-x`/`--mouse-y`, as
 * percentages of the host box) onto the host's inline style; the unified
 * material-group `::before` recipe (`glass.css`) MAPS that host write onto its
 * typed `--specular-x`/`--specular-y` channel and paints the travelling glow.
 *
 * VOCAB: `--mouse-x`/`--mouse-y` is the HOST WRITE this seam
 * owns; `--specular-x`/`--specular-y` is the CSS-internal MAPPED channel the
 * recipe reads. The host writes `--mouse-x/y`; the recipe maps it.
 *
 * The catch-light MAGNITUDE rides the `--glass-specular-intensity-{rest,hover,
 * active}` token cohort (tokens.css) the recipe reads — this seam only feeds the
 * position. The recipe's rest rung is `0` (dormant) so an UNWIRED surface is
 * clean; calling this seam is the wire-or-omit opt-in that wakes the lens on
 * hover/active.
 *
 * PRM-aware: under `prefers-reduced-motion: reduce` the seam DOES NOT write the
 * position (the CSS half pins the catch-light static at the centred `50%`
 * fallback). The PRM signal comes from the shared reduced-motion authority, never a
 * fresh `matchMedia` read per pointer event.
 *
 * The pointer write is rAF-coalesced: `onPointerMove` only
 * stashes the raw event + schedules ONE `requestAnimationFrame`; the rAF callback
 * does the single `getBoundingClientRect()` + style write, so a 120–1000 Hz pointer
 * collapses to ONE batched layout read + ONE style write per animation frame (under
 * each blurred-surface repaint is amortized to the frame rather than the
 * event). The composable cancels the pending rAF + its shared-preference watch on
 * scope dispose (cleanup discipline).
 *
 * `createSpecularWriter()` owns rAF coalescing, cached PRM, and cleanup. The composable wraps
 * it for the Vue `:style`-ref case (Card's prop-gated `specular` opt-in); the
 * tier-root auto-arm (`vSpecular`) wraps the SAME core to write directly on the
 * directive host's `el.style` (the zero-wiring delivery). ONE position-write source,
 * TWO deliveries — never a re-pasted handler.
 */
export interface UseSpecularTracking {
    /** Bind to the host element's `:style`. Carries the `--mouse-x/--mouse-y` write. */
    specularStyle: ReturnType<typeof ref<CSSProperties>>;
    /** Bind to the host's `@pointermove`. Schedules the rAF-coalesced position write (PRM-gated). */
    onPointerMove: (event: PointerEvent) => void;
}
/**
 * The SINGLE position-write core — the rAF-coalesced,
 * PRM-aware `--mouse-x/y` write seam, sink-agnostic. `sink(x, y)` receives the
 * percentage position once per animation frame; the composable sinks into its
 * `specularStyle` ref, the `vSpecular` directive sinks into `el.style.setProperty`.
 * Returns the event handler + a `dispose` (cancel the pending rAF + preference watch)
 * so BOTH deliveries share ONE cleanup discipline.
 */
export interface SpecularWriter {
    onPointerMove: (event: PointerEvent) => void;
    dispose: () => void;
}
export declare function createSpecularWriter(sink: (xPct: number, yPct: number) => void): SpecularWriter;
export declare function useSpecularTracking(): UseSpecularTracking;
