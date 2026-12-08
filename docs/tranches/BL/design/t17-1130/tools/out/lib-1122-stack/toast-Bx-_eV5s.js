import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./resolve-DdrNvBby.js";
import { t as n } from "./leave-finished-CttbISt9.js";
import { Fragment as r, computed as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, createTextVNode as l, createVNode as u, defineComponent as d, mergeProps as f, normalizeClass as p, openBlock as m, ref as h, renderList as g, renderSlot as _, resolveDynamicComponent as v, toDisplayString as y, unref as b, useAttrs as x, watch as S, withCtx as C } from "vue";
import { ToastAction as w, ToastClose as T, ToastDescription as E, ToastPortal as D, ToastProvider as O, ToastRoot as k, ToastTitle as A, ToastViewport as j, useForwardPropsEmits as M } from "reka-ui";
import { X as N } from "@lucide/vue";
//#endregion
//#region src/components/toast/Toast.vue
var P = /* @__PURE__ */ d({
	__name: "Toast",
	props: {
		type: {},
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: void 0
		},
		duration: {},
		forceMount: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		tone: { default: "neutral" },
		surface: { default: "glass" }
	},
	emits: [
		"escapeKeyDown",
		"update:open",
		"pause",
		"resume",
		"swipeStart",
		"swipeMove",
		"swipeCancel",
		"swipeEnd",
		"leaveFinished"
	],
	setup(r, { emit: o }) {
		let s = r, c = o, l = M(i(() => {
			let { class: e, tone: t, surface: n, ...r } = s;
			return r;
		}), c), u = h(s.open ?? s.defaultOpen ?? !0);
		S(() => s.open, (e) => {
			e !== void 0 && (u.value = e);
		}, { flush: "sync" });
		let d = n({
			kind: "toast",
			open: () => u.value,
			emit: () => c("leaveFinished")
		});
		return (n, i) => (m(), a(b(k), f({
			"data-slot": "toast",
			"data-tone": r.tone,
			"data-surface": r.surface,
			"data-reveal": "overlay",
			"data-corner": "top-left"
		}, {
			...b(l),
			...b(d).attrs
		}, {
			"onUpdate:open": i[0] ||= (e) => u.value = e,
			class: b(e)(b(t)("floating"), "glass-reveal glass-vaporize glass-corner-host [--corner-affordance-host-border:1px] [--overlay-pad-inline:--spacing(6)] [--overlay-pad-block:calc(var(--overlay-pad-inline)*1.272)] group pointer-events-auto relative flex w-full items-center justify-between space-x-4 rounded-card px-(--overlay-pad-inline) py-(--overlay-pad-block) data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-(--reka-toast-swipe-end-x) data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x) data-[swipe=move]:transition-none", "text-foreground", {
				"feedback-tone [&_svg]:text-(--tone)": r.tone !== "neutral",
				"feedback-tone-destructive": r.tone === "destructive",
				"feedback-tone-success": r.tone === "success",
				"feedback-tone-warning": r.tone === "warning",
				"feedback-tone-info": r.tone === "info"
			}, s.class)
		}), {
			default: C(() => [_(n.$slots, "default")]),
			_: 3
		}, 16, [
			"data-tone",
			"data-surface",
			"class"
		]));
	}
}), F = /* @__PURE__ */ d({
	__name: "ToastAction",
	props: {
		altText: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let n = t;
		return (t, r) => (m(), a(b(w), {
			"alt-text": n.altText,
			class: p(b(e)("focus-ring inline-flex h-[calc(2rem*var(--ui-scale))] shrink-0 items-center justify-center rounded-button border bg-transparent px-3 text-small font-medium transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-disabled group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground", n.class))
		}, {
			default: C(() => [_(t.$slots, "default")]),
			_: 3
		}, 8, ["alt-text", "class"]));
	}
}), I = /* @__PURE__ */ d({
	__name: "ToastClose",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t, r = x(), o = i(() => r["aria-label"] ?? "Dismiss");
		return (t, r) => (m(), a(b(T), {
			"aria-label": o.value,
			class: p(b(e)("glass-corner-affordance focus-ring", n.class))
		}, {
			default: C(() => [u(b(N), {
				class: "h-3 w-3",
				"aria-hidden": "true"
			})]),
			_: 1
		}, 8, ["aria-label", "class"]));
	}
}), L = /* @__PURE__ */ d({
	__name: "ToastDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (m(), a(b(E), { class: p(b(e)("text-small opacity-90", n.class)) }, {
			default: C(() => [_(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), R = /* @__PURE__ */ d({
	__name: "ToastTitle",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let n = t;
		return (t, r) => (m(), a(b(A), { class: p(b(e)("text-small font-semibold", n.class)) }, {
			default: C(() => [_(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), z = 5, B = h([]), V = i(() => B.value);
function H(e) {
	switch (e.type) {
		case "ADD_TOAST":
			B.value = [e.toast, ...B.value].slice(0, z);
			break;
		case "UPDATE_TOAST":
			B.value = B.value.map((t) => t.id === e.toast.id ? {
				...t,
				...e.toast
			} : t);
			break;
		case "DISMISS_TOAST": {
			let { toastId: t } = e;
			B.value = B.value.map((e) => e.id === t || t === void 0 ? {
				...e,
				open: !1
			} : e);
			break;
		}
		case "REMOVE_TOAST":
			e.toastId === void 0 ? B.value = [] : B.value = B.value.filter((t) => t.id !== e.toastId);
			break;
	}
}
var U = 0;
function W() {
	return U = (U + 1) % Number.MAX_VALUE, U.toString();
}
function G(e) {
	let t = W(), n = (e) => H({
		type: "UPDATE_TOAST",
		toast: {
			...e,
			id: t
		}
	}), r = () => H({
		type: "DISMISS_TOAST",
		toastId: t
	});
	return H({
		type: "ADD_TOAST",
		toast: {
			...e,
			id: t,
			open: !0,
			"onUpdate:open": (e) => {
				e || r();
			}
		}
	}), {
		id: t,
		dismiss: r,
		update: n
	};
}
function K() {
	return {
		toast: G,
		dismiss: (e) => H({
			type: "DISMISS_TOAST",
			toastId: e
		})
	};
}
function q() {
	return V;
}
function J(e) {
	H({
		type: "REMOVE_TOAST",
		toastId: e
	});
}
//#endregion
//#region src/components/toast/Toaster.vue?vue&type=script&setup=true&lang.ts
var Y = { class: "grid grid-cols-1 gap-1" }, X = "fixed top-0 z-toast flex max-h-screen w-full", Z = "p-4", Q = "md:max-w-[420px]", $ = /* @__PURE__ */ d({
	__name: "Toaster",
	props: { position: { default: "bottom-right" } },
	setup(t) {
		let n = t, d = q();
		function h(e) {
			let { id: t, title: n, description: r, action: i, ...a } = e;
			return a;
		}
		let _ = /* @__PURE__ */ new Set([
			"glass-vaporize-saturate",
			"glass-vaporize-panel",
			"glass-vaporize-blur"
		]);
		function x(e, t) {
			t.target === t.currentTarget && _.has(t.animationName) && J(e);
		}
		let S = {
			"bottom-right": ["flex-col", "top-auto bottom-0 right-0"],
			"bottom-left": ["flex-col", "top-auto bottom-0 left-0"],
			"bottom-center": ["flex-col", "top-auto bottom-0 sm:left-1/2 sm:-translate-x-1/2"],
			"top-right": ["right-0 flex-col", ""],
			"top-left": ["left-0 flex-col", ""],
			"top-center": ["left-1/2 -translate-x-1/2 flex-col", ""]
		}, w = i(() => {
			let [t, r] = S[n.position];
			return e(X, t, Z, r, Q);
		});
		return (e, t) => (m(), a(b(O), null, {
			default: C(() => [(m(!0), s(r, null, g(b(d), (e) => (m(), a(P, f({ key: e.id }, { ref_for: !0 }, h(e), { onAnimationend: (t) => x(e.id, t) }), {
				default: C(() => [
					c("div", Y, [e.title ? (m(), a(R, { key: 0 }, {
						default: C(() => [l(y(e.title), 1)]),
						_: 2
					}, 1024)) : o("", !0), e.description ? (m(), a(L, { key: 1 }, {
						default: C(() => [l(y(e.description), 1)]),
						_: 2
					}, 1024)) : o("", !0)]),
					e.action ? (m(), a(v(e.action), { key: 0 })) : o("", !0),
					u(I)
				]),
				_: 2
			}, 1040, ["onAnimationend"]))), 128)), u(b(D), null, {
				default: C(() => [u(b(j), {
					class: p(w.value),
					"aria-live": "polite",
					"aria-atomic": "false"
				}, null, 8, ["class"])]),
				_: 1
			})]),
			_: 1
		}));
	}
});
//#endregion
export { L as a, P as c, R as i, G as n, I as o, K as r, F as s, $ as t };
