// The SegmentedTabs public types. They live beside the SFC, not in it, because the
// SFC is generic (`generic="T extends string = string"`) and a generic
// `<script setup>` cannot export types. The option value type parameter defaults
// to `string`, so a plain-string callsite types exactly as a literal-union one
// infers its own `T` from `options` and the model.
import type { HTMLAttributes } from "vue";

import type { TabActivation } from "./composables/useTabRovingFocus";

/** The canonical tab/option shape — one descriptor across both materials. */
export interface SegmentedTabOption<V extends string = string> {
    label: string;
    value: V;
    icon?: string;
    disabled?: boolean;
    /**
     * The `id` of the panel this option reveals, written as the tab's `aria-controls`.
     * A strip with `semantics="tabs"` is a tablist when every option it renders has one;
     * otherwise it is a radio group, which reveals no panel and writes no `aria-controls`.
     */
    controls?: string;
}

/** The two materials: `pill` is the default glass capsule; `underline` is the paper ink hairline. */
export type SegmentedTabsVariant = "pill" | "underline";

/** What the strip does, independent of material. `toggle` chooses one of its options, a
 *  radio group; `tabs` shows one of its panels, a tablist whose options name them. */
export type SegmentedTabsSemantics = "toggle" | "tabs";

/** Whether focus movement also selects. Manual activation waits for Enter/Space. */
export type SegmentedTabsActivation = TabActivation;

/** The orientation axis — `horizontal` (default) lays children in a row + tracks
 *  the indicator on the inline axis; `vertical` stacks a column + tracks the
 *  block axis (the vertical underline is the leading-edge ink rail). */
export type SegmentedTabsOrientation = "horizontal" | "vertical";

export interface SegmentedTabsResponsive<V extends string = string> {
    /** The options the strip shows, where it shows fewer than its Select, which keeps
     *  every one. Falls back to `options`. */
    desktopOptions?: SegmentedTabOption<V>[] | null;
    /** Accessible name for the Select's trigger. */
    ariaLabel?: string;
    /** Class merged onto the Select's trigger only. */
    triggerClass?: HTMLAttributes["class"];
}

export interface SegmentedTabsProps<V extends string = string> {
    options: SegmentedTabOption<V>[];
    /** Accessible name shared by the strip and its Select. */
    ariaLabel?: string;
    /**
     * The material — `pill` (DEFAULT, the glass capsule) or `underline` (the paper
     * ink-hairline rule). TWO. A "million variants that are essentially the same
     * thing" is the failure mode this axis exists to refuse.
     */
    variant?: SegmentedTabsVariant;
    /**
     * What the strip does, independent of `variant`: `toggle` is a radio group, and `tabs`
     * a tablist once each option names its panel in `controls`. Unset, `pill` is `toggle`
     * and `underline` is `tabs`.
     */
    semantics?: SegmentedTabsSemantics;
    /** Selection follows focus by default; manual mode activates with Enter/Space. */
    activation?: SegmentedTabsActivation;
    /**
     * Orientation — `horizontal` (default) or `vertical`. Axis-derived on the
     * one indicator engine.
     */
    orientation?: SegmentedTabsOrientation;
    /**
     * Off by default: a strip that does not fit pans its tabs. `true`, or an object, makes
     * it a Select while its box is narrower than its tabs on one line, at any window width.
     * An object tunes the strip's options and the Select's name and class. A vertical strip
     * stays a strip.
     */
    responsive?: boolean | SegmentedTabsResponsive<V>;
    /**
     * The pill's mark is a lens a hand can lift: pressed or slid along the strip it stands out,
     * magnifies what it covers and follows; let go, it lands on the nearest tab. It adds to the
     * press and the keys and replaces neither. On unless `false`, which leaves a strip that is
     * pressed and takes no drag.
     */
    lens?: boolean;
    class?: HTMLAttributes["class"];
}
