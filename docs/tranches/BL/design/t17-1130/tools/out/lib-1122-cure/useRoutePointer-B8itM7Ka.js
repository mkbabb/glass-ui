import { n as e } from "./useReducedMotion-vCXA_vyM.js";
import { inject as t, onScopeDispose as n, provide as r, readonly as i, ref as a, toValue as o, watch as s } from "vue";
//#region src/composables/motion/pointer/useRoutePointer.ts
var c = Symbol("glass-ui:route-pointer");
function l(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function u(u = {}) {
	if (!u.fresh) {
		let e = t(c, null);
		if (e) return e;
	}
	let d = u.respectReducedMotion !== !1, f = typeof window < "u", p = d ? e() : a(!1), m = a({
		x: .5,
		y: .5
	}), h = a(!1);
	function g() {
		return p.value || o(u.paused) === !0;
	}
	function _(e) {
		if (g()) {
			h.value &&= !1;
			return;
		}
		let t = window.innerWidth || 1, n = window.innerHeight || 1;
		m.value = {
			x: l(e.clientX / t),
			y: l(e.clientY / n)
		}, h.value = !0;
	}
	function v() {
		h.value = !1;
	}
	let y = s(p, (e) => {
		e && (h.value = !1);
	}, { flush: "sync" });
	f && (window.addEventListener("pointermove", _, {
		capture: !0,
		passive: !0
	}), document.addEventListener("pointerleave", v), window.addEventListener("blur", v));
	function b() {
		f && (window.removeEventListener("pointermove", _, { capture: !0 }), document.removeEventListener("pointerleave", v), window.removeEventListener("blur", v), y());
	}
	n(b);
	let x = {
		pointer: i(m),
		active: i(h),
		dispose: b
	};
	return u.fresh || r(c, x), x;
}
//#endregion
export { u as t };
