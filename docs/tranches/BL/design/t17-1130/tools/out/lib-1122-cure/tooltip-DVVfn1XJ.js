import { t as e } from "./content-NUTl56EW.js";
import { t } from "./escape-CDFJ2DBW.js";
import { t as n } from "./leave-finished-CttbISt9.js";
import { t as r } from "./participation-DihEvLKo.js";
import { computed as i, createBlock as a, createVNode as o, defineComponent as s, mergeProps as c, openBlock as l, ref as u, renderSlot as d, unref as f, useAttrs as p, withCtx as m } from "vue";
import { TooltipContent as h, TooltipPortal as g, TooltipProvider as _, TooltipRoot as v, TooltipTrigger as y, injectTooltipRootContext as b } from "reka-ui";
import { unrefElement as x } from "@vueuse/core";
//#endregion
//#region src/components/tooltip/Tooltip.vue
var S = /* @__PURE__ */ s({
	name: "Tooltip",
	inheritAttrs: !1,
	__name: "Tooltip",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: !1
		},
		delayDuration: {},
		disabled: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (l(), a(f(v), {
			"data-slot": "tooltip",
			open: e.open,
			"default-open": e.defaultOpen,
			"delay-duration": e.delayDuration,
			disabled: e.disabled,
			"ignore-non-keyboard-focus": "",
			"onUpdate:open": r[0] ||= (e) => n("update:open", e)
		}, {
			default: m(() => [d(t.$slots, "default")]),
			_: 3
		}, 8, [
			"open",
			"default-open",
			"delay-duration",
			"disabled"
		]));
	}
}), C = /* @__PURE__ */ s({
	name: "TooltipContent",
	inheritAttrs: !1,
	__name: "TooltipContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		side: { default: "top" },
		sideOffset: { default: 4 },
		align: { default: "center" },
		alignOffset: { default: 0 }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"leaveFinished"
	],
	setup(s, { emit: _ }) {
		let v = s, y = _, S = p(), C = i(() => ({ ...S })), w = i(() => ({
			side: v.side,
			sideOffset: v.sideOffset,
			align: v.align,
			alignOffset: v.alignOffset,
			avoidCollisions: !0,
			collisionPadding: 16
		})), T = b(), E = r({ close: () => T.onClose() }), D = n({
			kind: "tooltip",
			open: () => T.open.value,
			emit: () => y("leaveFinished")
		}), O = u(), k = t({
			open: () => T.open.value,
			element: () => x(O),
			emit: (e) => y("escapeKeyDown", e),
			close: () => T.onClose()
		}), A = i(() => e({
			role: "hint",
			slot: "tooltip-content",
			dock: E.portalAttrs.value,
			class: v.class
		}));
		return (e, t) => (l(), a(f(g), null, {
			default: m(() => [o(f(h), c({
				...w.value,
				...C.value,
				...A.value,
				...f(D).attrs
			}, {
				ref_key: "contentRef",
				ref: O,
				onEscapeKeyDown: f(k),
				onPointerDownOutside: t[0] ||= (e) => y("pointerDownOutside", e)
			}), {
				default: m(() => [d(e.$slots, "default")]),
				_: 3
			}, 16, ["onEscapeKeyDown"])]),
			_: 3
		}));
	}
}), w = /* @__PURE__ */ s({
	name: "TooltipTrigger",
	inheritAttrs: !1,
	__name: "TooltipTrigger",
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
		let t = e, n = p(), r = i(() => {
			let { as: e, reference: r, ...i } = n;
			return t.asChild ? i : {
				...i,
				type: "button"
			};
		});
		return (n, i) => (l(), a(f(y), c(r.value, {
			as: "button",
			"as-child": e.asChild,
			class: t.class
		}), {
			default: m(() => [d(n.$slots, "default")]),
			_: 3
		}, 16, ["as-child", "class"]));
	}
}), T = /* @__PURE__ */ s({
	name: "TooltipProvider",
	inheritAttrs: !1,
	__name: "TooltipProvider",
	props: {
		delayDuration: { default: 700 },
		skipDelayDuration: { default: 300 }
	},
	setup(e) {
		return (t, n) => (l(), a(f(_), {
			"delay-duration": e.delayDuration,
			"skip-delay-duration": e.skipDelayDuration
		}, {
			default: m(() => [d(t.$slots, "default")]),
			_: 3
		}, 8, ["delay-duration", "skip-delay-duration"]));
	}
});
//#endregion
export { S as i, w as n, C as r, T as t };
