import { type ComputedRef, type Ref } from "vue";
export type LiquidFlexAxis = "width" | "height";
export interface UseLiquidFlexParams {
    /**
     * The size span endpoints, in px. `from` is the `t=0` size, `to` is the `t=1`
     * size. Either may be a getter (a live FLIP-measured `to`) or a plain number.
     */
    from: number | (() => number);
    to: number | (() => number);
    /** Which dimension the size span drives (the squish is reciprocal across it). */
    axis: LiquidFlexAxis;
    /**
     * The LOW squish cap — the maximum `--stretch` the travel can reach (a +N%
     * elongation along the travel axis). Defaults to 1.14. Kept LOW: the liquid
     * register is a lively settle, never a rubber-band taffy-pull. May be a getter
     * so a consumer reading a live cascade override re-resolves the cap per-read
     * without reconstructing the primitive.
     */
    maxStretch?: number | (() => number);
    /**
     * The tanh saturation constant `k` in `1 + tanh(|ṫ|·k)·(max−1)`. Higher `k`
     * reaches the cap on a slower travel. Defaults to 1.6 (the metaball shader's
     * `sa = 1 + tanh(speed·1.6)·uStretch` constant — the SAME curve, reconciled).
     * Read only in the `"tanh"` squish mode (the default).
     */
    squishK?: number;
    /**
     * The squish curve law:
     *   • `"tanh"` (DEFAULT) — `1 + tanh(|ṫ|·squishK)·(max−1)`, the SATURATING
     *     velocity-driven register the metaball shader runs and the morph-showcase
     *     drives off the spring derivative. A fast travel reads as a lively swell
     *     capped at `max`, never a taffy-pull.
     *   • `"linear"` — `1 + travel·(max−1)`, the geometry-relative register the
     *     tabs-indicator speaks (`travel` is the travel FRACTION 0→1, so a
     *     full-track jump reaches the cap and a neighbour hop stays near 1). This is
     *     the load-bearing local detail of the indicator squish (§7) — selected here
     *     so the reconcile is byte-identical, not a curve change.
     */
    squishLaw?: "tanh" | "linear";
}
export interface UseLiquidFlexReturn {
    /** The live normalized progress (0→1), last value handed to `drive`. */
    t: Readonly<Ref<number>>;
    /** The interpolated size in px: `from + (to − from)·t`. */
    size: ComputedRef<number>;
    /**
     * The volume-preserving squish scalar (≥1). 1 at rest; rises toward `maxStretch`
     * as the travel velocity grows, capped at `maxStretch`. The consumer pairs it
     * reciprocally (`scale: var(--stretch) calc(1 / var(--stretch))` along the axis).
     */
    stretch: ComputedRef<number>;
    /**
     * The size as a CSS length style object, keyed on `axis` (`{ width: "Npx" }` or
     * `{ height: "Npx" }`). Bind on the morphing element's style.
     *
     * `sizeStyle` is the settled-footprint writer: a one-time reserve of the morph target box
     * (the FLIP-measured `to` span), NEVER the per-frame animation channel. The
     * per-frame channel is `transform` (the `stretchStyle` `--stretch` reciprocal
     * scale, a compositor property). Binding `sizeStyle` to a CONTINUOUSLY-animated
     * element animates `width`/`height` per frame off the compositor. Write the
     * reserved footprint once at the morph endpoint, then
     * drive the visible motion through `stretchStyle`/`transform`. See
     * `docs/precepts/motion-canon.md` P5.
     */
    sizeStyle: ComputedRef<Record<string, string>>;
    /**
     * The squish as a CSS custom-property style object (`{ "--stretch": "1.04" }`).
     * The SFC's CSS pairs `--stretch` reciprocally along the travel axis.
     */
    stretchStyle: ComputedRef<Record<string, string>>;
    /**
     * The saturating velocity term `tanh(|ṫ|·k) ∈ [0,1]` (the
     * SAME term the squish already computes), exposed so a consumer can fold it into
     * the universal `--motion-weight` velocity boost (§2c). 0 at rest; rises toward 1
     * on a fast travel; self-extinguishes as the travel stills. In `"linear"` law it
     * is the travel FRACTION (clamped to [0,1]); in `"tanh"` law it is `tanh(travel·k)`.
     * The PRIMITIVE STAYS ELEMENT-LESS — it merely projects the term; the consumer
     * writes it onto the driving element via the `writeVelocityWeight` helper.
     */
    flexVel: ComputedRef<number>;
    /**
     * The velocity term as a CSS custom-property style object
     * (`{ "--flex-vel": "0.42" }`). The consumer binds it on the driving element (the
     * one extra style object — the term it ALREADY computes); the local
     * `--motion-weight: calc(0.618 + 0.382 * var(--flex-vel))` boost rides it. The
     * primitive stays element-less; this is a pure projection.
     */
    velStyle: ComputedRef<Record<string, string>>;
    /**
     * Advance the morph: set the normalized progress to `next` (0→1). The squish
     * travel velocity is the |Δt| since the prior `drive`, so calling `drive` on a
     * spring's per-frame value gives a squish that swells on a fast travel and
     * relaxes to 1 as the value settles (no free-running timer — the SAME drive calls
     * carry the release). This is the morph consumer's path (it owns a size span).
     */
    drive(next: number): void;
    /**
     * Set the squish-travel input DIRECTLY (the squish-only consumer's path — the
     * tabs-indicator has no size span; it feeds its geometry-relative travel
     * fraction here). In `"linear"` law `travel` is the 0→1 fraction; in `"tanh"`
     * law it is the velocity magnitude. Releasing the squish to fit is a `squish(0)`
     * call (the tabs-indicator's release-to-1 step rides the same input).
     */
    squish(travel: number): void;
}
/**
 * The shared amorphous flex+squish primitive. PURE projection of a caller-driven
 * normalized scalar onto a size span + a volume-preserving squish — no spring, no
 * rAF, no element. See the module header for the reconcile rationale.
 */
export declare function useLiquidFlex(params: UseLiquidFlexParams): UseLiquidFlexReturn;
