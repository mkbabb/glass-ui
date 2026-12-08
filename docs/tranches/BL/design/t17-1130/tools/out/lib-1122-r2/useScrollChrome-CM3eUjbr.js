import { t as e } from "./asElement-CRnm6A2v.js";
import { t } from "./scrollReader-Brf5cQNo.js";
import { n } from "./useReducedMotion-vCXA_vyM.js";
import { t as r } from "./supportsCssTimeline-Di9gzleG.js";
import { onBeforeUnmount as i, onMounted as a, ref as o, toValue as s, watch as c } from "vue";
//#region src/composables/motion/scroll/useScrollTrigger.ts
function l(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function u(e, t) {
	if (typeof e == "number") return e;
	if ("fraction" in e) return l(e.fraction) * t.extent();
	let n = s(e.element);
	if (!(n instanceof HTMLElement)) return null;
	let r = t.target;
	if (r instanceof HTMLElement) {
		let e = n.getBoundingClientRect().top, i = r.getBoundingClientRect().top;
		return t.position() + (e - i);
	}
	return t.position() + n.getBoundingClientRect().top;
}
function d(e, d = {}) {
	let { triggers: f = [], flipDeltaPx: p = 8, trackProgress: m = !0, respectReducedMotion: h = !0, onCross: g, onEnter: _, onLeave: v } = d, y = o(0), b = o(null), x = o(0), S = h ? n() : o(!1), C = null, w = /* @__PURE__ */ new Map(), T = 0, E = 0, D = null, O = 0;
	function k(e, t) {
		return e.id ?? `trigger-${t}`;
	}
	function A(e) {
		if (!C) return;
		let t = C.position();
		if (m && !r()) {
			let e = C.extent(), n = e > 0 ? t / e : 0;
			y.value = S.value ? Math.round(l(n)) : l(n);
		}
		let n = E > 0 ? (e - E) / 1e3 : 0;
		n > 0 && (x.value = (t - T) / n);
		let i = t > T ? "down" : t < T ? "up" : null;
		i && i !== b.value ? (D !== i && (D = i, O = T), Math.abs(t - O) >= p && (b.value = i, D = null)) : i === b.value && (D = null);
		for (let e = 0; e < f.length; e++) {
			let n = f[e], r = u(n.at, C);
			if (r == null) continue;
			let i = k(n, e), a = w.get(i) ?? T >= r, o = t >= r;
			if (o === a) continue;
			w.set(i, o);
			let s = o ? "down" : "up", c = n.direction ?? "both";
			c !== "both" && c !== s || (g?.(i, s, t), s === "down" ? _?.(i) : v?.(i));
		}
		T = t, E = e;
	}
	function j(e) {
		A(typeof performance < "u" ? performance.now() : Date.now());
	}
	function M() {
		if (!C) return;
		let e = C.position();
		for (let t = 0; t < f.length; t++) {
			let n = f[t], r = u(n.at, C);
			r != null && w.set(k(n, t), e >= r);
		}
		if (T = e, m && !r()) {
			let t = C.extent(), n = t > 0 ? e / t : 0;
			y.value = S.value ? Math.round(l(n)) : l(n);
		}
		C.schedule();
	}
	function N(e) {
		C?.stop(), C = t(e, j), T = C.position(), E = 0;
		for (let e = 0; e < f.length; e++) {
			let t = f[e], n = u(t.at, C);
			n != null && w.set(k(t, e), T >= n);
		}
		M();
	}
	a(() => {
		N(s(e));
	}), c(() => s(e), (e) => N(e), { flush: "post" });
	let P = c(S, M, { flush: "sync" });
	return i(() => {
		C?.stop(), C = null, P();
	}), {
		progress: y,
		direction: b,
		velocity: x,
		recalculate: M
	};
}
//#endregion
//#region src/composables/motion/scroll/useScrollChrome.ts
function f(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function p(t, r = {}) {
	let { collapseOnScroll: a = !1, flipDeltaPx: l = 8, velocityGate: u, snapMidpoint: p = .5, collapseRangePx: m = 116, chromeRef: h, respectReducedMotion: g = !0, scrollStopMs: _ = 140 } = r, v = o(0), y = o(!1), b = g ? n() : o(!1), x = null, S = null, C = !1;
	function w() {
		if (h == null) return null;
		let t = s(h), n = e(t);
		return n == null && t != null && !C && (C = !0, console.warn("[useScrollChrome] chromeRef resolved to a non-element (a fragment-root component exposes a non-element `$el`); `--chrome-collapse-t` will not paint. Pass an element ref or expose the component's root element.")), n;
	}
	function T(e) {
		let t = b.value ? +(e >= p) : f(e);
		v.value = t, y.value = t >= p, w()?.style.setProperty("--chrome-collapse-t", String(t));
	}
	function E() {
		x && clearTimeout(x), x = setTimeout(() => {
			x = null;
			let e = +(v.value >= p);
			S = null, T(e);
		}, _);
	}
	let { direction: D, velocity: O, recalculate: k } = d(t, {
		flipDeltaPx: l,
		trackProgress: !1,
		respectReducedMotion: g,
		onCross: () => {}
	});
	function A(e, t, n) {
		if (!a || e == null) return;
		if (u != null && Math.abs(n) >= u) {
			S = null, T(+(e === "down")), E();
			return;
		}
		S ??= t - v.value * m;
		let r = m > 0 ? m : 1;
		T((t - S) / r), E();
	}
	function j() {
		let e = s(t);
		return e instanceof HTMLElement ? e.scrollTop : typeof window < "u" && (window.scrollY || window.pageYOffset) || 0;
	}
	c(() => D.value, () => {
		S = null;
	});
	let M = c(b, () => T(v.value), { flush: "sync" });
	c(() => O.value, (e) => {
		A(D.value, j(), e);
	});
	function N() {
		k(), S = null, T(v.value);
	}
	return i(() => {
		x && clearTimeout(x), x = null, M();
	}), {
		collapseT: v,
		collapsed: y,
		direction: D,
		recalculate: N
	};
}
//#endregion
export { d as n, p as t };
