import "./index.css";
import { n as e, t } from "./class-names-Cgi7eT1S.js";
import { a as n, i as r, n as i, r as a, t as o } from "./collapsible-CygpLeP3.js";
import { t as s } from "./DisclosureChevron-of9kGa3i.js";
import { t as c } from "./primitive-B2t2jdqM.js";
import { n as l, r as ee } from "./badge-C9HjqFIY.js";
import { t as te } from "./useLiquidFlex-TJZmRqyY.js";
import { t as ne } from "./button-ufLT_awK.js";
import { a as re, i as ie, n as ae, o as oe, r as se, t as ce } from "./card-CvQzoHSd.js";
import { t as le } from "./checkbox-COLnvULu.js";
import { a as ue, c as de, i as fe, l as pe, n as me, o as he, r as ge, s as _e, t as ve } from "./command-Dh7QP-Pz.js";
import { n as ye, t as be } from "./DialogContent-DpmpYcGE.js";
import { n as xe } from "./useReducedMotion-vCXA_vyM.js";
import { r as Se } from "./root-scroll-lock-hPwz1o9z.js";
import { t as Ce } from "./useResizeObserver-Bv3nN46q.js";
import { t as u } from "./useTimer-C3yfti4C.js";
import { t as d } from "./useDragVelocity-Cvhd05f9.js";
import { n as f, t as p } from "./useResolveTokenColor-B2FfJnd9.js";
import { n as m, t as h } from "./useClipboard-D36OTaeT.js";
import { useBreakpoint as g, useIdleReady as _, useTokenColor as v, useTouchGate as y, useUserInvalidAria as b, useViewportReady as x } from "./dom.js";
import { a as S, c as C, i as w, l as T, n as E, o as D, r as O, s as k, t as A } from "./data-table-BQgaQsIp.js";
import { a as we, i as Te, n as Ee, o as De, r as Oe, t as ke } from "./dialog-BEYwzt4j.js";
import { t as Ae } from "./DropdownMenuTrigger-CgtZgqU7.js";
import { a as je, c as Me, d as Ne, f as Pe, i as Fe, l as Ie, m as Le, n as Re, o as ze, p as Be, r as Ve, s as He, t as Ue, u as We } from "./menu-DHdJ4GTN.js";
import { t as Ge } from "./label-DbbEMuBJ.js";
import { n as Ke, r as qe, t as Je } from "./number-field-GKGmSKWp.js";
import { n as Ye, r as Xe, t as Ze } from "./popover-iq1vOAN5.js";
import { t as Qe } from "./progress-BUn0Bw7Z.js";
import { n as $e, t as et } from "./radio-group-Bbom1QWc.js";
import { a as tt, c as nt, i as rt, l as it, n as at, o as ot, r as st, s as ct, t as lt } from "./select-COtK0Zhy.js";
import { t as ut } from "./separator-DpNISY7-.js";
import { t as dt } from "./sheet-Nu2ny-vA.js";
import { t as ft } from "./slider-j0YT76G3.js";
import { n as pt, t as mt } from "./status-dot-DFGOmnWH.js";
import { t as ht } from "./switch-OTlBVdNc.js";
import { a as gt, c as _t, i as vt, n as yt, o as bt, r as xt, s as St, t as j } from "./toast-Bx-_eV5s.js";
import { n as Ct, t as wt } from "./toggle-group-DW6XVlp3.js";
import { i as Tt, n as Et, r as Dt, t as Ot } from "./tooltip-DVVfn1XJ.js";
import { n as kt, t as At } from "./supportsCssTimeline-Di9gzleG.js";
import { a as jt, i as Mt, n as Nt, o as Pt, r as Ft, s as It, t as Lt } from "./configurator-7G_42rIs.js";
import { useInterval as Rt } from "./reactive.js";
import { t as zt } from "./useCanvas2D-BJV627L6.js";
import { n as Bt, r as Vt, t as Ht } from "./vReveal-B5WYGofz.js";
import { t as Ut } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as Wt } from "./useRoutePointer-B8itM7Ka.js";
import { a as Gt, c as Kt, o as qt, s as Jt } from "./pointerFieldMappings-DXwlU5uj.js";
import { computed as M, createBlock as N, createCommentVNode as Yt, createElementBlock as P, createElementVNode as F, createVNode as I, defineComponent as L, mergeProps as R, normalizeClass as z, onScopeDispose as Xt, openBlock as B, ref as V, renderSlot as H, unref as U, useAttrs as W, useSlots as Zt, watch as G, withCtx as K } from "vue";
import { AccordionContent as Qt, AccordionHeader as $t, AccordionItem as en, AccordionRoot as tn, AccordionTrigger as nn, AvatarFallback as rn, AvatarImage as an, AvatarRoot as on, injectAccordionItemContext as sn, injectCollapsibleRootContext as cn } from "reka-ui";
//#endregion
//#region src/components/accordion/Accordion.vue
var ln = /* @__PURE__ */ L({
	name: "Accordion",
	inheritAttrs: !1,
	__name: "Accordion",
	props: {
		type: {},
		modelValue: {},
		defaultValue: {},
		collapsible: {},
		disabled: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: n }) {
		let r = e, i = n, a = W(), o = M(() => {
			let { as: e, asChild: t, "as-child": n, dir: r, orientation: i, unmountOnHide: o, "unmount-on-hide": s, ...c } = a;
			return c;
		});
		function s(e, t) {
			if (e !== void 0) {
				if (r.type === "single" && typeof e == "string" || r.type === "multiple" && Array.isArray(e) && e.every((e) => typeof e == "string")) return e;
				throw TypeError(`[glass-ui] Accordion type="${r.type}" received an invalid ${t}.`);
			}
		}
		function c(e) {
			if (r.type === "single" && (e === void 0 || typeof e == "string") || r.type === "multiple" && Array.isArray(e) && e.every((e) => typeof e == "string")) return e;
			throw TypeError(`[glass-ui] Accordion type="${r.type}" emitted an invalid selection model.`);
		}
		function l(e) {
			i("update:modelValue", c(e));
		}
		return (n, i) => (B(), N(U(tn), R(o.value, {
			as: "div",
			"data-slot": "accordion",
			"data-disclosure": "accordion",
			orientation: "vertical",
			type: e.type,
			"model-value": s(e.modelValue, "modelValue"),
			"default-value": s(e.defaultValue, "defaultValue"),
			collapsible: e.type === "single" ? e.collapsible : void 0,
			disabled: e.disabled ?? !1,
			class: U(t)("disclosure", r.class),
			"onUpdate:modelValue": l
		}), {
			default: K(({ modelValue: e }) => [H(n.$slots, "default", { modelValue: c(e) })]),
			_: 3
		}, 16, [
			"type",
			"model-value",
			"default-value",
			"collapsible",
			"disabled",
			"class"
		]));
	}
}), un = /* @__PURE__ */ L({
	name: "AccordionContent",
	inheritAttrs: !1,
	__name: "AccordionContent",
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
	setup(e) {
		let r = e, i = n(), a = cn();
		a.contentId = i.content;
		let o = V(!1);
		G(a.open, () => {
			o.value = !0;
		});
		let s = W(), c = M(() => {
			let { as: e, asChild: t, "as-child": n, ...r } = s;
			return r;
		});
		return (n, a) => (B(), N(U(Qt), R(c.value, {
			as: "div",
			"data-slot": "accordion-content",
			"data-disclosure": "accordion",
			"force-mount": e.forceMount,
			id: U(i).content,
			"aria-labelledby": U(i).trigger,
			"data-armed": o.value || void 0,
			class: "disclosure-content"
		}), {
			default: K(() => [F("div", { class: z(U(t)("disclosure-content-body", r.class)) }, [H(n.$slots, "default")], 2)]),
			_: 3
		}, 16, [
			"force-mount",
			"id",
			"aria-labelledby",
			"data-armed"
		]));
	}
}), dn = /* @__PURE__ */ L({
	name: "AccordionItem",
	inheritAttrs: !1,
	__name: "AccordionItem",
	props: {
		value: {},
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
	setup(e) {
		let n = e;
		r();
		let i = W(), a = M(() => {
			let { as: e, asChild: t, "as-child": n, open: r, defaultOpen: a, "default-open": o, unmountOnHide: s, "unmount-on-hide": c, ...l } = i;
			return l;
		});
		return (r, i) => (B(), N(U(en), R(a.value, {
			as: "div",
			"data-slot": "accordion-item",
			value: e.value,
			disabled: e.disabled,
			class: U(t)("disclosure-item", n.class)
		}), {
			default: K(() => [H(r.$slots, "default")]),
			_: 3
		}, 16, [
			"value",
			"disabled",
			"class"
		]));
	}
}), fn = /* @__PURE__ */ L({
	name: "AccordionTrigger",
	inheritAttrs: !1,
	__name: "AccordionTrigger",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let r = e, i = n(), a = sn();
		a.triggerId = i.trigger;
		let o = W(), c = M(() => {
			let { as: e, asChild: t, "as-child": n, ...r } = o;
			return r;
		});
		return (e, n) => (B(), N(U($t), {
			as: "h3",
			"data-slot": "accordion-header",
			class: "disclosure-header"
		}, {
			default: K(() => [I(U(nn), R(c.value, {
				as: "button",
				"data-slot": "accordion-trigger",
				id: U(i).trigger,
				"aria-controls": U(i).content,
				class: U(t)("disclosure-trigger disclosure-group-trigger", r.class)
			}), {
				default: K(() => [H(e.$slots, "default"), H(e.$slots, "icon", {}, () => [I(s, {
					open: U(a).open.value,
					class: "disclosure-icon transition-disclosure"
				}, null, 8, ["open"])])]),
				_: 3
			}, 16, [
				"id",
				"aria-controls",
				"class"
			])]),
			_: 3
		}));
	}
}), pn = [
	"data-tone",
	"role",
	"aria-live"
], mn = /* @__PURE__ */ L({
	inheritAttrs: !1,
	__name: "Alert",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		tone: {},
		announce: { default: "off" }
	},
	setup(e) {
		let n = e, r = W(), i = M(() => n.announce === "polite" ? "status" : n.announce === "assertive" ? "alert" : r.role), a = M(() => n.announce === "polite" ? "polite" : n.announce === "assertive" ? "assertive" : r["aria-live"]);
		return (o, s) => (B(), P("div", R(U(r), {
			"data-slot": "alert",
			"data-tone": e.tone,
			class: U(t)(U(J)({ tone: e.tone }), n.class),
			role: i.value,
			"aria-live": a.value
		}), [H(o.$slots, "default")], 16, pn));
	}
}), hn = /* @__PURE__ */ L({
	__name: "AlertDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let n = e;
		return (e, r) => (B(), P("div", {
			"data-slot": "alert-description",
			class: z(U(t)("text-muted-foreground col-start-2 grid justify-items-start gap-1 text-small [&_p]:leading-relaxed", n.class))
		}, [H(e.$slots, "default")], 2));
	}
}), gn = /* @__PURE__ */ L({
	__name: "AlertTitle",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let n = e;
		return (e, r) => (B(), P("div", {
			"data-slot": "alert-title",
			class: z(U(t)("col-start-2 min-h-4 text-[length:var(--type-body)] font-semibold tracking-tight", n.class))
		}, [H(e.$slots, "default")], 2));
	}
}), _n = "glass-quiet liquid-enter w-full rounded-card px-4 py-3 grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-(--ui-glyph) [&>svg]:translate-y-0.5", q = "text-card-foreground [&>svg]:text-(--tone) *:data-[slot=alert-description]:text-card-foreground/90", vn = {
	neutral: "text-card-foreground",
	destructive: `feedback-tone-destructive ${q}`,
	success: `feedback-tone-success ${q}`,
	warning: `feedback-tone-warning ${q}`,
	info: `feedback-tone-info ${q}`
};
function J(t = {}) {
	return e(_n, vn[t.tone ?? "neutral"], t.class, t.className);
}
//#endregion
//#region src/components/avatar/Avatar.vue?vue&type=script&setup=true&lang.ts
var yn = [
	"role",
	"aria-label",
	"aria-labelledby",
	"aria-hidden"
], bn = {
	key: 0,
	class: "avatar__status",
	"data-slot": "avatar-status"
}, xn = /* @__PURE__ */ L({
	name: "Avatar",
	inheritAttrs: !1,
	__name: "Avatar",
	props: {
		label: {},
		labelledBy: {},
		decorative: { type: Boolean },
		size: {},
		shape: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let n = e, r = W(), i = Zt(), a = M(() => n.size ?? "sm"), o = M(() => n.shape ?? "circle"), s = M(() => n.decorative === !0 || !n.label?.trim() && !n.labelledBy?.trim()), l = M(() => Object.fromEntries(Object.entries(c(r)).filter(([e]) => e !== "role" && !e.startsWith("aria-"))));
		return (e, r) => (B(), N(U(on), R(l.value, {
			class: U(t)("avatar", n.class),
			"data-size": a.value,
			"data-shape": o.value,
			"data-identity": s.value ? "decorative" : "labelled"
		}), {
			default: K(() => [F("span", {
				class: "avatar__identity",
				role: s.value ? void 0 : "img",
				"aria-label": s.value ? void 0 : n.label,
				"aria-labelledby": s.value ? void 0 : n.labelledBy,
				"aria-hidden": s.value || void 0
			}, [H(e.$slots, "default")], 8, yn), U(i).status ? (B(), P("span", bn, [H(e.$slots, "status")])) : Yt("", !0)]),
			_: 3
		}, 16, [
			"class",
			"data-size",
			"data-shape",
			"data-identity"
		]));
	}
}), Sn = /* @__PURE__ */ L({
	name: "AvatarImage",
	inheritAttrs: !1,
	__name: "AvatarImage",
	props: {
		src: {},
		referrerPolicy: {},
		crossOrigin: {}
	},
	setup(e) {
		let t = e, n = W(), r = M(() => c(n));
		return (e, n) => (B(), N(U(an), R({
			...r.value,
			...t,
			alt: "",
			"aria-hidden": !0
		}, { class: "avatar__image" }), null, 16));
	}
}), Cn = /* @__PURE__ */ L({
	name: "AvatarFallback",
	inheritAttrs: !1,
	__name: "AvatarFallback",
	setup(e) {
		let t = W(), n = M(() => c(t));
		return (e, t) => (B(), N(U(rn), R(n.value, {
			class: "avatar__fallback",
			"aria-hidden": "true"
		}), {
			default: K(() => [H(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), wn = {
	"data-slot": "table-container",
	class: "table-container"
}, Tn = [
	"role",
	"aria-label",
	"aria-colcount",
	"aria-rowcount"
], En = /* @__PURE__ */ L({
	inheritAttrs: !1,
	__name: "Table",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		role: {},
		ariaLabel: {},
		ariaColCount: {},
		ariaRowCount: {}
	},
	setup(e) {
		let n = e, r = W();
		return (e, i) => (B(), P("div", wn, [F("table", R(U(r), {
			"data-slot": "table",
			class: U(t)("w-full caption-bottom text-small", n.class),
			role: n.role,
			"aria-label": n.ariaLabel,
			"aria-colcount": n.ariaColCount,
			"aria-rowcount": n.ariaRowCount
		}), [H(e.$slots, "default")], 16, Tn)]));
	}
});
//#endregion
//#region src/composables/glass/useSpecularTracking.ts
function Y(e) {
	let t = xe(), n = null, r = 0, i = 0, a = 0;
	function o() {
		a = 0;
		let t = n;
		if (n = null, !t) return;
		let o = t.getBoundingClientRect();
		o.width === 0 || o.height === 0 || e((r - o.left) / o.width * 100, (i - o.top) / o.height * 100);
	}
	function s(e) {
		t.value || (n = e.currentTarget, r = e.clientX, i = e.clientY, a === 0 && (typeof requestAnimationFrame == "function" ? a = requestAnimationFrame(o) : o()));
	}
	let c = G(t, (e) => {
		e && (a !== 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(a), a = 0, n = null);
	}, { flush: "sync" });
	function l() {
		a !== 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(a), a = 0, n = null, c();
	}
	return {
		onPointerMove: s,
		dispose: l
	};
}
function Dn() {
	let e = V({}), t = Y((t, n) => {
		e.value = {
			"--mouse-x": `${t.toFixed(2)}%`,
			"--mouse-y": `${n.toFixed(2)}%`
		};
	});
	return Xt(t.dispose), {
		specularStyle: e,
		onPointerMove: t.onPointerMove
	};
}
//#endregion
//#region src/composables/glass/vSpecular.ts
var X = /* @__PURE__ */ new WeakMap();
function Z(e) {
	return e.value !== !1;
}
function Q(e) {
	if (X.has(e)) return;
	let t = Y((t, n) => {
		e.style.setProperty("--mouse-x", `${t.toFixed(2)}%`), e.style.setProperty("--mouse-y", `${n.toFixed(2)}%`);
	});
	e.addEventListener("pointermove", t.onPointerMove), X.set(e, t);
}
function $(e) {
	let t = X.get(e);
	t && (e.removeEventListener("pointermove", t.onPointerMove), t.dispose(), X.delete(e));
}
function On(e, t) {
	Z(t) && Q(e);
}
function kn(e, t) {
	Z(t) ? Q(e) : $(e);
}
var An = {
	mounted: On,
	updated: kn,
	unmounted: $
};
//#endregion
//#region src/composables/glass/canvas2d/resolveCanvasColor.ts
function jn(e, t) {
	let n = e.trim(), r = n.startsWith("--") ? `var(${n})` : n;
	if (typeof document > "u" || typeof window > "u" || !t || typeof t.appendChild != "function") return e;
	let i = document.createElement("span"), a = i.style;
	a.position = "absolute", a.width = "0", a.height = "0", a.padding = "0", a.margin = "0", a.border = "0", a.visibility = "hidden", a.pointerEvents = "none", a.color = r, t.appendChild(i);
	let o = window.getComputedStyle(i).color;
	return t.removeChild(i), o || e;
}
//#endregion
export { ln as Accordion, un as AccordionContent, dn as AccordionItem, fn as AccordionTrigger, mn as Alert, hn as AlertDescription, gn as AlertTitle, xn as Avatar, Cn as AvatarFallback, Sn as AvatarImage, ee as Badge, ne as Button, jt as CONFIGURATOR_SIZE_KEY, oe as Card, ae as CardContent, se as CardDescription, ce as CardFooter, re as CardHeader, ie as CardTitle, le as Checkbox, a as Collapsible, o as CollapsibleContent, i as CollapsibleTrigger, pe as Command, de as CommandDialog, _e as CommandEmpty, he as CommandGroup, ue as CommandInput, fe as CommandItem, ge as CommandList, me as CommandSeparator, ve as CommandShortcut, Mt as Configurator, Ft as ConfiguratorLayer, Nt as ConfiguratorRow, Be as ContextMenu, A as DataTable, ye as Dialog, ke as DialogClose, be as DialogContent, Te as DialogDescription, Oe as DialogFooter, De as DialogHeader, we as DialogTitle, Ee as DialogTrigger, Le as DropdownMenu, Me as DropdownMenuCheckboxItem, Pe as DropdownMenuContent, Ne as DropdownMenuGroup, Ie as DropdownMenuItem, Fe as DropdownMenuLabel, We as DropdownMenuRadioGroup, He as DropdownMenuRadioItem, je as DropdownMenuSeparator, ze as DropdownMenuShortcut, Ve as DropdownMenuSub, Ue as DropdownMenuSubContent, Re as DropdownMenuSubTrigger, Ae as DropdownMenuTrigger, Ge as Label, qe as NumberField, Ke as NumberFieldInput, Je as NumberFieldStep, Xe as Popover, Ze as PopoverContent, Ye as PopoverTrigger, Qe as Progress, $e as RadioGroup, et as RadioGroupItem, mt as STATUS_DOT_STATES, it as Select, tt as SelectContent, rt as SelectGroup, st as SelectItem, at as SelectLabel, ot as SelectScrollButton, lt as SelectSeparator, ct as SelectTrigger, nt as SelectValue, ut as Separator, dt as SheetContent, E as Skeleton, ft as Slider, pt as StatusDot, ht as Switch, En as Table, T as TableBody, w as TableCaption, C as TableCell, O as TableEmpty, k as TableHead, D as TableHeader, S as TableRow, _t as Toast, St as ToastAction, bt as ToastClose, gt as ToastDescription, vt as ToastTitle, j as Toaster, Ct as ToggleGroup, wt as ToggleGroupItem, Tt as Tooltip, Dt as TooltipContent, Ot as TooltipProvider, Et as TooltipTrigger, J as alertVariants, Gt as auroraCursorMapping, l as badgeVariants, qt as blobPullMapping, t as cn, Jt as constellationWellMapping, Y as createSpecularWriter, p as createTokenColorCache, Pt as provideConfiguratorSize, jn as resolveCanvasColor, f as resolveTokenColor, Kt as snapshotField, Bt as startViewTransition, At as supportsScrollTimeline, kt as supportsViewTimeline, Vt as supportsViewTransitions, yt as toast, g as useBreakpoint, zt as useCanvas2D, h as useClipboard, Lt as useConfiguratorState, d as useDragVelocity, _ as useIdleReady, Rt as useInterval, te as useLiquidFlex, It as useOptionalConfiguratorSize, Ut as usePointerVelocityField, Ce as useResizeObserver, Se as useRootScrollLock, Wt as useRoutePointer, Dn as useSpecularTracking, u as useTimer, xt as useToast, v as useTokenColor, y as useTouchGate, b as useUserInvalidAria, x as useViewportReady, Ht as vReveal, An as vSpecular, m as writeClipboard };
