import { t as e } from "./asElement-CRnm6A2v.js";
import { i as t, r as n } from "./useDragMorph-CQ90qYpR.js";
import { readonly as r, ref as i } from "vue";
//#region src/composables/motion/morph/useDockCtaReceive.ts
var a = {
	fine: {
		latencyFactor: [.9, 1.2],
		travelPx: [16, 520],
		scaleRatio: [.2, 1.4]
	},
	coarse: {
		latencyFactor: [.9, 1.2],
		travelPx: [16, 360],
		scaleRatio: [.2, 1.4]
	},
	"reduced-motion": {
		latencyFactor: [0, .017],
		travelPx: [0, 0],
		scaleRatio: [1, 1]
	},
	"no-target": {
		latencyFactor: [0, .017],
		travelPx: [0, 0],
		scaleRatio: [1, 1]
	}
};
function o(o, s) {
	let c = s.respectReducedMotion !== !1, l = i(!1), u = i({
		phase: "idle",
		path: null,
		run: 0,
		interruptions: 0,
		resets: 0,
		startedAtMs: null,
		settledAtMs: null,
		handedOffAtMs: null,
		completedAtMs: null,
		latencyMs: null,
		travelPx: 0,
		scaleRatio: 1,
		latencyBandMs: null,
		travelBandPx: null,
		scaleBand: null,
		withinBand: null,
		supportsReverse: !1
	}), d = () => typeof performance < "u" ? performance.now() : Date.now(), f = (e, [t, n]) => e >= t && e <= n;
	function p() {
		let t = e(s.dockControl.value);
		t && (t.setAttribute("data-cta-pending", ""), l.value = !0);
	}
	function m() {
		l.value = !1;
		let t = e(s.dockControl.value);
		t && t.removeAttribute("data-cta-pending");
	}
	function h() {
		u.value = {
			...u.value,
			phase: "handed-off",
			handedOffAtMs: d()
		}, m(), s.onReceived?.();
		let e = d(), t = e - (u.value.startedAtMs ?? e), n = a[u.value.path ?? "fine"], r = _.measurement.value?.durationMs ?? 1920, i = [r * n.latencyFactor[0], r * n.latencyFactor[1]];
		u.value = {
			...u.value,
			phase: "completed",
			completedAtMs: e,
			latencyMs: t,
			latencyBandMs: i,
			travelBandPx: n.travelPx,
			scaleBand: n.scaleRatio,
			withinBand: f(t, i) && f(u.value.travelPx, n.travelPx) && f(u.value.scaleRatio, n.scaleRatio)
		};
	}
	function g() {
		let e = _.measurement.value, t = u.value.path, n = t === "fine" || t === "coarse";
		u.value = {
			...u.value,
			phase: "settled",
			settledAtMs: d(),
			travelPx: n ? e?.travelPx ?? 0 : 0,
			scaleRatio: n && e ? Math.sqrt(Math.abs(e.scaleX * e.scaleY)) : 1
		}, h();
	}
	let _ = t(o, {
		source: "self",
		destination: s.dockControl,
		preset: s.preset ?? "dock",
		respectReducedMotion: s.respectReducedMotion,
		channels: {
			opacity: !0,
			blur: s.blur ?? 4
		},
		onSettled: g
	});
	function v() {
		let t = e(o.value);
		if (!t) return;
		let r = _.playing.value, i = !!e(s.dockControl.value), l = i ? c && n() ? "reduced-motion" : typeof window < "u" && window.matchMedia?.("(pointer: coarse)").matches ? "coarse" : "fine" : "no-target";
		if (u.value = {
			...u.value,
			phase: "receiving",
			path: l,
			run: u.value.run + 1,
			interruptions: u.value.interruptions + Number(r),
			startedAtMs: d(),
			settledAtMs: null,
			handedOffAtMs: null,
			completedAtMs: null,
			latencyMs: null,
			travelPx: 0,
			scaleRatio: 1,
			latencyBandMs: null,
			travelBandPx: a[l].travelPx,
			scaleBand: a[l].scaleRatio,
			withinBand: null
		}, !i) {
			t.style.opacity = "0", g();
			return;
		}
		_.play();
	}
	function y() {
		let t = _.playing.value;
		_.cancel(), _.clear(e(o.value)), u.value = {
			...u.value,
			phase: "reset",
			interruptions: u.value.interruptions + Number(t),
			resets: u.value.resets + 1,
			completedAtMs: null,
			latencyMs: null,
			withinBand: null
		};
	}
	return {
		receive: v,
		reset: y,
		setPending: p,
		clearPending: m,
		pending: r(l),
		playing: _.playing,
		progress: _.progress,
		observables: r(u)
	};
}
//#endregion
export { o as n, a as t };
