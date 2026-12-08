export type DarkModeToggleSize = "sm" | "md" | "lg" | "control" | "dock";
export interface DarkModeToggleProps {
    size?: DarkModeToggleSize;
    /** Suppress incidental page transitions during the theme flip. */
    disableTransitions?: boolean;
}
declare const __VLS_export: import("vue").DefineComponent<DarkModeToggleProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<DarkModeToggleProps> & Readonly<{}>, {
    size: DarkModeToggleSize;
    disableTransitions: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
