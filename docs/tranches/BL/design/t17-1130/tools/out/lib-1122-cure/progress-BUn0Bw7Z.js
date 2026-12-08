import "./progress.css";
import { t as e } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { n as t, t as n } from "./valueDomain-DXRzfc8l.js";
import { Fragment as r, computed as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createVNode as c, defineComponent as l, mergeProps as u, normalizeClass as d, normalizeStyle as f, openBlock as p, renderList as m, unref as h, withCtx as g } from "vue";
import { ProgressIndicator as _, ProgressRoot as v } from "reka-ui";
//#region src/components/progress/Progress.vue?vue&type=script&setup=true&lang.ts
var y = ["data-orientation"], b = ["data-consumed"], x = /*#__PURE__*/ e(/* @__PURE__ */ l({
	__name: "Progress",
	props: {
		modelValue: { default: 0 },
		max: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		variant: { default: "default" },
		status: { default: "default" },
		orientation: { default: "horizontal" },
		size: { default: "md" },
		marks: { default: () => [] },
		valueText: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let l = e, x = i(() => {
			let { class: e, modelValue: t, variant: n, status: r, orientation: i, size: a, valueText: o, marks: s, ...c } = l;
			return c;
		}), S = i(() => l.modelValue == null), C = i(() => l.max ?? 100), w = i(() => S.value ? 0 : n(l.modelValue, 0, C.value)), T = i(() => S.value ? [] : t(l.marks, 0, C.value)), E = i(() => l.modelValue == null ? null : Math.round(l.modelValue * 100) / 100), D = i(() => `${Math.round(w.value * 100)}%`), O = i(() => S.value ? l.valueText ?? "in progress" : l.status === "error" ? `failed at ${D.value}` : l.valueText ?? D.value), k = () => void 0, A = () => O.value, j = i(() => ({ "--progress-value-percent": `${w.value * 100}%` })), M = i(() => ({ "track-flow": S.value })), N = i(() => ({
			"glass-liquid-fill": l.variant === "liquid",
			"progress-liquid-fill": l.variant === "liquid"
		}));
		return (e, t) => (p(), a(h(v), u({ "data-slot": "progress" }, x.value, {
			"model-value": E.value,
			"get-value-text": A,
			"get-value-label": k,
			class: ["progress-rail track-well", [M.value, l.class]],
			"data-variant": l.variant,
			"data-status": l.status,
			"data-size": l.size,
			"data-orientation": l.orientation,
			"data-indeterminate": S.value || void 0,
			"aria-invalid": l.status === "error" || void 0,
			style: j.value
		}), {
			default: g(() => [T.value.length ? (p(), s("span", {
				key: 0,
				class: "glass-value-marks",
				"aria-hidden": "true",
				"data-orientation": l.orientation === "vertical" ? "vertical" : void 0
			}, [(p(!0), s(r, null, m(T.value, (e) => (p(), s("span", {
				key: e.value,
				class: "glass-value-mark",
				"data-consumed": e.position <= w.value || void 0,
				style: f({ "--value-mark-position": `${e.position * 100}%` })
			}, null, 12, b))), 128))], 8, y)) : o("", !0), c(h(_), { class: d(["progress-value-fill", N.value]) }, null, 8, ["class"])]),
			_: 1
		}, 16, [
			"model-value",
			"class",
			"data-variant",
			"data-status",
			"data-size",
			"data-orientation",
			"data-indeterminate",
			"aria-invalid",
			"style"
		]));
	}
}), [["__scopeId", "data-v-0fd1fae9"]]);
//#endregion
export { x as t };
