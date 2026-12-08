import { n as e, t } from "./class-names-Cgi7eT1S.js";
import { t as n } from "./useAccentTone-DitmKfGL.js";
import { computed as r, createBlock as i, createElementBlock as a, createElementVNode as o, defineComponent as s, mergeProps as c, openBlock as l, renderSlot as u, unref as d, useAttrs as f, watchEffect as p, withCtx as m } from "vue";
import { Toggle as h } from "reka-ui";
//#region src/components/chip/chipVariants.ts
var g = "glass-chip glass-capsule accent-tone inline-flex items-center justify-center font-sans select-none", _ = "glass-chip--interactive glass-capsule-hover focus-ring cursor-pointer disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-disabled", v = {
	xs: "gap-0.5 px-1 py-0.5 text-micro",
	sm: "gap-1 px-2.5 py-1 text-caption",
	md: "gap-1.5 px-3.5 py-1.5 text-small",
	lg: "gap-2 px-5 py-2 text-base"
}, y = {
	pill: "",
	cell: "glass-chip--cell flex-col gap-1.5 px-2 py-2.5 text-micro",
	icon: "glass-chip--icon aspect-square p-0"
}, b = {
	xs: "size-6 text-micro",
	sm: "size-8 text-caption",
	md: "size-10 text-small",
	lg: "size-12 text-base"
};
function x(t = {}) {
	let n = t.size ?? "md", r = t.shape ?? "pill";
	return e(g, t.interactive && _, r === "icon" ? b[n] : v[n], y[r], t.class, t.className);
}
//#endregion
//#region src/components/chip/Chip.vue?vue&type=script&setup=true&lang.ts
var S = [
	"disabled",
	"data-mode",
	"data-shape",
	"data-surface"
], C = [
	"data-mode",
	"data-shape",
	"data-surface",
	"data-disabled"
], w = { class: "glass-chip__content" }, T = ["aria-label", "disabled"], E = [
	"data-mode",
	"data-shape",
	"data-surface"
], D = /* @__PURE__ */ s({
	name: "Chip",
	inheritAttrs: !1,
	__name: "Chip",
	props: {
		mode: {},
		modelValue: {
			type: [Boolean, null],
			default: void 0
		},
		defaultValue: { type: Boolean },
		disabled: { type: Boolean },
		name: {},
		required: {},
		removeLabel: {},
		shape: {},
		size: {},
		tone: {},
		surface: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue", "remove"],
	setup(e, { emit: s }) {
		let g = e, _ = s, v = f(), y = r(() => g.mode ?? "static"), b = r(() => g.shape ?? "pill"), D = r(() => g.size ?? "md"), O = r(() => Object.fromEntries(Object.entries(v).filter(([e]) => e !== "style" && !/^(role|aria-pressed|data-state|name|required)$/i.test(e)))), k = /^(button|checkbox|combobox|gridcell|link|menuitem\w*|option|radio|scrollbar|searchbox|slider|spinbutton|switch|tab|textbox|treeitem)$/i, A = r(() => Object.fromEntries(Object.entries(v).filter(([e, t]) => e !== "style" && !/^on/i.test(e) && !(e === "role" && k.test(String(t))) && !/^(tabindex|aria-pressed|data-state|name|required)$/i.test(e)))), { toneStyle: j } = n(() => g.tone ?? "var(--primary)"), M = r(() => t(x({
			interactive: y.value === "selectable" || y.value === "action",
			shape: b.value,
			size: D.value
		}), g.class)), N = r(() => g.tone === void 0 ? void 0 : {
			...j.value,
			"--glass-fill-tint": g.tone,
			"--glass-fill-strength": "var(--chip-glass-strength, 12%)"
		}), P = r(() => [N.value, v.style]);
		return p(() => {
			if (g.mode === "removable" && !g.removeLabel?.trim()) throw TypeError("[Chip] mode=\"removable\" requires a non-empty removeLabel.");
		}), (t, n) => y.value === "selectable" ? (l(), i(d(h), c({ key: 0 }, O.value, {
			"model-value": e.modelValue,
			"default-value": e.defaultValue,
			disabled: e.disabled,
			class: M.value,
			style: P.value,
			"data-mode": y.value,
			"data-shape": b.value,
			"data-surface": e.surface,
			"onUpdate:modelValue": n[0] ||= (e) => _("update:modelValue", e)
		}), {
			default: m(() => [u(t.$slots, "default")]),
			_: 3
		}, 16, [
			"model-value",
			"default-value",
			"disabled",
			"class",
			"style",
			"data-mode",
			"data-shape",
			"data-surface"
		])) : y.value === "action" ? (l(), a("button", c({ key: 1 }, O.value, {
			type: "button",
			disabled: e.disabled,
			class: M.value,
			style: P.value,
			"data-mode": y.value,
			"data-shape": b.value,
			"data-surface": e.surface
		}), [u(t.$slots, "default")], 16, S)) : y.value === "removable" ? (l(), a("span", c({ key: 2 }, A.value, {
			class: M.value,
			style: P.value,
			"data-mode": y.value,
			"data-shape": b.value,
			"data-surface": e.surface,
			"data-disabled": e.disabled || void 0
		}), [o("span", w, [u(t.$slots, "default")]), o("button", {
			type: "button",
			class: "glass-chip__remove focus-ring",
			"aria-label": e.removeLabel,
			disabled: e.disabled,
			onClick: n[1] ||= (e) => _("remove", e)
		}, [...n[2] ||= [o("span", { "aria-hidden": "true" }, "×", -1)]], 8, T)], 16, C)) : (l(), a("span", c({ key: 3 }, A.value, {
			class: M.value,
			style: P.value,
			"data-mode": y.value,
			"data-shape": b.value,
			"data-surface": e.surface
		}), [u(t.$slots, "default")], 16, E));
	}
});
//#endregion
export { D as Chip, x as chipVariants };
