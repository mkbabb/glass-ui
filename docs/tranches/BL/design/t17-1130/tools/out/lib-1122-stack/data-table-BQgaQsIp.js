import "./data-table.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { t as n } from "./motionTempo-BKtIIfEW.js";
import { r, t as i } from "./exitClock-CuEbxsmP.js";
import { n as a } from "./springPresets-Cbe0Voqg.js";
import { t as o } from "./useReducedMotion-vCXA_vyM.js";
import { t as s } from "./useResizeObserver-Bv3nN46q.js";
import { t as c } from "./useIntersectionPause-CzKR3EyP.js";
import { t as l } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as u } from "./focus-CIrBO1E0.js";
import { Fragment as d, computed as f, createBlock as p, createCommentVNode as m, createElementBlock as h, createElementVNode as g, createTextVNode as _, createVNode as v, defineComponent as y, effectScope as b, h as ee, isRef as x, mergeProps as S, nextTick as te, normalizeClass as C, normalizeStyle as w, onBeforeUnmount as ne, onBeforeUpdate as T, onMounted as E, onScopeDispose as D, onUpdated as O, openBlock as k, ref as A, renderList as j, renderSlot as M, resolveDynamicComponent as N, shallowRef as P, toDisplayString as F, toValue as I, unref as L, useAttrs as re, useId as R, useSlots as ie, useTemplateRef as z, watch as B, withCtx as V, withModifiers as ae } from "vue";
import { RAFPlayback as oe, SpringProgress as se } from "@mkbabb/keyframes.js";
//#endregion
//#region src/components/table/TableBody.vue
var ce = /* @__PURE__ */ y({
	__name: "TableBody",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("tbody", { class: C(L(e)("[&_tr:last-child]:border-0", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), H = /* @__PURE__ */ y({
	__name: "TableCell",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("td", { class: C(L(e)("table-cell align-middle [&:has([role=checkbox])]:pr-0", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), le = /* @__PURE__ */ y({
	__name: "TableHead",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("th", { class: C(L(e)("table-head text-left data-[align=center]:text-center data-[align=right]:text-right align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), ue = /* @__PURE__ */ y({
	__name: "TableHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("thead", { class: C(L(e)("[&_tr]:border-b [&_tr]:border-border", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), U = /* @__PURE__ */ y({
	__name: "TableRow",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("tr", { class: C(L(e)("border-b border-border", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), de = /* @__PURE__ */ y({
	__name: "TableCaption",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (k(), h("caption", { class: C(L(e)("mt-4 text-small text-muted-foreground", n.class)) }, [M(t.$slots, "default")], 2));
	}
}), W = { class: "flex items-center justify-center py-10" }, fe = /* @__PURE__ */ y({
	__name: "TableEmpty",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		colspan: { default: 1 }
	},
	setup(t) {
		let n = t, r = f(() => {
			let { class: e, ...t } = n;
			return t;
		});
		return (t, i) => (k(), p(U, null, {
			default: V(() => [v(H, S({ class: L(e)("p-4 whitespace-nowrap align-middle text-small text-foreground", n.class) }, r.value), {
				default: V(() => [g("div", W, [M(t.$slots, "default")])]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), pe = ["data-shimmer", "data-offscreen"], G = /*#__PURE__*/ l(/* @__PURE__ */ y({
	inheritAttrs: !1,
	__name: "Skeleton",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		shimmer: { type: Boolean }
	},
	setup(n) {
		let r = n, i = re(), a = f(() => Object.fromEntries(Object.entries(t(i)).filter(([e]) => e !== "role" && !e.startsWith("aria-")))), o = z("el"), s = A(!1);
		return B(() => r.shimmer, (e, t, n) => {
			if (!e) return;
			let r = b();
			r.run(() => c(o, {
				pause: () => s.value = !0,
				resume: () => s.value = !1
			})), n(() => {
				r.stop(), s.value = !1;
			});
		}, { immediate: !0 }), (t, i) => (k(), h("div", S({
			ref_key: "el",
			ref: o
		}, a.value, {
			"data-slot": "skeleton",
			"aria-hidden": "true",
			"data-shimmer": n.shimmer || void 0,
			"data-offscreen": n.shimmer && s.value || void 0,
			class: L(e)("skeleton", r.class)
		}), null, 16, pe));
	}
}), [["__scopeId", "data-v-5e54f919"]]);
//#endregion
//#region src/components/data-table/composables/useDataTableRowIdentity.ts
function me(e, t) {
	return t.split(".").reduce((e, t) => {
		if (!(typeof e != "object" || !e)) return e[t];
	}, e);
}
function he(e) {
	return x(e) ? e.value : e;
}
function ge(e) {
	return [
		"string",
		"number",
		"symbol"
	].includes(typeof e);
}
function _e(e) {
	return { rowEntries: f(() => {
		let t = /* @__PURE__ */ new Set(), n = he(e.getRowId);
		return I(e.rows).map((r, i) => {
			let a = n ? n(r) : me(r, I(e.rowKey));
			if (!ge(a)) throw TypeError(`[DataTable] Row ${i} has no stable identity.`);
			if (t.has(a)) throw TypeError(`[DataTable] Duplicate row identity ${String(a)}.`);
			return t.add(a), {
				row: r,
				key: a
			};
		});
	}) };
}
//#endregion
//#region src/components/data-table/composables/useDataTableResponsive.ts
function ve(e) {
	let { columns: t, responsive: n, cardBreakpoint: r, containerWidth: i } = e, a = (e) => I(n) && e > 0 && e < I(r);
	return {
		isCard: f(() => a(I(i))),
		cardAt: a,
		headerColumn: f(() => I(t)[0]),
		bodyColumns: f(() => I(t).slice(1))
	};
}
//#endregion
//#region src/components/data-table/composables/useDataTableFit.ts
var K = (e, t) => (t === "border" ? e.borderBoxSize : e.contentBoxSize)?.[0]?.inlineSize ?? e.contentRect.width, ye = [
	"padding-inline-start",
	"padding-inline-end",
	"border-inline-start-width",
	"border-inline-end-width"
];
function q(e, t) {
	if (!(e instanceof HTMLElement)) return null;
	let n = e.getBoundingClientRect().width, r = e.style.cssText;
	for (let t of ye) e.style.removeProperty(t);
	let i = getComputedStyle(e), a = (e) => parseFloat(e) || 0, o = {
		start: a(i.paddingInlineStart),
		end: a(i.paddingInlineEnd),
		borderStart: a(i.borderInlineStartWidth),
		borderEnd: a(i.borderInlineEndWidth)
	};
	e.style.cssText = r;
	let s = o.start + o.end + o.borderStart + o.borderEnd;
	return {
		...o,
		content: Math.max(n, t) - s
	};
}
function be(e) {
	let t = P(0), s = P(0), c = P(/* @__PURE__ */ new Map()), l = null, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	function p(n) {
		let r = I(e.columns), i = c.value, a = new Set(R.value.map((e) => e.key)), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), f = null;
		for (let e of n) {
			let n = e.target, c = n.dataset.column;
			if (c !== void 0) {
				f ??= new Map(i);
				let t = K(e, "border"), n = r.find((e) => e.key === c)?.width, s = i.get(c);
				g.value !== null && s !== void 0 && a.has(c) && u.get(c) !== n && Math.abs(t - s) > .5 && o.set(c, s), u.set(c, n), f.set(c, t), l.add(c);
			} else n.dataset.actions === void 0 ? t.value = K(e, "content") : s.value = K(e, "border");
		}
		d = o, f && (c.value = f), o.size && re(o), d = /* @__PURE__ */ new Map();
		let p = !1;
		for (let [e, t] of Array.from(_)) !ne(t) || !l.has(e) || o.has(e) || (O(e), p = !0);
		p && w();
	}
	function m() {
		l?.disconnect(), l = null;
	}
	B([
		() => I(e.enabled),
		e.ruler,
		() => I(e.columns).map((e) => `${e.key}\u0000${e.width ?? ""}`).join("")
	], ([e, t]) => {
		if (m(), !(!e || !t || typeof ResizeObserver > "u")) {
			l = new ResizeObserver(p), l.observe(t);
			for (let e of Array.from(t.children)) l.observe(e, { box: "border-box" });
		}
	}, {
		flush: "post",
		immediate: !0
	});
	let h = f(() => {
		let n = I(e.columns);
		if (!I(e.enabled) || t.value <= 0) return null;
		let r = s.value, i = 0;
		for (let e of n) {
			let n = c.value.get(e.key);
			if (n === void 0) return null;
			if (i > 0 && r + n > t.value + .5) break;
			r += n, i += 1;
		}
		return Math.max(Math.min(1, n.length), i);
	}), g = P(null), _ = /* @__PURE__ */ new Map(), v = P(/* @__PURE__ */ new Map()), y = new oe(), b = 0, ee = (e, t, n) => e.querySelectorAll(`:scope > table > ${n === "head" ? "thead" : "tbody"} > tr > [data-fold="${t}"]`), x = /* @__PURE__ */ new Map();
	function S(e, t, n) {
		let r = `${n.size}px`;
		if (e.from !== void 0) return {
			"inline-size": r,
			"min-inline-size": "0px",
			"max-inline-size": r
		};
		let i = e.insets?.[t], a = (e) => `${(e ?? 0) * n.r}px`;
		return {
			"inline-size": r,
			"min-inline-size": "0px",
			"max-inline-size": r,
			"padding-inline-start": a(i?.start),
			"padding-inline-end": a(i?.end),
			"border-inline-start-width": a(i?.borderStart),
			"border-inline-end-width": a(i?.borderEnd),
			opacity: String(n.o)
		};
	}
	function C(e, t, n) {
		x.set(t.slot, n);
		for (let r of ["head", "body"]) {
			let i = Object.entries(S(t, r, n));
			for (let n of Array.from(ee(e, t.slot, r))) for (let [e, t] of i) n.style.setProperty(e, t);
		}
	}
	let w = () => {
		v.value = new Map(_), I(e.viewport)?.toggleAttribute("data-folding", _.size > 0);
	}, ne = (e) => e.from !== void 0 && !e.spring && !e.clock;
	function T() {
		let e = new Set(Array.from(_.values(), (e) => e.slot)), t = 0;
		for (; e.has(t);) t += 1;
		return t;
	}
	function E() {
		let n = I(e.viewport);
		if (!n) return;
		let r = I(e.columns), i = g.value ?? r.length, a = s.value;
		r.forEach((e, r) => {
			let o = c.value.get(e.key) ?? 0, s = _.get(e.key);
			if (!s) {
				r < i && (a += o);
				return;
			}
			let l = Math.min(1, Math.max(0, s.k));
			if (s.from !== void 0) {
				let e = s.from + (o - s.from) * l;
				a += e, C(n, s, {
					size: e,
					r: 1,
					o: 1
				});
				return;
			}
			let u = s.basis ?? o, d = Math.max(0, Math.min(u * l, t.value - a));
			a += d, C(n, s, {
				size: d,
				r: u > 0 ? d / u : 0,
				o: l
			});
		});
	}
	function O(e) {
		let t = _.get(e);
		t && (_.delete(e), x.delete(t.slot));
	}
	function k() {
		y.stop();
		for (let e of Array.from(_.keys())) O(e);
		w();
	}
	function A() {
		E(), !(y.running || _.size === 0) && (b = performance.now(), y.loop((e) => {
			let t = Array.from(_).filter(([, e]) => e.ended);
			if (t.length) {
				for (let [e] of t) O(e);
				w();
			}
			let n = i(e, b);
			b = Math.max(e, b);
			for (let e of _.values()) if (e.spring) e.k = e.spring.tickDt(n), e.ended = e.spring.settled;
			else if (e.clock) {
				let t = e.clock;
				t.elapsed += n;
				let r = Math.min(1, t.elapsed / t.ms);
				e.k = t.from + (e.to - t.from) * t.ease(r), e.ended = r >= 1;
			}
			return E(), _.size > 0;
		}));
	}
	function j(t) {
		let n = I(e.viewport);
		return {
			head: n?.querySelector(":scope > table > thead > tr")?.children[t],
			body: n?.querySelector(":scope > table > tbody > tr")?.children[t]
		};
	}
	function M(e, t, n) {
		let r = j(t);
		return {
			head: q(r.head, n),
			body: q(r.body, n)
		};
	}
	function N(e) {
		let t = a("dock");
		return new se({
			response: t.response * n(),
			dampingFraction: t.dampingFraction,
			initial: e,
			initialVelocity: 0,
			settleThreshold: .001,
			velocitySettleThreshold: .001,
			respectReducedMotion: !1
		});
	}
	function F(t, n, i) {
		let a = I(e.columns), s = o(), l = s ? r(I(e.ruler)) : null;
		if (s && !l) return;
		let u = Math.min(t, n), f = Math.min(Math.max(t, n), a.length), p = +(n > t);
		for (let e = u; e < f; e++) {
			let t = a[e], n = _.get(t.key);
			if (n?.from !== void 0) {
				let e = d.get(t.key) ?? c.value.get(t.key) ?? 0, r = n.from + (e - n.from) * n.k;
				O(t.key), n = void 0, d = new Map(d).set(t.key, r);
			}
			if (!n) {
				let e = i.indexOf(t);
				if (p === 0 && e < 0) continue;
				let r = p === 0 ? d.get(t.key) : void 0;
				n = {
					slot: T(),
					to: p,
					k: 1 - p,
					spring: null,
					clock: null,
					insets: p === 0 ? M(t, e, r ?? c.value.get(t.key) ?? 0) : null,
					basis: r
				}, _.set(t.key, n);
			}
			n.to = p, n.ended = !1, l ? (n.spring = null, n.clock = {
				...l,
				from: n.k,
				elapsed: 0
			}) : (n.clock = null, n.spring ??= N(n.k), n.spring.target = p);
		}
		w(), A(), p === 1 && te(L);
	}
	function L() {
		let e = !1;
		R.value.forEach((t, n) => {
			let r = _.get(t.key);
			!r || r.insets || r.from !== void 0 || (r.insets = M(t, n, c.value.get(t.key) ?? 0), e = !0);
		}), e && w();
	}
	function re(t) {
		let n = o(), i = n ? r(I(e.ruler)) : null;
		if (!(n && !i)) {
			for (let [e, n] of t) {
				let t = _.get(e);
				if (t && t.from === void 0) continue;
				let r = t?.from === void 0 ? n : t.from + (n - t.from) * t.k, a = t ?? {
					slot: T(),
					to: 1,
					k: 0,
					spring: null,
					clock: null,
					insets: null
				};
				a.from = r, a.k = 0, a.to = 1, a.ended = !1, i ? (a.spring = null, a.clock = {
					...i,
					from: 0,
					elapsed: 0
				}) : (a.clock = null, a.spring = N(0), a.spring.target = 1), _.set(e, a);
			}
			w(), A();
		}
	}
	B(h, (t) => {
		if (!I(e.enabled)) {
			g.value = null, k();
			return;
		}
		if (t === null) return;
		let n = g.value, r = R.value;
		g.value = t, n !== null && n !== t && F(n, t, r);
	}, { flush: "sync" }), B(() => I(e.columns).map((e) => `${e.key}\u0000${e.width ?? ""}`).join(""), () => {
		if (g.value === null || !I(e.enabled)) return;
		let t = new Set(R.value.map((e) => e.key)), n = !1;
		for (let r of I(e.columns)) {
			let e = c.value.get(r.key);
			if (e === void 0 || !t.has(r.key) || u.get(r.key) === r.width) continue;
			let i = _.get(r.key);
			if (i && i.from === void 0) continue;
			let a = i?.from === void 0 ? e : i.from + (e - i.from) * i.k;
			_.set(r.key, {
				slot: i?.slot ?? T(),
				to: 1,
				k: 0,
				spring: null,
				clock: null,
				insets: null,
				from: a
			}), n = !0;
		}
		n && (w(), E());
	}, { flush: "pre" }), B(() => I(e.columns).map((e) => e.key), (e) => {
		let t = new Set(e), n = Array.from(_.keys()).filter((e) => !t.has(e));
		if (n.length !== 0) {
			for (let e of n) O(e);
			w();
		}
	}), D(() => {
		m(), y.stop();
	});
	let R = f(() => {
		let t = I(e.columns), n = g.value ?? t.length;
		return t.filter((e, t) => t < n || v.value.has(e.key));
	});
	function ie(e, t) {
		let n = v.value.get(e.key);
		if (!n) return;
		let r = c.value.get(e.key) ?? 0, i = Math.min(1, Math.max(0, n.k));
		return S(n, t, x.get(n.slot) ?? (n.from === void 0 ? {
			size: (n.basis ?? r) * i,
			r: i,
			o: i
		} : {
			size: n.from + (r - n.from) * i,
			r: 1,
			o: 1
		}));
	}
	function z(e, t) {
		let n = v.value.get(e.key);
		if (!(!n || n.from !== void 0)) return `${n.insets?.[t]?.content ?? n.basis ?? c.value.get(e.key) ?? 0}px`;
	}
	function V(e) {
		return v.value.get(e.key)?.slot;
	}
	return {
		shown: R,
		folded: f(() => {
			let t = I(e.columns);
			return g.value === null ? [] : t.slice(g.value);
		}),
		foldStyle: ie,
		foldContent: z,
		foldSlot: V
	};
}
//#endregion
//#region src/components/data-table/DataTable.vue?vue&type=script&setup=true&lang.ts
var xe = [
	"data-state",
	"data-fit",
	"aria-busy"
], Se = [
	"role",
	"aria-label",
	"aria-labelledby",
	"aria-colcount",
	"aria-rowcount"
], Ce = {
	key: 0,
	class: "data-table-state glass-quiet",
	role: "alert"
}, we = {
	role: "rowgroup",
	class: "sr-only"
}, Te = ["aria-rowindex"], Ee = ["aria-sort"], De = {
	key: 0,
	role: "columnheader"
}, Oe = {
	role: "rowgroup",
	class: "data-table-card-list"
}, ke = ["role"], Ae = {
	key: 0,
	class: "data-table-card-fields"
}, je = ["role"], Me = {
	class: "data-table-card-label",
	"aria-hidden": "true"
}, Ne = ["data-align"], Pe = ["role"], Fe = {
	key: 3,
	class: "data-table-state glass-quiet"
}, Ie = [
	"role",
	"aria-label",
	"aria-colcount",
	"aria-rowcount"
], Le = ["onClick"], Re = { "aria-hidden": "true" }, ze = { role: "alert" }, Be = ["data-column"], Ve = {
	key: 0,
	class: "data-table-actions-cell",
	"data-actions": ""
}, J = /* @__PURE__ */ y({
	__name: "DataTable",
	props: {
		columns: {},
		rows: {},
		status: { default: "ready" },
		filtered: {
			type: Boolean,
			default: !1
		},
		rowKey: { default: "_id" },
		getRowId: {},
		role: {},
		ariaLabel: {},
		ariaColCount: {},
		ariaRowCount: {},
		getRowAttrs: {},
		getRowIndex: {},
		rowRef: {},
		tabbableRowId: {},
		sort: {},
		selectable: {
			type: Boolean,
			default: !1
		},
		selectedRowId: {},
		viewportRef: {},
		responsive: {
			type: Boolean,
			default: !1
		},
		cardBreakpoint: { default: 640 },
		fit: {
			type: Boolean,
			default: !1
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"update:sort",
		"update:selectedRowId",
		"update:tabbableRowId",
		"select",
		"fold"
	],
	setup(t, { emit: n }) {
		let r = t, i = n, a = ie(), o = f(() => !!a["row-actions"]), c = f(() => !!a.caption), l = `${R()}-caption`, y = f(() => r.role ?? (r.selectable || r.tabbableRowId !== void 0 ? "grid" : void 0)), b = f(() => r.status === "error" ? "error" : r.status === "loading" && r.rows.length === 0 ? "loading" : r.rows.length === 0 ? r.filtered ? "filtered-empty" : "empty" : r.status), x = A(null), D = A(0), P = NaN;
		s(x, (e) => {
			Math.abs(e.width - P) < 1 || (P = NaN, D.value = e.width);
		});
		let { isCard: I, cardAt: re, headerColumn: z, bodyColumns: oe } = ve({
			columns: () => r.columns,
			responsive: () => r.responsive,
			cardBreakpoint: () => r.cardBreakpoint,
			containerWidth: D
		});
		function se(e) {
			let t = getComputedStyle(e);
			return e.clientWidth - (parseFloat(t.paddingLeft) || 0) - (parseFloat(t.paddingRight) || 0);
		}
		B(I, (e) => {
			let t = x.value;
			if (!t) return;
			let n = se(t);
			P = re(n) === e ? NaN : n;
		}, { flush: "post" }), E(() => {
			r.responsive && x.value && (D.value = se(x.value));
		});
		let W = A(null), pe = A(null), { shown: me, folded: he, foldStyle: ge, foldContent: K, foldSlot: ye } = be({
			enabled: () => r.fit && !I.value,
			columns: () => r.columns,
			ruler: pe,
			viewport: W
		}), q = ({ size: e }, { slots: t }) => {
			let n = t.default?.() ?? [];
			return e === void 0 ? n.length === 1 ? n[0] : n : ee("div", { class: "data-table-fold" }, [ee("div", {
				class: "data-table-fold-content",
				style: { inlineSize: e }
			}, n)]);
		}, J = f(() => I.value ? r.columns : me.value);
		B(() => he.value.map((e) => e.key).join("\0"), () => i("fold", he.value));
		let Y = f(() => r.status !== "error" && r.rows.length > 0), He = f(() => r.ariaColCount ?? J.value.length + +!!o.value), Ue = f(() => r.ariaRowCount ?? (y.value ? r.rows.length + 1 : void 0));
		B(W, (e) => r.viewportRef?.(e), {
			flush: "post",
			immediate: !0
		}), ne(() => r.viewportRef?.(null));
		function We(e) {
			e.toggleAttribute("data-scrolled-block", e.scrollTop > 0), e.toggleAttribute("data-scrolled-inline", Math.abs(e.scrollLeft) > 0);
		}
		let Ge = (e) => We(e.currentTarget);
		B(W, (e, t) => {
			t?.removeEventListener("scroll", Ge), e && (e.addEventListener("scroll", Ge, { passive: !0 }), We(e));
		});
		let { rowEntries: X } = _e({
			rows: () => r.rows,
			rowKey: () => r.rowKey,
			getRowId: f(() => r.getRowId)
		}), Z = /* @__PURE__ */ new Map();
		function Ke(e, t, n) {
			let i = n, a = n instanceof HTMLElement ? n : i?.$el, o = a instanceof HTMLElement ? a : null;
			o ? Z.set(e.key, o) : Z.delete(e.key), r.rowRef?.(o, e.row, t);
		}
		let Q = null;
		T(() => {
			Q = Array.from(Z).find(([, e]) => e === document.activeElement)?.[0] ?? null;
		}), O(() => {
			Q !== null && Z.get(Q)?.focus(), Q = null;
		});
		let qe = Array.from({ length: 5 }, (e, t) => t);
		function $(e, t) {
			return t.split(".").reduce((e, t) => {
				if (!(typeof e != "object" || !e)) return e[t];
			}, e);
		}
		function Je(e, t) {
			let n = $(e, t.key);
			return t.formatter ? t.formatter(n, e) : n == null ? "—" : String(n);
		}
		let Ye = (e) => e.width ? { inlineSize: e.width } : void 0;
		function Xe(e) {
			return e?.rowHeader ? "rowheader" : y.value === "grid" ? "gridcell" : "cell";
		}
		function Ze(e) {
			if (!e.sortable) return;
			let t = r.sort;
			t?.key === e.key ? i("update:sort", {
				key: e.key,
				direction: t.direction === "asc" ? "desc" : "asc"
			}) : i("update:sort", {
				key: e.key,
				direction: "asc"
			});
		}
		function Qe(e) {
			if (e.sortable) return r.sort?.key === e.key ? r.sort.direction === "asc" ? "ascending" : "descending" : "none";
		}
		function $e(e) {
			return e.sortable ? r.sort?.key === e.key ? r.sort.direction === "asc" ? " ↑" : " ↓" : " ↕" : "";
		}
		function et(e) {
			return Object.is(r.selectedRowId, e.key);
		}
		function tt(e) {
			i("update:selectedRowId", e.key), i("update:tabbableRowId", e.key), i("select", e.row), Z.get(e.key)?.focus({ preventScroll: !0 });
		}
		function nt(e, t) {
			if (!(e.target instanceof Element)) return;
			let n = e.target.closest(u);
			(!n || n === e.currentTarget) && tt(t);
		}
		function rt(e, t) {
			if (e.target !== e.currentTarget) return;
			if (["Enter", " "].includes(e.key)) {
				if (!r.selectable) return;
				e.preventDefault(), tt(t);
				return;
			}
			let n = e.key === "Home" ? 0 : e.key === "End" ? X.value.length - 1 : -1, a = e.key === "ArrowUp" ? -1 : +(e.key === "ArrowDown");
			if (n < 0 && a === 0) return;
			let o = X.value.findIndex(({ key: e }) => Object.is(e, t.key)), s = Math.max(0, Math.min(X.value.length - 1, n >= 0 ? n : o + a)), c = X.value[s];
			c && (e.preventDefault(), i("update:tabbableRowId", c.key), te(() => Z.get(c.key)?.focus({ preventScroll: !0 })));
		}
		let it = f(() => r.tabbableRowId === void 0 ? r.selectable ? X.value.find(({ key: e }) => Object.is(e, r.selectedRowId))?.key ?? X.value[0]?.key ?? null : null : X.value.some(({ key: e }) => Object.is(e, r.tabbableRowId)) ? r.tabbableRowId : null);
		function at(e) {
			if (!r.selectable) return {};
			let t = et(e);
			return {
				class: "data-table-row-interactive",
				"aria-selected": t,
				"data-state": t ? "selected" : void 0,
				onClick: (t) => nt(t, e)
			};
		}
		function ot(e, t) {
			let n = { ...r.getRowAttrs?.(e.row, t) };
			r.getRowIndex && (n["aria-rowindex"] = r.getRowIndex(e.row, t));
			let a = r.selectable || r.tabbableRowId !== void 0 ? {
				class: "focus-ring",
				tabindex: Object.is(it.value, e.key) ? 0 : -1,
				onFocus: () => i("update:tabbableRowId", e.key),
				onKeydown: (t) => rt(t, e)
			} : {};
			return S(n, at(e), a);
		}
		return (n, i) => (k(), h("div", {
			"data-slot": "data-table",
			ref_key: "rootRef",
			ref: x,
			class: C(L(e)("data-table", r.class)),
			"data-state": b.value,
			"data-fit": t.fit && !L(I) ? "" : void 0,
			"aria-busy": t.status === "loading" || void 0
		}, [L(I) ? (k(), h("div", {
			key: 0,
			ref_key: "viewportEl",
			ref: W,
			class: "data-table-cards data-table-viewport",
			role: Y.value ? y.value ?? "table" : void 0,
			"aria-label": Y.value ? t.ariaLabel : void 0,
			"aria-labelledby": Y.value && !t.ariaLabel && c.value ? l : void 0,
			"aria-colcount": Y.value ? He.value : void 0,
			"aria-rowcount": Y.value ? Ue.value : void 0
		}, [t.status === "error" ? (k(), h("div", Ce, [M(n.$slots, "error", {}, () => [i[2] ||= _("Unable to load data", -1)])])) : t.status === "loading" && t.rows.length === 0 ? (k(!0), h(d, { key: 1 }, j(L(qe), (e) => (k(), h("div", {
			key: "skel-card-" + e,
			class: "data-table-card glass-quiet"
		}, [v(L(G), { class: "data-table-card-skeleton-title" }), v(L(G), { class: "h-3 w-3/4" })]))), 128)) : t.rows.length > 0 ? (k(), h(d, { key: 2 }, [
			c.value ? (k(), h("div", {
				key: 0,
				id: l,
				role: "caption",
				class: "data-table-caption text-small text-muted-foreground"
			}, [M(n.$slots, "caption")])) : m("", !0),
			g("div", we, [g("div", {
				role: "row",
				"aria-rowindex": y.value === "grid" ? 1 : void 0
			}, [(k(!0), h(d, null, j(t.columns, (e) => (k(), h("div", {
				key: e.key,
				role: "columnheader",
				"aria-sort": Qe(e)
			}, F(e.label), 9, Ee))), 128)), o.value ? (k(), h("div", De)) : m("", !0)], 8, Te)]),
			g("div", Oe, [(k(!0), h(d, null, j(L(X), (t, r) => (k(), h("div", S({
				key: t.key,
				ref_for: !0,
				ref: (e) => Ke(t, r, e)
			}, { ref_for: !0 }, ot(t, r), {
				role: "row",
				class: "data-table-card glass-quiet"
			}), [
				g("div", {
					role: Xe(L(z)),
					class: "data-table-card-title"
				}, [L(z)?.component ? (k(), p(N(L(z).component), {
					key: 0,
					value: $(t.row, L(z).key),
					row: t.row
				}, null, 8, ["value", "row"])) : L(z) ? (k(), h(d, { key: 1 }, [_(F(Je(t.row, L(z))), 1)], 64)) : m("", !0)], 8, ke),
				L(oe).length > 0 ? (k(), h("div", Ae, [(k(!0), h(d, null, j(L(oe), (n) => (k(), h("div", {
					key: n.key,
					role: Xe(n),
					class: "data-table-card-field"
				}, [g("span", Me, F(n.label), 1), g("span", {
					class: C(L(e)("data-table-card-value", n.class)),
					"data-align": n.align ?? "left"
				}, [n.component ? (k(), p(N(n.component), {
					key: 0,
					value: $(t.row, n.key),
					row: t.row
				}, null, 8, ["value", "row"])) : (k(), h(d, { key: 1 }, [_(F(Je(t.row, n)), 1)], 64))], 10, Ne)], 8, je))), 128))])) : m("", !0),
				o.value ? (k(), h("div", {
					key: 1,
					role: Xe(),
					class: "data-table-actions",
					onClick: i[0] ||= ae(() => {}, ["stop"])
				}, [M(n.$slots, "row-actions", { row: t.row })], 8, Pe)) : m("", !0)
			], 16))), 128))])
		], 64)) : (k(), h("div", Fe, [t.filtered ? M(n.$slots, "filtered-empty", {}, () => [i[3] ||= _("No matching rows", -1)], void 0, 0) : M(n.$slots, "empty", {}, () => [i[4] ||= _("No rows yet", -1)], void 0, 1)])), M(n.$slots, "sentinel")], 8, Se)) : (k(), h("div", {
			key: 1,
			ref_key: "viewportEl",
			ref: W,
			"data-slot": "table-container",
			class: "table-container data-table-viewport"
		}, [
			g("table", {
				"data-slot": "table",
				class: "w-full text-small",
				role: y.value,
				"aria-label": t.ariaLabel,
				"aria-colcount": He.value,
				"aria-rowcount": Ue.value
			}, [
				c.value ? (k(), p(L(de), {
					key: 0,
					class: "data-table-caption mt-0"
				}, {
					default: V(() => [M(n.$slots, "caption")]),
					_: 3
				})) : m("", !0),
				v(L(ue), null, {
					default: V(() => [v(L(U), {
						class: "data-table-header-row",
						"aria-rowindex": y.value === "grid" ? 1 : void 0
					}, {
						default: V(() => [(k(!0), h(d, null, j(J.value, (e) => (k(), p(L(le), {
							key: e.key,
							class: C(e.headerClass),
							style: w(L(ge)(e, "head") ?? Ye(e)),
							"data-fold": L(ye)(e),
							"data-align": e.align ?? "left",
							"aria-sort": Qe(e)
						}, {
							default: V(() => [v(q, { size: L(K)(e, "head") }, {
								default: V(() => [e.sortable ? (k(), h("button", {
									key: 0,
									type: "button",
									class: "data-table-sort focus-ring",
									onClick: (t) => Ze(e)
								}, [g("span", null, [_(F(e.label), 1), g("span", Re, F($e(e)), 1)])], 8, Le)) : (k(), h(d, { key: 1 }, [_(F(e.label), 1)], 64))]),
								_: 2
							}, 1032, ["size"])]),
							_: 2
						}, 1032, [
							"class",
							"style",
							"data-fold",
							"data-align",
							"aria-sort"
						]))), 128)), o.value ? (k(), p(L(le), {
							key: 0,
							class: "data-table-actions-cell"
						})) : m("", !0)]),
						_: 1
					}, 8, ["aria-rowindex"])]),
					_: 1
				}),
				v(L(ce), null, {
					default: V(() => [t.status === "error" ? (k(), p(L(fe), {
						key: 0,
						colspan: J.value.length + +!!o.value,
						role: y.value === "grid" ? "presentation" : void 0
					}, {
						default: V(() => [g("span", ze, [M(n.$slots, "error", {}, () => [i[5] ||= _("Unable to load data", -1)])])]),
						_: 3
					}, 8, ["colspan", "role"])) : t.status === "loading" && t.rows.length === 0 ? (k(!0), h(d, { key: 1 }, j(L(qe), (e) => (k(), p(L(U), { key: "skel-" + e }, {
						default: V(() => [(k(!0), h(d, null, j(J.value, (e) => (k(), p(L(H), {
							key: e.key,
							"data-align": e.align ?? "left"
						}, {
							default: V(() => [v(L(G), { class: "data-table-cell-skeleton" })]),
							_: 1
						}, 8, ["data-align"]))), 128)), o.value ? (k(), p(L(H), {
							key: 0,
							class: "data-table-actions-cell"
						}, {
							default: V(() => [v(L(G), { class: "data-table-action-skeleton" })]),
							_: 1
						})) : m("", !0)]),
						_: 1
					}))), 128)) : t.rows.length > 0 ? (k(!0), h(d, { key: 2 }, j(L(X), (t, r) => (k(), p(L(U), S({
						key: t.key,
						ref_for: !0,
						ref: (e) => Ke(t, r, e)
					}, { ref_for: !0 }, ot(t, r)), {
						default: V(() => [(k(!0), h(d, null, j(J.value, (n) => (k(), p(N(n.rowHeader ? "th" : L(H)), {
							key: n.key,
							scope: n.rowHeader ? "row" : void 0,
							class: C(n.rowHeader ? L(e)("table-cell align-middle data-table-row-header", n.class) : n.class),
							style: w(L(ge)(n, "body") ?? Ye(n)),
							"data-fold": L(ye)(n),
							"data-align": n.align ?? "left"
						}, {
							default: V(() => [v(q, { size: L(K)(n, "body") }, {
								default: V(() => [n.component ? (k(), p(N(n.component), {
									key: 0,
									value: $(t.row, n.key),
									row: t.row
								}, null, 8, ["value", "row"])) : (k(), h(d, { key: 1 }, [_(F(Je(t.row, n)), 1)], 64))]),
								_: 2
							}, 1032, ["size"])]),
							_: 2
						}, 1032, [
							"scope",
							"class",
							"style",
							"data-fold",
							"data-align"
						]))), 128)), o.value ? (k(), p(L(H), {
							key: 0,
							class: "data-table-actions-cell",
							onClick: i[1] ||= ae(() => {}, ["stop"])
						}, {
							default: V(() => [M(n.$slots, "row-actions", { row: t.row })]),
							_: 2
						}, 1024)) : m("", !0)]),
						_: 2
					}, 1040))), 128)) : (k(), p(L(fe), {
						key: 3,
						colspan: J.value.length + +!!o.value,
						role: y.value === "grid" ? "presentation" : void 0
					}, {
						default: V(() => [t.filtered ? M(n.$slots, "filtered-empty", {}, () => [i[6] ||= _("No matching rows", -1)], void 0, 0) : M(n.$slots, "empty", {}, () => [i[7] ||= _("No rows yet", -1)], void 0, 1)]),
						_: 3
					}, 8, ["colspan", "role"]))]),
					_: 3
				})
			], 8, Ie),
			M(n.$slots, "sentinel"),
			t.fit ? (k(), h("div", {
				key: 0,
				ref_key: "rulerRef",
				ref: pe,
				class: "data-table-ruler text-small font-medium",
				"aria-hidden": "true"
			}, [(k(!0), h(d, null, j(t.columns, (e) => (k(), h("span", {
				key: e.key,
				class: "table-head",
				"data-column": e.key,
				style: w(Ye(e))
			}, F(e.label) + F($e(e)), 13, Be))), 128)), o.value ? (k(), h("span", Ve)) : m("", !0)], 512)) : m("", !0)
		], 512))], 10, xe));
	}
});
//#endregion
export { U as a, H as c, de as i, ce as l, G as n, ue as o, fe as r, le as s, J as t };
