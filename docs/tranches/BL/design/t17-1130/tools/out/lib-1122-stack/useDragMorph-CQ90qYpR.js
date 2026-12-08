import { t as e } from "./asElement-CRnm6A2v.js";
import { t } from "./motionTempo-BKtIIfEW.js";
import { i as n, n as r } from "./exitClock-CuEbxsmP.js";
import { n as i } from "./springPresets-Cbe0Voqg.js";
import { t as a } from "./useLiquidFlex-TJZmRqyY.js";
import { computed as o, onScopeDispose as s, readonly as c, ref as l, watch as u } from "vue";
import { Draggable as ee, NumericAnimation as d, SpringProgress as f, springTimingFunction as p } from "@mkbabb/keyframes.js";
//#region src/composables/motion/spring/springProjection.ts
var m = 48, h = .001, g = 5e-4, _ = 5;
function v(e, t) {
	let n = new f(e);
	n.target = 1;
	let r = 0;
	for (let e = g; e < _; e += g) Math.abs(1 - n.tickToTime(e)) >= t && (r = e);
	return n.dispose(), r;
}
function y(e) {
	let { settleBand: t, ...n } = e, r = v(n, h) * 49 / m;
	return Math.ceil(r * 100 - 1e-9) / 100;
}
//#endregion
//#region src/composables/motion/morph/useElementMorph.ts
function b(e) {
	let t = e.style.transitionProperty;
	return e.style.transitionProperty = "none", () => {
		e.style.transitionProperty = t;
	};
}
function x() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
var S = (e) => e < 0 ? 0 : e > 1 ? 1 : e, C = (e) => ({
	x: e.x,
	y: e.y,
	width: e.width,
	height: e.height
}), w = (e) => e.x + e.width / 2, T = (e) => e.y + e.height / 2, te = {
	translateX: 0,
	translateY: 0,
	scaleX: 1,
	scaleY: 1,
	opacity: 1,
	blur: 0,
	clock: 1
}, E = /* @__PURE__ */ new Map();
function ne(e) {
	let t = E.get(e);
	return t === void 0 && (t = y(i(e)), E.set(e, t)), t;
}
function re(a, o) {
	let ee = o.respectReducedMotion !== !1, f = o.channels?.opacity !== !1, m = Math.max(0, o.channels?.blur ?? 0), h = o.preset ?? "dock", { response: g, dampingFraction: _ } = i(h), v = ne(h), y = p({
		response: g,
		dampingFraction: _,
		maxDuration: v
	}), E = f && o.source !== "self" && o.destination === "self", re = null, D = null, O = null, k = null;
	function A(e) {
		O?.disconnect(), O = null, D = e, !(!e || typeof ResizeObserver != "function") && (O = new ResizeObserver(([e]) => {
			let t = e?.contentRect;
			t && t.width === 0 && t.height === 0 && A(null);
		}), O.observe(e));
	}
	let j = l(!1), M = l(0), ie = l(null), N = null, P = null, F = null, I = null, L = "", R = v * 1e3, z = null, B = null;
	function V() {
		let e = N;
		N = null, e?.stop(), k?.(), k = null;
	}
	function H() {
		B?.disconnect(), B = null;
	}
	function U(t) {
		let n = t ?? e(a.value);
		A(null), n && (n.style.transform = "", n.style.transformOrigin = "", f && (n.style.opacity = ""), n.style.filter = ""), z?.(), z = null;
	}
	function W() {
		let e = P;
		V(), H(), e ? U(e) : (z?.(), z = null), P = null, F = null, I = null, A(null), j.value = !1;
	}
	function G(e) {
		let t = e.style.transform;
		e.style.transform = "";
		let n = C(e.getBoundingClientRect());
		return e.style.transform = t, n;
	}
	function K(t, n) {
		if (t === "self") return n;
		let r = e(t.value);
		return r ? C(r.getBoundingClientRect()) : null;
	}
	function q(e) {
		let t = G(e), n = K(o.source, t), r = K(o.destination, t);
		return !n || !r ? null : {
			base: t,
			source: n,
			destination: r
		};
	}
	function J(e, t) {
		let n = S(t), { base: r, source: i, destination: a } = e, s = i.width + (a.width - i.width) * n, c = i.height + (a.height - i.height) * n, l = i.x + (a.x - i.x) * n, u = i.y + (a.y - i.y) * n, ee = r.width > 0 ? s / r.width : 1, d = r.height > 0 ? c / r.height : 1, p = o.source === "self", h = o.destination === "self", g = p === h ? 1 : p ? 1 - n : n, _ = p === h ? 0 : p ? m * n : m * (1 - n);
		return {
			translateX: l + s / 2 - w(r),
			translateY: u + c / 2 - T(r),
			scaleX: ee,
			scaleY: d,
			opacity: f ? g : 1,
			blur: _,
			clock: n
		};
	}
	function Y(e, t) {
		F = t, e.style.transform = `translate(${t.translateX}px, ${t.translateY}px) scale(${t.scaleX}, ${t.scaleY})`, e.style.transformOrigin = "center center", f && (e.style.opacity = String(S(t.opacity))), m > 0 && (e.style.filter = `blur(${Math.max(0, t.blur).toFixed(2)}px)`);
	}
	function X(e) {
		let { base: t, source: n, destination: r } = e;
		return [
			t.x,
			t.y,
			t.width,
			t.height,
			n.x,
			n.y,
			n.width,
			n.height,
			r.x,
			r.y,
			r.width,
			r.height
		].join(":");
	}
	function Z(e) {
		let { source: t, destination: n } = e;
		ie.value = {
			travelPx: Math.hypot(w(n) - w(t), T(n) - T(t)),
			scaleX: t.width > 0 ? n.width / t.width : 1,
			scaleY: t.height > 0 ? n.height / t.height : 1,
			durationMs: R
		};
	}
	function Q(e, t) {
		if (t && N !== t) return;
		N = null, H();
		let n = I ? J(I, 1) : null;
		U(e), f && n && (e.style.opacity = String(S(n.opacity))), E && n && n.opacity > 0 && A(e), P = null, F = null, M.value = 1, j.value = !1, o.onSettled?.();
	}
	function $(t, n, r, i, s) {
		let c = new d([{
			...n,
			clock: 0
		}, {
			...r,
			clock: 1
		}], {
			duration: s,
			timingFunction: y
		});
		N = c, c.play((n) => {
			if (N !== c) return;
			if (e(a.value) !== t) {
				W();
				return;
			}
			let r = S(n.clock), s = i + (1 - i) * r;
			M.value = s, Y(t, n), o.onFrame?.(s);
		}).then(() => Q(t, c));
	}
	function ae(t) {
		if (H(), typeof ResizeObserver > "u") return;
		B = new ResizeObserver(oe);
		let n = /* @__PURE__ */ new Set([t]);
		for (let t of [o.source, o.destination]) if (t !== "self") {
			let r = e(t.value);
			r && n.add(r);
		}
		n.forEach((e) => B?.observe(e));
	}
	function oe() {
		let e = P;
		if (!e || !j.value || !F || k) return;
		let t = q(e);
		if (!t) return;
		let n = X(t);
		if (n === L) return;
		L = n, I = t, Z(t);
		let r = F, i = M.value;
		V(), $(e, r, J(t, 1), i, Math.max(1, R * (1 - i)));
	}
	function se(t, r, i) {
		V(), H(), P = t, z ??= b(t), j.value = !0, k = n(i, (n) => {
			if (e(a.value) !== t) {
				W();
				return;
			}
			Y(t, {
				...r,
				opacity: r.opacity * (1 - n),
				blur: r.blur + (m - r.blur) * n
			});
		}, () => {
			k = null, F = null, e(a.value) === t ? ce() : W();
		});
	}
	function ce() {
		let n = e(a.value);
		if (!n) return;
		let i = o.source === "self" ? n : e(o.source.value), s = i !== re;
		if (re = i, k && P === n) return;
		let c = N !== null && P === n && F !== null, l = ee && x(), u = c && s ? F : !c && D === n && n.checkVisibility?.({ opacityProperty: !0 }) !== !1 ? te : null;
		if (A(null), E && u && !l && typeof requestAnimationFrame == "function") {
			let e = r(h, !1);
			if (e) {
				se(n, u, e);
				return;
			}
		}
		let d = c ? F : null;
		V(), c || (z?.(), z = b(n)), P = n, R = v * 1e3 * t(n);
		let f = q(n);
		if (!f) {
			j.value = !0, I = null, Q(n);
			return;
		}
		I = f, L = X(f), Z(f);
		let p = d ?? J(f, 0);
		if (Y(n, p), M.value = 0, j.value = !0, l || typeof requestAnimationFrame != "function") {
			Q(n);
			return;
		}
		ae(n), $(n, p, J(f, 1), 0, R);
	}
	function le(t) {
		let n = e(a.value);
		if (!n || j.value) return;
		A(null);
		let r = q(n);
		if (!r) {
			f && (n.style.opacity = t < 1 ? "0" : "1");
			return;
		}
		I = r, Y(n, J(r, t));
	}
	function ue(t, n) {
		let r = e(a.value);
		r && (V(), H(), A(null), P = r, z ??= b(r), r.style.transform = `translate(${t}px, ${n}px)`, r.style.transformOrigin = "center center");
	}
	let de = [o.source, o.destination].filter((e) => e !== "self"), fe = u(() => de.map((e) => e.value), () => {
		!P || !j.value || (ae(P), oe());
	}, { flush: "post" });
	return s(() => {
		fe(), W();
	}), {
		play: ce,
		cancel: W,
		clear: U,
		seat: le,
		offset: ue,
		refresh: oe,
		playing: c(j),
		progress: c(M),
		measurement: c(ie)
	};
}
//#endregion
//#region src/composables/motion/morph/useDragMorph.ts
function D() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function O(e) {
	let t = () => typeof e.axis == "function" ? e.axis() : e.axis, n = () => typeof e.snapTargets == "function" ? e.snapTargets() : e.snapTargets, r = e.respectReducedMotion !== !1, u = re(e.surface ?? e.handle, {
		source: "self",
		destination: "self",
		channels: { opacity: !1 },
		respectReducedMotion: !1
	}), d = l(!1), p = l(0), { response: m, dampingFraction: h } = i("dock"), g = null, _ = null, v = !1, y = 0, b = 0, x = 0, S = !1;
	function C(e) {
		y = e - A.value, t() === "y" ? u.offset(0, y) : u.offset(y, 0);
	}
	function w(t) {
		if (!F || d.value || !t.settled || P) return;
		P = !0, F = !1, S = !1, x = performance.now() + 400;
		let n = N(t.value);
		n != null && e.onSnap(n);
	}
	let T = null;
	function te() {
		let n = (e.surface ?? e.handle).value;
		if (!n) return null;
		let r = n.style.transform;
		n.style.transform = "";
		let i = n.getBoundingClientRect();
		n.style.transform = r;
		let a = t() === "y" ? i.top + i.height / 2 : i.left + i.width / 2;
		return Math.abs(a - A.value) >= .5 && (A.value = a, !P && F && !d.value && g && N(a) !== I && (P = !0, F = !1, g.target = a), S = P, g && C(g.value)), T?.takeRecords(), a;
	}
	function E(e) {
		b = 0;
		let t = g, n = te();
		if (!t || n === null) return;
		if (P && t.settled && Math.abs(t.value - n) < .5) {
			C(n), T?.disconnect(), b = requestAnimationFrame(() => {
				b = 0, v = !1, y = 0, u.clear();
			});
			return;
		}
		let r = !S && t.settled && e < x;
		P && !r && Math.abs(t.target - n) >= .5 && (t.target = n), b = requestAnimationFrame(E);
	}
	function ne() {
		if (g) return g;
		let e = new f({
			response: m,
			dampingFraction: h,
			respectReducedMotion: r
		});
		return g = e, _ = e.subscribe((t) => {
			p.value = t, v && C(t), r && D() || O.drive(M(t)), w(e);
		}), e.play(() => {}), e;
	}
	let O = a({
		from: 0,
		to: 1,
		axis: "width",
		squishLaw: "tanh",
		maxStretch: e.maxStretch ?? (() => 1.08)
	}), k = o(() => r && D() ? 1 : O.stretch.value), A = l(0), j = 0;
	function M(e) {
		let t = n();
		if (t.length < 2) return 0;
		let r = t[0].center, i = t[t.length - 1].center - r;
		if (i === 0) return 0;
		let a = (e - r) / i;
		return a < 0 ? 0 : a > 1 ? 1 : a;
	}
	function ie(e) {
		let t = n();
		if (t.length === 0) return null;
		let r = t[0], i = Math.abs(e - r.center);
		for (let n = 1; n < t.length; n++) {
			let a = t[n], o = Math.abs(e - a.center);
			o < i && (r = a, i = o);
		}
		return r;
	}
	let N = (e) => ie(e)?.value ?? null, P = !1, F = !1, I = null, L = null, R = null, z = null;
	function B() {
		z?.removeEventListener("pointerdown", Z, !0), z?.removeEventListener("click", X, !0), z = null, R?.(), R = null, L?.detach();
		let t = e.handle.value;
		t && (z = t, t.addEventListener("pointerdown", Z, !0), t.addEventListener("click", X, !0), V(t));
	}
	function V(e) {
		R?.();
		let r = n().map((e) => e.center);
		[H, U] = r.length ? [Math.min(...r), Math.max(...r)] : [-Infinity, Infinity], L = new ee({
			spring: ne(),
			axis: t(),
			snap: r,
			transform: (e) => W(e - j)
		}), R = L.attach(e);
	}
	let H = -Infinity, U = Infinity;
	function W(e) {
		let t = e > U ? U : e < H ? H : e;
		return t === e ? e : t + 4 * Math.tanh((e - t) / 4);
	}
	let G = null, K = null, q = 0, J = 0, Y = (e) => Math.hypot(e.clientX - q, e.clientY - J) >= 8;
	function X(e) {
		let t = K;
		K = null, !(!t || e.target !== e.currentTarget) && (e.stopPropagation(), t.dispatchEvent(new MouseEvent("click", e)));
	}
	function Z(n) {
		if (K = null, d.value) return;
		let r = n.currentTarget, i = (e.surface ?? e.handle).value;
		if (!i) return;
		b && cancelAnimationFrame(b), b = 0, T?.disconnect(), d.value = !0, P = !1, F = !0, v = !0;
		let a = n.target instanceof Element ? n.target.closest("button, [role]") : null;
		G = a !== r && r.contains(a) ? a : null, q = n.clientX, J = n.clientY;
		let o = t() === "y";
		o ? u.offset(0, y) : u.offset(y, 0);
		let s = i.getBoundingClientRect(), c = o ? s.top + s.height / 2 : s.left + s.width / 2;
		A.value = c - y, I = N(A.value), j = (o ? n.clientY : n.clientX) - c, V(r);
	}
	function Q(e) {
		G && Y(e) && (G = null), d.value && L?.dragging && g?.snap();
	}
	function $(t) {
		if (!d.value || (t.type === "pointercancel" && g && (g.target = A.value), K = t.type === "pointerup" && !Y(t) ? G : null, G = null, K && (P = !0, F = !1), d.value = !1, !g)) return;
		!g.settled && g.value === g.target && g.snap();
		let n = (e.surface ?? e.handle).value;
		n && (T ??= new MutationObserver(() => te()), T.observe(n, {
			attributes: !0,
			attributeFilter: ["style", "class"]
		})), w(g), b ||= requestAnimationFrame(E);
	}
	function ae() {
		typeof window > "u" || (window.addEventListener("pointermove", Q), window.addEventListener("pointerup", $), window.addEventListener("pointercancel", $));
	}
	function oe() {
		typeof window > "u" || (window.removeEventListener("pointermove", Q), window.removeEventListener("pointerup", $), window.removeEventListener("pointercancel", $));
	}
	function se() {
		d.value || B();
	}
	B(), ae();
	function ce() {
		b && cancelAnimationFrame(b), b = 0, T?.disconnect(), v = !1, y = 0, z?.removeEventListener("pointerdown", Z, !0), z?.removeEventListener("click", X, !0), z = null, R?.(), R = null, oe(), _?.(), _ = null, g?.dispose(), g = null, L?.dispose(), L = null, u.cancel(), u.clear();
	}
	return s(ce), {
		dragging: c(d),
		position: c(p),
		stretch: c(k),
		refresh: se,
		detach: ce
	};
}
//#endregion
export { re as i, b as n, x as r, O as t };
