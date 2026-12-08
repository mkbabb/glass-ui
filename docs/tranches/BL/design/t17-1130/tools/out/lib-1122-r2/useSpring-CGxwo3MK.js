import { t as e } from "./motionTempo-BKtIIfEW.js";
import { t } from "./exitClock-CuEbxsmP.js";
import { getCurrentScope as n, onScopeDispose as r, readonly as i, ref as a, shallowRef as o, toValue as s, watch as c } from "vue";
import { RAFPlayback as l, SpringProgress as u } from "@mkbabb/keyframes.js";
//#region src/composables/motion/spring/useSpring.ts
function d(d, f = {}) {
	let p = f.initial ?? 0, m = f.initialVelocity ?? 0, h = a(p), g = a(m), _ = a(m === 0), v = o(new u({
		response: (f.response ?? .5) * e(),
		dampingFraction: f.dampingFraction ?? .86,
		initial: p,
		initialVelocity: m,
		settleThreshold: f.settleThreshold ?? .001,
		velocitySettleThreshold: f.velocitySettleThreshold ?? .001,
		respectReducedMotion: f.respectReducedMotion !== !1
	})), y = v.value.subscribe((e, t) => {
		h.value = e, g.value = t, _.value = v.value.settled, f.onValue?.(e, t);
	}), b = new l(), x = 0;
	function S() {
		b.running || v.value.settled || (x = performance.now(), b.loop((e) => (v.value.tickDt(t(e, x)), x = Math.max(e, x), !v.value.settled)));
	}
	let C = c(() => s(d), (e) => {
		e != null && (v.value.target = e), S();
	}, { immediate: !0 });
	function w() {
		h.value = v.value.value, g.value = v.value.velocity, _.value = v.value.settled;
	}
	function T() {
		C(), y(), b.stop(), v.value.dispose();
	}
	return n() && r(T), {
		value: i(h),
		velocity: i(g),
		isSettled: i(_),
		snap: () => {
			b.stop(), v.value.snap(), w();
		},
		reset: (e, t) => {
			b.stop(), v.value.reset(e ?? 0, t ?? 0), w();
		},
		dispose: T
	};
}
//#endregion
export { d as t };
