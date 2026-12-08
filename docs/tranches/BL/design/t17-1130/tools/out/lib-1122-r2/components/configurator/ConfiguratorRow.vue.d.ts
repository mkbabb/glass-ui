import { type HTMLAttributes } from "vue";
import { type ConfiguratorSize } from "./size.js";
/**
 * <ConfiguratorRow> — labeled control row for a single field inside a
 * <ConfiguratorLayer>. Mirrors the demo's PresetEditorField surface
 * (label + token-name + optional reset + description) but ships from
 * the library so consumers can compose configurators without re-rolling
 * the row layout.
 *
 * Slot consumes the actual control (Slider, Select, Switch, NumberField,
 * etc.). The reset button is opt-in via `canReset`; emits a `reset`
 * event the consumer wires to its own field-clear path.
 *
 * # The double-label API (value.js L14)
 *
 * The label header is a first-class triple: `label` (primary sans medium), the optional
 * `sub` (secondary descriptive text paired inline), and the optional `name` (a mono token,
 * specification reference, or live numeric readout). All three are declarative props,
 * so a consumer expresses a "double-label" row (primary + secondary) WITHOUT a
 * `:deep()` reach into the slot or a hand-rolled in-slot sans+mono pair. Use
 * `sub` for a descriptive secondary label and `name` for a mono token/value.
 *
 * # Size axis
 *
 * The row honors a three-rung size axis (`sm` | `md` | `lg`).
 * Resolution order:
 *
 * 1. Local `size` prop (highest priority).
 * 2. `<Configurator>` inject (`CONFIGURATOR_SIZE_KEY`).
 * 3. `undefined` — the row keeps its baked-in `gap-1.5 py-2` recipe and
 *    emits no `data-size` attribute (bare-row visual preserved).
 *
 * When size resolves to a value, the root gets `data-size="…"`
 * and the token-driven CSS rule overrides the Tailwind gap. The
 * `"md"` rung is functionally identical to the no-size
 * fallback; it exists so consumers can be explicit.
 *
 * # ConfiguratorRow vs LabeledField
 *
 * Both are "label (+ meta) above/beside a slotted control", but they are NOT
 * interchangeable — they emphasize DIFFERENT features:
 *  - **ConfiguratorRow** (this) — for TOKEN, PRESET controls. Carries the
 *    token-`name` reference, the opt-in `reset` affordance (`canReset`), and the
 *    three-rung `size` axis (local-prop-over-inject).
 *  - **LabeledField** — for form controls. Carries stable label, description,
 *    error, requirement, state, and layout associations without styling the control.
 *
 * Reach for ConfiguratorRow only when token metadata or reset is the content;
 * use LabeledField directly for an accessible form control, including inside a
 * Configurator. Never nest both solely to repeat a label.
 */
type __VLS_Props = {
    /** Display label (top-left, primary). */
    label: string;
    /**
     * Optional SECONDARY label (value.js L14 — the double-label API). A
     * descriptive secondary rung paired inline with the primary `label` (sans,
     * muted), distinct from the mono `name` token/value. Lets a consumer express
     * a two-part label declaratively — no `:deep()` reach, no in-slot label pair.
     */
    sub?: string;
    /** Optional token name, spec reference (right of label, monospaced). */
    name?: string;
    /** Optional helper, value description (below the control). */
    description?: string;
    /** Show the reset affordance (top-right). */
    canReset?: boolean;
    /**
     * Size rung. Overrides the value injected by an ancestor
     * `<Configurator>` when set. Omit to follow the inject (or to fall
     * back to the `gap-1.5 py-2` recipe when there is no
     * ancestor configurator).
     */
    size?: ConfiguratorSize;
    class?: HTMLAttributes["class"];
};
declare var __VLS_12: {
    labelledBy: string;
};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_12) => any;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    reset: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onReset?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
