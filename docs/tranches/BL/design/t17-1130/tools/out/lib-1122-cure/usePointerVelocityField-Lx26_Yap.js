import { n as e } from "./useReducedMotion-vCXA_vyM.js";
import { onScopeDispose as t, readonly as n, ref as r, watch as i } from "vue";
//#region src/composables/motion/pointer/usePointerVelocityField.ts
function a(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function o(o = {}) {
	let s = o.positionLerp ?? .22, c = o.velocityLerp ?? .3, l = o.accelerationLerp ?? .3, u = o.burstDecay ?? .96, d = o.respectReducedMotion !== !1, f = Math.max(.05, o.mass ?? 1), p = Math.max(0, o.damping ?? .85), m = Math.max(.01, o.attractorResponse ?? .32), h = o.leadGain ?? .12, g = o.restAnchor ?? {
		x: .5,
		y: .5
	}, _ = Math.max(1, o.halfLifeMs ?? 120), v = 2 * Math.PI / (m * Math.sqrt(f)), y = .001, b = d ? e() : r(!1), x = r(!1), S = r({
		x: .5,
		y: .5
	}), C = r({
		x: .5,
		y: .5
	}), w = r({
		x: 0,
		y: 0
	}), T = r(0), E = r({
		x: 0,
		y: 0
	}), D = r(0), O = r(0), k = r({ ...g }), A = r({
		x: 0,
		y: 0
	});
	function j() {
		w.value = {
			x: 0,
			y: 0
		}, T.value = 0, E.value = {
			x: 0,
			y: 0
		}, D.value = 0, C.value = { ...S.value }, A.value = {
			x: 0,
			y: 0
		};
	}
	let M = i(b, (e) => {
		e && (j(), O.value = 0);
	}, { flush: "sync" });
	function N(e, t) {
		b.value || (S.value = {
			x: a(e),
			y: a(t)
		});
	}
	function P(e) {
		if (b.value) return;
		let t = e.currentTarget;
		if (!t) return;
		let n = t.getBoundingClientRect();
		n.width === 0 || n.height === 0 || N((e.clientX - n.left) / n.width, (e.clientY - n.top) / n.height);
	}
	function F() {
		x.value = !0;
	}
	function I() {
		x.value = !1;
	}
	function L(e) {
		x.value = e;
	}
	function R(e) {
		if (b.value || !(e > 0)) {
			j();
			return;
		}
		let t = e / 1e3, n = C.value, r = w.value, i = 1 - (1 - s) ** (t * 60), a = n.x + (S.value.x - n.x) * i, o = n.y + (S.value.y - n.y) * i, d = (a - n.x) / t, f = (o - n.y) / t, m = 1 - (1 - c) ** (t * 60), M = r.x + (d - r.x) * m, N = r.y + (f - r.y) * m, P = (M - r.x) / t, F = (N - r.y) / t, I = 1 - (1 - l) ** (t * 60), L = E.value.x + (P - E.value.x) * I, R = E.value.y + (F - E.value.y) * I, z = Math.hypot(M, N), B = u ** (t * 60), V = Math.min(1, D.value * B + z * t * 4);
		C.value = {
			x: a,
			y: o
		}, w.value = {
			x: M,
			y: N
		}, T.value = z, E.value = {
			x: L,
			y: R
		}, D.value = V;
		let H = +!!x.value, U = 1 - 2 ** (-e / _), W = O.value + (H - O.value) * U;
		H === 0 && W < y ? W = 0 : H === 1 && W > 1 - y && (W = 1), O.value = W;
		let G = g.x + (S.value.x - g.x) * W, K = g.y + (S.value.y - g.y) * W, q = Math.hypot(M, N);
		if (q > 1e-4 && h !== 0) {
			let e = V * h / q;
			G += M * e, K += N * e;
		}
		let J = A.value, Y = k.value, X = -v * v * (Y.x - G) - 2 * p * v * J.x, Z = -v * v * (Y.y - K) - 2 * p * v * J.y, Q = J.x + X * t, $ = J.y + Z * t;
		A.value = {
			x: Q,
			y: $
		}, k.value = {
			x: Y.x + Q * t,
			y: Y.y + $ * t
		};
	}
	function z() {
		M();
	}
	return t(z), {
		active: n(x),
		position: n(S),
		smoothedPosition: n(C),
		velocity: n(w),
		speed: n(T),
		acceleration: n(E),
		burst: n(D),
		engagement: n(O),
		attractor: n(k),
		attractorVelocity: n(A),
		onPointerMove: P,
		onPointerEnter: F,
		onPointerLeave: I,
		setPointer: N,
		setActive: L,
		tick: R,
		reset: j,
		dispose: z
	};
}
//#endregion
export { o as t };
