import "./configurator.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./DisclosureChevron-of9kGa3i.js";
import { t as n } from "./createContext-BhkE9mLH.js";
import { t as r } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as i } from "./label-DbbEMuBJ.js";
import { t as a } from "./expandable-container-DkuEwm3f.js";
import { t as o } from "./fading-scroll-CrsiLUZ6.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createTextVNode as p, createVNode as m, defineComponent as h, mergeModels as g, mergeProps as _, normalizeClass as v, normalizeStyle as y, openBlock as b, reactive as x, ref as S, renderList as C, renderSlot as w, resolveDynamicComponent as ee, toDisplayString as T, toRaw as E, unref as D, useId as O, useModel as k, useSlots as A, withCtx as j, withModifiers as M } from "vue";
import { RotateCcw as N } from "@lucide/vue";
import "./components/configurator/styles.css";
//#region src/components/configurator/size.ts
var P = n("configuratorSize"), F = P.KEY;
function I(e) {
	P.provide(e);
}
var L = P.use, R = [
	"data-layout",
	"data-aside-side",
	"data-gallery"
], z = [
	"data-active",
	"aria-pressed",
	"onClick"
], B = { class: "flex flex-col" }, V = {
	key: 1,
	class: "configurator-controls flex-1 min-h-0 overflow-visible"
}, H = { class: "flex flex-col" }, U = {
	key: 2,
	class: "configurator-footer shrink-0 border-t px-3 py-2"
}, W = /* @__PURE__ */ h({
	__name: "Configurator",
	props: /*@__PURE__*/ g({
		presets: {},
		activePreset: {},
		layers: {},
		activeLayer: {},
		scrollMode: { default: "auto" },
		size: { default: "md" },
		asideSide: { default: "right" },
		galleryPlacement: { default: "aside" },
		layout: { default: "attached" },
		asideWidth: {},
		expandable: {
			type: Boolean,
			default: !1
		},
		expandLabel: { default: "Expand configurator" },
		collapseLabel: { default: "Collapse configurator" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		expanded: {
			type: Boolean,
			default: !1
		},
		expandedModifiers: {}
	}),
	emits: /*@__PURE__*/ g([
		"select-preset",
		"select-layer",
		"reset"
	], ["update:expanded"]),
	setup(t, { emit: n }) {
		let r = t, i = k(t, "expanded");
		I(c(() => r.size));
		let p = n, h = c(() => r.layout === "detached"), g = c(() => h.value ? "glass-floating rounded-card border border-border/60 overflow-hidden" : void 0), x = c(() => e("configurator-shell", !h.value && "glass-floating rounded-panel border border-border/60 overflow-hidden", r.class)), S = c(() => e("configurator", "grid", "min-h-0")), E = c(() => r.expandable ? a : "div"), O = c(() => r.expandable ? "configurator-expand-host" : "contents"), A = c(() => r.expandable ? {
			open: i.value,
			"onUpdate:open": (e) => {
				i.value = e;
			},
			expandLabel: r.expandLabel,
			collapseLabel: r.collapseLabel
		} : {}), N = c(() => r.expandable && i.value ? "top" : r.galleryPlacement), P = c(() => {
			let e = {
				"--radius-ctx": h.value ? "var(--radius-card)" : "var(--radius-panel)",
				"--radius-inset": "var(--configurator-pad-inline)"
			};
			if (r.asideWidth != null) {
				let [t, n] = Array.isArray(r.asideWidth) ? r.asideWidth : [r.asideWidth, r.asideWidth];
				e["--configurator-aside-min"] = t, e["--configurator-aside-max"] = n;
			}
			return e;
		}), F = c(() => r.scrollMode !== "never");
		return (n, r) => (b(), l(ee(E.value), _(A.value, { class: O.value }), {
			default: j(() => [f("div", {
				class: v(x.value),
				style: y(P.value)
			}, [f("section", {
				"data-slot": "configurator",
				"data-layout": t.layout,
				"data-aside-side": t.asideSide,
				"data-gallery": N.value,
				class: v(S.value)
			}, [
				n.$slots.presets || t.presets && t.presets.length > 0 ? (b(), d("div", {
					key: 0,
					"data-gallery-dock": "",
					class: v(D(e)("configurator-presets shrink-0 px-3", g.value))
				}, [w(n.$slots, "presets", {
					presets: t.presets,
					activePreset: t.activePreset
				}, () => [m(D(o), {
					axis: "x",
					class: "configurator-gallery-track flex scrollbar-hidden",
					role: "group",
					"aria-label": "Presets"
				}, {
					default: j(() => [(b(!0), d(s, null, C(t.presets, (n) => (b(), d("button", {
						key: n.key,
						type: "button",
						"data-preset-tile": "",
						"data-active": n.key === t.activePreset || void 0,
						"aria-pressed": n.key === t.activePreset,
						class: v(D(e)("configurator-preset-chip glass-capsule glass-capsule-hover shadow-cartoon focus-ring shrink-0 px-3 py-1 text-micro font-medium text-foreground", n.key === t.activePreset && "is-active")),
						onClick: M((e) => p("select-preset", n.key), ["stop"])
					}, T(n.label), 11, z))), 128))]),
					_: 1
				})])], 2)) : u("", !0),
				f("div", { class: v(D(e)("configurator-stage relative min-h-0 min-w-0 overflow-hidden", g.value)) }, [w(n.$slots, "stage")], 2),
				f("aside", { class: v(D(e)("configurator-aside flex min-h-0 min-w-0 flex-col", g.value)) }, [F.value ? (b(), l(D(o), {
					key: 0,
					axis: "y",
					class: "configurator-controls flex-1 min-h-0 scrollbar-thin"
				}, {
					default: j(() => [w(n.$slots, "controls", {
						layers: t.layers,
						activeLayer: t.activeLayer,
						selectLayer: (e) => p("select-layer", e)
					}, () => [f("div", B, [w(n.$slots, "default")])])]),
					_: 3
				})) : (b(), d("div", V, [w(n.$slots, "controls", {
					layers: t.layers,
					activeLayer: t.activeLayer,
					selectLayer: (e) => p("select-layer", e)
				}, () => [f("div", H, [w(n.$slots, "default")])])])), n.$slots.footer ? (b(), d("div", U, [w(n.$slots, "footer", { reset: () => p("reset") })])) : u("", !0)], 2)
			], 10, R)], 6)]),
			_: 3
		}, 16, ["class"]));
	}
}), G = ["data-state"], K = {
	"data-slot": "configurator-layer-header",
	class: "configurator-layer-header"
}, q = [
	"aria-expanded",
	"aria-controls",
	"data-state"
], J = { class: "configurator-layer-heading flex min-w-0 items-baseline gap-2" }, Y = { class: "configurator-section-label truncate" }, X = {
	key: 0,
	class: "truncate text-micro font-mono text-muted-foreground"
}, Z = {
	key: 0,
	"data-slot": "configurator-layer-actions",
	class: "configurator-layer-actions flex items-center gap-1"
}, Q = [
	"id",
	"aria-hidden",
	"inert",
	"data-state"
], te = { class: "min-h-0 min-w-0 overflow-clip" }, ne = ["data-dividers"], re = /*#__PURE__*/ r(/* @__PURE__ */ h({
	__name: "ConfiguratorLayer",
	props: /*@__PURE__*/ g({
		label: {},
		sub: {},
		id: {},
		defaultOpen: {
			type: Boolean,
			default: !0
		},
		dividers: { type: Boolean },
		actionsWhen: { default: "open" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		bodyClass: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		open: {
			type: Boolean,
			default: void 0
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(n) {
		let r = n, i = A(), a = k(n, "open");
		a.value === void 0 && (a.value = r.defaultOpen);
		let o = `configurator-layer-body-${O()}`, s = c(() => r.id ?? o);
		function l() {
			a.value = !a.value;
		}
		let p = c(() => a.value ? "open" : "closed"), h = c(() => !!i.actions && (r.actionsWhen === "always" || !!a.value));
		return (i, o) => (b(), d("div", {
			"data-slot": "configurator-layer",
			class: v(D(e)("configurator-layer", r.class)),
			"data-state": p.value
		}, [f("div", K, [f("button", {
			type: "button",
			"data-slot": "configurator-layer-trigger",
			class: v(D(e)("configurator-layer-trigger", "group w-full py-2", "tap-squish transition-control text-left focus-ring")),
			"aria-expanded": a.value,
			"aria-controls": s.value,
			"data-state": p.value,
			onClick: l
		}, [f("div", J, [f("span", Y, T(n.label), 1), n.sub ? (b(), d("span", X, T(n.sub), 1)) : u("", !0)]), m(t, {
			open: !!a.value,
			class: "configurator-layer-chevron h-4 w-4 shrink-0 text-muted-foreground group-data-[state=open]:rotate-180 transition-disclosure"
		}, null, 8, ["open"])], 10, q), h.value ? (b(), d("div", Z, [w(i.$slots, "actions", { open: a.value }, void 0, !0)])) : u("", !0)]), f("div", {
			id: s.value,
			role: "region",
			"aria-hidden": !a.value,
			inert: !a.value || void 0,
			"data-state": p.value,
			class: "configurator-layer-region grid",
			style: y({ gridTemplateRows: a.value ? "minmax(0, 1fr)" : "minmax(0, 0fr)" })
		}, [f("div", te, [f("div", {
			"data-dividers": r.dividers || void 0,
			class: v(D(e)("configurator-layer-body py-2 space-y-2", r.dividers && "[&>*+*]:border-t [&>*+*]:pt-2", r.bodyClass))
		}, [w(i.$slots, "default", {}, void 0, !0)], 10, ne)])], 12, Q)], 10, G));
	}
}), [["__scopeId", "data-v-509b1faf"]]), ie = ["data-size"], ae = { class: "flex items-baseline justify-between gap-3" }, oe = { class: "flex min-w-0 items-baseline gap-2" }, se = {
	key: 0,
	class: "truncate text-small font-normal text-muted-foreground"
}, $ = {
	key: 1,
	class: "truncate text-micro font-mono text-muted-foreground"
}, ce = ["aria-label"], le = { class: "flex w-full min-w-0 items-center [&>*]:min-w-0 [&>*]:w-full [&>*]:flex-1" }, ue = {
	key: 0,
	class: "text-micro leading-snug text-muted-foreground"
}, de = /*#__PURE__*/ r(/* @__PURE__ */ h({
	__name: "ConfiguratorRow",
	props: {
		label: {},
		sub: {},
		name: {},
		description: {},
		canReset: { type: Boolean },
		size: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["reset"],
	setup(t, { emit: n }) {
		let r = t, a = n, o = `${O()}-label`, s = L(), l = c(() => r.size ?? s?.value ?? void 0);
		return (n, s) => (b(), d("div", {
			"data-slot": "configurator-row",
			class: v(D(e)("configurator-row flex flex-col gap-1.5 py-2", r.class)),
			"data-size": l.value
		}, [
			f("div", ae, [f("div", oe, [
				m(D(i), {
					id: o,
					class: "truncate"
				}, {
					default: j(() => [p(T(t.label), 1)]),
					_: 1
				}),
				t.sub ? (b(), d("span", se, T(t.sub), 1)) : u("", !0),
				t.name ? (b(), d("span", $, T(t.name), 1)) : u("", !0)
			]), t.canReset ? (b(), d("button", {
				key: 0,
				type: "button",
				"data-slot": "configurator-reset",
				class: "tap-squish transition-control focus-ring inline-flex h-6 w-6 items-center justify-center rounded-pill text-muted-foreground/60",
				"aria-label": `Reset ${t.label}`,
				onClick: s[0] ||= (e) => a("reset")
			}, [m(D(N), {
				class: "h-3 w-3",
				"aria-hidden": "true"
			})], 8, ce)) : u("", !0)]),
			f("div", le, [w(n.$slots, "default", { labelledBy: o }, void 0, !0)]),
			t.description ? (b(), d("p", ue, T(t.description), 1)) : u("", !0)
		], 10, ie));
	}
}), [["__scopeId", "data-v-6dddcbbf"]]);
//#endregion
//#region src/components/configurator/useConfiguratorState.ts
function fe(e) {
	let t = E(e);
	if (typeof structuredClone != "function") throw Error("[glass-ui:configurator] structuredClone is unavailable in this runtime. Pass a custom clone via ConfiguratorStateOptions.clone for environments without structured-clone support.");
	try {
		return structuredClone(t);
	} catch (e) {
		throw Error("[glass-ui:configurator] structuredClone failed: " + (e instanceof Error ? e.message : String(e)) + ". Preset values must be structured-cloneable (no functions, symbols, DOM nodes, or class instances). Pass a custom clone via ConfiguratorStateOptions.clone if the data shape requires it.");
	}
}
function pe(e, t) {
	return JSON.stringify(e) === JSON.stringify(t);
}
function me(e) {
	let t = e.clone ?? fe, n = e.equals ?? pe, r = e.presets, i = e.cloneMode ?? "commit-on-write", a = e.initialPreset ?? (r.length > 0 ? r[0].key : void 0), o = a ? r.find((e) => e.key === a) : void 0, s = x(o ? t(o.config) : {}), l = S(a), u = i === "per-preset" ? Object.fromEntries(r.map((e) => [e.key, t(e.config)])) : null, d = c(() => l.value), f = c(() => {
		let e = l.value;
		if (!e) return !1;
		let t = r.find((t) => t.key === e);
		return t ? !n(s, t.config) : !1;
	});
	function p(e) {
		return r.find((t) => t.key === e);
	}
	function m(e) {
		let t = s, n = e;
		for (let e of Object.keys(t)) e in n || delete t[e];
		for (let e of Object.keys(n)) t[e] = n[e];
	}
	function h(e) {
		u && (u[e] = t(s));
	}
	function g(e) {
		let n = p(e);
		if (n) if (i === "per-preset" && u) {
			let t = l.value;
			t && t !== e && t in u && h(t), l.value = e, m(u[e]);
		} else l.value = e, m(t(n.config));
	}
	function _() {
		let e = l.value;
		if (!e) return;
		let n = p(e);
		n && (i === "per-preset" && u ? (u[e] = t(n.config), m(u[e])) : m(t(n.config)));
	}
	function v(e = 1) {
		if (r.length === 0) return;
		let t = l.value, n = t ? r.findIndex((e) => e.key === t) : -1, i = r.length, a = r[(n + e + i) % i];
		g(a.key);
	}
	return {
		config: s,
		activePreset: d,
		isDirty: f,
		selectPreset: g,
		resetCurrent: _,
		cyclePreset: v,
		getPreset: p
	};
}
//#endregion
export { F as a, W as i, de as n, I as o, re as r, L as s, me as t };
