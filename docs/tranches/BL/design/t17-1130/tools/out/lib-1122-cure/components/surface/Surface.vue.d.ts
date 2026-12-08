import { type HTMLAttributes } from "vue";
import type { BackdropMode, Surface as SurfaceAxis, SurfaceTier } from "../_shared/axes.js";
import type { PrimitiveProps } from "../_shared/primitive.js";
export type SurfaceDecoration = SurfaceAxis;
/**
 * The plate primitive. ONE prominence axis, three knobs, four emitted
 * attributes.
 *
 * `material` / `SurfaceMaterial` / `MATERIAL_TIERS` are DELETED, not aliased: a
 * four-member bijection onto four of the five tiers is `tier` under a second
 * name, `wash` was unreachable through it, and `tier` silently beat it anyway.
 * Zero external consumers passed it — censused across six sibling repos.
 *
 * `shadow` / `grain` / `specular` are deleted with the three silent JS gates
 * that armed them. On an opaque plate the element-level `backdrop-filter: none`
 * already wins by cascade; a hidden gate that no-ops a prop on a fourth prop's
 * value is a rule the cascade was already keeping. `shadow` survives where it
 * has a real grammar — as CARD's own prop, stamping card's own `data-shadow`.
 *
 * The FOURTH such gate went with them: `deep` used to be armed only when
 * `surface === "glass"`, which is the same rule the cascade was already keeping
 * from the other side. `[data-surface="opaque"]` sets `--glass-level: 0` (so the
 * deep composition resolves `blur(0)`) AND `backdrop-filter: none` at the
 * element; `[data-surface="veil"]` paints its own `--veil-clarity`, derived from
 * the quiet radius, which never reads the bridged rung tokens. Both withhold the
 * depth in PAINT, so `deep` is forwarded honestly and nothing arms it in script.
 */
export interface SurfaceProps extends Omit<PrimitiveProps, "asChild"> {
    /** The ONE prominence axis: wash | quiet | resting | floating | overlay. */
    tier?: SurfaceTier;
    /** Decoration, orthogonal to prominence: glass | veil | opaque. */
    surface?: SurfaceDecoration;
    /** Thickness ON the resolved tier — never a tier jump. */
    deep?: boolean;
    /** `static` samples no backdrop: the plate keeps its fill and drops the lens. */
    backdropMode?: BackdropMode;
    class?: HTMLAttributes["class"];
}
declare var __VLS_8: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_8) => any;
};
declare const __VLS_base: import("vue").DefineComponent<SurfaceProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<SurfaceProps> & Readonly<{}>, {
    as: import("../_shared/primitive.js").AsTag | import("vue").Component;
    deep: boolean;
    tier: SurfaceTier;
    surface: SurfaceDecoration;
    backdropMode: BackdropMode;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
