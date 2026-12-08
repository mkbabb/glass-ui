import "./command.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./primitive-B2t2jdqM.js";
import { t as n } from "./selection-DqIULxRG.js";
import { n as r, t as i } from "./DialogContent-DpmpYcGE.js";
import { t as a } from "./escape-CDFJ2DBW.js";
import { t as o } from "./participation-DihEvLKo.js";
import { t as s } from "./rowClass-DYOXwxhO.js";
import { computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createTextVNode as f, createVNode as p, defineComponent as m, inject as h, mergeProps as g, normalizeClass as _, onBeforeUnmount as v, onMounted as y, openBlock as b, provide as x, ref as S, renderSlot as C, toDisplayString as w, unref as T, useAttrs as E, watch as D, withCtx as O } from "vue";
import { ComboboxContent as k, ComboboxEmpty as A, ComboboxGroup as j, ComboboxInput as M, ComboboxItem as N, ComboboxLabel as P, ComboboxRoot as F, ComboboxSeparator as I, injectComboboxRootContext as L, injectDialogRootContext as R } from "reka-ui";
import { Search as z } from "@lucide/vue";
import { unrefElement as B } from "@vueuse/core";
//#endregion
//#region src/components/command/Command.vue
var V = /* @__PURE__ */ m({
	name: "Command",
	inheritAttrs: !1,
	__name: "Command",
	props: {
		modelValue: {},
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: void 0
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		surface: { default: "glass" }
	},
	emits: ["update:modelValue", "update:open"],
	setup(t, { emit: r }) {
		let i = t, a = r, o = E(), s = c(() => ({
			resetSearchTermOnSelect: !1,
			resetSearchTermOnBlur: !1,
			...o,
			modelValue: i.modelValue,
			...i.open === void 0 ? {} : { open: i.open },
			defaultOpen: i.defaultOpen,
			disabled: i.disabled
		}));
		function u(e) {
			let t = Array.isArray(e) ? e : [e];
			for (let e of t) if (e != null && !n(e)) throw TypeError("[glass-ui] Command received a non-scalar value.");
			a("update:modelValue", e);
		}
		return (t, n) => (b(), l(T(F), g(s.value, {
			"data-slot": "command",
			"data-surface": i.surface,
			class: T(e)("command", i.class),
			"onUpdate:modelValue": u,
			"onUpdate:open": n[0] ||= (e) => a("update:open", e)
		}), {
			default: O(() => [C(t.$slots, "default")]),
			_: 3
		}, 16, ["data-surface", "class"]));
	}
}), H = Symbol("glass-ui.command-input-register"), U = /* @__PURE__ */ m({
	name: "CommandDialog",
	inheritAttrs: !1,
	__name: "CommandDialog",
	props: {
		surface: { default: "glass" },
		modelValue: {},
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: void 0
		},
		modal: {
			type: Boolean,
			default: void 0
		},
		unmountOnHide: {
			type: Boolean,
			default: void 0
		},
		origin: {}
	},
	emits: ["update:open", "update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, a = t, o = E();
		x(H, "palette");
		let s = c(() => {
			let { surface: e, modelValue: t, open: r, defaultOpen: i, modal: a, unmountOnHide: o, ...s } = n;
			return {
				...s,
				...r === void 0 ? {} : { open: r },
				...i === void 0 ? {} : { defaultOpen: i },
				...a === void 0 ? {} : { modal: a },
				...o === void 0 ? {} : { unmountOnHide: o }
			};
		}), u = c(() => ({
			...o,
			modelValue: n.modelValue,
			...n.open === void 0 ? {} : { open: n.open }
		}));
		return (e, t) => (b(), l(r, g(s.value, { "onUpdate:open": t[2] ||= (e) => a("update:open", e) }), {
			default: O(() => [p(i, {
				surface: n.surface,
				dismiss: "deliberate",
				class: "command-dialog__content"
			}, {
				default: O(() => [p(V, g(u.value, {
					"onUpdate:open": t[0] ||= (e) => a("update:open", e),
					"onUpdate:modelValue": t[1] ||= (e) => a("update:modelValue", e)
				}), {
					default: O(() => [C(e.$slots, "default")]),
					_: 3
				}, 16)]),
				_: 3
			}, 8, ["surface"])]),
			_: 3
		}, 16));
	}
}), W = /* @__PURE__ */ m({
	name: "CommandEmpty",
	inheritAttrs: !1,
	__name: "CommandEmpty",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n, i = E(), a = c(() => t(i));
		return (t, n) => (b(), l(T(A), g(a.value, {
			"data-slot": "command-empty",
			class: T(e)("command__empty", r.class)
		}), {
			default: O(() => [C(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), G = /* @__PURE__ */ m({
	name: "CommandGroup",
	inheritAttrs: !1,
	__name: "CommandGroup",
	props: {
		heading: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(n) {
		let r = n, i = E(), a = c(() => t(i));
		return (t, n) => (b(), l(T(j), g(a.value, {
			"data-slot": "command-group",
			class: T(e)("command__group", r.class)
		}), {
			default: O(() => [r.heading ? (b(), l(T(P), {
				key: 0,
				class: "command__group-label"
			}, {
				default: O(() => [f(w(r.heading), 1)]),
				_: 1
			})) : u("", !0), C(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), K = ["data-register"], q = /* @__PURE__ */ m({
	name: "CommandInput",
	inheritAttrs: !1,
	__name: "CommandInput",
	props: {
		modelValue: {},
		autoFocus: { type: Boolean },
		disabled: { type: Boolean },
		placeholder: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(n, { emit: r }) {
		let i = n, a = r, o = E(), s = h(H, "field"), l = c(() => ({
			...t(o),
			placeholder: i.placeholder
		})), u = R(null), f = c(() => u ? !u.open.value : !1), m = !1;
		function y(e) {
			f.value ? m = !0 : a("update:modelValue", e);
		}
		return D(f, (e) => {
			e || (m = !1);
		}), v(() => {
			m && a("update:modelValue", "");
		}), (t, n) => (b(), d("div", {
			"data-slot": "command-input-wrapper",
			"data-register": T(s),
			class: _(T(e)("command__input-wrapper", T(s) === "field" && "control-surface glass-control-edge"))
		}, [p(T(z), {
			class: "command__input-icon",
			"aria-hidden": "true"
		}), p(T(M), g(l.value, {
			"data-slot": "command-input",
			"model-value": i.modelValue,
			"auto-focus": i.autoFocus,
			disabled: i.disabled,
			class: T(e)("command__input", i.class),
			"onUpdate:modelValue": y
		}), null, 16, [
			"model-value",
			"auto-focus",
			"disabled",
			"class"
		])], 10, K));
	}
}), J = /* @__PURE__ */ m({
	name: "CommandItem",
	inheritAttrs: !1,
	__name: "CommandItem",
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
		] }
	},
	emits: ["select"],
	setup(n, { emit: r }) {
		let i = n, a = r, o = E(), u = c(() => t(o));
		function d(e) {
			if (i.disabled) {
				e.preventDefault();
				return;
			}
			a("select", e);
		}
		return (t, n) => (b(), l(T(N), g(u.value, {
			"data-slot": "command-item",
			value: i.value,
			disabled: i.disabled,
			"text-value": i.textValue,
			class: T(e)("command__item", T(s)(), i.class),
			onSelect: d
		}), {
			default: O(() => [C(t.$slots, "default")]),
			_: 3
		}, 16, [
			"value",
			"disabled",
			"text-value",
			"class"
		]));
	}
}), Y = /* @__PURE__ */ m({
	name: "CommandList",
	inheritAttrs: !1,
	__name: "CommandList",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		surface: { default: "glass" }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(t, { emit: n }) {
		let r = t, i = n, s = E(), u = c(() => ({ ...s })), d = o(), f = R(null), p = c(() => f ? !f.open.value : !1), m = S(), h = L(null), _ = a({
			open: () => h?.open.value ?? !1,
			element: () => B(m),
			emit: (e) => i("escapeKeyDown", e),
			close: () => h?.onOpenChange(!1)
		});
		y(() => {
			requestAnimationFrame(() => {
				let e = B(m);
				e instanceof HTMLElement && e.isConnected && v(e);
			});
		});
		function v(e) {
			let t = e.querySelector("[role=\"option\"][data-state=\"checked\"]"), n = e.getBoundingClientRect();
			if (!t || !n.height || !e.offsetHeight) return;
			let r = n.height / e.offsetHeight, i = getComputedStyle(e), a = t.getBoundingClientRect(), o = (a.top - n.top) / r - parseFloat(i.paddingTop), s = (a.bottom - n.bottom) / r + parseFloat(i.paddingBottom);
			o < 0 ? e.scrollTop += o : s > 0 && (e.scrollTop += s);
		}
		return (t, n) => (b(), l(T(k), g({
			ref_key: "listRef",
			ref: m
		}, {
			...u.value,
			...T(d).portalAttrs.value
		}, {
			"data-slot": "command-list",
			"data-fade-start": "",
			"data-fade-end": "",
			"disable-outside-pointer-events": !1,
			"force-mount": p.value || void 0,
			"data-surface": r.surface,
			class: T(e)("command__list fading-scroll fading-scroll--y", r.class),
			onEscapeKeyDown: T(_),
			onPointerDownOutside: n[0] ||= (e) => i("pointerDownOutside", e),
			onFocusOutside: n[1] ||= (e) => i("focusOutside", e),
			onInteractOutside: n[2] ||= (e) => i("interactOutside", e)
		}), {
			default: O(() => [C(t.$slots, "default")]),
			_: 3
		}, 16, [
			"force-mount",
			"data-surface",
			"class",
			"onEscapeKeyDown"
		]));
	}
}), X = /* @__PURE__ */ m({
	name: "CommandSeparator",
	inheritAttrs: !1,
	__name: "CommandSeparator",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n, i = E(), a = c(() => t(i));
		return (t, n) => (b(), l(T(I), g(a.value, {
			"data-slot": "command-separator",
			class: T(e)("glass-menu-divider command__separator", r.class)
		}), {
			default: O(() => [C(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Z = /* @__PURE__ */ m({
	name: "CommandShortcut",
	__name: "CommandShortcut",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (b(), d("span", {
			"data-slot": "command-shortcut",
			class: _(T(e)("command__shortcut", n.class))
		}, [C(t.$slots, "default")], 2));
	}
});
//#endregion
export { q as a, U as c, J as i, V as l, X as n, G as o, Y as r, W as s, Z as t };
