import { n as e } from "./springPresets-Cbe0Voqg.js";
import { n as t } from "./useReducedMotion-vCXA_vyM.js";
import { n } from "./constants-Dk96HZHu.js";
import { onScopeDispose as r, readonly as i, ref as a, watch as o } from "vue";
//#region src/composables/motion/morph/useLeadTrail.ts
var s = .08, c = 8, l = .3, u = 2, d = 40;
function f(e, t, n) {
	let r = e * t;
	return r > n ? n : r < -n ? -n : r;
}
function p(p = {}) {
	let m = e("dock"), h = 2 * Math.PI / m.response, g = m.dampingFraction, _ = p.tau ?? s, v = () => typeof p.ceil == "function" ? p.ceil() : p.ceil ?? Infinity, y = p.respectReducedMotion !== !1, b = p.onFrame, x = a(0), S = a(0), C = a(!0), w = 0, T = 0, E = 0, D = 0, O = 0, k = y ? t() : a(!1), A = typeof window < "u" && typeof window.requestAnimationFrame == "function";
	function j() {
		let e = w - f(T, _, v());
		return {
			lead: w,
			trail: e,
			velocity: T,
			lo: Math.min(w, e),
			hi: Math.max(w, e),
			settled: C.value
		};
	}
	function M() {
		let e = j();
		x.value = e.lead, S.value = e.trail, b?.(e);
	}
	function N() {
		return Math.abs(w - E) < l && Math.abs(T) < u;
	}
	function P() {
		D &&= (cancelAnimationFrame(D), 0);
	}
	function F(e) {
		let t = O ? Math.min(e - O, d) : n;
		O = e;
		let r = t / 1e3 / c;
		for (let e = 0; e < c; e++) {
			let e = -h * h * (w - E) - 2 * g * h * T;
			T += e * r, w += T * r;
		}
		if (M(), N()) {
			w = E, T = 0, C.value = !0, M(), P();
			return;
		}
		D = requestAnimationFrame(F);
	}
	function I() {
		if (!A) {
			M();
			return;
		}
		D ||= (O = 0, requestAnimationFrame(F));
	}
	function L(e) {
		if (Number.isFinite(e)) {
			if (E = e, k.value) {
				R(e);
				return;
			}
			C.value = !1, I();
		}
	}
	function R(e) {
		Number.isFinite(e) && (P(), E = e, w = e, T = 0, C.value = !0, M());
	}
	let z = o(k, (e) => {
		e && R(E);
	}, { flush: "sync" });
	function B() {
		P(), z();
	}
	return r(B), {
		lead: i(x),
		trail: i(S),
		settled: i(C),
		drive: L,
		seat: R,
		dispose: B
	};
}
//#endregion
export { p as n, f as t };
