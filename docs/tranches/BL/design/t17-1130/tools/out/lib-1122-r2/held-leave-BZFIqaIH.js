import { t as e } from "./class-names-Cgi7eT1S.js";
import { n as t } from "./modal-layers-CwaSqzkc.js";
import { r as n } from "./root-scroll-lock-hPwz1o9z.js";
import { t as r } from "./outside-DvAwLNOn.js";
import { computed as i, createBlock as a, createCommentVNode as o, createElementBlock as s, createVNode as c, defineComponent as l, inject as u, normalizeClass as d, normalizeStyle as f, onBeforeUnmount as p, openBlock as m, provide as h, renderSlot as g, unref as _, useId as v, vShow as y, watch as b, withCtx as x, withDirectives as S, withModifiers as C } from "vue";
import { Presence as w, injectConfigProviderContext as T, injectDialogRootContext as E } from "reka-ui";
//#region src/components/_shared/overlay/shadow-modal.ts
var D = Symbol("glass-dialog-modal");
function O(e) {
	let t = e?.getRootNode?.();
	return t?.nodeType === 11 && "host" in t ? t : null;
}
function k() {
	let e = T(null);
	return i(() => O(e?.teleportTo?.value) !== null);
}
function A(e) {
	h(D, e);
}
function j() {
	let e = E(), t = u(D, null);
	return t ? {
		...e,
		modal: t
	} : e;
}
var M = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakSet();
function P(e) {
	let t = M.get(e) ?? 0;
	if (t === 0) {
		let t = e.getAttribute("aria-hidden");
		t !== null && t !== "false" ? N.add(e) : e.setAttribute("aria-hidden", "true");
	}
	M.set(e, t + 1);
}
function F(e) {
	let t = (M.get(e) ?? 1) - 1;
	if (t > 0) return void M.set(e, t);
	M.delete(e), N.delete(e) || e.removeAttribute("aria-hidden");
}
function I(e, t, n) {
	let r = /* @__PURE__ */ new Set([t, ...Array.from(e.querySelectorAll("[aria-live], script"))]), i = /* @__PURE__ */ new Set();
	for (let t of r) for (let n = t; n && n !== e && !i.has(n); n = n.parentNode) i.add(n);
	let a = (e) => {
		for (let t of Array.from(e.children)) i.has(t) ? r.has(t) || a(t) : (P(t), n.push(t));
	};
	a(e);
}
function L(e) {
	let t = [];
	for (let n = e;;) {
		let e = O(n);
		if (I(e ?? n.ownerDocument.body, n, t), !e) break;
		n = e.host;
	}
	return () => t.splice(0).forEach(F);
}
function R(e) {
	let t = k(), n = () => e.modal() && t.value;
	return b(() => n() ? e.content() : null, (e, t, n) => {
		e?.isConnected && O(e) && n(L(e));
	}, { flush: "post" }), {
		focusOutside: (e) => {
			n() && e.preventDefault();
		},
		pointerDownOutside: (e) => {
			let t = e.detail?.originalEvent;
			n() && t && (t.button === 2 || t.button === 0 && t.ctrlKey) && e.preventDefault();
		}
	};
}
//#endregion
//#region src/components/_shared/overlay/focus-return.ts
function z(e) {
	return (t) => {
		if (t.defaultPrevented) return;
		t.preventDefault();
		let n = document.activeElement;
		n && n !== document.body && !B(t.target) || e()?.focus({ preventScroll: !0 });
	};
}
function B(e) {
	for (let t = document.activeElement; e && t; t = t.shadowRoot?.activeElement ?? null) if (e.contains(t)) return !0;
	return !1;
}
//#endregion
//#region src/components/dialog/ModalScrim.vue?vue&type=script&setup=true&lang.ts
var V = ["data-state"], H = /* @__PURE__ */ l({
	__name: "ModalScrim",
	props: { present: { type: Boolean } },
	setup(e) {
		let t = e, i = E();
		return n(() => t.present), (e, t) => (m(), s("div", {
			"data-slot": "modal-scrim",
			"data-state": _(i).open.value ? "open" : "closed",
			style: f({ pointerEvents: _(i).open.value ? "auto" : "none" }),
			onMousedown: t[0] ||= C(() => {}, [
				"left",
				"self",
				"prevent"
			]),
			onClick: t[1] ||= (...e) => _(r) && _(r)(...e)
		}, [g(e.$slots, "default")], 44, V));
	}
}), U = {
	key: 0,
	class: "glass-focus-veil",
	"data-engaged": "",
	"aria-hidden": "true"
}, W = /* @__PURE__ */ l({
	__name: "ModalOverlay",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		opacity: { default: null },
		forceMount: { type: Boolean },
		veil: {
			type: Boolean,
			default: !1
		},
		layer: { default: 0 }
	},
	setup(n) {
		let r = n, l = i(() => r.opacity == null && r.layer === 0 ? void 0 : {
			...r.opacity == null ? {} : { opacity: r.opacity },
			...r.layer === 0 ? {} : { zIndex: t(r.layer) }
		}), u = j();
		return (t, n) => _(u).modal.value ? (m(), a(_(w), {
			key: 0,
			present: r.forceMount || _(u).open.value,
			"force-mount": r.forceMount || !_(u).unmountOnHide.value
		}, {
			default: x(({ present: n }) => [S(c(H, {
				present: _(u).unmountOnHide.value || n,
				class: d(_(e)("fixed inset-0 z-overlay bg-overlay-scrim", r.class)),
				style: f(l.value)
			}, {
				default: x(() => [r.veil ? (m(), s("span", U)) : o("", !0), g(t.$slots, "default")]),
				_: 3
			}, 8, [
				"present",
				"class",
				"style"
			]), [[y, _(u).unmountOnHide.value || n]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : o("", !0);
	}
});
//#endregion
//#region src/components/sheet/motion.ts
function G(e, t, n = 0) {
	let r = n > 0 ? `calc(${t} * (100% + ${n}px))` : `${t * 100}%`, i = n > 0 ? `calc(${-t} * (100% + ${n}px))` : `${-t * 100}%`;
	switch (e) {
		case "right": return `${r} 0`;
		case "left": return `${i} 0`;
		case "bottom": return `0 ${r}`;
		case "top": return `0 ${i}`;
	}
}
function K(e, t) {
	let { translate: n, transform: r } = e.style;
	e.style.translate = "none", e.style.transform = "none";
	let i = e.getBoundingClientRect();
	e.style.translate = n, e.style.transform = r;
	let a = t === "right" ? document.documentElement.clientWidth - i.right : t === "left" ? i.left : t === "bottom" ? window.innerHeight - i.bottom : i.top;
	return Math.max(0, Math.round(a * 100) / 100);
}
function q(e, t) {
	return `${e === "left" || e === "right" ? "skewY" : "skewX"}(calc(var(--sheet-enter-skew) * ${(e === "left" || e === "top" ? -1 : 1) * Math.max(0, t)}))`;
}
function J(e) {
	return Math.min(1, Math.max(0, 1 - e));
}
var Y = .28, X = .44;
function Z(e) {
	return Y + X * Math.min(1, Math.max(0, e));
}
function Q(e, t) {
	let n = Z(e);
	return t <= 0 ? n : n * Math.min(1, Math.max(0, e) / t);
}
//#endregion
//#region src/components/_shared/overlay/held-leave.ts
function $(e) {
	let t = () => {
		let t = e.element();
		t && (e.emit(), t.dispatchEvent(new CustomEvent("leave-finished", {
			bubbles: !0,
			composed: !0,
			detail: { kind: e.kind }
		})));
	};
	return b(e.present, (e) => e || t(), { flush: "sync" }), p(() => !e.open() && e.present() && t()), { attrs: { "data-leave-key": v() } };
}
//#endregion
export { K as a, W as c, A as d, j as f, J as i, B as l, R as m, Z as n, q as o, k as p, Q as r, G as s, $ as t, z as u };
