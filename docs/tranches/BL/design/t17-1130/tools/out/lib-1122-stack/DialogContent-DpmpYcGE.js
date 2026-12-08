import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./resolve-DdrNvBby.js";
import { c as n, d as r, f as i, i as a, l as o, m as s, p as c, t as l, u } from "./held-leave-BZFIqaIH.js";
import { t as ee } from "./useSpringMount-CbYuZalL.js";
import { n as te } from "./useReducedMotion-vCXA_vyM.js";
import { r as ne, t as re } from "./modal-layers-CwaSqzkc.js";
import { t as ie } from "./exit-press-BLhyAe91.js";
import { i as d, n as ae } from "./outside-DvAwLNOn.js";
import { t as oe } from "./shortcuts-DXJ_GPw2.js";
import { n as f, t as p } from "./origin-GBUwpgS_.js";
import { t as m } from "./useResizeObserver-Bv3nN46q.js";
import { t as h } from "./useMotionAxis-D-rtIhca.js";
import { computed as g, createBlock as _, createCommentVNode as se, createElementVNode as v, createVNode as y, defineComponent as b, inject as ce, mergeProps as x, openBlock as S, provide as C, ref as w, renderSlot as T, shallowRef as E, unref as D, watch as O, withCtx as k } from "vue";
import { DialogClose as le, DialogContent as ue, DialogPortal as de, DialogRoot as A, useForwardPropsEmits as j } from "reka-ui";
//#region src/components/dialog/origin.ts
var M = Symbol("dialog-origin"), N = /* @__PURE__ */ b({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean },
		origin: {}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, i = t, a = g(() => {
			let { origin: e, ...t } = n;
			return t;
		});
		C(M, () => n.origin);
		let o = j(a, i), s = g(() => o.value.modal ?? !0);
		r(s);
		let l = c(), u = g(() => ({
			...o.value,
			modal: s.value && !l.value
		}));
		return (e, t) => (S(), _(D(A), x({ "data-slot": "dialog" }, u.value), {
			default: k(() => [T(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), fe = 500, P = /* @__PURE__ */ b({
	inheritAttrs: !1,
	__name: "DialogContent",
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		surface: { default: "glass" },
		motion: {},
		scroll: {
			type: Boolean,
			default: !1
		},
		dismiss: { default: "free" }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus",
		"leaveFinished"
	],
	setup(r, { emit: c }) {
		let b = r, C = c, A = g(() => {
			let { class: e, surface: t, motion: n, scroll: r, dismiss: i, forceMount: a, ...o } = b;
			return o;
		}), N = h(() => b.motion), P = g(() => N.resolved.value !== "off"), F = i();
		oe(() => F.open.value && F.modal.value), d(() => F.open.value, () => F.modal.value);
		let I = ce(M, () => null), L = E(null), R = E(null), z = () => f(I());
		function B(e) {
			let t = e.style.transform;
			e.style.transform = "none";
			let n = e.getBoundingClientRect();
			return e.style.transform = t, n.width >= 1 && n.height >= 1 ? n : null;
		}
		let V = w(null), H = () => V.value?.closest("[data-slot=\"dialog-content\"]") ?? null;
		O(() => F.open.value, (e, t) => {
			if (!e && t === void 0) return;
			let n = H(), r = z();
			(e || r) && (L.value = r), R.value = L.value && n ? B(n) : null;
		}, {
			flush: "pre",
			immediate: !0
		});
		let pe = (e) => e.width * 2 >= window.innerWidth && e.height * 2 >= window.innerHeight, U = ee({
			open: F.open,
			preset: () => L.value ? R.value && pe(R.value) ? "bloom" : "panel" : "present",
			hold: () => L.value !== null && R.value === null
		}), me = te(), he = g(() => {
			if (!P.value) return;
			let e = U.position.value;
			return me.value ? {
				transform: "none",
				scale: "1",
				opacity: String(1 - e),
				transition: "none"
			} : L.value ? R.value ? {
				transform: p(L.value, R.value, e),
				transformOrigin: "50% 50%",
				scale: "1",
				opacity: String(1 - e),
				transition: "none"
			} : {
				transform: "none",
				scale: "1",
				opacity: "0",
				transition: "none"
			} : {
				transform: "none",
				scale: String(1 - .05 * e),
				opacity: String(1 - e),
				transition: "none"
			};
		}), W = g(() => P.value ? U.present.value || F.open.value : b.forceMount), ge = g(() => P.value && !F.open.value ? "" : void 0), G = g(() => P.value ? a(U.lead.value) : null), _e = g(() => P.value ? U.present.value || F.open.value : void 0), K = ne(() => F.modal.value && (F.open.value || P.value && U.present.value)), q = s({
			modal: () => F.modal.value,
			content: H
		});
		O(() => F.open.value, (e) => {
			if (!P.value || e !== !1) return;
			let t = document.activeElement;
			(!t || t === document.body || o(H())) && F.triggerElement.value?.focus({ preventScroll: !0 });
		}, { flush: "post" });
		let ve = u(() => F.triggerElement.value);
		O([() => F.open.value, V], ([e]) => {
			if (!e || !L.value || R.value) return;
			let t = H();
			t && (R.value = B(t));
		}, { flush: "post" });
		let J = g(() => V.value ? H() : null);
		m(J, (e, t) => {
			let n = R.value, r = t.borderBoxSize?.[0];
			if (!r) return;
			if (r.inlineSize < 1 || r.blockSize < 1) {
				n && (R.value = null);
				return;
			}
			if (!n) {
				let e = J.value;
				F.open.value && L.value && e && (R.value = B(e));
				return;
			}
			let i = n.x + n.width / 2, a = n.y + n.height / 2;
			R.value = {
				x: i - r.inlineSize / 2,
				y: a - r.blockSize / 2,
				width: r.inlineSize,
				height: r.blockSize
			};
		}, {
			box: "border-box",
			rafBatch: !1
		});
		let Y = w(0), ye = g(() => Y.value === 0 ? void 0 : Y.value % 2 == 1 ? "a" : "b"), be = g(() => b.dismiss === "free");
		function X(e) {
			b.dismiss === "locked" && (e.preventDefault(), Y.value += 1);
		}
		let Z = -Infinity;
		O(() => F.open.value, (e) => {
			e && (Z = performance.now());
		}, {
			immediate: !0,
			flush: "sync"
		});
		function xe(e) {
			b.dismiss === "deliberate" && performance.now() - Z < fe ? e.preventDefault() : X(e);
		}
		let Q = j(A, C), Se = l({
			kind: "dialog",
			open: () => F.open.value,
			present: () => W.value || F.open.value,
			element: H,
			emit: () => C("leaveFinished")
		}), Ce = g(() => {
			let { onLeaveFinished: e, ...t } = Q.value;
			return t;
		}), $ = ie(() => F.open.value, () => Q.value.disableOutsidePointerEvents ?? F.modal.value), we = g(() => ({
			"--glass-veil-tier": "var(--glass-veil-dialog)",
			"--radius-ctx": "var(--radius-3xl)",
			"--radius-inset": "var(--space-family)",
			...N.hostStyle.value ?? {},
			...he.value ?? {},
			...K.covered.value ? { zIndex: re(K.index.value) } : {}
		})), Te = g(() => e("fixed z-modal", t("floating"), b.scroll ? "max-h-[calc(100dvh-2rem)] overflow-y-auto" : "", b.class));
		return (e, t) => (S(), _(D(de), { "force-mount": W.value }, {
			default: k(() => [y(n, {
				veil: "",
				opacity: G.value,
				"force-mount": _e.value,
				layer: D(K).index.value
			}, null, 8, [
				"opacity",
				"force-mount",
				"layer"
			]), y(D(ue), x({
				...Ce.value,
				...e.$attrs,
				inert: ge.value,
				disableOutsidePointerEvents: D($).blockOutside.value,
				...D(Se).attrs
			}, {
				"aria-modal": D(F).modal.value ? "true" : void 0,
				"force-mount": W.value,
				class: Te.value,
				style: we.value,
				"data-surface": b.surface,
				"data-slot": "dialog-content",
				onCloseAutoFocus: D(ve),
				"data-dismiss": b.dismiss,
				"data-rebuff": ye.value,
				"data-scroll": b.scroll ? "" : void 0,
				"data-motion": D(N).dataMotion.value,
				onEscapeKeyDown: X,
				onPointerDownOutside: t[0] ||= (e) => {
					D(q).pointerDownOutside(e), D($).letThrough(e) || xe(e);
				},
				onFocusOutside: D(q).focusOutside,
				onInteractOutside: t[1] ||= (e) => D(ae)(e, D(F).triggerElement.value)
			}), {
				default: k(() => [
					v("span", {
						ref_key: "contentAnchorEl",
						ref: V,
						hidden: ""
					}, null, 512),
					be.value ? (S(), _(D(le), {
						key: 0,
						"data-slot": "dialog-close"
					}, {
						default: k(() => [...t[2] ||= [v("svg", {
							class: "w-4 h-4",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"aria-hidden": "true"
						}, [v("path", { d: "M18 6 6 18M6 6l12 12" })], -1), v("span", { class: "sr-only" }, "Close", -1)]]),
						_: 1
					})) : se("", !0),
					T(e.$slots, "default")
				]),
				_: 3
			}, 16, [
				"aria-modal",
				"force-mount",
				"class",
				"style",
				"data-surface",
				"onCloseAutoFocus",
				"data-dismiss",
				"data-rebuff",
				"data-scroll",
				"data-motion",
				"onFocusOutside"
			])]),
			_: 3
		}, 8, ["force-mount"]));
	}
});
//#endregion
export { N as n, P as t };
