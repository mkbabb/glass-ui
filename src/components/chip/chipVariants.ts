import { joinClassValues, type ClassValue } from "../_shared/class-names";

const BASE =
    "glass-chip glass-capsule accent-tone inline-flex items-center justify-center";
const INTERACTIVE =
    "glass-chip--interactive glass-capsule-hover focus-ring cursor-pointer select-none disabled:pointer-events-none disabled:opacity-disabled";
/* The face is named beside each size whose class sets none: `text-caption` and `text-small`
 * carry their own. */
const SIZE = {
    xs: "gap-0.5 px-1 py-0.5 text-micro font-sans",
    sm: "gap-1 px-2.5 py-1 text-caption",
    md: "gap-1.5 px-3.5 py-1.5 text-small",
    lg: "gap-2 px-5 py-2 text-[length:var(--type-body)]/(--type-leading-body) font-sans font-normal",
} as const;
/* A cell and an icon Chip take their box and type from here, never SIZE's: joined, SIZE's
 * inline padding outlasted the icon shape's `p-0` and squeezed the glyph. */
const SHAPE = {
    rounded: "",
    pill: "glass-chip--pill",
    cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro font-sans",
    icon: "glass-chip--icon aspect-square p-0",
} as const;
const ICON_SIZE = {
    xs: "size-6 text-micro font-sans",
    sm: "size-8 text-caption",
    md: "size-10 text-small",
    lg: "size-12 text-[length:var(--type-body)]/(--type-leading-body) font-sans font-normal",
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
