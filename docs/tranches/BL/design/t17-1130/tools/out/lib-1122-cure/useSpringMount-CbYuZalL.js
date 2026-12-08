import { i as e, n as t } from "./exitClock-CuEbxsmP.js";
import { t as n } from "./useSpring-CGxwo3MK.js";
import { n as r } from "./springPresets-Cbe0Voqg.js";
import { computed as i, effectScope as a, nextTick as o, onMounted as s, onScopeDispose as c, readonly as l, ref as u, shallowRef as d, toValue as f, watch as p } from "vue";
//#region src/composables/motion/spring/useSpringMount.ts
var m = Object.fromEntries([
	"present",
	"panel",
	"bloom"
].map((e) => {
	let { response: t, dampingFraction: n } = r(e);
	return [e, {
		response: t,
		dampingFraction: n
	}];
})), h = .001, g = { present: 1.5 };
function _(r) {
	let _ = () => f(r.preset) ?? "panel", v = _(), y = u(1), b = u(r.open.value), x = u(!1), S = 0, C = 0, w = null, T = !1;
	function E(e, t, i) {
		let a = m[e];
		return n(y, {
			response: a.response,
			dampingFraction: a.dampingFraction,
			initial: t,
			initialVelocity: i,
			settleThreshold: h,
			velocitySettleThreshold: .001,
			respectReducedMotion: r.respectReducedMotion !== !1
		});
	}
	let D = a(!0), O = d(D.run(() => E(v, 1, 0)));
	function k(e) {
		if (e === v) return;
		let { value: t, velocity: n } = O.value, r = a(!0), i = r.run(() => E(e, t.value, n.value));
		D.stop(), D = r, O.value = i, v = e;
	}
	let A = u(null), j = () => {}, M = i(() => A.value ?? O.value.value.value), N = u(null), P = () => {}, F = i(() => N.value === null ? M.value : Math.min(N.value, M.value)), I = () => r.respectReducedMotion !== !1 && typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	function L(n) {
		let r = I();
		if (n === 0 && !r) return !1;
		let i = t(v, r, g[v]);
		if (!i || typeof requestAnimationFrame != "function") return !1;
		j();
		let a = A.value ?? O.value.value.value;
		A.value = a;
		let o = n === 1 && N.value !== null ? F.value : null;
		return y.value = n, j = e(i, (e) => {
			A.value = a + (n - a) * e, o !== null && (N.value = o + (1 - o) * e);
		}, () => {
			O.value.reset(n, 0), A.value = null, o !== null && (N.value = null);
		}), !0;
	}
	function R(n) {
		P(), N.value = n;
		let r = t(v, I(), g[v]);
		!r || typeof requestAnimationFrame != "function" || n === 0 || (P = e(r, (e) => N.value = n * (1 - e), () => {}));
	}
	function z() {
		k(_()), A.value !== null && N.value !== null && R(F.value), !L(0) && (A.value !== null && (j(), O.value.reset(A.value, 0), A.value = null), y.value = 0);
	}
	let B = () => f(r.hold) === !0;
	function V() {
		let e = Math.min(1, Math.max(0, F.value));
		j(), A.value = null, k(_()), y.value = 1, O.value.reset(1, 0), R(e);
	}
	s(() => {
		r.open.value && o(() => B() ? V() : z());
	});
	let H = p(() => r.open.value, (e, t) => {
		if (e !== t && (e && (b.value = !0), !x.value)) {
			if (e) {
				B() ? V() : z();
				return;
			}
			P(), (T || !L(1)) && (N.value = null, y.value = 1);
		}
	}, { immediate: !1 }), U = p(B, (e) => {
		if (!(!r.open.value || x.value)) {
			if (e) {
				V();
				return;
			}
			z();
		}
	}), W = p(() => N.value !== null && r.open.value && !B() && M.value <= N.value, (e) => {
		e && (P(), N.value = null);
	}), G = p(() => O.value.isSettled.value, (e) => {
		e && T && y.value >= 1 && (T = !1, r.onDismiss?.());
	}), K = p(() => A.value === null && O.value.value.value >= 1 - h && !r.open.value, (e) => {
		e && (b.value = !1);
	});
	function q(e) {
		if (e.button !== 0) return;
		let t = e.currentTarget;
		C = t.getBoundingClientRect().height || 1, S = e.clientY, w = e.pointerId, x.value = !0, t.setPointerCapture(e.pointerId);
	}
	function J(e) {
		if (!x.value || e.pointerId !== w) return;
		let t = e.clientY - S;
		if (t <= 0) {
			y.value = 0;
			return;
		}
		y.value = Math.min(1, t / C);
	}
	function Y(e) {
		if (!x.value || e.pointerId !== w) return;
		let t = e.currentTarget;
		t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), x.value = !1, w = null;
		let n = r.dismissThreshold ?? .3;
		y.value >= n ? (T = !0, y.value = 1) : y.value = 0;
	}
	return c(() => {
		D.stop(), j(), P(), H(), U(), W(), G(), K();
	}), {
		position: M,
		lead: F,
		present: l(b),
		isDragging: i(() => x.value),
		dragHandlers: {
			onPointerdown: q,
			onPointermove: J,
			onPointerup: Y,
			onPointercancel: Y
		}
	};
}
//#endregion
export { _ as t };
