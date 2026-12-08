import { t as e } from "./useResizeObserver-Bv3nN46q.js";
import { t } from "./supportsCssTimeline-Di9gzleG.js";
import { computed as n, createElementBlock as r, defineComponent as i, normalizeClass as a, onBeforeUnmount as o, onMounted as s, openBlock as c, ref as l, renderSlot as u, toRef as d, unref as f, watch as p } from "vue";
//#region src/components/fading-scroll/composables/useFadingScroll.ts
var m;
function h() {
	if (m || typeof document > "u") return m ?? "negative";
	let e = document.createElement("div"), t = document.createElement("div");
	return e.dir = "rtl", e.style.cssText = "position:absolute;inset:0 auto auto 0;visibility:hidden;width:4px;height:1px;overflow:scroll", t.style.width = "8px", e.append(t), document.body.append(e), e.scrollLeft > 0 ? m = "positive-descending" : (e.scrollLeft = 1, m = e.scrollLeft === 0 ? "negative" : "positive-ascending"), e.remove(), m;
}
function g(e, t, n, r) {
	let i = r ?? (n === "rtl" ? h() : void 0), a = n === "rtl" ? i === "negative" ? -e : i === "positive-descending" ? t - e : e : e;
	return Math.min(t, Math.max(0, a));
}
function _(n, r = {}) {
	let { axis: i = "x", fadeStart: a = !0, fadeEnd: c = !0 } = r, u = l(!t()), d = 0, p = null;
	function m(e, t) {
		let r = f(n);
		r && (r.style.setProperty("--fade-start", e ? "var(--fade-scroll-width)" : "0px"), r.style.setProperty("--fade-end", t ? "var(--fade-scroll-width)" : "0px"));
	}
	function h() {
		let e = f(n);
		if (!e) return;
		let t = f(i) === "x", r = t ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight, o = t ? g(e.scrollLeft, r, getComputedStyle(e).direction) : Math.min(r, Math.max(0, e.scrollTop)), s = o <= 12, l = o >= r - 12;
		m(f(a) && !s, f(c) && !l);
	}
	function _() {
		d ||= requestAnimationFrame(() => {
			d = 0, h();
		});
	}
	function v() {
		let t = f(n);
		t && (t.addEventListener("scroll", _, { passive: !0 }), p = e(n, h).stop, h());
	}
	function y() {
		f(n)?.removeEventListener("scroll", _), p?.(), p = null, d &&= (cancelAnimationFrame(d), 0);
	}
	return s(() => {
		u.value && v();
	}), o(y), {
		active: u,
		measure: h,
		stop: y
	};
}
//#endregion
//#region src/components/fading-scroll/FadingScroll.vue?vue&type=script&setup=true&lang.ts
var v = [
	"data-fade-axis",
	"data-fade-start",
	"data-fade-end",
	"role",
	"aria-label",
	"aria-labelledby"
], y = /* @__PURE__ */ i({
	__name: "FadingScroll",
	props: {
		axis: { default: "x" },
		fadeStart: {
			type: Boolean,
			default: !0
		},
		fadeEnd: {
			type: Boolean,
			default: !0
		},
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, i = l(null), o = n(() => !!(t.ariaLabel || t.ariaLabelledby));
		return p(() => [
			t.axis,
			t.fadeStart,
			t.fadeEnd
		], _(i, {
			axis: d(t, "axis"),
			fadeStart: d(t, "fadeStart"),
			fadeEnd: d(t, "fadeEnd")
		}).measure), (t, n) => (c(), r("div", {
			ref_key: "rootRef",
			ref: i,
			class: a(["fading-scroll", e.axis === "y" ? "fading-scroll--y" : "fading-scroll--x"]),
			"data-fade-axis": e.axis,
			"data-fade-start": e.fadeStart ? "" : void 0,
			"data-fade-end": e.fadeEnd ? "" : void 0,
			role: o.value ? "region" : void 0,
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			tabindex: "0"
		}, [u(t.$slots, "default")], 10, v));
	}
});
//#endregion
export { _ as n, y as t };
