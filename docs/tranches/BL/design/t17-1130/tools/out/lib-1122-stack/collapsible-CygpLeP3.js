import "./collapsible.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { computed as t, createBlock as n, defineComponent as r, inject as i, mergeProps as a, openBlock as o, provide as s, ref as c, renderSlot as l, unref as u, useAttrs as d, useId as f, watch as p, withCtx as m } from "vue";
import { CollapsibleContent as h, CollapsibleRoot as g, CollapsibleTrigger as _, injectCollapsibleRootContext as v } from "reka-ui";
//#region src/components/_shared/disclosure/disclosure-context.ts
var y = Symbol("glass-disclosure-ids");
function b() {
	let e = f(), t = {
		content: `glass-disclosure-content-${e}`,
		trigger: `glass-disclosure-trigger-${e}`
	};
	return s(y, t), t;
}
function x() {
	let e = i(y);
	if (!e) throw Error("Disclosure trigger and content must be nested in their root or item");
	return e;
}
//#endregion
//#region src/components/collapsible/Collapsible.vue
var S = /* @__PURE__ */ r({
	name: "Collapsible",
	inheritAttrs: !1,
	__name: "Collapsible",
	props: {
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: !1
		},
		disabled: {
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
	emits: ["update:open"],
	setup(r, { emit: i }) {
		let s = r, c = i;
		b();
		let f = d(), p = t(() => {
			let { as: e, asChild: t, "as-child": n, unmountOnHide: r, "unmount-on-hide": i, ...a } = f;
			return a;
		});
		return (t, i) => (o(), n(u(g), a(p.value, {
			as: "div",
			"data-slot": "collapsible",
			"data-disclosure": "collapsible",
			open: r.open,
			"default-open": r.defaultOpen,
			disabled: r.disabled,
			class: u(e)("disclosure", s.class),
			"onUpdate:open": i[0] ||= (e) => c("update:open", e)
		}), {
			default: m(({ open: e }) => [l(t.$slots, "default", { open: e })]),
			_: 3
		}, 16, [
			"open",
			"default-open",
			"disabled",
			"class"
		]));
	}
}), C = /* @__PURE__ */ r({
	name: "CollapsibleTrigger",
	inheritAttrs: !1,
	__name: "CollapsibleTrigger",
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
	setup(r) {
		let i = r, s = x(), c = d(), f = t(() => {
			let { as: e, ...t } = c;
			return t;
		});
		return (t, c) => (o(), n(u(_), a(f.value, {
			as: "button",
			"as-child": r.asChild,
			"data-slot": "collapsible-trigger",
			"data-disclosure": "collapsible",
			id: u(s).trigger,
			"aria-controls": u(s).content,
			class: u(e)("disclosure-trigger", i.class)
		}), {
			default: m(() => [l(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"id",
			"aria-controls",
			"class"
		]));
	}
}), w = /* @__PURE__ */ r({
	name: "CollapsibleContent",
	inheritAttrs: !1,
	__name: "CollapsibleContent",
	props: {
		forceMount: {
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
	setup(r) {
		let i = r, s = x(), f = v();
		f.contentId = s.content;
		let g = c(!1);
		p(f.open, () => {
			g.value = !0;
		});
		let _ = d(), y = t(() => {
			let { as: e, asChild: t, "as-child": n, ...r } = _;
			return r;
		});
		return (t, c) => (o(), n(u(h), a(y.value, {
			as: "div",
			"data-slot": "collapsible-content",
			"data-disclosure": "collapsible",
			"force-mount": r.forceMount,
			id: u(s).content,
			role: "region",
			"aria-labelledby": u(s).trigger,
			"data-armed": g.value || void 0,
			class: u(e)("disclosure-content", i.class)
		}), {
			default: m(() => [l(t.$slots, "default")]),
			_: 3
		}, 16, [
			"force-mount",
			"id",
			"aria-labelledby",
			"data-armed",
			"class"
		]));
	}
});
//#endregion
export { x as a, b as i, C as n, S as r, w as t };
