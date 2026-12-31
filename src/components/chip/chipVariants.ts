import { joinClassValues, type ClassValue } from "../_shared/class-names";

const BASE =
    "glass-chip glass-capsule accent-tone inline-flex items-center justify-center";
const INTERACTIVE =
    "glass-chip--interactive focus-ring cursor-pointer select-none disabled:pointer-events-none disabled:opacity-disabled";
/* The face is named beside each size whose class sets none: `text-caption` and `text-small`
 * carry their own. `--_chip-pad` is the block pad, for the corner of one row (glass-chip.css). */
const SIZE = {
    xs: "gap-0.5 px-1 py-0.5 text-micro font-sans [--_chip-pad:0.125rem]",
    sm: "gap-1 px-2.5 py-1 text-caption [--_chip-pad:0.25rem]",
    md: "gap-1.5 px-3.5 py-1.5 text-small [--_chip-pad:0.375rem]",
    lg: "gap-2 px-5 py-2 text-[length:var(--type-body)]/(--type-leading-body) font-sans font-normal [--_chip-pad:0.5rem]",
} as const;
/* A cell and an icon Chip take their box and type from here, never SIZE's: joined, SIZE's
 * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. */
const SHAPE = {
    rounded: "",
    cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro font-sans",
    icon: "glass-chip--icon not-data-removable:aspect-square not-data-removable:p-0 data-removable:px-1.5",
} as const;
/* An icon Chip's box is square, and widens for a remove button. */
const ICON_SIZE = {
    xs: "h-6 not-data-removable:w-6 text-micro font-sans",
    sm: "h-8 not-data-removable:w-8 text-caption",
    md: "h-10 not-data-removable:w-10 text-small",
    lg: "h-12 not-data-removable:w-12 text-[length:var(--type-body)]/(--type-leading-body) font-sans font-normal",
} as const;

export interface ChipVariants {
    interactive?: boolean | null;
    size?: keyof typeof SIZE | null;
    shape?: keyof typeof SHAPE | null;
    class?: ClassValue;
    className?: ClassValue;
}

export function chipVariants(options: ChipVariants = {}): string {
    const size = options.size ?? "md";
    const shape = options.shape ?? "rounded";
    return joinClassValues(
        BASE,
        options.interactive && INTERACTIVE,
        shape === "icon" ? ICON_SIZE[size] : shape !== "cell" && SIZE[size],
        SHAPE[shape],
        options.class,
        options.className,
    );
}
