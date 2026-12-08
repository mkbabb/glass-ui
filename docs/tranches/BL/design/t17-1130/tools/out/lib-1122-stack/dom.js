import { r as e } from "./root-scroll-lock-hPwz1o9z.js";
import { t } from "./useResizeObserver-Bv3nN46q.js";
import { t as n } from "./useTimer-C3yfti4C.js";
import { t as r } from "./useDragVelocity-Cvhd05f9.js";
import { n as i, t as a } from "./useResolveTokenColor-B2FfJnd9.js";
import { n as o, t as s } from "./useClipboard-D36OTaeT.js";
import { getCurrentScope as c, onMounted as l, onScopeDispose as u, readonly as d, ref as f, toValue as p, watch as m } from "vue";
//#region src/composables/dom/useTouchGate.ts
var h = /* @__PURE__ */ new Set(), g = !1;
function _(e) {
	for (let t of h) {
		if (!t.isActive()) continue;
		let n = t.controlEl();
		n && !e.composedPath().includes(n) && t.deactivate();
	}
}
function v() {
	g || typeof document > "u" || (document.addEventListener("touchstart", _, { passive: !0 }), g = !0);
}
function y() {
	h.size > 0 || !g || typeof document > "u" || (document.removeEventListener("touchstart", _), g = !1);
}
function b(e = 3e3) {
	let t = f(!1), r = typeof window < "u" && "ontouchstart" in window, i = null, a = null, o = !1, s = !1, l = n(() => {
		x();
	}, e, { immediate: !1 }), d = n(() => {
		o && i && (o = !1, a = null, _(i));
	}, 150, { immediate: !1 });
	function p() {
		l.stop();
	}
	function m() {
		d.stop(), o = !1, a = null;
	}
	function g() {
		p(), l.start(e);
	}
	function _(e) {
		t.value = !0, e.style.touchAction = "none", g();
	}
	function b(e) {
		if (s = e, e) {
			p();
			return;
		}
		g();
	}
	function x() {
		s || (p(), m(), t.value = !1, i &&= (i.style.touchAction = "", null));
	}
	function S(e, n) {
		return r ? (i = e, t.value ? (g(), !0) : (m(), o = !0, a = n, d.start(150), !1)) : !0;
	}
	function C(e) {
		if (!r || !o || a === null) return;
		let t = e.touches[0]?.clientY ?? 0;
		Math.abs(t - a) > 10 && m();
	}
	function w() {
		if (r) {
			if (o && i) {
				m(), _(i);
				return;
			}
			t.value && g();
		}
	}
	let T = {
		isActive: () => t.value,
		controlEl: () => i,
		deactivate: x
	};
	r && (h.add(T), v());
	function E() {
		p(), m(), r && (h.delete(T), y()), i &&= (i.style.touchAction = "", null);
	}
	return c() && u(E), {
		isActive: t,
		isTouchDevice: r,
		handleTouchStart: S,
		handleScrollCheck: C,
		handleTouchEnd: w,
		resetTimer: g,
		deactivate: x,
		suppressDeactivate: b
	};
}
//#endregion
//#region src/composables/dom/useTokenColor.ts
function x(e, t = {}) {
	let n = t.fallback ?? "", r = f(n), i = t.resolver ?? ((e, t) => getComputedStyle(t ?? document.documentElement).getPropertyValue(e));
	function a() {
		let r = p(e);
		if (!r || !t.resolver && typeof document > "u") return n;
		let a = (t.element ? p(t.element) : null) ?? (typeof document < "u" ? document.documentElement : void 0) ?? void 0;
		return i(r, a ?? void 0).trim() || n;
	}
	function o() {
		r.value = a();
	}
	if (o(), l(o), typeof document < "u") {
		let e = new MutationObserver(o);
		e.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["class"]
		});
		let t = typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
		t?.addEventListener?.("change", o), c() && u(() => {
			e.disconnect(), t?.removeEventListener?.("change", o);
		});
	}
	return m(() => p(e), o), t.element !== void 0 && m(() => p(t.element), o), {
		value: r,
		refresh: o
	};
}
//#endregion
//#region src/composables/dom/useUserInvalidAria.ts
function S(e = {}) {
	return { bind: (e) => {
		let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
			let t = e;
			if (!t?.checkValidity) return;
			let n = t.checkValidity();
			t.setAttribute("aria-invalid", n ? "false" : "true");
		}, r = (e) => {
			let r = e.target;
			r?.checkValidity && (t.add(r), n(r));
		}, i = (e) => {
			let r = e.target;
			!r?.checkValidity || !t.has(r) || r.checkValidity() && n(r);
		}, a = () => {
			let r = e.querySelectorAll("input, textarea, select");
			for (let e of r) e.checkValidity && (t.add(e), n(e));
		};
		return e.addEventListener("blur", r, !0), e.addEventListener("input", i, !0), e.addEventListener("submit", a, !0), () => {
			e.removeEventListener("blur", r, !0), e.removeEventListener("input", i, !0), e.removeEventListener("submit", a, !0);
		};
	} };
}
//#endregion
//#region src/composables/dom/useBreakpoint.ts
function C(e) {
	let t = f(!1), n = null;
	function r(e) {
		t.value = e.matches;
	}
	function i() {
		typeof window > "u" || !window.matchMedia || (n = window.matchMedia(e), t.value = n.matches, n.addEventListener("change", r));
	}
	function a() {
		n?.removeEventListener("change", r), n = null;
	}
	return c() && u(a), i(), {
		matches: d(t),
		stop: a
	};
}
//#endregion
//#region src/composables/dom/useIdleReady.ts
function w(e = {}) {
	let t = e.timeout ?? 2e3, n = f(!1), r = null, i = null, a = !1;
	function o() {
		a || n.value || (n.value = !0, e.onReady?.(), s());
	}
	function s() {
		r !== null && typeof window < "u" && "cancelIdleCallback" in window && (window.cancelIdleCallback(r), r = null), i !== null && (clearTimeout(i), i = null);
	}
	function l() {
		if (!a) {
			if (typeof window > "u") {
				o();
				return;
			}
			"requestIdleCallback" in window ? r = window.requestIdleCallback(o, { timeout: t }) : i = setTimeout(o, 0);
		}
	}
	l();
	function d() {
		a || (a = !0, s());
	}
	return c() && u(d), {
		ready: n,
		stop: d
	};
}
//#endregion
//#region src/composables/dom/useViewportReady.ts
function T(e, t = {}) {
	let n = t.rootMargin ?? "200px", r = t.idleTimeout ?? 1e4, i = t.threshold ?? .01, a = f(!1), o = null, s, l = null, d = null, p = !1;
	function h() {
		p || a.value || (a.value = !0, _());
	}
	function g() {
		if (!p) {
			if (typeof window > "u") {
				h();
				return;
			}
			"requestIdleCallback" in window ? l = window.requestIdleCallback(h, { timeout: r }) : d = setTimeout(h, 16);
		}
	}
	function _() {
		o &&= (o.disconnect(), null), l !== null && typeof window < "u" && "cancelIdleCallback" in window && (window.cancelIdleCallback(l), l = null), d !== null && (clearTimeout(d), d = null);
	}
	function v(e) {
		if (typeof window > "u" || !("IntersectionObserver" in window)) {
			g();
			return;
		}
		o = new IntersectionObserver((e) => {
			if (!p) {
				for (let t of e) if (t.isIntersecting) {
					g(), o?.disconnect(), o = null;
					break;
				}
			}
		}, {
			rootMargin: n,
			threshold: i
		}), o.observe(e);
	}
	function y(e) {
		p || a.value || s !== void 0 && s === e || (_(), s = e, e ? v(e) : g());
	}
	y(e.value);
	let b = m(e, (e) => {
		y(e);
	}, { flush: "post" });
	function x() {
		p || (p = !0, b(), _());
	}
	return c() && u(x), {
		ready: a,
		stop: x
	};
}
//#endregion
export { a as createTokenColorCache, i as resolveTokenColor, C as useBreakpoint, s as useClipboard, r as useDragVelocity, w as useIdleReady, t as useResizeObserver, e as useRootScrollLock, x as useTokenColor, b as useTouchGate, S as useUserInvalidAria, T as useViewportReady, o as writeClipboard };
