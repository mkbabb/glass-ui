import { r as e } from "./root-scroll-lock-hPwz1o9z.js";
import { computed as t, onBeforeUnmount as n, shallowRef as r, watch as i } from "vue";
//#region src/components/_shared/overlay/sheet-width.ts
var a = "(width < 30rem)";
function o(e) {
	let t = r(!1), o = null, s = () => {
		t.value = o?.matches ?? !1;
	}, c = () => {
		o?.removeEventListener("change", s), o = null;
	};
	return i(e, (e) => {
		c(), e && (typeof window < "u" && typeof window.matchMedia == "function" && (o = window.matchMedia(a), o.addEventListener("change", s)), s());
	}, {
		immediate: !0,
		flush: "sync"
	}), n(c), t;
}
//#endregion
//#region src/components/_shared/overlay/outside.ts
var s = "(pointer: coarse)", c = "", l = !1;
function u(e) {
	c = e.pointerType;
}
function d() {
	l || typeof document > "u" || (document.addEventListener("pointerdown", u, {
		capture: !0,
		passive: !0
	}), l = !0);
}
function f() {
	return c === "touch" || typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(s).matches;
}
function p(n, a = () => !1) {
	d();
	let s = o(n), c = r(!1);
	i(n, (e) => {
		e && (c.value = f());
	}, {
		immediate: !0,
		flush: "sync"
	});
	let l = t(() => n() && c.value), u = t(() => l.value && !a());
	return e(() => u.value), {
		sheet: s,
		layer: l,
		held: u
	};
}
function m() {}
function h(e, t = {}) {
	return {
		...t,
		"data-slot": "overlay-outside",
		"data-dismissable-layer": "",
		"aria-hidden": "true",
		style: {
			position: "fixed",
			inset: "0",
			zIndex: e,
			pointerEvents: "auto"
		},
		onClick: m
	};
}
function g(e, t) {
	let { detail: n } = e;
	t && n?.originalEvent?.composedPath().includes(t) && e.preventDefault();
}
//#endregion
export { o as a, p as i, g as n, h as r, m as t };
