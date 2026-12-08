import "./expandable-container.css";
import { t as e } from "./useReducedMotion-vCXA_vyM.js";
import { r as t, t as n } from "./modal-layers-CwaSqzkc.js";
import { n as r, t as i } from "./root-scroll-lock-hPwz1o9z.js";
import { registerShortcut as a } from "./keyboard.js";
import { n as o, t as ee } from "./origin-GBUwpgS_.js";
import { t as s } from "./focus-CIrBO1E0.js";
import { Teleport as te, createBlock as ne, createElementVNode as c, createVNode as l, defineComponent as u, mergeModels as d, mergeProps as f, nextTick as p, onUnmounted as m, openBlock as h, ref as g, renderSlot as _, shallowRef as re, unref as v, useModel as ie, watch as y, withCtx as ae } from "vue";
import { FocusScope as oe } from "reka-ui";
import { Maximize2 as se, Minimize2 as ce } from "@lucide/vue";
//#region src/components/expandable-container/ExpandableContainer.vue?vue&type=script&setup=true&lang.ts
var le = [
	"data-state",
	"data-phase",
	"data-leaving",
	"data-origin",
	"data-hold",
	"data-returned",
	"data-surface",
	"role",
	"aria-label",
	"aria-modal"
], b = ["hidden"], x = ["data-position", "aria-label"], S = ["hidden"], C = ["data-position", "aria-label"], w = /* @__PURE__ */ u({
	inheritAttrs: !1,
	__name: "ExpandableContainer",
	props: /*@__PURE__*/ d({
		buttonPosition: { default: "right" },
		expandLabel: { default: "Fullscreen" },
		collapseLabel: { default: "Exit fullscreen" },
		surface: { default: "glass" },
		origin: { default: null },
		moved: {
			type: Function,
			default: void 0
		}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ d(["settle"], ["update:open"]),
	setup(u, { emit: d }) {
		let w = u, T = d, E = ie(u, "open"), D = g(null), O = g(null);
		function k() {
			let e = D.value?.$el;
			return e instanceof HTMLElement ? e : null;
		}
		function A() {
			E.value = !0;
		}
		function j() {
			E.value = !1;
		}
		let M = !1, N = null, P = null;
		function F(e) {
			e && !M ? M = i() : !e && M && (r(), M = !1);
		}
		function I() {
			(k()?.querySelector("[autofocus]") ?? k()?.querySelector("[data-mode=\"collapse\"]") ?? k()?.querySelector(s) ?? k())?.focus();
		}
		async function L() {
			await p(), await p(), I();
		}
		let R = ["[data-mode=\"expand\"]", ...s.split(", ").map((e) => `.expandable-container__chrome:not([hidden]) ${e}`)].join(", ");
		function z() {
			let e = P?.isConnected ? P : k()?.querySelector(R);
			P = null, e?.focus();
		}
		function B(e) {
			e.preventDefault();
		}
		let V = g(E.value), H = 0, U = g(E.value ? "open" : "collapsed"), W = g(!1), G = g(!1), K = g(!1), q = re(null), J = () => new Promise((e) => requestAnimationFrame(() => e()));
		function Y(e) {
			let t = k();
			if (!t) return null;
			let n = t.getBoundingClientRect(), r = {
				x: n.x + t.clientLeft + e.offsetLeft,
				y: n.y + t.clientTop + e.offsetTop,
				width: e.offsetWidth,
				height: e.offsetHeight
			};
			return r.width >= 1 && r.height >= 1 ? r : null;
		}
		let X = t(() => V.value);
		function ue(e) {
			let t = k(), n = e.target, r = n instanceof Node && n !== document.body && !t?.contains(n), i = !!t && [...document.querySelectorAll("[data-dismissable-layer]")].some((e) => e.getAttribute("data-state") !== "closed" && !t.contains(e) && !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING));
			X.covered.value || r || i || j();
		}
		function de() {
			let e = k();
			if (!e || typeof e.getAnimations != "function") return [];
			let t = e.querySelector(":scope > [data-part=\"panel\"]");
			return e.getAnimations({ subtree: !0 }).filter((n) => n instanceof CSSTransition && n.effect?.target !== void 0 && [e, t].includes(n.effect.target));
		}
		function Z(e) {
			let t = de();
			if (t.length === 0) return e();
			Promise.allSettled(t.map((e) => e.finished)).then(e);
		}
		function Q(e, t, n) {
			e.style.transform = ee(t, n, 1), e.style.opacity = "0";
		}
		function $(e) {
			for (let t of [
				"transition",
				"transform",
				"opacity"
			]) e?.style.removeProperty(t);
		}
		function fe(t) {
			t !== H || E.value || (V.value = !1, U.value = "collapsed", K.value = e(), W.value = !1, q.value = null, $(O.value), F(!1), p(z), T("settle", "closed"));
		}
		async function pe(e, t) {
			let n = O.value;
			if (W.value && n && !t) {
				let e = Y(n);
				e && q.value && (n.style.transition = "none", Q(n, q.value, e), getComputedStyle(n).transform);
			}
			w.moved && !t && (await Promise.allSettled([Promise.resolve().then(w.moved)]), await J(), e !== H || !E.value) || (G.value = !1, $(n), await p(), Z(() => {
				e !== H || !E.value || (U.value = "open", T("settle", "open"));
			}));
		}
		return y(E, (t, n) => {
			if (t && n === !1 && !V.value && (q.value = e() ? null : o(w.origin), W.value = q.value !== null, G.value = !!w.moved), t && (H++, K.value = !1, V.value = !0, F(!0)), t && !n) {
				let e = typeof document < "u" ? document.activeElement : null;
				k()?.contains(e) || (P = e instanceof HTMLElement ? e : null), N = a("Escape", ue, {
					label: "Exit fullscreen",
					group: "UI",
					allowInInput: !0
				}), L();
			} else !t && n && (N?.(), N = null, W.value && e() && (W.value = !1));
		}, { immediate: !0 }), y(E, (e, t) => {
			if (e && !t) {
				let e = U.value === "closing";
				U.value = "opening", pe(H, e);
				return;
			}
			if (e || !t) return;
			let n = ++H;
			U.value = "closing", G.value = !1;
			let r = O.value;
			if (W.value && r) {
				let e = o(w.origin) ?? q.value, t = Y(r);
				r.style.removeProperty("transition"), e && t && Q(r, e, t);
			} else $(r);
			Z(() => fe(n));
		}, { flush: "post" }), m(() => {
			H++, N?.(), N = null, F(!1);
		}), (e, t) => (h(), ne(te, {
			to: "body",
			disabled: !V.value
		}, [l(v(oe), {
			ref_key: "scope",
			ref: D,
			"as-child": "",
			loop: E.value,
			trapped: E.value,
			onMountAutoFocus: B
		}, {
			default: ae(() => [c("div", f({
				class: "expandable-container",
				"data-state": V.value ? "expanded" : "collapsed",
				"data-phase": U.value,
				"data-leaving": V.value && !E.value ? "" : void 0,
				"data-origin": W.value ? "" : void 0,
				"data-hold": G.value ? "" : void 0,
				"data-returned": K.value ? "" : void 0,
				"data-surface": E.value ? u.surface : void 0,
				role: E.value ? "dialog" : void 0,
				"aria-label": E.value ? u.expandLabel : void 0,
				"aria-modal": E.value || void 0,
				style: v(X).covered.value ? { zIndex: v(n)(v(X).index.value) } : void 0
			}, e.$attrs), [
				c("div", {
					class: "expandable-container__chrome",
					hidden: V.value
				}, [_(e.$slots, "expand-trigger", {
					expand: A,
					label: u.expandLabel
				}, () => [c("button", {
					type: "button",
					"data-part": "trigger",
					"data-control-target": "",
					"data-mode": "expand",
					"data-position": u.buttonPosition,
					"aria-label": u.expandLabel,
					onClick: A
				}, [l(v(se), {
					class: "expandable-container__icon",
					"aria-hidden": "true"
				})], 8, x)])], 8, b),
				c("div", {
					class: "expandable-container__chrome",
					hidden: !V.value
				}, [_(e.$slots, "fullscreen-chrome", {
					collapse: j,
					label: u.collapseLabel,
					fullscreen: !0
				}, () => [c("button", {
					type: "button",
					"data-part": "trigger",
					"data-control-target": "",
					"data-mode": "collapse",
					"data-position": u.buttonPosition,
					"aria-label": u.collapseLabel,
					onClick: j
				}, [l(v(ce), {
					class: "expandable-container__icon",
					"aria-hidden": "true"
				})], 8, C)])], 8, S),
				c("div", {
					ref_key: "panelEl",
					ref: O,
					"data-part": "panel"
				}, [_(e.$slots, "default", { fullscreen: V.value })], 512)
			], 16, le)]),
			_: 3
		}, 8, ["loop", "trapped"])], 8, ["disabled"]));
	}
});
//#endregion
export { w as t };
