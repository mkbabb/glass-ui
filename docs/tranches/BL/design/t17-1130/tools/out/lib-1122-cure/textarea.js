import { t as e } from "./class-names-Cgi7eT1S.js";
import { n as t } from "./control.css_vue_type_style_index_0_src_true_lang-D2hdtjs4.js";
import { computed as n, createElementBlock as r, defineComponent as i, mergeModels as a, mergeProps as o, openBlock as s, unref as c, useAttrs as l, useModel as u, vModelText as d, withDirectives as f } from "vue";
//#region src/components/textarea/Textarea.vue?vue&type=script&setup=true&lang.ts
var p = [
	"disabled",
	"readonly",
	"data-size",
	"data-state",
	"data-resize",
	"aria-invalid"
], m = /* @__PURE__ */ i({
	inheritAttrs: !1,
	__name: "Textarea",
	props: /*@__PURE__*/ a({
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
		resize: { default: "vertical" },
		size: { default: "md" }
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(i) {
		let a = i, m = u(i, "modelValue"), h = l(), { ariaInvalid: g, forwardedAttrs: _, state: v } = t(a, h), y = n(() => {
			let e = h.rows;
			if (!(e == null || e === "")) return { "--field-rows": String(e) };
		});
		return (t, n) => f((s(), r("textarea", o(c(_), {
			"onUpdate:modelValue": n[0] ||= (e) => m.value = e,
			disabled: a.disabled,
			readonly: a.readonly,
			"data-slot": "textarea",
			"data-kind": "textarea",
			"data-size": i.size,
			"data-state": c(v),
			"data-resize": i.resize,
			"aria-invalid": c(g),
			style: y.value,
			class: c(e)("field-control glass-control-edge", a.class)
		}), null, 16, p)), [[d, m.value]]);
	}
});
//#endregion
export { m as Textarea };
