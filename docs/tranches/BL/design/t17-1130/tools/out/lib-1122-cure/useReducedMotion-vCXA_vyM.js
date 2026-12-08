import { getCurrentScope as e, onScopeDispose as t, readonly as n, shallowRef as r } from "vue";
//#region src/composables/motion/core/useReducedMotion.ts
var i = "(prefers-reduced-motion: reduce)", a = r(!1), o = n(a), s = null, c = null, l = !1, u = /* @__PURE__ */ new Set(), d = !1;
function f() {
	let e = s !== null && (d || u.size > 0);
	e === l || !s || (e ? s.addEventListener("change", m) : s.removeEventListener("change", m), l = e);
}
function p() {
	let e = typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia : null;
	return e === c ? s : (s && l && s.removeEventListener("change", m), s = e?.call(window, i) ?? null, c = e, l = !1, s);
}
function m(e) {
	e.currentTarget && e.currentTarget !== s || (a.value = e.matches);
}
function h() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(i).matches;
}
function g() {
	let n = e();
	n ? u.has(n) || (u.add(n), t(() => {
		u.delete(n), f();
	})) : d = !0;
	let r = p();
	return f(), a.value = r?.matches ?? !1, o;
}
//#endregion
export { g as n, h as t };
