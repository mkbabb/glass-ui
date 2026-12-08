import { t as e } from "./createCanvasLifecycle-1dtyUDf0.js";
import { getCurrentScope as t, onScopeDispose as n, toValue as r } from "vue";
//#region src/composables/glass/canvas2d/useCanvas2D.ts
var i = "200px";
function a(a) {
	let { setup: o, autoStart: s = !0, contextAttrs: c, rootMargin: l = i } = a, u = a.respectReducedMotion ?? !0, d = () => r(a.canvas), f = typeof window < "u", p = a.dprPolicy ?? (() => Math.min(f && window.devicePixelRatio || 1, 2)), m = null, h = null, g = null, _ = !1;
	function v() {
		m && h && h.render(m, f ? performance.now() : 0);
	}
	function y(e) {
		if (!m) return;
		m.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
		let t = g !== null && (!g.running || g.reducedMotion);
		e.changed && t && v();
	}
	function b(e) {
		let t = e.getContext("2d", c);
		if (!t) throw Error("[useCanvas2D] 2D context unavailable");
		return m = t, h = o(m), {
			frame: (e) => {
				m && h && h.render(m, e);
			},
			time: () => f ? performance.now() : 0,
			wallClock: !0,
			shouldContinue: () => !0,
			settling: () => h?.settling?.() ?? !1,
			teardown: () => {
				h?.teardown?.(), m = null, h = null;
			}
		};
	}
	function x() {
		if (g || _) return;
		let t = d();
		t && (g = e({
			canvas: t,
			respectReducedMotion: u,
			buildContext: () => b(t),
			dprPolicy: p,
			composeIntersectionPark: !0,
			intersectionRootMargin: l,
			resize: (e) => y(e)
		}), g.arm());
	}
	function S(e = "manual") {
		g?.suspend(e);
	}
	function C(e = "manual") {
		g?.resume(e);
	}
	function w() {
		g?.wake();
	}
	function T() {
		_ || (_ = !0, g?.dispose(), g = null);
	}
	return s && x(), t() && n(T), {
		arm: x,
		suspend: S,
		resume: C,
		wake: w,
		dispose: T,
		isRunning: () => g?.running ?? !1,
		get ctx() {
			return m;
		},
		get reducedMotion() {
			return g?.reducedMotion ?? !1;
		}
	};
}
//#endregion
export { a as t };
