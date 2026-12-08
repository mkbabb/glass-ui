import { t as e } from "./useSpring-CGxwo3MK.js";
import { n as t } from "./springPresets-Cbe0Voqg.js";
import { t as n } from "./useLiquidFlex-TJZmRqyY.js";
import { i as r, n as i, t as a } from "./writeVelocityWeight-DGcDfxkE.js";
import { computed as o, onMounted as s, onScopeDispose as c, readonly as l, ref as u, toValue as d, watch as f } from "vue";
//#region src/composables/motion/spring/useSpringPress.ts
var p = t("press");
function m(t = {}) {
	let n = u(0), r = e(n, {
		response: t.response ?? p.response,
		dampingFraction: t.dampingFraction ?? p.dampingFraction,
		initial: t.initial ?? 0,
		initialVelocity: t.initialVelocity,
		settleThreshold: t.settleThreshold,
		velocitySettleThreshold: t.velocitySettleThreshold,
		respectReducedMotion: t.respectReducedMotion,
		onValue: t.onValue
	});
	function i() {
		n.value = 1;
	}
	function a() {
		n.value = 0;
	}
	return {
		...r,
		press: i,
		release: a,
		handlers: {
			onPointerdown: i,
			onPointerup: a,
			onPointercancel: a,
			onPointerleave: a
		}
	};
}
//#endregion
//#region src/composables/motion/spring/useLiquidPress.ts
function h(e = {}) {
	let t = e.shrinkDepth ?? .03, p = e.pressVar ?? "--press-t", h = e.engageThreshold ?? .001, g = e.squish !== !1, _ = m(e), v = u(!1), y = a, b = 1, x = 1, S = g ? n({
		from: 0,
		to: 1,
		axis: "width",
		maxStretch: () => _.value.value === 0 ? 1 : i(y, S?.flexVel.value ?? 0, d(e.maxStretch ?? 1.04)),
		squishLaw: "linear"
	}) : null, C = u(!1);
	s(() => {
		C.value = !0;
	});
	let w = () => !!d(e.disabled), T = !1, E = () => {
		if (w()) return;
		v.value = e.respectReducedMotion !== !1 && typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
		let t = e.el?.value;
		if (t && _.value.value <= h) {
			let [e = NaN, n = NaN] = getComputedStyle(t).getPropertyValue("scale").split(" ").map((e) => parseFloat(e));
			b = Number.isFinite(e) ? e : 1, x = Number.isFinite(n) ? n : b;
		}
		if (g) {
			let t = e.el?.value;
			y = t ? r(t).weight : a;
		}
		T = !0, _.press();
	}, D = null, O = () => {
		T = !1, D?.(), _.release();
	}, k = (e) => {
		if (!T || D) return;
		let t = e?.pointerId, n = (e) => {
			(t === void 0 || e.pointerId === t) && O();
		};
		window.addEventListener("pointerup", n, !0), window.addEventListener("pointercancel", n, !0), D = () => {
			window.removeEventListener("pointerup", n, !0), window.removeEventListener("pointercancel", n, !0), D = null;
		};
	}, A = (e) => {
		let t = e.currentTarget;
		if (!(t instanceof Element)) return !1;
		let n = t.getBoundingClientRect();
		return e.clientX >= n.left && e.clientX <= n.right && e.clientY >= n.top && e.clientY <= n.bottom;
	};
	c(() => D?.()), e.disabled !== void 0 && f(w, (e) => {
		e && O();
	});
	let j = (e) => e.key === "Enter" || e.key === " " || e.key === "Spacebar", M = {
		onPointerdown: (e) => {
			e && e.button !== 0 || (E(), k(e));
		},
		onPointerup: O,
		onPointercancel: O,
		onPointerleave: (e) => {
			e && T && A(e) || O();
		},
		onPointerenter: (e) => {
			e.buttons & 1 && (E(), k(e));
		},
		onKeydown: (e) => {
			j(e) && !e.repeat && E();
		},
		onKeyup: (e) => {
			j(e) && O();
		},
		onBlur: O
	};
	S && f(() => _.value.value, (e) => S.squish(e), {
		immediate: !0,
		flush: "sync"
	});
	let N = o(() => {
		let e = _.value.value, n = S ? S.stretch.value : 1, r = 1 - e * t, i = (b * r * n).toFixed(4), a = (x * r / n).toFixed(4), o = { [p]: e.toFixed(4) };
		return S && (o["--flex-vel"] = S.flexVel.value.toFixed(4)), e > h && !v.value && (o.scale = `${i} ${a}`), o;
	});
	return {
		value: _.value,
		press: E,
		release: O,
		armed: l(C),
		handlers: M,
		pressStyle: N
	};
}
//#endregion
export { h as t };
