import { t as e } from "./DotRing-Blh4Mc3Q.js";
import { Transition as t, computed as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createVNode as o, defineComponent as s, nextTick as c, onScopeDispose as l, openBlock as u, ref as d, renderSlot as f, toDisplayString as p, toRef as m, toValue as h, watch as g, withCtx as _ } from "vue";
//#region src/components/infinite-scroll/composables/useInfiniteScroll.ts
function v(e) {
	let { threshold: t = 200, hasMore: n, isLoading: r, onLoadMore: i } = e, a = d(null), o = null;
	function s() {
		return h(n) && !h(r);
	}
	function u(e) {
		for (let t of e) if (t.isIntersecting && s()) {
			o?.unobserve(t.target), i();
			break;
		}
	}
	function f(n) {
		p();
		let r = `0px 0px ${t}px 0px`;
		o = new IntersectionObserver(u, {
			root: e.scrollContainer?.value ?? null,
			rootMargin: r,
			scrollMargin: r
		}), o.observe(n);
	}
	function p() {
		o &&= (o.disconnect(), null);
	}
	function m() {
		a.value && f(a.value);
	}
	return g(a, (e) => {
		e ? f(e) : p();
	}), g(() => h(r), (e) => {
		!e && a.value && c(() => {
			h(r) || m();
		});
	}), l(p), {
		sentinelRef: a,
		check: m,
		stop: p
	};
}
//#endregion
//#region src/components/infinite-scroll/InfiniteScroll.vue?vue&type=script&setup=true&lang.ts
var y = { key: 0 }, b = {
	key: 0,
	class: "py-4 text-center text-small text-muted-foreground"
}, x = {
	class: "sr-only",
	role: "status",
	"aria-live": "polite",
	"aria-atomic": "true"
}, S = /* @__PURE__ */ s({
	__name: "InfiniteScroll",
	props: {
		hasMore: { type: Boolean },
		isLoading: { type: Boolean },
		threshold: { default: 200 }
	},
	emits: ["load-more"],
	setup(s, { expose: c, emit: l }) {
		let d = s, h = l, { sentinelRef: g } = v({
			threshold: d.threshold,
			hasMore: m(() => d.hasMore),
			isLoading: m(() => d.isLoading),
			onLoadMore: () => h("load-more")
		});
		c({ sentinelRef: g });
		let S = n(() => d.isLoading ? "Loading more items" : d.hasMore ? "" : "All items loaded");
		return (n, c) => (u(), i("div", null, [
			f(n.$slots, "default"),
			a("div", {
				ref_key: "sentinelRef",
				ref: g,
				class: "h-px w-full",
				"aria-hidden": "true"
			}, null, 512),
			o(t, { name: "glass-dot-ring" }, {
				default: _(() => [s.isLoading ? (u(), i("div", y, [f(n.$slots, "loading", {}, () => [o(e, { class: "mx-auto my-4 block text-muted-foreground" })])])) : r("", !0)]),
				_: 3
			}),
			o(t, { name: "fade" }, {
				default: _(() => [!s.isLoading && !s.hasMore ? (u(), i("div", b, [f(n.$slots, "end")])) : r("", !0)]),
				_: 3
			}),
			a("span", x, p(S.value), 1)
		]));
	}
});
//#endregion
export { S as InfiniteScroll, v as useInfiniteScroll };
