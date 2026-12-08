import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./button-ufLT_awK.js";
import { h as n, i as r, y as i } from "./deck-DMvt_m0O.js";
import { t as a } from "./useLeadTrail-MxJrnB4R.js";
import { computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createVNode as d, defineComponent as f, inject as p, mergeModels as m, normalizeClass as h, onBeforeUnmount as g, onMounted as _, openBlock as v, provide as y, ref as b, renderSlot as x, resolveDynamicComponent as S, toDisplayString as C, unref as w, useModel as T, watch as E, withCtx as D } from "vue";
import { ChevronDown as O, ChevronLeft as k, ChevronRight as A, ChevronUp as j } from "@lucide/vue";
import "./components/carousel/styles.css";
//#region src/components/carousel/useCarousel.ts
var M = Symbol("glass-carousel");
function N(e, t, r) {
	let a = b(0), o = b(null), s = i(a, {
		initial: r.value,
		axis: () => e.orientation ?? "horizontal",
		onChange: (e, n) => {
			r.value = e, t("change", e, n);
		}
	});
	E(r, (e) => s.go(e)), E(a, () => s.go(r.value), {
		once: !0,
		flush: "sync"
	}), n({
		strip: o,
		deck: s
	});
	let c = {
		deck: s,
		viewport: o,
		setCount: (e) => {
			a.value = e;
		},
		get orientation() {
			return e.orientation ?? "horizontal";
		},
		get projection() {
			return e.projection ?? "none";
		},
		get pattern() {
			return e.pattern ?? "group";
		},
		get panelIds() {
			return e.panelIds;
		}
	};
	return y(M, c), c;
}
function P() {
	let e = p(M, null);
	if (!e) throw Error("useCarousel must be used within a <Carousel />");
	return e;
}
//#endregion
//#region src/components/carousel/Carousel.vue?vue&type=script&setup=true&lang.ts
var F = [
	"data-orientation",
	"role",
	"aria-roledescription",
	"aria-label"
], I = /* @__PURE__ */ f({
	__name: "Carousel",
	props: /*@__PURE__*/ m({
		ariaLabel: {},
		orientation: { default: "horizontal" },
		projection: { default: "none" },
		pattern: { default: "group" },
		panelIds: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		active: { default: 0 },
		activeModifiers: {}
	}),
	emits: /*@__PURE__*/ m(["change"], ["update:active"]),
	setup(t, { expose: n, emit: r }) {
		let i = t, a = N(i, r, T(t, "active")), s = o(() => i.ariaLabel?.trim() || void 0);
		return n({ deck: a.deck }), (n, r) => (v(), l("div", {
			"data-slot": "carousel",
			"data-orientation": t.orientation,
			class: h(w(e)("relative", i.class)),
			role: s.value ? "region" : void 0,
			"aria-roledescription": s.value ? "carousel" : void 0,
			"aria-label": s.value
		}, [x(n.$slots, "default", {
			deck: w(a).deck,
			index: w(a).deck.index.value,
			canNext: w(a).deck.canNext.value,
			canPrev: w(a).deck.canPrev.value,
			orientation: t.orientation
		})], 10, F));
	}
}), L = ["data-orientation", "data-projection"], R = /* @__PURE__ */ f({
	__name: "CarouselContent",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t, { viewport: r, setCount: i, orientation: a, projection: o } = P(), s = null;
		function c() {
			let e = r.value;
			return e ? Array.from(e.children) : [];
		}
		function u() {
			i(c().length);
		}
		return _(() => {
			u();
			let e = r.value;
			e && typeof MutationObserver < "u" && (s = new MutationObserver(u), s.observe(e, { childList: !0 }));
		}), g(() => {
			s?.disconnect(), s = null;
		}), (t, i) => (v(), l("div", {
			ref_key: "viewport",
			ref: r,
			"data-slot": "carousel-content",
			"data-orientation": w(a),
			"data-projection": w(o),
			class: h(w(e)("carousel-strip", n.class))
		}, [x(t.$slots, "default")], 10, L));
	}
}), z = [
	"id",
	"data-state",
	"data-orientation",
	"role",
	"aria-roledescription",
	"aria-label",
	"aria-hidden",
	"inert",
	"tabindex"
], B = { class: "carousel-item-content" }, V = /* @__PURE__ */ f({
	__name: "CarouselItem",
	props: {
		index: {},
		label: {},
		id: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let n = t, { deck: i, orientation: a, pattern: s } = P(), c = o(() => i.stateFor(n.index)), d = o(() => c.value === "active"), f = o(() => s === "tabs" && !!n.id);
		return r({
			index: o(() => n.index),
			total: o(() => i.total.value),
			active: d
		}), (r, i) => (v(), l("div", {
			id: t.id,
			"data-slot": "carousel-item",
			"data-state": c.value,
			"data-orientation": w(a),
			role: f.value ? "tabpanel" : "group",
			"aria-roledescription": f.value ? void 0 : "slide",
			"aria-label": t.label,
			"aria-hidden": d.value ? void 0 : "true",
			inert: !d.value || void 0,
			tabindex: f.value && d.value ? 0 : void 0,
			class: h(w(e)("carousel-item", n.class))
		}, [u("div", B, [x(r.$slots, "default", {
			index: t.index,
			active: d.value
		})])], 10, z));
	}
}), H = {
	key: 0,
	"data-slot": "carousel-pager-counter",
	role: "status",
	"aria-live": "polite",
	class: "glass-pager-ring text-mono-caption tabular-nums"
}, U = /* @__PURE__ */ f({
	__name: "CarouselPager",
	props: {
		showCounter: {
			type: Boolean,
			default: !0
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(n) {
		let r = n, { deck: i, orientation: a } = P(), u = o(() => a === "vertical" ? j : k), f = o(() => a === "vertical" ? O : A);
		return (o, p) => (v(), l("div", {
			"data-slot": "carousel-pager",
			class: h(w(e)("inline-flex items-center gap-2", w(a) === "vertical" && "flex-col", r.class))
		}, [
			d(w(t), {
				emphasis: "quiet",
				iconOnly: "",
				disabled: !w(i).canPrev.value,
				"aria-label": w(a) === "vertical" ? "Previous slide (up)" : "Previous slide",
				"data-slot": "carousel-pager-prev",
				onClick: p[0] ||= (e) => w(i).prev()
			}, {
				default: D(() => [(v(), s(S(u.value), {
					class: "size-4",
					"aria-hidden": "true"
				}))]),
				_: 1
			}, 8, ["disabled", "aria-label"]),
			n.showCounter && w(i).total.value > 0 ? (v(), l("span", H, C(w(i).index.value + 1) + " / " + C(w(i).total.value), 1)) : c("", !0),
			d(w(t), {
				emphasis: "quiet",
				iconOnly: "",
				disabled: !w(i).canNext.value,
				"aria-label": w(a) === "vertical" ? "Next slide (down)" : "Next slide",
				"data-slot": "carousel-pager-next",
				onClick: p[1] ||= (e) => w(i).next()
			}, {
				default: D(() => [(v(), s(S(f.value), {
					class: "size-4",
					"aria-hidden": "true"
				}))]),
				_: 1
			}, 8, ["disabled", "aria-label"])
		], 2));
	}
}), W = .035, G = .06, K = .08;
function q(e, t) {
	let n = Math.abs(e - t);
	return n < 0 ? 0 : n > 1 ? 1 : n;
}
function J(e) {
	return 1 - W * e;
}
function Y(e, t = G, n = K) {
	return a(e, t, n);
}
//#endregion
export { I as Carousel, R as CarouselContent, V as CarouselItem, U as CarouselPager, K as MEMBER_LAG_CEIL, G as MEMBER_LAG_TAU_S, W as MEMBER_SCALE_DROP, q as memberDistance, Y as memberLag, J as memberScale, P as useCarousel, N as useProvideCarousel };
