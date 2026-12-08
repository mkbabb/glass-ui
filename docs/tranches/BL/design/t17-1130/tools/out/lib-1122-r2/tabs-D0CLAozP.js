import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./useBarShape-CmP35Z8o.js";
import { t as n } from "./useMotionAxis-D-rtIhca.js";
import { a as r, c as i, l as a, r as o, s } from "./select-COtK0Zhy.js";
import { t as c } from "./useSelectionGroup-B-pRJPrn.js";
import { t as l } from "./useDragMorph-CQ90qYpR.js";
import { Fragment as u, computed as d, createBlock as f, createElementBlock as p, createElementVNode as m, createTextVNode as h, createVNode as g, defineComponent as _, mergeModels as v, mergeProps as y, nextTick as b, normalizeClass as x, normalizeStyle as S, onBeforeUnmount as C, onBeforeUpdate as w, onMounted as T, openBlock as E, ref as D, renderList as O, renderSlot as k, shallowRef as A, toDisplayString as j, unref as M, useModel as ee, watch as N, withCtx as P } from "vue";
//#region src/components/tabs/composables/useTabDragMorph.ts
function F(e) {
	let { indicatorRef: t, isVertical: n, isUnderline: r, draggable: i, stripOptions: a, buttonRefs: o, model: s } = e, c = d(() => i() && !r.value);
	function u() {
		return a.value.map((e, t) => {
			let r = o.value[t]?.getBoundingClientRect(), i = r ? n.value ? r.top + r.height / 2 : r.left + r.width / 2 : 0;
			return {
				value: e.value,
				center: i
			};
		});
	}
	let f = l({
		handle: t,
		axis: () => n.value ? "y" : "x",
		snapTargets: u,
		onSnap: (e) => {
			s.value !== e && (s.value = e);
		}
	});
	return N(() => [
		t.value,
		a.value.length,
		n.value,
		c.value
	], () => {
		c.value && t.value && b(() => f.refresh());
	}, { immediate: !0 }), {
		dragEnabled: c,
		drag: f
	};
}
//#endregion
//#region src/components/tabs/composables/useTabResponsive.ts
function I(e) {
	let { responsive: t, options: n, model: r } = e, i = d(() => {
		let e = t();
		return e === !1 ? null : e === !0 ? {} : e;
	}), a = d(() => i.value?.breakpoint ?? "640px"), o = d(() => i.value?.desktopOptions ?? n.value), s = D(!0), c = null;
	function l(e) {
		"currentTarget" in e && e.currentTarget && e.currentTarget !== c || (s.value = e.matches);
	}
	let u = d(() => {
		if (!i.value) return r.value;
		let e = o.value;
		return e.some((e) => e.value === r.value) ? r.value : e.find((e) => !e.disabled)?.value;
	}), f = d(() => i.value ? o.value : n.value), p = d(() => i.value?.ariaLabel ?? n.value.find((e) => e.value === r.value)?.label ?? "Select"), m = d(() => !!i.value && !s.value), h = !1;
	function g() {
		if (c?.removeEventListener("change", l), c = null, !h || !i.value || typeof window > "u" || !window.matchMedia) {
			s.value = !0;
			return;
		}
		c = window.matchMedia(`(min-width: ${a.value})`), s.value = c.matches, c.addEventListener("change", l);
	}
	return N([i, a], g), T(() => {
		h = !0, g();
	}), C(() => {
		h = !1, c?.removeEventListener("change", l), c = null;
	}), {
		responsiveCfg: i,
		breakpoint: a,
		desktopOptions: o,
		isDesktop: s,
		stripValue: u,
		stripOptions: f,
		mobileAriaLabel: p,
		showMobileSelect: m
	};
}
//#endregion
//#region src/components/tabs/composables/useStripOverflow.ts
function L(e, t, n) {
	let r = A(void 0), i = null, a = null, o = [], s = 0, c = (i) => {
		let a = e.value, o = t.value[n()];
		if (!a || !o?.isConnected || r.value === void 0) return;
		let s = getComputedStyle(a), c = o.offsetLeft - (parseFloat(s.scrollPaddingLeft) || 0), l = o.offsetLeft + o.offsetWidth + (parseFloat(s.scrollPaddingRight) || 0) - a.clientWidth, u = a.scrollLeft;
		c < u - .5 ? a.scrollTo({
			left: c,
			behavior: i
		}) : l > u + .5 && a.scrollTo({
			left: l,
			behavior: i
		});
	}, l = () => {
		let t = e.value;
		if (!t) return;
		let n = Infinity, i = -Infinity;
		for (let e of o) e.isConnected && (n = Math.min(n, e.offsetLeft), i = Math.max(i, e.offsetLeft + e.offsetWidth));
		let a = getComputedStyle(t), l = t.clientWidth - parseFloat(a.paddingLeft) - parseFloat(a.paddingRight);
		r.value = i - n > l + 1 ? "" : void 0;
		let u = s > 0 ? "auto" : "instant";
		s = t.clientWidth, r.value === "" && b(() => c(u));
	};
	return N([e, () => [...t.value]], ([e, t]) => {
		if (!(i !== null && e === a && t.length === o.length && t.every((e, t) => e === o[t])) && (i?.disconnect(), i = null, e !== a && (s = 0), a = e, o = t, !(!e || typeof ResizeObserver > "u"))) {
			i = new ResizeObserver(l), i.observe(e);
			for (let e of t) i.observe(e);
		}
	}, {
		flush: "post",
		immediate: !0
	}), N(n, () => c("auto"), { flush: "post" }), C(() => {
		i?.disconnect(), i = null;
	}), r;
}
//#endregion
//#region src/components/tabs/SegmentedTabs.vue?vue&type=script&setup=true&lang.ts
var R = [
	"role",
	"aria-label",
	"aria-orientation",
	"data-motion",
	"data-shape",
	"data-overflow"
], z = [
	"role",
	"tabindex",
	"disabled",
	"onClick"
], B = /* @__PURE__ */ _({
	__name: "SegmentedTabs",
	props: /*@__PURE__*/ v({
		options: {},
		ariaLabel: {},
		variant: { default: "pill" },
		semantics: {},
		activation: { default: "automatic" },
		orientation: { default: "horizontal" },
		responsive: {
			type: [Boolean, Object],
			default: !1
		},
		motion: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(l) {
		let _ = l, v = n(() => _.motion), b = ee(l, "modelValue"), C = D(null), T = t(C), A = D(null), N = D([]), B = d(() => _.variant === "underline"), V = d(() => _.orientation === "vertical"), H = d(() => _.semantics === "tabs" || !_.semantics && B.value), { responsiveCfg: U, stripValue: W, stripOptions: G, mobileAriaLabel: K, showMobileSelect: q } = I({
			responsive: () => _.responsive,
			options: d(() => _.options),
			model: b
		}), J = d({
			get: () => W.value ?? void 0,
			set: (e) => {
				e != null && (b.value = e);
			}
		}), Y = c({
			options: G,
			model: J,
			role: d(() => H.value ? "tablist" : "group"),
			vertical: V,
			activation: d(() => _.activation),
			containerRef: C,
			indicatorRef: A,
			buttonRefs: N
		}), { select: X, rovingTabindex: te, singleSliderStyle: ne } = Y, Z = Y.onKeydown, Q = (e) => Y.isSelected(e), re = L(C, N, () => G.value.findIndex((e) => e.value === J.value));
		w(() => {
			N.value = [];
		});
		let { dragEnabled: $, drag: ie } = F({
			indicatorRef: A,
			isVertical: V,
			isUnderline: B,
			draggable: () => v.armed.value,
			stripOptions: G,
			buttonRefs: N,
			model: b
		});
		function ae(e) {
			let t = _.options.find((t) => t.value === e);
			t && (b.value = t.value);
		}
		return (t, n) => M(q) ? (E(), p("div", {
			key: 0,
			class: x(M(e)("segmented-tabs__mobile w-fit", _.class))
		}, [g(M(a), {
			"model-value": b.value,
			"onUpdate:modelValue": ae
		}, {
			default: P(() => [g(M(s), {
				"aria-label": _.ariaLabel ?? M(K),
				"data-control-target": "",
				class: x(M(e)("segmented-tabs__trigger text-small w-auto min-w-input-sm", M(U)?.triggerClass))
			}, {
				default: P(() => [g(M(i))]),
				_: 1
			}, 8, ["aria-label", "class"]), g(M(r), null, {
				default: P(() => [(E(!0), p(u, null, O(l.options, (e) => (E(), f(M(o), {
					key: e.value,
					value: e.value,
					disabled: e.disabled
				}, {
					default: P(() => [h(j(e.label), 1)]),
					_: 2
				}, 1032, ["value", "disabled"]))), 128))]),
				_: 1
			})]),
			_: 1
		}, 8, ["model-value"])], 2)) : (E(), p("div", {
			key: 1,
			ref_key: "containerRef",
			ref: C,
			role: H.value ? "tablist" : "group",
			"aria-label": _.ariaLabel,
			"aria-orientation": H.value ? V.value ? "vertical" : "horizontal" : void 0,
			"data-motion": M(v).dataMotion.value,
			"data-shape": M(T),
			"data-overflow": M(re),
			style: S(M(v).hostStyle.value),
			class: x(M(e)("segmented-tabs", `segmented-tabs--${l.variant}`, V.value && "segmented-tabs--vertical", !B.value && "glass-capsule-track", _.class)),
			onKeydown: n[0] ||= (...e) => M(Z) && M(Z)(...e)
		}, [m("div", {
			ref_key: "indicatorRef",
			ref: A,
			"aria-hidden": "true",
			class: x([
				"segmented-indicator",
				"segmented-indicator--js",
				B.value ? "paper-ink-mark" : "glass-capsule",
				M($) && "glass-drag-grabbable",
				M($) && M(ie).dragging.value && "glass-drag-lift"
			]),
			style: S(M(ne))
		}, null, 6), (E(!0), p(u, null, O(M(G), (e, n) => (E(), p("button", y({
			key: e.value,
			type: "button",
			ref_for: !0,
			ref: (e) => {
				e && (N.value[n] = e);
			},
			class: "segmented-tab",
			role: H.value ? "tab" : void 0,
			tabindex: M(te)(n)
		}, { ref_for: !0 }, {
			...Q(e.value) ? { "data-active": "" } : {},
			...H.value ? {
				"aria-selected": Q(e.value) ? "true" : "false",
				"aria-controls": e.controls || void 0
			} : { "aria-pressed": Q(e.value) ? "true" : "false" }
		}, {
			disabled: e.disabled,
			class: [e.disabled && "is-disabled"],
			onClick: (t) => M(X)(e.value, n)
		}), [k(t.$slots, "option", {
			option: e,
			active: Q(e.value)
		}, () => [h(j(e.label), 1)])], 16, z))), 128))], 46, R));
	}
});
//#endregion
export { B as t };
