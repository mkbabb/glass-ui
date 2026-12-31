import { joinClassValues, type ClassValue } from "../_shared/class-names";

const BASE =
    "glass-chip glass-capsule accent-tone inline-flex items-center justify-center font-sans select-none";
const INTERACTIVE =
    "glass-chip--interactive glass-capsule-hover focus-ring cursor-pointer select-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-disabled";
/* `--_chip-pad` is the block pad, for the corner of one row (glass/glass-chip.css). */
const SIZE = {
    xs: "gap-0.5 px-1 py-0.5 text-micro [--_chip-pad:0.125rem]",
    sm: "gap-1 px-2.5 py-1 text-caption [--_chip-pad:0.25rem]",
    md: "gap-1.5 px-3.5 py-1.5 text-small [--_chip-pad:0.375rem]",
    lg: "gap-2 px-5 py-2 text-base [--_chip-pad:0.5rem]",
} as const;
const SHAPE = {
    rounded: "",
    pill: "glass-chip--pill",
    cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro",
    icon: "glass-chip--icon aspect-square p-0",
} as const;
/* An icon Chip takes its box and type from here, never SIZE's padding: joined, SIZE's
 * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. */
const ICON_SIZE = {
    xs: "size-6 text-micro",
    sm: "size-8 text-caption",
    md: "size-10 text-small",
    lg: "size-12 text-base",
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
        shape === "icon" ? ICON_SIZE[size] : SIZE[size],
        SHAPE[shape],
        options.class,
        options.className,
    );
}
