import { onBeforeUnmount as e, onMounted as t, ref as n, unref as r, watch as i } from "vue";
//#region src/composables/motion/scroll/useScrollProgress.ts
function a(a) {
	let { offset: o = 0, trackExit: s = !1 } = a, c = n(0), l = 0, u = null, d = !1, f = !1, p = () => r(a.enabled ?? !0);
	function m() {
		let e = r(a.target);
		if (!e) return;
		let t = e.getBoundingClientRect(), n = window.innerHeight + o, i = n - (s ? -t.height : 0);
		if (i === 0) {
			c.value = 0;
			return;
		}
		let l = (n - t.top) / i;
		c.value = Math.max(0, Math.min(1, l));
	}
	function h() {
		!p() || l || (l = requestAnimationFrame(() => {
			l = 0, m();
		}));
	}
	function g() {
		if (!d || f || !p()) return;
		f = !0, m(), window.addEventListener("scroll", h, { passive: !0 }), window.addEventListener("resize", h, { passive: !0 });
		let e = r(a.target);
		e && typeof ResizeObserver < "u" && (u = new ResizeObserver(h), u.observe(e));
	}
	function _() {
		f && (f = !1, window.removeEventListener("scroll", h), window.removeEventListener("resize", h)), l && cancelAnimationFrame(l), l = 0, u?.disconnect(), u = null;
	}
	return t(() => {
		d = !0, g();
	}), i(() => r(a.target), (e, t) => {
		t && u && u.unobserve(t), e && u && u.observe(e), f ? h() : p() && m();
	}), i(() => p(), (e) => {
		e ? g() : _();
	}), e(() => {
		d = !1, _();
	}), c;
}
//#endregion
export { a as t };
