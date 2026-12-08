export type FieldControlState = "default" | "invalid" | "readonly" | "disabled";
export declare function isAriaInvalid(value: unknown): boolean;
export declare function useFieldControlState(props: {
    disabled?: boolean;
    invalid?: boolean;
    readonly?: boolean;
}, attrs: Record<string, unknown>): {
    ariaInvalid: import("vue").ComputedRef<(boolean | "true" | "false") | "grammar" | "spelling" | undefined>;
    forwardedAttrs: import("vue").ComputedRef<{
        [x: string]: unknown;
    }>;
    state: import("vue").ComputedRef<FieldControlState>;
};
