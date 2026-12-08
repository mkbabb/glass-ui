//#region src/styles/tokens/manifest.ts
var e = [
	"color",
	"material",
	"type",
	"space",
	"radius",
	"shadow",
	"motion",
	"interaction"
], t = {
	color: [
		"--background",
		"--foreground",
		"--primary",
		"--secondary",
		"--muted",
		"--accent",
		"--destructive",
		"--border"
	],
	material: [
		"--glass-level",
		"--glass-depth",
		"--glass-accent",
		"--glass-accent-strength",
		"--glass-veil-ink",
		"--glass-veil-base",
		"--glass-veil-step",
		"--glass-saturate"
	],
	type: [
		"--font-stack-text",
		"--font-stack-display",
		"--font-stack-mono",
		"--type-body",
		"--type-subheading",
		"--type-heading",
		"--type-title",
		"--type-display-1"
	],
	space: [
		"--ui-scale",
		"--control-h-sm",
		"--control-h-md",
		"--control-h-lg",
		"--overlay-pad-inline",
		"--overlay-pad-block",
		"--card-pad"
	],
	radius: [
		"--radius",
		"--radius-sm",
		"--radius-xl",
		"--radius-2xl",
		"--radius-pill",
		"--radius-circle",
		"--radius-stadium",
		"--radius-bar",
		"--radius-card",
		"--radius-media",
		"--radius-button"
	],
	shadow: [
		"--shadow-sm",
		"--shadow-md",
		"--shadow-lg",
		"--shadow-xl",
		"--shadow-card",
		"--shadow-dock",
		"--shadow-modal",
		"--focus-ring-shadow"
	],
	motion: [
		"--duration-fast",
		"--duration-normal",
		"--duration-slow",
		"--spring-press",
		"--spring-present",
		"--spring-dock",
		"--spring-panel",
		"--spring-bloom",
		"--spring-world",
		"--ease-standard",
		"--ease-out"
	],
	interaction: [
		"--touch-target",
		"--focus-ring-width",
		"--focus-ring-color",
		"--opacity-disabled",
		"--scale-hover",
		"--scale-press",
		"--glass-specular-intensity-rest",
		"--glass-specular-intensity-hover",
		"--glass-specular-intensity-active"
	]
}, n = {
	compact: 240,
	default: 360,
	large: 400
}, r = 20, i = {
	dividerSubtle: "rgba(128, 128, 128, 0.05)",
	dividerMedium: "rgba(128, 128, 128, 0.4)",
	dividerStrong: "rgba(128, 128, 128, 0.7)"
}, a = 80, o = {
	tight: 40,
	default: 80,
	relaxed: 120
};
//#endregion
export { i as chartColors, n as chartHeights, r as chartMargin, a as minWidthInputSm, o as motionStagger, t as semanticTokens, e as tokenDomains };
