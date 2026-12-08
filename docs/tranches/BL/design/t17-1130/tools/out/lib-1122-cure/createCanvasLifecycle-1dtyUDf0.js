import { n as e } from "./useReducedMotion-vCXA_vyM.js";
import { n as t } from "./fieldPaint-Ci77oajZ.js";
import { watch as n } from "vue";
//#region src/composables/glass/webgl/backingSize.ts
function r(e, t, n) {
	let r = n && n.w > 0 && n.h > 0 ? {
		width: n.w,
		height: n.h
	} : e.getBoundingClientRect(), i = r.width, a = r.height, o = e.parentElement, s = 0, c = typeof getComputedStyle < "u";
	for (; (i === 0 || a === 0) && o && s < 3;) {
		let e = o.getBoundingClientRect();
		if (i ||= e.width, a ||= e.height, c) {
			let e = getComputedStyle(o);
			if (e.contain.includes("size") || e.containerType !== "normal" || e.position !== "static") break;
		}
		o = o.parentElement, s++;
	}
	let l = {
		w: Math.max(1, i),
		h: Math.max(1, a)
	}, u = Math.max(1, typeof t == "function" ? t(l) : t), d = Math.max(1, Math.round(l.w * u)), f = Math.max(1, Math.round(l.h * u)), p = e.width !== d || e.height !== f;
	return p && (e.width = d, e.height = f), {
		w: d,
		h: f,
		dpr: u,
		changed: p
	};
}
//#endregion
//#region src/composables/glass/webgl/visibility.ts
function i(e) {
	let { canvas: t } = e, n = typeof document < "u";
	function r() {
		document.hidden ? e.suspend("tab-hidden") : e.resume("tab-hidden");
	}
	n && document.addEventListener("visibilitychange", r), n && document.hidden && e.suspend("tab-hidden");
	let i = null;
	function a(t) {
		if (t.skipped) {
			e.suspend("off-screen");
			return;
		}
		e.resume("off-screen"), e.isArmed() && e.hasHooks() && e.resize(), e.wake();
	}
	function o() {
		let e = t.parentElement;
		if (!e) return null;
		if (typeof getComputedStyle > "u") return e;
		let n = e, r = 0;
		for (; n && r < 6;) {
			if (getComputedStyle(n).contentVisibility === "auto") return n;
			n = n.parentElement, r++;
		}
		return e;
	}
	function s() {
		if (i) return;
		let e = o();
		e && (i = e, e.addEventListener("contentvisibilityautostatechange", a));
	}
	function c() {
		i?.removeEventListener("contentvisibilityautostatechange", a), i = null;
	}
	let l = null, u = !1, d = !1, f = 0;
	function p() {
		d || (d = !0, e.resize(), typeof requestAnimationFrame < "u" && (f = requestAnimationFrame(() => {
			f = 0, !(e.isDisposed() || u) && (e.resize(), f = requestAnimationFrame(() => {
				f = 0, !e.isDisposed() && !u && e.resize();
			}));
		})), typeof ResizeObserver < "u" && !l && (l = new ResizeObserver((t) => {
			if (e.isDisposed()) return;
			let n = t?.[t.length - 1]?.contentRect;
			u = !0, e.resize(n ? {
				w: n.width,
				h: n.height
			} : void 0);
		}), l.observe(t)));
	}
	let m = null, h = !1;
	function g() {
		!e.composeIntersectionPark || m || typeof IntersectionObserver > "u" || (m = new IntersectionObserver((t) => {
			let n = t[t.length - 1];
			n && (n.isIntersecting || n.intersectionRatio > 0 ? h && (h = !1, e.resume("off-screen-io"), e.isArmed() && e.hasHooks() && e.resize(), e.wake()) : (h = !0, e.suspend("off-screen-io")));
		}, {
			rootMargin: e.intersectionRootMargin ?? "256px",
			threshold: 0
		}), m.observe(t));
	}
	function _() {
		m?.disconnect(), m = null;
	}
	function v() {
		s(), g();
	}
	let y = !1, b = null, x = 0, S = e.revealBloom && !e.isReducedMotion() && typeof t.setAttribute == "function" && typeof t.removeAttribute == "function";
	S && t.setAttribute("data-substrate-reveal-held", "");
	function C() {
		S && (S = !1, t.removeAttribute("data-substrate-reveal-held"));
	}
	function w() {
		y || (y = !0, b?.disconnect(), b = null, !(e.isDisposed() || typeof t.setAttribute != "function") && (t.setAttribute("data-substrate-reveal", ""), C()));
	}
	function T() {
		if (!(!e.revealBloom || y) && typeof t.setAttribute == "function") {
			if (e.isReducedMotion()) {
				C();
				return;
			}
			if (typeof IntersectionObserver > "u") {
				typeof requestAnimationFrame < "u" ? x = requestAnimationFrame(() => {
					x = 0, e.isDisposed() || w();
				}) : w();
				return;
			}
			b = new IntersectionObserver((e) => {
				let t = e[e.length - 1];
				t && (t.isIntersecting || t.intersectionRatio > 0) && w();
			}, { threshold: 0 }), b.observe(t);
		}
	}
	function E() {
		typeof cancelAnimationFrame < "u" && (f && cancelAnimationFrame(f), x && cancelAnimationFrame(x)), f = 0, x = 0, n && document.removeEventListener("visibilitychange", r), c(), _(), b?.disconnect(), b = null, C(), l?.disconnect(), l = null;
	}
	return {
		presize: p,
		bindPark: v,
		armRevealBloom: T,
		dispose: E
	};
}
var a = 2e3, o = 400, s = 50;
function c(c) {
	let { canvas: l, buildContext: u } = c, d = c.respectReducedMotion ?? c.mode !== "capture", f = c.dprPolicy, p = c.composeIntersectionPark ?? !1, m;
	function h(e) {
		e && (m = e);
		let t = r(l, f, m);
		c.resize(t), t.changed && x && b && L();
	}
	let g = h, _ = /* @__PURE__ */ new Set();
	c.mode === "capture" && _.add("manual");
	let v = () => _.size === 0, y = 0, b = null, x = !1, S = !1, C = d ? e() : null, w = C?.value ?? !1, T = 0, E = 0, D = [], O = 1, k = 1, A = 1, j = 0;
	function M(e, t) {
		k = O, A = e, j = t;
	}
	function N(e) {
		O = k = A = e;
	}
	function ee(e) {
		if (E) {
			let t = Math.max(0, e - E);
			D.push(t), D.length > 3 && D.shift();
			let n = Math.min(1, (e - j) / o), r = k + (A - k) * n * n * (3 - 2 * n);
			T += (O + r) / 2 * (t / 1e3), O = r;
		}
		return E = e, T;
	}
	function P() {
		y = 0, E = 0, D.length = 0, _.has("manual") && N(0);
	}
	function F() {
		P(), b?.settling?.() && W();
	}
	function te() {
		let e = [...D].sort((e, t) => e - t);
		return e[e.length >> 1] ?? 0;
	}
	let ne = () => {
		let e = te();
		return y !== 0 && O > 0 && !w && !b?.wallClock && e > 0 && e <= s;
	}, re = () => A === 0 && O > 0 && _.size === 1 && _.has("manual");
	function I() {
		let e = re();
		if (!v() && !e || !b) return F();
		let t = ee(performance.now()), n = b.time ? b.time(t) : t;
		b.frame(n), B(), (e ? O > 0 : !w && b.shouldContinue() || (b.settling?.() ?? !1)) ? y = requestAnimationFrame(I) : F();
	}
	function L() {
		if (!(!x || y || !b)) {
			if (!v()) return R = !0, W();
			w ? I() : y = requestAnimationFrame(I);
		}
	}
	let R = !0, z = null;
	function B() {
		t(l), z = V(), R = !1;
	}
	let V = () => {
		let e = typeof document < "u" ? document.timeline?.currentTime : null;
		return typeof e == "number" ? e : null;
	}, ie = () => {
		let e = V();
		return e !== null && e === z;
	}, H = 0, U = () => _.size === 1 && _.has("manual") && c.mode !== "capture";
	function W() {
		H || !U() || (H = requestAnimationFrame(() => {
			H = 0, !(!x || S || y || !b || !U()) && (b.frame(b.time ? b.time(T) : T), B(), b.settling?.() && W());
		}));
	}
	function ae(e) {
		e !== w && (w = e, e ? (cancelAnimationFrame(y), P(), _.has("manual") || N(1), x && v() && b && I()) : x && v() && b?.shouldContinue() && L());
	}
	let oe = C ? n(C, ae, { flush: "sync" }) : () => {};
	function G(e = "manual") {
		if (_.has(e)) return;
		let t = v(), n = re(), r = e === "manual" && t && ne();
		_.add(e), r ? M(0, performance.now()) : t || n ? (cancelAnimationFrame(y), F()) : e === "manual" && N(0);
	}
	function K(e = "manual") {
		let t = !v();
		if (_.delete(e), e === "manual" && (w ? N(1) : M(1, performance.now())), !(!x || !b)) if (t && v()) {
			if (y) return;
			ie() ? y = requestAnimationFrame(I) : I();
		} else (R || b.settling?.()) && W();
	}
	let q = i({
		canvas: l,
		suspend: G,
		resume: K,
		resize: g,
		wake: () => {
			v() && L();
		},
		isArmed: () => x,
		hasHooks: () => b !== null,
		isDisposed: () => S,
		isReducedMotion: () => w,
		composeIntersectionPark: p,
		intersectionRootMargin: c.intersectionRootMargin,
		revealBloom: c.revealBloom ?? !1
	});
	function J() {
		b = u(), g();
	}
	let Y = [], X = 0, Z = !1, se = () => typeof performance < "u" ? performance.now() : Date.now();
	function Q() {
		X &&= (clearTimeout(X), 0);
	}
	function $() {
		x || S || (c.bindContextEvents?.(() => {
			S || Z || (Q(), X = setTimeout(() => {
				if (X = 0, !(S || Z)) try {
					J(), c.onContextStateChange?.("restored"), L();
				} catch (e) {
					b = null, c.onContextError?.(e instanceof Error ? e : Error(String(e)));
				}
			}, 100));
		}, () => {
			b = null, cancelAnimationFrame(y), P(), c.onContextStateChange?.("lost"), Q();
			let e = se();
			Y.push(e), Y = Y.filter((t) => e - t <= a), Y.length <= 1 && (Z = !1), Y.length > 3 && !Z && (Z = !0, c.onContextError?.(/* @__PURE__ */ Error("[Canvas] repeated context loss; rendering is parked")));
		}), q.presize(), J(), q.bindPark(), x = !0, q.armRevealBloom(), v() ? w ? I() : y = requestAnimationFrame(I) : W());
	}
	function ce(e) {
		x || $(), b && (b.frame(e), t(l));
	}
	function le() {
		S = !0, cancelAnimationFrame(y), cancelAnimationFrame(H), y = 0, H = 0, Q(), oe(), q.dispose(), c.unbindContextEvents?.(), b?.teardown?.(), b = null, _.clear();
	}
	return c.mode === "capture" && $(), {
		arm: $,
		presize: q.presize,
		suspend: G,
		resume: K,
		wake: L,
		renderAt: ce,
		dispose: le,
		get armed() {
			return x;
		},
		get disposed() {
			return S;
		},
		get running() {
			return v();
		},
		get reducedMotion() {
			return w;
		},
		get contextHeld() {
			return Z;
		}
	};
}
//#endregion
export { r as n, c as t };
