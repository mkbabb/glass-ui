import "./blob.css";
import { t as e } from "./exitClock-CuEbxsmP.js";
import { t } from "./useResolveTokenColor-B2FfJnd9.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as r } from "./usePointerVelocityField-Lx26_Yap.js";
import { a as i, i as a, n as o, o as s, r as c, t as l } from "./presets-5myqNv59.js";
import { cssToOklch as u, oklchToGammaRgb as d } from "./color.js";
import { r as f } from "./budget-CJfhLIIV.js";
import { t as p } from "./useGpuSubstrate-BJ0V-TDo.js";
import { a as m } from "./rendererStatus-BxUlBLVy.js";
import { n as h, t as g } from "./prng-2uS6J_A1.js";
import { n as _, o as v, r as y, s as b, t as x } from "./color.glsl-bFJm8k5R.js";
import { n as S, r as C, t as w } from "./color.wgsl-B-qDJ_OM.js";
import { computed as T, createCommentVNode as E, createElementBlock as D, createElementVNode as O, defineComponent as k, inject as A, normalizeStyle as j, onScopeDispose as M, onUnmounted as N, openBlock as P, readonly as F, ref as I, shallowRef as L, useTemplateRef as R, watch as z } from "vue";
import { SpringProgress as B } from "@mkbabb/keyframes.js";
//#region src/components/blob/constants.ts
var V = 1 / 1.6, H = .5, U = {
	idle: {
		valence: 0,
		arousal: .35
	},
	happy: {
		valence: .8,
		arousal: .6
	},
	curious: {
		valence: .3,
		arousal: .5
	},
	sleepy: {
		valence: -.1,
		arousal: .1
	},
	excited: {
		valence: .7,
		arousal: 1
	}
}, W = (e, t, n) => e + (t - e) * n;
function G({ valence: e, arousal: t }) {
	return {
		orbitSpeedScale: W(.4, 2.2, t),
		wobbleScale: W(.5, 2, t),
		pulseFreq: W(.15, 1.5, t),
		pulseAmp: W(.008, .05, t),
		noiseAmp: W(.015, .045, t),
		hueRange: W(3, 25, t * .6 + (e * .5 + .5) * .4),
		satShift: W(-.05, .1, e * .5 + .5),
		brightnessShift: W(-.03, .08, e * .5 + .5),
		smoothK: W(.85, 1.35, t),
		pointerAttraction: W(-.2, .6, e * .5 + .5) * (.7 + .15 * t),
		mergeRate: W(2, .3, t),
		iridScale: W(.55, 1.35, t)
	};
}
var K = {
	idle: G(U.idle),
	happy: G(U.happy),
	curious: G(U.curious),
	sleepy: G(U.sleepy),
	excited: G(U.excited)
}, ee = {
	idle: 1500,
	happy: 1200,
	curious: 800,
	sleepy: 2500,
	excited: 600
}, te = 6e3, ne = .35, re = .85, ie = .2, ae = .015, oe = .02, se = .01, ce = .015, q = .75, le = 2e3, ue = .4, de = .18, fe = 5200, pe = /* @__PURE__ */ "uResolution.uTime.uBaseColor.uPointer.uPointerActive.uPointerAttraction.uPointerStrength.uBodyRadius.uPulsePhase.uPulseAmp.uNoiseAmp.uNoiseFreq.uNoiseSpeed.uWarpAmp.uSmoothK.uMerge.uStage.uMorphT.uMaxReach.uLit.uRimColor.uLightDir.uSpecStrength.uSpecShininess.uRimPower.uRimStrength.uShadow.uShadowSoftness.uIridescence.uIridHue.uIridSpeed.uSssScale.uSssPower.uCoreGlow.uHueRange.uSatShift.uBrightnessShift.uColorNoiseFreq.uColorNoiseSpeed.uStopCount.uSatCount.uSatColorActive.uTrailCount.uVelocity.uStretch".split(".");
//#endregion
//#region src/components/blob/composables/easing.ts
function me(e) {
	return e < .5 ? 2 * e * e : 1 - 2 * (1 - e) * (1 - e);
}
function he(e) {
	return e * e;
}
function ge(e) {
	return 1 - (1 - e) * (1 - e);
}
var _e = .3;
function ve(e) {
	let t = e < 0 ? 0 : e > 1 ? 1 : e;
	if (t < .3) {
		let e = t / _e;
		return -.06 * Math.sin(e * Math.PI);
	}
	if (t < .55) {
		let e = (t - _e) / .25;
		return (1 - (1 - e) * (1 - e) * (1 - e)) * 1.12;
	}
	let n = (t - .55) / .45;
	return 1 + Math.cos(n * Math.PI) * .12 * (1 - n);
}
//#endregion
//#region src/components/blob/composables/useBlobMood.ts
function ye(e, t, n) {
	let r = (e, t) => e + (t - e) * n;
	return {
		orbitSpeedScale: r(e.orbitSpeedScale, t.orbitSpeedScale),
		wobbleScale: r(e.wobbleScale, t.wobbleScale),
		pulseFreq: r(e.pulseFreq, t.pulseFreq),
		pulseAmp: r(e.pulseAmp, t.pulseAmp),
		noiseAmp: r(e.noiseAmp, t.noiseAmp),
		hueRange: r(e.hueRange, t.hueRange),
		satShift: r(e.satShift, t.satShift),
		brightnessShift: r(e.brightnessShift, t.brightnessShift),
		smoothK: r(e.smoothK, t.smoothK),
		pointerAttraction: r(e.pointerAttraction, t.pointerAttraction),
		mergeRate: r(e.mergeRate, t.mergeRate),
		iridScale: r(e.iridScale, t.iridScale)
	};
}
function be() {
	let e = I("idle"), t = I({ ...K.idle }), n = { ...K.idle }, r = { ...K.idle }, i = 0, a = 0, o = !1, s = 0, c = !1, l = !1, u = 0;
	function d(s, l = {}) {
		(l.source ?? "manual") === "manual" && (c = !0), !(s === e.value && !o) && (e.value = s, n = { ...t.value }, r = K[s], a = ee[s], i = 0, o = !0);
	}
	function f(e) {
		u = e.idleMs;
		let t = e.pointerActive && !l;
		if (l = e.pointerActive, c && (e.clicked || t) && (c = !1), !c) {
			if (e.clicked) {
				s = 900, d("excited", { source: "auto" });
				return;
			}
			s > 0 || (e.pointerActive ? d("curious", { source: "auto" }) : e.idleMs > 6e3 ? d("sleepy", { source: "auto" }) : d("idle", { source: "auto" }));
		}
	}
	function p() {
		return o || s > 0 || c && e.value !== "idle" ? !1 : !(!c && e.value !== "sleepy" && u < 6e3);
	}
	function m() {
		return o || s > 0 || c || e.value === "sleepy" ? Infinity : Math.max(0, te - u);
	}
	function h(e) {
		if (s > 0 && (s = Math.max(0, s - e)), !o) return;
		i += e;
		let c = Math.min(i / a, 1), l = me(c);
		t.value = ye(n, r, l), c >= 1 && (o = !1);
	}
	return {
		currentMood: F(e),
		params: F(t),
		setMood: d,
		update: f,
		tick: h,
		isSettled: p,
		nextAutoMoodMs: m
	};
}
//#endregion
//#region src/components/blob/composables/useBlobPointer.ts
function xe(e, t = {}) {
	let { hitRadius: n } = t, r = I({
		x: 0,
		y: 0
	}), i = I({
		x: 0,
		y: 0
	}), a = I(!1), o = I(0), s = 0, c = 0, l = {
		response: .18,
		dampingFraction: 1
	}, u = new B(l), d = new B(l), f = Array.from({ length: 15 }, () => ({
		x: 0,
		y: 0,
		radius: 0
	})), p = 0, m = 0, h = 0, g = 0;
	function _() {
		return (n ? n() : Infinity) * (1 + Math.max(0, h));
	}
	function v(t, n) {
		let r = e.value;
		if (!r) return !1;
		let i = r.getBoundingClientRect();
		if (i.width === 0 || i.height === 0) return !1;
		let a = (t - i.left) / i.width * 2 - 1, o = (n - i.top) / i.height * 2 - 1;
		return Math.hypot(a, o) <= _();
	}
	function y(t) {
		let n = e.value;
		if (!n) return;
		let r = n.getBoundingClientRect();
		s = (t.clientX - r.left) / r.width * 2 - 1, c = (t.clientY - r.top) / r.height * 2 - 1, a.value = Math.hypot(s, c) <= _();
	}
	function b() {
		a.value = !1;
	}
	let x = null;
	z(e, (e) => {
		x &&= (x(), null), e && (e.addEventListener("pointermove", y), e.addEventListener("pointerleave", b), x = () => {
			e.removeEventListener("pointermove", y), e.removeEventListener("pointerleave", b);
		});
	}, { immediate: !0 }), N(() => x?.());
	function S(e = 16) {
		let t = Math.min(e, 50), n = t / 1e3;
		a.value ? D = 0 : D += Math.min(e, 50);
		let l = a.value ? s : 0, _ = a.value ? c : 0;
		if (u.target = l, d.target = _, u.tickDt(t), d.tickDt(t), r.value = {
			x: u.value,
			y: d.value
		}, i.value = {
			x: u.velocity,
			y: d.velocity
		}, h !== 0 || g !== 0) {
			let e = -324 * h - 2 * ne * 18 * g;
			g += e * n, h += g * n, h < -.9 && (h = -.9), Math.abs(h) < 1e-4 && Math.abs(g) < 1e-4 && (h = 0, g = 0);
		}
		o.value = h;
		let v = Math.hypot(u.velocity, d.velocity);
		a.value || v > .05 ? (p = (p + 1) % 15, f[p].x = u.value, f[p].y = d.value, m = Math.min(m + 1, 15)) : m > 0 && (m = Math.max(0, m - 1));
	}
	function C(e) {
		let t = [];
		for (let n = 0; n < m; n++) {
			let r = (p - n + 30) % 15, i = f[r];
			t.push({
				x: i.x,
				y: i.y,
				radius: e * (1 - n / 15)
			});
		}
		return {
			sources: t,
			count: m
		};
	}
	let w = !1;
	function T(e) {
		g += e * 18, w = !0;
	}
	function E() {
		let e = w;
		return w = !1, e;
	}
	let D = 0;
	function O() {
		u.reset(0, 0), d.reset(0, 0), u.target = 0, d.target = 0, r.value = {
			x: 0,
			y: 0
		}, i.value = {
			x: 0,
			y: 0
		}, h = 0, g = 0, o.value = 0, m = 0;
	}
	function k() {
		return !(a.value || Math.hypot(u.velocity, d.velocity) > .001 || Math.abs(u.value) > .001 || Math.abs(d.value) > .001 || m > 0 || h !== 0 || g !== 0);
	}
	return {
		pointer: F(r),
		velocity: F(i),
		active: F(a),
		rawPointer: () => ({
			x: s,
			y: c
		}),
		pulse: F(o),
		idleMs: () => D,
		tick: S,
		trailSources: C,
		click: T,
		consumeClick: E,
		rest: O,
		isAtRest: k,
		hitTest: v
	};
}
//#endregion
//#region src/components/blob/composables/satelliteKinematics.ts
function Se(e, t, n, r, i) {
	let a = t / 4 * Math.PI * 2 + (e() - .5) * Math.PI, o = n * (re + e() * ie), s = r * (.3 + e() * .7);
	return {
		phase: "orbiting",
		phaseStart: i,
		phaseDuration: 6e3 + e() * 1e4,
		timeOrigin: i,
		angularSpeed: .08 + e() * .16,
		phaseOffset: a,
		baseRadiusX: o * (1 - s),
		baseRadiusY: o * (1 + s),
		wobbleAmp1: ae + e() * oe,
		wobbleFreq1: .08 + e() * .22,
		wobbleAmp2: se + e() * ce,
		wobbleFreq2: .18 + e() * .32,
		pertXAmp: .03 + e() * .05,
		pertXFreq: .06 + e() * .18,
		pertXPhase: e() * Math.PI * 2,
		pertYAmp: .03 + e() * .05,
		pertYFreq: .07 + e() * .17,
		pertYPhase: e() * Math.PI * 2,
		startX: 0,
		startY: 0,
		endX: 0,
		endY: 0,
		fissioning: !1,
		snapFired: !1
	};
}
function J(e, t, n, r) {
	let i = (t - e.timeOrigin) / 1e3, a = e.angularSpeed * n * i + e.phaseOffset, o = r * (e.wobbleAmp1 * Math.sin(e.wobbleFreq1 * i) + e.wobbleAmp2 * Math.sin(e.wobbleFreq2 * i + 1.3));
	return {
		x: (e.baseRadiusX + o) * Math.cos(a) + e.pertXAmp * Math.sin(e.pertXFreq * i + e.pertXPhase),
		y: (e.baseRadiusY + o) * Math.sin(a) + e.pertYAmp * Math.cos(e.pertYFreq * i + e.pertYPhase)
	};
}
function Ce(e, t, n, r, i) {
	e.timeOrigin = i, e.angularSpeed = .08 + t() * .16, e.phaseOffset = t() * Math.PI * 2;
	let a = n * (re + t() * ie), o = r * (.3 + t() * .7);
	e.baseRadiusX = a * (1 - o), e.baseRadiusY = a * (1 + o), e.wobbleAmp1 = ae + t() * oe, e.wobbleFreq1 = .08 + t() * .22, e.wobbleAmp2 = se + t() * ce, e.wobbleFreq2 = .18 + t() * .32, e.pertXAmp = .03 + t() * .05, e.pertXFreq = .06 + t() * .18, e.pertXPhase = t() * Math.PI * 2, e.pertYAmp = .03 + t() * .05, e.pertYFreq = .07 + t() * .17, e.pertYPhase = t() * Math.PI * 2;
}
//#endregion
//#region src/components/blob/composables/useBlobSatellites.ts
function Y(e, t, n) {
	return t + e() * (n - t);
}
function X(e) {
	return e < 0 ? 0 : e > 1 ? 1 : e;
}
function Z(e, t, n) {
	return e + (t - e) * n;
}
function Q(e, t, n, r) {
	e.phase = t, e.phaseStart = n, e.phaseDuration = r;
}
function we(e, t) {
	let n = h(g(t + "goo")), r = [], i = [], a = [], o = -Infinity, s = e.geometry.orbitRadius, c = NaN, l = -1, u = null;
	function d() {
		let t = e.geometry.orbitRadius;
		if (t !== s && s > 0) {
			let e = t / s;
			for (let t of r) t.baseRadiusX *= e, t.baseRadiusY *= e;
			s = t;
		}
	}
	function f(t) {
		let o = e.geometry.satelliteCount;
		for (; r.length < o;) r.push(Se(n, r.length, e.geometry.orbitRadius, e.geometry.eccentricity, t)), i.push({
			x: 0,
			y: 0,
			radius: e.geometry.satelliteRadius,
			opacity: 0,
			fissioning: !1
		}), a.push({
			x: 0,
			y: 0,
			start: 0
		});
		r.length > o && (r.length = o, i.length = o, a.length = o, l >= o && (l = -1));
	}
	function p(t, s) {
		f(t), d();
		let p = s.orbitSpeedScale;
		if (p !== c && Number.isFinite(c)) for (let e of r) e.phaseOffset += e.angularSpeed * (c - p) * ((t - e.timeOrigin) / 1e3);
		c = p;
		let m = r.length, h = s.mergeRate, g = e.geometry.satelliteRadius, _ = e.satellites.mergeDuration, v = e.satellites.emergeDuration, y = e.satellites.orbitDuration, b = e.satellites.absorbedDuration, x = e.surface.fissionAmp ?? 0, S = Math.max(0, Math.min(1, (2 - h) / 1.7)), C = Math.max(0, Math.min(1, x * (.4 + .6 * S))), w = ue - de;
		for (let c = 0; c < m; c++) {
			let d = r[c], f = t - d.phaseStart, p = X(d.phaseDuration > 0 ? f / d.phaseDuration : 1);
			switch (d.phase) {
				case "orbiting":
					if (p >= 1) if (t - o < 3e3 * h) d.phaseStart = t, d.phaseDuration = Y(n, y[0], y[1]);
					else if (C > 0 && l < 0 && n() < C * .75) {
						let e = i[c];
						d.startX = e.x, d.startY = e.y, d.fissioning = !0, d.snapFired = !1, l = c, Q(d, "fissioning", t, fe), o = t;
					} else {
						let e = J(d, t, s.orbitSpeedScale, s.wobbleScale);
						d.startX = e.x, d.startY = e.y;
						let n = Math.hypot(e.x, e.y), r = n > .01 ? .08 / n : 0;
						d.endX = e.x * r, d.endY = e.y * r, Q(d, "merging", t, _), o = t;
					}
					break;
				case "fissioning":
					if (p >= 1) {
						d.fissioning = !1, l === c && (l = -1);
						let e = a[c];
						e.x = i[c].x, e.y = i[c].y, e.start = t, Q(d, "orbiting", t, Y(n, y[0], y[1]));
					}
					break;
				case "merging":
					p >= 1 && Q(d, "absorbed", t, Y(n, b[0], b[1]));
					break;
				case "absorbed":
					if (p >= 1) {
						Ce(d, n, e.geometry.orbitRadius, e.geometry.eccentricity, t);
						let r = J(d, t + 3e3, s.orbitSpeedScale, s.wobbleScale);
						d.endX = r.x, d.endY = r.y;
						let i = Math.hypot(r.x, r.y), a = i > .01 ? .08 / i : 0;
						d.startX = r.x * a, d.startY = r.y * a, Q(d, "emerging", t, v);
					}
					break;
				case "emerging":
					if (p >= 1) {
						let e = a[c];
						e.x = d.endX, e.y = d.endY, e.start = t, d.timeOrigin = t, d.phaseOffset = Math.atan2(d.endY, d.endX), Q(d, "orbiting", t, Y(n, y[0], y[1]));
					}
					break;
			}
			let m, x, S, T;
			switch (d.phase) {
				case "orbiting": {
					let e = J(d, t, s.orbitSpeedScale, s.wobbleScale), n = a[c], r = t - n.start;
					if (n.start > 0 && r < 2e3) {
						let t = X(r / le), i = t * t * (3 - 2 * t);
						m = Z(n.x, e.x, i), x = Z(n.y, e.y, i);
					} else m = e.x, x = e.y;
					S = q, T = 1;
					break;
				}
				case "merging": {
					let e = he(X((t - d.phaseStart) / d.phaseDuration));
					m = Z(d.startX, d.endX, e), x = Z(d.startY, d.endY, e);
					let n = X((t - d.phaseStart) / d.phaseDuration);
					S = n > .85 ? Z(q, 0, (n - .85) / .15) : q, T = Z(1, .65, e);
					break;
				}
				case "absorbed":
					m = 0, x = 0, S = 0, T = .5;
					break;
				case "emerging": {
					let e = ge(X((t - d.phaseStart) / d.phaseDuration));
					m = Z(d.startX, d.endX, e), x = Z(d.startY, d.endY, e);
					let n = X((t - d.phaseStart) / d.phaseDuration);
					S = n < .1 ? Z(0, q, n / .1) : q, T = Z(.65, 1, e);
					break;
				}
				case "fissioning": {
					let e = X((t - d.phaseStart) / d.phaseDuration), n = ve(e), r = X(e / _e), i = r * r * (3 - 2 * r), a = Z(Math.hypot(d.startX, d.startY), de + w * n, i), o = J(d, t, s.orbitSpeedScale, s.wobbleScale), c = Math.hypot(o.x, o.y), l = c > 1e-4 ? o.x / c : Math.cos(d.phaseOffset), f = c > 1e-4 ? o.y / c : Math.sin(d.phaseOffset);
					m = l * a, x = f * a, S = q, T = Z(1, Z(.78, 1, X(n)), i), !d.snapFired && e >= .42 && (d.snapFired = !0, u?.(Math.min(.4, .18 + .22 * C)));
					break;
				}
			}
			let E = i[c];
			E.x = m, E.y = x, E.radius = g * T, E.opacity = S, E.fissioning = d.fissioning;
		}
	}
	function m() {
		for (let e of r) e.phaseOffset += (n() - .5) * .6, e.pertXPhase += n() * Math.PI, e.pertYPhase += n() * Math.PI;
	}
	function _(e) {
		n = h(g(e + "goo"));
	}
	function v(e) {
		u = e;
	}
	function y() {
		for (let e of r) if (e.phase !== "orbiting") return !1;
		return !0;
	}
	function b(e) {
		let t = Infinity;
		for (let e of r) {
			let n = e.phaseStart + e.phaseDuration;
			n < t && (t = n);
		}
		return t === Infinity ? e + 3e4 : t;
	}
	return {
		sources: i,
		tick: p,
		nudge: m,
		reseed: _,
		onPinch: v,
		isQuiescent: y,
		nextEventMs: b
	};
}
//#endregion
//#region src/components/blob/shaders/metaball.vert.ts
var Te = "#version 300 es\n\nin vec2 aPosition;\nout vec2 vUv;\n\nvoid main() {\n    vUv = 0.5 * (aPosition + 1.0);\n    gl_Position = vec4(aPosition, 0.0, 1.0);\n}", Ee = "// --- SDF ---\n\nfloat sdCircle(vec2 p, vec2 center, float radius) {\n    return length(p - center) - radius;\n}\n\n// Value and gradient circle: returns vec3(d, dd/dx, dd/dy). The circle\n// gradient is the UNIT radial direction (p - center)/length(p - center) (the\n// eikonal property holds EXACTLY for a circle), guarded at the degenerate centre.\n// This is the keystone of the analytic-gradient smin: carrying the gradient\n// through the scene field DELETES the per-pixel 4-tap normal (4 full sceneDist\n// evals, each running 3-octave FBM + the sat/trail loops).\nvec3 sdgCircle(vec2 p, vec2 center, float radius) {\n    vec2 d = p - center;\n    float len = length(d);\n    vec2 grad = len > 1e-6 ? d / len : vec2(0.0, 1.0);\n    return vec3(len - radius, grad);\n}\n\n// IQ 2024 quadratic-polynomial smin, NORMALIZED so k is a blend band in distance\n// units. The k *= 4.0 pre-scale makes the h*h*k*0.25 poly's effective blend width\n// equal to k (the un-normalized form's width was 0.25*k).\nfloat sminQuadratic(float a, float b, float k) {\n    k *= 4.0;\n    float h = max(k - abs(a - b), 0.0) / k;\n    return min(a, b) - h * h * k * 0.25;\n}\n\n// IQ circular smin — a quarter-circle fillet at the seam (rounder than the\n// quadratic). The k *= 1.0/(1.0-sqrt(0.5)) factor normalizes k to the same\n// blend-band units so the merge axis swaps shape without re-tuning uSmoothK.\nfloat sminCircular(float a, float b, float k) {\n    k *= 1.0 / (1.0 - sqrt(0.5));\n    float h = max(k - abs(a - b), 0.0) / k;\n    return min(a, b) - k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));\n}\n\n// Config-gated merge dispatch — uMerge 0 = quadratic, 1 = circular.\nfloat smin(float a, float b, float k) {\n    if (uMerge > 0.5) return sminCircular(a, b, k);\n    return sminQuadratic(a, b, k);\n}\n\n// Value and gradient smin. a/b are vec3(dist, grad.xy); the blended\n// gradient is mix(a.yz, b.yz, w) with the interpolation weight w the distance\n// blend uses (IQ's vec2-smin insight). This propagates the analytic gradient\n// through the merge so the surface normal reads the field gradient DIRECTLY — no\n// finite-difference tap. The blend weight matches each variant.\nvec3 sminQuadraticG(vec3 a, vec3 b, float k) {\n    k *= 4.0;\n    float h = max(k - abs(a.x - b.x), 0.0) / k;\n    float m = h * h * k * 0.25;\n    // h-weight that selects which surface dominates (0 → a, 1 → b).\n    float w = (a.x < b.x) ? 0.5 * h * h : 1.0 - 0.5 * h * h;\n    float dist = min(a.x, b.x) - m;\n    vec2 grad = mix(a.yz, b.yz, w);\n    return vec3(dist, grad);\n}\n\nvec3 sminCircularG(vec3 a, vec3 b, float k) {\n    k *= 1.0 / (1.0 - sqrt(0.5));\n    float h = max(k - abs(a.x - b.x), 0.0) / k;\n    float m = k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));\n    float w = (a.x < b.x) ? 0.5 * h : 1.0 - 0.5 * h;\n    float dist = min(a.x, b.x) - m;\n    vec2 grad = mix(a.yz, b.yz, w);\n    return vec3(dist, grad);\n}\n\nvec3 sminG(vec3 a, vec3 b, float k) {\n    if (uMerge > 0.5) return sminCircularG(a, b, k);\n    return sminQuadraticG(a, b, k);\n}", De = "// --- Noise ---\n\nfloat hash21(vec2 p) {\n    vec3 p3 = fract(vec3(p.xyx) * 0.1031);\n    p3 += dot(p3, p3.yzx + 33.33);\n    return fract((p3.x + p3.y) * p3.z);\n}\n\n// IQ analytic-derivative gradient noise — value in .x, ANALYTIC gradient\n// (d/dx, d/dy) in .yz, from one eval. The quintic fade has a continuous 2nd\n// derivative so the gradient is smooth (a cubic smoothstep fade would crease it).\n// (Inigo Quilez, https://iquilezles.org/articles/gradientnoise/.)\nvec3 noised(vec2 p) {\n    vec2 i = floor(p);\n    vec2 f = fract(p);\n\n    // Quintic fade + its derivative.\n    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);\n    vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);\n\n    // Per-corner gradient vectors from the hash (centred to [-1, 1]).\n    vec2 ga = -1.0 + 2.0 * vec2(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(7.3, 0.0)));\n    vec2 gb = -1.0 + 2.0 * vec2(hash21(i + vec2(1.0, 0.0)), hash21(i + vec2(8.3, 0.0)));\n    vec2 gc = -1.0 + 2.0 * vec2(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(7.3, 1.0)));\n    vec2 gd = -1.0 + 2.0 * vec2(hash21(i + vec2(1.0, 1.0)), hash21(i + vec2(8.3, 1.0)));\n\n    float va = dot(ga, f - vec2(0.0, 0.0));\n    float vb = dot(gb, f - vec2(1.0, 0.0));\n    float vc = dot(gc, f - vec2(0.0, 1.0));\n    float vd = dot(gd, f - vec2(1.0, 1.0));\n\n    // Value, remapped to [0,1] so it drops in as the valueNoise.\n    float n = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * (va - vb - vc + vd);\n    float value = 0.5 + 0.5 * n;\n\n    // Analytic gradient (chain rule through the bilinear blend + the fade).\n    vec2 grad =\n        ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) +\n        du * (vec2(u.y, u.x) * (va - vb - vc + vd) + vec2(vb, vc) - va);\n    return vec3(value, 0.5 * grad);\n}\n\n// Rotated-octave FBM over the analytic gradient noise: a fixed ~0.5 rad 2x2\n// rotation between octaves breaks the axis-aligned banding. The rotation CONSTANT\n// is spliced from the shared chunk; the loops below\n// stay blob-local (param octaves + the LIQUID lacunarity/persistence, per §3a).", Oe = 1.8, ke = .42, Ae = `float fbm(vec2 p, int octaves) {
    float value = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    for (int i = 0; i < 4; i++) {
        if (i >= octaves) break;
        value += amp * noised(p * freq).x;
        p = FBM_ROT * p;
        freq *= ${Oe.toFixed(1)};
        amp *= ${ke.toFixed(2)};
    }
    return value;
}

// FBM with analytic gradient. Returns vec3(value, ∂/∂x, ∂/∂y). The
// gradient accumulates noised()'s analytic gradient per octave, chain-ruled
// through the per-octave frequency scale AND the FBM_ROT rotation: octave i samples
// at R^i · (freq·p), so the gradient w.r.t. the ORIGINAL p picks up freq and
// the accumulated rotation transpose (R^T)^i. The keystone feed for the
// analytic surface normal — it DELETES the per-pixel 4-tap finite difference.
vec3 fbmG(vec2 p, int octaves) {
    float value = 0.0;
    vec2 grad = vec2(0.0);
    float amp = 0.5;
    float freq = 1.0;
    // The accumulated octave rotation R^i — its transpose maps the i-th octave's
    // local gradient back into the ORIGINAL p frame. Seeded at identity (octave 0).
    mat2 rotAccum = mat2(1.0, 0.0, 0.0, 1.0);
    vec2 pp = p;
    for (int i = 0; i < 4; i++) {
        if (i >= octaves) break;
        vec3 n = noised(pp * freq);
        value += amp * n.x;
        // d(value)/dp = amp · freq · (R^i)^T · noised.yz  (the rotated chain rule).
        grad += amp * freq * (transpose(rotAccum) * n.yz);
        pp = FBM_ROT * pp;
        freq *= ${Oe.toFixed(1)};
        amp *= ${ke.toFixed(2)};
        rotAccum = FBM_ROT * rotAccum;
    }
    return vec3(value, grad);
}

// One domain-warp pass with the ANALYTIC GRADIENT carried (warp-Jacobian
// APPROXIMATION per the SOTA deepening [2]: the warp is low-frequency, so the
// gradient of the OUTER fbm dominates and the warp-offset Jacobian is dropped —
// the error is sub-perceptible and full autodiff is overfit for one blob).
vec3 fbmWarpedG(vec2 p, int octaves, float warpAmp) {
    if (warpAmp <= 0.0) return fbmG(p, octaves);
    vec2 q = vec2(fbm(p + vec2(0.0, 0.0), octaves), fbm(p + vec2(5.2, 1.3), octaves));
    return fbmG(p + warpAmp * (q - 0.5), octaves);
}
`, je = "// Edit #4's gamut step — hue-preserving inward chroma clamp. If the linear result\n// is out of [0,1], bisect chroma toward 0 (L + h fixed) until in gamut. Preserves\n// hue exactly (only C shrinks). 16 steps resolve C to < 2^-16 of its span.\nbool inGamut(vec3 lin) {\n    return all(greaterThanEqual(lin, vec3(0.0))) && all(lessThanEqual(lin, vec3(1.0)));\n}\nvec3 gamutClampOklch(vec3 lch) {\n    vec3 lin = oklabToLinearSrgb(oklchToOklab(lch));\n    if (inGamut(lin)) return lch;\n    float lo = 0.0;\n    float hi = lch.y;\n    for (int i = 0; i < 16; i++) {\n        float mid = 0.5 * (lo + hi);\n        vec3 test = vec3(lch.x, mid, lch.z);\n        if (inGamut(oklabToLinearSrgb(oklchToOklab(test)))) {\n            lo = mid;\n        } else {\n            hi = mid;\n        }\n    }\n    return vec3(lch.x, lo, lch.z);\n}", Me = "#version 300 es\nprecision highp float;\n\nin vec2 vUv;\nout vec4 fragColor;\n\nuniform vec2 uResolution;\nuniform float uTime;\nuniform vec3 uBaseColor;\n\n// Multi-stop palette — 2-4 in-family OKLCh stops (uploaded GAMMA sRGB, like\n// uBaseColor). uStopCount <= 1 falls back to uBaseColor (the single-color default,\n// zero regression). MAX_BLOB_STOPS is a compile-time #define.\n#define MAX_BLOB_STOPS 4\nuniform int uStopCount;\nuniform vec3 uPalette[MAX_BLOB_STOPS];\n\n// Pointer\nuniform vec2 uPointer;\nuniform float uPointerActive;\nuniform float uPointerAttraction;\nuniform float uPointerStrength;\n\n// Main body\nuniform float uBodyRadius;\n\n// Pulsation\nuniform float uPulsePhase;\nuniform float uPulseAmp;\n\n// Surface noise\nuniform float uNoiseAmp;\nuniform float uNoiseFreq;\nuniform float uNoiseSpeed;\n\n// Gooey\nuniform float uSmoothK;\nuniform float uMerge;   // 0 = quadratic smin, 1 = circular smin (rounder menisci)\n\n// The stripped-surface gate. 1.0 = the flat shadowless fill-only floor; 0.0 = the\n// dressed pipeline. It is derived from the single uMorphT surface scalar.\nuniform float uStage;\n\n// The blob-to-meatball shading-morph scalar. 0.0 = the flat blob\n// fill (byte-identical to the STAGE-1 floor), 1.0 = the fully-dressed lit meatball; the\n// in-between LERPS the surface shading (NOT the geometry — the smin field is shared). The\n// renderer clamps it from config.morphT. Animating 0 to 1 gets the live morph.\nuniform float uMorphT;\n\n// The pre-FBM bounding-discard radius in UV space. main() early-outs\n// to a transparent write for any fragment OUTSIDE this radius BEFORE the two 3-octave\n// FBM calls + the OKLCh round-trip. The renderer uploads it PADDED by every\n// outward-expanding term (body + eccentric orbit + sat radius + smin band + FBM edge\n// amplitude + click-pulse + a lean/squash safety pad) so it NEVER clips the wet\n// meniscus (IQ: inflate the bound to match any outward op).\nuniform float uMaxReach;\n\n// Membrane — domain-warp strength on the FBM edge displacement (0 = plain fbm).\nuniform float uWarpAmp;\n\n// Lit glass surface — gated behind uLit so the flat fill stays default.\nuniform float uLit;             // 0 = flat fill (default), 1 = lit droplet\nuniform vec3 uRimColor;         // Fresnel rim tint (GAMMA sRGB, via the /color leaf)\nuniform vec3 uLightDir;         // normalized light direction (x, y, z)\nuniform float uSpecStrength;    // Blinn-Phong specular weight\nuniform float uSpecShininess;   // specular exponent (16-64, tight glint)\nuniform float uRimPower;        // Fresnel/Schlick exponent (~2-3)\nuniform float uRimStrength;     // Fresnel rim weight\n\n// The procedural 2D SDF soft-shadow march, the GLSL twin of\n// the WGSL res.z/res.w lanes). uShadow gates the IQ rmshadows soft contact shadow that\n// FOLLOWS the irregular silhouette; uShadowSoftness is the penumbra hardness (4-48).\nuniform float uShadow;          // 0 = no shadow, 1 = the soft contact shadow ON\nuniform float uShadowSoftness;  // penumbra hardness (inverse light-source size, 4-48)\n\n// Iridescence + fake subsurface — translucent-gel read.\nuniform float uIridescence;     // warm-pearl rim sheen weight (0 = off)\nuniform float uIridHue;         // base hue (radians) the cosine palette biases toward (warm)\nuniform float uIridSpeed;       // animated-thickness scroll for the iridescent t\nuniform float uSssScale;        // fast-SSS back-light weight\nuniform float uSssPower;        // fast-SSS exponent\nuniform float uCoreGlow;        // thickness-driven inner-luminosity lift\n\n// Color perturbation (perceptually uniform — OKLCh L/C/h)\nuniform float uHueRange;        // degrees of hue swing (converted to radians)\nuniform float uSatShift;        // OKLCh chroma swing\nuniform float uBrightnessShift; // OKLCh lightness bias\nuniform float uColorNoiseFreq;\nuniform float uColorNoiseSpeed;\n\n// Satellites (max 4)\n#define MAX_SATS 4\nuniform int uSatCount;\nuniform vec2 uSatPos[MAX_SATS];\nuniform float uSatRadius[MAX_SATS];\nuniform float uSatOpacity[MAX_SATS];\n\n// The per-satellite explicit-shade seam widens the GL color contract for the hero blob.\n// uSatColorActive == 0 is the default (the derived\n// palette shade, UNCHANGED): blendSatColor() early-returns and touches\n// nothing. When a consumer supplies explicit per-satellite shades (uSatColor[i], GAMMA\n// sRGB, at uSatColorAmt[i] weight — typically 1) the fragment blends the base palette\n// OKLCh toward each satellite's shade, weighted by that satellite's smin-field proximity\n// at this pixel. The body keeps the derived base (the ask is per-SATELLITE).\nuniform int uSatColorActive;\nuniform vec3 uSatColor[MAX_SATS];\nuniform float uSatColorAmt[MAX_SATS];\n\n// Pointer trail — a decaying-radius pseudopod toward the cursor. uTrail is a\n// COMPILE-TIME-SIZED array (GLSL ES 3.00 forbids a uniform-sized array) with a\n// DYNAMIC break on uTrailCount, mirroring the satellite loop. Later samples paint\n// smaller metaballs (r *= 1 - i/N) so the trail tapers into a tail.\n#define TRAIL_N 15\nuniform int uTrailCount;\nuniform vec2 uTrailPos[TRAIL_N];\nuniform float uTrailRadius[TRAIL_N];\n\n// Velocity-driven volume-preserving squash-and-stretch.\nuniform vec2 uVelocity;   // smoothed pointer velocity (motion direction + speed)\nuniform float uStretch;   // squash-stretch magnitude (0 = off)\n\nconst float PI = 3.141592653589793;\n", Ne = "\n", Pe = Me + Ne + De + `
${x}

` + Ae + Ne + Ee + `

// --- Color (Ottosson OKLab/OKLCh — value.js EXACT constants, transposed) ---
//
// The OETF (srgbToLinear/linearToSrgb) + the four Ottosson matrices + their space
// conversions are spliced from src/composables/glass/procedural/color.glsl.ts.
// They live there
// ONCE so the OETF can never diverge from aurora's; the line-for-line TS port
// (__tests__/metaball-color.glsl-port.ts) mirrors that chunk. The gamut-clamp
// below stays blob-local (aurora has no in-shader OKLCh path).
${_}
${y}

` + je + "\n\n// De-synced breath. The body throb was a single sin(uPulsePhase), a\n// mechanical pulse that re-syncs every cycle. Three DETUNED sines at IRRATIONAL\n// frequency ratios (1, 0.13/0.09 ≈ 1.444, 0.31) never re-phase, so the membrane\n// breathes like a living creature (an asymmetric slower-exhale calm band) rather\n// than a metronome. Normalized so the composite stays in ~[-1, 1].\nfloat breath(float phase) {\n    return (sin(phase)\n          + 0.5 * sin(phase * 1.4444 + 1.7)\n          + 0.28 * sin(phase * 0.31 + 4.1)) / 1.78;\n}\n\n// The composite SDF field with its analytic gradient, returned as\n// vec3(dist, ∂d/∂x, ∂d/∂y). The domain-warped body membrane smin-merged with the\n// satellites + trail; the gradient propagates through sminG's mix(a.yz, b.yz, h)\n// so the surface normal reads the field gradient DIRECTLY (the 4-tap finite\n// difference is DELETED — its 4 full evals per lit pixel are gone).\n//\n// The ANISOTROPIC SQUASH (volume-preserving stretch) is a linear map\n// bodyUv = D·R·uv (R rotates world→(motion-axis, perp); D = diag(1/sa, sa)). The\n// body field's gradient is computed in bodyUv space, so it MUST be transformed back\n// to uv space by M^T = R^T·D (the inverse-transpose handling the SOTA-deepening [2]\n// warns the 4-tap did implicitly by sampling in screen space).\nvec3 sceneDistG(vec2 uv) {\n    // De-synced pulsing body radius.\n    float bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;\n\n    // Velocity-driven, volume-preserving squash-and-stretch with saturated amplitude.\n    // sa is the stretch along motion, exactly 1/sa perpendicular (area-preserving).\n    // The basis (ax, perp) is captured so the gradient can be transformed back below.\n    //\n    // The form sa = 1 + speed*uStretch rode an UNBOUNDED critically-damped spring\n    // velocity (O(5-8)/s on a fast flick) -> sa ~ 1.78-2.25x elongation, a violent\n    // taffy-pull. A tanh saturation sa = 1 + tanh(speed*k)*uStretch caps the elongation\n    // at 1 + uStretch (~1.5x at the default stretch 0.5) no matter how fast the flick —\n    // the fastest flick reads as a lively bounce, never a rubber-band snap (the standard\n    // volume-preserving squash-and-stretch restraint). k = 1.6 keeps the tanh in its\n    // near-linear regime for a slow drag (the gentle squash still reads) and saturates\n    // only the fast flick.\n    vec2 bodyUv = uv;\n    vec2 ax = vec2(1.0, 0.0);\n    vec2 perp = vec2(0.0, 1.0);\n    float sa = 1.0;\n    float speed = length(uVelocity);\n    bool squashed = uStretch > 0.0 && speed > 1e-4;\n    if (squashed) {\n        ax = uVelocity / speed;\n        perp = vec2(-ax.y, ax.x);\n        sa = 1.0 + tanh(speed * 1.6) * uStretch;\n        bodyUv = vec2(dot(uv, ax) / sa, dot(uv, perp) * sa);\n    }\n\n    // Domain-warped FBM displacement WITH its analytic gradient (the warp-Jacobian\n    // approximation per [2]). disp = (noiseVal - 0.5) · uNoiseAmp; its gradient in\n    // bodyUv space is uNoiseAmp · uNoiseFreq · fbmGrad (the uNoiseFreq chain factor\n    // from the bodyUv·uNoiseFreq argument).\n    vec3 fbmv = fbmWarpedG(bodyUv * uNoiseFreq + uTime * uNoiseSpeed, 3, uWarpAmp);\n    float bodyDisplacement = (fbmv.x - 0.5) * uNoiseAmp;\n    vec2 dispGradBody = uNoiseAmp * uNoiseFreq * fbmv.yz;\n\n    // Body circle WITH gradient (in bodyUv space). The displaced radius subtracts\n    // the displacement, so the body gradient is circleGrad - dispGrad (sign per\n    // [2]: d = circleDist - displacement ⇒ grad = circleGrad - dispGrad).\n    vec3 bodyG = sdgCircle(bodyUv, vec2(0.0), bodyR + bodyDisplacement);\n    vec2 bodyGradBody = bodyG.yz - dispGradBody;\n\n    // Transform the body gradient back to uv space: g_uv = R^T · D · g_body, i.e.\n    // scale by D = diag(1/sa, sa) in the (ax, perp) frame then reconstruct in world.\n    vec2 bodyGradUv;\n    if (squashed) {\n        vec2 scaled = vec2(bodyGradBody.x / sa, bodyGradBody.y * sa);\n        bodyGradUv = scaled.x * ax + scaled.y * perp;\n    } else {\n        bodyGradUv = bodyGradBody;\n    }\n    vec3 d = vec3(bodyG.x, bodyGradUv);\n\n    // Satellites — smin-merged into the body (uMerge selects quadratic/circular).\n    for (int i = 0; i < MAX_SATS; i++) {\n        if (i >= uSatCount) break;\n        vec3 satG = sdgCircle(uv, uSatPos[i], uSatRadius[i]);\n        satG.x += (1.0 - uSatOpacity[i]) * 0.3;\n        d = sminG(d, satG, uSmoothK);\n    }\n\n    // Pointer trail — a decaying-radius pseudopod reaching toward the cursor,\n    // smin-merged so it stretches an elastic limb and snaps back.\n    for (int i = 0; i < TRAIL_N; i++) {\n        if (i >= uTrailCount) break;\n        vec3 trailG = sdgCircle(uv, uTrailPos[i], uTrailRadius[i]);\n        d = sminG(d, trailG, uSmoothK);\n    }\n    return d;\n}\n\n// The analytic surface normal. The field gradient grad2d arrives\n// DIRECTLY from sceneDistG (no 4-tap). The smin field is sub-unit (the CD family\n// |grad| ≤ 1) so the gradient is NOT unit-length — normalize() before the dome\n// lift (the unit contract is on the FINAL lifted normal N, not the raw field\n// gradient). The Z dome: 'interior' is the normalized depth inward from the rim\n// (-d/bodyR); z = sqrt(1 - (1 - interior)^2) is the unit half-sphere profile (flat\n// centre, steep rim). N tilts outward along the field gradient near the rim and\n// points at the viewer deep inside.\nvec3 surfaceNormalFromGrad(vec2 grad2d, float d, float bodyR) {\n    vec2 g = normalize(grad2d + vec2(1e-6));\n    float interior = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);\n    float z = sqrt(max(0.0, 1.0 - (1.0 - interior) * (1.0 - interior)));\n    return normalize(vec3(g * (1.0 - z), z) + vec3(0.0, 0.0, 1e-6));\n}\n\n// The 2D SDF soft-shadow march (IQ rmshadows improved penumbra,\n// research/viz/goo-blob.md §2.3, §5). The GLSL twin of the WGSL softShadow2D — a procedural\n// soft contact shadow FOLLOWING the irregular metaball silhouette (NOT a hard disc/box\n// shadow). Marches from ro along rd (the in-plane projection of uLightDir),\n// accumulating the closest miss via the Aaltonen penumbra (y = h*h/(2*ph) + d =\n// sqrt(h*h - y*y)) that kills the banding the naive res = min(res, h/(w*t)) shows. CHEAP:\n// 24 steps, re-uses the SAME sceneDistG().x field (NO separate field re-eval, NO FBO/\n// multi-pass — the procedural field needs none). w is the penumbra hardness (inverse\n// light-source size -> uShadowSoftness). Derivative-FREE. Returns 1.0 (lit) -> 0.0 (occluded).\nfloat softShadow2D(vec2 ro, vec2 rd, float mint, float maxt, float w) {\n    float res = 1.0;\n    float ph = 1e20;\n    float t = mint;\n    for (int i = 0; i < 24; i++) {\n        if (t >= maxt) break;\n        float h = sceneDistG(ro + rd * t).x;\n        if (h < 0.001) return 0.0;\n        float y = h * h / (2.0 * ph);\n        float dd = sqrt(max(h * h - y * y, 0.0));\n        res = min(res, dd / (w * max(0.001, t - y)));\n        ph = h;\n        t += h;\n    }\n    return clamp(res, 0.0, 1.0);\n}\n\n// Sample the multi-stop palette at t in [0,1], interpolating adjacent\n// stops in OKLab with a MIDPOINT CHROMA-BUMP (a linear OKLab mix of a vivid pair\n// dips chroma through grey; the bump lifts it back). Falls back to uBaseColor when\n// uStopCount <= 1. Returns an OKLCh stop [L, C, h(rad)].\nvec3 samplePaletteOklch(float t) {\n    if (uStopCount <= 1) return oklabToOklch(srgbToOklab(uBaseColor));\n    float n = float(uStopCount);\n    float ft = clamp(t, 0.0, 1.0) * (n - 1.0);\n    int i0 = int(floor(ft));\n    int i1 = min(i0 + 1, uStopCount - 1);\n    float f = ft - float(i0);\n    // Fetch adjacent stops (uPalette is gamma sRGB) → OKLab.\n    vec3 labA = srgbToOklab(uPalette[i0]);\n    vec3 labB = srgbToOklab(uPalette[i1]);\n    vec3 lab = mix(labA, labB, f);\n    vec3 lch = oklabToOklch(lab);\n    // Midpoint chroma-bump: a bell (peaks at f=0.5) lifts C off the grey midpoint.\n    lch.y += 0.03 * sin(PI * f);\n    return lch;\n}\n\n// The per-satellite explicit-shade blend widens the GL color contract for the hero blob.\n// It is off by default: uSatColorActive == 0 returns oklch\n// UNCHANGED (uniform control flow, zero cost). When ON, each\n// satellite carrying a positive uSatColorAmt tints the fragments in its smin-field\n// neighbourhood toward its explicit shade — mixed in OKLab (the samplePaletteOklch\n// convention; no hue wrap). The proximity weight rides the SAME opacity-inflated distance\n// the sceneDistG satellite term uses, so a fading satellite's tint fades with it. The\n// body keeps the derived palette base (no uBodyColor fork — the ask is per-SATELLITE).\nvec3 blendSatColor(vec3 oklch, vec2 uv) {\n    if (uSatColorActive == 0) return oklch;\n    vec3 lab = oklchToOklab(oklch);\n    for (int i = 0; i < MAX_SATS; i++) {\n        if (i >= uSatCount) break;\n        float amt = clamp(uSatColorAmt[i], 0.0, 1.0);\n        if (amt <= 0.0) continue;\n        // Proximity: 1 well inside satellite i, fading to 0 across the smin band. The\n        // opacity-inflated distance matches sceneDistG's satellite term.\n        float di = sdCircle(uv, uSatPos[i], uSatRadius[i]) + (1.0 - uSatOpacity[i]) * 0.3;\n        float w = (1.0 - smoothstep(-uSatRadius[i], uSmoothK, di)) * amt;\n        lab = mix(lab, srgbToOklab(uSatColor[i]), clamp(w, 0.0, 1.0));\n    }\n    return oklabToOklch(lab);\n}\n\nvoid main() {\n    vec2 uv = vUv - 0.5;\n\n    // Pre-FBM bounding early-out. The oversized canvas (1.6x the\n    // wrapper) runs the full fragment ALU — two 3-octave FBM evals + the OKLCh\n    // round-trip + the lit/iridescence/SSS block — on a large transparent border\n    // otherwise (~60% of the canvas is outside the droplet reach). Any fragment beyond\n    // uMaxReach (the PADDED worst-case painted reach, uploaded so it never clips the\n    // wet meniscus) writes transparent and returns BEFORE any of that work. This is a\n    // transparent WRITE, NOT a GLSL discard: the pass is a pure premultiplied blend\n    // with no depth, and discard disables the tiled-renderer fast path on mobile GPUs.\n    // No fwidth is computed before the return, so there is no\n    // derivative-in-non-uniform-control-flow hazard (the kept pixels compute their own\n    // fwidth normally below). The pad covers the pointer-lean uv shift, so testing the\n    // pre-deform uv is safe.\n    if (dot(uv, uv) > uMaxReach * uMaxReach) {\n        fragColor = vec4(0.0);\n        return;\n    }\n\n    // Pointer deformation — honor the SIGN of uPointerAttraction: a positive\n    // attraction leans the body IN toward the cursor, a negative shies it AWAY. The\n    // signed influence flows straight into the UV shift (no hardcoded repulsion).\n    //\n    // The sign was inverted in the rendered result. The\n    // sample-shift sign here was uv -= dir*influence; the live readback (an attraction\n    // sweep over a HELD pointer) measured the body shifting MORE toward the cursor as\n    // attraction went MORE NEGATIVE (a=-1 -> +0.081, a=0 -> +0.063, a=+1 -> +0.042) —\n    // exactly inverted: a shy-away -1 LUNGED at the cursor, a lean-in +1 pulled back.\n    // pointerDir = uPointer - uv is the toward-pointer direction in SAMPLE space; to\n    // MOVE the rendered body TOWARD the pointer the sample must shift ALONG pointerDir\n    // (sample the field from where the pointer is), so the sign is uv += dir*influence.\n    // A positive attraction now shifts the body toward the cursor (leans in), a negative\n    // shifts it away (shies) — the sign the comment + the demo slider always promised,\n    // now true in the render.\n    //\n    // The falloff radius narrows from 0.65 to 0.5 for a calmer lean.\n    // The REDRESS widened it to 0.65 to clear a synthetic floor; the live π-lane\n    // read the result as a LUNGE. The drama lives in the STRENGTH (pointerStrength,\n    // dropped to 0.18 in types.ts), NOT the falloff — the falloff's job is purely to keep\n    // the lean COHERENT across the creature so the body, satellites and trail all tilt\n    // toward the cursor as ONE. At 0.5 the body (sitting ≈0.2 uv from the cursor on a\n    // hover-flick) is still well inside the cutoff, so the whole creature tilts as one —\n    // a gentle, coherent \"it notices you\" lean rather than the body lunging a body-width.\n    if (uPointerActive > 0.5) {\n        vec2 pointerDir = uPointer - uv;\n        float pointerDist = length(pointerDir);\n        float influence = smoothstep(0.5, 0.0, pointerDist) * uPointerAttraction * uPointerStrength;\n        uv += normalize(pointerDir + 1e-6) * influence;\n    }\n\n    // The de-synced pulsing body radius — also reused below for the inner-glow scale.\n    float bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;\n\n    // Composite domain-warped membrane field with its analytic gradient.\n    vec3 scene = sceneDistG(uv);\n    float d = scene.x;\n    vec2 fieldGrad = scene.yz;\n\n    // Edit #1 — fwidth-based anti-aliased edge: derive the smoothstep half-width\n    // from the SDF screen-space gradient so the edge stays ~1px regardless of zoom.\n    float aa = max(fwidth(d), 1e-6);\n    float alpha = 1.0 - smoothstep(-aa, aa, d);\n\n    if (alpha < 0.001) {\n        fragColor = vec4(0.0);\n        return;\n    }\n\n    // Edit #4 — perceptually-uniform OKLCh variation. Gamma base → linear → OKLab\n    // → OKLCh; perturb L/C/h; OKLCh → OKLab → linear; hue-preserving gamut clamp.\n    // The base is the multi-stop palette sample — distributed across the\n    // body/satellites by the color noise field — or uBaseColor when single-stop.\n    float colorNoise = fbm(uv * uColorNoiseFreq + uTime * uColorNoiseSpeed, 3);\n    vec3 oklch = samplePaletteOklch(colorNoise);\n    // per-satellite explicit shade (default no-op at uSatColorActive == 0).\n    oklch = blendSatColor(oklch, uv);\n\n    oklch.z += (colorNoise - 0.5) * uHueRange * (PI / 180.0);     // hue swing, radians\n    oklch.y = max(oklch.y + (colorNoise - 0.5) * uSatShift, 0.0); // chroma swing\n    oklch.x = clamp(oklch.x + uBrightnessShift, 0.0, 1.0);        // lightness bias\n\n    // ── Blob-to-meatball shading morph (uMorphT) ────────────────────────────\n    // The user #1 ask: the goo should MORPH BLOB and MEATBALL from one to another\n    // with a continuous in-between, not a hard cut. The key fact: the body\n    // GEOMETRY is IDENTICAL across blob/meatball (the smin SDF field, the satellites,\n    // the fwidth-AA — all computed ABOVE, before this gate). ONLY the SURFACE shading\n    // (flat fill vs lit/shadow/iridescence/SSS) differs. So the morph is a uMorphT\n    // scalar LERPING the SHADING — NOT a geometry rebuild, NOT a path interpolation.\n    //\n    //   uMorphT = 0  -> the flat warm-cream blob (the STAGE-1 floor);\n    //   uMorphT = 1  -> the lit meatball (the full STAGE-2 dressing);\n    //   0 < uMorphT < 1 -> the CONTINUOUS in-between (the morph the user asked for).\n    //\n    // uMorphT is the single clamped config surface axis; a consumer ANIMATING\n    // config.morphT 0..1 gets the live morph. The smin field is\n    // byte-UNTOUCHED (the geometry is shared — that is the whole point).\n    //\n    // The flat color is computed ALWAYS (cheap); the EXPENSIVE dressing (the soft-shadow\n    // secondary march) is gated uMorphT > 0.0 so a pure blob pays ZERO shadow-march\n    // cost (the SLOW-fix discipline — a flat blob is as cheap as an early-return).\n    float morphT = clamp(uMorphT, 0.0, 1.0);\n\n    // STAGE-1 flat fill — the warm-cream blob color, off the PRE-dressing oklch (the\n    // dressing mutates oklch below, so the flat read must snapshot it here).\n    vec3 flatOkl = gamutClampOklch(oklch);\n    vec3 flatLin = oklabToLinearSrgb(oklchToOklab(flatOkl));\n    vec3 flatRgb = clamp(linearToSrgb(flatLin), 0.0, 1.0);\n\n    // If we are fully flat (a pure blob, morphT == 0), emit the flat fill + dither and\n    // return — the byte-identical STAGE-1 floor, zero dressing cost.\n    if (morphT <= 0.0) {\n        float ign1 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));\n        flatRgb = clamp(flatRgb + (ign1 - 0.5) / 255.0, 0.0, 1.0);\n        fragColor = vec4(flatRgb * alpha, alpha);\n        return;\n    }\n\n    // Surface normal from the analytic field gradient; the 4-tap is\n    // deleted. Computed once here and reused by the iridescence, the\n    // fake-SSS, and the lit glass block.\n    vec3 N = surfaceNormalFromGrad(fieldGrad, d, bodyR);\n    vec3 V = vec3(0.0, 0.0, 1.0);\n    float thickness = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0); // 0 at rim, ~1 deep in\n    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.5);          // rim-weighted angle\n\n    // ── iridescence — warm-biased IQ cosine palette driving OKLCh HUE ──\n    //\n    // A thin-film-like sheen on the RIM (fres-weighted), NOT the cold-blue default:\n    // an IQ cosine palette (a + b*cos(2pi(c*t + d))) maps the Fresnel/edge angle +\n    // the FBM color field + an animated thickness onto a HUE OFFSET biased to the\n    // warm arc (uIridHue), with the chroma clamped to a warm-pearl band so the rim\n    // reads cream/gold (congruent with the warm-cream-glass identity). Mixed into\n    // OKLCh BEFORE the gamut clamp. Default LOW.\n    if (uIridescence > 0.0) {\n        float t = fres + 0.3 * colorNoise + uTime * uIridSpeed;\n        // Cosine palette in HUE space, centred on the warm uIridHue (~0.18 turn of\n        // warm sweep so the sheen shimmers gold→peach, never swinging to cold blue).\n        float iridHue = uIridHue + 0.18 * PI * cos(2.0 * PI * t);\n        float w = fres * uIridescence;          // rim-weighted blend\n        oklch.z = mix(oklch.z, iridHue, w);\n        // Warm-pearl chroma cap: lift chroma toward a pale-pearl band, clamped.\n        oklch.y = min(oklch.y + 0.04 * w, oklch.y + 0.08);\n        oklch.x = min(oklch.x + 0.05 * w, 1.0); // a touch brighter at the sheen\n    }\n\n    // ── fake subsurface translucency — thickness inner-glow + back-light ──\n    //\n    // A bright translucent CORE fading to a light-leaking EDGE (the -d ramp) plus\n    // the fast-SSS back-light (light wrapping through the thin rim). Both lift OKLCh\n    // L and warm the hue, consuming the normal. In OKLCh before the gamut clamp.\n    if (uCoreGlow > 0.0 || uSssScale > 0.0) {\n        // Beer-Lambert inner luminosity uses a saturating 1 - exp(-k·thickness)\n        // curve — a flat thick core with a fast warm rim falloff — NOT the linear\n        // coreGlow·thickness ramp (which over-brightens deep interiors). k ≈ 3 reads\n        // as glass depth.\n        oklch.x = min(oklch.x + uCoreGlow * (1.0 - exp(-3.0 * thickness)), 1.0);\n        // Fast-SSS back-light: light wrapping through the thin (low-thickness) rim.\n        vec3 L = normalize(uLightDir + vec3(1e-6));\n        float back = pow(clamp(dot(V, -(L + N * thickness)), 0.0, 1.0), uSssPower);\n        float sss = back * uSssScale * (1.0 - thickness);\n        oklch.x = min(oklch.x + sss, 1.0);\n        // Warm the THIN leaking rim only (scale by 1 - thickness): the SSS hue-warm\n        // shift rides the rim, not the core; only the thin rim warms.\n        oklch.z += sss * 0.1 * (1.0 - thickness);\n    }\n\n    // ── Soft contact shadow (the GLSL twin) ─────────────────────────────────\n    //    A procedural\n    //    soft shadow FOLLOWING the irregular silhouette: march from this fragment's uv\n    //    toward the in-plane projection of uLightDir; where the metaball field occludes the\n    //    light, DARKEN the OKLCh L — a soft grounded contact band under the dome\n    //    (PROCEDURAL, silhouette-following, unlike the static CSS gel-dome drop-shadow).\n    //    Rim-weighted (1 - thickness) so the lit interior stays bright. Gated uShadow > 0.5;\n    //    morphT=0 ships shadowless via the uStage early-return above. ──\n    if (uShadow > 0.5) {\n        vec2 L2 = normalize(uLightDir.xy + vec2(1e-6));\n        float sh = softShadow2D(uv, L2, max(aa, 0.004), bodyR * 1.5, max(uShadowSoftness, 4.0));\n        // The contact band sits on the LOWER rim (the side AWAY from the light), gated by\n        // the away-facing rim weight + a thin-rim Gaussian band (peak thickness ≈ 0.18) so\n        // the deep-lit interior + the light-facing edge stay BRIGHT (the warm-cream body\n        // mean and floor hold). The 0.20 cap is a soft grounding.\n        float away = clamp(-dot(normalize(fieldGrad + vec2(1e-6)), L2), 0.0, 1.0);\n        float band = exp(-pow((thickness - 0.18) / 0.16, 2.0));\n        float shadowDarken = (1.0 - sh) * away * band * 0.20;\n        oklch.x = max(oklch.x - shadowDarken, 0.0);\n    }\n\n    oklch = gamutClampOklch(oklch);\n\n    vec3 lin = oklabToLinearSrgb(oklchToOklab(oklch));\n\n    // ── lit glass surface — Blinn-Phong glint + Fresnel rim, in LINEAR ──\n    //\n    // The lit terms enter lin in LINEAR space BEFORE the OETF (linearToSrgb)\n    // and BEFORE the * alpha premultiply — a post-OETF apply double-gammas the\n    // highlight and fringes the premultiplied edge (the named A5/A2 trap). The\n    // prior flat inner-glow lift is SUBSUMED by the Fresnel rim (the curvature\n    // read now comes from the surface normal, not a flat smoothstep). Gated behind\n    // uLit so the flat fill stays the default (zero regression).\n    if (uLit > 0.5) {\n        // N, V, thickness are already computed in main() (reused by iridescence/SSS).\n        vec3 L = normalize(uLightDir + vec3(1e-6)); // light direction\n        vec3 H = normalize(L + V);                  // Blinn-Phong half-vector\n\n        // Warm-cream specular glint — a near-white OKLCh TINT (L~0.97, C~0.03,\n        // hue~85°) routed through the SAME spliced OKLCh matrices, NOT hardcoded\n        // sRGB white (pure white reads cheap-CG). Linearized for the linear add.\n        vec3 warmCream = oklabToLinearSrgb(oklchToOklab(vec3(0.97, 0.03, radians(85.0))));\n\n        // Energy-conserving Blinn-Phong: the (shininess+2)/8 factor\n        // DECOUPLES shininess from strength (without it, raising shininess dims the\n        // glint, so the two knobs fight). SPECULAR ANTIALIASING: the FBM membrane\n        // makes the normal vary fast, so a tight glint (16-64) STROBES on small\n        // dock-grid blobs. Widen the effective lobe where the normal varies\n        // (Toksvig-style fwidth clamp) — drop shininess, NOT raise it. nVar reads\n        // the screen-space normal derivative; a high-variance pixel softens the\n        // exponent so the glint stays stable.\n        float nVar = length(fwidth(N));\n        float shininess = uSpecShininess / (1.0 + 24.0 * nVar);\n        float energyNorm = (shininess + 2.0) / 8.0;\n        float spec = pow(max(dot(N, H), 0.0), shininess) * uSpecStrength * energyNorm;\n\n        // Fresnel/Schlick rim — fed uRimColor (the --foreground warm rim via the\n        // /color leaf). Foreground-aware minimum-contrast guard:\n        // a var(--primary) blob in dark mode resolves a rim near the BODY color, so\n        // the rim washes out (no contrast). When the rim's luminance sits too close\n        // to the body's, the guard CHROMA-REDUCES and L-LIFTS the rim stop (a\n        // perceptual move, NOT a re-tint) so the curved rim always reads. Computed in\n        // OKLCh so the lift is perceptual.\n        vec3 rimOkl = oklabToOklch(srgbToOklab(uRimColor));\n        float bodyL = oklch.x; // the post-perturb body lightness\n        float dL = abs(rimOkl.x - bodyL);\n        // If the rim is within 0.22 L of the body, push it AWAY (lift if the body is\n        // dark, the dark-mode primary case; the chroma-reduce keeps it neutral-warm).\n        float lack = clamp((0.22 - dL) / 0.22, 0.0, 1.0);\n        rimOkl.x = clamp(mix(rimOkl.x, (bodyL < 0.5 ? 0.92 : 0.18), lack), 0.0, 1.0);\n        rimOkl.y *= mix(1.0, 0.5, lack); // chroma-reduce toward a pale pearl\n        vec3 rimLin = oklabToLinearSrgb(oklchToOklab(rimOkl));\n\n        float rimFres = pow(1.0 - max(dot(N, V), 0.0), uRimPower);\n        float rim = rimFres * uRimStrength * (1.0 - 0.6 * thickness);\n\n        // Combine the two warm highlights and add in LINEAR. max(spec, rim*scale)\n        // keeps the glint from stacking on the rim into a blown hotspot.\n        //\n        // Clamp the linear highlight below unity before the add (the\n        // belt-and-braces guard the re-derived specStrength makes rarely-binding but\n        // never lets a worst-case normal blow to a hard white spot). The energy-\n        // conserving Blinn-Phong CAN still spike on a grazing normal where the Toksvig\n        // widen has not kicked in; capping the highlight magnitude at 0.85 (a contained\n        // warm gleam, sub-unity) means the OETF clamp below can never crush a\n        // pure-white pixel over the dome. The cap is on the highlight ALONE (not the\n        // composited lin), so the body color underneath is untouched — it caps only\n        // the additive catch-light's energy.\n        vec3 highlight = max(warmCream * spec, rimLin * rim);\n        highlight = min(highlight, vec3(0.85));\n        lin += highlight;\n    }\n\n    vec3 rgb = clamp(linearToSrgb(lin), 0.0, 1.0); // MANDATORY OETF — closes the seam\n\n    // ── Compose the blob-to-meatball shading morph ─────────────────────────\n    // rgb is the fully-dressed meatball surface; flatRgb (snapshotted before the\n    // dressing) is the flat blob fill. The morph is a CONTINUOUS lerp between them on\n    // morphT — at morphT==1 it is byte-identical to the dressed meatball, and the\n    // morphT==0 case already returned the flat fill above. The geometry (alpha/silhouette)\n    // is shared, so only the SURFACE shading interpolates (the morph from one to\n    // another). The dither below applies to the composited result.\n    rgb = mix(flatRgb, rgb, morphT);\n\n    // IGN dither: the low-chroma warm-cream dome bands on 8-bit\n    // panels (visible Mach steps in the smooth L roll). Interleaved-gradient noise at\n    // 1/255, applied AFTER linearToSrgb and BEFORE the *alpha premultiply (aurora\n    // ships the same splice). A triangular ±0.5 LSB dither decorrelates the steps.\n    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));\n    rgb = clamp(rgb + (ign - 0.5) / 255.0, 0.0, 1.0);\n\n    // Edit #8 — premultiply AFTER the OETF: straight-alpha gamma → premultiplied.\n    fragColor = vec4(rgb * alpha, alpha);\n}", Fe = "[GooBlob]";
function Ie(e) {
	let t = v(e, e.VERTEX_SHADER, Te, Fe), n = v(e, e.FRAGMENT_SHADER, Pe, Fe), r = b(e, t, n, Fe);
	e.useProgram(r);
	let i = e.createVertexArray();
	e.bindVertexArray(i);
	let a = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, a), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		-1,
		1,
		1,
		-1,
		1,
		1
	]), e.STATIC_DRAW);
	let o = e.getAttribLocation(r, "aPosition");
	e.enableVertexAttribArray(o), e.vertexAttribPointer(o, 2, e.FLOAT, !1, 0, 0);
	let s = {};
	for (let t of pe) s[t] = e.getUniformLocation(r, t);
	let c = [], l = [], u = [], d = [], f = [];
	for (let t = 0; t < 4; t++) c.push(e.getUniformLocation(r, `uSatPos[${t}]`)), l.push(e.getUniformLocation(r, `uSatRadius[${t}]`)), u.push(e.getUniformLocation(r, `uSatOpacity[${t}]`)), d.push(e.getUniformLocation(r, `uSatColor[${t}]`)), f.push(e.getUniformLocation(r, `uSatColorAmt[${t}]`));
	let p = [], m = [];
	for (let t = 0; t < 15; t++) p.push(e.getUniformLocation(r, `uTrailPos[${t}]`)), m.push(e.getUniformLocation(r, `uTrailRadius[${t}]`));
	let h = [];
	for (let t = 0; t < 4; t++) h.push(e.getUniformLocation(r, `uPalette[${t}]`));
	return e.enable(e.BLEND), e.blendFunc(e.ONE, e.ONE_MINUS_SRC_ALPHA), {
		prog: r,
		vs: t,
		fs: n,
		vao: i,
		buf: a,
		locs: {
			U: s,
			satPosLocs: c,
			satRadLocs: l,
			satOpLocs: u,
			satColorLocs: d,
			satColorAmtLocs: f,
			trailPosLocs: p,
			trailRadLocs: m,
			paletteLocs: h
		}
	};
}
//#endregion
//#region src/components/blob/composables/resolveBlobSurface.ts
function Le(e) {
	let t = Math.max(0, Math.min(1, e.morphT));
	return {
		morphT: t,
		dressed: t > 0
	};
}
//#endregion
//#region src/components/blob/composables/bodyBreath.ts
function Re(e, t, n) {
	let { geometry: r, membrane: i, interaction: a } = e, o = i.noiseAmp * t.noiseAmp / .025, s = Math.max(0, H - r.bodyRadius - o), c = i.pulseAmp * t.pulseAmp / .015 + n * a.clickImpulse;
	return {
		pulseAmp: Math.max(-s, Math.min(s, c)) * V,
		noiseAmp: o * V
	};
}
//#endregion
//#region src/components/blob/composables/uploadBlobUniforms.ts
function ze(e, t, n, r, i, a, o, s, c) {
	let { U: l, satPosLocs: u, satRadLocs: d, satOpLocs: f, satColorLocs: p, satColorAmtLocs: m, trailPosLocs: h, trailRadLocs: g, paletteLocs: _ } = r, { params: v, rgb: y, simTimeMs: b, timeSec: x, rim: S, stops: C, satColors: w } = c, { geometry: T, membrane: E, color: D, surface: O, interaction: k } = a;
	e.useProgram(t), e.bindVertexArray(n), e.uniform2f(l.uResolution, i.width, i.height), e.uniform1f(l.uTime, b / 1e3), e.uniform3f(l.uBaseColor, y[0], y[1], y[2]);
	let A = Math.min(C.length, 4);
	e.uniform1i(l.uStopCount, A);
	for (let t = 0; t < 4; t++) {
		let n = _[t] ?? null, r = C[t];
		r ? e.uniform3f(n, r[0], r[1], r[2]) : e.uniform3f(n, y[0], y[1], y[2]);
	}
	let j = +!!w.some((e) => !!e);
	e.uniform1i(l.uSatColorActive, j);
	for (let t = 0; t < 4; t++) {
		let n = p[t] ?? null, r = m[t] ?? null, i = w[t];
		i ? (e.uniform3f(n, i[0], i[1], i[2]), e.uniform1f(r, 1)) : (e.uniform3f(n, y[0], y[1], y[2]), e.uniform1f(r, 0));
	}
	let M = o.pointer.value, N = k.pointerAttraction + v.pointerAttraction;
	e.uniform2f(l.uPointer, M.x * .5 * V, M.y * .5 * V), e.uniform1f(l.uPointerActive, +!!o.active.value), e.uniform1f(l.uPointerAttraction, N), e.uniform1f(l.uPointerStrength, k.pointerStrength * V);
	let P = Math.max(0, Math.min(1, N)), F = o.velocity.value;
	e.uniform2f(l.uVelocity, F.x * .5 * V, F.y * .5 * V), e.uniform1f(l.uStretch, k.stretch);
	let I = o.trailSources(T.satelliteRadius * .7 * P);
	e.uniform1i(l.uTrailCount, I.count);
	for (let t = 0; t < 15; t++) {
		let n = h[t] ?? null, r = g[t] ?? null, i = I.sources[t];
		i ? (e.uniform2f(n, i.x * .5 * V, i.y * .5 * V), e.uniform1f(r, i.radius * V)) : (e.uniform2f(n, 0, 0), e.uniform1f(r, 0));
	}
	e.uniform1f(l.uBodyRadius, T.bodyRadius * V), e.uniform1f(l.uPulsePhase, x * E.pulseFreq * v.pulseFreq * Math.PI * 2);
	let L = Re(a, v, o.pulse.value);
	e.uniform1f(l.uPulseAmp, L.pulseAmp), e.uniform1f(l.uNoiseAmp, L.noiseAmp), e.uniform1f(l.uNoiseFreq, E.noiseFreq), e.uniform1f(l.uNoiseSpeed, E.noiseSpeed), e.uniform1f(l.uWarpAmp, E.warpAmp);
	let R = T.orbitRadius * 1.2 * (1 + T.eccentricity), z = E.smoothK * v.smoothK, B = Math.max(0, R - T.satelliteRadius - T.bodyRadius), H = z > 0 ? Math.min(1.25, 1 + B / z) : 1;
	e.uniform1f(l.uSmoothK, z * H * V), e.uniform1f(l.uMerge, +(E.merge === "circular"));
	let { morphT: U, dressed: W } = Le(a);
	e.uniform1f(l.uMorphT, U), e.uniform1f(l.uStage, +(U <= 0));
	let G = (a.surface.fissionAmp ?? 0) > 0 ? ue * 1.12 : 0, K = Math.max(R, G) + T.satelliteRadius, ee = (Math.max(T.bodyRadius, K) + z * H + E.noiseAmp * v.noiseAmp / .025 + Math.abs(o.pulse.value) * k.clickImpulse) * V + .1;
	e.uniform1f(l.uMaxReach, ee), e.uniform1f(l.uHueRange, D.hueRange + v.hueRange), e.uniform1f(l.uSatShift, D.satShift + v.satShift), e.uniform1f(l.uBrightnessShift, D.brightnessShift + v.brightnessShift), e.uniform1f(l.uColorNoiseFreq, D.colorNoiseFreq), e.uniform1f(l.uColorNoiseSpeed, D.colorNoiseSpeed), e.uniform1f(l.uLit, W && O.lit ? 1 : 0), e.uniform3f(l.uRimColor, S[0], S[1], S[2]), e.uniform3f(l.uLightDir, O.lightDir[0], O.lightDir[1], O.lightDir[2]), e.uniform1f(l.uSpecStrength, O.specStrength), e.uniform1f(l.uSpecShininess, O.specShininess), e.uniform1f(l.uRimPower, O.rimPower), e.uniform1f(l.uRimStrength, O.rimStrength), e.uniform1f(l.uShadow, W && O.shadow ? 1 : 0), e.uniform1f(l.uShadowSoftness, O.shadowSoftness), e.uniform1f(l.uIridescence, O.iridescence * v.iridScale), e.uniform1f(l.uIridHue, O.iridHue * (Math.PI / 180)), e.uniform1f(l.uIridSpeed, O.iridSpeed), e.uniform1f(l.uSssScale, O.sssScale * v.iridScale), e.uniform1f(l.uSssPower, O.sssPower), e.uniform1f(l.uCoreGlow, O.coreGlow);
	let te = s.sources;
	e.uniform1i(l.uSatCount, te.length);
	for (let t = 0; t < 4; t++) {
		let n = u[t] ?? null, r = d[t] ?? null, i = f[t] ?? null, a = te[t];
		a ? (e.uniform2f(n, a.x * V, a.y * V), e.uniform1f(r, a.radius * V), e.uniform1f(i, a.opacity)) : (e.uniform2f(n, 0, 0), e.uniform1f(r, 0), e.uniform1f(i, 0));
	}
	e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.drawArrays(e.TRIANGLES, 0, 6), e.bindVertexArray(null);
}
//#endregion
//#region src/components/blob/shaders/metaball.wgsl.ts
var Be = `
const MAX_SATS: i32 = 4;
const TRAIL_N: i32 = 15;
const MAX_BLOB_STOPS: i32 = 4;
const PI: f32 = 3.141592653589793;

// ── Uniforms (the typed-struct source-of-truth — see uniformBridgeWGPU.ts) ──
// Scalars packed into vec4 lanes; per-satellite, per-trail, per-palette rows packed
// into a vec4 so the array stride is the natural 16 bytes (no std140 stride trap — the
// parity-blowout suspect).
struct Uniforms {
  // s0: (uTime, uBodyRadius, uPulsePhase, uPulseAmp)
  s0: vec4<f32>,
  // s1: (uNoiseAmp, uNoiseFreq, uNoiseSpeed, uWarpAmp)
  s1: vec4<f32>,
  // s2: (uSmoothK, uMerge, uMaxReach, uLit)
  s2: vec4<f32>,
  // s3: (uSpecStrength, uSpecShininess, uRimPower, uRimStrength)
  s3: vec4<f32>,
  // s4: (uIridescence, uIridHue, uIridSpeed, uSssScale)
  s4: vec4<f32>,
  // s5: (uSssPower, uCoreGlow, uHueRange, uSatShift)
  s5: vec4<f32>,
  // s6: (uBrightnessShift, uColorNoiseFreq, uColorNoiseSpeed, uStretch)
  s6: vec4<f32>,
  // s7: (uPointerActive, uPointerAttraction, uPointerStrength, uStage)
  // uStage gates the stripped floor: 1.0 = flat and shadowless; 0.0 = dressed. It
  // is derived from the single morph scalar and rides the spare s7.w lane.
  s7: vec4<f32>,
  // ptr: (uPointer.x, uPointer.y, uVelocity.x, uVelocity.y)
  ptr: vec4<f32>,
  // base: (uBaseColor.rgb, _pad)
  base: vec4<f32>,
  // rim: (uRimColor.rgb, _pad)
  rim: vec4<f32>,
  // light: (uLightDir.xyz, _pad)
  light: vec4<f32>,
  // res: (uResolution.x, uResolution.y, uShadow, uShadowSoftness)
  // the soft-shadow march rides the spare res.z/res.w lanes the
  // typed-struct SoT (uniformBridgeWGPU.ts) reserved (the EXTEND, never a re-fork): res.z
  // = uShadow (1.0 = the dressed shadow ON), res.w = uShadowSoftness (the
  // penumbra hardness, inverse light-source size → 4-48).
  res: vec4<f32>,
  // ints: (uStopCount, uSatCount, uTrailCount, _pad)
  ints: vec4<i32>,
  palette: array<vec4<f32>, 4>,
  satPos: array<vec4<f32>, 4>,   // (pos.x, pos.y, radius, opacity)
  trailPos: array<vec4<f32>, 15>, // (pos.x, pos.y, radius, _pad)
};

@group(0) @binding(0) var<uniform> u: Uniforms;

// Noise + FBM from metaball-noise.wgsl, spliced after the FBM_ROT_WGSL chunk
// below. NB: do NOT name the chunk with a template-interpolation form in a WGSL comment —
// it injects the whole multi-line chunk into this // comment line and breaks the parse
// at the first injected newline.
${w}

const FBM_LACUNARITY: f32 = 1.8;
const FBM_GAIN: f32 = 0.42;

// ── Noise (blob-LOCAL 3D-p3 hash + IQ analytic-derivative gradient noise) ──
fn hash21(p: vec2<f32>) -> f32 {
  var p3 = fract(vec3<f32>(p.x, p.y, p.x) * 0.1031);
  p3 = p3 + dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// IQ analytic-derivative gradient noise — value in .x, ANALYTIC gradient (d/dx, d/dy) in
// .yz, from one eval. The quintic fade has a continuous 2nd derivative.
fn noised(p: vec2<f32>) -> vec3<f32> {
  let i = floor(p);
  let f = fract(p);
  let uu = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

  let ga = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(0.0, 0.0)), hash21(i + vec2<f32>(7.3, 0.0)));
  let gb = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(1.0, 0.0)), hash21(i + vec2<f32>(8.3, 0.0)));
  let gc = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(0.0, 1.0)), hash21(i + vec2<f32>(7.3, 1.0)));
  let gd = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(1.0, 1.0)), hash21(i + vec2<f32>(8.3, 1.0)));

  let va = dot(ga, f - vec2<f32>(0.0, 0.0));
  let vb = dot(gb, f - vec2<f32>(1.0, 0.0));
  let vc = dot(gc, f - vec2<f32>(0.0, 1.0));
  let vd = dot(gd, f - vec2<f32>(1.0, 1.0));

  let n = va + uu.x * (vb - va) + uu.y * (vc - va) + uu.x * uu.y * (va - vb - vc + vd);
  let value = 0.5 + 0.5 * n;

  let grad =
    ga + uu.x * (gb - ga) + uu.y * (gc - ga) + uu.x * uu.y * (ga - gb - gc + gd) +
    du * (vec2<f32>(uu.y, uu.x) * (va - vb - vc + vd) + vec2<f32>(vb, vc) - va);
  return vec3<f32>(value, 0.5 * grad);
}

fn fbm(p0: vec2<f32>, octaves: i32) -> f32 {
  var value = 0.0;
  var amp = 0.5;
  var freq = 1.0;
  var p = p0;
  for (var i = 0; i < 4; i = i + 1) {
    if (i >= octaves) { break; }
    value = value + amp * noised(p * freq).x;
    p = FBM_ROT * p;
    freq = freq * FBM_LACUNARITY;
    amp = amp * FBM_GAIN;
  }
  return value;
}

// FBM with ANALYTIC GRADIENT — value in .x, ∂/∂x, ∂/∂y in .yz. The gradient accumulates
// noised()'s analytic gradient per octave, chain-ruled through the per-octave frequency
// scale AND the FBM_ROT rotation (the keystone feed for the analytic surface normal).
fn fbmG(p: vec2<f32>, octaves: i32) -> vec3<f32> {
  var value = 0.0;
  var grad = vec2<f32>(0.0, 0.0);
  var amp = 0.5;
  var freq = 1.0;
  var rotAccum = mat2x2<f32>(1.0, 0.0, 0.0, 1.0);
  var pp = p;
  for (var i = 0; i < 4; i = i + 1) {
    if (i >= octaves) { break; }
    let n = noised(pp * freq);
    value = value + amp * n.x;
    grad = grad + amp * freq * (transpose(rotAccum) * n.yz);
    pp = FBM_ROT * pp;
    freq = freq * FBM_LACUNARITY;
    amp = amp * FBM_GAIN;
    rotAccum = FBM_ROT * rotAccum;
  }
  return vec3<f32>(value, grad);
}

// One domain-warp pass with the ANALYTIC GRADIENT carried (warp-Jacobian approximation).
fn fbmWarpedG(p: vec2<f32>, octaves: i32, warpAmp: f32) -> vec3<f32> {
  if (warpAmp <= 0.0) { return fbmG(p, octaves); }
  let q = vec2<f32>(fbm(p + vec2<f32>(0.0, 0.0), octaves),
                    fbm(p + vec2<f32>(5.2, 1.3), octaves));
  return fbmG(p + warpAmp * (q - 0.5), octaves);
}


// ── SDF body (value+gradient circle + the IQ normalized smin, value+gradient form) ──
fn sdgCircle(p: vec2<f32>, center: vec2<f32>, radius: f32) -> vec3<f32> {
  let d = p - center;
  let len = length(d);
  var grad = vec2<f32>(0.0, 1.0);
  if (len > 1e-6) { grad = d / len; }
  return vec3<f32>(len - radius, grad);
}

fn sminQuadraticG(a: vec3<f32>, b: vec3<f32>, k0: f32) -> vec3<f32> {
  let k = k0 * 4.0;
  let h = max(k - abs(a.x - b.x), 0.0) / k;
  let m = h * h * k * 0.25;
  var w = 1.0 - 0.5 * h * h;
  if (a.x < b.x) { w = 0.5 * h * h; }
  let dist = min(a.x, b.x) - m;
  let grad = mix(a.yz, b.yz, w);
  return vec3<f32>(dist, grad);
}

fn sminCircularG(a: vec3<f32>, b: vec3<f32>, k0: f32) -> vec3<f32> {
  let k = k0 * (1.0 / (1.0 - sqrt(0.5)));
  let h = max(k - abs(a.x - b.x), 0.0) / k;
  let m = k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));
  var w = 1.0 - 0.5 * h;
  if (a.x < b.x) { w = 0.5 * h; }
  let dist = min(a.x, b.x) - m;
  let grad = mix(a.yz, b.yz, w);
  return vec3<f32>(dist, grad);
}

fn sminG(a: vec3<f32>, b: vec3<f32>, k: f32) -> vec3<f32> {
  if (u.s2.y > 0.5) { return sminCircularG(a, b, k); }
  return sminQuadraticG(a, b, k);
}

${S}
${C}

// OKLCh gamut clamp, palette sample, and breath from metaball-palette.wgsl,
// spliced AFTER the OKLCH_MATRICES_WGSL chunk above (its matrix source). NB: do NOT
// write the chunk's identifier with a template-interpolation form in a WGSL comment — it
// would inject the whole multi-line matrices chunk INTO this // comment line and break the
// parse at the first injected newline, the live WGSL syntax error
// that silently fell every metaball/goo-dot to the WebGL2 net, masking the WGSL primary).

// ── OKLCh gamut clamp (hue-preserving inward chroma clamp — blob-local) ──
fn inGamut(lin: vec3<f32>) -> bool {
  return all(lin >= vec3<f32>(0.0)) && all(lin <= vec3<f32>(1.0));
}
fn gamutClampOklch(lch: vec3<f32>) -> vec3<f32> {
  let lin = oklabToLinearSrgb(oklchToOklab(lch));
  if (inGamut(lin)) { return lch; }
  var lo = 0.0;
  var hi = lch.y;
  for (var i = 0; i < 16; i = i + 1) {
    let mid = 0.5 * (lo + hi);
    let test = vec3<f32>(lch.x, mid, lch.z);
    if (inGamut(oklabToLinearSrgb(oklchToOklab(test)))) { lo = mid; } else { hi = mid; }
  }
  return vec3<f32>(lch.x, lo, lch.z);
}

// Sample the multi-stop palette at t, OKLab mix + midpoint chroma-bump. Returns
// an OKLCh stop [L, C, h(rad)]. Falls back to uBaseColor when uStopCount <= 1.
fn samplePaletteOklch(t: f32) -> vec3<f32> {
  let uStopCount = u.ints.x;
  if (uStopCount <= 1) { return oklabToOklch(srgbToOklab(u.base.rgb)); }
  let n = f32(uStopCount);
  let ft = clamp(t, 0.0, 1.0) * (n - 1.0);
  let i0 = i32(floor(ft));
  let i1 = min(i0 + 1, uStopCount - 1);
  let f = ft - f32(i0);
  let labA = srgbToOklab(u.palette[i0].rgb);
  let labB = srgbToOklab(u.palette[i1].rgb);
  let lab = mix(labA, labB, f);
  var lch = oklabToOklch(lab);
  lch.y = lch.y + 0.03 * sin(PI * f);
  return lch;
}

// De-synced breath using three detuned sines at irrational ratios.
fn breath(phase: f32) -> f32 {
  return (sin(phase) + 0.5 * sin(phase * 1.4444 + 1.7) + 0.28 * sin(phase * 0.31 + 4.1)) / 1.78;
}


// The composite SDF field with its analytic gradient: vec3(dist, ∂/∂x, ∂/∂y).
fn sceneDistG(uv: vec2<f32>) -> vec3<f32> {
  let uBodyRadius = u.s0.y;
  let uPulsePhase = u.s0.z;
  let uPulseAmp = u.s0.w;
  let uNoiseAmp = u.s1.x;
  let uNoiseFreq = u.s1.y;
  let uNoiseSpeed = u.s1.z;
  let uWarpAmp = u.s1.w;
  let uSmoothK = u.s2.x;
  let uTime = u.s0.x;
  let uVelocity = u.ptr.zw;
  let uStretch = u.s6.w;
  let uSatCount = u.ints.y;
  let uTrailCount = u.ints.z;

  let bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

  // Velocity-driven VOLUME-PRESERVING squash-and-stretch (tanh-saturated).
  var bodyUv = uv;
  var ax = vec2<f32>(1.0, 0.0);
  var perp = vec2<f32>(0.0, 1.0);
  var sa = 1.0;
  let speed = length(uVelocity);
  let squashed = uStretch > 0.0 && speed > 1e-4;
  if (squashed) {
    ax = uVelocity / speed;
    perp = vec2<f32>(-ax.y, ax.x);
    sa = 1.0 + tanh(speed * 1.6) * uStretch;
    bodyUv = vec2<f32>(dot(uv, ax) / sa, dot(uv, perp) * sa);
  }

  // Domain-warped FBM displacement WITH its analytic gradient.
  let fbmv = fbmWarpedG(bodyUv * uNoiseFreq + uTime * uNoiseSpeed, 3, uWarpAmp);
  let bodyDisplacement = (fbmv.x - 0.5) * uNoiseAmp;
  let dispGradBody = uNoiseAmp * uNoiseFreq * fbmv.yz;

  let bodyG = sdgCircle(bodyUv, vec2<f32>(0.0), bodyR + bodyDisplacement);
  let bodyGradBody = bodyG.yz - dispGradBody;

  var bodyGradUv: vec2<f32>;
  if (squashed) {
    let scaled = vec2<f32>(bodyGradBody.x / sa, bodyGradBody.y * sa);
    bodyGradUv = scaled.x * ax + scaled.y * perp;
  } else {
    bodyGradUv = bodyGradBody;
  }
  var d = vec3<f32>(bodyG.x, bodyGradUv);

  // Satellites — smin-merged into the body.
  for (var i = 0; i < MAX_SATS; i = i + 1) {
    if (i >= uSatCount) { break; }
    let s = u.satPos[i];
    var satG = sdgCircle(uv, s.xy, s.z);
    satG.x = satG.x + (1.0 - s.w) * 0.3;
    d = sminG(d, satG, uSmoothK);
  }

  // Pointer trail — a decaying-radius pseudopod.
  for (var i = 0; i < TRAIL_N; i = i + 1) {
    if (i >= uTrailCount) { break; }
    let tp = u.trailPos[i];
    let trailG = sdgCircle(uv, tp.xy, tp.z);
    d = sminG(d, trailG, uSmoothK);
  }
  return d;
}

// The analytic surface normal from the field gradient.
fn surfaceNormalFromGrad(grad2d: vec2<f32>, d: f32, bodyR: f32) -> vec3<f32> {
  let g = normalize(grad2d + vec2<f32>(1e-6));
  let interior = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);
  let z = sqrt(max(0.0, 1.0 - (1.0 - interior) * (1.0 - interior)));
  return normalize(vec3<f32>(g * (1.0 - z), z) + vec3<f32>(0.0, 0.0, 1e-6));
}

// ── 2D SDF soft-shadow march (IQ rmshadows improved penumbra) ───────────────
//    Based on research/viz/goo-blob.md §2.3. A procedural soft contact shadow that follows the
//    irregular metaball silhouette (NOT a hard disc, box shadow). Marches a ray from ro
//    along rd (the in-plane projection of uLightDir), accumulating the closest miss via
//    the Aaltonen penumbra (y = h*h/(2*ph) + d = sqrt(h*h - y*y)) that kills the
//    banding the naive res = min(res, h/(w*t)) shows. CHEAP: 24 steps, re-uses the SAME
//    sceneDistG().x field (NO separate field re-eval, NO FBO/multi-pass — the procedural
//    field needs none, §2.3). w is the penumbra hardness (inverse light-source size →
//    uShadowSoftness). It is derivative-FREE (no fwidth/dpdx/dpdy), so it is fragment-safe
//    here. Returns 1.0 (fully lit) → 0.0 (fully occluded). ──
fn softShadow2D(ro: vec2<f32>, rd: vec2<f32>, mint: f32, maxt: f32, w: f32) -> f32 {
  var res = 1.0;
  var ph = 1e20;
  var t = mint;
  for (var i = 0; i < 24; i = i + 1) {
    if (t >= maxt) { break; }
    let h = sceneDistG(ro + rd * t).x;
    if (h < 0.001) { return 0.0; }
    let y = h * h / (2.0 * ph);
    let dd = sqrt(max(h * h - y * y, 0.0));
    res = min(res, dd / (w * max(0.001, t - y)));
    ph = h;
    t = t + h;
  }
  return clamp(res, 0.0, 1.0);
}

// ── Full-screen triangle vertex stage (the pilot idiom — no vertex buffer) ──
struct VSOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vi: u32) -> VSOut {
  var p = vec2<f32>(-1.0, -1.0);
  if (vi == 1u) { p = vec2<f32>(3.0, -1.0); }
  else if (vi == 2u) { p = vec2<f32>(-1.0, 3.0); }
  var out: VSOut;
  out.pos = vec4<f32>(p, 0.0, 1.0);
  // vUv = aPos * 0.5 + 0.5 (the metaball.vert convention).
  out.uv = p * 0.5 + 0.5;
  return out;
}

// ── Fragment stage (the main() transcription) ──
@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
  let uTime = u.s0.x;
  let uBodyRadius = u.s0.y;
  let uPulsePhase = u.s0.z;
  let uPulseAmp = u.s0.w;
  let uMaxReach = u.s2.z;
  let uLit = u.s2.w;
  let uPointerActive = u.s7.x;
  let uPointerAttraction = u.s7.y;
  let uPointerStrength = u.s7.z;
  // The stage-1 gate (1.0 = the plain shadowless fill-only floor).
  let uStage = u.s7.w;
  // The blob-to-meatball shading-morph scalar (the base.w pad
  // lane; the typed-struct SoT writes it). 0 = flat blob, 1 = lit meatball, in-between
  // lerps the surface shading (the smin geometry is shared).
  let uMorphT = clamp(u.base.w, 0.0, 1.0);
  let uPointer = u.ptr.xy;
  let uHueRange = u.s5.z;
  let uSatShift = u.s5.w;
  let uBrightnessShift = u.s6.x;
  let uColorNoiseFreq = u.s6.y;
  let uColorNoiseSpeed = u.s6.z;
  let uIridescence = u.s4.x;
  let uIridHue = u.s4.y;
  let uIridSpeed = u.s4.z;
  let uSssScale = u.s4.w;
  let uSssPower = u.s5.x;
  let uCoreGlow = u.s5.y;
  let uSpecStrength = u.s3.x;
  let uSpecShininess = u.s3.y;
  let uRimPower = u.s3.z;
  let uRimStrength = u.s3.w;
  let uLightDir = u.light.xyz;
  let uRimColor = u.rim.rgb;
  // The soft-shadow gate + penumbra hardness (res.z/res.w lanes).
  let uShadow = u.res.z;
  let uShadowSoftness = u.res.w;

  var uv = in.uv - 0.5;

  // Pre-FBM bounding test, expressed for uniform derivative flow. The GLSL fallback
  // EARLY-RETURNS transparent here (a perf skip of the FBM border); WGSL CANNOT — an early
  // return predicated on the per-fragment uv makes the fwidth(d)/fwidth(Nh) calls below
  // reachable only through non-uniform control flow, which the WGSL uniformity analyzer
  // REJECTS (fwidth must only be called from uniform control flow) so the metaball WGSL
  // module never compiled and every GooBlob + goo-dot fell silently to the WebGL2 net (the
  // "broken TOTALLY" the user reports, the un-exercised Safari-primary surface). So the
  // bound is folded into the FINAL alpha (a flag, NOT a control-flow return): the derivative
  // builtins stay in UNIFORM control flow, and an outside fragment writes transparent at the
  // end — gestalt-identical to the GLSL early-out, just without the WGSL-illegal pre-
  // derivative return. sceneDistG is derivative-FREE so running it on the border costs only
  // ALU (no correctness hazard); the real GPU swallows it.
  let inBounds = dot(uv, uv) <= uMaxReach * uMaxReach;

  // Pointer deformation preserves the signed attraction direction.
  if (uPointerActive > 0.5) {
    let pointerDir = uPointer - uv;
    let pointerDist = length(pointerDir);
    let influence = smoothstep(0.5, 0.0, pointerDist) * uPointerAttraction * uPointerStrength;
    uv = uv + normalize(pointerDir + vec2<f32>(1e-6)) * influence;
  }

  let bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

  // Composite domain-warped membrane field WITH its analytic gradient.
  let scene = sceneDistG(uv);
  let d = scene.x;
  let fieldGrad = scene.yz;

  // ── fwidth SITE #1 (metaball.frag.ts line 266) — AA-edge half-width from the SDF
  //    screen-space gradient. The WGSL fragment-stage fwidth() transcription. In UNIFORM
  //    control flow (no early return precedes it — the bounding test above is a flag). ──
  let aa = max(fwidth(d), 1e-6);
  // The bounding test (D3c) folds in here: an out-of-bounds fragment is forced transparent
  // (the GLSL early-out's transparent WRITE, expressed as an alpha gate, not a return).
  let alpha = (1.0 - smoothstep(-aa, aa, d)) * select(0.0, 1.0, inBounds);

  // ── WGSL uniformity structure ────────────────────────────────────────────
  //    The Toksvig screen-space derivative (fwidth SITE #2) is hoisted HERE, into the SAME
  //    uniform control flow fwidth(d) above already arms in (top-level fs_main, before the
  //    per-fragment alpha < 0.001 early-return and the uLit/uShadow non-uniform branches).
  //    WGSL uniformity analysis rejects a fwidth() reached only through a return predicated
  //    on a per-fragment value (the alpha < 0.001 early-out) nested under further branches
  //    exactly the residual that kept the normal derivative inside the lit branch from
  //    compiling, so the WGSL primary never armed and GooBlob fell to the WebGL2 net. Nh is
  //    the uniform-flow surface normal computed for this derivative ONLY (byte-identical to
  //    the lit block's own N = surfaceNormalFromGrad(...) below — the SAME inputs, so
  //    nVar = length(fwidth(Nh)) IS the Toksvig clamp the lit block reads); the named lit-
  //    block N stays AFTER the uStage early-return (the STAGE-1 floor reaches no lit work).
  //    nVar is a pure uniform-flow value the lit block READS — no derivative in non-uniform
  //    flow; the math is byte-identical to the GLSL fallback's Toksvig clamp, only its
  //    EVALUATION POINT moved. The shadow march (T2) reuses d (the same sceneDistG().x).
  let Nh = surfaceNormalFromGrad(fieldGrad, d, bodyR);
  // ── fwidth SITE #2 (metaball.frag.ts line 364) — Toksvig normal-variance specular
  //    clamp, the WGSL fragment-stage fwidth() of the surface normal. NOW in uniform
  //    control flow (the structural fix), so the WGSL primary ARMS + paints the full lit
  //    creature instead of falling to the stripped WebGL2 fallback. ──
  let nVar = length(fwidth(Nh));

  if (alpha < 0.001) {
    return vec4<f32>(0.0);
  }

  // Edit #4 — perceptually-uniform OKLCh variation.
  let colorNoise = fbm(uv * uColorNoiseFreq + uTime * uColorNoiseSpeed, 3);
  var oklch = samplePaletteOklch(colorNoise);

  oklch.z = oklch.z + (colorNoise - 0.5) * uHueRange * (PI / 180.0);
  oklch.y = max(oklch.y + (colorNoise - 0.5) * uSatShift, 0.0);
  oklch.x = clamp(oklch.x + uBrightnessShift, 0.0, 1.0);

  // ── The stripped flat floor (morphT=0). ──
  // The minimal verifiable floor: SDF + smin (the meatball field, already in d/
  // alpha above) + fwidth-AA (the crisp alpha above) + warm-cream fill. NO surface
  // normal, NO Fresnel, NO lit glint, NO iridescence, NO fake-SSS, NO shadow —
  // deliberately FLAT. It returns BEFORE any of the STAGE-2 dressing is reached. The
  // STAGE-1 path simply never READS the hoisted Nh/nVar or the lit/shadow blocks; the
  // normal derivative is now in uniform control flow above, so both the stage-1 floor
  // and the stage-2 lit path arm on Metal. The residual that kept stage 2 falling to
  // the WebGL2 path is closed. The
  // teaching contrast: this is the "it renders, it meatballs, it works on Safari"
  // floor STAGE 2 layers the lit/shadow onto via the SAME uniforms.
  // The flat blob fill is snapshotted from the pre-dressing
  // oklch (the dressing mutates oklch below). At morphT <= 0 (a pure blob) emit the
  // flat fill + dither and return — the byte-identical STAGE-1 floor, zero dressing cost.
  let flatOkl = gamutClampOklch(oklch);
  let flatLin = oklabToLinearSrgb(oklchToOklab(flatOkl));
  let flatRgbBase = clamp(linearToSrgb(flatLin), vec3<f32>(0.0), vec3<f32>(1.0));
  if (uMorphT <= 0.0) {
    let fc1 = in.pos.xy;
    let ign1 = fract(52.9829189 * fract(dot(fc1, vec2<f32>(0.06711056, 0.00583715))));
    let rgb1 = clamp(flatRgbBase + (ign1 - 0.5) / 255.0, vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(rgb1 * alpha, alpha);
  }

  // The named surface normal the lit/iridescence/SSS blocks read (byte-identical inputs to
  // the hoisted Nh above — the Toksvig nVar = length(fwidth(Nh)) IS this N's screen-space
  // variance). It sits AFTER the uStage early-return so the STAGE-1 floor reaches no lit work.
  let N = surfaceNormalFromGrad(fieldGrad, d, bodyR);
  let V = vec3<f32>(0.0, 0.0, 1.0);
  let thickness = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);
  let fres = pow(1.0 - max(dot(N, V), 0.0), 2.5);

  // ── iridescence — warm-biased IQ cosine palette driving OKLCh HUE ──
  if (uIridescence > 0.0) {
    let t = fres + 0.3 * colorNoise + uTime * uIridSpeed;
    let iridHue = uIridHue + 0.18 * PI * cos(2.0 * PI * t);
    let w = fres * uIridescence;
    oklch.z = mix(oklch.z, iridHue, w);
    oklch.y = min(oklch.y + 0.04 * w, oklch.y + 0.08);
    oklch.x = min(oklch.x + 0.05 * w, 1.0);
  }

  // ── fake subsurface translucency — thickness inner-glow + back-light ──
  if (uCoreGlow > 0.0 || uSssScale > 0.0) {
    oklch.x = min(oklch.x + uCoreGlow * (1.0 - exp(-3.0 * thickness)), 1.0);
    let L = normalize(uLightDir + vec3<f32>(1e-6));
    let back = pow(clamp(dot(V, -(L + N * thickness)), 0.0, 1.0), uSssPower);
    let sss = back * uSssScale * (1.0 - thickness);
    oklch.x = min(oklch.x + sss, 1.0);
    oklch.z = oklch.z + sss * 0.1 * (1.0 - thickness);
  }

  // ── Soft contact shadow ──────────────────────────────────────────────────
  //    A procedural soft shadow that
  //    FOLLOWS the irregular silhouette: march from this fragment's uv toward the in-plane
  //    projection of uLightDir; where the metaball field occludes the light (the body
  //    shadows itself opposite the light, a satellite shadows the body across the neck), the
  //    march returns < 1 and DARKENS the OKLCh L — a soft grounded contact band UNDER the
  //    dome, congruent with (but PROCEDURAL, silhouette-following, unlike) the CSS gel-dome
  //    drop-shadow. Concentrated on the AWAY-facing lower rim (an away-facing weight × a
  //    thin-rim Gaussian band) so the deep-lit interior + the light-facing edge stay bright
  //    and the grounded shadow reads at the lower silhouette edge — the warm-cream body mean
  //    holds. Gated uShadow > 0.5; morphT=0 ships shadowless. ──
  if (uShadow > 0.5) {
    let L2 = normalize(uLightDir.xy + vec2<f32>(1e-6));
    // w increases with the inverse light-source size → uShadowSoftness (a harder penumbra at a
    // higher value). Start the march just off the surface so a fragment never self-shadows
    // at t=0; cap the reach at the body span.
    let sh = softShadow2D(uv, L2, max(aa, 0.004), bodyR * 1.5, max(uShadowSoftness, 4.0));
    // The contact band sits on the LOWER rim (the side AWAY from the light) — gated by
    // dot(fieldGrad, L2) < 0 (the rim facing away from L2) AND the thin-rim weight
    // (a Gaussian band peaking at thickness ≈ 0.18 so the deep-lit interior + the
    // light-facing edge stay BRIGHT — the warm-cream body mean holds). The 0.20 cap keeps
    // it a soft grounding whisper, never a gouge (the warm-cream identity + the
    // floor hold).
    let away = clamp(-dot(normalize(fieldGrad + vec2<f32>(1e-6)), L2), 0.0, 1.0);
    let band = exp(-pow((thickness - 0.18) / 0.16, 2.0));
    let shadowDarken = (1.0 - sh) * away * band * 0.20;
    oklch.x = max(oklch.x - shadowDarken, 0.0);
  }

  oklch = gamutClampOklch(oklch);

  var lin = oklabToLinearSrgb(oklchToOklab(oklch));

  // ── lit glass surface — Blinn-Phong glint + Fresnel rim, in LINEAR ──
  if (uLit > 0.5) {
    let L = normalize(uLightDir + vec3<f32>(1e-6));
    let H = normalize(L + V);

    let warmCream = oklabToLinearSrgb(oklchToOklab(vec3<f32>(0.97, 0.03, radians(85.0))));

    // ── fwidth SITE #2 — Toksvig normal-variance specular clamp. nVar is the HOISTED
    //    length(fwidth(N)), computed once at the top of fs_main
    //    in uniform control flow so the WGSL primary arms on Metal. The math is
    //    byte-identical to the GLSL fallback (length(fwidth(N))); only its evaluation
    //    point moved out of this non-uniform if (uLit > 0.5) branch. ──
    let shininess = uSpecShininess / (1.0 + 24.0 * nVar);
    let energyNorm = (shininess + 2.0) / 8.0;
    let spec = pow(max(dot(N, H), 0.0), shininess) * uSpecStrength * energyNorm;

    var rimOkl = oklabToOklch(srgbToOklab(uRimColor));
    let bodyL = oklch.x;
    let dL = abs(rimOkl.x - bodyL);
    let lack = clamp((0.22 - dL) / 0.22, 0.0, 1.0);
    // target is a WGSL RESERVED word (W3C WGSL 16.2) so a "var target" declaration is an
    // invalid identifier: the shader module fails to compile and the WGSL primary never
    // arms, so it is named targetL, a valid identifier; the math + the value
    // are identical.
    var targetL = 0.18;
    if (bodyL < 0.5) { targetL = 0.92; }
    rimOkl.x = clamp(mix(rimOkl.x, targetL, lack), 0.0, 1.0);
    rimOkl.y = rimOkl.y * mix(1.0, 0.5, lack);
    let rimLin = oklabToLinearSrgb(oklchToOklab(rimOkl));

    let rimFres = pow(1.0 - max(dot(N, V), 0.0), uRimPower);
    let rim = rimFres * uRimStrength * (1.0 - 0.6 * thickness);

    var highlight = max(warmCream * spec, rimLin * rim);
    highlight = min(highlight, vec3<f32>(0.85));
    lin = lin + highlight;
  }

  var rgb = clamp(linearToSrgb(lin), vec3<f32>(0.0), vec3<f32>(1.0));

  // Compose the blob↔meatball shading morph: lerp the flat blob
  // fill -> the dressed meatball surface on uMorphT (the geometry/alpha is shared; only
  // the surface shading interpolates). morphT == 1 is byte-identical to the dressed
  // meatball; the morphT == 0 case already returned the flat fill above.
  rgb = mix(flatRgbBase, rgb, uMorphT);

  // IGN dither — 1-LSB triangular dither in DISPLAY space, AFTER linearToSrgb.
  let fragCoord = in.pos.xy;
  let ign = fract(52.9829189 * fract(dot(fragCoord, vec2<f32>(0.06711056, 0.00583715))));
  rgb = clamp(rgb + (ign - 0.5) / 255.0, vec3<f32>(0.0), vec3<f32>(1.0));

  // premultiply AFTER the OETF: straight-alpha gamma → premultiplied.
  return vec4<f32>(rgb * alpha, alpha);
}
`, Ve = 592, $ = {
	s0: 0,
	s1: 4,
	s2: 8,
	s3: 12,
	s4: 16,
	s5: 20,
	s6: 24,
	s7: 28,
	ptr: 32,
	base: 36,
	rim: 40,
	light: 44,
	res: 48,
	ints: 52,
	palette: 56,
	satPos: 72,
	trailPos: 88
};
function He() {
	let e = new ArrayBuffer(Ve);
	return {
		buffer: e,
		f32: new Float32Array(e),
		i32: new Int32Array(e)
	};
}
function Ue(e, t, n, r, i, a) {
	let { f32: o, i32: s } = e, { params: c, rgb: l, simTimeMs: u, timeSec: d, rim: f, stops: p } = a, { geometry: m, membrane: h, color: g, surface: _, interaction: v } = n, y = r.pointer.value, b = v.pointerAttraction + c.pointerAttraction, x = Math.max(0, Math.min(1, b)), S = r.velocity.value, { pulseAmp: C, noiseAmp: w } = Re(n, c, r.pulse.value), T = d * h.pulseFreq * c.pulseFreq * Math.PI * 2, E = m.orbitRadius * 1.2 * (1 + m.eccentricity), D = h.smoothK * c.smoothK, O = Math.max(0, E - m.satelliteRadius - m.bodyRadius), k = D > 0 ? Math.min(1.25, 1 + O / D) : 1, A = D * k * V, j = (n.surface.fissionAmp ?? 0) > 0 ? ue * 1.12 : 0, M = Math.max(E, j) + m.satelliteRadius, N = (Math.max(m.bodyRadius, M) + D * k + h.noiseAmp * c.noiseAmp / .025 + Math.abs(r.pulse.value) * v.clickImpulse) * V + .1;
	o[$.s0 + 0] = u / 1e3, o[$.s0 + 1] = m.bodyRadius * V, o[$.s0 + 2] = T, o[$.s0 + 3] = C, o[$.s1 + 0] = w, o[$.s1 + 1] = h.noiseFreq, o[$.s1 + 2] = h.noiseSpeed, o[$.s1 + 3] = h.warpAmp;
	let { morphT: P, dressed: F } = Le(n);
	o[$.s2 + 0] = A, o[$.s2 + 1] = +(h.merge === "circular"), o[$.s2 + 2] = N, o[$.s2 + 3] = F && _.lit ? 1 : 0, o[$.s3 + 0] = _.specStrength, o[$.s3 + 1] = _.specShininess, o[$.s3 + 2] = _.rimPower, o[$.s3 + 3] = _.rimStrength, o[$.s4 + 0] = _.iridescence * c.iridScale, o[$.s4 + 1] = _.iridHue * (Math.PI / 180), o[$.s4 + 2] = _.iridSpeed, o[$.s4 + 3] = _.sssScale * c.iridScale, o[$.s5 + 0] = _.sssPower, o[$.s5 + 1] = _.coreGlow, o[$.s5 + 2] = g.hueRange + c.hueRange, o[$.s5 + 3] = g.satShift + c.satShift, o[$.s6 + 0] = g.brightnessShift + c.brightnessShift, o[$.s6 + 1] = g.colorNoiseFreq, o[$.s6 + 2] = g.colorNoiseSpeed, o[$.s6 + 3] = v.stretch, o[$.s7 + 0] = +!!r.active.value, o[$.s7 + 1] = b, o[$.s7 + 2] = v.pointerStrength * V, o[$.s7 + 3] = +(P <= 0), o[$.ptr + 0] = y.x * .5 * V, o[$.ptr + 1] = y.y * .5 * V, o[$.ptr + 2] = S.x * .5 * V, o[$.ptr + 3] = S.y * .5 * V, o[$.base + 0] = l[0], o[$.base + 1] = l[1], o[$.base + 2] = l[2], o[$.base + 3] = P, o[$.rim + 0] = f[0], o[$.rim + 1] = f[1], o[$.rim + 2] = f[2], o[$.rim + 3] = 0, o[$.light + 0] = _.lightDir[0], o[$.light + 1] = _.lightDir[1], o[$.light + 2] = _.lightDir[2], o[$.light + 3] = 0, o[$.res + 0] = t.width, o[$.res + 1] = t.height, o[$.res + 2] = F && _.shadow ? 1 : 0, o[$.res + 3] = _.shadowSoftness;
	let I = Math.min(p.length, 4);
	for (let e = 0; e < 4; e++) {
		let t = $.palette + e * 4, n = p[e];
		n ? (o[t + 0] = n[0], o[t + 1] = n[1], o[t + 2] = n[2]) : (o[t + 0] = l[0], o[t + 1] = l[1], o[t + 2] = l[2]), o[t + 3] = 0;
	}
	let L = i.sources;
	for (let e = 0; e < 4; e++) {
		let t = $.satPos + e * 4, n = L[e];
		n ? (o[t + 0] = n.x * V, o[t + 1] = n.y * V, o[t + 2] = n.radius * V, o[t + 3] = n.opacity) : (o[t + 0] = 0, o[t + 1] = 0, o[t + 2] = 0, o[t + 3] = 0);
	}
	let R = r.trailSources(m.satelliteRadius * .7 * x);
	for (let e = 0; e < 15; e++) {
		let t = $.trailPos + e * 4, n = R.sources[e];
		n ? (o[t + 0] = n.x * .5 * V, o[t + 1] = n.y * .5 * V, o[t + 2] = n.radius * V) : (o[t + 0] = 0, o[t + 1] = 0, o[t + 2] = 0), o[t + 3] = 0;
	}
	return s[$.ints + 0] = I, s[$.ints + 1] = L.length, s[$.ints + 2] = R.count, s[$.ints + 3] = 0, e;
}
//#endregion
//#region src/components/blob/composables/wgpuSetup.ts
var We = 2;
function Ge(e) {
	let { canvas: t, config: n, pointer: r, satellites: i, resolveFrame: a, shouldContinue: o, onResize: s, onDraw: c } = e;
	return function(e, l, u) {
		let d = e.createShaderModule({
			label: "[GooBlob] metaball.wgsl",
			code: Be
		}), f = e.createBuffer({
			label: "[GooBlob] uniforms",
			size: Ve,
			usage: 72
		}), p = e.createBindGroupLayout({
			label: "[GooBlob] bind-group-0",
			entries: [{
				binding: 0,
				visibility: We,
				buffer: { type: "uniform" }
			}]
		}), m = e.createRenderPipeline({
			label: "[GooBlob] pipeline",
			layout: e.createPipelineLayout({ bindGroupLayouts: [p] }),
			vertex: {
				module: d,
				entryPoint: "vs_main"
			},
			fragment: {
				module: d,
				entryPoint: "fs_main",
				targets: [{
					format: u,
					blend: {
						color: {
							srcFactor: "one",
							dstFactor: "one-minus-src-alpha",
							operation: "add"
						},
						alpha: {
							srcFactor: "one",
							dstFactor: "one-minus-src-alpha",
							operation: "add"
						}
					}
				}]
			},
			primitive: { topology: "triangle-list" }
		}), h = e.createBindGroup({
			label: "[GooBlob] bind-group",
			layout: p,
			entries: [{
				binding: 0,
				resource: { buffer: f }
			}]
		}), g = He();
		function _(e) {
			s(e);
		}
		function v(o) {
			let s = a(o);
			Ue(g, t, n, r, i, s), e.queue.writeBuffer(f, 0, g.buffer);
			let u = l.getCurrentTexture().createView(), d = e.createCommandEncoder({ label: "[GooBlob] frame" }), p = d.beginRenderPass({ colorAttachments: [{
				view: u,
				clearValue: {
					r: 0,
					g: 0,
					b: 0,
					a: 0
				},
				loadOp: "clear",
				storeOp: "store"
			}] });
			p.setPipeline(m), p.setBindGroup(0, h), p.draw(3, 1, 0, 0), p.end(), e.queue.submit([d.finish()]), c(s);
		}
		return {
			frame: v,
			shouldContinue: o,
			resize: _,
			teardown: () => {
				f.destroy();
			}
		};
	};
}
//#endregion
//#region src/components/blob/composables/blobSimulation.ts
var Ke = .02, qe = 20, Je = .002, Ye = Math.PI / 180, Xe = (e) => [e.C * Math.cos(e.h * Ye), e.C * Math.sin(e.h * Ye)], Ze = (e, t) => (t - e + 540) % 360 - 180;
function Qe(e, t) {
	return e && t ? {
		timeSec: e.timeSec,
		simulationTimeMs: e.simTimeMs,
		buffer: {
			width: t.w,
			height: t.h,
			dpr: t.dpr
		},
		simulationOrigin: {
			x: .5,
			y: .5
		}
	} : null;
}
function $e(t) {
	let n = r(), i = I(!1), a = L(null), o = /* @__PURE__ */ new Map(), s = 0, c = 0, l = 0, f = !1, p = null, m = null, h = null, g = !1;
	t.satellites.onPinch((e) => t.pointer.click(e));
	let _ = (e) => {
		let t = o.get(e);
		if (t) return t;
		let n = d(u(e));
		return o.size > 256 && o.clear(), o.set(e, n), n;
	}, v = /* @__PURE__ */ new Map(), y = (e) => {
		let t = v.get(e);
		if (t) return t;
		let n = u(e);
		return v.size > 256 && v.clear(), v.set(e, n), n;
	}, b = (e) => ({
		css: e,
		lch: { ...y(e) },
		settled: !0
	});
	function x(e, t) {
		let n = y(t);
		return Math.min(e.lch.C, n.C) < Ke ? null : Ze(e.lch.h, n.h);
	}
	function S(e, t, n, r = null) {
		if (e.settled && e.css === t) return;
		e.css = t;
		let i = y(t), a = e.lch;
		if (a.L += (i.L - a.L) * n, Math.min(a.C, i.C) < Ke) {
			let [e, t] = Xe(a), [r, o] = Xe(i), s = e + (r - e) * n, c = t + (o - t) * n;
			a.C = Math.hypot(s, c), a.C > 1e-9 && (a.h = (Math.atan2(c, s) / Ye + 360) % 360);
		} else {
			a.C += (i.C - a.C) * n;
			let e = Ze(a.h, i.h);
			if (r !== null) {
				let t = Ze(r, e);
				Math.abs(t) < qe && (e = r + t);
			}
			a.h = ((a.h + e * n) % 360 + 360) % 360;
		}
		let [o, s] = Xe(a), [c, l] = Xe(i);
		e.settled = Math.max(Math.abs(i.L - a.L), Math.abs(c - o), Math.abs(l - s)) < Je, e.settled && (e.lch = { ...i });
	}
	let C = (e) => e.settled ? _(e.css) : d(e.lch), w = null, T = null, E = [], D = [];
	function O(e, n) {
		let r = n || !w ? 1 : 1 - Math.exp(-e / 160), i = w ? x(w, t.color.value) : null;
		w ? S(w, t.color.value, r) : w = b(t.color.value), T ? S(T, t.rimColor.value, r) : T = b(t.rimColor.value);
		let a = t.paletteStops.value;
		E.length = Math.min(E.length, a.length), a.forEach((e, t) => {
			let n = E[t] ?? E[t - 1] ?? w;
			E[t] || (E[t] = {
				css: e,
				lch: { ...n.lch },
				settled: !1
			}), S(E[t], e, r, i);
		});
		let o = t.satelliteColors?.value ?? [];
		D.length = Math.min(D.length, o.length), o.forEach((e, t) => {
			e ? D[t] ? S(D[t], e, r) : D[t] = b(e) : D[t] = null;
		});
	}
	let k = () => !!w?.settled && !!T?.settled && E.every((e) => e.settled) && D.every((e) => !e || e.settled), A = () => k() && t.mood.isSettled() && t.pointer.isAtRest() && t.satellites.isQuiescent(), j = () => {
		let e = A();
		return i.value = e, e && (a.value = Qe(p, m)), e;
	}, M = () => {
		h !== null && (clearTimeout(h), h = null);
	}, N = (e) => {
		if (M(), typeof setTimeout > "u") return;
		let n = Math.min(Math.max(e - l, 16), 3e4);
		h = setTimeout(() => {
			h = null, t.wake();
		}, n);
	};
	return {
		resolveFrame: (r) => {
			let i = s ? (r - s) * 1e3 : 16, a = performance.now(), o = e(a, c);
			c = a, s = r;
			let u = Math.max(0, Math.min(i, 50)), d = t.getReducedMotion(), p = d ? 0 : t.config.tempo, m = p * u;
			if (l += m, n.setActive(t.pointer.active.value), p > 0 && t.pointer.active.value) {
				let e = t.pointer.rawPointer();
				n.setPointer(e.x * .5 + .5, e.y * .5 + .5);
			}
			n.tick(p === 0 ? 0 : u);
			let h = n.acceleration.value, _ = n.velocity.value, v = -(h.x * _.x + h.y * _.y), y = v > 0 && p > 0;
			return y && !g && t.pointer.click(Math.min(.5, v * 4 + n.burst.value * .2)), g = y, d || t.mood.update({
				pointerActive: t.pointer.active.value,
				clicked: t.pointer.consumeClick(),
				idleMs: t.pointer.idleMs()
			}), t.mood.tick(m), d ? t.pointer.rest() : t.pointer.tick(m), t.satellites.tick(l, t.mood.params.value), O(o, d), f && !k() && N(l), {
				params: t.mood.params.value,
				rgb: C(w),
				simTimeMs: l,
				timeSec: r,
				rim: C(T),
				stops: E.map(C),
				satColors: D.map((e) => e ? C(e) : null)
			};
		},
		shouldContinue: () => {
			let e = j();
			if (f) return !1;
			if (!e) return M(), !0;
			let n = t.satellites.nextEventMs(l), r = t.mood.nextAutoMoodMs(), i = Number.isFinite(r) ? l + r : Infinity;
			return N(Math.min(n, i)), !1;
		},
		recordBackingSize: (e) => {
			m = e;
		},
		recordDraw: (e) => {
			p = e, j();
		},
		pause: () => {
			f = !0, w && !k() ? N(l) : M();
		},
		resume: () => {
			f = !1;
		},
		dispose: M,
		settled: F(i),
		settledFrame: F(a)
	};
}
//#endregion
//#region src/components/blob/composables/useMetaballRenderer.ts
function et(e) {
	let { canvasRef: t, color: n, rimColor: r, paletteStops: i, satelliteColors: a, mood: o, pointer: s, satellites: c, config: l } = e, u = null, d = !1, h = L(m("webgpu")), g = $e({
		color: n,
		rimColor: r,
		paletteStops: i,
		satelliteColors: a,
		mood: o,
		pointer: s,
		satellites: c,
		config: l,
		getReducedMotion: () => u?.reducedMotion ?? !1,
		wake: () => u?.wake()
	}), _ = () => f() * (l.quality === "half" ? .5 : 1);
	function v(t) {
		u = p(t, {
			dprPolicy: _,
			composeIntersectionPark: !0,
			intersectionRootMargin: "200px",
			revealBloom: e.revealBloom ?? !0,
			contextAttrs: {
				alpha: !0,
				premultipliedAlpha: !0,
				antialias: !1,
				preserveDrawingBuffer: !1
			},
			setupWGPU: Ge({
				canvas: t,
				config: l,
				pointer: s,
				satellites: c,
				resolveFrame: g.resolveFrame,
				shouldContinue: g.shouldContinue,
				onResize: g.recordBackingSize,
				onDraw: g.recordDraw
			}),
			setupGL: (e) => {
				let { prog: n, vs: r, fs: i, vao: a, buf: o, locs: u } = Ie(e);
				function d(t) {
					g.recordBackingSize(t), e.viewport(0, 0, t.w, t.h);
				}
				function f(r) {
					let i = g.resolveFrame(r);
					ze(e, n, a, u, t, l, s, c, i), g.recordDraw(i);
				}
				return {
					frame: f,
					shouldContinue: g.shouldContinue,
					resize: d,
					teardown: () => {
						e.deleteProgram(n), e.deleteShader(r), e.deleteShader(i), e.deleteBuffer(o), e.deleteVertexArray(a);
					}
				};
			},
			onStatus: (e) => h.value = e
		}), d && u.suspend("manual"), u.armAsync().catch(() => void 0);
	}
	return z(t, (e) => {
		e && !u && v(e);
	}, { immediate: !0 }), z(n, () => u?.wake()), z(r, () => u?.wake()), z(i, () => u?.wake(), { deep: !0 }), a && z(a, () => u?.wake(), { deep: !0 }), N(() => {
		g.dispose(), u?.dispose(), u = null;
	}), {
		pause: () => {
			d = !0, g.pause(), u?.suspend("manual");
		},
		resume: () => {
			d = !1, g.resume(), u?.resume("manual");
		},
		wake: () => u?.wake(),
		settled: g.settled,
		settledFrame: g.settledFrame,
		rendererStatus: F(h)
	};
}
//#endregion
//#region src/components/blob/Blob.vue?vue&type=script&setup=true&lang.ts
var tt = ["aria-label", "disabled"], nt = 1.3, rt = /*#__PURE__*/ n(/* @__PURE__ */ k({
	__name: "Blob",
	props: {
		color: {},
		config: {},
		seed: { default: "" },
		paused: {
			type: Boolean,
			default: !1
		},
		pressLabel: {},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"click",
		"update:paused",
		"rendererStatus"
	],
	setup(e, { expose: n, emit: r }) {
		let i = r, a = A(s, null), o = e.config ?? a;
		if (!o) throw Error("[glass-ui] Blob: no blob config. Pass an explicit `config` prop (e.g. BLOB_CONFIG_DEFAULTS) or provide(BLOB_CONFIG_KEY, cfg) from an ancestor. There is no silent defaults synthesis.");
		let c = () => e.config ?? a ?? o, l = new Proxy({}, {
			get: (e, t) => Reflect.get(c(), t),
			has: (e, t) => Reflect.has(c(), t)
		}), u = R("canvasRef"), d = R("wrapperRef"), f = R("hitLayerRef"), p = T(() => !!e.pressLabel?.trim()), m = T(() => p.value && !e.disabled && !e.paused), h = T(() => m.value ? f.value : null), g = T(() => Math.min(1, Math.max(.25, c().geometry.bodyRadius / V * nt))), _ = T(() => `${(g.value * 50).toFixed(2)}%`), v = be(), y = xe(h, { hitRadius: () => g.value }), b = we(l, e.color + e.seed), x = t(), S = I(e.color), C = I(o.surface.rimColor), w = I([...o.color.paletteStops]), k = I([...o.color.satelliteColors ?? []]);
		function N() {
			let t = d.value, n = c();
			x.invalidate(), S.value = x.resolve(e.color, t), C.value = x.resolve(n.surface.rimColor, t), w.value = n.color.paletteStops.map((e) => x.resolve(e, t)), k.value = (n.color.satelliteColors ?? []).map((e) => x.resolve(e, t));
		}
		let F = et({
			canvasRef: u,
			color: S,
			rimColor: C,
			paletteStops: w,
			satelliteColors: k,
			mood: v,
			pointer: y,
			satellites: b,
			config: l
		});
		F.rendererStatus && z(F.rendererStatus, (e) => i("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		}), z(d, N, { immediate: !0 });
		let L = null;
		typeof document < "u" && (L = new MutationObserver(N), L.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["class"]
		})), z(T(() => e.color), (t) => {
			N(), b.reseed(t + e.seed);
		}), z(() => {
			let e = c();
			return [
				e.color.paletteStops.join("|"),
				(e.color.satelliteColors ?? []).join("|"),
				e.surface.rimColor
			];
		}, () => N(), { deep: !0 }), z(() => y.active.value, (e) => {
			e && F.wake();
		}), z(() => e.paused, (e) => e ? F.pause() : F.resume(), { immediate: !0 }), M(() => {
			L?.disconnect(), L = null;
		});
		function B() {
			b.nudge();
		}
		function H(e) {
			v.setMood(e, { source: "manual" });
		}
		function U() {
			y.click(c().interaction.clickImpulse);
		}
		function W() {
			U(), i("click");
		}
		return n({
			nudge: B,
			setMood: H,
			pulse: U,
			currentMood: v.currentMood,
			pause: F.pause,
			resume: F.resume,
			settled: F.settled,
			settledFrame: F.settledFrame,
			rendererStatus: F.rendererStatus
		}), (t, n) => (P(), D("div", {
			ref_key: "wrapperRef",
			ref: d,
			class: "goo-blob-wrapper",
			style: j({ "--blob-color": e.color })
		}, [O("canvas", {
			ref_key: "canvasRef",
			ref: u,
			class: "goo-blob-canvas",
			"aria-hidden": "true",
			"data-testid": "goo-blob-canvas"
		}, null, 512), p.value ? (P(), D("button", {
			key: 0,
			ref_key: "hitLayerRef",
			ref: f,
			type: "button",
			class: "goo-blob-hit",
			"aria-label": e.pressLabel,
			disabled: e.disabled || e.paused,
			style: j({ "--blob-hit-radius": _.value }),
			"data-testid": "goo-blob-hit",
			onClick: W
		}, null, 12, tt)) : E("", !0)], 4));
	}
}), [["__scopeId", "data-v-05f8fd2e"]]);
//#endregion
export { i as BLOB_CONFIG_DEFAULTS, s as BLOB_CONFIG_KEY, l as BLOB_HERO, rt as Blob, o as LIGHTNESS_FLOOR_BRACKET, c as LIGHTNESS_FLOOR_DEFAULT, a as clampLightnessFloor, be as useBlobMood, xe as useBlobPointer, we as useBlobSatellites };
