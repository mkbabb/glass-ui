import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./motionTempo-BKtIIfEW.js";
import { i as n, n as r, t as i } from "./exitClock-CuEbxsmP.js";
import { n as a } from "./springPresets-Cbe0Voqg.js";
import { t as o } from "./resolve-DdrNvBby.js";
import { a as s, c, f as l, i as u, l as d, m as f, o as p, r as m, s as h, t as g, u as _ } from "./held-leave-BZFIqaIH.js";
import { t as v } from "./useSpringMount-CbYuZalL.js";
import { n as y, t as ee } from "./useReducedMotion-vCXA_vyM.js";
import { n as te, r as b, t as ne } from "./modal-layers-CwaSqzkc.js";
import { t as x } from "./exit-press-BLhyAe91.js";
import { i as re, n as ie } from "./outside-DvAwLNOn.js";
import { t as S } from "./shortcuts-DXJ_GPw2.js";
import { t as C } from "./useMotionAxis-D-rtIhca.js";
import { computed as w, createBlock as T, createCommentVNode as E, createElementBlock as D, createElementVNode as O, createVNode as k, defineComponent as A, mergeProps as ae, nextTick as j, normalizeStyle as oe, onScopeDispose as M, openBlock as N, ref as P, renderSlot as se, unref as F, watch as I, withCtx as L } from "vue";
import { DialogClose as ce, DialogContent as R, DialogPortal as le, useForwardPropsEmits as ue } from "reka-ui";
import { RAFPlayback as de, SpringProgress as fe } from "@mkbabb/keyframes.js";
//#region src/components/sheet/detents/projection.ts
function z(e) {
	return 2 * Math.PI / e;
}
function B(e) {
	let t = z(e.response), n = e.dampingFraction * t;
	return !Number.isFinite(n) || n <= 0 ? 0 : -Math.log(e.settleBand) / n;
}
function V(e, t) {
	return e * B(t);
}
function H(e, t, n) {
	return e + V(t, n);
}
function U(e, t) {
	let n = t[0], r = Math.abs(e - n);
	for (let i of t) {
		let t = Math.abs(e - i);
		t < r && (n = i, r = t);
	}
	return n;
}
function W(e, t, n, r) {
	return U(H(e, t, r), [0, ...n]);
}
//#endregion
//#region src/components/sheet/detents/travel.ts
var G = 1e3 / 120, K = 360, q = 1e3 / 60;
function pe(e) {
	let t = new fe({
		response: e.response,
		dampingFraction: e.dampingFraction,
		initial: e.from,
		initialVelocity: e.velocity,
		respectReducedMotion: !1
	});
	t.target = e.to;
	let n = (e) => Math.min(1, Math.max(0, e)), r = (t) => e.to === 1 ? t >= 1 : t <= 0, i = [n(e.from)], a = [e.velocity];
	for (let e = 0; e < K && !t.settled; e += 1) {
		let e = t.tickDt(G);
		if (r(e)) break;
		i.push(n(e)), a.push(t.velocity);
	}
	return t.dispose(), i.push(e.to), a.push(0), {
		q: i,
		v: a
	};
}
function me(e, t, n, r, i) {
	if (Math.abs(e - n) < 1e-4) return () => ({
		value: n,
		velocity: 0
	});
	let a = new fe({
		response: r,
		dampingFraction: i,
		initial: e,
		initialVelocity: t,
		respectReducedMotion: !1
	});
	a.target = n;
	let o = Math.sign(e - n), s = [e], c = [t];
	for (let e = 0; e < K && !a.settled; e += 1) {
		let e = a.tickDt(G);
		s.push(Math.sign(e - n) === o ? e : n), c.push(a.velocity);
	}
	return a.dispose(), (e) => {
		let t = Math.max(0, e / G), r = Math.floor(t);
		if (r >= s.length - 1) return {
			value: n,
			velocity: 0
		};
		let i = t - r;
		return {
			value: s[r] + (s[r + 1] - s[r]) * i,
			velocity: c[r] + (c[r + 1] - c[r]) * i
		};
	};
}
function he(e, t, n, r) {
	if (!(t > 0)) return e;
	let i = new fe({
		response: n,
		dampingFraction: r,
		initial: e,
		initialVelocity: t,
		respectReducedMotion: !1
	});
	i.target = 0;
	let a = e;
	for (let e = 0; e < K && !i.settled && (a = Math.max(a, i.tickDt(G)), !(i.velocity <= 0)); e += 1);
	return i.dispose(), a;
}
function ge(e, t) {
	let n = e.getBoundingClientRect(), r = t === "bottom" ? window.innerHeight - n.top : t === "top" ? n.bottom : t === "right" ? window.innerWidth - n.left : n.right;
	return Math.max(0, r);
}
function _e(e, t) {
	let n = Math.round(t * 1e3) / 1e3 || 0;
	switch (e) {
		case "bottom": return `translateY(${n}px)`;
		case "top": return `translateY(${-n}px)`;
		case "right": return `translateX(${n}px)`;
		case "left": return `translateX(${-n}px)`;
	}
}
var J = [
	"top",
	"left",
	"width",
	"height",
	"right",
	"bottom"
];
function ve(e) {
	let t = e.getBoundingClientRect(), n = {
		top: `${t.top}px`,
		left: `${t.left}px`,
		width: `${t.width}px`,
		height: `${t.height}px`,
		right: "auto",
		bottom: "auto"
	};
	for (let t of J) e.style.setProperty(t, n[t]);
	return () => {
		for (let t of J) e.style.removeProperty(t);
	};
}
function ye(e) {
	return !!e && typeof e.plate.animate == "function";
}
function Y(e, t, n) {
	let r = e.q.length - 1, i = Math.min(r, Math.max(0, t / G)), a = Math.min(r - 1, Math.floor(i)), o = i - a;
	return {
		q: e.q[a] + (e.q[a + 1] - e.q[a]) * o,
		velocity: n ? 0 : e.v[a] + (e.v[a + 1] - e.v[a]) * o,
		ms: i * G
	};
}
function be(e, t, n) {
	let r = pe(e), a = (r.q.length - 1) * G, o = e.from > 0 ? performance.now() : null, s = 0, c = 0, l = !1, u = !1, d = (e) => {
		if (c = 0, !(l || u)) {
			if (s = Math.min(a, o === null ? q : s + i(e, o)), o = Math.max(e, o ?? e), t(Y(r, s, !1).q), s >= a) {
				l = !0, n();
				return;
			}
			c = requestAnimationFrame(d);
		}
	};
	t(r.q[0]), c = requestAnimationFrame(d);
	let f = () => {
		c && cancelAnimationFrame(c), c = 0;
	};
	return {
		to: e.to,
		now: () => Y(r, s, u),
		hold() {
			return l || u || o === null ? !1 : (u = !0, f(), !0);
		},
		stop() {
			l = !0, f();
		}
	};
}
function xe(e, t, n) {
	let r = pe(t), i = r.q.length - 1, a = ge(e.plate, t.side), o = (e) => _e(t.side, (1 - e) * a), s = r.q.map((e, t) => ({
		offset: t / i,
		transform: o(e)
	})), c = r.q.map((e, n) => ({
		offset: n / i,
		opacity: String(t.scrim(e, n * G))
	})), l = {
		duration: i * G,
		easing: "linear",
		fill: t.to === 0 ? "both" : "backwards"
	}, u = e.halo ? ve(e.halo) : () => {}, d = e.plate.animate(s, l), f = [e.halo?.animate(s, l), e.scrim?.animate(c, l)].filter((e) => !!e), p = !1, m = !1, h = !1, g = 0, _ = (e) => {
		let t = document.timeline?.currentTime;
		for (let n of [d, ...f]) typeof t == "number" ? n.startTime = t - e : n.play();
	}, v = 0;
	if (t.from > 0) _(0);
	else if (typeof requestAnimationFrame == "function") {
		d.pause();
		for (let e of f) e.pause();
		v = requestAnimationFrame(() => {
			v = 0, p || _(q);
		});
	}
	let y = () => {
		v && cancelAnimationFrame(v), v = 0, d.cancel();
		for (let e of f) e.cancel();
		u();
	};
	return d.finished.then(() => {
		if (!p) {
			if (t.to === 1) {
				p = !0, h = !0, y(), n();
				return;
			}
			g = requestAnimationFrame(() => {
				g = 0, !p && (p = !0, n());
			});
		}
	}, () => {}), {
		to: t.to,
		now: () => Y(r, h ? i * G : Number(d.currentTime ?? 0), m),
		hold() {
			if (p || m || v) return !1;
			m = !0;
			let e = Number(d.currentTime ?? 0), t = Math.min(i * G, Math.max(0, e));
			for (let e of [d, ...f]) e.pause(), e.currentTime = t;
			return !0;
		},
		stop() {
			if (p) {
				t.to === 0 && y();
				return;
			}
			p = !0, g && cancelAnimationFrame(g), y();
		}
	};
}
//#endregion
//#region src/components/sheet/detents/use.ts
var X = {
	travel: "bloom",
	rung: "dock"
};
function Se(e, t) {
	let n = new de(), r = 0;
	return {
		run() {
			let a = e();
			if (a) {
				if (a.settled) return t(a.value, a);
				n.running || (r = performance.now(), n.loop((n) => {
					let a = e();
					return a ? (t(a.tickDt(i(n, r)), a), r = Math.max(n, r), !a.settled) : !1;
				}));
			}
		},
		stop: () => n.stop()
	};
}
var Ce = "button, a[href], input, select, textarea, [contenteditable=true], [role=\"slider\"], [data-slot=\"slider\"], [role=\"option\"]", Z = "[data-slot=\"sheet-detent-handle\"]", we = `${Z}, [data-slot="dialog-header"]`;
function Te(e, t) {
	let n = !1;
	for (let r of e.composedPath()) {
		if (r === t) break;
		if (r instanceof Element) {
			if (r.matches(Z)) return !1;
			r.matches(Ce) && (n = !0);
		}
	}
	return n;
}
function Ee(e, t) {
	for (let n of e.composedPath()) {
		if (n === t) break;
		if (n instanceof HTMLSelectElement) return !0;
	}
	return !1;
}
var De = 6;
function Oe(e, t) {
	switch (e) {
		case "bottom": return -t.clientY;
		case "top": return t.clientY;
		case "left": return t.clientX;
		case "right": return -t.clientX;
	}
}
function ke(e) {
	return typeof window > "u" ? 1 : (e === "left" || e === "right" ? window.innerWidth : window.innerHeight) || 1;
}
function Ae(e, t) {
	let n = e instanceof Element ? e : null;
	for (; n && n !== t;) {
		if (n.scrollHeight > n.clientHeight && n.scrollTop > 0) return !1;
		n = n.parentElement;
	}
	return !0;
}
function je(e) {
	let { t, size: n, opacity: r, present: i, dragging: a, snapTo: o, onPointerdown: s } = Me(e, null);
	return {
		t,
		size: n,
		opacity: r,
		present: i,
		dragging: a,
		snapTo: o,
		onPointerdown: s
	};
}
function Me(e, i) {
	let { open: o, side: s, ladder: c, detent: l, requestClose: u } = e, d = P(0), f = P(null), p = w(() => f.value ?? d.value), m = P(o.value), h = P(!1), g = P(null), _ = null, v = () => {};
	function y(e, t) {
		if (!ee()) return !1;
		let i = r(X.travel, !0);
		if (!i || typeof requestAnimationFrame != "function") return !1;
		v();
		let a = g.value ?? 1 - e;
		return _ = e, g.value = a, v = n(i, (t) => g.value = a + (e - a) * t, () => {
			_ = null, t();
		}), !0;
	}
	function te() {
		v(), _ = null, g.value = null;
	}
	let b = null, ne = null, x = 1;
	function re(e, t, n) {
		let r = a(X[e]);
		return b?.dispose(), b = new fe({
			response: r.response * x,
			dampingFraction: r.dampingFraction,
			initial: t,
			initialVelocity: n,
			respectReducedMotion: !0
		}), ne = e, b;
	}
	function ie(e) {
		d.value = e;
	}
	let S = Se(() => b, ie), C = () => Math.min(1, ...c().filter((e) => e > 0)), T = P(0), E = 0, D = null, O = Se(() => D, (e, t) => T.value = Math.max(t.target, e)), k = null;
	function A(e) {
		D?.dispose(), D = null, k = null, T.value = e, E = e;
	}
	function ae() {
		return k ? k(F ? F.now().ms : 0) : D ? {
			value: T.value,
			velocity: D.velocity
		} : {
			value: T.value,
			velocity: 0
		};
	}
	function oe() {
		let { value: e, velocity: t } = ae();
		D?.dispose(), D = null;
		let n = a(X.rung);
		return me(e, t, E, n.response * x, n.dampingFraction);
	}
	function N() {
		let e = C();
		return !o.value || E <= 0 || e >= E ? !1 : (E = e, !0);
	}
	function se() {
		let { value: e, velocity: t } = ae();
		if (k = null, D?.dispose(), D = null, T.value = e, Math.abs(e - E) < 1e-4) {
			T.value = E;
			return;
		}
		let n = a(X.rung);
		D = new fe({
			response: n.response * x,
			dampingFraction: n.dampingFraction,
			initial: e,
			initialVelocity: t,
			respectReducedMotion: !0
		}), D.target = E, O.run();
	}
	let F = null, L = null;
	function ce() {
		let e = f.value ?? 0;
		if (F) {
			let { q: t, velocity: n } = F.now();
			return {
				value: t * e,
				velocity: n * e
			};
		}
		return L ? {
			value: L.from * e,
			velocity: L.velocity * e
		} : null;
	}
	function R() {
		ge(), L = null, F?.stop(), F = null, k = null;
	}
	function le() {
		let e = ce();
		return k && se(), R(), e ? (f.value = null, d.value = e.value, e.velocity) : null;
	}
	function ue(e, t, n, r) {
		let o = Math.abs(r - p.value) > 1e-6;
		e === 1 && N();
		let c = oe();
		R(), S.stop(), k = c, f.value = r, d.value = i ? r : t * r;
		let l = a(X.travel), u = {
			side: s(),
			from: t,
			to: e,
			velocity: n,
			response: l.response * x,
			dampingFraction: l.dampingFraction,
			scrim: (e, t) => i ? i.scrim(e * r, c(t).value) : 0
		}, m = {
			from: t,
			velocity: n
		}, h = (t) => {
			if (!i && typeof requestAnimationFrame == "function") {
				L = null, F = be(u, (e) => d.value = e * r, () => de(e, r));
				return;
			}
			let n = i?.parts() ?? null;
			if (!ye(n)) {
				if (t && typeof requestAnimationFrame == "function") {
					requestAnimationFrame(() => L === m && h(!1));
					return;
				}
				L = null, de(e, r);
				return;
			}
			L = null, F = xe(n, u, () => de(e, r));
		};
		if (e === 0 && !o) {
			h(!1);
			return;
		}
		L = m, j(() => L === m && h(!0));
	}
	function de(e, t) {
		if (e === 1) {
			se(), F = null, f.value = null, d.value = t;
			let e = Me();
			Math.abs(e - t) > .001 && J(e, "rung");
			return;
		}
		let n = F;
		F = null, A(C()), f.value = null, d.value = 0, m.value = !1, n && j(() => n.stop());
	}
	I([
		d,
		T,
		f
	], () => {
		!o.value || f.value !== null || T.value <= 0 || d.value >= Math.max(T.value, C()) - .001 && A(0);
	});
	let z = null, B = /* @__PURE__ */ new Set(), V = 0, H = !1;
	function G(e, t) {
		let n = F;
		if (!(!n || n.to !== 1 || typeof window > "u") && !(e.pointerType !== "touch" && Ee(e, t))) {
			if (z !== n) {
				if (ge(), !n.hold()) return;
				z = n, addEventListener("pointerup", K, !0), addEventListener("pointercancel", K, !0), addEventListener("click", K, !0), addEventListener("contextmenu", q, !0), addEventListener("dragstart", q, !0);
			}
			B.add(e.pointerId), V && cancelAnimationFrame(V), V = 0;
		}
	}
	function K(e) {
		let t = e.pointerId;
		t === void 0 || !B.delete(t) || B.size > 0 || (V = requestAnimationFrame(pe));
	}
	function q(e) {
		let t = z;
		setTimeout(() => {
			e.defaultPrevented || !t || z !== t || (B.clear(), V ||= requestAnimationFrame(pe));
		}, 0);
	}
	function pe() {
		V = 0;
		let e = z, t = H;
		ge();
		let n = f.value;
		if (!e || F !== e || !n) return;
		let r = e.now().q * n;
		t ? _e(r, 0) : ue(1, r / n, 0, n);
	}
	function ge() {
		z = null, H = !1, B.clear(), V && cancelAnimationFrame(V), V = 0, !(typeof window > "u") && (removeEventListener("pointerup", K, !0), removeEventListener("pointercancel", K, !0), removeEventListener("click", K, !0), removeEventListener("contextmenu", q, !0), removeEventListener("dragstart", q, !0));
	}
	function _e(e, t) {
		let n = Me();
		n > 0 && e < n ? ue(1, e / n, t / n, n) : J(n, "rung");
	}
	function J(e, t) {
		let n = le(), r = d.value, i = n ?? b?.velocity ?? 0, a = b && ne === t && n === null ? b : re(t, r, i);
		a.target = e, S.run(), e > 0 && (l.value = e);
	}
	function ve(e) {
		J(U(e, c()), "rung");
	}
	function Y() {
		return _ === 0 || F !== null && F.to === 0;
	}
	function Ce() {
		R(), S.stop(), b?.dispose(), b = null, ne = null, f.value = null, d.value = 0, m.value = !1;
	}
	function Z() {
		if (Y()) return;
		let e = ce(), t = e ? e.value : d.value;
		if (ae().value <= 0 && A(Math.min(C(), Math.max(0, t))), y(0, Ce)) {
			le(), S.stop();
			return;
		}
		let n = e ? e.velocity : b?.velocity ?? 0;
		S.stop();
		let r = a(X.travel), i = he(t, n, r.response * x, r.dampingFraction), o = Math.min(1, Math.max(e ? f.value ?? 0 : t, i));
		if (o <= 1e-4) {
			R(), de(0, 0);
			return;
		}
		ue(0, t / o, n / o, o);
	}
	function je() {
		let e = Me();
		y(0, () => {
			if (!o.value) return Ce();
			if (h.value) return te();
			J(e, "rung"), y(1, () => g.value = null) || te();
		}) ? S.stop() : J(e, "rung");
	}
	function Me() {
		let e = c(), t = l.value;
		return typeof t == "number" && Number.isFinite(t) ? U(t, e) : e[e.length - 1];
	}
	let Q = null, $ = null, Ne = 0, Pe = 0, Fe = 0, Ie = 0, Le = 0, Re = 1, ze = 0, Be = 0;
	function Ve(e) {
		He(e), e.button === 0 && G(e, e.currentTarget);
	}
	function He(e) {
		if (e.button !== 0 || Q !== null) return;
		let t = e.currentTarget;
		if (!t) return;
		let n = e.target instanceof Element ? e.target : null;
		if (!n || Te(e, t) || !n.closest(we) && !Ae(n, t)) return;
		$ = t, Q = e.pointerId, ze = Oe(s(), e), Be = e.timeStamp;
		let r = t.ownerDocument;
		r.addEventListener("pointermove", Ge, !0), r.addEventListener("pointerup", Ke, !0), r.addEventListener("pointercancel", Ke, !0), e.pointerType !== "touch" && (r.addEventListener("contextmenu", Ue, !0), r.addEventListener("dragstart", Ue, !0));
	}
	function Ue(e) {
		let t = Q;
		setTimeout(() => {
			e.defaultPrevented || t === null || Q !== t || (Le = 0, Ke({ pointerId: t }));
		}, 0);
	}
	function We(e) {
		le(), S.stop(), h.value = !0, Re = ke(s()), Ne = ze, Fe = ze, Ie = Be, Pe = d.value, Le = 0, $?.setPointerCapture?.(e.pointerId);
	}
	function Ge(e) {
		if (e.pointerId !== Q) return;
		if (!h.value) {
			if (Math.abs(Oe(s(), e) - ze) < De) return;
			We(e);
		}
		let t = Oe(s(), e), n = (e.timeStamp - Ie) / 1e3;
		n > 0 && (Le = (t - Fe) / n / Re), Fe = t, Ie = e.timeStamp;
		let r = c(), i = r[r.length - 1];
		d.value = Math.min(i, Math.max(0, Pe + (t - Ne) / Re));
	}
	function Ke(e) {
		if (e.pointerId !== Q) return;
		let t = h.value;
		if (qe(), !t) return;
		let n = a(X.rung), r = W(d.value, Le, c(), {
			response: n.response * x,
			dampingFraction: n.dampingFraction,
			settleBand: n.settleBand
		});
		if (re(r === 0 ? "travel" : "rung", d.value, Le), r === 0) {
			u(), o.value && j(() => {
				o.value && !h.value && je();
			});
			return;
		}
		J(r, "rung");
	}
	function qe() {
		if (Q === null || !$) return;
		$.hasPointerCapture?.(Q) && $.releasePointerCapture(Q);
		let e = $.ownerDocument;
		e.removeEventListener("pointermove", Ge, !0), e.removeEventListener("pointerup", Ke, !0), e.removeEventListener("pointercancel", Ke, !0), e.removeEventListener("contextmenu", Ue, !0), e.removeEventListener("dragstart", Ue, !0), Q = null, h.value = !1, $ = null;
	}
	return I(o, (e) => {
		if (e) {
			m.value = !0, x = t();
			let e = Me();
			e > 0 && (l.value = e);
			let n = ce();
			!n && d.value <= 1e-4 && A(C());
			let r = n ? f.value ?? e : e;
			if (y(1, () => g.value = null) || r <= 0) {
				R(), S.stop(), f.value = null, d.value = e;
				return;
			}
			te(), ue(1, n ? n.value / r : 0, n ? n.velocity / r : 0, r);
			return;
		}
		if (m.value) {
			if (qe(), d.value === 0 && !F && !L && _ === null) {
				R(), te(), A(0), d.value = 0, f.value = null, m.value = !1;
				return;
			}
			Z();
		}
	}, {
		immediate: !0,
		flush: "sync"
	}), I(l, (e) => {
		if (!o.value || h.value || typeof e != "number" || !Number.isFinite(e)) return;
		let t = U(e, c()), n = F !== null && F.to === 1 || L !== null, r = F?.to === 0 ? 0 : n ? f.value ?? 0 : b?.target;
		if (r !== void 0 && Math.abs(r - t) <= .001) return;
		let i = N();
		if (z) {
			H = !0;
			return;
		}
		let a = n ? ce() : null;
		a ? _e(a.value, a.velocity) : (J(t, "rung"), i && se());
	}), I(C, () => {
		if (!N() || z) return;
		let e = F?.to === 1 || L ? ce() : null, t = f.value;
		e && t ? ue(1, e.value / t, e.velocity / t, t) : F || se();
	}), M(() => {
		qe(), R(), v(), S.stop(), O.stop(), b?.dispose(), b = null, D?.dispose(), D = null;
	}), {
		t: d,
		size: p,
		opacity: g,
		floor: T,
		present: m,
		dragging: h,
		snapTo: ve,
		onPointerdown: Ve
	};
}
//#endregion
//#region src/components/sheet/SheetContent.vue?vue&type=script&setup=true&lang.ts
var Q = {
	key: 0,
	"data-slot": "sheet",
	style: { display: "contents" }
}, $ = [
	"aria-orientation",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], Ne = { "data-slot": "sheet-content-region" }, Pe = [
	"data-side",
	"data-detents",
	"data-modal"
], Fe = "calc(var(--glass-veil-crown) + (var(--glass-veil-sheet) - var(--glass-veil-crown)) * clamp(0, var(--detent-t), 1))", Ie = /* @__PURE__ */ A({
	inheritAttrs: !1,
	__name: "SheetContent",
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		surface: { default: "glass" },
		side: { default: "right" },
		detents: { default: void 0 },
		detent: { default: void 0 },
		motion: {},
		scroll: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus",
		"update:detent",
		"leaveFinished"
	],
	setup(t, { emit: n }) {
		let r = t, i = n, a = w(() => {
			let { class: e, surface: t, side: n, motion: i, scroll: a, detents: o, detent: s, forceMount: c, ...l } = r;
			return l;
		}), ee = C(() => r.motion), A = w(() => ee.resolved.value !== "off"), j = w(() => r.detents ? [...r.detents].sort((e, t) => e - t) : []), M = w(() => j.value.length > 0), de = {
			top: "border-b",
			bottom: "border-t",
			left: "border-r",
			right: "border-l"
		}, fe = w(() => e("fixed", de[r.side], o("floating"), r.class)), z = l();
		S(() => z.open.value && z.modal.value), re(() => z.open.value, () => z.modal.value);
		let B = v({
			open: w(() => !M.value && z.open.value),
			preset: "bloom"
		}), V = y(), H = P(r.detent ?? null);
		I(() => r.detent, (e) => {
			e !== void 0 && (H.value = e);
		}), I(H, (e) => i("update:detent", e));
		let U = (e, t) => e instanceof HTMLElement && e.dataset.slot === t ? e : null, W = Me({
			open: z.open,
			side: () => r.side,
			ladder: () => j.value.length > 0 ? j.value : [1],
			detent: H,
			requestClose: () => z.onOpenChange(!1)
		}, {
			parts: () => {
				let e = A.value && M.value ? Z() : null;
				return e ? {
					plate: e,
					halo: U(e.nextElementSibling, "glass-graded-halo"),
					scrim: U(e.parentElement?.previousElementSibling ?? null, "modal-scrim")
				} : null;
			},
			scrim: m
		}), G = w(() => A.value ? M.value ? W.opacity.value : V.value && !B.isDragging.value ? 1 - B.position.value : null : null), K = (e) => `calc(var(--sheet-fade) * ${e})`, q = w(() => {
			if (!A.value) return;
			let e = G.value === null ? void 0 : K(G.value);
			if (M.value) return {
				"--detent-t": String(W.t.value),
				"--_detent-size": String(W.size.value),
				opacity: e
			};
			let t = Math.max(0, B.position.value);
			return {
				translate: h(r.side, G.value === null ? t : 0, Ie.value),
				opacity: e,
				transform: ee.resolved.value === "full" ? p(r.side, t) : "none",
				animation: "none",
				transition: "none"
			};
		}), pe = w(() => G.value === null && !Y.covered.value ? void 0 : {
			...G.value === null ? {} : { opacity: K(G.value) },
			...Y.covered.value ? { zIndex: te(Y.index.value) } : {}
		}), me = w(() => M.value ? W.present.value : B.present.value), he = w(() => A.value ? me.value || z.open.value : r.forceMount), ge = w(() => he.value || z.open.value), _e = w(() => r.surface === "glass" && ge.value), J = w(() => A.value && !z.open.value ? "" : void 0), ve = w(() => A.value ? M.value ? m(W.t.value, W.floor.value) * (W.opacity.value ?? 1) : u(B.position.value) : null), ye = w(() => A.value ? me.value || z.open.value : void 0), Y = b(() => z.modal.value && (z.open.value || A.value && me.value)), be = w(() => {
			let e = j.value, t = W.dragging.value ? W.t.value : H.value ?? W.t.value, n = 0;
			for (let r = 1; r < e.length; r += 1) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
			return n;
		}), xe = w(() => {
			let e = j.value;
			return `${Math.round((e[be.value] ?? 1) * 100)}%, position ${be.value + 1} of ${e.length}`;
		}), X = w(() => M.value ? { "--detent-t": String(W.t.value) } : void 0);
		function Se(e) {
			let t = j.value, n = t.length - 1, r = be.value;
			if (e.key === "Home") r = 0;
			else if (e.key === "End") r = n;
			else if (e.key === "ArrowUp" || e.key === "ArrowRight") r = Math.min(n, r + 1);
			else if (e.key === "ArrowDown" || e.key === "ArrowLeft") r = Math.max(0, r - 1);
			else return;
			e.preventDefault(), W.snapTo(t[r]);
		}
		let Ce = P(null), Z = () => Ce.value?.closest("[data-slot=\"sheet-content\"]") ?? null, we = f({
			modal: () => z.modal.value,
			content: Z
		});
		I(() => z.open.value, (e) => {
			if (!A.value || e !== !1) return;
			let t = document.activeElement;
			(!t || t === document.body || d(Z())) && z.triggerElement.value?.focus({ preventScroll: !0 });
		}, { flush: "post" });
		let Te = _(() => z.triggerElement.value), Ee = ue(a, i), De = g({
			kind: "sheet",
			open: () => z.open.value,
			present: () => ge.value,
			element: Z,
			emit: () => i("leaveFinished")
		}), Oe = w(() => {
			let { onLeaveFinished: e, ...t } = Ee.value;
			return t;
		}), ke = x(() => z.open.value, () => Ee.value.disableOutsidePointerEvents ?? z.modal.value);
		function Ae(e, t, n) {
			let r = getComputedStyle(e), i = (e) => /auto|scroll|overlay/.test(e), a = (e, t, n, r) => r > 0 ? e + t < n - 1 : e > 0;
			if (n !== 0 && i(r.overflowY) && a(e.scrollTop, e.clientHeight, e.scrollHeight, n)) return !0;
			if (t === 0 || !i(r.overflowX)) return !1;
			let o = r.direction === "rtl" ? e.scrollWidth - e.clientWidth : 0;
			return a(e.scrollLeft + o, e.clientWidth, e.scrollWidth, t);
		}
		function je(e) {
			if (e.ctrlKey) return;
			let t = e.currentTarget;
			for (let n of e.composedPath()) if (n instanceof Element) {
				if (Ae(n, e.deltaX, e.deltaY)) return;
				if (n === t) break;
			}
			e.preventDefault();
		}
		let Ie = P(0);
		function Le() {
			let e = Z();
			e && (Ie.value = s(e, r.side));
		}
		I([() => z.open.value, Ce], Le, {
			flush: "post",
			immediate: !0
		});
		let Re = {
			bottom: "-99.9% 0px 0px 0px",
			top: "0px 0px -99.9% 0px",
			left: "0px -99.9% 0px 0px",
			right: "0px 0px 0px -99.9%"
		};
		I([Ce, () => r.side], ([e, t], n, r) => {
			let i = Z();
			if (!e || !i) return;
			let a = () => {
				z.open.value && Le();
			}, o = 0, s = () => {
				o || !z.open.value || (o = requestAnimationFrame(() => {
					o = 0, a();
				}));
			}, c = window.visualViewport;
			window.addEventListener("resize", s), c?.addEventListener("resize", s), c?.addEventListener("scroll", s);
			let l = new IntersectionObserver(a, { rootMargin: Re[t] });
			l.observe(i), r(() => {
				cancelAnimationFrame(o), window.removeEventListener("resize", s), c?.removeEventListener("resize", s), c?.removeEventListener("scroll", s), l.disconnect();
			});
		});
		let ze = w(() => ({
			"--glass-veil-tier": M.value ? Fe : "var(--glass-veil-dialog)",
			"--radius-ctx": "var(--radius-3xl)",
			"--radius-inset": "var(--space-family)",
			...ee.hostStyle.value ?? {},
			...q.value ?? {},
			...Y.covered.value ? { zIndex: ne(Y.index.value) } : {}
		}));
		return (e, t) => (N(), T(F(le), { "force-mount": he.value }, {
			default: L(() => [k(c, {
				opacity: ve.value,
				"force-mount": ye.value,
				layer: F(Y).index.value
			}, null, 8, [
				"opacity",
				"force-mount",
				"layer"
			]), ge.value ? (N(), D("div", Q, [k(F(R), ae({
				...Oe.value,
				...e.$attrs,
				inert: J.value,
				disableOutsidePointerEvents: F(ke).blockOutside.value,
				...F(De).attrs,
				...F(z).modal.value ? {} : { onWheel: je }
			}, {
				"aria-modal": F(z).modal.value ? "true" : void 0,
				"force-mount": he.value,
				class: fe.value,
				style: ze.value,
				"data-surface": r.surface,
				"data-slot": "sheet-content",
				onCloseAutoFocus: F(Te),
				onPointerDownOutside: t[0] ||= (e) => {
					F(we).pointerDownOutside(e), F(ke).letThrough(e);
				},
				onFocusOutside: F(we).focusOutside,
				onInteractOutside: t[1] ||= (e) => F(ie)(e, F(z).triggerElement.value),
				"data-side": r.side,
				"data-modal": F(z).modal.value ? void 0 : "false",
				"data-detents": M.value ? "" : void 0,
				"data-flush": Ie.value < .5 ? "" : void 0,
				"data-dragging": F(W).dragging.value ? "" : void 0,
				"data-scroll": r.scroll ? "" : void 0,
				"data-motion": F(ee).dataMotion.value,
				onPointerdown: t[2] ||= (e) => M.value ? F(W).onPointerdown(e) : void 0
			}), {
				default: L(() => [
					O("span", {
						ref_key: "contentAnchorEl",
						ref: Ce,
						hidden: ""
					}, null, 512),
					k(F(ce), { "data-slot": "dialog-close" }, {
						default: L(() => [...t[3] ||= [O("svg", {
							class: "w-4 h-4",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"aria-hidden": "true"
						}, [O("path", { d: "M18 6 6 18M6 6l12 12" })], -1), O("span", { class: "sr-only" }, "Close", -1)]]),
						_: 1
					}),
					M.value ? (N(), D("div", {
						key: 0,
						"data-slot": "sheet-detent-handle",
						role: "slider",
						tabindex: "0",
						"aria-label": "Sheet position",
						"aria-orientation": r.side === "left" || r.side === "right" ? "horizontal" : "vertical",
						"aria-valuemin": j.value[0],
						"aria-valuemax": j.value[j.value.length - 1],
						"aria-valuenow": j.value[be.value],
						"aria-valuetext": xe.value,
						onKeydown: Se
					}, [O("span", {
						"data-slot": "sheet-detent-grip",
						style: oe(X.value),
						"aria-hidden": "true"
					}, null, 4)], 40, $)) : E("", !0),
					O("div", Ne, [se(e.$slots, "default")])
				]),
				_: 3
			}, 16, [
				"aria-modal",
				"force-mount",
				"class",
				"style",
				"data-surface",
				"onCloseAutoFocus",
				"onFocusOutside",
				"data-side",
				"data-modal",
				"data-detents",
				"data-flush",
				"data-dragging",
				"data-scroll",
				"data-motion"
			]), _e.value ? (N(), D("span", {
				key: 0,
				style: oe(pe.value),
				"data-slot": "glass-graded-halo",
				"data-side": r.side,
				"data-detents": M.value ? "" : void 0,
				"data-modal": F(z).modal.value ? void 0 : "false",
				"aria-hidden": "true"
			}, null, 12, Pe)) : E("", !0)])) : E("", !0)]),
			_: 3
		}, 8, ["force-mount"]));
	}
});
//#endregion
export { W as a, V as c, H as i, je as n, B as o, U as r, z as s, Ie as t };
