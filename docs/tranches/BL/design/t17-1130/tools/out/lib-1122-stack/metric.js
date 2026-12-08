import { t as e } from "./class-names-Cgi7eT1S.js";
import { Fragment as t, computed as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, defineComponent as s, normalizeClass as c, openBlock as l, renderSlot as u, toDisplayString as d, unref as f } from "vue";
import "./components/metric/styles.css";
//#region src/components/metric/coalesce-metric.ts
function p(e, t = "—", n = !1) {
	let r = typeof t == "string" ? {
		placeholder: t,
		loading: n
	} : t, i = r.placeholder ?? "—";
	if (r.loading ?? n) return {
		display: "…",
		empty: !1,
		loading: !0
	};
	if (e == null || typeof e == "string" && e.trim() === "" || typeof e == "number" && !Number.isFinite(e)) return {
		display: i,
		empty: !0,
		loading: !1
	};
	let a = r.signed === !0 && typeof e == "number" && e > 0;
	return {
		display: r.compact && typeof e == "number" ? new Intl.NumberFormat(r.locale, {
			notation: "compact",
			maximumFractionDigits: 1,
			signDisplay: a ? "exceptZero" : "auto"
		}).format(e) : a ? `+${String(e)}` : String(e),
		empty: !1,
		loading: !1
	};
}
function m(e) {
	if (!(typeof e != "number" || !Number.isFinite(e))) return e > 0 ? "up" : e < 0 ? "down" : "flat";
}
//#endregion
//#region src/components/metric/Metric.vue?vue&type=script&setup=true&lang.ts
var h = [
	"data-empty",
	"data-loading",
	"data-posture",
	"data-size",
	"aria-busy"
], g = {
	key: 0,
	class: "metric__label"
}, _ = { class: "metric__reading" }, v = { class: "metric__value" }, y = {
	key: 0,
	class: "metric__unit"
}, b = ["data-polarity"], x = {
	key: 1,
	class: "metric__context"
}, S = /* @__PURE__ */ s({
	name: "Metric",
	__name: "Metric",
	props: {
		label: {},
		context: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		size: { default: "md" },
		posture: { default: "inline" },
		delta: {},
		polarity: {},
		value: {},
		unit: {},
		placeholder: {},
		loading: {
			type: Boolean,
			default: !1
		},
		compact: { type: Boolean },
		locale: {}
	},
	setup(s) {
		let S = s, C = n(() => p(S.value, {
			placeholder: S.placeholder,
			loading: S.loading,
			compact: S.compact,
			locale: S.locale
		})), w = n(() => S.delta == null || S.delta === "" ? void 0 : p(S.delta, {
			placeholder: S.placeholder,
			compact: S.compact,
			locale: S.locale,
			signed: !0
		})), T = n(() => S.polarity ?? m(S.delta));
		return (n, p) => (l(), i("span", {
			class: c(f(e)("metric", n.$props.class)),
			"data-empty": C.value.empty || void 0,
			"data-loading": C.value.loading || void 0,
			"data-posture": s.posture,
			"data-size": s.size,
			"aria-busy": C.value.loading || void 0
		}, [
			n.$slots.label || s.label ? (l(), i("span", g, [u(n.$slots, "label", {}, () => [o(d(s.label), 1)])])) : r("", !0),
			a("span", _, [
				a("span", v, [C.value.loading ? (l(), i(t, { key: 1 }, [o(d(C.value.display), 1)], 64)) : u(n.$slots, "value", {}, () => [o(d(C.value.display), 1)], void 0, 0)]),
				n.$slots.unit || s.unit ? (l(), i("span", y, [u(n.$slots, "unit", {}, () => [o(d(s.unit), 1)])])) : r("", !0),
				w.value ? (l(), i("span", {
					key: 1,
					class: "metric__delta",
					"data-polarity": T.value
				}, [u(n.$slots, "delta", {}, () => [o(d(w.value.display), 1)])], 8, b)) : r("", !0)
			]),
			n.$slots.context || s.context ? (l(), i("span", x, [u(n.$slots, "context", {}, () => [o(d(s.context), 1)])])) : r("", !0)
		], 10, h));
	}
}), C = /* @__PURE__ */ s({
	name: "MetricRow",
	__name: "MetricRow",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		return (t, n) => (l(), i("div", { class: c(f(e)("metric-row", t.$props.class)) }, [u(t.$slots, "default")], 2));
	}
}), w = ["data-density"], T = /* @__PURE__ */ s({
	name: "MetricStack",
	__name: "MetricStack",
	props: {
		density: { default: "default" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		return (n, r) => (l(), i("div", {
			class: c(f(e)("metric-stack", n.$props.class)),
			"data-density": t.density
		}, [u(n.$slots, "default")], 10, w));
	}
});
//#endregion
export { S as Metric, C as MetricRow, T as MetricStack, p as coalesceMetric, m as metricPolarity };
