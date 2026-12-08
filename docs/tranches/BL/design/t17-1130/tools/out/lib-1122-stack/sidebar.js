import { t as e } from "./scrollReader-Brf5cQNo.js";
import { computed as t, nextTick as n, onMounted as r, onScopeDispose as i, onUnmounted as a, reactive as o, ref as s, toValue as c, watch as l } from "vue";
//#region src/composables/sidebar/useScrollTracker.ts
function u(i, o, u) {
	let d = u?.getChildren ?? ((e) => e.children), f = u?.rootMargin ?? "-20% 0px -60% 0px", p = u?.threshold ?? 0, m = s(null), h = /* @__PURE__ */ new Map(), g = null, _ = /* @__PURE__ */ new Set(), v = !1, y = !1;
	function b() {
		v = !0;
	}
	function x() {
		v = !1;
	}
	let S = t(() => m.value ? c(o).get(m.value)?.rootId ?? null : null);
	function C(e) {
		for (let t of e) {
			let e = d(t);
			if (e) {
				let t = C(e);
				if (t) return t;
			}
			if (h.get(t.id)) return t.id;
		}
		return null;
	}
	function w() {
		let e = O();
		if (e) {
			m.value = e;
			return;
		}
		let t = C(c(i));
		t && (m.value = t);
	}
	let T = null;
	function E() {
		if (T) return T;
		let e = [];
		function t(n) {
			for (let r of n) {
				e.push(r.id);
				let n = d(r);
				n && t(n);
			}
		}
		return t(c(i)), T = e, e;
	}
	function D() {
		T = null;
	}
	function O() {
		let e = u?.scrollContainer?.value, t = e ? e.scrollTop : Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop), n = e ? Math.max(0, e.scrollHeight - e.clientHeight) : Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
		if (n <= 0 || t < n - 1) return null;
		let r = E();
		for (let e = r.length - 1; e >= 0; --e) if (document.getElementById(r[e])?.isConnected) return r[e];
		return null;
	}
	function k() {
		let e = O();
		if (e) return e;
		let t = u?.scrollContainer?.value, n = parseFloat(f.split(" ")[0]) / 100, r = t ? t.clientHeight : window.innerHeight, i = Math.abs(n) * r, a = t ? t.getBoundingClientRect().top : 0, o = null, s = Infinity, c = null, l = Infinity;
		for (let e of E()) {
			let t = document.getElementById(e);
			if (!t?.isConnected) continue;
			let n = t.getBoundingClientRect().top - a - i;
			n <= 0 && Math.abs(n) < s && (s = Math.abs(n), o = e), n > 0 && n < l && (l = n, c = e);
		}
		return o ?? c;
	}
	function A() {
		if (v) return;
		let e = k();
		e && e !== m.value && (h.clear(), h.set(e, !0), m.value = e);
	}
	function j(e, t) {
		if (!(!y || g !== t)) for (let n of e) {
			if (!_.has(n.id)) {
				let e = document.getElementById(n.id);
				e?.isConnected && (t.observe(e), _.add(n.id));
			}
			let e = d(n);
			e && j(e, t);
		}
	}
	function M() {
		g?.disconnect(), _.clear(), h.clear(), D();
		let e = u?.scrollContainer?.value, t = new IntersectionObserver((e) => {
			if (!(!y || g !== t || v)) {
				for (let t of e) !t.target.isConnected || !_.has(t.target.id) || h.set(t.target.id, t.isIntersecting);
				w();
			}
		}, {
			root: e ?? void 0,
			rootMargin: f,
			threshold: p
		});
		g = t, n(() => {
			if (!y || g !== t) return;
			D(), j(c(i), t);
			let e = c(i), n = new Set(E());
			(!m.value || !n.has(m.value)) && (m.value = e[0]?.id ?? null);
		});
	}
	l(() => c(i), () => {
		y && M();
	});
	let N = null;
	r(() => {
		y = !0, M(), N = e(u?.scrollContainer?.value ?? null, () => A());
	}), a(() => {
		y = !1, g?.disconnect(), g = null, _.clear(), h.clear(), D(), N?.stop(), N = null;
	});
	function P() {
		h.clear();
		let e = k();
		e && (h.set(e, !0), m.value = e);
	}
	return {
		activeId: m,
		activeRootId: S,
		forceRecalculate: P,
		lockTracking: b,
		unlockTracking: x
	};
}
//#endregion
//#region src/composables/sidebar/useSidebarFollow.ts
function d(e) {
	let t = e.damping ?? .22, i = 0, o = 0, s = null, c = null, u = null, d = !1, f = 0;
	function p() {
		d = !0, u = null, i &&= (cancelAnimationFrame(i), 0), o &&= (cancelAnimationFrame(o), 0);
	}
	function m(e) {
		return typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&");
	}
	function h() {
		let t = e.sidebarEl.value, n = e.activeId.value ?? e.activeRootId?.value ?? null;
		return !t || !n ? null : t.querySelector(`[data-toc-id="${m(n)}"]`);
	}
	function g(e, t) {
		let n = e.clientHeight, r = t.offsetTop + t.offsetHeight / 2, i = Math.max(0, e.scrollHeight - n), a = n * .18, o = e.scrollTop + n / 2;
		return Math.abs(r - o) <= a ? e.scrollTop : Math.max(0, Math.min(i, r - n / 2));
	}
	function _(e) {
		f += 1;
		try {
			e();
		} finally {
			requestAnimationFrame(() => {
				f = Math.max(0, f - 1);
			});
		}
	}
	function v() {
		if (i = 0, d) return;
		let n = e.sidebarEl.value, r = u;
		if (!n || r == null) return;
		let a = r - n.scrollTop;
		if (Math.abs(a) < 1) {
			_(() => {
				n.scrollTop = r;
			}), u = null;
			return;
		}
		_(() => {
			n.scrollTop += a * t;
		}), i = requestAnimationFrame(v);
	}
	function y(t = !1) {
		if (!t && d) return;
		let n = e.sidebarEl.value, r = h();
		if (!(!n || !r)) {
			if (u = g(n, r), t) {
				i &&= (cancelAnimationFrame(i), 0), _(() => {
					n.scrollTop = u;
				}), u = null;
				return;
			}
			i ||= requestAnimationFrame(v);
		}
	}
	function b() {
		d && (d = !1, u = null), !o && (o = requestAnimationFrame(() => {
			o = 0, y();
		}));
	}
	function x() {
		p();
	}
	function S() {
		p();
	}
	function C(e) {
		e.target?.closest("[data-toc-id], [data-sidebar-follow-exempt]") || p();
	}
	function w(e) {
		(e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "PageUp" || e.key === "PageDown" || e.key === "Home" || e.key === "End" || e.key === " ") && p();
	}
	function T() {
		f > 0 || p();
	}
	function E(e) {
		c !== e && (c?.removeEventListener("wheel", x), c?.removeEventListener("scroll", T), c?.removeEventListener("touchstart", S), c?.removeEventListener("pointerdown", C), c?.removeEventListener("keydown", w), c = e, c?.addEventListener("wheel", x, { passive: !0 }), c?.addEventListener("scroll", T, { passive: !0 }), c?.addEventListener("touchstart", S, { passive: !0 }), c?.addEventListener("pointerdown", C, { passive: !0 }), c?.addEventListener("keydown", w));
	}
	function D(e) {
		s !== e && (s?.removeEventListener("scroll", b), s = e, s?.addEventListener("scroll", b, { passive: !0 }));
	}
	return r(() => {
		D(e.scrollSource?.value ?? null), E(e.sidebarEl.value ?? null), n(() => y(!0)), window.addEventListener("resize", b);
	}), l([e.activeId, e.activeRootId ?? { value: null }], () => {
		n(() => y());
	}, { flush: "post" }), l(e.sidebarEl, (e) => {
		E(e);
	}, { immediate: !0 }), l(() => e.scrollSource?.value ?? null, (e) => {
		D(e);
	}, { immediate: !0 }), a(() => {
		i && cancelAnimationFrame(i), o && cancelAnimationFrame(o), s?.removeEventListener("scroll", b), c?.removeEventListener("wheel", x), c?.removeEventListener("scroll", T), c?.removeEventListener("touchstart", S), c?.removeEventListener("pointerdown", C), c?.removeEventListener("keydown", w), window.removeEventListener("resize", b);
	}), { queueSidebarFollow: y };
}
//#endregion
//#region src/composables/sidebar/useTreeIndex.ts
function f(e, t) {
	let n = t?.getChildren ?? ((e) => e.children), r = /* @__PURE__ */ new Map();
	function i(t, a, o, s, c) {
		for (let l of t) {
			let t = a === 0 ? e.indexOf(l) : c, u = a === 0 ? l.id : s;
			r.set(l.id, {
				node: l,
				depth: a,
				rootId: u,
				parentId: o,
				rootIndex: t
			});
			let d = n(l);
			d && i(d, a + 1, l.id, u, t);
		}
	}
	i(e, 0, null, "", 0);
	function a(e, t) {
		return e === t;
	}
	function o(e, t) {
		if (!t) return !1;
		let n = r.get(t);
		return n ? e === t || e === n.parentId ? !0 : r.get(e) ? s(t, e) : !1 : !1;
	}
	function s(e, t) {
		let i = r.get(t);
		if (!i) return !1;
		let a = n(i.node);
		if (!a) return !1;
		for (let t of a) if (t.id === e || s(e, t.id)) return !0;
		return !1;
	}
	return {
		index: r,
		isActive: a,
		isInActiveChain: o,
		isDescendant: s
	};
}
function p(e) {
	return f(e).index;
}
function m(e, t) {
	return e === t;
}
function h(e, t, n, r) {
	if (!t) return !1;
	let i = n.get(t);
	return i ? e === t || e === i.parentId ? !0 : n.get(e) ? g(t, e, n) : !1 : !1;
}
function g(e, t, n) {
	let r = n.get(t);
	if (!r) return !1;
	let i = r.node.children;
	if (!i) return !1;
	for (let t of i) if (t.id === e || g(e, t.id, n)) return !0;
	return !1;
}
//#endregion
//#region src/composables/sidebar/useSidebarState.ts
function _(e) {
	let { index: n, isActive: r, isInActiveChain: i } = f(e.sections, { getChildren: e.getChildren }), a = o(/* @__PURE__ */ new Set()), s = o(/* @__PURE__ */ new Set());
	function l(t) {
		return s.has(t) ? !1 : a.has(t) ? !0 : c(e.activeRootId) === t;
	}
	function u(e) {
		l(e) ? (a.delete(e), s.add(e)) : (s.delete(e), a.add(e));
	}
	function d(t) {
		e.scrollTo(t);
	}
	function p(t) {
		return r(t, c(e.activeId));
	}
	function m(t) {
		return i(t, c(e.activeId));
	}
	let h = t(() => c(e.activeId)), g = t(() => c(e.activeRootId));
	return {
		sections: e.sections,
		activeId: h,
		activeRootId: g,
		treeIndex: n,
		isExpanded: l,
		toggleSection: u,
		navigateTo: d,
		scrollToTop: e.scrollToTop,
		isActive: p,
		isInActiveChain: m
	};
}
//#endregion
//#region src/composables/sidebar/useScrollTo.ts
function v(e) {
	let { scrollContainer: t, totalCount: r, visibleCount: a } = e, o = e.scrollOffset ?? 16, s = e.maxAttempts ?? 60, c = e.treeIndex, l = null;
	function u() {
		l !== null && (cancelAnimationFrame(l), l = null);
	}
	i(u);
	function d(e) {
		if (c) {
			let t = c.get(e);
			if (t) {
				let e = t.rootIndex + 2;
				a.value = Math.max(a.value, Math.min(e, r));
				return;
			}
		}
		a.value = r;
	}
	function f(e) {
		d(e), u();
		let r = 0, i = -1;
		function a() {
			l = null;
			let n = document.getElementById(e), c = t.value;
			if (!n || !c) {
				r++ < s && (l = requestAnimationFrame(a));
				return;
			}
			let u = c.getBoundingClientRect(), d = n.getBoundingClientRect().top - u.top + c.scrollTop;
			if (Math.abs(d - i) < 1 && r > 2) {
				c.scrollTo({
					top: Math.max(0, d - o),
					behavior: "smooth"
				});
				return;
			}
			i = d, r++, r < s && (l = requestAnimationFrame(a));
		}
		n(() => {
			l = requestAnimationFrame(a);
		});
	}
	return {
		scrollTo: f,
		cancel: u
	};
}
//#endregion
//#region src/composables/sidebar/useClickDelegate.ts
function y(e) {
	let t = e.selector ?? "[data-scroll-target]", n = e.attribute ?? "data-scroll-target";
	function i(r) {
		let i = r.target.closest(t);
		if (!i) return;
		r.preventDefault();
		let a = i.getAttribute(n);
		if (!a) return;
		let o = e.resolve(a);
		o && e.scrollTo(o);
	}
	return r(() => {
		let t = e.container.value;
		t && t.addEventListener("click", i);
	}), a(() => {
		let t = e.container.value;
		t && t.removeEventListener("click", i);
	}), { handleClick: i };
}
//#endregion
//#region src/composables/sidebar/useLazyLoader.ts
function b(e, t) {
	let i = t?.batchSize ?? 2, o = t?.rootMargin ?? "0px 0px 600px 0px", c = s(Math.min(i, e)), u = s(null), d = null, f = 0;
	function p() {
		c.value < e && (c.value = Math.min(c.value + i, e));
	}
	function m() {
		f || c.value >= e || (f = requestAnimationFrame(() => {
			if (f = 0, !u.value || c.value >= e) return;
			let n = t?.scrollContainer?.value, r = n ? n.getBoundingClientRect().bottom : window.innerHeight;
			u.value.getBoundingClientRect().top < r && p();
		}));
	}
	return r(() => {
		let e = t?.scrollContainer?.value;
		d = new IntersectionObserver((e) => {
			for (let t of e) t.isIntersecting && p();
		}, {
			root: e ?? void 0,
			rootMargin: o
		}), n(() => {
			u.value && d.observe(u.value);
		}), (e ?? document).addEventListener("scroll", m, { passive: !0 });
	}), a(() => {
		d?.disconnect(), f && cancelAnimationFrame(f), (t?.scrollContainer?.value ?? document).removeEventListener("scroll", m);
	}), l(c, () => {
		d && (d.disconnect(), n(() => {
			u.value && d.observe(u.value);
		}));
	}), {
		visibleCount: c,
		loadSentinel: u
	};
}
//#endregion
export { p as buildTreeIndex, m as isActive, h as isInActiveChain, y as useClickDelegate, b as useLazyLoader, v as useScrollTo, u as useScrollTracker, d as useSidebarFollow, _ as useSidebarState, f as useTreeIndex };
