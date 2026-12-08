import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./resolve-DdrNvBby.js";
import { computed as n, createBlock as r, defineComponent as i, mergeProps as a, openBlock as o, renderSlot as s, unref as c, useAttrs as l, withCtx as u } from "vue";
import { Primitive as d } from "reka-ui";
//#endregion
//#region src/components/surface/Surface.vue
var f = /* @__PURE__ */ i({
	inheritAttrs: !1,
	__name: "Surface",
	props: {
		tier: { default: "resting" },
		surface: { default: "glass" },
		deep: {
			type: Boolean,
			default: !1
		},
		backdropMode: { default: "live" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		as: { default: "div" }
	},
	setup(i) {
		let f = i, p = l(), m = n(() => {
			let { asChild: e, "as-child": t, ...n } = p;
			return n;
		});
		return (n, l) => (o(), r(c(d), a(m.value, {
			as: i.as,
			"data-slot": c(p)["data-slot"] ?? "surface",
			"data-surface": i.surface,
			"data-backdrop-mode": i.backdropMode === "static" ? "static" : void 0,
			class: c(e)(c(t)(i.tier, i.deep), f.class)
		}), {
			default: u(() => [s(n.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"data-slot",
			"data-surface",
			"data-backdrop-mode",
			"class"
		]));
	}
});
//#endregion
export { f as t };
