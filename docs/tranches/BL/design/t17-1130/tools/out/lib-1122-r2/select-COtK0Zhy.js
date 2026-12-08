import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./DisclosureChevron-of9kGa3i.js";
import { t as n } from "./primitive-B2t2jdqM.js";
import { t as r } from "./selection-DqIULxRG.js";
import { n as i, t as a } from "./leaving-popper-BqHC-jDH.js";
import { t as o } from "./escape-CDFJ2DBW.js";
import { t as s } from "./exit-press-BLhyAe91.js";
import { t as c } from "./leave-finished-CttbISt9.js";
import { i as l, r as u } from "./outside-DvAwLNOn.js";
import { t as d } from "./participation-DihEvLKo.js";
import { t as f } from "./rowClass-DYOXwxhO.js";
import { n as p, t as m } from "./openInput-cLToiTiW.js";
import { computed as h, createBlock as g, createCommentVNode as _, createElementBlock as v, createElementVNode as y, createSlots as b, createVNode as x, defineComponent as S, guardReactiveProps as C, mergeProps as w, normalizeClass as T, normalizeProps as E, openBlock as D, renderSlot as O, shallowRef as k, toDisplayString as A, unref as j, useAttrs as M, useId as N, watch as ee, withCtx as P } from "vue";
import { SelectContent as F, SelectGroup as I, SelectIcon as L, SelectItem as R, SelectItemIndicator as z, SelectItemText as B, SelectLabel as V, SelectPortal as H, SelectRoot as U, SelectScrollDownButton as W, SelectScrollUpButton as G, SelectSeparator as K, SelectTrigger as q, SelectValue as J, SelectViewport as Y, injectSelectRootContext as X, useForwardProps as Z } from "reka-ui";
import { ChevronDown as Q, ChevronUp as te } from "@lucide/vue";
//#endregion
//#region src/components/select/Select.vue
var ne = /* @__PURE__ */ S({
	name: "Select",
	inheritAttrs: !1,
	__name: "Select",
	props: {
		modelValue: {},
		defaultValue: {},
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		nullableValue: {},
		dir: {},
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let n = e, i = t, a = Z(n);
		p();
		function o(e) {
			if (!r(e)) throw TypeError("[glass-ui] Select received a non-scalar value.");
			i("update:modelValue", e);
		}
		return (e, t) => (D(), g(j(U), w({ "data-slot": "select" }, j(a), {
			"onUpdate:modelValue": o,
			"onUpdate:open": t[0] ||= (e) => i("update:open", e)
		}), {
			default: P(() => [O(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), re = /* @__PURE__ */ S({
	name: "SelectValue",
	inheritAttrs: !1,
	__name: "SelectValue",
	props: {
		placeholder: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, r = M(), i = h(() => n(r));
		return (e, n) => (D(), g(j(J), w(i.value, {
			placeholder: t.placeholder,
			class: t.class
		}), b({ _: 2 }, [e.$slots.default ? {
			name: "default",
			fn: P((t) => [O(e.$slots, "default", E(C(t)))]),
			key: "0"
		} : void 0]), 1040, ["placeholder", "class"]));
	}
}), ie = /* @__PURE__ */ S({
	name: "SelectTrigger",
	inheritAttrs: !1,
	__name: "SelectTrigger",
	props: {
		disabled: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(r) {
		let i = r, a = M(), o = m(), s = X(null), c = h(() => {
			let { reference: e, ...t } = n(a);
			return t;
		});
		return (n, r) => (D(), g(j(q), w({
			"data-slot": "select-trigger",
			"data-control-target": ""
		}, c.value, {
			disabled: i.disabled,
			onPointerdown: r[0] ||= (e) => j(o)?.mark("pointer"),
			onKeydown: r[1] ||= (e) => j(o)?.mark("keyboard"),
			class: j(e)("control-surface glass-control-edge glass-capsule-hover h-(--control-h-md)", "tap-squish focus-ring flex w-full cursor-pointer items-center justify-between rounded-pill px-3 py-2 text-dropdown placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-disabled [&>span]:line-clamp-1 transition-control aria-invalid:border-(--destructive) user-invalid:border-(--destructive) focus-visible:aria-invalid:shadow-(--invalid-ring) focus-visible:user-invalid:shadow-(--invalid-ring)", i.class)
		}), {
			default: P(() => [O(n.$slots, "default"), x(j(L), { "as-child": "" }, {
				default: P(() => [x(t, {
					open: j(s)?.open.value ?? !1,
					class: "transition-disclosure data-[turned]:rotate-180 h-4 w-4 shrink-0 opacity-(--select-chevron-opacity)"
				}, null, 8, ["open"])]),
				_: 1
			})]),
			_: 3
		}, 16, ["disabled", "class"]));
	}
}), $ = /* @__PURE__ */ S({
	name: "SelectScrollButton",
	inheritAttrs: !1,
	__name: "SelectScrollButton",
	props: {
		direction: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let r = t, i = M(), a = h(() => n(i)), o = h(() => e("flex min-h-11 cursor-default items-center justify-center", r.class));
		return (e, t) => r.direction === "up" ? (D(), g(j(G), w({ key: 0 }, a.value, { class: o.value }), {
			default: P(() => [O(e.$slots, "default", {}, () => [x(j(te), { class: "h-4 w-4" })])]),
			_: 3
		}, 16, ["class"])) : (D(), g(j(W), w({ key: 1 }, a.value, { class: o.value }), {
			default: P(() => [O(e.$slots, "default", {}, () => [x(j(Q), { class: "h-4 w-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), ae = ["id"], oe = /* @__PURE__ */ S({
	name: "SelectContent",
	inheritAttrs: !1,
	__name: "SelectContent",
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
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside",
		"leaveFinished"
	],
	setup(t, { emit: n }) {
		let r = t, f = n, p = M(), y = X(null), { sheet: b, layer: S } = l(() => y?.open.value ?? !1), C = k(null), I = () => i(y?.triggerElement.value);
		ee(() => b.value && (y?.open.value ?? !1), (e) => {
			if (!e) return;
			let t = I()?.getBoundingClientRect(), n = window.innerHeight, r = !!t && t.bottom > 0 && t.top < n, i = r && Math.min(t.bottom, n) > n / 2;
			C.value = {
				seated: i,
				padTop: r && !i ? Math.max(16, t.bottom + 8) : 16,
				foot: i ? Math.max(16, t.top - 8) : n,
				name: R(y?.triggerElement.value)
			};
		}, {
			flush: "sync",
			immediate: !0
		});
		let L = N();
		function R(e) {
			return e ? e.getAttribute("aria-label")?.trim() || (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t ? e.ownerDocument.getElementById(t)?.textContent?.trim() : "").filter(Boolean).join(" ") || (e.labels?.[0]?.textContent?.trim() ?? "") : "";
		}
		let z = h(() => b.value ? C.value?.name ?? "" : ""), B = { getBoundingClientRect: () => {
			let e = document.documentElement.clientWidth, t = window.innerHeight;
			return C.value?.seated ? new DOMRect(16, Math.min(C.value.foot, t), e - 32, 0) : new DOMRect(0, t, e, 0);
		} }, V = h(() => ({
			...p,
			position: "popper",
			bodyLock: !1,
			...b.value ? {
				side: "top",
				sideOffset: 0,
				align: "start",
				alignOffset: 0,
				avoidCollisions: !1,
				collisionPadding: {
					top: C.value?.padTop ?? 16,
					right: 0,
					bottom: 0,
					left: 0
				}
			} : {
				side: r.side,
				sideOffset: r.sideOffset,
				align: r.align,
				alignOffset: r.alignOffset,
				avoidCollisions: !0,
				collisionPadding: 16
			},
			reference: q.reference.value,
			inert: q.inert.value
		})), U = m(), W = s(() => y?.open.value ?? !1, () => !0), G = c({
			kind: "select",
			open: () => y?.open.value ?? !1,
			emit: () => f("leaveFinished")
		});
		function K(e) {
			W.letThrough(e), f("pointerDownOutside", e);
		}
		let q = a({
			open: () => y?.open.value ?? !1,
			anchor: () => b.value ? B : p.reference ?? i(y?.triggerElement.value),
			trigger: () => y?.triggerElement.value,
			content: () => document.getElementById(y?.contentId ?? ""),
			quiet: () => U?.input.value === "pointer"
		}), J = d({ close: () => {
			y?.open.value && y.onOpenChange(!1);
		} }), Z = o({
			open: () => y?.open.value ?? !1,
			element: () => document.getElementById(y?.contentId ?? ""),
			emit: (e) => f("escapeKeyDown", e),
			close: () => y?.onOpenChange(!1)
		});
		return (t, n) => (D(), g(j(H), null, {
			default: P(() => [j(S) ? (D(), v("div", E(w({ key: 0 }, j(u)("var(--z-popover)", j(J).portalAttrs.value))), null, 16)) : _("", !0), x(j(F), w({
				...V.value,
				...j(J).portalAttrs.value,
				disableOutsidePointerEvents: j(W).blockOutside.value,
				...j(G).attrs
			}, {
				"data-reveal": "menu",
				"data-slot": "select-content",
				"data-form": j(b) ? "sheet" : void 0,
				"data-seated": j(b) && C.value?.seated ? "" : void 0,
				"data-plate": j(b) ? "firm" : void 0,
				"data-open-input": j(U)?.input.value,
				"aria-labelledby": z.value ? j(L) : void 0,
				class: j(e)("relative z-popover overflow-hidden text-popover-foreground glass-reveal", j(b) && !C.value?.seated ? "rounded-t-card" : "rounded-card", "glass-floating glass-field-portal", r.class),
				onCloseAutoFocus: n[0] ||= (e) => (f("closeAutoFocus", e), j(q).closeAutoFocus(e)),
				onEscapeKeyDown: j(Z),
				onPointerDownOutside: K,
				onKeydown: n[1] ||= (e) => j(U)?.mark("keyboard")
			}), {
				default: P(() => [
					z.value ? (D(), v("div", {
						key: 0,
						id: j(L),
						"aria-hidden": "true",
						"data-slot": "select-name",
						class: "menu__label"
					}, A(z.value), 9, ae)) : _("", !0),
					j(b) ? _("", !0) : (D(), g($, {
						key: 1,
						direction: "up"
					})),
					x(j(Y), {
						"data-slot": "select-viewport",
						"data-fade-start": "",
						"data-fade-end": "",
						class: T(j(e)("fading-scroll fading-scroll--y w-full"))
					}, {
						default: P(() => [O(t.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					j(b) ? _("", !0) : (D(), g($, {
						key: 2,
						direction: "down"
					}))
				]),
				_: 3
			}, 16, [
				"data-form",
				"data-seated",
				"data-plate",
				"data-open-input",
				"aria-labelledby",
				"class",
				"onEscapeKeyDown"
			])]),
			_: 3
		}));
	}
}), se = /* @__PURE__ */ S({
	name: "SelectGroup",
	inheritAttrs: !1,
	__name: "SelectGroup",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let r = t, i = M(), a = h(() => n(i));
		return (t, n) => (D(), g(j(I), w(a.value, { class: j(e)("p-1 w-full", r.class) }), {
			default: P(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ce = {
	key: 0,
	"aria-hidden": "true",
	class: "absolute start-2 flex h-3.5 w-3.5 items-center justify-center"
}, le = { class: "flex flex-col gap-0.5 min-w-0" }, ue = /* @__PURE__ */ S({
	name: "SelectItem",
	inheritAttrs: !1,
	__name: "SelectItem",
	props: {
		value: {},
		disabled: { type: Boolean },
		textValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		hideIndicator: { type: Boolean }
	},
	emits: ["select"],
	setup(t, { emit: r }) {
		let i = t, a = r, o = M(), s = h(() => n(o));
		function c(e) {
			a("select", e);
		}
		let l = h(() => i.hideIndicator ? "none" : "start");
		return (t, n) => (D(), g(j(R), w(s.value, {
			value: i.value,
			disabled: i.disabled,
			"text-value": i.textValue,
			class: j(e)(j(f)(l.value), i.class),
			onSelect: c
		}), {
			default: P(() => [l.value === "none" ? _("", !0) : (D(), v("span", ce, [x(j(z), null, {
				default: P(() => [...n[0] ||= [y("span", { class: "inline-block w-2 h-2 rounded-pill bg-current" }, null, -1)]]),
				_: 1
			})])), y("div", le, [x(j(B), null, {
				default: P(() => [O(t.$slots, "default")]),
				_: 3
			}), O(t.$slots, "description")])]),
			_: 3
		}, 16, [
			"value",
			"disabled",
			"text-value",
			"class"
		]));
	}
}), de = /* @__PURE__ */ S({
	name: "SelectLabel",
	inheritAttrs: !1,
	__name: "SelectLabel",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let r = t, i = M(), a = h(() => {
			let { for: e, ...t } = n(i);
			return t;
		});
		return (t, n) => (D(), g(j(V), w(a.value, { class: j(e)("py-1 ps-7 pe-2 text-dropdown-secondary font-semibold", r.class) }), {
			default: P(() => [O(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), fe = /* @__PURE__ */ S({
	name: "SelectSeparator",
	inheritAttrs: !1,
	__name: "SelectSeparator",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let r = t, i = M(), a = h(() => n(i));
		return (t, n) => (D(), g(j(K), w(a.value, { class: j(e)("glass-menu-divider -mx-1 my-1", r.class) }), null, 16, ["class"]));
	}
});
//#endregion
export { oe as a, re as c, se as i, ne as l, de as n, $ as o, ue as r, ie as s, fe as t };
