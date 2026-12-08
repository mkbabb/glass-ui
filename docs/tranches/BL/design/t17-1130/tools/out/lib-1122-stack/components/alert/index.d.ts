import { type ClassValue } from "../_shared/class-names.js";
export { default as Alert } from "./Alert.vue.js";
export { default as AlertDescription } from "./AlertDescription.vue.js";
export { default as AlertTitle } from "./AlertTitle.vue.js";
declare const TONE: {
    readonly neutral: "text-card-foreground";
    readonly destructive: "feedback-tone-destructive text-card-foreground [&>svg]:text-(--tone) *:data-[slot=alert-description]:text-card-foreground/90";
    readonly success: "feedback-tone-success text-card-foreground [&>svg]:text-(--tone) *:data-[slot=alert-description]:text-card-foreground/90";
    readonly warning: "feedback-tone-warning text-card-foreground [&>svg]:text-(--tone) *:data-[slot=alert-description]:text-card-foreground/90";
    readonly info: "feedback-tone-info text-card-foreground [&>svg]:text-(--tone) *:data-[slot=alert-description]:text-card-foreground/90";
};
export interface AlertVariants {
    tone?: keyof typeof TONE | null;
    class?: ClassValue;
    className?: ClassValue;
}
export declare function alertVariants(options?: AlertVariants): string;
