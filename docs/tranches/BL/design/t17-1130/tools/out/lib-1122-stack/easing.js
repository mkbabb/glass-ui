import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./DotRing-Blh4Mc3Q.js";
import { t as n } from "./button-ufLT_awK.js";
import { n as r } from "./useReducedMotion-vCXA_vyM.js";
import { t as i } from "./useClipboard-D36OTaeT.js";
import { a, c as o, l as s, r as c, s as l } from "./select-COtK0Zhy.js";
import { n as u, t as d } from "./slider-j0YT76G3.js";
import { t as f } from "./tabs-D0CLAozP.js";
import { Fragment as p, computed as m, createBlock as h, createCommentVNode as g, createElementBlock as _, createElementVNode as v, createTextVNode as y, createVNode as b, defineComponent as x, mergeModels as S, normalizeClass as C, onScopeDispose as w, onUnmounted as ee, openBlock as T, ref as E, renderList as D, toDisplayString as O, unref as k, useId as te, useModel as ne, useTemplateRef as A, watch as j, withCtx as M } from "vue";
import { Check as re, Copy as ie, Play as ae, RotateCcw as oe, Square as se } from "@lucide/vue";
import { parseTimingFunction as N } from "@mkbabb/value.js/css";
import { CubicBezier as P, bezierPresets as F, jumpTerms as ce, steppedEase as I } from "@mkbabb/value.js/easing";
//#region src/components/easing/constants.ts
var le = "custom", L = "ease-out-back", R = "jump-end", z = (e) => 1 - e, B = -.1, V = 1.1, H = +(V - B).toFixed(6), ue = `${B} ${B} ${H} ${H}`, U = .6, de = 1200, fe = 1400, pe = 2e3, me = ["data-clipped"], he = ["viewBox", "aria-label"], W = ["x1", "x2"], ge = ["y1", "y2"], _e = [
	"x1",
	"y1",
	"x2",
	"y2"
], ve = [
	"x1",
	"y1",
	"x2",
	"y2"
], ye = [
	"d",
	"stroke-opacity",
	"data-tone"
], be = [
	"y1",
	"x2",
	"y2"
], G = ["cx", "cy"], xe = /* @__PURE__ */ x({
	__name: "EasingCurve",
	props: {
		strokes: {},
		progress: { default: 0 },
		travel: { default: null },
		clipped: {
			type: Boolean,
			default: !1
		},
		drawn: {
			type: Boolean,
			default: !0
		},
		label: { default: "Easing curve" },
		class: {
			type: [
				Boolean,
				null,
				String,
				Object,
				Array
			],
			default: void 0
		}
	},
	setup(t) {
		let n = t, r = [
			.25,
			.5,
			.75
		];
		function i(e) {
			return e === "ghost" ? !1 : n.drawn ? "transition-[clip-path] ease-out-expo duration-slow motion-reduce:transition-none [clip-path:inset(-60%_-2%_-60%_-2%)]" : "transition-[clip-path] ease-out-expo duration-0 motion-reduce:transition-none [clip-path:inset(-60%_104%_-60%_-2%)]";
		}
		return (a, o) => (T(), _("div", {
			"data-slot": "easing-curve",
			"data-clipped": n.clipped ? "" : void 0,
			class: C(k(e)("relative isolate", n.class)),
			style: { "--easing-curve-accent": "var(--motion-accent, var(--viz-legendre))" }
		}, [
			(T(), _("svg", {
				class: C(k(e)("block aspect-square w-full select-none", "text-(--easing-curve-accent)")),
				viewBox: k(ue),
				preserveAspectRatio: "xMidYMid meet",
				role: "img",
				"aria-label": t.label
			}, [
				o[0] ||= v("rect", {
					x: "0",
					y: "0",
					width: "1",
					height: "1",
					fill: "none",
					class: "stroke-border",
					"stroke-width": "1",
					"vector-effect": "non-scaling-stroke"
				}, null, -1),
				o[1] ||= v("line", {
					x1: "0",
					y1: "1",
					x2: "1",
					y2: "0",
					class: "stroke-muted-foreground/30",
					"stroke-width": "1",
					"stroke-dasharray": "4 3",
					"vector-effect": "non-scaling-stroke"
				}, null, -1),
				(T(), _(p, null, D(r, (e) => v("line", {
					key: "gx" + e,
					x1: e,
					y1: "0",
					x2: e,
					y2: "1",
					class: "stroke-border/40",
					"stroke-width": "1",
					"vector-effect": "non-scaling-stroke"
				}, null, 8, W)), 64)),
				(T(), _(p, null, D(r, (e) => v("line", {
					key: "gy" + e,
					x1: "0",
					y1: e,
					x2: "1",
					y2: e,
					class: "stroke-border/40",
					"stroke-width": "1",
					"vector-effect": "non-scaling-stroke"
				}, null, 8, ge)), 64)),
				n.clipped ? (T(), _(p, { key: 0 }, [v("line", {
					x1: k(B),
					y1: k(B),
					x2: k(V),
					y2: k(B),
					stroke: "currentColor",
					"stroke-width": "2",
					"vector-effect": "non-scaling-stroke",
					"data-slot": "easing-curve-clip-edge"
				}, null, 8, _e), v("line", {
					x1: k(B),
					y1: k(V),
					x2: k(V),
					y2: k(V),
					stroke: "currentColor",
					"stroke-width": "2",
					"vector-effect": "non-scaling-stroke"
				}, null, 8, ve)], 64)) : g("", !0),
				(T(!0), _(p, null, D(n.strokes, (e, t) => (T(), _("path", {
					key: t,
					d: e.d,
					fill: "none",
					stroke: "currentColor",
					"stroke-opacity": e.tone === "ghost" ? .3 : 1,
					"stroke-width": "3",
					"stroke-linecap": "round",
					"stroke-linejoin": "miter",
					"vector-effect": "non-scaling-stroke",
					class: C(i(e.tone)),
					"data-tone": e.tone ?? "ink",
					"data-slot": "easing-curve-stroke"
				}, null, 10, ye))), 128)),
				o[2] ||= v("circle", {
					cx: "0",
					cy: "1",
					r: "0.018",
					class: "fill-muted-foreground/50"
				}, null, -1),
				o[3] ||= v("circle", {
					cx: "1",
					cy: "0",
					r: "0.018",
					class: "fill-muted-foreground/50"
				}, null, -1),
				n.travel === null ? g("", !0) : (T(), _(p, { key: 1 }, [v("line", {
					x1: 0,
					y1: k(z)(0),
					x2: n.progress,
					y2: k(z)(n.travel),
					stroke: "currentColor",
					"stroke-opacity": "0.16",
					"stroke-width": "2",
					"vector-effect": "non-scaling-stroke"
				}, null, 8, be), v("circle", {
					cx: n.progress,
					cy: k(z)(n.travel),
					r: "0.03",
					fill: "currentColor",
					"data-slot": "easing-curve-travel"
				}, null, 8, G)], 64))
			], 10, he)),
			o[4] ||= v("span", {
				"aria-hidden": "true",
				class: "pointer-events-none absolute bottom-1 left-1 text-micro text-muted-foreground/60"
			}, "0", -1),
			o[5] ||= v("span", {
				"aria-hidden": "true",
				class: "pointer-events-none absolute right-1 top-1 text-micro text-muted-foreground/60"
			}, "1", -1)
		], 10, me));
	}
}), K = Object.keys(F);
function Se(e) {
	return K.find((t) => F[t].every((t, n) => Math.abs(t - e[n]) < 1e-9));
}
var Ce = [{
	x: 0,
	y: 1
}, {
	x: 1,
	y: 0
}];
function we(e, t) {
	if (!t.ok) throw Error(`${e}: ${t.error.code}`);
	return t.value;
}
function q(e) {
	return String(+e.toFixed(4));
}
function J(e, t) {
	let n = (n) => {
		let r = 1 - n;
		return 3 * r * r * n * e + 3 * r * n * n * t + n * n * n;
	}, r = 9 * e - 9 * t + 3, i = 6 * t - 12 * e, a = 3 * e, o = [];
	if (Math.abs(r) < 1e-12) Math.abs(i) > 1e-12 && o.push(-a / i);
	else {
		let e = i * i - 4 * r * a;
		if (e >= 0) {
			let t = Math.sqrt(e);
			o.push((-i + t) / (2 * r), (-i - t) / (2 * r));
		}
	}
	let s = [0, 1];
	for (let e of o) e > 0 && e < 1 && s.push(n(e));
	return {
		min: Math.min(...s),
		max: Math.max(...s)
	};
}
function Y(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = 1, a = (e, t, n) => {
		Math.abs(e) < 1e-12 || (i = Math.min(i, (n - t) / e));
	};
	return t.x < -.1 && a(n, e.x, B), t.x > 1.1 && a(n, e.x, V), t.y < -.1 && a(r, e.y, B), t.y > 1.1 && a(r, e.y, V), i === 1 ? t : {
		x: e.x + n * i,
		y: e.y + r * i
	};
}
function Te(e = {}) {
	let t = e.initial ?? {}, n = E(t.mode === "steps" ? "steps" : "bezier"), i = Array.isArray(t.points) && t.points.length === 4 && t.points.every((e) => Number.isFinite(e)) ? [...t.points] : void 0, a = E(i ? le : L), o = E(i ?? [...F["ease-out-back"]]);
	function s(e) {
		a.value = e;
		let t = F[e];
		t && (o.value = [...t]);
	}
	function c(e, t, n) {
		let r = Math.max(0, Math.min(1, t)), i = Math.max(-U, Math.min(1 + U, n)), s = [...o.value];
		s[e * 2] = +r.toFixed(3), s[e * 2 + 1] = +i.toFixed(3), o.value = s, a.value = le;
	}
	let l = i && Se(i);
	l ? s(l) : i && (c(0, i[0], i[1]), c(1, i[2], i[3]));
	let u = t.steps, d = E(typeof u == "number" && Number.isFinite(u) ? Math.max(1, Math.min(12, Math.round(u))) : 4), f = E(t.term && ce.includes(t.term) ? t.term : R), p = m(() => {
		let [e, t, n, r] = o.value;
		return we("EasingPicker:CubicBezier", P(e, t, n, r));
	}), h = m(() => we("EasingPicker:steppedEase", I(d.value, f.value))), g = m(() => n.value === "steps" ? h.value : p.value), _ = m(() => {
		if (n.value === "steps") return `steps(${d.value}, ${f.value})`;
		let [e, t, r, i] = o.value.map((e) => +e.toFixed(3));
		return `cubic-bezier(${e}, ${t}, ${r}, ${i})`;
	}), v = m(() => {
		let e = N(_.value);
		if (!e.ok) return !1;
		let t = e.value;
		return n.value === "steps" ? t.kind === "steps" && t.count === d.value && t.position === f.value : t.kind === "cubic-bezier" && t.x1 === o.value[0] && t.y1 === o.value[1] && t.x2 === o.value[2] && t.y2 === o.value[3];
	}), y = m(() => ({
		mode: n.value,
		css: _.value,
		fn: g.value,
		points: [...o.value],
		steps: d.value,
		term: f.value
	})), b = m(() => {
		let [e, t, n, r] = o.value;
		return [{
			x: e,
			y: z(t)
		}, {
			x: n,
			y: z(r)
		}];
	}), x = m(() => b.value.map((e, t) => Y(Ce[t], e))), S = m(() => {
		let [e, t] = b.value;
		return `M 0 1 C ${q(e.x)} ${q(e.y)}, ${q(t.x)} ${q(t.y)}, 1 0`;
	}), C = m(() => {
		let e = d.value, t = h.value, n = "", r = NaN;
		for (let i = 0; i < e; i++) {
			let a = z(t((i + .5) / e));
			n += i === 0 ? `M ${q(i / e)} ${q(a)}` : ` V ${q(a)}`, n += ` H ${q((i + 1) / e)}`, r = a;
		}
		let i = z(t(1));
		return Math.abs(i - r) > 1e-9 && (n += ` V ${q(i)}`), n;
	}), ee = m(() => {
		if (n.value === "steps") return {
			min: 0,
			max: 1,
			clipped: !1
		};
		let [, e, , t] = o.value, { min: r, max: i } = J(e, t);
		return {
			min: r,
			max: i,
			clipped: r < -.1 || i > 1.1
		};
	}), T = E(0), D = E(!1), O = m(() => D.value ? "playing" : T.value >= 1 ? "complete" : "idle"), k = 0, te = 0, ne = r();
	function A() {
		te++, k && cancelAnimationFrame(k), k = 0, D.value = !1;
	}
	function M() {
		A(), T.value = 0;
	}
	let re = j(ne, (e) => {
		e && D.value && (A(), T.value = 1);
	}, { flush: "sync" });
	function ie() {
		if (A(), T.value = 0, ne.value) {
			T.value = 1;
			return;
		}
		D.value = !0;
		let e = te, t = performance.now(), n = (r) => {
			if (e !== te) return;
			let i = Math.min(1, (r - t) / de);
			T.value = i, i < 1 ? k = requestAnimationFrame(n) : (k = 0, D.value = !1);
		};
		k = requestAnimationFrame(n);
	}
	return w(() => {
		re(), A();
	}), {
		mode: n,
		preset: a,
		points: o,
		presetNames: K,
		selectPreset: s,
		setHandle: c,
		steps: d,
		term: f,
		terms: ce,
		bezierFn: p,
		stepFn: h,
		easingFn: g,
		readout: _,
		reparseOk: v,
		value: y,
		handlesSvg: b,
		handlePins: x,
		leaderAnchors: Ce,
		bezierPathD: S,
		stepPathD: C,
		excursion: ee,
		progress: T,
		playing: D,
		playbackState: O,
		reducedMotion: ne,
		playTravel: ie,
		cancelTravel: M,
		stopTravel: A
	};
}
//#endregion
//#region src/components/easing/EasingPicker.vue?vue&type=script&setup=true&lang.ts
var Ee = [
	"data-mode",
	"data-preset",
	"data-surface",
	"data-copy-state",
	"data-playback-state",
	"data-curve-clipped",
	"data-reduced-motion",
	"data-drawing"
], De = { class: "relative" }, Oe = ["id"], ke = ["viewBox"], Ae = [
	"x1",
	"y1",
	"x2",
	"y2"
], je = [
	"cx",
	"cy",
	"data-pressed",
	"data-pinned",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext",
	"aria-describedby",
	"onKeydown"
], Me = {
	"data-slot": "easing-controls",
	class: "flex flex-wrap items-center gap-2 [&>*]:min-h-10"
}, Ne = {
	key: 0,
	class: "flex min-w-40 flex-1 items-center"
}, Pe = {
	key: 1,
	class: "flex min-w-40 flex-1 items-center gap-2"
}, Fe = {
	"data-slot": "easing-transport-status",
	role: "status",
	"aria-live": "polite",
	class: "text-mono-caption text-muted-foreground"
}, Ie = {
	"data-slot": "easing-copy-status",
	role: "status",
	"aria-live": "polite",
	class: "sr-only"
}, Le = {
	key: 0,
	class: "flex flex-wrap items-center gap-2 text-mono-caption text-destructive"
}, Re = /* @__PURE__ */ x({
	__name: "EasingPicker",
	props: /*@__PURE__*/ S({
		initial: { default: void 0 },
		playback: {
			type: Boolean,
			default: !0
		},
		label: { default: "Easing curve" },
		surface: { default: "card" },
		class: {
			type: [
				Boolean,
				null,
				String,
				Object,
				Array
			],
			default: void 0
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(r) {
		let x = r, S = ne(r, "modelValue"), { mode: w, preset: N, points: P, presetNames: F, selectPreset: ce, setHandle: I, steps: L, term: R, terms: B, easingFn: V, readout: H, reparseOk: de, value: me, handlesSvg: he, handlePins: W, leaderAnchors: ge, bezierPathD: _e, stepPathD: ve, excursion: ye, progress: be, playing: G, playbackState: K, reducedMotion: Se, playTravel: Ce, cancelTravel: we, stopTravel: q } = Te({ initial: x.initial });
		function J(e, t) {
			return !!e && Array.isArray(e.points) && e.points.length === 4 && e.mode === t.mode && e.css === t.css && e.fn === t.fn && e.steps === t.steps && e.term === t.term && e.points.every((e, n) => e === t.points[n]);
		}
		let Y;
		function Re(e) {
			J(S.value, e) || J(Y, e) || (Y = e, S.value = e);
		}
		function ze(e) {
			if (!e) return;
			if (J(Y, e)) {
				Y = void 0;
				return;
			}
			w.value = e.mode === "steps" ? "steps" : "bezier", Array.isArray(e.points) && e.points.length === 4 && e.points.every(Number.isFinite) && e.points.some((e, t) => e !== P.value[t]) && (I(0, e.points[0], e.points[1]), I(1, e.points[2], e.points[3])), Number.isFinite(e.steps) && (L.value = Math.max(1, Math.min(12, Math.round(e.steps)))), B.includes(e.term) && (R.value = e.term);
			let t = me.value;
			J(e, t) || Re(t);
		}
		j(S, ze, {
			deep: !0,
			immediate: !0
		});
		let Be = m(() => w.value === "steps" ? [{
			d: _e.value,
			tone: "ghost"
		}, {
			d: ve.value,
			tone: "ink"
		}] : [{
			d: ve.value,
			tone: "ghost"
		}, {
			d: _e.value,
			tone: "ink"
		}]), Ve = m(() => x.playback && K.value !== "idle" ? V.value(be.value) : null), He = A("overlayEl"), Ue = te(), X = E(null), We = u(Re);
		j(me, (e) => {
			X.value === null ? Re(e) : We.push(e);
		}, { immediate: !0 });
		function Ge(e) {
			let t = He.value?.getScreenCTM();
			if (!t) return null;
			let n = t.inverse();
			return {
				x: n.a * e.clientX + n.c * e.clientY + n.e,
				y: z(n.b * e.clientX + n.d * e.clientY + n.f)
			};
		}
		function Ke(e) {
			let t = He.value?.getScreenCTM();
			if (!t) return null;
			let n = e.pointerType === "touch" ? 28 : 22, r = null, i = Infinity;
			return W.value.forEach((a, o) => {
				let s = t.a * a.x + t.c * a.y + t.e, c = t.b * a.x + t.d * a.y + t.f, l = Math.hypot(s - e.clientX, c - e.clientY);
				l < n && l < i && (i = l, r = o);
			}), r;
		}
		function qe(e) {
			if (w.value !== "bezier") return;
			let t = Ke(e);
			t !== null && (e.preventDefault(), X.value = t, e.currentTarget.setPointerCapture(e.pointerId));
		}
		function Je(e) {
			if (X.value === null) return;
			let t = Ge(e);
			t && I(X.value, t.x, t.y);
		}
		function Ye() {
			We.flush(), X.value = null;
		}
		let Z = E(!0), Q = 0;
		function Xe() {
			if (Q && cancelAnimationFrame(Q), Q = 0, Se.value) {
				Z.value = !0;
				return;
			}
			Z.value = !1, Q = requestAnimationFrame(() => {
				Q = requestAnimationFrame(() => {
					Q = 0, Z.value = !0;
				});
			});
		}
		j([
			w,
			N,
			L,
			R
		], () => {
			X.value === null && Xe();
		});
		function Ze(e, t) {
			let n = e * 2, r = P.value[n], i = P.value[n + 1], a = t.shiftKey ? .1 : .01, o = r, s = i;
			switch (t.key) {
				case "ArrowLeft":
					o -= a;
					break;
				case "ArrowRight":
					o += a;
					break;
				case "ArrowDown":
					s -= a;
					break;
				case "ArrowUp":
					s += a;
					break;
				case "PageDown":
					s -= .25;
					break;
				case "PageUp":
					s += .25;
					break;
				case "Home":
					o = 0;
					break;
				case "End":
					o = 1;
					break;
				default: return;
			}
			t.preventDefault(), I(e, o, s);
		}
		let Qe = [{
			label: "Bezier",
			value: "bezier"
		}, {
			label: "Steps",
			value: "steps"
		}], $e = m({
			get: () => w.value,
			set: (e) => {
				w.value = e === "steps" ? "steps" : "bezier";
			}
		}), et = m({
			get: () => [L.value],
			set: (e) => {
				L.value = e[0] ?? L.value;
			}
		}), tt = A("readoutEl"), { status: nt, copy: rt } = i({
			resetMs: fe,
			timeoutMs: pe
		}), $ = m(() => {
			switch (nt.value) {
				case "success": return "copied";
				case "failure": return "failed";
				default: return nt.value;
			}
		});
		function it() {
			nt.value !== "pending" && rt(H.value);
		}
		function at() {
			let e = tt.value, t = window.getSelection();
			if (!e || !t) return;
			let n = document.createRange();
			n.selectNodeContents(e), t.removeAllRanges(), t.addRange(n);
		}
		let ot = m(() => ({
			idle: "",
			pending: "Copying curve literal…",
			copied: "Copied curve literal.",
			failed: "Clipboard unavailable. Select the full literal to copy manually."
		})[$.value]), st = m(() => {
			switch ($.value) {
				case "failed": return "Retry copy curve literal";
				case "copied": return "Copied";
				case "pending": return "Copying curve literal";
				default: return "Copy curve literal";
			}
		}), ct = m(() => G.value ? "Cancel" : K.value === "complete" ? "Replay" : "Preview");
		function lt() {
			G.value ? we() : Ce();
		}
		return ee(() => {
			q(), Q && cancelAnimationFrame(Q);
		}), (i, u) => (T(), _("div", {
			"data-slot": "easing-picker",
			class: C(k(e)("flex flex-col gap-3", x.surface === "card" && "glass-resting rounded-card p-3", x.class)),
			"data-mode": k(w),
			"data-preset": k(N),
			"data-surface": x.surface,
			"data-copy-state": $.value,
			"data-playback-state": k(K),
			"data-curve-clipped": k(ye).clipped ? "" : void 0,
			"data-reduced-motion": k(Se) ? "" : void 0,
			"data-drawing": Z.value ? void 0 : ""
		}, [
			v("div", De, [
				b(xe, {
					strokes: Be.value,
					progress: k(be),
					travel: Ve.value,
					clipped: k(ye).clipped,
					drawn: Z.value,
					label: r.label
				}, null, 8, [
					"strokes",
					"progress",
					"travel",
					"clipped",
					"drawn",
					"label"
				]),
				v("span", {
					id: k(Ue),
					class: "sr-only"
				}, " Left and Right change x from 0 to 1. Up and Down change y from -0.6 to 1.6. Hold Shift for larger steps; Page Up and Page Down step further. ", 8, Oe),
				k(w) === "bezier" ? (T(), _("svg", {
					key: 0,
					ref_key: "overlayEl",
					ref: He,
					"data-slot": "easing-handles",
					class: "absolute inset-0 block size-full touch-none select-none",
					viewBox: k(ue),
					preserveAspectRatio: "xMidYMid meet",
					onPointerdown: qe,
					onPointermove: Je,
					onPointerup: Ye,
					onPointercancel: Ye
				}, [(T(!0), _(p, null, D(k(W), (e, t) => (T(), _("line", {
					key: "leader" + t,
					x1: k(ge)[t].x,
					y1: k(ge)[t].y,
					x2: e.x,
					y2: e.y,
					class: "stroke-muted-foreground/50",
					"stroke-width": "1",
					"stroke-dasharray": "4 3",
					"vector-effect": "non-scaling-stroke"
				}, null, 8, Ae))), 128)), (T(!0), _(p, null, D(k(W), (e, t) => (T(), _("circle", {
					key: "handle" + t,
					cx: e.x,
					cy: e.y,
					r: "0.04",
					class: C([
						"focus-ring tap-squish fill-foreground stroke-background",
						"[transform-box:fill-box] motion-reduce:transition-none",
						X.value === t ? "cursor-grabbing scale-(--scale-press)" : "cursor-grab"
					]),
					"stroke-width": "2",
					"vector-effect": "non-scaling-stroke",
					"data-press-armed": "",
					"data-pressed": X.value === t ? "" : void 0,
					role: "slider",
					tabindex: "0",
					"data-pinned": k(he)[t].y !== e.y || k(he)[t].x !== e.x ? "" : void 0,
					"aria-label": `Bezier control point ${t + 1}`,
					"aria-valuemin": -k(U),
					"aria-valuemax": 1 + k(U),
					"aria-valuenow": k(P)[t * 2 + 1],
					"aria-valuetext": `x ${k(P)[t * 2].toFixed(3)}, y ${k(P)[t * 2 + 1].toFixed(3)}`,
					"aria-describedby": k(Ue),
					onKeydown: (e) => Ze(t, e)
				}, null, 42, je))), 128))], 40, ke)) : g("", !0)
			]),
			v("div", Me, [
				b(k(f), {
					modelValue: $e.value,
					"onUpdate:modelValue": u[0] ||= (e) => $e.value = e,
					options: Qe,
					"aria-label": "Curve mode",
					class: "shrink-0"
				}, null, 8, ["modelValue"]),
				k(w) === "bezier" ? (T(), _("div", Ne, [b(k(s), {
					"model-value": k(N),
					"onUpdate:modelValue": u[1] ||= (e) => k(ce)(String(e))
				}, {
					default: M(() => [b(k(l), {
						"aria-label": "Easing preset",
						class: "w-full"
					}, {
						default: M(() => [b(k(o), { placeholder: "Pick a curve" })]),
						_: 1
					}), b(k(a), null, {
						default: M(() => [k(N) === k("custom") ? (T(), h(k(c), {
							key: 0,
							value: k(le)
						}, {
							default: M(() => [...u[4] ||= [y(" Custom ", -1)]]),
							_: 1
						}, 8, ["value"])) : g("", !0), (T(!0), _(p, null, D(k(F), (e) => (T(), h(k(c), {
							key: e,
							value: e
						}, {
							default: M(() => [y(O(e), 1)]),
							_: 2
						}, 1032, ["value"]))), 128))]),
						_: 1
					})]),
					_: 1
				}, 8, ["model-value"])])) : (T(), _("div", Pe, [b(k(d), {
					modelValue: et.value,
					"onUpdate:modelValue": u[2] ||= (e) => et.value = e,
					min: k(1),
					max: k(12),
					step: 1,
					"aria-label": "Step count",
					class: "min-w-16 flex-1"
				}, null, 8, [
					"modelValue",
					"min",
					"max"
				]), b(k(s), {
					"model-value": k(R),
					"onUpdate:modelValue": u[3] ||= (e) => R.value = String(e)
				}, {
					default: M(() => [b(k(l), {
						"aria-label": "Jump term",
						class: "w-36 min-w-0"
					}, {
						default: M(() => [b(k(o), { placeholder: "Jump term" })]),
						_: 1
					}), b(k(a), null, {
						default: M(() => [(T(!0), _(p, null, D(k(B), (e) => (T(), h(k(c), {
							key: e,
							value: e
						}, {
							default: M(() => [y(O(e), 1)]),
							_: 2
						}, 1032, ["value"]))), 128))]),
						_: 1
					})]),
					_: 1
				}, 8, ["model-value"])])),
				b(k(n), {
					emphasis: "quiet",
					class: "min-w-0 gap-2",
					"aria-label": st.value,
					"aria-disabled": $.value === "pending" || void 0,
					"data-reparse-ok": k(de),
					onClick: it
				}, {
					default: M(() => [v("code", {
						ref_key: "readoutEl",
						ref: tt,
						class: "min-w-0 truncate text-micro select-text"
					}, O(k(H)), 513), $.value === "pending" ? (T(), h(t, {
						key: 0,
						class: "size-4 shrink-0"
					})) : $.value === "copied" ? (T(), h(k(re), {
						key: 1,
						class: "size-4 shrink-0",
						"aria-hidden": "true"
					})) : (T(), h(k(ie), {
						key: 2,
						class: "size-4 shrink-0",
						"aria-hidden": "true"
					}))]),
					_: 1
				}, 8, [
					"aria-label",
					"aria-disabled",
					"data-reparse-ok"
				]),
				r.playback ? (T(), _(p, { key: 2 }, [b(k(n), {
					class: "shrink-0",
					onClick: lt
				}, {
					default: M(() => [k(G) ? (T(), h(k(se), {
						key: 0,
						"aria-hidden": "true"
					})) : k(K) === "complete" ? (T(), h(k(oe), {
						key: 1,
						"aria-hidden": "true"
					})) : (T(), h(k(ae), {
						key: 2,
						"aria-hidden": "true"
					})), y(" " + O(ct.value), 1)]),
					_: 1
				}), v("span", Fe, O(ct.value), 1)], 64)) : g("", !0)
			]),
			v("span", Ie, O(ot.value), 1),
			$.value === "failed" ? (T(), _("div", Le, [y(O(ot.value) + " ", 1), b(k(n), {
				emphasis: "quiet",
				size: "sm",
				class: "shrink-0",
				onClick: at
			}, {
				default: M(() => [...u[5] ||= [y(" Select literal ", -1)]]),
				_: 1
			})])) : g("", !0)
		], 10, Ee));
	}
});
//#endregion
export { xe as EasingCurve, Re as EasingPicker, Te as useEasingPicker };
