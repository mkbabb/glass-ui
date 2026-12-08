import "./checkbox.css";
import { t as e } from "./control-DJp15L4U.js";
import { computed as t, createBlock as n, createElementVNode as r, createVNode as i, defineComponent as a, mergeProps as o, openBlock as s, renderSlot as c, unref as l, withCtx as u } from "vue";
import { CheckboxIndicator as d, CheckboxRoot as f, useForwardPropsEmits as p } from "reka-ui";
import { Check as m, Minus as h } from "@lucide/vue";
//#region src/components/checkbox/Checkbox.vue?vue&type=script&setup=true&lang.ts
var g = {
	class: "control-bit__face",
	"aria-hidden": "true"
}, _ = /* @__PURE__ */ a({
	__name: "Checkbox",
	props: {
		modelValue: { type: [Boolean, String] },
		defaultValue: { type: [Boolean, String] },
		value: {},
		id: {},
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
	setup(a, { emit: _ }) {
		let v = a, y = _, b = p(t(() => {
			let { class: e, invalid: t, ...n } = v;
			return n;
		}), y);
		return (t, a) => (s(), n(l(f), o({
			...l(b),
			...l(e)(v.invalid)
		}, {
			"data-slot": "checkbox",
			class: ["checkbox control-bit tap-squish", v.class]
		}), {
			default: u(({ state: e }) => [r("span", g, [i(l(d), {
				"force-mount": "",
				class: "control-bit__mark",
				"aria-hidden": "true"
			}, {
				default: u(() => [c(t.$slots, "default", { state: e }, () => [e === "indeterminate" ? (s(), n(l(h), {
					key: 0,
					size: 12,
					"stroke-width": 3
				})) : (s(), n(l(m), {
					key: 1,
					size: 12,
					"stroke-width": 3
				}))])]),
				_: 2
			}, 1024)])]),
			_: 3
		}, 16, ["class"]));
	}
});
//#endregion
export { _ as t };
