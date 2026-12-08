import { t as e } from "./motionTempo-BKtIIfEW.js";
import { n as t } from "./springPresets-Cbe0Voqg.js";
import { t as n } from "./useLiquidFlex-TJZmRqyY.js";
import { a as r, i, n as a, r as o, t as s } from "./writeVelocityWeight-DGcDfxkE.js";
import { n as c, t as l } from "./useReducedMotion-vCXA_vyM.js";
import { n as u, t as d } from "./useIntersectionPause-CzKR3EyP.js";
import { n as f, t as p } from "./useSelectionGroup-B-pRJPrn.js";
import { n as m, r as h, t as g } from "./vReveal-B5WYGofz.js";
import { t as _ } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as v } from "./useRoutePointer-B8itM7Ka.js";
import { a as y, c as b, i as x, n as S, o as C, r as w, s as T, t as E } from "./pointerFieldMappings-DXwlU5uj.js";
import { n as D, r as O, t as k } from "./constants-Dk96HZHu.js";
import { t as A } from "./useScrollProgress-Bq-KPaKM.js";
import { n as j, t as ee } from "./useScrollChrome-CM3eUjbr.js";
import { computed as M, getCurrentScope as te, onScopeDispose as N, readonly as P, ref as F, watch as I } from "vue";
//#region src/composables/motion/reveal/entranceRegister.ts
var L = {
	mark: "present",
	bar: "panel",
	ripple: "bloom"
}, ne = 80;
function re(e) {
	let { response: n, dampingFraction: r, settleBand: i } = t(e), a = 2 * Math.PI / n, o = (e) => {
		if (r < 1) {
			let t = a * Math.sqrt(1 - r * r);
			return 1 - Math.exp(-r * a * e) * (Math.cos(t * e) + r * a / t * Math.sin(t * e));
		}
		return 1 - Math.exp(-a * e) * (1 + a * e);
	}, s = 0;
	for (let e = 5e-4; e < 5; e += 5e-4) Math.abs(1 - o(e)) >= i && (s = e);
	return Math.round(s * 100) * 10;
}
var R = null;
function z(t) {
	return t <= 1 ? 80 : (R ??= re(L.bar), Math.min(80, R * e() / t));
}
//#endregion
//#region src/composables/motion/reveal/useStagger.ts
function ie(e) {
	let t = Math.max(0, Math.floor(e.items)), n = e.delayMs ?? z(t), r = e.initialDelayMs ?? 0, i = e.immediate !== !1, a = e.respectReducedMotion === !1 ? F(!1) : c(), o = F(Array(t).fill(!1)), s = F(t === 0), l = /* @__PURE__ */ new Set(), u = !1;
	function d() {
		for (let e of l) clearTimeout(e);
		l.clear();
	}
	function f() {
		u = !1, d(), o.value = Array(t).fill(!1), s.value = t === 0;
	}
	function p() {
		o.value = Array(t).fill(!0), s.value = !0;
	}
	function m() {
		if (f(), u = !0, t === 0) {
			s.value = !0;
			return;
		}
		if (a.value) {
			p();
			return;
		}
		for (let e = 0; e < t; e++) {
			let i = e, a = setTimeout(() => {
				let e = o.value.slice();
				e[i] = !0, o.value = e, l.delete(a), i === t - 1 && (s.value = !0);
			}, r + i * n);
			l.add(a);
		}
	}
	let h = I(a, (e) => {
		!e || !u || (d(), p());
	}, { flush: "sync" });
	return i && m(), N(() => {
		h(), d();
	}), {
		revealed: o,
		start: m,
		reset: f,
		isComplete: s
	};
}
//#endregion
//#region src/composables/motion/core/useYieldToMain.ts
function B() {
	let e = globalThis.scheduler;
	return typeof e?.yield == "function" ? e.yield.bind(e) : null;
}
function V() {
	let e = B();
	return e ? e() : typeof MessageChannel == "function" ? new Promise((e) => {
		let t = new MessageChannel();
		t.port1.onmessage = () => {
			t.port1.onmessage = null, e();
		}, t.port2.postMessage(void 0);
	}) : new Promise((e) => setTimeout(e, 0));
}
function ae() {
	return {
		hasNativeYield: B() !== null,
		yield: V
	};
}
//#endregion
//#region src/composables/motion/core/useRAFLoop.ts
function H() {
	return typeof globalThis.requestAnimationFrame == "function" ? globalThis.requestAnimationFrame.bind(globalThis) : null;
}
function oe() {
	return typeof globalThis.cancelAnimationFrame == "function" ? globalThis.cancelAnimationFrame.bind(globalThis) : null;
}
function se(e, t = {}) {
	let { immediate: n = !0, pauseWhenHidden: r = !0, respectReducedMotion: i = !0 } = t, a = F(!1), o = i ? c() : F(!1), s = M(() => o.value), l = F(!1), d = F(!1), f = F(!1), p = M(() => d.value && !a.value && (f.value || l.value || s.value || !H())), m = null, h = null, g = 0, _ = 0, v = !1, y = null, b = null, x = null;
	function S() {
		return !v && d.value && !f.value && !l.value && !s.value && !!H();
	}
	function C() {
		m !== null && (oe()?.(m), m = null), a.value = !1, h = null;
	}
	function w() {
		if (m !== null || !S()) return;
		let t = H();
		t && (a.value = !0, m = t((t) => {
			if (m = null, !S()) {
				C();
				return;
			}
			let n = h === null ? 0 : Math.max(0, t - h);
			h = t, g += n, e({
				now: t,
				delta: n,
				elapsed: g,
				frame: _++
			}), S() ? w() : C();
		}));
	}
	function T() {
		S() ? w() : C();
	}
	function E() {
		h = null, g = 0, _ = 0;
	}
	function D() {
		v || (E(), d.value = !0, f.value = !1, T());
	}
	function O() {
		d.value = !1, f.value = !1, E(), C();
	}
	function k() {
		d.value && (f.value = !0, T());
	}
	function A() {
		v || (f.value = !1, T());
	}
	if (r) {
		let e = u(), { hidden: t } = e;
		x = e.dispose, l.value = t.value, b = I(t, (e) => {
			l.value = e, T();
		}, { flush: "sync" });
	}
	y = I(s, T, { flush: "sync" });
	function j() {
		v || (v = !0, O(), b?.(), b = null, x?.(), x = null, y?.(), y = null);
	}
	return te() && N(j), n && D(), {
		isActive: P(a),
		isPaused: P(p),
		isReducedMotion: s,
		start: D,
		stop: O,
		pause: k,
		resume: A,
		dispose: j,
		yieldToMain: V
	};
}
//#endregion
//#region src/composables/motion/route/routeGrammar.ts
var U = [
	{
		nav: "route",
		foreground: "present",
		ease: null,
		world: null,
		clock: "duration",
		worldWaitsForForeground: !1,
		comment: "The chrome-only nav — nothing is continuous between the two states, so the whole transition is one alpha-conserving cross-fade of the root pair."
	},
	{
		nav: "zoom",
		foreground: "panel",
		ease: null,
		world: "world",
		clock: "duration",
		worldWaitsForForeground: !1,
		comment: "Forward, into the tapped cell — the window's extent morph carries the landing bloom in the one rebounding row, while the world it left recedes behind it."
	},
	{
		nav: "lateral",
		foreground: "dock",
		ease: null,
		world: null,
		clock: "duration",
		worldWaitsForForeground: !1,
		comment: "Sibling to sibling — an opaque card swap: the departing card recedes in place, the arriving card slides in from the destination's side above it, and nothing else moves or fades."
	},
	{
		nav: "collapse",
		foreground: null,
		ease: "--ease-in",
		world: "world",
		clock: "exit-duration",
		worldWaitsForForeground: !0,
		comment: "Back, out of the window — a violent ease-in with the opacity held then cut at the last tenth, and the world recovering only once the window is gone."
	}
], ce = {
	inhaleScale: 1.57,
	inhaleMs: 42,
	parallax: 1 / 8,
	opacityCutAt: .9
};
function W(e) {
	let t = U.find((t) => t.nav === e);
	if (!t) throw Error(`Unknown route nav class: ${e}`);
	return t;
}
function le(e) {
	return e.foreground ? `--spring-${e.foreground}` : e.ease;
}
function ue(e) {
	return `--spring-${e.foreground ?? W("zoom").foreground}-${e.clock}`;
}
function de(e) {
	return e.world ? `--spring-${e.world}-${e.clock}` : null;
}
//#endregion
//#region src/composables/motion/route/useRouteTransition.ts
var G = "gl-route-window", K = "gl-route-label", fe = "data-route-window", pe = "data-route-label", q = "--route-direction", J = "view-transition-name";
function Y(e, t) {
	if (!e) return [];
	let n = e.style.getPropertyValue(J);
	return e.style.setProperty(J, t), [{
		el: e,
		previous: n
	}];
}
function me(e) {
	return e?.querySelector("[data-route-label]") ?? null;
}
function he(e) {
	let { nav: t, mutate: n, source: r, target: i, direction: a } = e, o = typeof document > "u" ? null : document.documentElement;
	ge();
	let s = [], c = !1;
	if (t !== "route") {
		let e = Y(r, G);
		c = e.length > 0, s.push(...e), s.push(...Y(me(r), K));
	}
	o && a !== void 0 && o.style.setProperty(q, String(Math.sign(a)));
	let { finished: l } = m(async () => {
		await n(), t !== "route" && c && s.push(...Y(i?.() ?? null, G));
	}, { types: [t] });
	return { finished: l.then(() => {
		for (let { el: e, previous: t } of s) t ? e.style.setProperty(J, t) : e.style.removeProperty(J);
		o?.style.removeProperty(q);
	}) };
}
function ge() {
	if (typeof document > "u") return;
	let e = document.querySelectorAll(`[style*="${J}"]`);
	for (let t of e) {
		let e = t.style.getPropertyValue(J);
		(e === "gl-route-window" || e === "gl-route-label") && t.style.removeProperty(J);
	}
}
//#endregion
//#region src/composables/motion/dissolve/dissolveGrammar.ts
var X = [
	{
		dialect: "auto-expiry",
		endedBy: "timer",
		built: !1,
		owner: "#34 W-TOAST",
		comment: "Slide, then tuck to a miniature at CONSTANT alpha, then hold, then fade with the geometry frozen and no blur — the banner nobody dismissed. Archive §4a proves the shrink and the fade are sequential, so anything running scale and opacity on one timeline is wrong."
	},
	{
		dialect: "flicked",
		endedBy: "gesture",
		built: !1,
		owner: "#39 W-DIALOG-DETENT",
		comment: "Thrown off the top, re-entering from the anchor blurred, re-sharpening mid-flight and blurring out again — blur = k·|v| in both directions. A velocity-coupled profile no static recipe can produce, so it belongs to the row that owns the gesture. RECEIVED AND RULED at #39 (RT-30C, 2026-08-06), and the ruling splits the dialect: its MOTION ships — `sheet/detents/projection.ts` integrates the release velocity over the catching spring's own settle horizon, so a throw that projects short is carried back to its anchor and one that projects past the first rung resolves onto 0 and dismisses. Its INK is REFUSED here on three grounds, none of them scheduling: (1) `blur = k·|v|` puts a per-frame `filter` over the whole plate during exactly the drag-and-settle window that is this row's own falsifier — the detent is a SIZE, so the box already animates on layout, and P7's fps budget is the price that bought that geometry; spending it twice, before it has once been measured, is the second cost the row refused to pay. (2) The surface's own exit is that same spring reversed to 0; a velocity-coupled blur composed onto it is two exits on one clock — the identical ground RT-30D was refused on at this row. (3) `k` has no mechanism of record: the archive measures the vaporize's channels, not this one, and #30's own law is that a dialect with no measurement is NAMED, never authored from a guess. The row that revives it owes the measurement first."
	},
	{
		dialect: "miniaturize",
		endedBy: "user",
		built: !1,
		owner: "#34 W-TOAST",
		comment: "Retract, rematerialize at the corner near a quarter scale, shrink SHARP to about an eighth, then freeze the geometry and let the fade run 1.75× longer with terminal micro-blur only. RULED at codex ADJ-1 — blur is a last-third coherence loss here, never a driving channel, and no capture is owed."
	},
	{
		dialect: "row-dissolve",
		endedBy: "user",
		built: !0,
		owner: "#30 W-DISSOLVE (folded into the vaporize)",
		comment: "In place: the blur LEADS the fade, the centroid and width never move, and the element grows only by its own blur bleed. TR#30 folds this into the vaporize as two of its four amendments, so it ships as the vaporize's ink channel rather than as a sixth recipe."
	},
	{
		dialect: "vaporize",
		endedBy: "system",
		built: !0,
		owner: "#30 W-DISSOLVE",
		comment: "The backdrop filter releases in three channels on three clocks while the ink drops first — for a beat you see colour with no form. The owner's ask, and the only dialect that reaches every backdrop-bearing dismissal rather than one component's exit."
	}
];
function _e(e) {
	let t = X.find((t) => t.dialect === e);
	if (!t) throw Error(`Unknown dissolve dialect: ${e}`);
	return t;
}
var Z = {
	channelRatio: {
		saturate: 1,
		dim: 1.36,
		blur: 1.72
	},
	inkCollapseFraction: .4,
	inkOpacityFloor: .3,
	inkBlurHeightRatio: .5
};
function Q(e) {
	let { channelRatio: t } = Z;
	return t[e] / t.blur;
}
function ve() {
	return Z.inkCollapseFraction / Z.channelRatio.blur;
}
function ye(e) {
	return e * (1 - Q("dim"));
}
var $ = {
	edgeRatio: .42,
	inwardNudge: .065
};
function be() {
	return $.inwardNudge - .5;
}
//#endregion
export { E as AURORA_CURSOR_RADIUS, S as BLOB_LEAD_K, w as BLOB_STRETCH_GAIN, x as BLOB_STRETCH_MAX, $ as CORNER_AFFORDANCE, k as DAMPING, X as DISSOLVE_DIALECTS, D as FRAME_MS, s as MOTION_WEIGHT_REST, ce as ROUTE_CONSTANTS, q as ROUTE_DIRECTION_PROP, U as ROUTE_GRAMMAR, pe as ROUTE_LABEL_ATTR, K as ROUTE_LABEL_NAME, fe as ROUTE_WINDOW_ATTR, G as ROUTE_WINDOW_NAME, O as SNAP_THRESHOLD, ne as STAGGER_DEFAULT_MS, Z as VAPORIZE_CONSTANTS, L as VIZ_ENTRANCE, y as auroraCursorMapping, ye as backdropOutlivesPanel, C as blobPullMapping, a as capAtWeight, z as cascadeStaggerMs, Q as channelFraction, T as constellationWellMapping, be as cornerAffordanceOffset, _e as dissolveDialect, o as effectiveCap, ue as foregroundClockToken, le as foregroundCurveToken, ve as inkBlurFraction, i as motionWeightOf, l as readReducedMotion, W as routeNav, he as routeTransition, b as snapshotField, m as startViewTransition, h as supportsViewTransitions, d as useIntersectionPause, n as useLiquidFlex, _ as usePointerVelocityField, se as useRAFLoop, c as useReducedMotion, v as useRoutePointer, ee as useScrollChrome, A as useScrollProgress, j as useScrollTrigger, p as useSelectionGroup, f as useSelectionIndicator, ie as useStagger, ae as useYieldToMain, g as vReveal, de as worldClockToken, r as writeVelocityWeight, V as yieldToMain };
