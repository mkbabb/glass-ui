/** The register: a kind of chart entrance → the named spring that lands it. */
export declare const VIZ_ENTRANCE: {
    readonly mark: "present";
    readonly bar: "panel";
    readonly ripple: "bloom";
};
export type VizEntrance = keyof typeof VIZ_ENTRANCE;
/** The canonical stagger, the JS twin of `--motion-stagger-default`. */
export declare const STAGGER_DEFAULT_MS = 80;
/**
 * The spacing for a cascade of `count` items: the canonical stagger, tightened so the
 * last item starts inside one `panel` duration (at the effective `--motion-tempo`).
 */
export declare function cascadeStaggerMs(count: number): number;
