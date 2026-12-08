import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { computed as n, createBlock as r, defineComponent as i, inject as a, isRef as o, mergeProps as s, openBlock as c, provide as l, renderSlot as u, resolveDynamicComponent as d, unref as f, useAttrs as p, withCtx as m } from "vue";
import { injectDropdownMenuRootContext as h } from "reka-ui";
//#region src/components/menu/context.ts
var g = Symbol("glass-menu-family");
function _(e) {
	l(g, e);
}
function v() {
	let e = a(g, null);
	if (!e) throw Error("Menu parts must be used within DropdownMenu or ContextMenu");
	return e;
}
function y(e) {
	return v().parts[e];
}
//#endregion
//#region src/components/menu/DropdownMenuTrigger.vue
var b = /* @__PURE__ */ i({
	name: "DropdownMenuTrigger",
	inheritAttrs: !1,
	__name: "DropdownMenuTrigger",
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		action: { default: "click" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(i) {
		let a = i, l = p(), g = n(() => {
			let e = t(l);
			return a.asChild ? e : {
				...e,
				type: "button"
			};
		}), _ = v(), y = _.parts.Trigger, b = h(null), x = !1;
		function S(e) {
			a.action !== "pointerdown" || _.trigger !== "click" || !b || a.disabled || e.button !== 0 || e.ctrlKey || (x = !0, b.onOpenToggle(), b.open.value && e.preventDefault());
		}
		function C(e) {
			x && (x = !1, e.detail !== 0 && (e.preventDefault(), e.stopImmediatePropagation()));
		}
		return (t, n) => (c(), r(d(f(y)), s(g.value, {
			as: "button",
			"as-child": i.asChild,
			disabled: i.disabled,
			class: f(e)("menu__trigger", a.class),
			"data-slot": "menu-trigger",
			onPointerdownCapture: S,
			onPointercancelCapture: n[0] ||= (e) => o(x) ? x.value = !1 : x = !1,
			onClickCapture: C
		}), {
			default: m(() => [u(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"disabled",
			"class"
		]));
	}
});
//#endregion
export { y as i, _ as n, v as r, b as t };
