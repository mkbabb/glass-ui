import "./switch.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./control-DJp15L4U.js";
import { computed as n, createBlock as r, createElementVNode as i, createVNode as a, defineComponent as o, mergeProps as s, openBlock as c, unref as l, withCtx as u } from "vue";
import { SwitchRoot as d, SwitchThumb as f, useForwardPropsEmits as p } from "reka-ui";
//#region src/components/switch/Switch.vue?vue&type=script&setup=true&lang.ts
var m = {
	class: "control-bit__face",
	"aria-hidden": "true"
}, h = /* @__PURE__ */ o({
	__name: "Switch",
	props: {
		modelValue: { type: Boolean },
		defaultValue: { type: Boolean },
		id: {},
		value: {},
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
	setup(o, { emit: h }) {
		let g = o, _ = h, v = p(n(() => {
			let { class: e, invalid: t, value: n, ...r } = g;
			return {
				...r,
				value: n === void 0 ? void 0 : String(n)
			};
		}), _);
		return (n, o) => (c(), r(l(d), s({ "data-slot": "switch" }, {
			...l(v),
			...l(t)(g.invalid)
		}, { class: l(e)("switch control-bit tap-squish", g.class) }), {
			default: u(() => [i("span", m, [a(l(f), { class: "switch__thumb" })])]),
			_: 1
		}, 16, ["class"]));
	}
});
//#endregion
export { h as t };
