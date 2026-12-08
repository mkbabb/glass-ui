import { type DockProps } from "./composables/useDockShellProps.js";
declare var __VLS_1: {}, __VLS_9: {}, __VLS_17: {}, __VLS_19: {}, __VLS_21: {}, __VLS_23: {}, __VLS_31: {};
type __VLS_Slots = {} & {
    persistent?: (props: typeof __VLS_1) => any;
} & {
    default?: (props: typeof __VLS_9) => any;
} & {
    collapsed?: (props: typeof __VLS_17) => any;
} & {
    search?: (props: typeof __VLS_19) => any;
} & {
    'persistent-end'?: (props: typeof __VLS_21) => any;
} & {
    'persistent-end'?: (props: typeof __VLS_23) => any;
} & {
    capsule?: (props: typeof __VLS_31) => any;
};
declare const __VLS_base: import("vue").DefineComponent<DockProps, {
    expanded: import("vue").Ref<boolean, boolean>;
    isPinned: import("vue").Ref<boolean, boolean>;
    isHeld: import("vue").ComputedRef<boolean>;
    graspHeld: import("vue").ComputedRef<boolean>;
    isTransitioning: import("vue").Ref<boolean, boolean>;
    expand: () => void;
    collapse: () => void;
    keepOpen: (kind?: import("./composables/dockContext.js").DockHoldKind) => void;
    release: (kind?: import("./composables/dockContext.js").DockHoldKind) => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<DockProps> & Readonly<{}>, {
    anchor: import(".").DockAnchor;
    backdropMode: import("../_shared/axes.js").BackdropMode;
    collapse: import(".").DockCollapse;
    expandOn: import(".").DockExpandOn;
    run: import(".").DockRun;
    collapsedLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
