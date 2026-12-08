import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { t as n } from "./selection-DqIULxRG.js";
import { n as r, t as i } from "./leaving-popper-BqHC-jDH.js";
import { t as a } from "./content-NUTl56EW.js";
import { t as o } from "./escape-CDFJ2DBW.js";
import { t as s } from "./leave-finished-CttbISt9.js";
import { a as c, i as l, r as u } from "./outside-DvAwLNOn.js";
import { t as d } from "./participation-DihEvLKo.js";
import { t as f } from "./shortcuts-DXJ_GPw2.js";
import { i as p, n as m, r as h } from "./DropdownMenuTrigger-CgtZgqU7.js";
import { computed as g, createBlock as _, createCommentVNode as v, createElementBlock as y, createElementVNode as b, createVNode as x, defineComponent as S, guardReactiveProps as C, mergeProps as w, normalizeProps as T, openBlock as E, ref as D, renderSlot as O, resolveDynamicComponent as k, unref as A, useAttrs as j, withCtx as M } from "vue";
import { ContextMenuCheckboxItem as N, ContextMenuContent as P, ContextMenuGroup as F, ContextMenuItem as I, ContextMenuItemIndicator as L, ContextMenuLabel as R, ContextMenuPortal as z, ContextMenuRadioGroup as B, ContextMenuRadioItem as V, ContextMenuRoot as H, ContextMenuSeparator as U, ContextMenuSub as ee, ContextMenuSubContent as te, ContextMenuSubTrigger as ne, ContextMenuTrigger as re, DropdownMenuCheckboxItem as W, DropdownMenuContent as G, DropdownMenuGroup as K, DropdownMenuItem as q, DropdownMenuItemIndicator as J, DropdownMenuLabel as Y, DropdownMenuPortal as X, DropdownMenuRadioGroup as ie, DropdownMenuRadioItem as ae, DropdownMenuRoot as oe, DropdownMenuSeparator as se, DropdownMenuSub as ce, DropdownMenuSubContent as le, DropdownMenuSubTrigger as ue, DropdownMenuTrigger as de, injectContextMenuRootContext as fe, injectDropdownMenuRootContext as Z, useForwardPropsEmits as pe } from "reka-ui";
import { Check as me, ChevronRight as he } from "@lucide/vue";
import { unrefElement as Q } from "@vueuse/core";
//#region src/components/menu/family-click.ts
var ge = {
	trigger: "click",
	parts: {
		Trigger: de,
		Portal: X,
		Content: G,
		Item: q,
		CheckboxItem: W,
		RadioItem: ae,
		RadioGroup: ie,
		Group: K,
		Separator: se,
		Label: Y,
		Sub: ce,
		SubTrigger: ue,
		SubContent: le,
		ItemIndicator: J
	},
	injectRoot: () => Z(null)
}, _e = /* @__PURE__ */ S({
	name: "DropdownMenu",
	inheritAttrs: !1,
	__name: "DropdownMenu",
	props: {
		dir: {},
		modal: {
			type: Boolean,
			default: !1
		},
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = t;
		return m(ge), (t, r) => (E(), _(A(oe), {
			"data-slot": "menu",
			"data-menu-trigger": "click",
			open: e.open,
			"default-open": e.defaultOpen ?? !1,
			dir: e.dir,
			modal: e.modal,
			"onUpdate:open": r[0] ||= (e) => n("update:open", e)
		}, {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 8, [
			"open",
			"default-open",
			"dir",
			"modal"
		]));
	}
}), ve = {
	trigger: "context",
	parts: {
		Trigger: re,
		Portal: z,
		Content: P,
		Item: I,
		CheckboxItem: N,
		RadioItem: V,
		RadioGroup: B,
		Group: F,
		Separator: U,
		Label: R,
		Sub: ee,
		SubTrigger: ne,
		SubContent: te,
		ItemIndicator: L
	},
	injectRoot: () => fe(null)
}, ye = /* @__PURE__ */ S({
	name: "ContextMenu",
	inheritAttrs: !1,
	__name: "ContextMenu",
	props: {
		dir: {},
		modal: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = t;
		return m(ve), (t, r) => (E(), _(A(H), {
			"data-slot": "menu",
			"data-menu-trigger": "context",
			dir: e.dir,
			modal: e.modal,
			"onUpdate:open": r[0] ||= (e) => n("update:open", e)
		}, {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 8, ["dir", "modal"]));
	}
}), be = /* @__PURE__ */ S({
	name: "DropdownMenuContent",
	inheritAttrs: !1,
	__name: "DropdownMenuContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		side: { default: "bottom" },
		sideOffset: { default: 4 },
		align: { default: "start" },
		alignOffset: { default: 0 }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus",
		"leaveFinished"
	],
	setup(e, { emit: t }) {
		let n = e, c = t, p = j(), m = g(() => {
			let { loop: e, ...t } = p;
			return t;
		}), b = h(), x = b.parts.Content, S = b.parts.Portal, C = g(() => b.trigger === "context" ? {
			alignOffset: n.alignOffset,
			avoidCollisions: !0,
			collisionPadding: 16
		} : {
			side: n.side,
			sideOffset: n.sideOffset,
			align: n.align,
			alignOffset: n.alignOffset,
			avoidCollisions: !0,
			collisionPadding: 16
		}), N = b.injectRoot();
		f(() => (N?.open.value ?? !1) && (N?.modal.value ?? !1));
		let P = d({ close: () => {
			N?.open.value && N.onOpenChange(!1);
		} }), { sheet: F, layer: I } = l(() => N?.open.value ?? !1, () => N?.modal.value ?? !1), L = g(() => F.value && "data-glass-dock-portal" in P.portalAttrs.value), R = s({
			kind: "menu",
			open: () => N?.open.value ?? !1,
			emit: () => c("leaveFinished")
		}), z = b.trigger === "context" ? null : Z(null), B = D(), V = i({
			open: () => N?.open.value ?? !1,
			anchor: () => p.reference ?? r(z?.triggerElement.value),
			trigger: () => z?.triggerElement.value,
			content: () => Q(B)
		}), H = o({
			open: () => N?.open.value ?? !1,
			element: () => Q(B),
			emit: (e) => c("escapeKeyDown", e),
			close: () => N?.onOpenChange(!1)
		}), U = g(() => a({
			role: "menu",
			slot: "menu-content",
			dock: P.portalAttrs.value,
			class: n.class
		}));
		return (e, t) => (E(), _(k(A(S)), null, {
			default: M(() => [A(I) ? (E(), y("div", T(w({ key: 0 }, A(u)("var(--z-popover)", A(P).portalAttrs.value))), null, 16)) : v("", !0), (E(), _(k(A(x)), w({
				...C.value,
				...m.value,
				reference: A(V).reference.value,
				...U.value,
				...A(R).attrs
			}, {
				"data-plate": L.value ? "firm" : void 0,
				inert: A(V).inert.value,
				ref_key: "contentRef",
				ref: B,
				onEscapeKeyDown: A(H),
				onPointerDownOutside: t[0] ||= (e) => c("pointerDownOutside", e),
				onFocusOutside: t[1] ||= (e) => c("focusOutside", e),
				onInteractOutside: t[2] ||= (e) => (c("interactOutside", e), A(N)?.modal.value || A(V).outside(e)),
				onCloseAutoFocus: t[3] ||= (e) => (c("closeAutoFocus", e), A(V).closeAutoFocus(e))
			}), {
				default: M(() => [O(e.$slots, "default")]),
				_: 3
			}, 16, [
				"data-plate",
				"inert",
				"onEscapeKeyDown"
			]))]),
			_: 3
		}));
	}
}), $ = /* @__PURE__ */ S({
	name: "DropdownMenuGroup",
	inheritAttrs: !1,
	__name: "DropdownMenuGroup",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n, i = j(), a = g(() => t(i)), o = p("Group");
		return (t, n) => (E(), _(k(A(o)), w(a.value, {
			as: "div",
			"data-slot": "menu-group",
			class: A(e)(r.class)
		}), {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xe = /* @__PURE__ */ S({
	name: "DropdownMenuRadioGroup",
	inheritAttrs: !1,
	__name: "DropdownMenuRadioGroup",
	props: {
		modelValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(r, { emit: i }) {
		let a = r, o = i, s = j(), c = g(() => t(s)), l = p("RadioGroup");
		function u(e) {
			if (!n(e)) throw TypeError("[glass-ui] DropdownMenuRadioGroup received a non-scalar value.");
			o("update:modelValue", e);
		}
		return (t, n) => (E(), _(k(A(l)), w(c.value, {
			as: "div",
			"model-value": r.modelValue,
			"data-slot": "menu-radio-group",
			class: A(e)(a.class),
			"onUpdate:modelValue": u
		}), {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, ["model-value", "class"]));
	}
}), Se = /* @__PURE__ */ S({
	name: "DropdownMenuItem",
	inheritAttrs: !1,
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			default: !1
		},
		textValue: {},
		inset: {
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
	emits: ["select"],
	setup(n, { emit: r }) {
		let i = n, a = r, o = j(), s = g(() => t(o)), c = p("Item");
		function l(e) {
			(o["aria-current"] ?? o.ariaCurrent) !== "page" && a("select", e);
		}
		return (t, r) => (E(), _(k(A(c)), w(s.value, {
			as: "div",
			disabled: n.disabled,
			"text-value": n.textValue,
			"data-slot": "menu-item",
			"data-inset": n.inset ? "" : void 0,
			class: A(e)("menu__item interactive-item glass-menu-row", i.class),
			onSelect: l
		}), {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, [
			"disabled",
			"text-value",
			"data-inset",
			"class"
		]));
	}
}), Ce = { class: "menu__indicator" }, we = /* @__PURE__ */ S({
	name: "DropdownMenuCheckboxItem",
	inheritAttrs: !1,
	__name: "DropdownMenuCheckboxItem",
	props: {
		modelValue: {
			type: [Boolean, String],
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		textValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["select", "update:modelValue"],
	setup(n, { emit: r }) {
		let i = n, a = r, o = j(), s = g(() => t(o)), c = p("CheckboxItem"), l = p("ItemIndicator");
		return (t, r) => (E(), _(k(A(c)), w(s.value, {
			as: "div",
			"model-value": n.modelValue,
			disabled: n.disabled,
			"text-value": n.textValue,
			"data-slot": "menu-checkbox-item",
			"data-indicator": "wide",
			class: A(e)("menu__item interactive-item glass-menu-row", i.class),
			onSelect: r[0] ||= (e) => a("select", e),
			"onUpdate:modelValue": r[1] ||= (e) => a("update:modelValue", e)
		}), {
			default: M(() => [b("span", Ce, [(E(), _(k(A(l)), null, {
				default: M(() => [x(A(me), { "aria-hidden": "true" })]),
				_: 1
			}))]), O(t.$slots, "default")]),
			_: 3
		}, 16, [
			"model-value",
			"disabled",
			"text-value",
			"class"
		]));
	}
}), Te = { class: "menu__indicator" }, Ee = /* @__PURE__ */ S({
	name: "DropdownMenuRadioItem",
	inheritAttrs: !1,
	__name: "DropdownMenuRadioItem",
	props: {
		value: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		textValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["select"],
	setup(n, { emit: r }) {
		let i = n, a = r, o = j(), s = g(() => t(o)), c = p("RadioItem"), l = p("ItemIndicator");
		return (t, r) => (E(), _(k(A(c)), w(s.value, {
			as: "div",
			value: n.value,
			disabled: n.disabled,
			"text-value": n.textValue,
			"data-slot": "menu-radio-item",
			"data-indicator": "start",
			class: A(e)("menu__item interactive-item glass-menu-row", i.class),
			onSelect: r[0] ||= (e) => a("select", e)
		}), {
			default: M(() => [b("span", Te, [(E(), _(k(A(l)), null, {
				default: M(() => [...r[1] ||= [b("span", { class: "menu__radio-dot" }, null, -1)]]),
				_: 1
			}))]), O(t.$slots, "default")]),
			_: 3
		}, 16, [
			"value",
			"disabled",
			"text-value",
			"class"
		]));
	}
}), De = /* @__PURE__ */ S({
	name: "DropdownMenuShortcut",
	inheritAttrs: !1,
	__name: "DropdownMenuShortcut",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n, i = j(), a = g(() => t(i));
		return (t, n) => (E(), y("span", w(a.value, {
			"data-slot": "menu-shortcut",
			class: A(e)("menu__shortcut", r.class)
		}), [O(t.$slots, "default")], 16));
	}
}), Oe = /* @__PURE__ */ S({
	name: "DropdownMenuSeparator",
	inheritAttrs: !1,
	__name: "DropdownMenuSeparator",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n, i = j(), a = g(() => t(i)), o = p("Separator");
		return (t, n) => (E(), _(k(A(o)), w(a.value, {
			as: "div",
			"data-slot": "menu-separator",
			class: A(e)("glass-menu-divider -mx-1 my-1", r.class)
		}), null, 16, ["class"]));
	}
}), ke = /* @__PURE__ */ S({
	name: "DropdownMenuLabel",
	inheritAttrs: !1,
	__name: "DropdownMenuLabel",
	props: {
		inset: {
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
	setup(n) {
		let r = n, i = j(), a = g(() => t(i)), o = p("Label");
		return (t, i) => (E(), _(k(A(o)), w(a.value, {
			as: "div",
			"data-slot": "menu-label",
			"data-inset": n.inset ? "" : void 0,
			class: A(e)("menu__label", r.class)
		}), {
			default: M(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, ["data-inset", "class"]));
	}
}), Ae = /* @__PURE__ */ S({
	name: "DropdownMenuSub",
	inheritAttrs: !1,
	__name: "DropdownMenuSub",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = p("Sub"), a = pe(n, r);
		return (e, t) => (E(), _(k(A(i)), T(C(A(a))), {
			default: M(() => [O(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), je = /* @__PURE__ */ S({
	name: "DropdownMenuSubTrigger",
	inheritAttrs: !1,
	__name: "DropdownMenuSubTrigger",
	props: {
		disabled: {
			type: Boolean,
			default: !1
		},
		textValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(n) {
		let r = n, i = j(), a = g(() => t(i)), o = p("SubTrigger");
		return (t, i) => (E(), _(k(A(o)), w(a.value, {
			as: "div",
			disabled: n.disabled,
			"text-value": n.textValue,
			"data-slot": "menu-sub-trigger",
			class: A(e)("menu__sub-trigger interactive-item glass-menu-row", r.class)
		}), {
			default: M(() => [O(t.$slots, "default"), x(A(he), {
				class: "menu__sub-chevron",
				"aria-hidden": "true"
			})]),
			_: 3
		}, 16, [
			"disabled",
			"text-value",
			"class"
		]));
	}
}), Me = /* @__PURE__ */ S({
	name: "DropdownMenuSubContent",
	inheritAttrs: !1,
	__name: "DropdownMenuSubContent",
	props: {
		sideOffset: { default: 0 },
		alignOffset: { default: 0 },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"entryFocus",
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = j(), s = g(() => {
			let { side: e, align: t, loop: n, ...r } = i;
			return r;
		}), l = p("SubContent"), u = p("Portal"), f = h().injectRoot(), m = d(), v = c(() => f?.open.value ?? !1), y = g(() => v.value && "data-glass-dock-portal" in m.portalAttrs.value), b = D(), x = o({
			open: () => f?.open.value ?? !1,
			element: () => Q(b),
			emit: (e) => r("escapeKeyDown", e),
			close: () => f?.onOpenChange(!1)
		}), S = g(() => a({
			role: "menu",
			slot: "menu-sub-content",
			dock: m.portalAttrs.value,
			class: n.class
		}));
		return (t, n) => (E(), _(k(A(u)), null, {
			default: M(() => [(E(), _(k(A(l)), w({
				ref_key: "contentRef",
				ref: b
			}, {
				...s.value,
				...S.value
			}, {
				"side-offset": e.sideOffset,
				"align-offset": e.alignOffset,
				"avoid-collisions": !0,
				"data-plate": y.value ? "firm" : void 0,
				inert: A(f)?.open.value ? void 0 : "",
				onEscapeKeyDown: A(x),
				onPointerDownOutside: n[0] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: n[1] ||= (e) => r("focusOutside", e),
				onInteractOutside: n[2] ||= (e) => r("interactOutside", e),
				onOpenAutoFocus: n[3] ||= (e) => r("openAutoFocus", e),
				onCloseAutoFocus: n[4] ||= (e) => r("closeAutoFocus", e),
				onEntryFocus: n[5] ||= (e) => r("entryFocus", e)
			}), {
				default: M(() => [O(t.$slots, "default")]),
				_: 3
			}, 16, [
				"side-offset",
				"align-offset",
				"data-plate",
				"inert",
				"onEscapeKeyDown"
			]))]),
			_: 3
		}));
	}
});
//#endregion
export { Oe as a, we as c, $ as d, be as f, ke as i, Se as l, _e as m, je as n, De as o, ye as p, Ae as r, Ee as s, Me as t, xe as u };
