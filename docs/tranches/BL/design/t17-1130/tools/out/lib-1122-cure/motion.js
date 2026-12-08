import { t as e } from "./asElement-CRnm6A2v.js";
import { t } from "./useSpring-CGxwo3MK.js";
import { n, t as r } from "./springPresets-Cbe0Voqg.js";
import { t as i } from "./useLiquidPress-DimnSaeH.js";
import { t as a } from "./useSpringMount-CbYuZalL.js";
import { n as o, r as s, t as c } from "./constants-Dk96HZHu.js";
import { i as l, n as u, r as d, t as f } from "./useDragMorph-CQ90qYpR.js";
import { n as p, t as m } from "./useDockCtaReceive-Dhcllakd.js";
import { computed as h, getCurrentScope as g, onScopeDispose as _, readonly as v, ref as y, shallowRef as b, toValue as x, watch as S } from "vue";
import { SmoothProgress as C } from "@mkbabb/keyframes.js";
//#region src/composables/motion/reveal/useLiquidReveal.ts
function w(t, n = {}) {
	let r = l(t, {
		source: n.trigger ?? "self",
		destination: "self",
		preset: n.preset ?? "bloom",
		respectReducedMotion: n.respectReducedMotion,
		channels: {
			opacity: !0,
			blur: n.blur ?? 4
		}
	});
	return {
		reveal: r.play,
		conceal() {
			r.cancel(), r.clear(e(t.value));
		}
	};
}
//#endregion
//#region src/composables/motion/number/useAnimatedNumber.ts
function T(e) {
	return Math.max(0, Math.min(100, e));
}
function E(e, t = {}) {
	let n = t.mode ?? "absolute", r = n === "progress" ? (e) => T(e) / 100 : (e) => e, i = n === "progress" ? (e) => e * 100 : (e) => e, a = n === "progress" ? T(t.initial ?? 0) : t.initial ?? 0, o = r(a), l = y(a), u = y(!1), d = n === "progress" ? c.domProgress : c.domHero, f = n === "progress" ? s.domProgress : s.dom, p = n === "progress" ? (t.snapThreshold ?? f) / 100 : t.snapThreshold ?? f, m = b(new C({
		damping: t.damping ?? d,
		snapThreshold: p,
		targetEpsilon: n === "progress" ? (t.targetEpsilon ?? 0) / 100 : t.targetEpsilon ?? 0,
		initial: o,
		clamp: n === "progress" ? !0 : t.clamp ?? !1,
		respectReducedMotion: t.respectReducedMotion !== !1
	}));
	m.value.play((e) => {
		l.value = i(e), u.value = !m.value.settled, t.onValue?.(l.value);
	});
	let h = S(() => x(e), (e) => {
		e != null && m.value.setTarget(r(e));
	}, { immediate: !0 });
	function w() {
		h(), m.value.stop(), u.value = !1;
	}
	return g() && _(w), {
		current: v(l),
		isAnimating: v(u),
		snap: () => {
			m.value.snap(), l.value = i(m.value.current), u.value = !1;
		},
		reset: (e) => {
			let t = e ?? 0;
			m.value.reset(r(t)), l.value = i(m.value.current), u.value = !1;
		},
		dispose: w
	};
}
//#endregion
//#region src/composables/motion/number/useAnimatedNumberMap.ts
function D(e) {
	let { keys: t, source: n, ...r } = e, i = {};
	for (let e of t) {
		let t = n(e), { current: a } = E(() => t.value, r);
		i[e] = h(() => t.value === null ? null : a.value);
	}
	return i;
}
//#endregion
//#region src/composables/motion/engage/engageEnvelopes.ts
var O = {
	minMs: 40,
	maxMs: 60
}, k = 150, A = [
	{
		role: "press-drain",
		attackMs: 55,
		releaseMs: 120,
		rider: "the perch charge",
		comment: "A felt cancel — the charge drains rather than cutting, so an abandoned press reads as released, not as never-seen."
	},
	{
		role: "medium-exit",
		attackMs: 55,
		releaseMs: 160,
		rider: "the ambient lens",
		comment: "The world un-softens after a recruited medium lets go; the backdrop returns slower than it yielded."
	},
	{
		role: "control-engage",
		attackMs: 60,
		releaseMs: 180,
		rider: "the frosted control wash",
		comment: "The engagement wash and bloom on a control surface, cooling well after the finger leaves."
	},
	{
		role: "signal-decay",
		attackMs: 40,
		releaseMs: 220,
		rider: "the level meter",
		comment: "A level DRAINS, never vanishes — the slowest release in the register, because a signal that cuts reads as a dropped connection."
	}
];
function j(e) {
	let t = A.find((t) => t.role === e);
	if (!t) throw Error(`Unknown engage envelope: ${e}`);
	return t;
}
function M(e) {
	return j(e).attackMs * Math.LN10;
}
//#endregion
//#region src/composables/motion/engage/engageLadder.ts
var N = 2, P = 1.08, F = {
	geometry: "faster-than-entry",
	light: "slower-than-entry"
}, I = [
	{
		rung: "rest",
		rank: null,
		worldLagRank: null,
		spring: null,
		envelope: null,
		channels: ["light"],
		pointerFine: !1,
		singleton: !1,
		comment: "The floor, not a loop — a control at rest answers the pointer field through its material and reports its state truthfully; it runs no idle animation."
	},
	{
		rung: "hover",
		rank: 0,
		worldLagRank: null,
		spring: "press",
		envelope: "control-engage",
		channels: ["geometry", "luminance"],
		pointerFine: !0,
		singleton: !1,
		comment: "The pointer's acknowledgement — one ladder rung up and a light answer inside the acknowledge window; it does not exist on a coarse pointer."
	},
	{
		rung: "press",
		rank: 0,
		worldLagRank: null,
		spring: "press",
		envelope: "press-drain",
		channels: ["geometry", "luminance"],
		pointerFine: !1,
		singleton: !1,
		comment: "The finger's answer — the squish and the light that acknowledges it, never a positional rebound; the drain makes an abandoned press read as released."
	},
	{
		rung: "engaged",
		rank: 0,
		worldLagRank: 6,
		spring: "dock",
		envelope: "control-engage",
		channels: ["geometry", "blur"],
		pointerFine: !1,
		singleton: !0,
		comment: "The control promoted out of its own footprint — it grows into a temporary overlay of itself while its rest footprint stays visible beneath, and the world recedes behind the focus veil."
	},
	{
		rung: "modal",
		rank: 0,
		worldLagRank: 2,
		spring: "present",
		envelope: null,
		channels: ["geometry", "blur"],
		pointerFine: !1,
		singleton: !1,
		comment: "The plate is presented — born from its anchor edge with the volume-preserving squish, its content condensing to crisp exactly at settle."
	}
];
function L(e) {
	let t = I.find((t) => t.rung === e);
	if (!t) throw Error(`Unknown engage rung: ${e}`);
	return t;
}
function R(e) {
	return I.filter((t) => t.envelope === e);
}
//#endregion
export { k as ACKNOWLEDGE_WINDOW_MS, N as CHANNEL_BUDGET, c as DAMPING, m as DOCK_CTA_RECEIVE_BANDS, O as ENGAGE_ATTACK_CLASS, A as ENGAGE_ENVELOPES, I as ENGAGE_LADDER, o as FRAME_MS, P as HOVER_GEOMETRY_BUDGET, F as LADDER_EXIT_LAW, s as SNAP_THRESHOLD, r as SPRING_PRESETS, e as asElement, M as engageAttackT90Ms, j as engageEnvelope, L as engageRung, u as lockSpatialTransition, d as prefersReducedMotion, R as rungsForEnvelope, n as springPreset, E as useAnimatedNumber, D as useAnimatedNumberMap, p as useDockCtaReceive, f as useDragMorph, l as useElementMorph, i as useLiquidPress, w as useLiquidReveal, t as useSpring, a as useSpringMount };
