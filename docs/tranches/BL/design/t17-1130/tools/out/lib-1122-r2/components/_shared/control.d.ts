export type ControlSize = "sm" | "md" | "lg";
/** The state axis every binary control exposes. */
export interface ControlProps {
    invalid?: boolean;
    disabled?: boolean;
}
export declare const controlStateAttrs: (invalid?: boolean) => {
    "data-invalid": true | undefined;
    "aria-invalid": true | undefined;
};
