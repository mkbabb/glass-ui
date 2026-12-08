import { getCurrentScope as e, onScopeDispose as t, watch as n } from "vue";
//#region src/composables/dom/useResizeObserver.ts
function r(r, i, a = {}) {
	let o = a.threshold ?? .5, s = a.rafBatch ?? !0, c = a.box, l = null, u = null, d = NaN, f = NaN, p = null, m = null;
	function h() {
		if (p = null, !m) return;
		let e = m;
		m = null, i(e.contentRect, e);
	}
	function g(e) {
		let t = e.contentRect;
		if (!(Math.abs(t.width - d) < o && Math.abs(t.height - f) < o)) {
			if (d = t.width, f = t.height, !s) {
				i(t, e);
				return;
			}
			m = e, p === null && (p = requestAnimationFrame(h));
		}
	}
	function _() {
		l && u && l.unobserve(u), l?.disconnect(), l = null, u = null, d = NaN, f = NaN, p !== null && (cancelAnimationFrame(p), p = null), m = null;
	}
	function v(e) {
		typeof window > "u" || typeof ResizeObserver > "u" || (l = new ResizeObserver((e) => {
			let t = e[e.length - 1];
			t && g(t);
		}), l.observe(e, c ? { box: c } : void 0), u = e);
	}
	let y = n(r, (e) => {
		_(), e && v(e);
	}, {
		immediate: !0,
		flush: "post"
	});
	function b() {
		y(), _();
	}
	return e() && t(b), { stop: b };
}
//#endregion
export { r as t };
