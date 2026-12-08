import { type HTMLAttributes } from "vue";
import { type ConfiguratorSize } from "./size.js";
/**
 * Scroll behavior for the controls column.
 *
 * - `auto`   — the controls column renders a <FadingScroll axis="y"> scroll-port
 *              (sharp at rest, feathered while overflowing); controls scroll when
 *              their intrinsic height exceeds the host. Default.
 * - `always` — same <FadingScroll> scroll-port + thin scrollbar. Use when
 *              authors want a fixed-height studio regardless of content.
 * - `never`  — controls do not scroll; host grows to content height. Renders a
 *              plain div (no FadingScroll). Use for popover/sheet hosts that
 *              already manage their own overflow.
 */
export type ConfiguratorScrollMode = "auto" | "always" | "never";
/**
 * Which side the aside (preset row + controls) sits on at `lg`+ width.
 *
 * `right` (default) is the inspector idiom — stage left, controls right.
 * `left` is a reversible, taste-level flip: the aside renders on the
 * left while DOM/tab order stays stage→aside (the flip is grid-column
 * placement + border-side only, no source reorder — no a11y regression).
 * Below `lg` the layout is a single column and the side has no meaning.
 */
export type ConfiguratorAsideSide = "left" | "right";
/**
 * Where the preset gallery sits.
 *
 * `aside` (default) keeps the preset row inside the right-hand aside (the
 * inspector idiom — the legacy placement, unchanged).
 *
 * `top` lifts the gallery OUT of the 360px aside and pins it as a large,
 * full-width, horizontally-scrollable glass dock across the TOP of the studio
 * frame — the §2.1 reflow (gallery up-top + larger + scrollable). The stage +
 * controls reclaim the full height below it. An additive axis: the grid arm is
 * the precompiled `[data-slot=configurator][data-gallery=top]` rule in
 * configurator.css (never a dead JIT bracket — the lesson).
 */
export type ConfiguratorGalleryPlacement = "aside" | "top";
/**
 * How the studio's regions are surfaced.
 *
 * `attached` (default) is one instrument: the shell paints a single glass plate
 * around the gallery, stage and aside, and the aside is divided from the stage by
 * a hairline seam.
 *
 * `detached` paints NO shell plate, border or cast. The gallery, stage and aside are
 * each their own glass surface (a floating card with its own border, cast and
 * `--radius-card` corner), separated by the `--configurator-detached-gap` token, so
 * the page ground shows between them. The size container, the fork, the scroll
 * modes, the layers and the aside side are unchanged.
 */
export type ConfiguratorLayout = "attached" | "detached";
/**
 * Generic preset descriptor. Consumers pass `T` as the live config shape.
 * The primitive carries no preset semantics beyond `key + label` for
 * the picker row and `config: T` for the active payload — preset
 * selection, diff-from-preset, reset semantics live in the optional
 * `useConfiguratorState<T>` composable.
 */
export interface ConfiguratorPreset<T> {
    readonly key: string;
    readonly label: string;
    readonly sub?: string;
    /** Optional baked thumbnail (data URL or static path). */
    readonly thumb?: string;
    readonly config: T;
}
declare const __VLS_export: <T>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<({
        /** Optional preset table; presented to the `presets` slot fallback. */
        presets?: readonly ConfiguratorPreset<T>[];
        /** Currently active preset key — display only; selection is the consumer's. */
        activePreset?: string;
        /** Optional layer descriptors; presented to `controls` slot fallback. */
        layers?: readonly {
            id: string;
            label: string;
        }[];
        /** Active layer id — display only; switching is the consumer's. */
        activeLayer?: string;
        /** Scroll behavior for the controls column. Default: `auto`. */
        scrollMode?: ConfiguratorScrollMode;
        /**
         * Row-level density axis. Cascades to descendant
         * `<ConfiguratorRow>` children via provide/inject. A row may
         * override locally by setting its own `size` prop (prop wins
         * over inject). Default `"md"` uses the
         * `gap-1.5 py-2` recipe exactly.
         */
        size?: ConfiguratorSize;
        /**
         * Which side the aside sits on at `lg`+ width. Default `"right"`
         * (the inspector idiom). `"left"` flips the visual column via
         * grid-column placement + border-side swap only — DOM/tab order
         * stays stage→aside. No effect below `lg` (single-column).
         */
        asideSide?: ConfiguratorAsideSide;
        /**
         * Where the preset gallery sits. Default `"aside"` (the inspector idiom).
         * `"top"` pins the gallery as a large full-width scrollable glass dock
         * across the top of the studio (the §2.1 up-top reflow), driven by the
         * precompiled `[data-gallery="top"]` rule in configurator.css.
         */
        galleryPlacement?: ConfiguratorGalleryPlacement;
        /**
         * How the regions are surfaced. Default `"attached"` (one shell plate).
         * `"detached"` drops the shell plate; the gallery, stage and aside become
         * separate glass cards over a token gap. See {@link ConfiguratorLayout}.
         */
        layout?: ConfiguratorLayout;
        /**
         * Aside width band at `lg`+ width, as a CSS length pair driving
         * `minmax(--configurator-aside-min, --configurator-aside-max)`. The
         * prop sets the two inline custom properties; consumers may instead
         * (or also) set `--configurator-aside-min`, `--configurator-aside-max`
         * via the cascade. Default band is `280px`/`360px`. Pass a single
         * length to pin the band (`min === max`), or a `[min, max]` pair.
         */
        asideWidth?: string | readonly [min: string, max: string];
        /**
         * Mount the studio inside an <ExpandableContainer>: a corner trigger that
         * promotes the whole instrument to a full-window ROOM and back. The
         * container already ships focus trap, Esc, body-overflow lock and focus
         * restore, so this prop wires an affordance rather than a mechanism.
         *
         * The subtree is TELEPORTED, never duplicated — one mount, so a live GPU
         * stage in the `#stage` slot survives the promotion instead of being torn
         * down and re-created behind a second canvas.
         *
         * Expanded, the gallery is forced to `top`: the room has the width for the
         * full preset ribbon, and spending it on a 400px gutter is the one thing
         * expansion is for.
         */
        expandable?: boolean;
        /** Accessible name of the expand trigger. */
        expandLabel?: string;
        /** Accessible name of the collapse trigger. */
        collapseLabel?: string;
        /** Optional outer container override. */
        class?: HTMLAttributes["class"];
    } & {
        /** Two-way so a consumer can drive/observe the room from outside the trigger. */
        expanded?: boolean;
    }) & {
        onReset?: (() => any) | undefined;
        "onUpdate:expanded"?: ((value: boolean) => any) | undefined;
        "onSelect-preset"?: ((key: string) => any) | undefined;
        "onSelect-layer"?: ((id: string) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        presets?: (props: {
            presets: readonly ConfiguratorPreset<T>[] | undefined;
            activePreset: string | undefined;
        }) => any;
    } & {
        stage?: (props: {}) => any;
    } & {
        controls?: (props: {
            layers: readonly {
                id: string;
                label: string;
            }[] | undefined;
            activeLayer: string | undefined;
            selectLayer: (id: string) => void;
        }) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        controls?: (props: {
            layers: readonly {
                id: string;
                label: string;
            }[] | undefined;
            activeLayer: string | undefined;
            selectLayer: (id: string) => void;
        }) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        footer?: (props: {
            reset: () => void;
        }) => any;
    };
    emit: {
        (e: "select-preset", key: string): void;
        (e: "select-layer", id: string): void;
        (e: "reset"): void;
    } & ((event: "update:expanded", value: boolean) => void);
}>) => import("vue").VNode & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
