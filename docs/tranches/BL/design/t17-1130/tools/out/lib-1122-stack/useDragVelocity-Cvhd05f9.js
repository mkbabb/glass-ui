import { onMounted as e, onScopeDispose as t, readonly as n, ref as r } from "vue";
//#region src/composables/dom/useDragVelocity.ts
function i() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function a(a) {
	let o = () => typeof a.axis == "function" ? a.axis() : a.axis ?? "x", s = a.gain ?? .06, c = a.clamp ?? .7, l = a.respectReducedMotion !== !1, u = r(!1), d = 0, f = 0, p = 0, m = 0, h = !1, g = 0, _ = 0;
	function v(e, t, n) {
		e && (e.style.setProperty("--atom-drag-v", `${t}`), e.style.setProperty("--flex-vel", n.toFixed(4)));
	}
	function y(e, t = 0) {
		v(a.host(), e, t), v(a.mirror?.() ?? null, e, t);
	}
	function b(e) {
		let t = Math.tanh(s * Math.abs(e));
		return t > c ? c : t;
	}
	function x(e) {
		if (!h) {
			d = 0;
			return;
		}
		let t = p ? e - p : 16.7;
		p = e;
		let n = g / t * 16.7, r = b(n);
		m = m * .65 + r * .35;
		let i = Math.tanh(Math.abs(n / 16.7 * 1e3) / 900), a = 1 - Math.exp(-t / 100);
		_ += (i - _) * a, g *= .6, y(Number(m.toFixed(4)), _), d = requestAnimationFrame(x);
	}
	function S(e) {
		if (!h) return;
		let t = o() === "y" ? e.clientY : e.clientX;
		g += t - f, f = t;
	}
	let C = null;
	function w(e) {
		if (h = !0, C = typeof e.pointerId == "number" ? e.pointerId : null, u.value = !0, f = o() === "y" ? e.clientY : e.clientX, p = 0, g = 0, m = 0, _ = 0, l && i()) {
			y(0);
			return;
		}
		typeof window < "u" && window.addEventListener("pointermove", S, { passive: !0 }), d ||= requestAnimationFrame(x);
	}
	function T() {
		h = !1, C = null, u.value = !1, d &&= (cancelAnimationFrame(d), 0), typeof window < "u" && window.removeEventListener("pointermove", S), m = 0, g = 0, _ = 0, y(0);
	}
	function E(e) {
		if (!h) return;
		let t = e.pointerId;
		C !== null && typeof t == "number" && t !== C || T();
	}
	let D = null;
	e(() => {
		D = a.host(), D && D.addEventListener("pointerdown", w);
	}), typeof window < "u" && (window.addEventListener("pointerup", E), window.addEventListener("pointercancel", E));
	function O() {
		T(), D?.removeEventListener("pointerdown", w), D = null, typeof window < "u" && (window.removeEventListener("pointerup", E), window.removeEventListener("pointercancel", E));
	}
	return t(O), {
		dragging: n(u),
		detach: O
	};
}
//#endregion
export { a as t };
