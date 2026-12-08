import "./label.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, defineComponent as s, mergeProps as c, openBlock as l, renderSlot as u, toDisplayString as d, unref as f, useAttrs as p, withCtx as m } from "vue";
import { Label as h } from "reka-ui";
//#region src/components/label/Label.vue?vue&type=script&setup=true&lang.ts
var g = ["aria-hidden"], _ = /*#__PURE__*/ n(/* @__PURE__ */ s({
	inheritAttrs: !1,
	__name: "Label",
	props: {
		for: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		requirement: {},
		disabled: { type: Boolean }
	},
	setup(n) {
		let s = n, _ = p(), v = r(() => t(_)), y = r(() => {
			let { class: e, requirement: t, disabled: n, ...r } = s;
			return r;
		}), b = r(() => {
			if (s.requirement === "required") return "*";
			if (s.requirement === "optional") return "optional";
		});
		return (t, r) => (l(), i(f(h), c({
			...v.value,
			...y.value
		}, {
			"data-slot": "label",
			"data-requirement": n.requirement,
			"data-disabled": n.disabled || void 0,
			class: f(e)("label", s.class)
		}), {
			default: m(() => [u(t.$slots, "default", {}, void 0, !0), b.value ? (l(), o("span", {
				key: 0,
				class: "label-requirement",
				"aria-hidden": n.requirement === "required" || void 0
			}, d(b.value), 9, g)) : a("", !0)]),
			_: 3
		}, 16, [
			"data-requirement",
			"data-disabled",
			"class"
		]));
	}
}), [["__scopeId", "data-v-fa2ffe4d"]]);
//#endregion
export { _ as t };
