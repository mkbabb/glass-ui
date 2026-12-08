import { type ClassValue } from "../_shared/class-names.js";
export { default as Badge } from "./Badge.vue.js";
declare const VARIANT: {
    readonly default: "bg-primary text-primary-foreground";
    readonly secondary: "bg-secondary text-secondary-foreground";
    readonly outline: "badge-atom--outline text-foreground";
    readonly bare: "badge-atom--bare";
};
declare const TONE: {
    readonly neutral: "";
    readonly destructive: "bg-destructive text-destructive-foreground";
    readonly success: "bg-success text-success-foreground";
    readonly warning: "bg-warning text-warning-foreground";
    readonly info: "bg-info text-info-foreground";
};
declare const SIZE: {
    readonly sm: "text-[length:var(--type-caption)] leading-[1.1] [--mark-pad-block:--spacing(1)] [--mark-pad-inline:--spacing(2)]";
    readonly md: "text-[length:var(--control-label)] leading-[1.1] [--mark-pad-block:--spacing(1.5)] [--mark-pad-inline:--spacing(3)]";
    readonly lg: "text-[length:var(--control-text)] leading-[1.1] [--mark-pad-block:--spacing(2)] [--mark-pad-inline:--spacing(3)]";
};
export interface BadgeVariants {
    variant?: keyof typeof VARIANT | null;
    tone?: keyof typeof TONE | null;
    size?: keyof typeof SIZE | null;
    class?: ClassValue;
    className?: ClassValue;
}
/** The axis defaults the class map applies — the SAME source the host stamps from. */
export declare const BADGE_AXIS_DEFAULTS: {
    readonly variant: "default";
    readonly tone: "neutral";
    readonly size: "md";
};
export declare function badgeVariants(options?: BadgeVariants): string;
