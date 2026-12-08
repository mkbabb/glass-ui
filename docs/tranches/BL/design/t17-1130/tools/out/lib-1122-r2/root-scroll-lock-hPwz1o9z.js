import { getCurrentScope as e, onScopeDispose as t, watch as n } from "vue";
//#region src/components/_shared/overlay/root-scroll-lock.ts
var r = 0, i = !1, a = !1, o = !1, s = !1, c = "", l = {
	left: "",
	right: ""
}, u = [
	"touchstart",
	"touchend",
	"touchcancel"
], d = ["touchend", "touchcancel"], f = {
	capture: !0,
	passive: !0
};
function p(e, t) {
	let n = e.composedPath()[0] ?? e.target;
	for (let e of t) n?.addEventListener(e, m, {
		passive: !0,
		once: !0
	});
}
function m(e) {
	if (i) {
		if (e.type === "touchstart") {
			o = !0, p(e, d);
			let t = s && r === 0 && e.touches.length === e.changedTouches.length;
			if (s = !1, t) return v();
		}
		a = e.touches.length > 0, !a && r === 0 && v();
	}
}
function h(e) {
	if (e.pointerType !== "touch" || !("ontouchstart" in window)) return;
	s = r === 0, a = !0, o = !1, p(e, u);
	let t = new MessageChannel();
	t.port1.onmessage = () => {
		t.port1.close(), g();
	}, t.port2.postMessage(null);
}
function g() {
	o || !i || (a = !1, r === 0 && v());
}
function _(e) {
	if (!(typeof window > "u")) {
		for (let t of u) e ? window.addEventListener(t, m, f) : window.removeEventListener(t, m, f);
		e ? window.addEventListener("pointerdown", h, f) : window.removeEventListener("pointerdown", h, f);
	}
}
function v() {
	if (!i) return;
	i = !1, a = !1, s = !1, _(!1);
	let e = document.documentElement;
	e.style.overflow = c, e.style.paddingLeft = l.left, e.style.paddingRight = l.right;
}
function y() {
	if (typeof document > "u") return !1;
	if (!i) {
		let e = document.documentElement;
		c = e.style.overflow, l = {
			left: e.style.paddingLeft,
			right: e.style.paddingRight
		};
		let t = e.getBoundingClientRect();
		e.style.overflow = "hidden";
		let n = e.getBoundingClientRect(), r = getComputedStyle(e), a = n.right - t.right, o = t.left - n.left;
		a > .5 && (e.style.paddingRight = `calc(${r.paddingRight} + ${a}px)`), o > .5 && (e.style.paddingLeft = `calc(${r.paddingLeft} + ${o}px)`), i = !0, _(!0);
	}
	return r += 1, !0;
}
function b() {
	typeof document > "u" || r === 0 || (--r, r === 0 && !a && v());
}
function x(r) {
	let i = !1, a = (e) => {
		e !== i && (i = e, e ? y() : b());
	};
	n(r, a, {
		immediate: !0,
		flush: "sync"
	}), e() && t(() => a(!1));
}
//#endregion
export { b as n, x as r, y as t };
