import { t as e } from "./class-names-Cgi7eT1S.js";
import { n as t } from "./control.css_vue_type_style_index_0_src_true_lang-D2hdtjs4.js";
import { createElementBlock as n, defineComponent as r, mergeModels as i, mergeProps as a, openBlock as o, unref as s, useAttrs as c, useModel as l, vModelDynamic as u, withDirectives as d } from "vue";
//#region src/components/input/Input.vue?vue&type=script&setup=true&lang.ts
var f = [
	"type",
	"disabled",
	"readonly",
	"data-size",
	"data-state",
	"aria-invalid"
], p = /* @__PURE__ */ r({
	inheritAttrs: !1,
	__name: "Input",
	props: /*@__PURE__*/ i({
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		disabled: { type: Boolean },
		invalid: {
			type: Boolean,
			default: !1
		},
		modelValue: {},
		readonly: { type: Boolean },
		size: { default: "md" },
		type: { default: "text" }
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(r) {
		let i = r, p = l(r, "modelValue"), { ariaInvalid: m, forwardedAttrs: h, state: g } = t(i, c());
		return (t, c) => d((o(), n("input", a(s(h), {
			"onUpdate:modelValue": c[0] ||= (e) => p.value = e,
			type: i.type,
			disabled: i.disabled,
			readonly: i.readonly,
			"data-slot": "input",
			"data-kind": "input",
			"data-size": r.size,
			"data-state": s(g),
			"aria-invalid": s(m),
			class: s(e)("field-control glass-control-edge", i.class)
		}), null, 16, f)), [[u, p.value]]);
	}
});
//#endregion
export { p as t };
