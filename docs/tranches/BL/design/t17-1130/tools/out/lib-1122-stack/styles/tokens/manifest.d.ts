/** Public semantic override points, grouped by design responsibility. */
export declare const tokenDomains: readonly ["color", "material", "type", "space", "radius", "shadow", "motion", "interaction"];
export type TokenDomain = (typeof tokenDomains)[number];
export declare const semanticTokens: {
    readonly color: readonly ["--background", "--foreground", "--primary", "--secondary", "--muted", "--accent", "--destructive", "--border"];
    readonly material: readonly ["--glass-level", "--glass-depth", "--glass-accent", "--glass-accent-strength", "--glass-veil-ink", "--glass-veil-base", "--glass-veil-step", "--glass-saturate"];
    readonly type: readonly ["--font-stack-text", "--font-stack-display", "--font-stack-mono", "--type-body", "--type-subheading", "--type-heading", "--type-title", "--type-display-1"];
    readonly space: readonly ["--ui-scale", "--control-h-sm", "--control-h-md", "--control-h-lg", "--overlay-pad-inline", "--overlay-pad-block", "--card-pad"];
    readonly radius: readonly ["--radius", "--radius-sm", "--radius-xl", "--radius-2xl", "--radius-pill", "--radius-circle", "--radius-stadium", "--radius-bar", "--radius-card", "--radius-media", "--radius-button"];
    readonly shadow: readonly ["--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-xl", "--shadow-card", "--shadow-dock", "--shadow-modal", "--focus-ring-shadow"];
    readonly motion: readonly ["--duration-fast", "--duration-normal", "--duration-slow", "--spring-press", "--spring-present", "--spring-dock", "--spring-panel", "--spring-bloom", "--spring-world", "--ease-standard", "--ease-out"];
    readonly interaction: readonly ["--touch-target", "--focus-ring-width", "--focus-ring-color", "--opacity-disabled", "--scale-hover", "--scale-press", "--glass-specular-intensity-rest", "--glass-specular-intensity-hover", "--glass-specular-intensity-active"];
};
export type SemanticToken = (typeof semanticTokens)[TokenDomain][number];
