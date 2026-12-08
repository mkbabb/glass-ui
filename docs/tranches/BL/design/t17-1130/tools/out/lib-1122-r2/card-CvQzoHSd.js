import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./Surface-Dm6woSrB.js";
import { t as n } from "./scrollReader-Brf5cQNo.js";
import { computed as r, createBlock as i, createElementBlock as a, defineComponent as o, mergeProps as s, nextTick as c, normalizeClass as l, normalizeStyle as u, openBlock as d, ref as f, renderSlot as p, resolveDynamicComponent as m, unref as h, watch as g, withCtx as _ } from "vue";
//#endregion
//#region src/components/card/Card.vue
var v = /* @__PURE__ */ o({
	inheritAttrs: !1,
	__name: "Card",
	props: {
		size: { default: "md" },
		shadow: {
			type: Boolean,
			default: !0
		},
		selected: {
			type: Boolean,
			default: void 0
		},
		tier: {},
		surface: {},
		deep: { type: Boolean },
		backdropMode: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		as: {}
	},
	setup(n) {
		let a = n, o = r(() => a.selected !== void 0);
		return (r, c) => (d(), i(t, s(r.$attrs, {
			"data-slot": "card",
			tier: n.tier,
			surface: n.surface,
			deep: n.deep,
			"backdrop-mode": n.backdropMode,
			as: n.as,
			"data-shadow": n.shadow || void 0,
			"data-size": n.size,
			"data-selected": n.selected ? "true" : void 0,
			role: o.value ? "option" : void 0,
			tabindex: o.value ? 0 : void 0,
			"aria-selected": o.value ? n.selected ? "true" : "false" : void 0,
			class: h(e)("card", a.class)
		}), {
			default: _(() => [p(r.$slots, "default")]),
			_: 3
		}, 16, [
			"tier",
			"surface",
			"deep",
			"backdrop-mode",
			"as",
			"data-shadow",
			"data-size",
			"data-selected",
			"role",
			"tabindex",
			"aria-selected",
			"class"
		]));
	}
}), y = [
	"data-condensed",
	"data-shrink-glide",
	"aria-live"
], b = 20, x = 12, S = /* @__PURE__ */ o({
	__name: "CardHeader",
	props: {
		shrink: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let i = t, o = f(null), s = f(!1), m = f(!1), _ = f(0), v = r(() => i.shrink ? o.value?.closest(".card-scroll-host") ?? null : null);
		function S(e) {
			let t = o.value;
			return t ? e.scrollHeight - e.clientHeight > t.getBoundingClientRect().height / 2 + b : !1;
		}
		function C() {
			let e = o.value?.querySelector(":scope > [data-slot=\"card-title\"]")?.getBoundingClientRect();
			return e ? e.top + e.height / 2 : 0;
		}
		async function w(e) {
			let t = C();
			m.value = !1, s.value = e, await c(), _.value = t - C(), m.value = !0;
		}
		function T() {
			let e = v.value;
			m.value = !1, s.value = !!e && e.scrollTop >= b && S(e);
		}
		return g(v, (e, t, r) => {
			T(), e && r(n(e, () => {
				let t = s.value ? e.scrollTop >= x : e.scrollTop >= b && S(e);
				t !== s.value && w(t);
			}).stop);
		}, {
			immediate: !0,
			flush: "post"
		}), (n, r) => (d(), a("div", {
			ref_key: "root",
			ref: o,
			"data-slot": "card-header",
			"data-condensed": t.shrink ? String(s.value) : void 0,
			"data-shrink-glide": m.value || void 0,
			style: u(m.value ? { "--_title-shift": `${_.value}px` } : void 0),
			"aria-live": t.shrink ? "polite" : void 0,
			class: l(h(e)("card-header", t.shrink && "card-header--shrink", i.class))
		}, [p(n.$slots, "default")], 14, y));
	}
}), C = /* @__PURE__ */ o({
	__name: "CardTitle",
	props: {
		as: { default: "h3" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let n = t;
		return (r, a) => (d(), i(m(t.as), {
			"data-slot": "card-title",
			class: l(h(e)("card-title", n.class))
		}, {
			default: _(() => [p(r.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), w = /* @__PURE__ */ o({
	__name: "CardDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (d(), a("p", {
			"data-slot": "card-description",
			class: l(h(e)("card-description", n.class))
		}, [p(t.$slots, "default")], 2));
	}
}), T = /* @__PURE__ */ o({
	__name: "CardContent",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (d(), a("div", {
			"data-slot": "card-content",
			class: l(h(e)("card-content", n.class))
		}, [p(t.$slots, "default")], 2));
	}
}), E = /* @__PURE__ */ o({
	__name: "CardFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (d(), a("div", {
			"data-slot": "card-footer",
			class: l(h(e)("card-footer", n.class))
		}, [p(t.$slots, "default")], 2));
	}
});
//#endregion
export { S as a, C as i, T as n, v as o, w as r, E as t };
