import { type ClassValue } from "../_shared/class-names.js";
declare const SIZE: {
    readonly xs: "gap-0.5 px-1 py-0.5 text-micro";
    readonly sm: "gap-1 px-2.5 py-1 text-caption";
    readonly md: "gap-1.5 px-3.5 py-1.5 text-small";
    readonly lg: "gap-2 px-5 py-2 text-base";
};
declare const SHAPE: {
    readonly pill: "";
    readonly cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro";
    readonly icon: "glass-chip--icon aspect-square p-0";
};
export interface ChipVariants {
    interactive?: boolean | null;
    size?: keyof typeof SIZE | null;
    shape?: keyof typeof SHAPE | null;
    class?: ClassValue;
    className?: ClassValue;
}
export declare function chipVariants(options?: ChipVariants): string;
export {};
