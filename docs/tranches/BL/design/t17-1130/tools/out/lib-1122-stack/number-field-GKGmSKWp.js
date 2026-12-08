import "./number-field.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./button-ufLT_awK.js";
import { n, t as r } from "./control.css_vue_type_style_index_0_src_true_lang-D2hdtjs4.js";
import { computed as i, createBlock as a, createVNode as o, defineComponent as s, inject as c, mergeProps as l, normalizeClass as u, openBlock as d, provide as f, renderSlot as p, resolveDynamicComponent as m, unref as h, useAttrs as g, withCtx as _ } from "vue";
import { NumberFieldDecrement as v, NumberFieldIncrement as y, NumberFieldInput as b, NumberFieldRoot as x, injectNumberFieldRootContext as S, useForwardPropsEmits as C } from "reka-ui";
import { Minus as w, Plus as T } from "@lucide/vue";
//#region src/components/number-field/context.ts
var E = Symbol("glass-ui-number-field"), D = /* @__PURE__ */ s({
	inheritAttrs: !1,
	__name: "NumberField",
	props: {
		modelValue: {},
		defaultValue: {},
		min: {},
		max: {},
		step: {},
		formatOptions: {},
		locale: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		id: {},
		invalid: { type: Boolean },
		size: { default: "md" },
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
		required: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(t, { emit: r }) {
		let o = t, s = r, c = g(), u = i(() => {
			let { class: e, invalid: t, size: n, ...r } = o;
			return r;
		}), { ariaInvalid: m, forwardedAttrs: v } = n(o, c);
		f(E, {
			ariaInvalid: m,
			required: i(() => o.required === !0),
			size: i(() => o.size)
		});
		let y = C(u, s), b = i(() => ({
			...y.value,
			...v.value
		}));
		return (t, n) => (d(), a(h(x), l({ "data-slot": "number-field" }, b.value, { class: h(e)("number-field", o.class) }), {
			default: _(() => [p(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), O = /* @__PURE__ */ s({
	inheritAttrs: !1,
	__name: "NumberFieldInput",
	setup(t) {
		let n = c(E), o = S(), s = i(() => o.disabled.value ? "disabled" : o.readonly.value ? "readonly" : r(n.ariaInvalid.value) ? "invalid" : "default");
		return (t, r) => (d(), a(h(b), l(t.$attrs, {
			"data-slot": "input",
			"data-kind": "input",
			"data-size": h(n).size.value,
			"data-state": s.value,
			"aria-invalid": h(n).ariaInvalid.value,
			"aria-required": h(n).required.value || void 0,
			class: h(e)("number-field__input field-control glass-control-edge")
		}), null, 16, [
			"data-size",
			"data-state",
			"aria-invalid",
			"aria-required",
			"class"
		]));
	}
}), k = /* @__PURE__ */ s({
	__name: "NumberFieldStep",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		direction: {},
		disabled: { type: Boolean }
	},
	setup(n) {
		let r = n, s = c(E), l = i(() => r.direction === "increment" ? y : v), f = i(() => r.direction === "increment" ? T : w);
		return (n, i) => (d(), a(m(l.value), {
			"data-slot": r.direction,
			disabled: r.disabled,
			"as-child": ""
		}, {
			default: _(() => [o(h(t), {
				emphasis: "secondary",
				size: h(s).size.value,
				iconOnly: "",
				class: u(h(e)("number-field__step", `number-field__step--${r.direction}`, r.class))
			}, {
				default: _(() => [p(n.$slots, "default", {}, () => [(d(), a(m(f.value), { "aria-hidden": "true" }))])]),
				_: 3
			}, 8, ["size", "class"])]),
			_: 3
		}, 8, ["data-slot", "disabled"]));
	}
});
//#endregion
export { O as n, D as r, k as t };
