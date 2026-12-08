import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./DisclosureChevron-of9kGa3i.js";
import { a as n } from "./constants-GpmcAEa5.js";
import { t as r } from "./DropdownMenuTrigger-CgtZgqU7.js";
import { t as i } from "./openInput-cLToiTiW.js";
import { computed as a, createBlock as o, createVNode as s, defineComponent as c, h as l, mergeProps as u, openBlock as d, renderSlot as f, unref as p, withCtx as m } from "vue";
import { PopoverTrigger as h, SelectIcon as g, SelectTrigger as _, injectSelectRootContext as v } from "reka-ui";
//#endregion
//#region src/components/dock/DockTrigger.vue
var y = /* @__PURE__ */ c({
	inheritAttrs: !1,
	__name: "DockTrigger",
	props: {
		for: { default: "select" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(c) {
		let y = c, b = { [n]: "" }, x = v(null), S = i();
		function C(e) {
			e.preventDefault(), e.stopImmediatePropagation();
		}
		let w = (e, { attrs: t, slots: n }) => {
			let { disabled: r, ...i } = t, a = r != null && r !== !1;
			return l("button", {
				...i,
				type: i.type ?? "button",
				...a ? {
					"aria-disabled": "true",
					onClickCapture: C
				} : {}
			}, n.default?.());
		};
		w.inheritAttrs = !1;
		let T = a(() => e("dock-trigger", y.for === "select" && "dock-select-trigger", y.for !== "select" && "dock-dropdown-trigger", y.class));
		return (e, n) => y.for === "select" ? (d(), o(p(_), u({ key: 0 }, {
			...e.$attrs,
			...b
		}, {
			"as-child": "",
			class: T.value,
			onPointerdown: n[0] ||= (e) => p(S)?.mark("pointer"),
			onKeydown: n[1] ||= (e) => p(S)?.mark("keyboard")
		}), {
			default: m(() => [s(w, null, {
				default: m(() => [f(e.$slots, "default"), s(p(g), { "as-child": "" }, {
					default: m(() => [f(e.$slots, "icon", {}, () => [s(t, {
						class: "dock-select-trigger__chevron",
						open: p(x)?.open.value ?? !1
					}, null, 8, ["open"])])]),
					_: 3
				})]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"])) : y.for === "dropdown" ? (d(), o(r, u({ key: 1 }, {
			...e.$attrs,
			...b
		}, {
			"as-child": "",
			action: "pointerdown",
			class: T.value
		}), {
			default: m(() => [s(w, null, {
				default: m(() => [f(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"])) : (d(), o(p(h), u({ key: 2 }, {
			...e.$attrs,
			...b
		}, {
			"as-child": "",
			class: T.value
		}), {
			default: m(() => [s(w, null, {
				default: m(() => [f(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
});
//#endregion
export { y as DockTrigger };
