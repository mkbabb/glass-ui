import "./separator.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { computed as r, createBlock as i, createElementBlock as a, createElementVNode as o, defineComponent as s, mergeProps as c, openBlock as l, toDisplayString as u, unref as d, useAttrs as f, useId as p } from "vue";
import { Separator as m } from "reka-ui";
//#endregion
//#region src/components/separator/Separator.vue
var h = /*#__PURE__*/ n(/* @__PURE__ */ s({
	inheritAttrs: !1,
	__name: "Separator",
	props: {
		orientation: { default: "horizontal" },
		decorative: {
			type: Boolean,
			default: !1
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		label: {}
	},
	setup(n) {
		let s = n, h = f(), g = `${p()}-label`, _ = r(() => s.label?.trim()), v = r(() => t(h)), y = r(() => {
			let { class: e, label: t, ...n } = s;
			return n;
		}), b = r(() => {
			let { role: e, "aria-orientation": t, "aria-label": n, "aria-labelledby": r, ...i } = v.value;
			if (s.decorative) return {
				...i,
				role: "none",
				"data-orientation": s.orientation
			};
			let a = typeof n == "string" && n.trim() ? n : void 0, o = typeof r == "string" && r.trim() ? r : a ? void 0 : g;
			return {
				...i,
				role: "separator",
				"data-orientation": s.orientation,
				"aria-orientation": s.orientation === "vertical" ? "vertical" : void 0,
				"aria-label": o ? void 0 : a,
				"aria-labelledby": o
			};
		});
		return (t, n) => _.value ? (l(), a("div", c({ key: 0 }, b.value, {
			"data-slot": "separator",
			class: d(e)("separator separator-labelled", s.class)
		}), [
			n[0] ||= o("span", {
				class: "separator-segment",
				"aria-hidden": "true"
			}, null, -1),
			o("span", {
				id: g,
				class: "separator-label"
			}, u(_.value), 1),
			n[1] ||= o("span", {
				class: "separator-segment",
				"aria-hidden": "true"
			}, null, -1)
		], 16)) : (l(), i(d(m), c({ key: 1 }, {
			...v.value,
			...y.value
		}, {
			"data-slot": "separator",
			class: d(e)("separator", s.class)
		}), null, 16, ["class"]));
	}
}), [["__scopeId", "data-v-64dda6b9"]]);
//#endregion
export { h as t };
