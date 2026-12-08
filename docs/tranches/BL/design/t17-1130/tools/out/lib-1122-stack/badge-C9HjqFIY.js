import { n as e, t } from "./class-names-Cgi7eT1S.js";
import { computed as n, createElementBlock as r, defineComponent as i, normalizeClass as a, openBlock as o, renderSlot as s, unref as c } from "vue";
//#region src/components/badge/Badge.vue?vue&type=script&setup=true&lang.ts
var l = [
	"data-variant",
	"data-tone",
	"data-size"
], u = /* @__PURE__ */ i({
	__name: "Badge",
	props: {
		variant: {},
		tone: {},
		size: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let i = e, u = n(() => ({
			variant: i.variant ?? h.variant,
			tone: i.tone ?? h.tone,
			size: i.size ?? h.size
		}));
		return (n, d) => (o(), r("div", {
			"data-slot": "badge",
			"data-variant": u.value.variant,
			"data-tone": u.value.tone,
			"data-size": u.value.size,
			class: a(c(t)(c(g)({
				variant: e.variant,
				tone: e.tone,
				size: e.size
			}), i.class))
		}, [s(n.$slots, "default")], 10, l));
	}
}), d = "badge-atom inline-flex items-center justify-center gap-1.5 rounded-badge font-semibold whitespace-nowrap [&_svg:not([class*=size-])]:size-[var(--mark-glyph)] [&_svg]:shrink-0 [&_svg]:pointer-events-none", f = {
	default: "bg-primary text-primary-foreground",
	secondary: "bg-secondary text-secondary-foreground",
	outline: "badge-atom--outline text-foreground",
	bare: "badge-atom--bare"
}, p = {
	neutral: "",
	destructive: "bg-destructive text-destructive-foreground",
	success: "bg-success text-success-foreground",
	warning: "bg-warning text-warning-foreground",
	info: "bg-info text-info-foreground"
}, m = {
	sm: "text-[length:var(--type-caption)] leading-[1.1] [--mark-pad-block:--spacing(1)] [--mark-pad-inline:--spacing(2)]",
	md: "text-[length:var(--control-label)] leading-[1.1] [--mark-pad-block:--spacing(1.5)] [--mark-pad-inline:--spacing(3)]",
	lg: "text-[length:var(--control-text)] leading-[1.1] [--mark-pad-block:--spacing(2)] [--mark-pad-inline:--spacing(3)]"
}, h = {
	variant: "default",
	tone: "neutral",
	size: "md"
};
function g(t = {}) {
	return e(d, f[t.variant ?? h.variant], p[t.tone ?? h.tone], m[t.size ?? h.size], t.class, t.className);
}
//#endregion
export { g as n, u as r, h as t };
