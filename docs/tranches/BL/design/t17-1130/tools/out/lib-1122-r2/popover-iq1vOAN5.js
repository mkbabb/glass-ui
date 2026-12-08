import { n as e, t } from "./leaving-popper-BqHC-jDH.js";
import { t as n } from "./content-NUTl56EW.js";
import { t as r } from "./escape-CDFJ2DBW.js";
import { t as i } from "./exit-press-BLhyAe91.js";
import { t as a } from "./leave-finished-CttbISt9.js";
import { r as o } from "./root-scroll-lock-hPwz1o9z.js";
import { i as s, r as c } from "./outside-DvAwLNOn.js";
import { t as l } from "./createContext-BhkE9mLH.js";
import { t as u } from "./participation-DihEvLKo.js";
import { t as d } from "./shortcuts-DXJ_GPw2.js";
import { computed as f, createBlock as p, createCommentVNode as m, createElementBlock as h, defineComponent as g, mergeProps as _, normalizeProps as ee, onBeforeUnmount as te, openBlock as v, ref as y, renderSlot as b, resolveDynamicComponent as x, unref as S, useAttrs as C, watch as w, withCtx as T } from "vue";
import { HoverCardContent as ne, HoverCardPortal as E, HoverCardRoot as D, HoverCardTrigger as O, PopoverContent as k, PopoverPortal as A, PopoverRoot as j, PopoverTrigger as M, Slot as N, injectHoverCardRootContext as re, injectPopoverRootContext as P } from "reka-ui";
import { unrefElement as F } from "@vueuse/core";
//#region src/components/popover/popoverContext.ts
var I = l("glass-ui:popover-union"), L = I.provide, R = I.use, z = /* @__PURE__ */ g({
	name: "Popover",
	inheritAttrs: !1,
	__name: "Popover",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: !1
		},
		trigger: { default: "click" },
		openDelay: { default: 250 },
		closeDelay: { default: 150 },
		keepDockOpen: {
			type: Boolean,
			default: !1
		},
		modal: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = y(n.open ?? n.defaultOpen);
		w(() => n.open, (e) => {
			e !== void 0 && (i.value = e);
		});
		let a = f(() => n.open ?? i.value);
		function o(e) {
			n.open === void 0 && (i.value = e), r("update:open", e);
		}
		let s = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches, c = f(() => n.trigger === "hover" && !s);
		return L({
			usesHoverRoot: c,
			modal: f(() => n.modal)
		}), u({
			hold: () => a.value && n.keepDockOpen,
			close: () => {
				a.value && o(!1);
			}
		}), (t, n) => c.value ? (v(), p(S(D), {
			key: 0,
			"data-slot": "popover",
			open: a.value,
			"open-delay": e.openDelay,
			"close-delay": e.closeDelay,
			"onUpdate:open": o
		}, {
			default: T(() => [b(t.$slots, "default")]),
			_: 3
		}, 8, [
			"open",
			"open-delay",
			"close-delay"
		])) : (v(), p(S(j), {
			key: 1,
			"data-slot": "popover",
			open: a.value,
			"onUpdate:open": o
		}, {
			default: T(() => [b(t.$slots, "default")]),
			_: 3
		}, 8, ["open"]));
	}
}), B = ["aria-controls"], V = /* @__PURE__ */ g({
	name: "PopoverTrigger",
	inheritAttrs: !1,
	__name: "PopoverTrigger",
	props: {
		asChild: {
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
	setup(e) {
		let t = e, n = C(), r = f(() => {
			let { as: e, reference: r, ...i } = n;
			return t.asChild ? i : {
				...i,
				type: "button"
			};
		}), i = R(), a = f(() => i?.usesHoverRoot.value ?? !1), o = P(null), s = f(() => o?.open.value && o.contentId ? o.contentId : void 0);
		return (n, i) => a.value ? (v(), p(S(O), _({ key: 0 }, r.value, {
			as: "button",
			"as-child": e.asChild,
			class: t.class
		}), {
			default: T(() => [b(n.$slots, "default")]),
			_: 3
		}, 16, ["as-child", "class"])) : (v(), p(S(M), _({ key: 1 }, r.value, {
			as: "button",
			"as-child": "",
			class: t.class
		}), {
			default: T(() => [e.asChild ? (v(), p(S(N), {
				key: 0,
				"aria-controls": s.value
			}, {
				default: T(() => [b(n.$slots, "default")]),
				_: 3
			}, 8, ["aria-controls"])) : (v(), h("button", {
				key: 1,
				type: "button",
				"aria-controls": s.value
			}, [b(n.$slots, "default")], 8, B))]),
			_: 3
		}, 16, ["class"]));
	}
}), ie = "[data-slot=\"overlay-outside\"], [aria-live], [role=\"status\"], [role=\"alert\"], [role=\"log\"], [data-reka-focus-guard]", H = /* @__PURE__ */ g({
	name: "PopoverContent",
	inheritAttrs: !1,
	__name: "PopoverContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		reference: {},
		portal: {
			type: Boolean,
			default: !0
		},
		ariaLabel: {},
		side: { default: "bottom" },
		sideOffset: { default: 4 },
		align: { default: "center" },
		alignOffset: { default: 0 }
	},
	emits: [
		"leaveFinished",
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(l, { emit: g }) {
		let D = l, O = g, j = C(), M = f(() => ({
			side: D.side,
			sideOffset: D.sideOffset,
			align: D.align,
			alignOffset: D.alignOffset,
			reference: D.reference ?? q.value,
			avoidCollisions: !0,
			collisionPadding: 16
		})), N = (e, { slots: t }) => t.default?.(), I = R(), L = f(() => I?.usesHoverRoot.value ?? !1), z = f(() => D.portal ? L.value ? E : A : N), B = f(() => L.value ? ne : k), V = f(() => (I?.modal.value ?? !1) && !L.value), H = f(() => ({
			"aria-label": D.ariaLabel,
			...L.value ? { role: "group" } : {},
			...V.value ? { "aria-modal": "true" } : {}
		})), U = P(null);
		d(() => V.value && (U?.open.value ?? !1));
		let { layer: W } = s(() => !L.value && (U?.open.value ?? !1), () => V.value), G = re(null), K = a({
			kind: () => L.value ? "hover-card" : "popover",
			open: () => (L.value ? G?.open.value : U?.open.value) ?? !1,
			emit: () => O("leaveFinished")
		}), q = f(() => {
			if (!D.reference) {
				if (L.value) return G?.triggerElement?.value ?? void 0;
				if (!(!U || U.hasCustomAnchor.value)) return U.triggerElement.value ?? void 0;
			}
		}), J = u(), ae = f(() => n({
			role: "panel",
			slot: "popover-content",
			dock: J.portalAttrs.value,
			class: D.class
		})), Y = i(() => !L.value && (U?.open.value ?? !1), () => V.value);
		o(() => Y.blockOutside.value);
		function oe(e) {
			L.value || Y.letThrough(e), O("pointerDownOutside", e);
		}
		function se(e) {
			let t = /* @__PURE__ */ new Set([e, ...document.querySelectorAll(ie)]), n = /* @__PURE__ */ new Set();
			for (let e of t) for (let t = e.parentElement; t && !n.has(t); t = t.parentElement) n.add(t);
			let r = [], i = (e) => {
				for (let a of e.children) t.has(a) || (n.has(a) ? i(a) : a.hasAttribute("inert") || (a.setAttribute("inert", ""), r.push(a)));
			};
			i(document.body);
			let a = (t) => {
				let n = t.relatedTarget;
				t.target.closest("[data-reka-focus-guard]") && n instanceof HTMLElement && e.contains(n) && n.focus({ preventScroll: !0 });
			};
			return document.addEventListener("focusin", a, !0), () => {
				r.forEach((e) => e.removeAttribute("inert")), document.removeEventListener("focusin", a, !0);
			};
		}
		let X = y(), Z, Q = () => {
			Z?.(), Z = void 0;
		};
		w(() => Y.blockOutside.value, (e) => e || Q(), { flush: "sync" }), w(() => Y.blockOutside.value && F(X), (e) => {
			Q(), e instanceof Element && (Z = se(e));
		}, { flush: "post" }), te(Q);
		let $ = t({
			open: () => (L.value ? G?.open.value : U?.open.value) ?? !1,
			anchor: () => D.reference ?? e(q.value),
			trigger: () => L.value ? void 0 : U?.triggerElement.value,
			content: () => F(X)
		}), ce = r({
			open: () => (L.value ? G?.open.value : U?.open.value) ?? !1,
			element: () => F(X),
			emit: (e) => O("escapeKeyDown", e),
			close: () => L.value ? G?.onDismiss() : U?.onOpenChange(!1)
		});
		return (e, t) => (v(), p(x(z.value), null, {
			default: T(() => [S(W) || S(Y).blockOutside.value ? (v(), h("div", ee(_({ key: 0 }, S(c)("var(--z-popover)", S(J).portalAttrs.value))), null, 16)) : m("", !0), (v(), p(x(B.value), _({
				ref_key: "contentRef",
				ref: X
			}, {
				...M.value,
				reference: S($).reference.value,
				...S(j),
				...H.value,
				...ae.value,
				...S(K).attrs,
				inert: L.value ? void 0 : S($).inert.value
			}, {
				onEscapeKeyDown: S(ce),
				onPointerDownOutside: oe,
				onFocusOutside: t[0] ||= (e) => O("focusOutside", e),
				onInteractOutside: t[1] ||= (e) => (O("interactOutside", e), V.value || S($).outside(e)),
				onOpenAutoFocus: t[2] ||= (e) => O("openAutoFocus", e),
				onCloseAutoFocus: t[3] ||= (e) => (O("closeAutoFocus", e), S($).closeAutoFocus(e))
			}), {
				default: T(() => [b(e.$slots, "default")]),
				_: 3
			}, 16, ["onEscapeKeyDown"]))]),
			_: 3
		}));
	}
});
//#endregion
export { V as n, z as r, H as t };
