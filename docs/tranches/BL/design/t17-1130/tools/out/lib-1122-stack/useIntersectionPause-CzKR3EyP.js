import { getCurrentScope as e, onScopeDispose as t, readonly as n, ref as r, toValue as i, watch as a } from "vue";
//#region src/composables/dom/useDocumentVisibility.ts
function o() {
	return typeof document > "u" ? null : document;
}
function s() {
	let n = o(), i = r(!!n?.hidden), a = !1, s = () => {
		a || (a = !0, n?.removeEventListener("visibilitychange", c));
	}, c = () => {
		i.value = !!n?.hidden;
	};
	return n ? (n.addEventListener("visibilitychange", c), e() && t(s), {
		hidden: i,
		dispose: s
	}) : {
		hidden: i,
		dispose: s
	};
}
//#endregion
//#region src/composables/motion/core/useIntersectionPause.ts
function c(o, c, l = {}) {
	let { root: u = null, rootMargin: d = "0px", threshold: f = 0, pauseWhenHidden: p = !0 } = l, m = r(!0), h = r(!0), g = r(!1), _ = !1, v = null, y = null, b = null, x = null, S = null;
	function C() {
		if (_) return;
		let e = !m.value || !h.value;
		g.value = e, y !== e && (y = e, e ? c.pause() : c.resume());
	}
	typeof IntersectionObserver < "u" && (b = new IntersectionObserver((e) => {
		for (let t of e) t.target === v && (m.value = t.isIntersecting || t.intersectionRatio > 0, C());
	}, {
		root: u,
		rootMargin: d,
		threshold: f
	}));
	let w = a(() => i(o), (e, t) => {
		t && b && b.unobserve(t), v = e ?? null, m.value = !0, v && b && b.observe(v), C();
	}, { immediate: !0 });
	if (p) {
		let e = s(), { hidden: t } = e;
		S = e.dispose, h.value = !t.value, x = a(t, (e) => {
			h.value = !e, C();
		}, { flush: "sync" });
	}
	function T() {
		_ || (_ = !0, w(), x?.(), x = null, S?.(), S = null, b?.disconnect(), b = null, v = null);
	}
	return e() && t(T), {
		isIntersecting: n(m),
		isDocumentVisible: n(h),
		isPaused: n(g),
		refresh: C,
		dispose: T
	};
}
//#endregion
export { s as n, c as t };
