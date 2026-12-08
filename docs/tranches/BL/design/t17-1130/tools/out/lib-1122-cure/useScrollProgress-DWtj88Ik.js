import { t as e } from "./scrollReader-Brf5cQNo.js";
import { onBeforeUnmount as t, onMounted as n, ref as r, unref as i, watch as a } from "vue";
//#region src/composables/motion/scroll/useScrollProgress.ts
function o(e) {
	if (e.scroller !== void 0) return s(e);
	let { offset: o = 0, trackExit: c = !1 } = e, l = r(0), u = 0, d = null, f = !1, p = !1, m = () => i(e.enabled ?? !0);
	function h() {
		let t = i(e.target);
		if (!t) return;
		let n = t.getBoundingClientRect(), r = window.innerHeight + o, a = r - (c ? -n.height : 0);
		if (a === 0) {
			l.value = 0;
			return;
		}
		let s = (r - n.top) / a;
		l.value = Math.max(0, Math.min(1, s));
	}
	function g() {
		!m() || u || (u = requestAnimationFrame(() => {
			u = 0, h();
		}));
	}
	function _() {
		if (!f || p || !m()) return;
		p = !0, h(), window.addEventListener("scroll", g, { passive: !0 }), window.addEventListener("resize", g, { passive: !0 });
		let t = i(e.target);
		t && typeof ResizeObserver < "u" && (d = new ResizeObserver(g), d.observe(t));
	}
	function v() {
		p && (p = !1, window.removeEventListener("scroll", g), window.removeEventListener("resize", g)), u && cancelAnimationFrame(u), u = 0, d?.disconnect(), d = null;
	}
	return n(() => {
		f = !0, _();
	}), a(() => i(e.target), (e, t) => {
		t && d && d.unobserve(t), e && d && d.observe(e), p ? g() : m() && h();
	}), a(() => m(), (e) => {
		e ? _() : v();
	}), t(() => {
		f = !1, v();
	}), l;
}
function s(o) {
	let s = r(0), c = null, l = null, u = null, d = !1, f = () => i(o.enabled ?? !0), p = (e) => {
		let t = e.extent();
		s.value = t > 0 ? Math.max(0, Math.min(1, e.position() / t)) : 0;
	};
	function m() {
		let t = i(o.scroller);
		if (!(!d || c || !t || !f()) && (c = e(t, p), p(c), typeof ResizeObserver < "u")) {
			let e = c, n = new ResizeObserver(() => e.schedule());
			l = n, n.observe(t);
			for (let e of Array.from(t.children)) n.observe(e);
			typeof MutationObserver < "u" && (u = new MutationObserver((t) => {
				for (let e of t) {
					for (let t of Array.from(e.addedNodes)) t.nodeType === 1 && n.observe(t);
					for (let t of Array.from(e.removedNodes)) t.nodeType === 1 && n.unobserve(t);
				}
				e.schedule();
			}), u.observe(t, { childList: !0 }));
		}
	}
	function h() {
		c?.stop(), c = null, l?.disconnect(), l = null, u?.disconnect(), u = null;
	}
	return n(() => {
		d = !0, m();
	}), a(() => [i(o.scroller), f()], () => {
		h(), m();
	}), t(() => {
		d = !1, h();
	}), s;
}
//#endregion
export { o as t };
