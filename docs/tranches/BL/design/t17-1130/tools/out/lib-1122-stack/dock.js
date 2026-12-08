import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./motionTempo-BKtIIfEW.js";
import { i as n, n as r, t as i } from "./exitClock-CuEbxsmP.js";
import { t as a } from "./useLiquidPress-DimnSaeH.js";
import { n as o, t as s } from "./useReducedMotion-vCXA_vyM.js";
import { n as c, t as l } from "./createContext-BhkE9mLH.js";
import { a as u, c as d, i as f, l as p, o as m, r as h, s as g } from "./constants-GpmcAEa5.js";
import { a as _, i as v, n as y, o as b, r as x, s as S } from "./participation-DihEvLKo.js";
import { t as C } from "./useResizeObserver-Bv3nN46q.js";
import { n as w } from "./useResolveTokenColor-B2FfJnd9.js";
import { t as T } from "./useMotionAxis-D-rtIhca.js";
import { t as E } from "./useIntersectionPause-CzKR3EyP.js";
import { n as D, t as O } from "./focus-CIrBO1E0.js";
import { t as k } from "./useSelectionGroup-B-pRJPrn.js";
import { t as A } from "./fieldPaint-Ci77oajZ.js";
import { t as j } from "./useDragMorph-CQ90qYpR.js";
import { n as M } from "./useDockCtaReceive-Dhcllakd.js";
import { t as N } from "./useScrollChrome-CM3eUjbr.js";
import { t as P } from "./ownAnimation-BgLR5tO-.js";
import { Fragment as F, computed as I, createBlock as L, createCommentVNode as R, createElementBlock as z, createElementVNode as B, createVNode as V, defineComponent as H, mergeModels as U, mergeProps as ee, nextTick as te, normalizeClass as W, normalizeStyle as G, onBeforeUnmount as ne, onMounted as re, onScopeDispose as ie, onUnmounted as ae, openBlock as K, readonly as q, ref as J, renderList as oe, renderSlot as Y, resolveDynamicComponent as se, toDisplayString as ce, unref as X, useId as le, useModel as ue, useSlots as de, useTemplateRef as fe, watch as Z, withCtx as pe } from "vue";
import { Primitive as me } from "reka-ui";
import { SpringProgress as he } from "@mkbabb/keyframes.js";
import { Pause as ge, Play as _e } from "@lucide/vue";
import { useMediaQuery as ve } from "@vueuse/core";
//#region src/components/_shared/overlay/isTeleportedTarget.ts
function ye(e, t) {
	let n = Q(e);
	return n ? !t || n.getAttribute("data-glass-dock-owner") === t : !1;
}
function Q(e) {
	if (typeof Event < "u" && e instanceof Event) {
		for (let t of e.composedPath()) if (t instanceof Element && t.hasAttribute("data-glass-dock-portal")) return t;
		return null;
	}
	return e instanceof Element ? e.closest("[data-glass-dock-portal]") : null;
}
//#endregion
//#region src/composables/glass/backdropSampleMath.ts
function $(e) {
	let t = e / 255;
	return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}
function be(e, t, n) {
	return .2126 * $(e) + .7152 * $(t) + .0722 * $(n);
}
function xe(e, t, n, r, i) {
	return [
		e * r + i[0] * (1 - r),
		t * r + i[1] * (1 - r),
		n * r + i[2] * (1 - r)
	];
}
function Se(e) {
	let t = e.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/i);
	return t ? [
		Number(t[1]),
		Number(t[2]),
		Number(t[3]),
		t[4] === void 0 ? 1 : Number(t[4])
	] : null;
}
function Ce(e) {
	return typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement;
}
var we = "[data-glass-field-canvas] canvas, canvas[data-glass-field-canvas]";
function Te(e) {
	if (!e) {
		if (typeof document < "u") {
			let e = document.querySelector(we);
			if (Ce(e)) return e;
		}
		return null;
	}
	if (Ce(e)) return e;
	if (typeof e == "function") {
		let t = e();
		return Ce(t) ? t : null;
	}
	if (typeof e == "string" && typeof document < "u") {
		let t = document.querySelector(e);
		return Ce(t) ? t : null;
	}
	return null;
}
function Ee(e, t) {
	let n = Se(e);
	if (n) return n;
	if (!t) return null;
	try {
		t.clearRect(0, 0, 1, 1), t.fillStyle = "rgba(0,0,0,0)", t.fillStyle = e, t.fillRect(0, 0, 1, 1);
		let n = t.getImageData(0, 0, 1, 1).data;
		return [
			n[0],
			n[1],
			n[2],
			n[3] / 255
		];
	} catch {
		return null;
	}
}
function De(e, t, n, r) {
	if (!t || t.width === 0 || t.height === 0 || !n) return null;
	let i = e.getBoundingClientRect(), a = t.getBoundingClientRect();
	if (a.width === 0 || a.height === 0) return null;
	let o = t.width / a.width, s = t.height / a.height, c = Math.max(0, (i.left - a.left) * o), l = Math.max(0, (i.top - a.top) * s), u = Math.min(t.width - c, Math.max(1, i.width * o)), d = Math.min(t.height - l, Math.max(1, i.height * s));
	if (u <= 0 || d <= 0) return null;
	try {
		n.clearRect(0, 0, 32, 32), n.drawImage(t, c, l, u, d, 0, 0, 32, 32);
		let e = n.getImageData(0, 0, 32, 32).data, i = 0, a = 0, o = 0;
		for (let t = 0; t < e.length; t += 4) {
			let n = e[t + 3] / 255, [s, c, l] = xe(e[t], e[t + 1], e[t + 2], n, r);
			i += be(s, c, l), a += n, o++;
		}
		return o === 0 || a / o < .02 ? null : { luma: i / o };
	} catch {
		return null;
	}
}
function Oe(e, t) {
	let n = e.getBoundingClientRect(), r = n.left + n.width / 2, i = n.top + n.height / 2, a = document.elementsFromPoint(r, i);
	for (let n of a) {
		if (!(n instanceof HTMLElement) || n === e || e.contains(n)) continue;
		let r = getComputedStyle(n).backgroundColor, i = Ee(w(r, e), t);
		if (i && !(i[3] < .5)) return i;
	}
	return Ee(w(getComputedStyle(document.body).backgroundColor, e), t);
}
var ke = [
	255,
	255,
	255
];
function Ae(e, t) {
	let n = Oe(e, t);
	return n && n[3] >= .5 ? [
		n[0],
		n[1],
		n[2]
	] : [...ke];
}
function je(e, t) {
	let n = Oe(e, t);
	return n ? Me(n) : null;
}
function Me(e) {
	return { luma: be(e[0], e[1], e[2]) };
}
//#endregion
//#region src/composables/glass/useGlassBackdropLuminance.ts
var Ne = /* @__PURE__ */ new Map(), Pe = 0;
function Fe() {
	Pe = 0;
	let e = [...Ne.values()];
	Ne.clear();
	let t = e.map((e) => e());
	for (let e of t) e?.();
}
function Ie(e, t) {
	if (typeof requestAnimationFrame != "function") {
		t()?.();
		return;
	}
	Ne.set(e, t), Pe ||= requestAnimationFrame(Fe);
}
function Le(e) {
	Ne.delete(e);
}
var Re = "data-glass-backdrop-shared";
function ze(e, t = {}) {
	let { lightThreshold: n = .6, minSampleIntervalMs: r = 250, writeBucket: i = !0 } = t, a = Math.max(250, r), s = t.shared === !0;
	function c(e) {
		return !s && e.closest(`[${Re}]`) !== null;
	}
	let l = J(null), u = J(null), d = J({
		state: "pending",
		mode: t.live === !0 ? "live" : "static",
		source: t.live === !0 ? "canvas" : "elements"
	});
	if (typeof window > "u") return {
		luma: q(l),
		bucket: q(u),
		sample: q(d),
		sampleNow: () => {},
		dispose: () => {}
	};
	let f = o(), p = null, m = null;
	function h() {
		return p || (p = document.createElement("canvas"), p.width = 32, p.height = 32), m ||= p.getContext("2d", { willReadFrequently: !0 }), m;
	}
	function g() {
		return t.live === void 0 ? e.value?.dataset.glassSample === "live" || t.backgroundCanvas != null || Te(void 0) !== null : t.live;
	}
	function _(e) {
		let t = e.getBoundingClientRect();
		return {
			x: t.x,
			y: t.y,
			width: t.width,
			height: t.height
		};
	}
	function v(e, t, r, a, o) {
		let s = e.luma;
		l.value = s;
		let c = s >= n ? "light" : "dark";
		u.value = c, d.value = {
			state: "sampled",
			mode: r,
			source: r === "live" ? "canvas" : "elements",
			luma: s,
			sampledAt: a,
			targetRect: o
		}, t.style.setProperty("--glass-backdrop-luma", s.toFixed(3)), t.setAttribute("data-backdrop-sampled", ""), t.setAttribute("data-backdrop-sample-state", "sampled"), t.setAttribute("data-backdrop-sample-source", r === "live" ? "canvas" : "elements"), t.removeAttribute("data-backdrop-sample-reason"), t.style.setProperty("--glass-backdrop-sampled", "1"), i && t.style.setProperty("--glass-backdrop", c);
	}
	function y(e, t, n, r, a) {
		l.value = null, u.value = null, d.value = {
			state: "unavailable",
			mode: t,
			source: t === "live" ? "canvas" : "elements",
			reason: n,
			sampledAt: r,
			targetRect: a
		}, e.style.removeProperty("--glass-backdrop-luma"), e.style.removeProperty("--glass-backdrop-sampled"), i && e.style.removeProperty("--glass-backdrop"), e.removeAttribute("data-backdrop-sampled"), e.setAttribute("data-backdrop-sample-state", "unavailable"), e.setAttribute("data-backdrop-sample-source", t === "live" ? "canvas" : "elements"), e.setAttribute("data-backdrop-sample-reason", n);
	}
	let b = 0;
	function x() {
		let n = e.value;
		if (!n || c(n)) return null;
		let r = h(), i = g() ? "live" : "static", a = i === "live" ? Te(t.backgroundCanvas) : null, o = i === "live" ? De(n, a, r, Ae(n, r)) : je(n, r), s = _(n);
		return () => {
			let e = Date.now();
			o ? v(o, n, i, e, s) : y(n, i, i === "live" && !a ? "source-unavailable" : "sample-unavailable", e, s), b = typeof performance < "u" ? performance.now() : e;
		};
	}
	function S() {
		x()?.();
	}
	function w() {
		Ie(T, x);
	}
	let T = {}, D = !1, O = !1, k = null;
	function j() {
		k !== null && clearTimeout(k), k = null;
	}
	function M() {
		if (!D || O || k !== null) return;
		let e = performance.now(), t = Math.max(0, b + a - e);
		k = setTimeout(() => {
			k = null, D && !O && S();
		}, t);
	}
	function N(e) {
		!D || k !== null || e.target === Te(t.backgroundCanvas) && M();
	}
	function P(e) {
		if (!D || k !== null) return;
		let n = Te(t.backgroundCanvas), r = e.target;
		n && r instanceof Node && r.contains(n) && M();
	}
	let F = null, I = null;
	function L() {
		D || (D = !0, document.addEventListener(A, N, !0), document.addEventListener("scroll", M, {
			capture: !0,
			passive: !0
		}), document.addEventListener("transitionend", P, !0), document.addEventListener("animationend", P, !0), typeof MutationObserver < "u" && (F = new MutationObserver(M), F.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: [
				"class",
				"data-theme",
				"data-color-scheme"
			]
		})), typeof matchMedia == "function" && (I = matchMedia("(prefers-color-scheme: dark)"), I.addEventListener("change", M)));
	}
	function R() {
		D && (D = !1, j(), document.removeEventListener(A, N, !0), document.removeEventListener("scroll", M, !0), document.removeEventListener("transitionend", P, !0), document.removeEventListener("animationend", P, !0), F?.disconnect(), F = null, I?.removeEventListener("change", M), I = null);
	}
	let z = E(() => e.value, {
		pause: () => {
			O = !0, j();
		},
		resume: () => {
			O = !1, M();
		}
	}, { rootMargin: "200px" }), B = C(e, () => w());
	function V() {
		let t = e.value;
		if (t && c(t)) {
			R();
			return;
		}
		f.value ? (R(), w()) : g() && L();
	}
	let H = Z(f, V, { flush: "sync" }), U = Z(() => e.value, (e) => {
		if (e) {
			if (s) e.setAttribute(Re, "");
			else if (c(e)) return;
			w(), V();
		}
	}, {
		immediate: !0,
		flush: "post"
	});
	function ee() {
		Le(T), U(), H(), R(), z.dispose(), B.stop(), p = null, m = null;
	}
	return ie(ee), {
		luma: q(l),
		bucket: q(u),
		sample: q(d),
		sampleNow: S,
		dispose: ee
	};
}
//#endregion
//#region src/components/dock/composables/useDockState.ts
var Be = NaN, Ve = NaN, He = 0, Ue = !1, We = !1, Ge = null, Ke = null, qe = !1, Je = null;
function Ye() {
	Be = NaN, Ve = NaN;
}
function Xe(e) {
	let t = e.composedPath()[0];
	return t instanceof Element ? t : null;
}
function Ze(e) {
	qe = !0, e.focus({ preventScroll: !0 }), qe = !1;
}
var Qe = () => qe, $e = [
	["pointermove", (e) => {
		let t = e;
		t.pointerType !== "touch" && (Be = t.screenX, Ve = t.screenY);
	}],
	["pointerover", (e) => {
		Xe(e)?.matches("iframe, object, embed") && Ye();
	}],
	["pointerdown", (e) => {
		let t = e;
		Ue = !1, Ke = null, t.pointerType !== "touch" && (Be = t.screenX, Ve = t.screenY), Xe(e)?.closest("select") && Ye();
	}],
	["keydown", (e) => {
		let t = e;
		t.key === "Shift" || t.key === "Control" || t.key === "Alt" || t.key === "Meta" || t.metaKey || t.ctrlKey || t.altKey || (Ue = !0, We = /^(Tab|Arrow\w+|Home|End)$/.test(t.key));
	}],
	["focusin", (e) => {
		let t = Xe(e);
		t !== Je && (Ke = Ue && !qe && (We || Ke && Ke === Ge) ? t : null), Je = null, Ge = t;
	}],
	["beforeinput", (e) => {
		Ue && (Ke = Xe(e));
	}],
	["pointerout", (e) => {
		e.relatedTarget || Ye();
	}],
	["contextmenu", Ye],
	["blur", (e) => {
		e.target instanceof Node || (Ye(), Je = D());
	}],
	["visibilitychange", () => {
		document.visibilityState === "hidden" && Ye();
	}]
];
function et() {
	if (typeof window > "u") return () => {};
	if (He++ === 0) for (let [e, t] of $e) window.addEventListener(e, t, {
		capture: !0,
		passive: !0
	});
	return () => {
		if (!(--He > 0)) {
			for (let [e, t] of $e) window.removeEventListener(e, t, { capture: !0 });
			Ye(), Ue = !1, We = !1, Ge = null, Ke = null, Je = null;
		}
	};
}
function tt(e) {
	let { collapseDelay: t, rootEl: n, alwaysExpanded: r = !1, expandOn: i = "hover", hoverIntent: a = 60, initialExpanded: o = !1, isTransitioning: s, dockId: c, onStateChange: l } = e, u = () => typeof r == "boolean" ? r : r.value, f = () => u(), p = () => (typeof i == "string" ? i : i.value) === "press", m = J(u() ? "pinned" : o ? "hover" : "collapsed"), h = I(() => m.value !== "collapsed"), g = I(() => m.value === "pinned"), _ = null, v = J(0), y = J(0), b = I(() => v.value > 0), x = I(() => y.value > 0), S = null, C = null, w = !1, T = typeof window < "u" && window.matchMedia?.("(pointer: coarse)").matches === !0, E = t ?? 6e3, O = !1, k = null, A = null;
	function j() {
		let e = performance.now();
		return A !== null && (k = (k ?? 0) + e - A), A = O || ke() ? e : null, A !== null && (k ??= 0), k;
	}
	function M() {
		if (t !== void 0 || p()) return null;
		let e = j();
		return e === null ? null : d(e);
	}
	let N = null, P = !1, F = NaN, L = NaN;
	function R(e, t) {
		P = !0, F = e, L = t;
	}
	function z() {
		P = !1, N &&= (clearTimeout(N), null);
	}
	let B = null, V = !1, H = !1, U = null, ee = null, te = !1, W = null, G = null, ne = !1, re = (e) => {
		let t = n.value, r = e instanceof Element ? e.closest(".dock-persistent") : null;
		return !!r && !!t?.contains(r);
	}, ie = (e) => e instanceof Element && !!e.closest(".dock-capsule");
	function K() {
		W &&= (clearTimeout(W), null), G = null, window.removeEventListener("pointermove", q, !0);
	}
	function q(e) {
		if (!G) return;
		let t = e.clientX - G.x, n = e.clientY - G.y;
		Math.hypot(t, n) > 10 && K();
	}
	let oe = null;
	function Y() {
		ne = !1, oe &&= (clearTimeout(oe), null), window.removeEventListener("click", ce, !0), window.removeEventListener("contextmenu", ce, !0), window.removeEventListener("pointerup", se, !0);
	}
	function se() {
		oe ??= setTimeout(Y, 500);
	}
	function ce(e) {
		ne && (e.preventDefault(), e.stopPropagation(), e.type === "click" && Y());
	}
	function X() {
		K(), !(f() || m.value !== "collapsed") && (ne = !0, window.addEventListener("click", ce, !0), window.addEventListener("contextmenu", ce, !0), window.addEventListener("pointerup", se, !0), $(), z(), m.value = "pinned", Q());
	}
	function le(e) {
		K(), G = {
			x: e.clientX,
			y: e.clientY
		}, window.addEventListener("pointermove", q, !0), W = setTimeout(X, 500);
	}
	let ue = () => B === "down" || B === "compat";
	function de() {
		if (!B) return;
		B = null, ee &&= (clearTimeout(ee), null);
		for (let [e, t] of me) window.removeEventListener(e, t, !0);
		K();
		let e = te ? null : U;
		U = null, e && !f() && m.value === "collapsed" && ($(), m.value = "hover", Q());
	}
	function fe() {
		ee ??= setTimeout(de, 0);
	}
	function pe() {
		U = null, de();
	}
	let me = [
		["click", () => de()],
		["pointercancel", () => de()],
		["dragstart", () => de()],
		["contextmenu", (e) => {
			W && (X(), ce(e)), de();
		}],
		["pointerup", (e) => {
			K(), B === "down" && (e.pointerType === "touch" ? B = "tap" : fe());
		}],
		["mousedown", () => {
			B === "tap" && (B = "compat");
		}],
		["mouseup", () => {
			B === "compat" && fe();
		}],
		["pointerdown", (e) => {
			(B === "tap" || e.isPrimary) && pe();
		}]
	];
	function he(e) {
		B && pe(), B = "down", e.pointerType !== "touch" && !p() && we(!1), _ && je();
		for (let [e, t] of me) window.addEventListener(e, t, !0);
		te = re(e.target) && !ie(e.target), te && N && z(), te && e.pointerType !== "mouse" && m.value === "collapsed" && le(e);
	}
	function ge(e) {
		T = e.pointerType === "touch", ne && Y(), _e(e) || (te = !1);
	}
	function _e(e) {
		let t = n.value;
		return !!t && e.composedPath().includes(t);
	}
	Z(n, (e, t, n) => {
		if (!e) return;
		e.addEventListener("pointerdown", he, !0), e.addEventListener("pointerenter", He), e.addEventListener("pointerleave", De), e.addEventListener("pointermove", We, { passive: !0 }), e.addEventListener("mouseover", ze), e.addEventListener("mousemove", ze), window.addEventListener("pointerdown", ge, !0);
		let r = et();
		n(() => {
			e.removeEventListener("pointerdown", he, !0), e.removeEventListener("pointerenter", He), e.removeEventListener("pointerleave", De), e.removeEventListener("pointermove", We), Te(), e.removeEventListener("mouseover", ze), e.removeEventListener("mousemove", ze), window.removeEventListener("pointerdown", ge, !0), r();
		});
	}, {
		immediate: !0,
		flush: "sync"
	});
	let ve = m.value;
	function Q() {
		u() && (m.value = "pinned"), m.value !== "collapsed" && (P = !1), m.value !== "collapsed" && (Pe = !1), ve === "collapsed" && m.value !== "collapsed" && (k = null, A = null, j());
		let e = ve !== "collapsed" && m.value === "collapsed";
		e && Oe(Ke) && (Ke = null), e && Te(), l && ve !== m.value && l(m.value, ve), ve = m.value;
	}
	function $() {
		_ &&= (clearTimeout(_), null);
	}
	function be() {
		C !== null && (cancelAnimationFrame(C), C = null);
	}
	function xe() {
		be(), S?.();
	}
	let Se = () => !p() && typeof matchMedia == "function" && matchMedia("(hover: hover)").matches && !!n.value?.matches(":hover");
	function Ce(e, t) {
		let r = n.value?.getBoundingClientRect();
		return !r || r.width <= 0 || r.height <= 0 ? !1 : e >= r.left && e <= r.right && t >= r.top && t <= r.bottom;
	}
	function we(e) {
		V || window.addEventListener("pointermove", Ee, !0), V = !0, e && (H = !0);
	}
	function Te() {
		V && (V = !1, H = !1, window.removeEventListener("pointermove", Ee, !0));
	}
	function Ee(e) {
		if (e.pointerType === "touch" || Ce(e.clientX, e.clientY)) return;
		let t = H;
		Te(), t && Je();
	}
	function De(e) {
		e.pointerType === "touch" || p() || (!Number.isNaN(Be) && e.screenX === Be && e.screenY === Ve && Ce(e.clientX, e.clientY) ? we(!0) : Te());
	}
	let Oe = (e) => !!e && (!!n.value?.contains(e) || ye(e, c)), ke = () => {
		let e = D();
		return !p() && e === Ke && Oe(e);
	}, Ae = () => !!c && !!globalThis.document?.querySelector(`[data-glass-dock-owner="${c}"]:not([data-reveal=tooltip])`);
	function je(e = M() ?? E) {
		f() || v.value > 0 || ($(), _ = setTimeout(() => {
			if (!Se()) {
				if (B === "down" || V || ke() || Ae()) return je();
				m.value = "collapsed", Q();
			}
		}, e));
	}
	function Me() {
		if (u()) {
			m.value = "pinned", Q();
			return;
		}
		w ||= (w = !0, $(), z(), m.value = "collapsed", Q(), !1);
	}
	function Ne() {
		if (u()) {
			m.value = "pinned", Q();
			return;
		}
		$(), z(), m.value = "hover", Q();
	}
	let Pe = !1, Fe = null;
	function Ie(e) {
		let t = n.value;
		if (!t || t.getAttribute("data-summary") === "empty") return !1;
		let r = t.classList.contains("vertical"), i = t.getBoundingClientRect(), a = r ? e.y : e.x, o = r ? i.top : i.left, s = r ? i.bottom : i.right;
		for (let e of t.querySelectorAll(".dock-persistent:not([inert])")) {
			let t = e.getBoundingClientRect(), n = r ? t.top : t.left, i = r ? t.bottom : t.right;
			if (i <= n) continue;
			let c = n - o <= s - i ? [o, i] : [n, s];
			if (a >= c[0] && a <= c[1]) return !0;
		}
		return !1;
	}
	function Le() {
		z(), N = setTimeout(() => {
			if (N = null, !(f() || te) && m.value === "collapsed") {
				if (ue()) {
					U ??= "hover";
					return;
				}
				m.value = "hover", Q();
			}
		}, typeof a == "number" ? a : a.value);
	}
	function Re() {
		if (!(!Pe || f() || p()) && m.value === "collapsed") {
			if (Fe && Ie(Fe)) {
				z(), U === "hover" && (U = null);
				return;
			}
			Fe && !B && n.value?.dataset.summary !== "empty" && (te = !1), N || Le();
		}
	}
	function ze(e) {
		Fe = {
			x: e.clientX,
			y: e.clientY
		}, Re();
	}
	function He(e) {
		e.pointerType !== "touch" && Te(), !(e.pointerType === "touch" || f() || p()) && m.value === "collapsed" && (z(), !Number.isNaN(Be) && (e.screenX !== Be || e.screenY !== Ve) ? Ge(e) : R(e.screenX, e.screenY));
	}
	function Ue() {
		O = !0, j(), !(f() || p()) && ($(), m.value === "collapsed" && !P && !Pe && R(NaN, NaN));
	}
	function We(e) {
		!P || e.pointerType === "touch" || e.screenX === F && e.screenY === L && !e.movementX && !e.movementY || Ge(e);
	}
	function Ge(e) {
		P = !1, !(f() || p() || m.value !== "collapsed") && (Fe = {
			x: e.clientX,
			y: e.clientY
		}, Pe = !0, Re());
	}
	function Je(e) {
		if (e && H || (Te(), Pe = !1, Fe = null, O = !1, j(), f() || p())) return;
		z(), U === "hover" && (U = null);
		let t = te;
		if (te = !1, m.value === "hover") {
			if (v.value > 0) return;
			if (e) {
				let t = n.value;
				if (t && e.relatedTarget instanceof Node && t.contains(e.relatedTarget)) return;
				if (ye(e.relatedTarget, c)) return je();
			}
			t ? Me() : je();
		}
	}
	function Ye() {
		if (j(), !(qe || f() || p()) && ((O || ke()) && $(), m.value === "collapsed")) {
			if (ue()) {
				U = "focus";
				return;
			}
			m.value = "hover", Q();
		}
	}
	function Xe(e) {
		if (f()) return;
		let t = e.currentTarget, n = !!e.relatedTarget && t.contains(e.relatedTarget) || ye(e.relatedTarget, c);
		if (n || j(), !n && U === "focus" && (U = null), p()) {
			if (!h.value || v.value > 0 || n || !e.relatedTarget) return;
			Me();
			return;
		}
		m.value === "hover" && (v.value > 0 || n || je());
	}
	function Ze() {
		f() || ($(), z(), m.value = "pinned", Q());
	}
	function Qe(e = "morph") {
		v.value++, e === "grasp" && y.value++, $();
	}
	function $e(e = "morph") {
		if (e === "grasp" && (y.value = Math.max(0, y.value - 1)), v.value = Math.max(0, v.value - 1), v.value === 0 && m.value === "hover") {
			$();
			let e = M();
			if (e !== null) {
				je(e);
				return;
			}
			_ = setTimeout(() => {
				v.value === 0 && m.value === "hover" && je();
			}, Math.min(E, 800));
		}
	}
	function tt(e) {
		f() || v.value > 0 || s?.value || !n.value || _e(e) || ye(e, c) || Me();
	}
	function nt() {
		!T && !p() || setTimeout(() => {
			let e = D();
			!h.value || !e?.matches("iframe, object, embed") || f() || v.value > 0 || s?.value || n.value?.contains(e) || ye(e, c) || Me();
		}, 0);
	}
	return Z(h, (e) => {
		if (e) {
			if (typeof document > "u") return;
			xe(), C = requestAnimationFrame(() => {
				C = null, h.value && (document.addEventListener("pointerdown", tt, !0), window.addEventListener("blur", nt), S = () => {
					document.removeEventListener("pointerdown", tt, !0), window.removeEventListener("blur", nt), S = null;
				});
			});
		} else xe();
	}, { immediate: !0 }), typeof r == "boolean" ? r && (m.value = "pinned", Q()) : Z(r, (e) => {
		if (e) {
			$(), m.value = "pinned", Q();
			return;
		}
		m.value = "collapsed", Q();
	}), m.value === "hover" && je(E), ae(() => {
		$(), z(), xe(), pe(), K(), Y();
	}), {
		state: m,
		expanded: h,
		isPinned: g,
		isHeld: b,
		graspHeld: x,
		onMouseEnter: Ue,
		onMouseLeave: Je,
		onFocusIn: Ye,
		onFocusOut: Xe,
		onClickCollapsed: Ze,
		keepOpen: Qe,
		release: $e,
		expand: Ne,
		collapse: Me
	};
}
//#endregion
//#region src/components/dock/composables/useDockSpring.ts
function nt() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function rt(e) {
	let n = null, r = 0, a = null, o = 0, s = () => n !== null && !n.settled, c = (e) => {
		r = 0, a?.(e);
	}, l = () => {
		r ||= requestAnimationFrame(c);
	};
	function u() {
		a = null, n &&= (n.dispose(), null);
	}
	function d() {
		r && cancelAnimationFrame(r), r = 0, u();
	}
	function f(r, c, f) {
		let p = s() ? n.velocity * (f.inheritVelocityScale ?? 1) : 0;
		s() || (o = performance.now()), u();
		let m = new he({
			response: e.response * t(),
			dampingFraction: e.dampingFraction,
			initial: r,
			respectReducedMotion: !0
		});
		n = m, m.reset(r, p), m.target = c;
		let h = () => (f.onFrame(m.value, m.velocity), n === m ? m.settled ? (f.onSettle?.(), n === m && d(), !1) : !0 : !1);
		if (nt() && m.snap(), m.settled) {
			h();
			return;
		}
		a = (e) => {
			n === m && (m.tickDt(i(e, o)), o = Math.max(e, o), h() && l());
		}, l();
	}
	function p(e) {
		s() && (n.target = e);
	}
	return {
		playTo: f,
		retarget: p,
		get live() {
			return s();
		},
		get velocity() {
			return s() ? n.velocity : 0;
		},
		dispose: d
	};
}
//#endregion
//#region src/components/dock/composables/useDockMorph.ts
function it(e) {
	let { rootEl: t, outerActiveLayer: n, geometry: r } = e, i = J(n.value), a = J(null), o = rt({
		response: m.response,
		dampingFraction: m.dampingFraction
	}), s = ve("(prefers-reduced-motion: reduce)");
	function c() {
		return t.value;
	}
	function l() {
		a.value = null;
		let t = c();
		t && (t.removeAttribute("data-morphing"), t.style.removeProperty("--dock-morph-t"), r.release()), e.onMorphActiveChange?.(!1), o.dispose();
	}
	Z(s, (e) => {
		e && c()?.hasAttribute("data-morphing") && l();
	});
	function u() {
		let t = c();
		if (!t) return;
		if (e.onMorphActiveChange?.(!0), s.value) {
			l(), r.fade();
			return;
		}
		t.setAttribute("data-morphing", "");
		let n = Number.parseFloat(t.style.getPropertyValue("--dock-morph-t")), i = o.live && !Number.isNaN(n), a = i ? 1 - n : 0;
		t.style.setProperty("--dock-morph-t", `${a}`), r.anchor(), o.playTo(a, 1, {
			inheritVelocityScale: i ? -1 : 1,
			onFrame: (e) => {
				c()?.style.setProperty("--dock-morph-t", `${e}`), e >= 1 && o.live && l();
			},
			onSettle: l
		});
	}
	let d = Z(n, (e, t) => {
		e !== t && (c() && r.first(), i.value = e, a.value = c() ? t : null);
	}), f = Z(n, (e, t) => {
		e === t || !c() || (r.measure(), u());
	}, { flush: "post" });
	return ae(() => {
		d(), f(), o.dispose();
	}), {
		outerCurrentLayer: q(i),
		outerLeavingLayer: q(a)
	};
}
//#endregion
//#region src/components/dock/composables/useDockRunMark.ts
var at = "dock-run-mark";
function ot(e) {
	return !e.classList.contains(at);
}
var st = "[aria-current]:not([aria-current=\"false\"])", ct = `[${u}]`, lt = `:scope > ${st}, ${ct}${st}, :scope ${ct} ${st}`;
function ut(e, t) {
	for (let n = e.parentElement; n && n !== t; n = n.parentElement) {
		let e = getComputedStyle(n);
		if (e.overflowX !== "visible" || e.overflowY !== "visible") return !0;
	}
	return !1;
}
function dt(e) {
	for (let t of e.querySelectorAll(lt)) if (t.getClientRects().length !== 0) return ut(t, e) ? null : t;
	return null;
}
var ft = (e) => {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) ? t : 0;
};
function pt(e, t) {
	let n = 0, r = 0;
	for (let i = t; i !== e;) {
		n += i.offsetLeft, r += i.offsetTop;
		let t = i.offsetParent;
		if (!t) break;
		t !== e && (n += t.clientLeft, r += t.clientTop), i = t;
	}
	return {
		left: n,
		top: r,
		width: t.offsetWidth,
		height: t.offsetHeight
	};
}
function mt(e, t, n) {
	let r = pt(e, t), i = getComputedStyle(t), a = i.backgroundClip, o = a === "border-box" ? 0 : 1, s = +(a === "content-box"), c = o * ft(i.borderLeftWidth) + s * ft(i.paddingLeft), l = o * ft(i.borderRightWidth) + s * ft(i.paddingRight), u = o * ft(i.borderTopWidth) + s * ft(i.paddingTop), d = o * ft(i.borderBottomWidth) + s * ft(i.paddingBottom), f = i.borderTopLeftRadius.endsWith("%") ? ft(i.borderTopLeftRadius) / 100 * r.width : ft(i.borderTopLeftRadius);
	return {
		x: n ? e.clientWidth - (r.left + r.width) + l : r.left + c,
		y: r.top + u,
		w: Math.max(0, r.width - c - l),
		h: Math.max(0, r.height - u - d),
		r: Math.max(0, f - Math.max(c, u))
	};
}
var ht = (e, t, n) => ({
	x: e.x + (t.x - e.x) * n,
	y: e.y + (t.y - e.y) * n,
	w: e.w + (t.w - e.w) * n,
	h: e.h + (t.h - e.h) * n,
	r: e.r + (t.r - e.r) * n
});
function gt({ runEl: e }) {
	let t = rt(m), n = J(!1), r = null, i = null, a = null;
	function o(e, t) {
		i = t, e.style.setProperty("--dock-run-mark-x", `${t.x}px`), e.style.setProperty("--dock-run-mark-y", `${t.y}px`), e.style.setProperty("--dock-run-mark-w", `${t.w}px`), e.style.setProperty("--dock-run-mark-h", `${t.h}px`), e.style.setProperty("--dock-run-mark-r", `${t.r}px`), n.value = !0;
	}
	function s(e) {
		t.dispose(), r = null, i = null, n.value = !1;
	}
	let c = (e, t) => mt(e, t, getComputedStyle(e).direction === "rtl");
	function l() {
		let n = e.value;
		if (!n) return;
		let l = dt(n);
		if (!l) {
			s(n);
			return;
		}
		if (l === r) {
			t.live || o(n, c(n, l));
			return;
		}
		let u = i;
		if (r = l, _(n), !u) {
			o(n, c(n, l));
			return;
		}
		a = u, t.playTo(0, 1, {
			inheritVelocityScale: 0,
			onFrame: (e) => {
				r && a && o(n, ht(a, c(n, r), e));
			},
			onSettle: () => {
				r && o(n, c(n, r));
			}
		});
	}
	let u = null, d = null, h = null, g = 0;
	function _(e) {
		if (h) {
			h.disconnect(), h.observe(e);
			for (let t of e.children) ot(t) && h.observe(t);
			r && h.observe(r);
		}
	}
	return re(() => {
		let n = e.value;
		if (!n) return;
		u = new MutationObserver((e) => {
			let t = e.some((e) => e.type === "childList" && e.target === n);
			t && _(n), (t || e.some((e) => e.type === "attributes")) && l();
		}), u.observe(n, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["aria-current"]
		});
		let r = n.closest(".glass-dock");
		if (r) {
			let e = p(r);
			d = new MutationObserver(() => {
				let n = p(r);
				n !== e && (e = n, t.live || l());
			}), d.observe(r, {
				attributes: !0,
				attributeFilter: f
			});
		}
		typeof ResizeObserver < "u" && (h = new ResizeObserver(() => {
			t.live || l();
		})), g = requestAnimationFrame(() => {
			g = 0, l();
		});
	}), ae(() => {
		cancelAnimationFrame(g), u?.disconnect(), d?.disconnect(), h?.disconnect(), t.dispose();
	}), { marked: q(n) };
}
//#endregion
//#region src/components/dock/composables/dockMorphMeasure.ts
function _t(e, t) {
	let n = getComputedStyle(e), r = t === "vertical", i = Number.parseFloat(r ? n.height : n.width);
	if (!Number.isFinite(i)) return r ? e.offsetHeight : e.offsetWidth;
	if (n.boxSizing === "border-box") return i;
	let a = (e) => Number.parseFloat(e) || 0;
	return r ? i + a(n.paddingTop) + a(n.paddingBottom) + a(n.borderTopWidth) + a(n.borderBottomWidth) : i + a(n.paddingLeft) + a(n.paddingRight) + a(n.borderLeftWidth) + a(n.borderRightWidth);
}
function vt(e, t) {
	let n = e.map(([e, t]) => [
		e,
		t,
		e.style.getPropertyValue(t),
		e.style.getPropertyPriority(t)
	]);
	for (let [t, n, r] of e) t.style.setProperty(n, r, n.startsWith("--") ? "" : "important");
	try {
		return t();
	} finally {
		for (let [e, t, r, i] of n.reverse()) r ? e.style.setProperty(t, r, i) : e.style.removeProperty(t);
	}
}
function yt(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	try {
		return t();
	} finally {
		(e.scrollLeft !== n || e.scrollTop !== r) && e.scrollTo({
			left: n,
			top: r,
			behavior: "instant"
		});
	}
}
function bt(e, t, n, r, i, a) {
	let o = i === "vertical" ? "margin-block-end" : "margin-inline-end";
	return vt([
		[
			e,
			"--dock-expanded-px",
			"initial"
		],
		[
			n,
			"position",
			"relative"
		],
		[
			n,
			"inset",
			"auto"
		],
		[
			r,
			"position",
			"absolute"
		]
	], () => {
		let r = _t(e, i);
		if (a === null) return r;
		let s = a - (r - _t(t, i));
		if (Math.abs(s) < .5) return r;
		let c = Number.parseFloat(getComputedStyle(n).getPropertyValue(o)) || 0;
		return vt([[
			n,
			o,
			`${c + s}px`
		]], () => _t(e, i));
	});
}
var xt = [
	"border-top-left-radius",
	"border-top-right-radius",
	"border-bottom-right-radius",
	"border-bottom-left-radius"
];
function St(e, t) {
	let n = Number.parseFloat(e);
	return !Number.isFinite(n) || n < 0 ? t : e.trim().endsWith("ms") ? n : n * 1e3;
}
function Ct(e, t, n) {
	let r = Math.min(t.width, t.height) / 2;
	return e.map((e) => {
		let i = e.trim().split(/\s+/)[0] ?? "0", a = Number.parseFloat(i) || 0;
		return Math.min(r, i.endsWith("%") ? a / 100 * t.width : a * n);
	});
}
function wt(e, t, n, r) {
	let i = Math.max(e.left, n.left), a = Math.max(e.top, n.top), o = Math.min(e.right, n.right), s = Math.min(e.bottom, n.bottom);
	if (o - i < 1 || s - a < 1) return null;
	let c = (e, t, n) => {
		let r = n === 0 || n === 3 ? e.left - i : e.right - o, c = n < 2 ? e.top - a : e.bottom - s;
		return Math.abs(r) < .5 && Math.abs(c) < .5 ? t[n] : 0;
	};
	return {
		left: i,
		top: a,
		right: o,
		bottom: s,
		radii: [
			0,
			1,
			2,
			3
		].map((i) => Math.max(c(e, t, i), c(n, r, i)))
	};
}
function Tt(e, t, n) {
	let r = (e.left - t.left) / n, i = (e.top - t.top) / n, a = (e.right - t.left) / n, o = (e.bottom - t.top) / n, [s, c, l, u] = e.radii.map((e) => e / n);
	return `M${r + s},${i} H${a - c} A${c},${c} 0 0 1 ${a},${i + c} V${o - l} A${l},${l} 0 0 1 ${a - l},${o} H${r + u} A${u},${u} 0 0 1 ${r},${o - u} V${i + s} A${s},${s} 0 0 1 ${r + s},${i} Z`;
}
function Et(e = "") {
	let t = e.split(/,(?![^(]*\))/).filter((e) => /\binset\b/.test(e));
	return t.length ? t.map((e) => e.trim()).join(", ") : "none";
}
function Dt(e, t, n, r) {
	let i = n.width / r, a = n.height / r, o = `M-400,-400 H${i + 400} V${a + 400} H-400 Z`, s = t.map((e) => Tt(e, n, r)).join(" ");
	e.style.setProperty("clip-path", `path(evenodd, "${o} ${s}")`);
}
function Ot(e, t) {
	let n = e.getBoundingClientRect();
	return t === "vertical" ? {
		start: n.top,
		size: n.height
	} : {
		start: n.left,
		size: n.width
	};
}
var kt = "--dock-morph-origin", At = "--dock-pane-shift", jt = "--dock-region-shift", Mt = "--dock-capsule-px", Nt = "--dock-capsule-reach", Pt = "--dock-capsule-clip", Ft = "--_dock-capsule-corner", It = "--_dock-run-port", Lt = "--_dock-run-beside", Rt = "[aria-current]:not([aria-current=\"false\"]), [data-glass-dock-seat]:has([aria-current]:not([aria-current=\"false\"]))";
function zt(e) {
	return e.querySelector(":scope > .dock-controls > .dock-capsule:not([data-copy])");
}
function Bt(e) {
	return e.querySelector(":scope > .dock-controls > .dock-capsule-plate:not([data-copy])");
}
function Vt(e) {
	let t = getComputedStyle(e);
	return {
		box: e.getBoundingClientRect(),
		corners: xt.map((e) => t.getPropertyValue(e)),
		radius: t.borderRadius,
		look: Object.fromEntries([
			"background-color",
			"border-color",
			"backdrop-filter",
			"--dock-expand-t",
			"box-shadow"
		].map((e) => [e, t.getPropertyValue(e)]))
	};
}
function Ht(e) {
	let t = Bt(e);
	return !t || getComputedStyle(t).visibility === "hidden" ? null : Vt(t);
}
function Ut(e, t) {
	return {
		radius: getComputedStyle(e).borderRadius,
		main: Vt(t),
		capsule: Ht(e)
	};
}
function Wt(e, t) {
	let n = e.getBoundingClientRect(), r = getComputedStyle(e);
	return {
		left: n.left + (Number.parseFloat(r.borderLeftWidth) || 0) * t,
		top: n.top + (Number.parseFloat(r.borderTopWidth) || 0) * t
	};
}
function Gt(e, t, n) {
	let r = getComputedStyle(t), i = n === "horizontal" && r.direction === "rtl", a = n === "vertical" ? "border-bottom-right-radius" : i ? "border-top-left-radius" : "border-top-right-radius", [o = "", s = o] = r.getPropertyValue(a).trim().split(/\s+/), c = Number.parseFloat(n === "vertical" ? o : s), l = !e.classList.contains("collapsed"), u = Number.parseFloat(e.style.getPropertyValue("--dock-morph-t")), d = e.hasAttribute("data-morphing") && Number.isFinite(u) ? l ? u : 1 - u : +!!l, f = Number.parseFloat(getComputedStyle(e).getPropertyValue("--dock-fade-window")) || .55, p = 1 - Math.min(1, Math.max(0, Number.parseFloat(e.style.getPropertyValue(Mt)) || 0)) * (1 - Math.min(1, Math.max(0, d / f)));
	return Number.isFinite(c) && p > .05 ? `${c / p}px` : null;
}
var Kt = 2;
function qt(e, t) {
	let n = getComputedStyle(e), r = e.parentElement;
	if (!r) return "";
	let i = getComputedStyle(r);
	return t === "vertical" ? `${r.clientHeight - parseFloat(i.paddingTop) - parseFloat(i.paddingBottom)} ${n.minHeight} ${n.maxHeight} ${window.innerHeight}` : `${r.clientWidth - parseFloat(i.paddingLeft) - parseFloat(i.paddingRight)} ${n.minWidth} ${n.maxWidth} ${window.innerWidth}`;
}
function Jt(e) {
	let { rootEl: t, contentEl: n, expandedEl: r, collapsedEl: a, axis: o } = e, s = null, c = null, l = null, u = null, d = null, f = null, p = null, m = null, h = "", g = !1, _ = null, v = !1, y = !1;
	function b(e = !1) {
		let i = t.value, s = n.value, c = r.value, l = a.value;
		if (!i || !s || !c || !l) return;
		w(i, o.value);
		let u = o.value, y = c.classList.contains("is-active"), b = i.hasAttribute("data-morphing"), x = b ? 0 : _t(i, u);
		if (!b) {
			let e = x - _t(s, u);
			y ? d = e : f = e;
		}
		let T = !b && y ? x : e && !y && v && _ !== null ? _ : yt(c, () => bt(i, s, c, l, u, d));
		if (!b) m = T, h = "", g = !1;
		else {
			let e = qt(i, u);
			h ||= e, g ||= e !== h, !g && m !== null && Math.abs(T - m) <= Kt && (T = m);
		}
		v = y, y && (_ = T), C(i, c, b && T !== m && d !== null && S !== null ? T - d - S : void 0), y || (p = b ? yt(c, () => bt(i, s, l, c, u, f)) : x), !(T <= 0) && (p !== null && p > 0 && i.style.setProperty("--dock-collapsed-px", `${p}px`), i.style.setProperty("--dock-expanded-px", `${Math.max(T, p ?? 0)}px`));
	}
	let x = "", S = null;
	function C(e, t, r) {
		if (!t.classList.contains("is-active")) return;
		let i = e.hasAttribute("data-morphing");
		if (i && r === void 0) return;
		let a = o.value === "horizontal", s = Infinity, c = -Infinity, l = -1;
		for (let e of t.children) {
			if (!(e instanceof HTMLElement) || !ot(e) || e.offsetParent !== t) continue;
			let n = a ? e.offsetLeft : e.offsetTop, r = a ? e.offsetWidth : e.offsetHeight;
			s = Math.min(s, n), c = Math.max(c, n + r), l < 0 && e.matches(Rt) && (l = r);
		}
		let u = a ? t.clientWidth : t.clientHeight, d = n.value;
		!i && d && (S = _t(d, o.value) - u);
		let f = r ?? u, p = c > s && c - s <= f, m = (e) => `${Math.floor(e * 100) / 100}px`, h = !a && p ? m((f - (c - s)) / 2) : "", g = c > s ? m(f) : "", _ = c > s && l >= 0 ? m(Math.min(f, c - s - l)) : "", v = `${p ? "1" : "0"} ${h} ${g} ${_}`;
		if (v === x) return;
		x = v;
		let y = (t, n) => {
			n ? e.style.setProperty(t, n) : e.style.removeProperty(t);
		};
		y("--dock-run-room-block", h), y(It, g), y(Lt, _), e.toggleAttribute("data-run-fits", p);
	}
	function w(e, t) {
		let n = zt(e), r = e.style.getPropertyValue(Mt);
		if (!n) {
			r && e.style.removeProperty(Mt);
			return;
		}
		let i = `${_t(n, t)}px`;
		i !== r && e.style.setProperty(Mt, i);
	}
	function T() {
		if (!s) return;
		s.disconnect();
		let e = [r.value, a.value], i = t.value;
		for (let t of [
			i,
			i?.parentElement,
			n.value,
			...e
		]) t && s.observe(t);
		let o = i ? zt(i) : null;
		o && s.observe(o);
		for (let t of e) for (let e of t?.children ?? []) ot(e) && s.observe(e);
	}
	function E(e, t, n) {
		let r = o.value === "vertical" ? t : n;
		e.style.setProperty("--dock-plate-cross-px", `${r}px`);
	}
	function D(e) {
		let t = e.querySelector(":scope > .dock-plate");
		if (t) {
			if (typeof ResizeObserver > "u") {
				E(e, t.offsetWidth, t.offsetHeight);
				return;
			}
			c = new ResizeObserver(([t]) => {
				let n = t?.borderBoxSize?.[0];
				n && E(e, n.inlineSize, n.blockSize);
			}), c.observe(t);
		}
	}
	let O = 0;
	function k() {
		if (!O) {
			if (typeof requestAnimationFrame > "u") {
				b();
				return;
			}
			O = requestAnimationFrame(() => {
				O = 0, y || b();
			});
		}
	}
	function A() {
		s?.disconnect(), s = null, c?.disconnect(), c = null, l?.disconnect(), l = null, u?.disconnect(), u = null, x = "", S = null, m = null, h = "", g = !1, _ = null, v = !1;
		let e = t.value;
		if (e) {
			if (typeof ResizeObserver < "u" && (s = new ResizeObserver((e) => {
				if (!t.value?.hasAttribute("data-morphing")) {
					b();
					return;
				}
				let i = [
					t.value,
					n.value,
					r.value,
					a.value
				];
				e.every((e) => i.includes(e.target)) || k();
			}), T()), D(e), typeof MutationObserver < "u") {
				l = new MutationObserver(() => {
					T(), (!s || t.value?.hasAttribute("data-morphing")) && b();
				});
				for (let e of [r.value, a.value]) e && l.observe(e, {
					childList: !0,
					subtree: !0,
					characterData: !0
				});
				u = new MutationObserver(() => {
					g || !h || !e.hasAttribute("data-morphing") || qt(e, o.value) !== h && k();
				}), u.observe(e, {
					attributes: !0,
					attributeFilter: ["style", "class"]
				});
			}
			s || b();
		}
	}
	Z([
		t,
		n,
		r,
		a,
		o
	], A, { immediate: !0 });
	let j = () => o.value === "vertical" ? window.innerHeight : window.innerWidth, M = null, N = () => {
		if (!t.value?.hasAttribute("data-morphing")) return;
		let e = j();
		e !== M && (M = e, b());
	};
	typeof window < "u" && window.addEventListener("resize", N);
	let F = typeof document < "u" && typeof ResizeObserver > "u" ? document.fonts : void 0;
	F && F.ready.then(() => !y && b()), ie(() => {
		y = !0, O && cancelAnimationFrame(O), s?.disconnect(), s = null, c?.disconnect(), c = null, l?.disconnect(), l = null, u?.disconnect(), u = null, typeof window < "u" && window.removeEventListener("resize", N);
	});
	let I = null, L = null, R = null, z = /* @__PURE__ */ new WeakSet();
	function B(e) {
		return [...e.querySelectorAll(":scope > .dock-controls > .dock-persistent:not([data-copy])")];
	}
	function V() {
		return [r.value, a.value].filter((e) => !!e);
	}
	function H(e) {
		let t = [...e.children].filter((e) => e instanceof HTMLElement && !e.matches(".dock-plate, .dock-controls, .dock-run-status, [data-copy]"));
		return [...B(e), ...t];
	}
	function U(e) {
		if (!e.matches(".dock-persistent")) return [e];
		let t = (e) => getComputedStyle(e).display === "contents" ? [...e.children].flatMap(t) : e instanceof HTMLElement || e instanceof SVGElement ? [e] : [];
		return [...e.children].flatMap(t);
	}
	function ee() {
		let e = t.value;
		if (!e) return;
		let n = o.value;
		I = new Map([
			e,
			...B(e),
			...V()
		].map((e) => [e, Ot(e, n)]));
		let i = getComputedStyle(e), a = e.querySelector(":scope > .dock-plate:not([data-copy])"), s = a ? getComputedStyle(a) : null;
		te = {
			boxes: new Map([
				e,
				...V(),
				...oe(e),
				...H(e)
			].map((e) => [e, e.getBoundingClientRect()])),
			radius: i.borderRadius,
			corners: xt.map((e) => i.getPropertyValue(e)),
			rounds: new Map(H(e).map((e) => [e, getComputedStyle(e).borderRadius])),
			hidden: new Set(H(e).filter((e) => getComputedStyle(e).visibility === "hidden")),
			shadow: i.boxShadow,
			plate: Object.fromEntries([
				"background-color",
				"border-color",
				"backdrop-filter",
				"--dock-expand-t",
				"box-shadow"
			].map((e) => [e, s?.getPropertyValue(e) ?? ""])),
			pair: a && e.hasAttribute("data-capsule") ? Ut(e, a) : null
		};
		let c = r.value;
		L = c ? {
			left: c.scrollLeft,
			top: c.scrollTop
		} : null, R = a && e.hasAttribute("data-capsule") ? Gt(e, a, n) : null;
	}
	let te = null, W = null, G = [], ne = /* @__PURE__ */ new WeakMap(), re = [];
	function ae(e) {
		let n = null, r = !1, a = (o) => {
			if (W !== e) return;
			n === null ? e.adopt() : r || (r = !0, K()), e.follow();
			let s = n === null ? 0 : i(o, n);
			n = o;
			for (let e of t.value ? oe(t.value) : []) {
				let [t, n] = ne.get(e) ?? [];
				for (let e of t?.getAnimations({ subtree: !0 }) ?? []) !P(e) || n?.has(e) || n?.set(e, 0);
			}
			let c = !1;
			for (let t of e.runs) {
				if (t.playState !== "paused") continue;
				let e = Number(t.effect?.getComputedTiming().endTime) || 0, n = Math.min(e, (Number(t.currentTime) || 0) + s);
				t.currentTime = n, n < e && (c = !0);
			}
			re = re.filter((e) => {
				let [t] = e;
				e[1] += s;
				let n = Number(t.effect?.getComputedTiming().endTime);
				return t.playState !== "running" || !(e[1] < n) ? !1 : (t.currentTime = e[1], !0);
			}), c ? requestAnimationFrame(a) : e.done();
		};
		requestAnimationFrame(a);
	}
	function K() {
		for (let [e, , t, n] of G) e.style.getPropertyValue("filter") === n && (t ? e.style.setProperty("filter", t) : e.style.removeProperty("filter"));
	}
	function q() {
		K();
		for (let [e] of G) getComputedStyle(e).filter;
		for (let [, e] of G) e.cancel();
		for (let [e, , t, , n] of G) n && e.style.getPropertyValue("filter") === t && e.style.setProperty("filter", t, n);
		G = [], re = [];
	}
	function J(e) {
		for (let t of e.getAnimations({ subtree: !0 })) t.cancel();
		e.remove();
	}
	function oe(e) {
		return [...e.querySelectorAll(":scope > [data-copy], :scope > .dock-controls > [data-copy]")];
	}
	function Y(e, t, n) {
		for (let t of [
			"box-sizing",
			"width",
			"height",
			"right",
			"bottom",
			"translate"
		]) e.style.removeProperty(t);
		if (!t) return;
		e.style.setProperty("box-sizing", "border-box"), e.style.setProperty("width", `${t.width / n}px`), e.style.setProperty("height", `${t.height / n}px`), e.style.setProperty("right", "auto"), e.style.setProperty("bottom", "auto");
		let r = e.getBoundingClientRect();
		e.style.setProperty("translate", `${(t.left - r.left) / n}px ${(t.top - r.top) / n}px`);
	}
	function se() {
		let e = t.value, n = te, i = L;
		I = null, te = null, L = null;
		let a = e?.querySelector(":scope > .dock-plate:not([data-copy])"), o = e?.hasAttribute("data-capsule") ? n?.pair ?? null : null, s = e ? o?.main.box ?? n?.boxes.get(e) : void 0;
		if (!e || !a || !n || !s || typeof a.animate != "function") return;
		let c = a.getBoundingClientRect(), l = c.width / _t(a, "horizontal");
		if (!(l > 0)) return;
		let u = o ? Wt(e, l) : c;
		e.removeAttribute("data-fading"), a.style.removeProperty("visibility");
		let d = o ? Bt(e) : null;
		d?.style.removeProperty("visibility");
		let f = getComputedStyle(e), p = f.boxShadow, m = getComputedStyle(a), h = m.getPropertyValue("--dock-expand-t").trim(), g = {
			duration: St(f.getPropertyValue("--dock-fade-reduced"), 140),
			easing: f.getPropertyValue("--exit-curve").trim() || "ease-out",
			fill: "forwards"
		}, _ = () => getComputedStyle(a).opacity, v = _(), y = (e) => {
			let t = /opacity\(([^)]+)\)$/.exec(getComputedStyle(e).filter)?.[1];
			return t ? Number.parseFloat(t) / (t.endsWith("%") ? 100 : 1) : 1;
		}, b = [], x = (e, t) => {
			for (let [n, r] of Object.entries(t[0] ?? {})) e.style.setProperty(n.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`), String(r));
			let n = e.animate(t, g);
			return n.pause(), b.push(n), n;
		}, S = (e, t, n) => {
			let r = getComputedStyle(e).filter.replace(/^none$/, "");
			return x(e, [{ filter: `${r} opacity(${t})`.trim() }, { filter: `${r} opacity(${n})`.trim() }]);
		}, C = (e, t = 0) => S(e, t, 1), w = (e, t = 1) => S(e, t, 0), T = (e, t) => {
			e.style.setProperty("position", "absolute"), e.style.setProperty("inset", "auto"), e.style.setProperty("margin", "0"), e.style.setProperty("box-sizing", "border-box"), e.style.setProperty("left", `${(t.left - u.left) / l}px`), e.style.setProperty("top", `${(t.top - u.top) / l}px`), e.style.setProperty("width", `${t.width / l}px`), e.style.setProperty("height", `${t.height / l}px`);
		}, E = {
			radius: o?.main.radius ?? n.radius,
			shadow: n.shadow,
			plate: n.plate
		}, D = (e, t, n) => {
			let r = a.cloneNode(!1);
			if (r.removeAttribute("style"), r.setAttribute("data-copy", e), r.style.setProperty("opacity", v), r.style.setProperty("transition", "none", "important"), r.style.setProperty("pointer-events", "none"), r.style.setProperty("clip-path", "none"), r.style.setProperty("--dock-expand-t", h), n) {
				r.style.setProperty("border-radius", n.radius);
				for (let [e, t] of Object.entries(n.plate)) t && r.style.setProperty(e, t);
			}
			if (e === "glass") r.style.setProperty("border-color", "transparent"), r.style.setProperty("box-shadow", o ? "none" : n ? n.shadow : p);
			else {
				e === "cast" && r.style.setProperty("border-color", "transparent"), r.style.setProperty("background", "transparent"), r.style.setProperty("backdrop-filter", "none");
				let t = e === "edge" ? Et(n ? n.plate["box-shadow"] : m.boxShadow) : "none";
				r.style.setProperty("box-shadow", e === "cast" && n ? n.shadow : t), r.style.setProperty("--glass-grain-opacity", "0");
			}
			return T(r, t), r;
		}, O = oe(e);
		for (let e of O) {
			let t = n.boxes.get(e);
			t && T(e, t);
		}
		let k = (e, t) => Math.max(Math.abs(e.left - t.left), Math.abs(e.top - t.top), Math.abs(e.right - t.right), Math.abs(e.bottom - t.bottom)) < .5, A = d ? Ht(e) : null, j = [c, ...A ? [A.box] : []], M = e.getBoundingClientRect(), N = O.filter((e) => {
			let t = e.getBoundingClientRect();
			return e.dataset.copy === "cast" ? k(t, M) : (e.dataset.copy === "glass" || e.dataset.copy === "edge") && j.some((e) => k(t, e));
		}), F = N.some((e) => e.dataset.copy === "glass"), R = null;
		for (let e of O) {
			let t = y(e), n = getComputedStyle(e), r = {
				backgroundColor: n.backgroundColor,
				backdropFilter: n.backdropFilter,
				"--dock-t": n.getPropertyValue("--dock-t")
			};
			for (let t of e.getAnimations()) W?.runs.includes(t) && t.cancel();
			if (e.style.removeProperty("filter"), F && e.dataset.copy === "hold") x(e, [r, {
				backgroundColor: m.backgroundColor,
				backdropFilter: m.backdropFilter,
				"--dock-t": h
			}]);
			else if (F && N.includes(e)) {
				let n = C(e, t);
				e.dataset.copy === "glass" && (R = n);
			} else {
				let n = e.dataset.copy;
				if (n === "hold" && (e.style.setProperty("background-color", r.backgroundColor), e.style.setProperty("backdrop-filter", r.backdropFilter), e.style.setProperty("--dock-t", r["--dock-t"])), F && (n === "glass" || n === "edge")) {
					e.style.setProperty("border-radius", E.radius);
					let t = n === "glass" ? ["background-color", "backdrop-filter"] : ["border-color"];
					for (let n of t) E.plate[n] && e.style.setProperty(n, E.plate[n]);
				}
				w(e, t);
			}
		}
		let B = c.width * c.height >= s.width * s.height, ee = F ? null : D("glass", c), ie = F ? null : D("edge", c), K = (e) => {
			let t = {
				radius: e.radius,
				shadow: "none",
				plate: e.look
			}, n = {
				glass: D("glass", e.box, t),
				edge: D("edge", e.box, t)
			};
			for (let e of [n.glass, n.edge]) z.add(e), d && e.style.setProperty("opacity", getComputedStyle(d).opacity);
			return n;
		}, se = A && !F ? K(A) : null;
		if (ee && ie && O.length === 0) {
			let e = D("glass", s, E), t = D("edge", s, E), r = B ? [e, ee] : [ee, e], i = o?.capsule ? K(o.capsule) : null, u = [i, se].filter((e) => e !== null);
			a.after(...r, ...u.map((e) => e.glass), t, ie, ...u.map((e) => e.edge)), w(e), w(t), i && (w(i.glass), w(i.edge));
			let d = (e, t, n, r) => ({
				glass: e,
				box: t,
				corners: Ct(n, t, l),
				ink: {
					"background-color": r["background-color"] ?? "",
					"backdrop-filter": r["backdrop-filter"] ?? "",
					"--dock-t": r["--dock-expand-t"] ?? ""
				},
				cut: []
			}), f = [d(e, s, o?.main.corners ?? n.corners, n.plate)];
			o?.capsule && i && f.push(d(i.glass, o.capsule.box, o.capsule.corners, o.capsule.look));
			let p = {
				"background-color": m.backgroundColor,
				"backdrop-filter": m.backdropFilter,
				"--dock-expand-t": h
			}, g = [d(ee, c, xt.map((e) => m.getPropertyValue(e)), p)];
			A && se && g.push(d(se.glass, A.box, A.corners, A.look));
			let _ = [];
			for (let e of f) for (let t of g) {
				let n = wt(e.box, e.corners, t.box, t.corners);
				n && (e.cut.push(n), t.cut.push(n), _.push([
					n,
					e,
					t
				]));
			}
			for (let e of [...f, ...g]) e.cut.length && Dt(e.glass, e.cut, e.box, l);
			for (let [e, n, r] of _) {
				let i = D("glass", r.box);
				i.setAttribute("data-copy", "hold"), i.style.setProperty("box-shadow", "none"), i.style.setProperty("clip-path", `path("${Tt(e, r.box, l)}")`), i.style.setProperty("--dock-expand-t", "var(--dock-t)"), t.before(i), x(i, [{
					backgroundColor: n.ink["background-color"] || r.ink["background-color"],
					backdropFilter: n.ink["backdrop-filter"] || r.ink["backdrop-filter"],
					"--dock-t": n.ink["--dock-t"] || r.ink["--dock-t"] || h
				}, {
					backgroundColor: r.ink["background-color"],
					backdropFilter: r.ink["backdrop-filter"],
					"--dock-t": r.ink["--dock-t"] || h
				}]);
			}
		} else ee && ie && a.after(ee, ie, ...se ? [se.glass, se.edge] : []);
		if (ie && C(ie), se && (C(se.edge), C(se.glass)), !(R ?? (ee ? C(ee) : null))) return;
		if (a.style.setProperty("visibility", "hidden"), d?.style.setProperty("visibility", "hidden"), e.setAttribute("data-fading", ""), o && !F) {
			let t = n.boxes.get(e), r = t && O.length === 0 ? D("cast", t, {
				radius: o.radius,
				shadow: n.shadow,
				plate: {}
			}) : null, i = D("cast", M, {
				radius: f.borderRadius,
				shadow: p,
				plate: {}
			});
			a.before(...r ? [r] : [], i), r && w(r), C(i);
		}
		let ce = new Map(H(e).map((e) => [e, y(U(e)[0] ?? e)]));
		q();
		for (let t of H(e)) {
			let e = n.boxes.get(t), r = t.getBoundingClientRect(), i = !n.hidden.has(t), a = getComputedStyle(t).visibility !== "hidden";
			if (!i && a) {
				let e = O.find((e) => ne.get(e)?.[0] === t && k(e.getBoundingClientRect(), r)), n = e ? y(e) : 0;
				e && J(e);
				for (let e of U(t)) {
					let t = e.style.getPropertyValue("filter"), r = e.style.getPropertyPriority("filter"), i = C(e, n);
					G.push([
						e,
						i,
						t,
						e.style.getPropertyValue("filter"),
						r
					]);
				}
				continue;
			}
			if (!i || !e || e.width < 1 || e.height < 1 || a && k(r, e)) continue;
			let o = t.cloneNode(!0), s = [t, ...t.querySelectorAll("*")], c = [o, ...o.querySelectorAll("*")], l = /* @__PURE__ */ new Map();
			for (let e of t.getAnimations({ subtree: !0 })) {
				let t = e.effect, n = e.currentTime;
				if (P(e) && l.set(e, null), !(t instanceof KeyframeEffect) || !t.target || typeof n != "number") continue;
				let r = c[s.indexOf(t.target)];
				if (!r) continue;
				let i = r.animate(t.getKeyframes(), {
					...t.getTiming(),
					composite: t.composite,
					pseudoElement: t.pseudoElement
				});
				if (e.playState === "running" && !l.has(e) && e.timeline === i.timeline) {
					i.playbackRate = e.playbackRate, e.startTime === null ? i.currentTime = n : i.startTime = e.startTime;
					continue;
				}
				i.pause(), i.currentTime = n, l.has(e) && l.set(e, e.playState === "running" ? n : null);
			}
			ne.set(o, [t, l]), o.setAttribute("data-copy", "region"), o.setAttribute("aria-hidden", "true"), o.inert = !0;
			for (let e of [o, ...o.querySelectorAll("[id], [name]")]) e.removeAttribute("id"), e.removeAttribute("name");
			o.style.setProperty("pointer-events", "none"), o.style.setProperty("border-radius", n.rounds.get(t) ?? ""), T(o, e), t.classList.contains("dock-persistent-start") ? t.before(o) : t.after(o);
			let u = o.ownerDocument.timeline;
			for (let e of o.getAnimations({ subtree: !0 })) "animationName" in e && e.timeline === u && e.cancel();
			w(o, ce.get(t));
			let d = O.find((e) => ne.get(e)?.[0] === t && k(e.getBoundingClientRect(), r)), f = d && ne.get(d)?.[1], p = t.getAnimations({ subtree: !0 }).filter(P);
			for (let e of f ? /* @__PURE__ */ new Set([...f.keys(), ...p]) : []) {
				let t = f?.has(e) ? f.get(e) : 0, n = Number(e.effect?.getComputedTiming().endTime), r = e.playState;
				t == null || r === "paused" || r === "idle" || e.playbackRate !== 1 || !(t < n) || typeof e.currentTime == "number" && (e.currentTime = t, re.push([e, t]));
			}
			let m = d ? y(d) : 0;
			if (d && J(d), a) for (let e of U(t)) {
				let t = e.style.getPropertyValue("filter"), n = e.style.getPropertyPriority("filter"), r = C(e, m);
				G.push([
					e,
					r,
					t,
					e.style.getPropertyValue("filter"),
					n
				]);
			}
		}
		for (let e of V()) {
			let t = !e.classList.contains("is-active");
			Y(e, t ? n.boxes.get(e) ?? null : null, l), t && e === r.value && i && (e.scrollLeft !== i.left || e.scrollTop !== i.top) && e.scrollTo({
				left: i.left,
				top: i.top,
				behavior: "instant"
			});
		}
		let X = (e) => {
			for (let t of V()) for (let n of t.getAnimations()) !("transitionProperty" in n) || b.includes(n) || (n.pause(), e !== void 0 && (n.currentTime = e), b.push(n));
		};
		X();
		let le = {
			runs: b,
			adopt: () => X(0),
			follow: () => {
				let t = _(), n = d ? getComputedStyle(d).opacity : t;
				for (let r of oe(e)) r.matches(".dock-plate") && r.style.setProperty("opacity", z.has(r) ? n : t);
			},
			done: () => {
				W = null;
				for (let e of b) e.playState === "paused" && e.finish();
				for (let t of oe(e)) J(t);
				q(), a.style.removeProperty("visibility"), d?.style.removeProperty("visibility"), e.removeAttribute("data-fading");
				for (let e of V()) Y(e, null, 1);
			}
		};
		W = le, ae(le);
	}
	function ce() {
		let e = t.value;
		if (e) {
			for (let t of [
				e,
				...B(e),
				n.value
			]) t?.style.removeProperty(kt);
			for (let t of B(e)) t.style.removeProperty(jt);
			zt(e) && (e.style.removeProperty(Nt), e.style.removeProperty(Pt), e.style.removeProperty(Ft));
			for (let e of V()) e.style.removeProperty(At);
			r.value && C(e, r.value);
		}
	}
	function X() {
		let e = r.value, n = L;
		L = null;
		try {
			le();
		} finally {
			e?.classList.contains("is-leaving") && n && (e.scrollLeft !== n.left || e.scrollTop !== n.top) && e.scrollTo({
				left: n.left,
				top: n.top,
				behavior: "instant"
			});
		}
		let i = t.value;
		i && !h && (h = qt(i, o.value)), M = j();
	}
	function le() {
		let e = t.value, i = n.value, a = I;
		if (I = null, ce(), !e || !i || !a || !a.get(e)) return;
		let s = o.value, c = B(e), l = Ot(e, s), u = [
			e,
			...c,
			i
		].map((e) => [
			e,
			"scale",
			"none"
		]), d = () => new Map([
			e,
			...c,
			i,
			...V()
		].map((e) => [e, Ot(e, s)])), f = vt(u, d), p = f.get(e), m = _t(e, s), h = p.size / m;
		if (!(h > 0)) return;
		let g = (e) => Math.abs(1 - e) < 1e-4, _ = l.size / p.size, v = !r.value?.classList.contains("is-active"), y = v || g(_) ? vt([
			...u,
			[
				e,
				"--dock-expanded-px",
				"initial"
			],
			[
				e,
				"--dock-morph-t",
				"1"
			]
		], d) : null, b = a;
		if (y && g(_) && (b = y, _ = y.get(e).size / p.size), !Number.isFinite(_)) return;
		let x = (e) => (e - p.start) / h, S = (e, t) => g(_) ? null : (e - t) / (1 - _), C = S(x(b.get(e).start), 0) ?? m / 2, w = (e, t) => `${e / t * 100}%`;
		e.style.setProperty(kt, w(C, m));
		let T = Math.min(1, Math.max(0, C / m)), E = (e) => x(e.start + T * e.size), D = zt(e);
		for (let e of c) {
			if (e === D) continue;
			let t = b.get(e), n = f.get(e), r = _t(e, s);
			if (!t || !(r > 0)) continue;
			let i = t.size > 0 ? S(E(t), E(n)) : null;
			e.style.setProperty(kt, w((i === null ? C : C - i) - x(n.start), r));
			let o = a.get(e);
			b === y && o && o.size > 0 && e.style.setProperty(jt, w((o.start - n.start) / h, r));
		}
		let O = _t(i, s);
		O > 0 && i.style.setProperty(kt, w(C - x(f.get(i).start), O));
		for (let t of V()) {
			let n = t.classList.contains("is-leaving"), r = n ? a.get(t) : y?.get(t), i = _t(t, s);
			if (!r || !(i > 0)) continue;
			let o = n ? f.get(t) : vt([[
				e,
				"--dock-morph-t",
				"1"
			]], () => Ot(t, s));
			o && t.style.setProperty(At, w((r.start - o.start) / h, i));
		}
		let k = r.value;
		if (D && k) {
			let t = s === "horizontal" && getComputedStyle(e).direction === "rtl", n = Ot(k, s), r = t ? n.start : n.start + n.size, i = t ? p.start : p.start + p.size, a = t ? C : m - C, o = (t ? i - r : r - i) / h;
			e.style.setProperty(Nt, `${a}px`), e.style.setProperty(Pt, `${o}px`);
		}
		let A = R;
		R = null, D && v && A && e.style.setProperty(Ft, A);
	}
	return {
		measure: () => b(!0),
		first: ee,
		anchor: X,
		release: ce,
		fade: se
	};
}
//#endregion
//#region src/components/dock/composables/useDockShellProps.ts
function Yt(e) {
	let t = I(() => e.shape ?? "pill"), n = I(() => e.orientation ?? "horizontal"), r = I(() => e.collapse === !1);
	return {
		startCollapsed: I(() => !r.value && (e.collapse ?? "closed") === "closed"),
		shape: t,
		orientation: n,
		alwaysExpanded: r,
		fitContent: I(() => e.fitContent ?? !1)
	};
}
//#endregion
//#region src/components/dock/composables/useDockClickIntegrity.ts
var Xt = 6;
function Zt(e) {
	let { rootEl: t, visualExpanded: n } = e, r = null, i = !1, a = 0, o = null, s = J(null), c = null, l = null, u = null, d = -Infinity, f = !1, p = !1, m = !1, h = !1;
	function g(e) {
		m = e, t.value?.toggleAttribute("data-press-race", e);
	}
	function _(e) {
		l = {
			x: e.clientX,
			y: e.clientY
		}, h = e.pointerType === "touch", m && y(e) && g(!1);
	}
	function v(e) {
		if (e.pointerId !== c) return;
		c = null;
		let n = t.value;
		n && !e.composedPath().includes(n) && S();
	}
	Z(t, (e, t, n) => {
		if (!e) return;
		let r = e.ownerDocument;
		e.addEventListener("pointermove", _, {
			capture: !0,
			passive: !0
		}), r.addEventListener("pointerup", v, {
			capture: !0,
			passive: !0
		}), n(() => {
			e.removeEventListener("pointermove", _, !0), r.removeEventListener("pointerup", v, !0);
		});
	}, {
		immediate: !0,
		flush: "sync"
	});
	function y(e) {
		return p ? f || !u ? !0 : Math.hypot(e.clientX - u.x, e.clientY - u.y) > Xt : !1;
	}
	let b = null, x = [];
	function S() {
		b?.removeAttribute("data-dock-press-origin"), b = null;
		for (let { element: e, wasInert: t } of x.splice(0)) e.toggleAttribute("inert", t);
		s.value = null;
	}
	function C(e) {
		let n = (e instanceof Element ? e : null)?.closest("button, a[href], input, select, textarea, [role='button'], [tabindex]"), r = n?.closest(".dock-layer--full, .dock-capsule");
		if (!(!n || !r || !t.value?.contains(r))) {
			b = n, n.setAttribute("data-dock-press-origin", ""), s.value = r.classList.contains("dock-capsule") ? "capsule" : "full";
			for (let e = n; e !== r;) {
				let t = e.parentElement;
				if (!t) break;
				for (let n of t.children) n === e || !(n instanceof HTMLElement) || (x.push({
					element: n,
					wasInert: n.inert
				}), n.inert = !0);
				e = t;
			}
		}
	}
	function w() {
		o !== null && (clearTimeout(o), o = null);
	}
	function T() {
		p = !0, u = l, f = E() - d < 100, g(!f && !!u && !h && t.value?.hasAttribute("data-capsule") === !0), a = E() + 840, w(), o = setTimeout(() => {
			o = null;
		}, 840);
	}
	function E() {
		return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
	}
	function D() {
		let e = t.value;
		return e && e.hasAttribute("data-morphing") ? !0 : E() < a;
	}
	function O() {
		let e = t.value;
		return !!e && e.hasAttribute("data-morphing");
	}
	function k(e) {
		S(), r = e.target, c = e.pointerId, l = {
			x: e.clientX,
			y: e.clientY
		}, h = e.pointerType === "touch", i = O() && !y(e);
	}
	Z(n, (e, t) => {
		e || g(!1), t && !e && r && c !== null && C(r);
	});
	function A() {
		S(), r = null, i = !1;
	}
	function j(e) {
		if (!r || !e) return !1;
		if (e === r) return !0;
		let t = r instanceof Node ? r : null, n = e instanceof Node ? e : null;
		return !t || !n ? !1 : t.contains(n) || n.contains(t);
	}
	function M(e) {
		d = E(), S();
		let t = i;
		if (i = !1, !D()) {
			r = null;
			return;
		}
		if (!r && !t) return;
		let n = r instanceof Element && r.closest(".dock-persistent:not(.dock-capsule)") !== null;
		if ((!t || n) && j(e.target)) {
			r = null;
			return;
		}
		e.stopPropagation(), e.preventDefault(), r = null;
	}
	return ne(() => {
		w(), S();
	}), {
		onPointerDownCapture: k,
		onPointerCancelCapture: A,
		onClickCapture: M,
		markExpandFlip: T,
		pressKeepaliveLayer: q(s)
	};
}
//#endregion
//#region src/components/dock/composables/useDockRun.ts
function Qt(e) {
	return Array.from(e.children).filter((e) => e instanceof HTMLElement && ot(e));
}
function $t(e) {
	return e.findIndex((e) => {
		let t = (e.matches("[aria-current]") ? e : e.querySelector("[aria-current]"))?.getAttribute("aria-current");
		return t != null && t !== "false";
	});
}
function en(e) {
	return e.hasAttribute(u);
}
function tn(e) {
	return Qt(e).filter(en);
}
var nn = ".dock-separator", rn = "select[aria-hidden=\"true\"][tabindex=\"-1\"]", an = [
	"pointerup",
	"pointercancel",
	"dragstart"
], on = "[aria-current]:not([aria-current=\"false\"])";
function sn(e, t) {
	let n = getComputedStyle(e), r = (e) => Number.parseFloat(e) || 0, i = r(t ? n.height : n.width);
	return n.boxSizing === "border-box" ? i : t ? i + r(n.paddingTop) + r(n.paddingBottom) + r(n.borderTopWidth) + r(n.borderBottomWidth) : i + r(n.paddingLeft) + r(n.paddingRight) + r(n.borderLeftWidth) + r(n.borderRightWidth);
}
function cn(e) {
	let t = Qt(e).filter((e) => !e.matches(nn) && !e.matches(rn));
	return t.length > 0 && t.every(en);
}
function ln(e) {
	let { runEl: t, statusEl: i, orientation: a, capsuleEl: o } = e;
	function c() {
		return o?.value ?? null;
	}
	function l(e) {
		let t = c();
		return t ? [e, t].flatMap((e) => e.hasAttribute("inert") ? [] : tn(e)) : tn(e);
	}
	let d = J(!1), h = rt({
		response: m.response,
		dampingFraction: m.dampingFraction
	});
	function g() {
		return a.value === "vertical";
	}
	function _(e) {
		return g() ? e.scrollTop : e.scrollLeft;
	}
	function v(e, t) {
		g() ? e.scrollTop = t : e.scrollLeft = t;
	}
	function y(e) {
		return g() ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth;
	}
	function b(e, t) {
		let n = 0;
		for (let r = t; r && r !== e;) {
			n += g() ? r.offsetTop : r.offsetLeft;
			let t = r.offsetParent;
			t && t !== e && (n += g() ? t.clientTop : t.clientLeft), r = t;
		}
		return [n, n + (g() ? t.offsetHeight : t.offsetWidth)];
	}
	function x(e) {
		let t = getComputedStyle(e), n = g() ? t.overflowY : t.overflowX;
		return n !== "visible" && n !== "clip";
	}
	function S(e) {
		let t = getComputedStyle(e);
		return Number.parseFloat(g() ? t.paddingBlockStart : t.paddingInlineStart) || 0;
	}
	function C(e, t) {
		let n = g(), r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = sn(e, n), o = a > 0 ? (n ? r.height : r.width) / a : 1, s = n ? i.top + i.height / 2 - (r.top + r.height / 2) : i.left + i.width / 2 - (r.left + r.width / 2), c = y(e), [l, u] = !n && getComputedStyle(e).direction === "rtl" ? [-c, 0] : [0, c];
		return Math.min(Math.max(_(e) + s / (o > 0 ? o : 1), l), u);
	}
	function w(e, t, n = !0, r = _(e)) {
		if (!x(e)) return !1;
		let i = g() ? e.clientHeight : e.clientWidth, a = n ? S(e) : 0, [o, s] = b(e, t), c = .5;
		return o < r + a - c || s > r + i - a + c;
	}
	function T(e) {
		let t = i.value;
		if (!t) return;
		let n = en(e) ? e : e.querySelector(O) ?? e, r = n.getAttribute("aria-label") ?? n.getAttribute("title") ?? n.textContent?.trim();
		r && (t.textContent = r);
	}
	function E(e, t) {
		e && (t ? e.style.setProperty("scroll-snap-type", "none") : e.style.removeProperty("scroll-snap-type"));
	}
	let k = null, A = null, j = null, M = !1;
	function N(e = !0) {
		h.dispose(), j?.(), j = null, k = null, A = null, e && E(t.value, !1);
	}
	function P(e, i) {
		let a = _(e);
		B = i !== ie(e), V = !1, window.clearTimeout(H), A = i, k = C(e, i), E(e, !0);
		let o = (e) => {
			let n = t.value;
			!n || !A || (k = C(n, A), v(n, a + (k - a) * e));
		}, c = () => {
			j = null, k = null, A = null, E(t.value, !1);
		};
		if (j?.(), j = null, s()) {
			h.dispose();
			let t = r("dock", !0, 1, e);
			if (!t) {
				M || (M = !0, console.warn("[GlassDock] Reduce Motion: `--spring-dock-exit-duration` and `--exit-curve` do not resolve where the dock is mounted, so its run moves in one frame. Load glass-ui's stylesheet in the dock's document or shadow root.")), o(1), c();
				return;
			}
			j = n(t, o, c);
			return;
		}
		h.playTo(0, 1, {
			onFrame: o,
			onSettle: c
		});
	}
	let F = null, I = !1, L = !1, R = () => I || L, z = 0, B = !1, V = !1, H = 0, U = ":scope > *, :scope > .dock-layer-group .dock-face.is-active > .dock-face-content > *";
	function ee(e) {
		let t = _(e), n = null, r = Infinity;
		for (let i of e.querySelectorAll(U)) {
			if (i.getClientRects().length === 0 || getComputedStyle(i).scrollSnapAlign === "none") continue;
			let a = Math.abs(C(e, i) - t);
			a < r && (r = a, n = i);
		}
		return n;
	}
	function te() {
		let e = t.value;
		if (!e || !V || R() || !q) return;
		V = !1;
		let n = ee(e);
		n && Math.abs(C(e, n) - _(e)) >= .5 ? P(e, n) : E(e, !1);
	}
	function W() {
		V = !0, window.clearTimeout(H), H = window.setTimeout(te, 120);
	}
	function G() {
		V && !R() && W();
	}
	function ne(e, n = !0, r = !1, i = !1) {
		let a = t.value;
		if (a) {
			if (i || T(e), R()) {
				F = {
					seat: e,
					ring: n,
					always: r
				};
				return;
			}
			A !== e && (!r && (k === null ? !w(a, e, n) : !w(a, e, n, k)) || x(a) && (k === null && Math.abs(C(a, e) - _(a)) < .5 || P(a, e)));
		}
	}
	function ie(e) {
		for (let t of e.querySelectorAll(on)) if (t.getClientRects().length !== 0) return be(e, t) ?? null;
		return null;
	}
	let K = null, q = !1, oe = !1;
	function Y(e) {
		for (let t of e.querySelectorAll(U)) if (!(t.getClientRects().length === 0 || getComputedStyle(t).scrollSnapAlign === "none")) return t;
		return null;
	}
	function se(e, n = !1) {
		let r = t.value;
		if (!r) return;
		let i = ie(r);
		if (K = i, B = !1, !x(r)) return;
		let a = i;
		if (!a && n) {
			if (a = Y(r), !a) return;
			let [t, n] = b(r, a);
			if (n - t > (g() ? r.clientHeight : r.clientWidth)) {
				e || (N(), v(r, 0));
				return;
			}
		}
		if (a) {
			if (e) {
				ne(a, !1, !0, !0);
				return;
			}
			N(), v(r, C(r, a));
		}
	}
	function ce() {
		let e = t.value;
		if (!e || !q || R() || V || A || B || !x(e)) return;
		let n = ie(e);
		if (!n) return;
		let r = C(e, n);
		Math.abs(r - _(e)) >= .5 && v(e, r);
	}
	function X() {
		let e = t.value;
		if (!e || !q) return;
		let n = e.style.getPropertyValue("scroll-snap-type") !== "";
		E(e, !0), ie(e) !== K && se(!0), !n && A === null && !R() && E(e, !1);
	}
	function le() {
		let e = t.value;
		if (!e) return;
		let n = e.classList.contains("is-active"), r = oe;
		if (oe = n || e.classList.contains("is-leaving"), n !== q) {
			if (q = n, !n) {
				let e = A !== null || V;
				V = !1, window.clearTimeout(H), N(!e);
				return;
			}
			E(e, !1), se(r, !0);
		}
	}
	function ue(e) {
		R() || (z = _(e)), A && (N(!1), V = !0);
	}
	function de(e) {
		let t = F;
		F = null;
		let n = Math.abs(_(e) - z) >= 1;
		n && (B = !0), t && !n && (t.always && (V = !1), ne(t.seat, t.ring, t.always, !0)), V && !A ? W() : A === null && E(e, !1);
	}
	function fe() {
		let e = t.value;
		e && (ue(e), I = !0);
	}
	function pe(e) {
		let n = t.value;
		!n || !I || [...e.touches].some((e) => n.contains(e.target)) || (I = !1, L || de(n));
	}
	function me(e) {
		let n = t.value;
		if (!(!n || e.pointerType === "touch" || e.button !== 0 || L)) {
			ue(n), L = !0;
			for (let e of an) window.addEventListener(e, he, !0);
		}
	}
	function he() {
		for (let e of an) window.removeEventListener(e, he, !0);
		if (!L) return;
		L = !1;
		let e = t.value;
		e && !I && de(e);
	}
	let ge = /* @__PURE__ */ new WeakMap();
	function _e(e, t) {
		ge.has(e) || ge.set(e, e.getAttribute("tabindex")), e.tabIndex = t;
	}
	function ve(e) {
		if (!ge.has(e)) return;
		let t = ge.get(e) ?? null;
		ge.delete(e), t === null ? e.removeAttribute("tabindex") : e.setAttribute("tabindex", t);
	}
	function ye() {
		let e = t.value;
		if (!e) return;
		let n = c();
		d.value = cn(e) && (!n || cn(n));
		for (let t of n ? [...Qt(e), ...Qt(n)] : Qt(e)) en(t) || ve(t);
		let r = l(e);
		if (r.length === 0) return;
		let i = $t(r), a = D(), o = r.findIndex((e) => e.contains(a)), s = o >= 0 ? o : i >= 0 ? i : 0;
		r.forEach((e, t) => {
			_e(e, t === s ? 0 : -1);
		});
	}
	function Q(e, t) {
		let n = e[t];
		n && (c()?.contains(n) || ne(n, !0, !0), _e(n, 0), n.focus({ preventScroll: !0 }), ye());
	}
	function $(e) {
		let n = t.value;
		if (!n) return;
		let r = l(n);
		if (r.length === 0) return;
		let i = r.findIndex((t) => t.contains(e.target));
		if (i < 0) return;
		let [a, o] = g() ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"], s;
		switch (e.key) {
			case a:
				s = i - 1;
				break;
			case o:
				s = i + 1;
				break;
			case "Home":
				s = 0;
				break;
			case "End":
				s = r.length - 1;
				break;
			default: return;
		}
		s < 0 || s >= r.length || (e.preventDefault(), Q(r, s));
	}
	function be(e, t) {
		let n = (t instanceof Element ? t : t.parentElement)?.closest(`[${u}]`);
		return n && n !== e && e.contains(n) ? n : Qt(e).find((e) => e.contains(t));
	}
	function xe(e) {
		let n = t.value;
		if (!n) return;
		let r = e.type === "focusin" && e.target.matches?.(":focus-visible") === !0, i = be(n, e.target);
		i && ne(i, r);
	}
	function Se(e) {
		let n = t.value;
		if (!n || e.ctrlKey) return;
		let r = a.value === "vertical", i = r ? e.deltaY : e.deltaX;
		if (i === 0) return;
		let o = r ? n.scrollTop : n.scrollLeft, s = r ? n.scrollHeight - n.clientHeight : n.scrollWidth - n.clientWidth;
		if (s <= 0) return;
		B = !0, A && (N(!1), W());
		let [c, l] = !r && getComputedStyle(n).direction === "rtl" ? [-s, 0] : [0, s];
		(i > 0 && o >= l - .5 || i < 0 && o <= c + .5) && e.preventDefault();
	}
	let Ce = null, we = null, Te = 0, Ee = null, De = !1, Oe = null, ke = null, Ae = "";
	function je(e) {
		let t = ie(e);
		!Ee || t === Oe || (Oe && Ee.unobserve(Oe), Oe = t, t && Ee.observe(t));
	}
	function Me() {
		let e = t.value?.closest(".glass-dock");
		if (!e) return;
		let n = p(e);
		n !== Ae && (Ae = n, ce());
	}
	function Ne(e, t) {
		if (t.type !== "attributes" || t.attributeName === "aria-current" || t.attributeName === "data-glass-dock-seat") return !0;
		let n = t.target;
		return n.parentElement === e && !en(n);
	}
	let Pe = null;
	function Fe(e, t) {
		t?.removeEventListener("keydown", $), Pe?.disconnect(), Pe = null, e && (e.addEventListener("keydown", $), Pe = new MutationObserver((t) => {
			t.some((t) => Ne(e, t)) && ye();
		}), Pe.observe(e, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"aria-current",
				u,
				"aria-hidden",
				"tabindex"
			]
		}), ye());
	}
	return o && Z(o, Fe, { flush: "post" }), re(() => {
		let e = t.value;
		if (!e) return;
		e.addEventListener("keydown", $), e.addEventListener("wheel", Se, { passive: !1 }), e.addEventListener("click", xe, { capture: !0 }), e.addEventListener("focusin", xe, { capture: !0 }), e.addEventListener("touchstart", fe, { passive: !0 }), e.addEventListener("pointerdown", me, { passive: !0 }), e.addEventListener("scroll", G, { passive: !0 }), e.addEventListener("touchend", pe, { passive: !0 }), e.addEventListener("touchcancel", pe, { passive: !0 }), ye(), we = new MutationObserver(le), we.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), Te = requestAnimationFrame(() => {
			if (Te = 0, typeof ResizeObserver > "u") {
				le();
				return;
			}
			Ee = new ResizeObserver(() => {
				if (De) {
					ce();
					return;
				}
				De = !0, le();
			}), Ee.observe(e), je(e);
		});
		let n = e.closest(".glass-dock");
		n && typeof MutationObserver < "u" && (ke = new MutationObserver(Me), ke.observe(n, {
			attributes: !0,
			attributeFilter: f
		})), Ce = new MutationObserver((t) => {
			t.some((t) => Ne(e, t)) && ye(), t.some((e) => e.type === "childList" || e.attributeName === "aria-current") && (X(), je(e));
		}), Ce.observe(e, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"aria-current",
				u,
				"aria-hidden",
				"tabindex"
			]
		});
	}), ae(() => {
		let e = t.value;
		e?.removeEventListener("keydown", $), e?.removeEventListener("wheel", Se), e?.removeEventListener("click", xe, { capture: !0 }), e?.removeEventListener("focusin", xe, { capture: !0 }), e?.removeEventListener("touchstart", fe), e?.removeEventListener("pointerdown", me);
		for (let e of an) window.removeEventListener(e, he, !0);
		e?.removeEventListener("scroll", G), window.clearTimeout(H), e?.removeEventListener("touchend", pe), e?.removeEventListener("touchcancel", pe), cancelAnimationFrame(Te), Ee?.disconnect(), ke?.disconnect(), Ce?.disconnect(), we?.disconnect(), o && Fe(null, c()), N();
	}), Z(a, () => ye()), {
		reach: ne,
		syncRoving: ye,
		toolbar: d
	};
}
//#endregion
//#region src/components/dock/GlassDock.vue?vue&type=script&setup=true&lang.ts
var un = [
	"data-backdrop-mode",
	"data-anchor",
	"data-run",
	"data-held",
	"data-persistent"
], dn = ["data-held"], fn = { class: "dock-controls" }, pn = [
	"id",
	"role",
	"aria-orientation",
	"inert",
	"data-marked"
], mn = {
	key: 0,
	class: "dock-run-mark",
	"aria-hidden": "true"
}, hn = [
	"id",
	"inert",
	"role",
	"tabindex",
	"aria-label",
	"aria-expanded",
	"aria-controls"
], gn = {
	key: 0,
	class: "dock-search-field"
}, _n = ["inert"], vn = ["data-held"], yn = /* @__PURE__ */ H({
	inheritAttrs: !1,
	__name: "GlassDock",
	props: {
		fitContent: { type: Boolean },
		backdropMode: { default: "live" },
		shape: {},
		orientation: {},
		collapse: {
			type: [Boolean, String],
			default: "closed"
		},
		expandOn: { default: "hover" },
		run: { default: "scroll" },
		anchor: { default: "center" },
		collapsedLabel: { default: "Expand dock" },
		hoverIntent: {},
		backgroundCanvas: {}
	},
	setup(e, { expose: t }) {
		let n = e, { startCollapsed: r, shape: i, orientation: a, alwaysExpanded: o, fitContent: c } = Yt(n), l = fe("dockEl"), u = fe("layersEl"), d = fe("fullEl"), f = fe("summaryEl"), p = fe("statusEl"), m = fe("capsuleEl");
		function h(e) {
			return ![...e.childNodes].some(S);
		}
		let y = null;
		function b() {
			let e = l.value, t = f.value;
			e && t && e.setAttribute("data-summary", h(t) ? "empty" : "filled");
		}
		function x(e, t) {
			let n = Number.parseFloat(e);
			return Number.isFinite(n) ? e.trim().endsWith("ms") ? n / 1e3 : n : t;
		}
		function S(e) {
			return e.nodeType === Node.ELEMENT_NODE || e.nodeType === Node.TEXT_NODE && e.data.length > 0;
		}
		function C(e, t) {
			let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
			for (let t of e) if (t.type === "childList") {
				for (let e of t.addedNodes) S(e) && n.add(e);
				for (let e of t.removedNodes) S(e) && (r.add(e), i.add(t.target));
			}
			let a = (e) => n.has(e) && !r.has(e), o = (e) => {
				if (i.has(e)) return !1;
				let t = [...e.childNodes].filter(S);
				return t.length > 0 && t.every(a);
			}, s = /* @__PURE__ */ new Set();
			for (let e of n) {
				let n = e.parentElement;
				if (!a(e) || !n || !e.isConnected || !t.contains(e)) continue;
				let r;
				if (e instanceof Element) {
					if (i.has(n)) continue;
					r = e;
				} else {
					if (!o(n)) continue;
					r = n;
				}
				for (; r !== t && r.parentElement && o(r.parentElement);) r = r.parentElement;
				s.add(r);
			}
			return [...s].filter((e) => {
				for (let n = e.parentElement; n && t.contains(n); n = n.parentElement) if (s.has(n)) return !1;
				return !0;
			});
		}
		function w(e) {
			if (Number.parseFloat(e.opacity) > 0) return !1;
			let t = e.transitionProperty.split(",").map((e) => e.trim()), n = e.transitionDuration.split(",").map((e) => x(e, 0));
			return t.some((e, t) => (e === "opacity" || e === "all") && n[t % n.length] > 0);
		}
		function T(e) {
			let t = e.effect?.getComputedTiming().endTime;
			return e.playState !== "finished" && typeof t == "number" && Number.isFinite(t);
		}
		function E(e) {
			let t = f.value;
			if (!t || e.length === 0) return;
			let n = s(), r = x(getComputedStyle(t).getPropertyValue(n ? "--dock-fade-reduced" : "--duration-fast"), n ? .14 : .2), i = (e) => {
				if (typeof e.animate != "function") return;
				let n = getComputedStyle(e);
				if (n.display === "contents") {
					for (let t of e.children) i(t);
					return;
				}
				e.getAnimations?.().some(T) || e !== t && w(n) || e.animate([{
					opacity: 0,
					offset: 0
				}], {
					duration: r * 1e3,
					easing: "ease-out"
				});
			};
			for (let t of e) i(t);
		}
		function k() {
			y?.takeRecords(), b();
		}
		re(() => {
			let e = f.value;
			e && (b(), y = new MutationObserver((t) => {
				b(), ve.value === "summary" && E(C(t, e));
			}), y.observe(e, {
				childList: !0,
				characterData: !0,
				subtree: !0
			}));
		}), ne(() => {
			y?.disconnect();
		});
		let { toolbar: A, syncRoving: j } = ln({
			runEl: d,
			statusEl: p,
			orientation: a,
			capsuleEl: m
		}), { marked: M } = gt({ runEl: d });
		n.backdropMode === "live" && ze(l, { backgroundCanvas: () => {
			let e = n.backgroundCanvas;
			return typeof e == "function" ? e() : e instanceof HTMLCanvasElement ? e : null;
		} });
		let N = J(!1), P = `glass-dock-${le()}`, { expanded: L, isPinned: H, isHeld: U, graspHeld: G, onMouseEnter: ie, onMouseLeave: ae, onFocusIn: q, onFocusOut: oe, onClickCollapsed: se, keepOpen: ce, release: ue, expand: me, collapse: he } = tt({
			rootEl: l,
			alwaysExpanded: o,
			expandOn: I(() => n.expandOn),
			hoverIntent: I(() => n.hoverIntent ?? 60),
			initialExpanded: !r.value,
			isTransitioning: N,
			dockId: P
		}), ge = I(() => o.value || L.value);
		_({
			id: P,
			orientation: a,
			keepOpen: ce,
			release: ue,
			held: G,
			expanded: ge
		});
		let _e = Jt({
			rootEl: l,
			contentEl: u,
			expandedEl: d,
			collapsedEl: f,
			axis: a
		}), { outerCurrentLayer: ve, outerLeavingLayer: ye } = it({
			rootEl: l,
			outerActiveLayer: I(() => ge.value ? "full" : "summary"),
			onMorphActiveChange: (e) => {
				N.value = e;
			},
			geometry: {
				..._e,
				measure: () => {
					k(), _e.measure();
				}
			}
		}), Q = de(), $ = () => !Q.collapsed && (!!Q.persistent || !!Q["persistent-end"]);
		function be(e) {
			return Q.capsule ? {
				...e,
				"data-capsule": "",
				role: A.value ? "toolbar" : e.role,
				"aria-orientation": A.value ? a.value : e["aria-orientation"]
			} : e;
		}
		Z(() => [ve.value, !!Q.capsule], () => {
			Q.capsule && j();
		}, { flush: "post" });
		let xe = () => ve.value === "summary" && !$();
		async function Se() {
			await te(), (d.value?.querySelector(O) ?? d.value)?.focus({ preventScroll: !0 });
		}
		let Ce = `${O}, [tabindex], iframe, audio[controls], video[controls]`;
		function we(e) {
			for (let t = e instanceof Element ? e : null; t; t = t.parentElement) if (t instanceof HTMLElement && t.isContentEditable || t.matches(Ce)) return t;
			return null;
		}
		function Te(e, t) {
			for (let n = e; n && n !== t; n = n.parentElement) if (n instanceof HTMLElement && n.draggable) return !0;
			for (let t = e; t; t = t.parentElement) {
				let e = getComputedStyle(t), n = e.userSelect || e.webkitUserSelect;
				if (n && n !== "auto") return n !== "none";
			}
			return !1;
		}
		function Ee(e) {
			if (e.button !== 0) return;
			let t = e.composedPath()[0], n = we(t);
			!(t instanceof Element) || !n?.matches(".dock-layer--full, .dock-face") || Te(t, n) || e.preventDefault();
		}
		async function De(e) {
			!xe() || !["Enter", " "].includes(e.key) || (e.preventDefault(), se(), await Se());
		}
		function Oe(e) {
			let t = !Qe() && xe() && !!f.value?.matches(":focus-visible");
			e.stopPropagation(), t && (q(), Se());
		}
		function ke(e) {
			if (e.key !== "Escape") return;
			let t = e.target?.closest?.(g);
			t && e.currentTarget.contains(t) || he();
		}
		Z(ge, async (e, t) => {
			if (!t || e) return;
			let n = D();
			if (!(n && (d.value?.contains(n) || m.value?.contains(n)) || n?.closest("[data-glass-dock-face]")?.getAttribute("data-glass-dock-owner") === P)) return;
			await te();
			let r = $() ? l.value?.querySelector(`.dock-persistent:not([data-copy], .dock-capsule) :is(${O})`) : f.value;
			!r || r.hasAttribute("inert") || Ze(r);
		});
		let { onPointerDownCapture: Ae, onPointerCancelCapture: je, onClickCapture: Me, markExpandFlip: Ne, pressKeepaliveLayer: Pe } = Zt({
			rootEl: l,
			visualExpanded: ge
		});
		Z(ge, (e) => {
			e && Ne();
		});
		let Fe = J(!1);
		Z(G, (e) => {
			e && (Fe.value = !0);
		});
		function Ie(e) {
			e.propertyName === "opacity" && !G.value && (Fe.value = !1);
		}
		return t({
			expanded: L,
			isPinned: H,
			isHeld: U,
			graspHeld: G,
			isTransitioning: N,
			expand: me,
			collapse: he,
			keepOpen: ce,
			release: ue
		}), (e, t) => (K(), z("div", ee({
			ref_key: "dockEl",
			ref: l
		}, be(e.$attrs), {
			class: ["glass-dock", [
				X(a),
				`shape-${X(i)}`,
				{
					expanded: ge.value,
					collapsed: !ge.value,
					pinned: X(H),
					"fit-content": X(c),
					"always-expanded": X(o)
				}
			]],
			"data-backdrop-mode": n.backdropMode,
			"data-anchor": n.anchor === "center" ? void 0 : n.anchor,
			"data-run": n.run === "plain" ? "plain" : void 0,
			"data-held": X(G) || void 0,
			"data-persistent": e.$slots.persistent || e.$slots["persistent-end"] ? "" : void 0,
			onMouseenter: t[1] ||= (...e) => X(ie) && X(ie)(...e),
			onMouseleave: t[2] ||= (e) => X(ae)(e),
			onFocusin: t[3] ||= (...e) => X(q) && X(q)(...e),
			onFocusout: t[4] ||= (...e) => X(oe) && X(oe)(...e),
			onMousedown: Ee,
			onPointerdownCapture: t[5] ||= (...e) => X(Ae) && X(Ae)(...e),
			onPointercancelCapture: t[6] ||= (...e) => X(je) && X(je)(...e),
			onClickCapture: t[7] ||= (...e) => X(Me) && X(Me)(...e)
		}), [
			B("div", {
				class: "dock-plate",
				"aria-hidden": "true",
				"data-held": X(G) || void 0
			}, [Fe.value ? (K(), z(F, { key: 0 }, [t[8] ||= B("span", {
				class: "glass-grasp-carrier",
				"data-grasp": "rest"
			}, null, -1), B("span", {
				class: "glass-grasp-carrier",
				"data-grasp": "grasp",
				onTransitionend: Ie
			}, null, 32)], 64)) : R("", !0)], 8, dn),
			B("div", fn, [
				e.$slots.persistent ? (K(), z("div", {
					key: 0,
					class: "dock-persistent dock-persistent-start",
					onKeydown: ke
				}, [Y(e.$slots, "persistent")], 32)) : R("", !0),
				B("div", {
					ref_key: "layersEl",
					ref: u,
					class: "dock-layers"
				}, [
					B("div", {
						ref_key: "fullEl",
						ref: d,
						id: `${P}-full`,
						role: X(A) && !e.$slots.capsule ? "toolbar" : void 0,
						"aria-orientation": X(A) && !e.$slots.capsule ? X(a) : void 0,
						class: W(["dock-layer dock-layer--full dock-run", {
							"is-active": X(ve) === "full",
							"is-leaving": X(ye) === "full" || X(Pe) === "full" && X(ve) !== "full",
							"is-press-keepalive": X(Pe) === "full"
						}]),
						inert: X(ve) !== "full" && X(Pe) !== "full" || void 0,
						"data-marked": X(M) || void 0,
						tabindex: "-1",
						onKeydown: ke
					}, [V(X(v), null, {
						default: pe(() => [Y(e.$slots, "default")]),
						_: 3
					}), X(M) ? (K(), z("span", mn)) : R("", !0)], 42, pn),
					B("div", {
						ref_key: "summaryEl",
						ref: f,
						id: `${P}-summary`,
						class: W(["dock-layer dock-layer--summary", {
							"is-active": X(ve) === "summary",
							"is-leaving": X(ye) === "summary"
						}]),
						inert: X(ve) !== "summary" || void 0,
						role: xe() ? "button" : void 0,
						tabindex: xe() ? 0 : void 0,
						"aria-label": xe() ? n.collapsedLabel : void 0,
						"aria-expanded": xe() ? "false" : void 0,
						"aria-controls": xe() ? `${P}-full` : void 0,
						onFocusin: Oe,
						onKeydown: De,
						onClick: t[0] ||= (...e) => X(se) && X(se)(...e)
					}, [V(X(v), { collapsed: "" }, {
						default: pe(() => [Y(e.$slots, "collapsed")]),
						_: 3
					})], 42, hn),
					e.$slots.search ? (K(), z("div", gn, [Y(e.$slots, "search")])) : R("", !0)
				], 512),
				e.$slots["persistent-end"] && !e.$slots.capsule ? (K(), z("div", {
					key: 1,
					class: "dock-persistent dock-persistent-end",
					onKeydown: ke
				}, [Y(e.$slots, "persistent-end")], 32)) : e.$slots.capsule ? (K(), z(F, { key: 2 }, [
					e.$slots["persistent-end"] ? (K(), z("div", {
						key: 0,
						class: "dock-persistent dock-persistent-end",
						onKeydown: ke
					}, [Y(e.$slots, "persistent-end")], 32)) : R("", !0),
					B("div", {
						ref_key: "capsuleEl",
						ref: m,
						class: "dock-persistent dock-capsule",
						inert: X(ve) !== "full" && X(Pe) !== "capsule" || void 0,
						onKeydown: ke
					}, [V(X(v), null, {
						default: pe(() => [Y(e.$slots, "capsule")]),
						_: 3
					})], 40, _n),
					B("div", {
						class: "dock-plate dock-capsule-plate",
						"aria-hidden": "true",
						"data-held": X(G) || void 0
					}, [Fe.value ? (K(), z(F, { key: 0 }, [t[9] ||= B("span", {
						class: "glass-grasp-carrier",
						"data-grasp": "rest"
					}, null, -1), B("span", {
						class: "glass-grasp-carrier",
						"data-grasp": "grasp",
						onTransitionend: Ie
					}, null, 32)], 64)) : R("", !0)], 8, vn)
				], 64)) : R("", !0)
			]),
			B("div", {
				ref_key: "statusEl",
				ref: p,
				class: "dock-run-status",
				role: "status",
				"aria-live": "polite"
			}, null, 512)
		], 16, un));
	}
}), bn = l("glass-ui:dock-switcher-tablist"), { KEY: xn } = bn;
function Sn(e) {
	bn.provide(e);
}
var Cn = bn.use, wn = c(h, "[glass-ui:dock] <DockLayer> must be used inside <DockCrossfade> (or <DockLayerGroup>)"), { KEY: Tn } = wn;
function En(e) {
	wn.provide(e);
}
var Dn = wn.use, On = /* @__PURE__ */ H({
	__name: "DockCrossfade",
	props: {
		active: {},
		reserve: { default: "block" }
	},
	setup(e, { expose: t }) {
		let n = e, r = J(null), i = J(/* @__PURE__ */ new Map()), a = I(() => [...i.value.values()].map(({ id: e, label: t, icon: n }) => ({
			id: e,
			label: t,
			icon: n
		})));
		function o(e) {
			let t = new Map(i.value);
			t.set(e.id, e), i.value = t, f();
		}
		function s(e) {
			if (!i.value.has(e)) return;
			let t = new Map(i.value);
			t.delete(e), i.value = t, f();
		}
		let c = I(() => n.active), l = J(null);
		En({
			register: o,
			unregister: s,
			activeId: c,
			leavingId: l,
			faces: a
		});
		let u = J(0), d = I(() => n.reserve === "inline" ? "min-inline-size" : "min-block-size");
		function f() {
			let e = 0;
			for (let { el: t } of i.value.values()) {
				let r = n.reserve === "inline" ? t.scrollWidth : t.scrollHeight;
				r > e && (e = r);
			}
			e > u.value && (u.value = e);
		}
		let p = I(() => u.value > 0 ? {
			[d.value]: `${u.value}px`,
			"--dock-crossfade-peak": `${u.value}px`
		} : void 0);
		C(r, () => f());
		let h = rt({
			response: m.response,
			dampingFraction: m.dampingFraction
		});
		function g(e) {
			return e ? i.value.get(e)?.el : void 0;
		}
		function _(e, t) {
			g(e)?.style.setProperty("--dock-t", `${t}`);
		}
		function v(e) {
			g(e)?.style.removeProperty("--dock-t");
		}
		function y(e) {
			return e < 0 ? 0 : e > 1 ? 1 : e;
		}
		let b = ve("(prefers-reduced-motion: reduce)"), x = null, S = 1;
		Z(b, (e) => {
			e && (h.dispose(), x?.());
		});
		async function w(e, t) {
			if (typeof document > "u") return;
			let n = g(e), r = D();
			!n || !r || !n.contains(r) || (await te(), (g(t) ?? document.body).focus?.());
		}
		return Z(c, (e, t) => {
			if (e === t) return;
			f();
			let n = g(e), i = g(t);
			if (!n || !i) {
				l.value = null, v(e), S = 1;
				return;
			}
			let a = l.value, o = Number.parseFloat(n.style.getPropertyValue("--dock-t")), s = Number.parseFloat(i.style.getPropertyValue("--dock-t")), c = a === e && Number.isFinite(o) ? 1 - y(o) : 0, u = Number.isFinite(s) ? y(s) : 1;
			a && a !== e && a !== t && v(a), l.value = t, _(e, c), _(t, 1 - u), w(t, e), r.value?.setAttribute("data-crossfading", "");
			let d = () => {
				v(e), v(t), r.value?.removeAttribute("data-crossfading"), l.value = null, S = 1, x === d && (x = null);
			};
			if (x = d, b.value) {
				d();
				return;
			}
			let p = u > .001 ? -S / u : 0;
			S = 1 - c, h.playTo(0, 1, {
				inheritVelocityScale: p,
				onFrame: (n) => {
					_(e, y(c + (1 - c) * n)), _(t, y(1 - u * (1 - n)));
				},
				onSettle: d
			});
		}), ne(() => {
			h.dispose(), x = null;
		}), t({ faces: a }), (e, t) => (K(), z("div", {
			ref_key: "rootEl",
			ref: r,
			class: "dock-crossfade",
			style: G(p.value)
		}, [Y(e.$slots, "default")], 4));
	}
}), kn = ["data-motion"], An = ["aria-orientation"], jn = [
	"id",
	"tabindex",
	"aria-controls",
	"aria-label",
	"onClick"
], Mn = { key: 1 }, Nn = { key: 2 }, Pn = /* @__PURE__ */ H({
	__name: "DockLayerGroup",
	props: /*@__PURE__*/ U({
		orientation: {},
		showSwitcher: {
			type: Boolean,
			default: !0
		},
		switcherPosition: { default: "start" },
		motion: {}
	}, {
		active: { required: !0 },
		activeModifiers: {}
	}),
	emits: ["update:active"],
	setup(e) {
		let t = e, n = T(() => t.motion), r = ue(e, "active"), i = S(), a = I(() => t.orientation ?? i?.orientation.value ?? "horizontal"), o = fe("crossfade"), s = I(() => o.value?.faces ?? []), c = I(() => a.value === "vertical" ? "horizontal" : "vertical"), l = I(() => c.value === "vertical"), u = J(null), d = J(null), f = J([]), p = k({
			options: I(() => s.value.map((e) => ({ value: e.id }))),
			model: r,
			mode: "single",
			role: "tablist",
			vertical: l,
			containerRef: u,
			indicatorRef: d,
			buttonRefs: f
		}), m = I(() => t.showSwitcher && s.value.length > 1), h = le(), g = (e) => e.replace(/[^a-zA-Z0-9_-]/g, ""), _ = (e) => `dock-tab-${h}-${g(e)}`, v = (e) => `dock-panel-${h}-${g(e)}`;
		Sn({
			isTablist: m,
			tabId: _,
			panelId: v
		});
		let b = I(() => l.value ? "y" : "x");
		function x() {
			let e = u.value;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(".dock-layer-tab"));
			return s.value.map((e, n) => {
				let r = t[n]?.getBoundingClientRect(), i = r ? b.value === "y" ? r.top + r.height / 2 : r.left + r.width / 2 : 0;
				return {
					value: e.id,
					center: i
				};
			});
		}
		let C = j({
			handle: u,
			surface: d,
			axis: () => b.value,
			snapTargets: x,
			onSnap: (e) => {
				n.armed.value && r.value !== e && (r.value = e);
			}
		});
		Z(() => [
			s.value.length,
			c.value,
			n.armed.value
		], () => {
			n.armed.value && te(() => C.refresh());
		}), re(() => {
			n.armed.value && te(() => C.refresh());
		});
		function w(e) {
			return typeof e == "object" && !!e || typeof e == "function";
		}
		let E = y(() => i);
		function D() {
			E.acquire();
		}
		function O(e) {
			let t = e.relatedTarget, n = e.currentTarget;
			t && n?.contains(t) || E.release();
		}
		return (t, i) => (K(), z("div", {
			class: W(["dock-layer-group", [a.value, `switcher-${e.switcherPosition}`]]),
			"data-motion": X(n).dataMotion.value,
			style: G(X(n).hostStyle.value)
		}, [m.value ? (K(), z("div", {
			key: 0,
			ref_key: "switcherListEl",
			ref: u,
			role: "tablist",
			class: W(["dock-layer-switcher", [e.switcherPosition, X(n).armed.value && "glass-drag-grabbable"]]),
			"aria-orientation": c.value,
			onKeydown: i[0] ||= (...e) => X(p).onKeydown && X(p).onKeydown(...e),
			onFocusin: D,
			onFocusout: O
		}, [(K(!0), z(F, null, oe(s.value, (e, t) => (K(), z("button", ee({
			key: e.id,
			ref_for: !0,
			ref: (e) => {
				e && (f.value[t] = e);
			},
			type: "button",
			class: "dock-layer-tab",
			id: _(e.id),
			tabindex: X(p).rovingTabindex(t)
		}, { ref_for: !0 }, X(p).itemAttrs(e.id), {
			"aria-controls": v(e.id),
			"aria-label": e.label ?? e.id,
			onClick: (n) => X(p).select(e.id, t)
		}), [w(e.icon) ? (K(), L(se(e.icon), {
			key: 0,
			class: "size-4"
		})) : typeof e.icon == "string" ? (K(), z("span", Mn, ce(e.icon), 1)) : (K(), z("span", Nn, ce((e.label ?? e.id).charAt(0)), 1))], 16, jn))), 128)), B("div", {
			ref_key: "switcherIndicatorEl",
			ref: d,
			class: W(["dock-layer-tab-indicator", X(n).armed.value && X(C).dragging.value && "glass-drag-lift"]),
			style: G(X(p).singleSliderStyle.value),
			"aria-hidden": "true"
		}, null, 6)], 42, An)) : R("", !0), V(On, {
			ref_key: "crossfade",
			ref: o,
			active: r.value
		}, {
			default: pe(() => [Y(t.$slots, "default")]),
			_: 3
		}, 8, ["active"])], 14, kn));
	}
}), Fn = [
	"role",
	"id",
	"aria-labelledby",
	"inert",
	"aria-hidden",
	"tabindex"
], In = { class: "dock-face-content" }, Ln = /* @__PURE__ */ H({
	__name: "DockLayer",
	props: {
		id: {},
		label: {},
		icon: {}
	},
	setup(e) {
		let t = e, n = Dn(), r = fe("hostEl");
		re(() => {
			r.value && n.register({
				id: t.id,
				label: t.label,
				icon: t.icon,
				el: r.value
			});
		}), Z(() => [
			t.id,
			t.label,
			t.icon
		], (e, i) => {
			i && i[0] !== e[0] && n.unregister(i[0]), r.value && n.register({
				id: t.id,
				label: t.label,
				icon: t.icon,
				el: r.value
			});
		}), ne(() => n.unregister(t.id));
		let i = I(() => n.activeId.value === t.id), a = I(() => n.leavingId.value === t.id), o = Cn(), s = I(() => o?.isTablist.value ?? !1), c = I(() => s.value ? o.panelId(t.id) : void 0), l = I(() => s.value ? o.tabId(t.id) : void 0);
		return (e, t) => (K(), z("div", {
			ref_key: "hostEl",
			ref: r,
			class: W(["dock-face", {
				"is-active": i.value,
				"is-leaving": a.value
			}]),
			role: s.value ? "tabpanel" : void 0,
			id: c.value,
			"aria-labelledby": l.value,
			inert: !i.value || void 0,
			"aria-hidden": !i.value || void 0,
			tabindex: i.value ? -1 : void 0
		}, [B("div", In, [Y(e.$slots, "default")])], 10, Fn));
	}
}), Rn = /* @__PURE__ */ H({
	__name: "DockControl",
	props: {
		shape: { default: "icon" },
		compact: {
			type: Boolean,
			default: !1
		},
		active: {
			type: Boolean,
			default: void 0
		},
		type: { default: "button" },
		disabled: {
			type: Boolean,
			default: !1
		},
		as: { default: "button" },
		asChild: {
			type: Boolean,
			default: !1
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let n = t, r = I(() => n.shape === "tab"), i = I(() => r.value ? e("dock-tab-button", n.class) : e("dock-icon-button glass-capsule-hover", { "glass-capsule": n.active }, { "dock-icon-button--compact": n.compact }, n.class)), o = I(() => ({
			[u]: "",
			...n.active === void 0 ? {} : {
				"aria-pressed": String(n.active),
				...n.active ? { "data-active": "" } : {}
			},
			...n.disabled ? { "aria-disabled": "true" } : {}
		})), s = I(() => !n.asChild && n.as === "button" ? { type: n.type } : {}), c = a({
			disabled: () => n.disabled || r.value,
			pressVar: "--dock-press-t",
			shrinkDepth: .04,
			maxStretch: 1.03
		}), l = I(() => r.value ? {} : c.pressStyle.value);
		function d(e) {
			n.disabled && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (e, n) => (K(), L(X(me), ee({
			as: t.as,
			"as-child": t.asChild
		}, {
			...s.value,
			...o.value
		}, {
			class: i.value,
			style: l.value,
			"data-press-armed": !r.value && X(c).armed ? "" : void 0,
			onPointerdown: X(c).handlers.onPointerdown,
			onPointerup: X(c).handlers.onPointerup,
			onPointercancel: X(c).handlers.onPointercancel,
			onPointerleave: X(c).handlers.onPointerleave,
			onPointerenter: X(c).handlers.onPointerenter,
			onKeydown: X(c).handlers.onKeydown,
			onKeyup: X(c).handlers.onKeyup,
			onBlur: X(c).handlers.onBlur,
			onClickCapture: d
		}), {
			default: pe(() => [Y(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"class",
			"style",
			"data-press-armed",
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
}), zn = /* @__PURE__ */ H({
	__name: "DockBackgroundToggle",
	props: {
		paused: {
			type: Boolean,
			default: !1
		},
		pauseLabel: { default: "Pause background animation" },
		playLabel: { default: "Resume background animation" }
	},
	emits: ["update:paused"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = I(() => n.paused ? n.playLabel : n.pauseLabel);
		function a() {
			r("update:paused", !n.paused);
		}
		return (t, n) => (K(), L(Rn, {
			type: "button",
			active: e.paused,
			"aria-pressed": e.paused,
			"aria-label": i.value,
			onClick: a
		}, {
			default: pe(() => [e.paused ? (K(), L(X(_e), {
				key: 0,
				size: 18,
				"aria-hidden": "true"
			})) : (K(), L(X(ge), {
				key: 1,
				size: 18,
				"aria-hidden": "true"
			}))]),
			_: 1
		}, 8, [
			"active",
			"aria-pressed",
			"aria-label"
		]));
	}
}), Bn = [
	"data-orientation",
	"data-dock-hairline",
	"aria-orientation"
], Vn = /* @__PURE__ */ H({
	__name: "DockSeparator",
	props: { anchor: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		let t = S(), n = I(() => t?.orientation.value ?? "horizontal"), r = I(() => n.value), i = I(() => n.value === "vertical" ? "horizontal" : "vertical");
		return (t, n) => (K(), z("div", {
			class: W(["dock-separator", { "dock-hairline": e.anchor }]),
			role: "separator",
			"data-orientation": r.value,
			"data-dock-hairline": e.anchor || void 0,
			"aria-orientation": i.value
		}, null, 10, Bn));
	}
});
//#endregion
//#region src/composables/search/match.ts
function Hn(e, t) {
	let n = e.length, r = t.length;
	if (n === 0) return {
		score: 0,
		matches: []
	};
	if (n > r) return null;
	let i = [], a = 0, o = 0, s = -2;
	for (let c = 0; c < r && a < n; c++) {
		if (e[a] !== t[c]) continue;
		i.push(c);
		let n = 1;
		if (s === c - 1 && (n += 5), c === 0) n += 8;
		else {
			let e = t[c - 1];
			" -_./\\:()".includes(e) ? n += 7 : t[c] >= "A" && t[c] <= "Z" && e >= "a" && e <= "z" && (n += 6);
		}
		a === c && (n += 3), o += n, s = c, a++;
	}
	return a < n ? null : (o -= Math.max(0, (r - n) * .1), {
		score: o,
		matches: i
	});
}
function Un(e, t) {
	if (!t) return null;
	let n = 0, r = [];
	for (let i of e) {
		let e = Hn(i, t);
		if (!e) return null;
		n += e.score;
		for (let t of e.matches) r.push(t);
	}
	return {
		score: n,
		matches: r
	};
}
function Wn(e, t) {
	let n = null, r = [], i = [
		[t._lc.label, 12],
		[t._lc.type, 10],
		[t._lc.text, 3]
	];
	for (let [a, o] of i) {
		if (!a) continue;
		let i = Un(e, a);
		if (!i) continue;
		let s = i.score * o;
		(n === null || s > n) && (n = s, r = a === t._lc.label ? i.matches : []);
	}
	return n === null ? null : {
		score: n,
		matches: r
	};
}
function Gn(e) {
	return e.map((e) => ({
		item: e,
		_lc: {
			label: e.label.toLowerCase(),
			text: e.text.toLowerCase(),
			type: e.type?.toLowerCase() ?? ""
		}
	}));
}
var Kn = /* @__PURE__ */ new WeakMap();
function qn(e) {
	let t = Kn.get(e);
	return t || (t = /* @__PURE__ */ new Map(), Kn.set(e, t)), t;
}
function Jn(e, t, n = 30) {
	let r = t.toLowerCase().trim();
	if (!r) return [];
	let i = qn(e), a = i.get(r);
	if (a) return a.slice(0, n);
	i.size > 200 && i.clear();
	let o = r.split(/\s+/).filter(Boolean);
	if (o.length === 0) return [];
	let s = e;
	if (r.length > 1) {
		let e = r.slice(0, -1), t = i.get(e);
		t && (s = t.map((e) => ({
			item: e.item,
			_lc: {
				label: e.item.label.toLowerCase(),
				text: e.item.text.toLowerCase(),
				type: e.item.type?.toLowerCase() ?? ""
			}
		})));
	}
	let c = [];
	for (let e of s) {
		let t = Wn(o, e);
		t && c.push({
			item: e.item,
			score: t.score,
			matchIndices: t.matches
		});
	}
	return c.sort((e, t) => t.score - e.score), i.set(r, c), c.slice(0, n);
}
function Yn(e) {
	if (e) {
		Kn.delete(e);
		return;
	}
	Kn = /* @__PURE__ */ new WeakMap();
}
//#endregion
//#region src/composables/search/useFuzzySearch.ts
function Xn(e) {
	let t = typeof e.items == "function" ? e.items : () => e.items, n = e.debounceMs ?? 120, r = e.maxResults ?? 30, i = J(""), a = J(!1), o = J(!1), s = J(0), c = J(""), l = I(() => t()), u = I(() => Gn(l.value)), d;
	function f(e = d) {
		e !== void 0 && (clearTimeout(e), d === e && (d = void 0));
	}
	Z(i, (e, t, r) => {
		if (f(), !e || n <= 0) {
			c.value = e;
			return;
		}
		let i = setTimeout(() => {
			d === i && (c.value = e, d = void 0);
		}, n);
		d = i, r(() => f(i));
	}), Z(l, () => {
		f(), c.value = i.value, s.value = 0;
	}, { deep: !0 });
	let p = I(() => Jn(u.value, c.value, r));
	Z(p, () => {
		s.value = 0;
	});
	function m(t) {
		e.onSelect?.(t), h();
	}
	function h() {
		a.value = !1, o.value = !1, f(), i.value = "", c.value = "", s.value = 0, Yn(u.value);
	}
	function g() {
		a.value = !0;
	}
	function _() {
		o.value = !o.value;
	}
	function v(e) {
		switch (e.key) {
			case "ArrowDown":
				e.preventDefault(), s.value < p.value.length - 1 && s.value++;
				break;
			case "ArrowUp":
				e.preventDefault(), s.value > 0 && s.value--;
				break;
			case "Enter":
				e.preventDefault(), p.value[s.value] && m(p.value[s.value]);
				break;
			case "Escape":
				e.preventDefault(), o.value ? o.value = !1 : h();
				break;
		}
	}
	return ie(() => {
		f(), Yn(u.value);
	}, !0), {
		query: i,
		results: p,
		isOpen: a,
		isExpanded: o,
		selectedIndex: s,
		selectResult: m,
		close: h,
		open: g,
		toggleExpanded: _,
		onKeydown: v
	};
}
//#endregion
//#region src/components/dock/composables/useDockSearch.ts
function Zn(e) {
	let { dockState: t } = e, n = e.debounceMs ?? 120, r = e.maxResults ?? 30, i = J([]), a = null, o = e.items ? e.items : () => i.value;
	function s(t) {
		let n = t.item.id;
		e.ensureTargetWindow?.(n), e.scrollTo?.(n), e.onResultSelect?.(t);
	}
	let c = Xn({
		items: o,
		debounceMs: n,
		maxResults: r,
		onSelect: s
	});
	if (e.onSearch) {
		let t = e.onSearch;
		Z(() => c.query.value, (e) => {
			if (a?.abort(), !e) {
				i.value = [];
				return;
			}
			let n = new AbortController();
			a = n, t(e, n.signal).then((e) => {
				n.signal.aborted || (i.value = e);
			}).catch((e) => {
				n.signal.aborted || e?.name !== "AbortError" && (i.value = []);
			});
		});
	}
	let l = I(() => {
		let e = c.query.value;
		if (!e) return "";
		let t = c.results.value[0];
		if (!t) return "";
		let n = t.item.label;
		return n.toLowerCase().startsWith(e.toLowerCase()) && n.length > e.length ? n.slice(e.length) : "";
	});
	function u() {
		let e = l.value;
		e && (c.query.value = c.query.value + e);
	}
	let d = y(() => t), f = d.isHeld;
	function p() {
		f.value || (t.expand(), d.acquire(), c.open());
	}
	function m() {
		f.value && (c.close(), d.release());
	}
	let h = null;
	return e.collapseOnScroll && e.scrollContainer && (h = N(e.scrollContainer, {
		collapseOnScroll: !0,
		chromeRef: e.chromeRef
	})), ie(() => {
		a?.abort(), a = null;
	}), {
		fuzzy: c,
		autocompleteText: l,
		scrollChrome: h,
		armSearch: p,
		disarmSearch: m,
		acceptAutocomplete: u,
		isSearchArmed: f
	};
}
//#endregion
export { x as DOCK_CONTEXT_KEY, zn as DockBackgroundToggle, Rn as DockControl, On as DockCrossfade, Ln as DockLayer, Pn as DockLayerGroup, Vn as DockSeparator, yn as GlassDock, _ as provideDockContext, b as useDockContext, M as useDockCtaReceive, Zn as useDockSearch, S as useOptionalDockContext };
