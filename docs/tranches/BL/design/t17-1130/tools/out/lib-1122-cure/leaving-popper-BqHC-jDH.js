import { n as e } from "./outside-DvAwLNOn.js";
import { computed as t, onBeforeUnmount as n, shallowRef as r, watch as i } from "vue";
//#region src/components/_shared/overlay/anchor.ts
var a = /* @__PURE__ */ new WeakMap();
function o(e) {
	if (!e) return;
	let t = a.get(e);
	return t || (t = {
		contextElement: e,
		getBoundingClientRect: () => s(e)
	}, a.set(e, t)), t;
}
function s(e) {
	let t = e.getBoundingClientRect(), n = getComputedStyle(e), [r = 1, i = r] = (n.scale ?? "none").split(" ").map(Number);
	if (!(r > 0 && i > 0) || r === 1 && i === 1) return t;
	let [a, o] = n.transformOrigin.split(" ").map(Number.parseFloat), s = Number.parseFloat(n.width) || t.width / r, c = Number.parseFloat(n.height) || t.height / i, l = n.boxSizing === "border-box" && s > 0 ? a / s : .5, u = n.boxSizing === "border-box" && c > 0 ? o / c : .5, d = t.width / r, f = t.height / i;
	return new DOMRect(t.left - (d - t.width) * l, t.top - (f - t.height) * u, d, f);
}
//#endregion
//#region src/components/_shared/overlay/leaving-popper.ts
function c(a) {
	let o = r(null), s = null, c = null, u = [], d = !1, f = 0, p = (e = a.content()) => e instanceof Element && e.isConnected ? e : null, m = (e) => {
		let t = e?.closest("[data-slot=\"menu-sub-content\"]")?.getAttribute("aria-labelledby");
		return !e || p()?.contains(e) ? e : m(t ? document.getElementById(t) : null);
	}, h = () => a.trigger() ?? (c instanceof HTMLElement ? c : null), g = (e = document.activeElement) => e === document.body || !!m(e), _ = (e) => e.focus({
		preventScroll: !0,
		focusVisible: !a.quiet?.() && void 0
	}), v = () => {
		let e = o.value;
		if (!e || !p() || a.open() && e.glide(a.anchor())) return b();
		a.open() ? o.value = { ...e } : e.read(), f = requestAnimationFrame(v);
	}, y = (e) => o.value?.follow(e), b = () => {
		o.value = null, cancelAnimationFrame(f), removeEventListener("scroll", y, { capture: !0 });
	};
	return i(a.open, (e) => {
		let t = document.activeElement;
		if (e) {
			p() ? u.forEach((e) => e.setAttribute("aria-hidden", "true")) : b(), u = [], d = !1, c = t;
			return;
		}
		o.value ??= l(a.anchor()), cancelAnimationFrame(f), o.value && (f = requestAnimationFrame(v), addEventListener("scroll", y, {
			capture: !0,
			passive: !0
		})), s = d ? null : m(t);
	}, { flush: "sync" }), i(a.open, (e) => {
		let t = h();
		if (e) s?.isConnected && document.activeElement === t && s.focus({ preventScroll: !0 }), s = null;
		else if (t && s && g()) {
			for (let e = t; e; e = e.parentElement) e.matches("[aria-hidden=\"true\"][data-aria-hidden]") && (e.removeAttribute("aria-hidden"), u.push(e));
			_(t);
		}
	}, { flush: "post" }), n(b), {
		reference: t(() => o.value ?? a.anchor() ?? void 0),
		inert: t(() => a.open() ? void 0 : ""),
		outside: (t) => {
			e(t, a.trigger()), t.defaultPrevented || (d = !0);
		},
		closeAutoFocus: (e) => {
			let t = h();
			e.defaultPrevented || !t || (e.preventDefault(), !d && g() && _(t));
		}
	};
}
function l(e) {
	if (!e) return null;
	let t = e instanceof Element ? e : e.contextElement, n = () => {
		let e = "";
		for (let n = t?.parentElement; n; n = n.parentElement) e += `${n.scrollTop} ${n.scrollLeft} `;
		return e;
	}, [r, i] = [e.getBoundingClientRect(), n()], a = new DOMRect(r.x, r.y, r.width, r.height), o = [
		"x",
		"y",
		"width",
		"height"
	];
	return {
		contextElement: t,
		getBoundingClientRect: () => a,
		read: () => r = n() === i ? e.getBoundingClientRect() : r,
		follow: (o) => {
			if (!t || !o.target.contains(t)) return;
			let s = e.getBoundingClientRect();
			a.x += s.x - r.x, a.y += s.y - r.y, [r, i] = [s, n()];
		},
		glide: (e) => {
			let t = e?.getBoundingClientRect() ?? a;
			return o.forEach((e) => a[e] += (t[e] - a[e]) / 3), o.every((e) => Math.abs(t[e] - a[e]) < .2);
		}
	};
}
//#endregion
export { o as n, c as t };
