import "./pager-dots.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./useLiquidFlex-TJZmRqyY.js";
import { t as n } from "./useResizeObserver-Bv3nN46q.js";
import { t as r } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { i, n as a, r as o } from "./tooltip-DVVfn1XJ.js";
import { s } from "./deck-DMvt_m0O.js";
import { n as c } from "./useLeadTrail-MxJrnB4R.js";
import { Fragment as l, computed as u, createBlock as d, createCommentVNode as f, createElementBlock as p, createElementVNode as m, createTextVNode as h, defineComponent as g, mergeModels as _, nextTick as v, normalizeClass as ee, normalizeStyle as y, onBeforeUnmount as b, onMounted as x, openBlock as S, ref as C, renderList as w, resolveDynamicComponent as T, toDisplayString as E, unref as D, useModel as te, watch as O, withCtx as k } from "vue";
import { TooltipProvider as ne } from "reka-ui";
//#region src/components/pager-dots/worm.ts
var A = 12, j = 28, M = 1.2;
function N(e, t) {
	let n = t, r = 3 * t, i = Math.abs(e) * .55;
	return i < n ? n : i > r ? r : i;
}
function re(e) {
	let { rootEl: r, wormLayerEl: i, bodyAEl: a, bodyBEl: o, neckEl: s, bedDotEls: l, shown: u, vertical: d, active: f } = e, p = {
		origin: 0,
		pitch: 28,
		dot: 12,
		maxStretch: M
	};
	function m() {
		let e = i.value, t = u.value;
		if (!e || t.length === 0) return;
		let n = l.get(t[0]);
		if (!n) return;
		let o = d.value, s = o ? e.offsetTop : e.offsetLeft, c = (e) => (o ? e.offsetTop + e.offsetHeight / 2 : e.offsetLeft + e.offsetWidth / 2) - s;
		p.origin = c(n);
		let f = t.length > 1 ? l.get(t[1]) : void 0;
		f && (p.pitch = c(f) - p.origin), p.pitch ||= 28;
		let m = a.value?.offsetWidth ?? 0;
		p.dot = m > 0 ? m : 12;
		let h = getComputedStyle(r.value ?? e), g = parseFloat(h.getPropertyValue("--pager-worm-max-stretch"));
		p.maxStretch = Number.isFinite(g) && g > 1 ? g : M;
	}
	let h = t({
		from: 0,
		to: 0,
		axis: "width",
		maxStretch: () => p.maxStretch
	});
	function g(e) {
		let t = u.value;
		if (t.length === 0) return null;
		let n = t.indexOf(e), r = n >= 0 ? n : t.reduce((n, r, i) => Math.abs(r - e) < Math.abs(t[n] - e) ? i : n, 0);
		return p.origin + r * p.pitch;
	}
	let _ = 0;
	function ee() {
		return N(_, p.pitch);
	}
	let y = !1;
	function b(e, t) {
		if (e !== y) {
			y = e;
			for (let n of t) n.style.willChange = e ? "transform" : "";
		}
	}
	function S(e) {
		let t = a.value, n = o.value, r = s.value, c = i.value;
		if (!t || !n || !r || !c) return;
		b(!e.settled, [
			t,
			n,
			r
		]);
		let l = d.value, u = p.dot, f = e.hi - e.lo, m = e.lo, g = e.hi;
		h.squish(p.pitch > 0 ? f / p.pitch : 0), c.style.setProperty("--stretch", h.stretch.value.toFixed(4)), t.style.translate = C(m, l), n.style.translate = C(g, l);
		let _ = u > 0 ? Math.max(f / u, 1e-4) : 1e-4;
		r.style.translate = C((m + g) / 2, l), r.style.scale = l ? `1 ${_.toFixed(4)}` : `${_.toFixed(4)} 1`, r.style.opacity = f > .5 ? "1" : "0";
	}
	function C(e, t) {
		return t ? `0 ${e.toFixed(2)}px` : `${e.toFixed(2)}px 0`;
	}
	let w = c({
		ceil: ee,
		onFrame: S
	});
	function T() {
		m();
		let e = g(f.value);
		e != null && (_ = 0, w.seat(e));
	}
	function E() {
		let e = g(f.value);
		e != null && (_ = e - w.lead.value, w.drive(e));
	}
	O(f, () => {
		v(E);
	}), O(() => u.value.length, () => {
		v(T);
	}), O(u, () => {
		v(() => {
			m(), E();
		});
	}), n(r, () => {
		v(T);
	}), x(() => {
		v(T);
	});
}
//#endregion
//#region src/components/pager-dots/PagerDots.vue?vue&type=script&setup=true&lang.ts
var ie = [
	"role",
	"aria-label",
	"aria-orientation",
	"data-orientation"
], ae = {
	class: "pager-bed-layer",
	"aria-hidden": "true"
}, oe = [
	"data-active",
	"data-hover",
	"data-press",
	"data-edge"
], se = [
	"role",
	"aria-selected",
	"aria-controls",
	"aria-current",
	"aria-label",
	"tabindex",
	"data-active",
	"data-edge",
	"onClick",
	"onPointerenter",
	"onPointerleave",
	"onPointerdown"
], ce = {
	key: 0,
	class: "sr-only",
	role: "status",
	"aria-live": "polite",
	"aria-atomic": "true"
}, le = 500, ue = 10, P = /*#__PURE__*/ r(/* @__PURE__ */ g({
	__name: "PagerDots",
	props: /*@__PURE__*/ _({
		count: {},
		orientation: { default: "horizontal" },
		windowFit: {},
		ring: {
			type: Boolean,
			default: !0
		},
		pattern: { default: "group" },
		panelIds: {},
		slideLabel: {},
		announce: {
			type: Boolean,
			default: !0
		},
		ariaLabel: { default: "Pager" },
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
	emits: /*@__PURE__*/ _(["select"], ["update:active"]),
	setup(t, { emit: n }) {
		let r = t, c = n, g = te(t, "active"), _ = u(() => Number.isFinite(r.count) ? Math.max(0, Math.trunc(r.count)) : 0), x = u(() => _.value === 0 ? 0 : Math.min(_.value - 1, Math.max(0, Math.round(g.value || 0))));
		O([_, g], ([, e]) => {
			e !== x.value && (g.value = x.value);
		}, { immediate: !0 });
		let A = C(null), j = C(null), M = C(null), N = C(null), P = C(null), F = /* @__PURE__ */ new Map();
		function de(e, t) {
			t ? F.set(e, t) : F.delete(e);
		}
		let I = /* @__PURE__ */ new Map();
		function fe(e, t) {
			t ? I.set(e, t) : I.delete(e);
		}
		let L = u(() => r.orientation === "vertical"), R = C(0), z = C("recentre"), B = u(() => r.windowFit && r.windowFit > 0 ? s(_.value, x.value, r.windowFit, {
			from: R.value,
			policy: z.value
		}) : {
			shown: Array.from({ length: _.value }, (e, t) => t),
			start: 0,
			clippedStart: !1,
			clippedEnd: !1
		}), V = u(() => B.value.shown);
		function pe(e) {
			return Math.abs(e - x.value);
		}
		function me(e) {
			if (!e) return;
			let t = I.get(V.value[0]), n = I.get(V.value[1]);
			if (!t || !n) return;
			let r = e * (L.value ? n.offsetTop - t.offsetTop : n.offsetLeft - t.offsetLeft);
			for (let e of I.values()) {
				let [t = "0", n = "0"] = (getComputedStyle(e).translate || "0").split(" "), i = parseFloat(L.value ? n : t) || 0;
				e.toggleAttribute("data-retarget", i !== 0), e.dataset.flip = "", e.style.setProperty("--pip-flip", `${(r + i).toFixed(2)}px`);
			}
			requestAnimationFrame(() => {
				for (let e of I.values()) delete e.dataset.flip, e.style.setProperty("--pip-flip", "0px");
			});
		}
		O(() => B.value.start, (e, t) => {
			R.value = e, z.value = "recentre", v(() => me(e - (t ?? e)));
		}), re({
			rootEl: A,
			wormLayerEl: j,
			bodyAEl: M,
			bodyBEl: N,
			neckEl: P,
			bedDotEls: I,
			shown: V,
			vertical: L,
			active: x
		}), O(V, (e) => {
			let t = A.value;
			if (!t || !t.contains(document.activeElement)) return;
			let n = document.activeElement;
			e.some((e) => F.get(e) === n) || v(() => F.get(x.value)?.focus());
		});
		function H(e, t = "recentre") {
			z.value = t, g.value = e, c("select", e);
		}
		function he(e, t) {
			let n = J && t.detail > 0;
			J = !1, !n && H(e, "nudge");
		}
		let U = (e, { slots: t }) => t.default?.();
		U.inheritAttrs = !1;
		let W = u(() => typeof r.slideLabel == "function");
		function ge(e) {
			return W.value ? `${r.slideLabel(e)}, ${e + 1} of ${_.value}` : `Go to slide ${e + 1}`;
		}
		let G = C(null), K = null, q = null, J = !1;
		function _e(e, t) {
			t ? G.value = e : G.value === e && (G.value = null);
		}
		function Y() {
			K && clearTimeout(K), K = null, q = null;
		}
		function ve(e, t) {
			Q.value = e, J = !1, Y(), !(!W.value || t.pointerType === "mouse") && (q = {
				x: t.clientX,
				y: t.clientY
			}, K = setTimeout(() => {
				K = null, J = !0, G.value = e;
			}, le));
		}
		function ye(e) {
			q && Math.hypot(e.clientX - q.x, e.clientY - q.y) > ue && Y();
		}
		function X(e) {
			xe(), Y(), J && (G.value = null), e.type === "pointercancel" && (J = !1);
		}
		function be(e) {
			J && e.preventDefault();
		}
		b(Y);
		let Z = C(null), Q = C(null);
		function xe() {
			Q.value = null;
		}
		let Se = u(() => {
			let e = V.value;
			return e.length === 0 ? -1 : e.includes(x.value) ? x.value : e[0];
		});
		function Ce(e) {
			return e === Se.value ? 0 : -1;
		}
		function $(e) {
			H(e), v(() => F.get(e)?.focus());
		}
		function we(e, t) {
			let n = _.value;
			if (n !== 0) for (let r = 1; r <= n; r++) {
				let i = (e + t * r + n * r) % n;
				if (!F.get(i)?.disabled) {
					$(i);
					return;
				}
			}
		}
		function Te(e) {
			let t = _.value;
			if (t === 0) return;
			let n = e === "first" ? Array.from({ length: t }, (e, t) => t) : Array.from({ length: t }, (e, n) => t - 1 - n);
			for (let e of n) if (!F.get(e)?.disabled) {
				$(e);
				return;
			}
		}
		function Ee(e) {
			return !!e?.closest?.("input, textarea, select, [contenteditable]");
		}
		function De(e) {
			if (Ee(e.target)) return;
			let t = x.value, n = L.value ? "ArrowDown" : "ArrowRight", r = L.value ? "ArrowUp" : "ArrowLeft", i = !0;
			switch (e.key) {
				case n:
				case "PageDown":
					we(t, 1);
					break;
				case r:
				case "PageUp":
					we(t, -1);
					break;
				case "Home":
					Te("first");
					break;
				case "End":
					Te("last");
					break;
				default:
					if (e.key >= "1" && e.key <= "9") {
						let t = parseInt(e.key, 10) - 1;
						t < _.value ? $(t) : i = !1;
					} else i = !1;
					break;
			}
			i && e.preventDefault();
		}
		let Oe = u(() => {
			let e = `Slide ${x.value + 1} of ${_.value}`, t = r.slideLabel?.(x.value);
			return t ? `${e}: ${t}` : e;
		});
		return (n, s) => (S(), p("div", {
			ref_key: "rootEl",
			ref: A,
			"data-slot": "pager-dots",
			role: t.pattern === "group" ? "group" : "tablist",
			"aria-label": t.ariaLabel,
			"aria-orientation": t.pattern === "group" ? void 0 : t.orientation,
			"data-orientation": t.orientation,
			onKeydown: De,
			class: ee(D(e)("pager-dots inline-flex items-center justify-center", t.ring && "glass-pager-ring", t.orientation === "vertical" && "flex-col", r.class))
		}, [
			m("div", ae, [(S(!0), p(l, null, w(V.value, (e) => (S(), p("span", {
				key: e,
				ref_for: !0,
				ref: (t) => fe(e, t),
				class: "goo-dot",
				style: y({ "--pip-rank": pe(e) }),
				"data-active": e === x.value ? "" : void 0,
				"data-hover": e === Z.value ? "" : void 0,
				"data-press": e === Q.value ? "" : void 0,
				"data-edge": e === V.value[0] && B.value.clippedStart || e === V.value[V.value.length - 1] && B.value.clippedEnd ? "" : void 0
			}, null, 12, oe))), 128))]),
			m("div", {
				ref_key: "wormLayerEl",
				ref: j,
				class: "pager-worm-layer",
				"aria-hidden": "true"
			}, [
				m("span", {
					ref_key: "bodyAEl",
					ref: M,
					class: "goo-body"
				}, null, 512),
				m("span", {
					ref_key: "neckEl",
					ref: P,
					class: "goo-neck"
				}, null, 512),
				m("span", {
					ref_key: "bodyBEl",
					ref: N,
					class: "goo-body"
				}, null, 512)
			], 512),
			(S(), d(T(W.value ? D(ne) : U), { "ignore-non-keyboard-focus": "" }, {
				default: k(() => [(S(!0), p(l, null, w(V.value, (e, n) => (S(), d(T(W.value ? D(i) : U), {
					key: e,
					open: G.value === e,
					"onUpdate:open": (t) => _e(e, t)
				}, {
					default: k(() => [(S(), d(T(W.value ? D(a) : U), { "as-child": "" }, {
						default: k(() => [m("button", {
							ref_for: !0,
							ref: (t) => de(e, t),
							type: "button",
							role: t.pattern === "group" ? void 0 : "tab",
							"aria-selected": t.pattern === "group" ? void 0 : e === x.value,
							"aria-controls": t.pattern === "group" ? void 0 : t.panelIds?.[e] || void 0,
							"aria-current": t.pattern === "group" && e === x.value ? "true" : void 0,
							"aria-label": ge(e),
							tabindex: Ce(e),
							"data-active": e === x.value ? "" : void 0,
							"data-edge": n === 0 && B.value.clippedStart || n === V.value.length - 1 && B.value.clippedEnd ? "" : void 0,
							"data-slot": "pager-dot",
							class: "pager-dot focus-ring",
							onClick: (t) => he(e, t),
							onPointerenter: (t) => Z.value = e,
							onPointerleave: (t) => Z.value === e && (Z.value = null),
							onPointerdown: (t) => ve(e, t),
							onPointermove: ye,
							onPointerup: X,
							onPointercancel: X,
							onContextmenu: be
						}, null, 40, se)]),
						_: 2
					}, 1024)), W.value ? (S(), d(D(o), {
						key: 0,
						side: L.value ? "left" : "top"
					}, {
						default: k(() => [h(E(t.slideLabel(e)), 1)]),
						_: 2
					}, 1032, ["side"])) : f("", !0)]),
					_: 2
				}, 1064, ["open", "onUpdate:open"]))), 128))]),
				_: 1
			})),
			t.announce ? (S(), p("span", ce, E(Oe.value), 1)) : f("", !0)
		], 42, ie));
	}
}), [["__scopeId", "data-v-90f49ff4"]]);
//#endregion
export { A as DEFAULT_DOT_PX, M as DEFAULT_MAX_STRETCH, j as DEFAULT_PITCH_PX, P as PagerDots, N as elongationCeil };
