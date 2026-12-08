import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./DotRing-Blh4Mc3Q.js";
import { t as n } from "./asElement-CRnm6A2v.js";
import { t as r } from "./useLiquidPress-DimnSaeH.js";
import { t as i } from "./useBarShape-CmP35Z8o.js";
import { Transition as a, computed as o, createBlock as s, createCommentVNode as c, createElementVNode as l, createVNode as u, defineComponent as d, mergeProps as f, openBlock as p, ref as m, renderSlot as h, unref as g, useAttrs as _, vShow as v, watch as y, withCtx as b, withDirectives as x } from "vue";
import { Primitive as S } from "reka-ui";
//#region src/components/button/Button.vue?vue&type=script&setup=true&lang.ts
var C = { class: "button-mark" }, w = /* @__PURE__ */ d({
	__name: "Button",
	props: {
		emphasis: { default: "secondary" },
		tone: { default: "neutral" },
		size: { default: "md" },
		iconOnly: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		type: {},
		disabled: { type: [Boolean, String] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(d) {
		let w = d;
		_();
		let T = o(() => w.loading || w.disabled === !0 || w.disabled === "true"), E = o(() => w.disabled === !0 || w.disabled === "true"), D = o(() => !w.asChild && w.as === "button"), O = m(w.loading), k = !w.loading;
		y(() => w.loading, (e) => {
			e && (O.value = !0);
		});
		let A = o(() => w.emphasis === "primary" || w.emphasis === "secondary"), j = o(() => A.value && !T.value), M = o(() => ({
			type: D.value ? w.type ?? "button" : void 0,
			disabled: D.value ? E.value : void 0,
			"aria-disabled": !D.value && T.value ? "true" : void 0
		})), N = m(null);
		function P(e) {
			N.value = n(e);
		}
		let F = i(N), I = r({
			el: N,
			disabled: () => T.value,
			pressVar: "--glass-btn-press-t",
			squish: !1
		}), L = o(() => I.pressStyle.value), R = o(() => e("button tap-squish focus-ring", A.value && "glass-capsule", w.emphasis === "primary" && "glass-deep", j.value && "glass-capsule-hover", w.class));
		function z(e) {
			T.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (e, n) => (p(), s(g(S), f({
			ref: P,
			as: d.as,
			"as-child": d.asChild,
			"data-slot": "button",
			"data-emphasis": d.emphasis,
			"data-tone": d.tone,
			"data-size": d.size,
			"data-icon-only": d.iconOnly || void 0,
			"data-shape": g(F),
			"data-control-target": "",
			"data-loading": d.loading || void 0,
			"data-press-armed": g(I).armed ? "" : void 0,
			"data-pressing": L.value.scale ? "" : void 0,
			"aria-busy": d.loading || void 0
		}, M.value, {
			class: R.value,
			style: L.value,
			onClick: z,
			onPointerdown: g(I).handlers.onPointerdown,
			onPointerup: g(I).handlers.onPointerup,
			onPointercancel: g(I).handlers.onPointercancel,
			onPointerleave: g(I).handlers.onPointerleave,
			onPointerenter: g(I).handlers.onPointerenter,
			onKeydown: g(I).handlers.onKeydown,
			onKeyup: g(I).handlers.onKeyup,
			onBlur: g(I).handlers.onBlur
		}), {
			default: b(() => [!d.asChild && O.value ? (p(), s(a, {
				key: 0,
				name: "glass-dot-ring",
				appear: k
			}, {
				default: b(() => [x(l("span", C, [u(t)], 512), [[v, d.loading]])]),
				_: 1
			})) : c("", !0), h(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"data-emphasis",
			"data-tone",
			"data-size",
			"data-icon-only",
			"data-shape",
			"data-loading",
			"data-press-armed",
			"data-pressing",
			"aria-busy",
			"class",
			"style",
			"onPointerdown",
			"onPointerup",
			"onPointercancel",
			"onPointerleave",
			"onPointerenter",
			"onKeydown",
			"onKeyup",
			"onBlur"
		]));
	}
});
//#endregion
export { w as t };
