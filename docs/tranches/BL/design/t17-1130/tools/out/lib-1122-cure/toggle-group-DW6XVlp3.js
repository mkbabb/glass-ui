import "./toggle-group.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./useBarShape-CmP35Z8o.js";
import { t as n } from "./control-DJp15L4U.js";
import { t as r } from "./createContext-BhkE9mLH.js";
import { t as i } from "./useSelectionGroup-B-pRJPrn.js";
import { computed as a, createElementBlock as o, defineComponent as s, mergeModels as c, mergeProps as l, onBeforeUnmount as u, onMounted as d, openBlock as f, ref as p, renderSlot as m, shallowRef as h, triggerRef as g, unref as _, useModel as v } from "vue";
//#region src/components/toggle-group/context.ts
var y = r("glass-ui:toggle-group");
function b(e) {
	y.provide(e);
}
var x = y.use, S = [
	"role",
	"data-type",
	"data-size",
	"data-orientation"
], C = /* @__PURE__ */ s({
	name: "ToggleGroup",
	__name: "ToggleGroup",
	props: /*@__PURE__*/ c({
		type: {},
		orientation: { default: "horizontal" },
		size: { default: "md" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		invalid: { type: Boolean },
		disabled: { type: Boolean }
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(t) {
		let r = t, s = v(t, "modelValue"), c = p(null), u = h([]);
		function d(e) {
			return [...e].sort((e, t) => {
				if (!e.el || !t.el) return 0;
				let n = e.el.compareDocumentPosition(t.el);
				return n & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
			});
		}
		let y = a(() => d(u.value)), x = a(() => y.value.map((e) => ({
			value: e.value,
			disabled: e.disabled()
		}))), C = a(() => y.value.map((e) => e.el).filter((e) => !!e)), w = i({
			options: x,
			model: s,
			mode: a(() => r.type),
			vertical: a(() => r.orientation === "vertical"),
			activation: a(() => r.type === "single" ? "automatic" : "manual"),
			containerRef: c,
			buttonRefs: C
		});
		return b({
			register(e) {
				u.value.push(e), g(u);
			},
			unregister(e) {
				let t = u.value.indexOf(e);
				t >= 0 && u.value.splice(t, 1), g(u);
			},
			isSelected: (e) => w.isSelected(e),
			itemAttrs: (e) => w.itemAttrs(e),
			tabindex: (e) => w.rovingTabindex(y.value.indexOf(e)),
			select: (e) => w.select(e.value, y.value.indexOf(e)),
			disabled: a(() => r.disabled ?? !1)
		}), (t, i) => (f(), o("div", l({
			ref_key: "containerRef",
			ref: c,
			"data-slot": "toggle-group",
			class: _(e)("toggle-group", r.class),
			role: _(w).groupRole.value,
			"data-type": r.type,
			"data-size": r.size,
			"data-orientation": r.orientation
		}, _(n)(r.invalid), { onKeydown: i[0] ||= (...e) => _(w).onKeydown && _(w).onKeydown(...e) }), [m(t.$slots, "default")], 16, S));
	}
}), w = [
	"data-state",
	"data-shape",
	"disabled",
	"tabindex"
], T = /* @__PURE__ */ s({
	name: "ToggleGroupItem",
	__name: "ToggleGroupItem",
	props: {
		value: {},
		disabled: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(n) {
		let r = n, i = p(null), s = t(i), c = x(), h = {
			get value() {
				return r.value;
			},
			disabled: () => r.disabled === !0 || (c?.disabled.value ?? !1),
			el: null
		};
		d(() => {
			h.el = i.value, c?.register(h);
		}), u(() => c?.unregister(h));
		let g = a(() => c?.isSelected(r.value) ?? !1), v = a(() => h.disabled());
		return (t, n) => (f(), o("button", l({
			ref_key: "el",
			ref: i,
			type: "button",
			"data-slot": "toggle-group-item",
			class: _(e)("toggle-group__item control-surface glass-control-edge glass-capsule-hover focus-ring", r.class),
			"data-state": g.value ? "on" : "off",
			"data-shape": _(s),
			disabled: v.value || void 0,
			tabindex: _(c)?.tabindex(h) ?? 0
		}, _(c)?.itemAttrs(r.value), { onClick: n[0] ||= (e) => _(c)?.select(h) }), [m(t.$slots, "indicator", { selected: g.value }), m(t.$slots, "default")], 16, w));
	}
});
//#endregion
export { C as n, T as t };
