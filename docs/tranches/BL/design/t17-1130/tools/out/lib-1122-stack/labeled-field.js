import "./labeled-field.css";
import { t as e } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t } from "./label-DbbEMuBJ.js";
import { t as n } from "./slider-j0YT76G3.js";
import { t as r } from "./switch-OTlBVdNc.js";
import { t as i } from "./input-DZqNORkp.js";
import { computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as u, createTextVNode as d, createVNode as f, defineComponent as p, mergeProps as m, openBlock as h, renderSlot as g, toDisplayString as _, unref as v, useId as y, useSlots as b, withCtx as x } from "vue";
//#region src/components/labeled-field/LabeledField.vue?vue&type=script&setup=true&lang.ts
var S = [
	"data-layout",
	"data-invalid",
	"data-disabled"
], C = { class: "labeled-field-copy" }, w = { class: "labeled-field-control" }, T = ["aria-live"], E = /*#__PURE__*/ e(/* @__PURE__ */ p({
	name: "LabeledField",
	__name: "LabeledField",
	props: {
		invalid: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		controlLabelable: {
			type: Boolean,
			default: !0
		},
		label: {},
		description: {},
		requirement: {},
		layout: { default: "default" },
		errorLive: { default: "polite" }
	},
	setup(e) {
		let n = e, r = b(), i = y(), o = `${i}-control`, u = `${i}-label`, p = `${i}-description`, m = `${i}-error`, E = a(() => n.invalid && r.error ? m : void 0), D = a(() => [n.description ? p : void 0, E.value].filter(Boolean).join(" ") || void 0), O = a(() => n.requirement === "required");
		return (n, r) => (h(), c("div", {
			class: "labeled-field",
			"data-slot": "labeled-field",
			"data-layout": e.layout,
			"data-invalid": e.invalid || void 0,
			"data-disabled": e.disabled || void 0
		}, [l("div", C, [f(v(t), {
			id: u,
			for: e.controlLabelable ? o : void 0,
			requirement: e.requirement,
			disabled: e.disabled
		}, {
			default: x(() => [d(_(e.label), 1)]),
			_: 1
		}, 8, [
			"for",
			"requirement",
			"disabled"
		]), e.description ? (h(), c("p", {
			key: 0,
			id: p,
			class: "labeled-field-description"
		}, _(e.description), 1)) : s("", !0)]), l("div", w, [g(n.$slots, "default", {
			controlId: o,
			labelledBy: u,
			describedBy: D.value,
			errorId: E.value,
			invalid: e.invalid,
			disabled: e.disabled,
			required: O.value
		}, void 0, !0), E.value ? (h(), c("p", {
			key: 0,
			id: m,
			class: "labeled-field-error",
			"aria-live": e.errorLive === "off" ? void 0 : e.errorLive
		}, [g(n.$slots, "error", {}, void 0, !0)], 8, T)) : s("", !0)])], 8, S));
	}
}), [["__scopeId", "data-v-96ce55b4"]]), D = /* @__PURE__ */ p({
	name: "LabeledInput",
	__name: "LabeledInput",
	props: {
		disabled: { type: Boolean },
		invalid: { type: Boolean },
		modelValue: {},
		readonly: { type: Boolean },
		size: {},
		type: {},
		autocomplete: {},
		enterkeyhint: {},
		form: {},
		inputmode: {},
		list: {},
		max: {},
		maxlength: {},
		min: {},
		minlength: {},
		name: {},
		pattern: {},
		placeholder: {},
		required: { type: Boolean },
		step: {},
		label: {},
		description: {},
		requirement: {},
		layout: {},
		errorLive: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, s = a(() => {
			let { label: e, description: t, requirement: r, layout: i, errorLive: a, ...o } = n;
			return o;
		});
		return (t, n) => (h(), o(E, {
			label: e.label,
			description: e.description,
			requirement: e.required ? "required" : e.requirement,
			layout: e.layout,
			"error-live": e.errorLive,
			invalid: e.invalid,
			disabled: e.disabled
		}, u({
			default: x(({ controlId: e, describedBy: t, errorId: a, required: o }) => [f(v(i), m(s.value, {
				id: e,
				"aria-describedby": t,
				"aria-errormessage": a,
				required: o,
				"onUpdate:modelValue": n[0] ||= (e) => r("update:modelValue", e)
			}), null, 16, [
				"id",
				"aria-describedby",
				"aria-errormessage",
				"required"
			])]),
			_: 2
		}, [t.$slots.error ? {
			name: "error",
			fn: x(() => [g(t.$slots, "error")]),
			key: "0"
		} : void 0]), 1032, [
			"label",
			"description",
			"requirement",
			"layout",
			"error-live",
			"invalid",
			"disabled"
		]));
	}
}), O = /* @__PURE__ */ p({
	name: "LabeledSlider",
	__name: "LabeledSlider",
	props: {
		defaultValue: {},
		disabled: { type: Boolean },
		orientation: {},
		dir: {},
		inverted: { type: Boolean },
		min: {},
		max: {},
		step: {},
		minStepsBetweenThumbs: {},
		variant: {},
		size: {},
		marks: {},
		invalid: { type: Boolean },
		motion: {},
		valueText: { type: Function },
		loupe: { type: Boolean },
		name: {},
		required: { type: Boolean },
		label: {},
		description: {},
		requirement: {},
		layout: {},
		errorLive: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = e, i = t, s = a(() => {
			let { label: e, description: t, requirement: n, layout: i, errorLive: a, modelValue: o, ...s } = r;
			return s;
		});
		return (t, r) => (h(), o(E, {
			label: e.label,
			description: e.description,
			requirement: e.required ? "required" : e.requirement,
			layout: e.layout,
			"error-live": e.errorLive,
			invalid: e.invalid,
			disabled: e.disabled,
			"control-labelable": !1
		}, u({
			default: x(({ controlId: t, labelledBy: a, describedBy: o, errorId: c, required: l }) => [f(v(n), m(s.value, {
				id: t,
				"model-value": [e.modelValue],
				"aria-labelledby": a,
				"aria-describedby": o,
				"aria-errormessage": c,
				required: l,
				"onUpdate:modelValue": r[0] ||= (t) => i("update:modelValue", t?.[0] ?? e.modelValue)
			}), null, 16, [
				"id",
				"model-value",
				"aria-labelledby",
				"aria-describedby",
				"aria-errormessage",
				"required"
			])]),
			_: 2
		}, [t.$slots.error ? {
			name: "error",
			fn: x(() => [g(t.$slots, "error")]),
			key: "0"
		} : void 0]), 1032, [
			"label",
			"description",
			"requirement",
			"layout",
			"error-live",
			"invalid",
			"disabled"
		]));
	}
}), k = /* @__PURE__ */ p({
	name: "LabeledSwitch",
	__name: "LabeledSwitch",
	props: {
		defaultValue: { type: Boolean },
		id: {},
		value: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		invalid: { type: Boolean },
		disabled: { type: Boolean },
		label: {},
		description: {},
		requirement: {},
		layout: {},
		errorLive: {},
		modelValue: {
			type: Boolean,
			default: void 0
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, i = t, s = a(() => {
			let { label: e, description: t, requirement: r, layout: i, errorLive: a, invalid: o, modelValue: s, ...c } = n;
			return c;
		});
		return (t, n) => (h(), o(E, {
			label: e.label,
			description: e.description,
			requirement: e.required ? "required" : e.requirement,
			layout: e.layout,
			"error-live": e.errorLive,
			invalid: e.invalid,
			disabled: e.disabled
		}, u({
			default: x(({ controlId: t, labelledBy: a, describedBy: o, errorId: c, required: l }) => [f(v(r), m(s.value, {
				id: t,
				"model-value": e.modelValue,
				"aria-label": e.label,
				"aria-labelledby": a,
				"aria-describedby": o,
				"aria-errormessage": c,
				invalid: e.invalid,
				required: l,
				"onUpdate:modelValue": n[0] ||= (e) => i("update:modelValue", e)
			}), null, 16, [
				"id",
				"model-value",
				"aria-label",
				"aria-labelledby",
				"aria-describedby",
				"aria-errormessage",
				"invalid",
				"required"
			])]),
			_: 2
		}, [t.$slots.error ? {
			name: "error",
			fn: x(() => [g(t.$slots, "error")]),
			key: "0"
		} : void 0]), 1032, [
			"label",
			"description",
			"requirement",
			"layout",
			"error-live",
			"invalid",
			"disabled"
		]));
	}
});
//#endregion
export { E as LabeledField, D as LabeledInput, O as LabeledSlider, k as LabeledSwitch };
