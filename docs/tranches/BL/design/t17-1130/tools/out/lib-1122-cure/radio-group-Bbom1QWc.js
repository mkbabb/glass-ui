import "./radio-group.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./control-DJp15L4U.js";
import { computed as n, createBlock as r, createElementVNode as i, createVNode as a, defineComponent as o, mergeProps as s, openBlock as c, renderSlot as l, unref as u, withCtx as d } from "vue";
import { RadioGroupIndicator as f, RadioGroupItem as p, RadioGroupRoot as m, useForwardProps as h } from "reka-ui";
//#endregion
//#region src/components/radio-group/RadioGroup.vue
var g = /* @__PURE__ */ o({
	__name: "RadioGroup",
	props: {
		modelValue: {},
		defaultValue: {},
		orientation: { default: "vertical" },
		dir: {},
		loop: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		invalid: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(i, { emit: a }) {
		let o = i, f = a, p = h(n(() => {
			let { class: e, invalid: t, ...n } = o;
			return n;
		}));
		function g(e) {
			f("update:modelValue", e);
		}
		return (n, i) => (c(), r(u(m), s({ "data-slot": "radio-group" }, {
			...u(p),
			...u(t)(o.invalid)
		}, {
			class: u(e)("radio-group", o.class),
			"onUpdate:modelValue": g
		}), {
			default: d(() => [l(n.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), _ = {
	class: "control-bit__face",
	"aria-hidden": "true"
}, v = /* @__PURE__ */ o({
	__name: "RadioGroupItem",
	props: {
		value: {},
		id: {},
		disabled: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: {}
	},
	setup(t) {
		let o = t, l = h(n(() => {
			let { class: e, ...t } = o;
			return t;
		}));
		return (t, n) => (c(), r(u(p), s({ "data-slot": "radio-group-item" }, u(l), { class: u(e)("control-bit tap-squish", o.class) }), {
			default: d(() => [i("span", _, [a(u(f), {
				"force-mount": "",
				"data-slot": "radio-group-indicator",
				class: "control-bit__mark radio-group__dot",
				"aria-hidden": "true"
			})])]),
			_: 1
		}, 16, ["class"]));
	}
});
//#endregion
export { g as n, v as t };
