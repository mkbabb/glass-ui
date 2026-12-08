import { t as e } from "./motionTempo-BKtIIfEW.js";
import { n as t } from "./springPresets-Cbe0Voqg.js";
import { n } from "./createContext-BhkE9mLH.js";
import { Fragment as r, computed as i, createElementBlock as a, createElementVNode as o, createVNode as s, defineComponent as c, mergeProps as l, nextTick as u, onScopeDispose as d, onUnmounted as f, openBlock as p, renderSlot as m, shallowRef as h, toDisplayString as g, toRef as _, unref as v, useAttrs as y } from "vue";
import { SpringProgress as b } from "@mkbabb/keyframes.js";
import { GripVertical as x } from "@lucide/vue";
import "./components/sortable-list/styles.css";
//#region src/components/sortable-list/context.ts
var S = n("glass-ui:sortable-list", "[glass-ui] <SortableItem> must be used inside <SortableList>"), C = S.provide, w = S.use, T = n("glass-ui:sortable-item", "[glass-ui] <SortableHandle> must be used inside <SortableItem>"), E = T.provide, D = T.use, ee = t("world").response * 1e3, O = 1.5, k = 900;
function A() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
var te = class {
	ring = [];
	size = 5;
	push(e, t, n = performance.now()) {
		this.ring.push({
			x: e,
			y: t,
			t: n
		}), this.ring.length > this.size && this.ring.shift();
	}
	reset() {
		this.ring.length = 0;
	}
	velocity() {
		let e = this.ring[0], t = this.ring[this.ring.length - 1];
		if (!e || !t) return {
			x: 0,
			y: 0
		};
		let n = (t.t - e.t) / 1e3;
		return n <= 0 ? {
			x: 0,
			y: 0
		} : {
			x: (t.x - e.x) / n,
			y: (t.y - e.y) / n
		};
	}
};
function j(e) {
	return O * Math.tanh(e / k);
}
function ne(n, r, i, a, o) {
	if (A() || r <= 0) return a(1), o(), { stop: () => {} };
	let s = t(n), c = new b({
		response: s.response * e(),
		dampingFraction: s.dampingFraction,
		initial: 0,
		initialVelocity: i / r,
		settleThreshold: s.settleBand,
		velocitySettleThreshold: s.settleBand,
		respectReducedMotion: !0
	}), l = !1, u = () => {
		l || (l = !0, a(1), o(), c.dispose());
	}, d = c.subscribe((e) => {
		l || (a(e), c.settled && (d(), u()));
	});
	return c.play(() => {}), c.target = 1, { stop: () => {
		l || (d(), l = !0, c.dispose());
	} };
}
//#endregion
//#region src/components/sortable-list/ghost.ts
function re(e, t) {
	let n = e.cloneNode(!0);
	n.id && n.removeAttribute("id");
	for (let e of n.querySelectorAll("[id]")) e.removeAttribute("id");
	n.removeAttribute("data-sortable-id"), n.classList.add("sortable-ghost__row");
	let r = document.createElement("div");
	r.className = "sortable-ghost", r.setAttribute("aria-hidden", "true"), r.style.position = "fixed", r.style.insetBlockStart = "0", r.style.insetInlineStart = "0", r.style.inlineSize = `${t.width}px`, r.style.blockSize = `${t.height}px`, r.appendChild(n);
	let i = t.left, a = t.top, o = () => {
		r.style.transform = `translate3d(${i}px, ${a}px, 0)`;
	};
	return o(), n.style.rotate = "0deg", document.body.appendChild(r), requestAnimationFrame(() => {
		r.isConnected && (r.classList.add("glass-floating"), r.dataset.lift = "");
	}), {
		plate: r,
		follow: (e, t) => {
			i = e, a = t, o();
		},
		tilt: (e) => {
			n.style.rotate = `${j(e)}deg`;
		},
		position: () => ({
			x: i,
			y: a
		}),
		land: () => {
			n.style.rotate = "0deg", delete r.dataset.lift, r.classList.remove("glass-floating");
		},
		destroy: () => {
			r.remove();
		}
	};
}
//#endregion
//#region src/components/sortable-list/resolve.ts
var M = /* @__PURE__ */ new Set();
function N(e, t) {
	let n = [], r = null, i = 0;
	for (let a of t) {
		let t = e.get(a);
		if (!(t instanceof HTMLElement)) continue;
		let o = t.getBoundingClientRect();
		n.push({
			id: a,
			top: o.top,
			left: o.left,
			block: o.height
		}), r !== null && (i = Math.max(i, o.top - r)), r = o.top;
	}
	return i === 0 && n.length > 0 && (i = n[0].block), {
		rows: n,
		pitch: i
	};
}
function P(e, t) {
	for (let n = 0; n < e.rows.length; n++) {
		let r = e.rows[n];
		if (t < r.top + r.block / 2) return n;
	}
	return e.rows.length;
}
function ie(e, t, n) {
	if (!e.group) return null;
	for (let r of M) {
		if (r === e || r.group !== e.group) continue;
		let i = r.getContainer();
		if (!i) continue;
		let a = i.getBoundingClientRect();
		if (t >= a.left && t <= a.right && n >= a.top && n <= a.bottom) return r;
	}
	return null;
}
//#endregion
//#region src/components/sortable-list/drag.ts
var F = "data-sortable-vacancy", I = "data-sortable-landing", L = "data-sortable-lifted", R = "data-sortable-armed", z = "data-sortable-closing", B = "--sortable-vacancy-block", V = "glass-floating";
function H(e) {
	let t = h(null), n = h(null), r = null, i = null, a = null, o = null, s = 0, c = 0, l = null, u = null, d = null, f = null, p = null, m = null, g = null, _ = null, v = new te();
	function y() {
		let t = e.handle.getContainer();
		return t instanceof HTMLElement ? t : null;
	}
	function b(t) {
		return e.getItems().findIndex((n) => e.getId(n) === t);
	}
	function x(t) {
		let n = e.getItems().find((n) => e.getId(n) === t);
		return n === void 0 ? String(t) : e.getLabel(n);
	}
	function S() {
		return e.getItems().map((t) => e.getId(t));
	}
	function C() {
		let e = a?.getBoundingClientRect();
		return e ? {
			x: e.left,
			y: e.top
		} : null;
	}
	function w(t, n) {
		let r = e.elements.get(t);
		r instanceof HTMLElement && (n === 0 ? r.style.removeProperty("transform") : r.style.transform = `translate3d(0, ${n}px, 0)`);
	}
	function T() {
		for (let t of e.elements.values()) t instanceof HTMLElement && t.style.removeProperty("transform");
	}
	function E(e) {
		let t = [y(), e?.getContainer() ?? null].filter((e) => e instanceof HTMLElement);
		for (let e of t) e.setAttribute(I, "");
		requestAnimationFrame(() => requestAnimationFrame(() => {
			for (let e of t) e.removeAttribute(I);
		}));
	}
	function D(e, t) {
		if (!f) return;
		let n = f.pitch, r = S();
		for (let i = 0; i < r.length; i++) {
			let a = r[i];
			i === e ? w(a, (t - e) * n) : t > e && i > e && i <= t ? w(a, -n) : t < e && i >= t && i < e ? w(a, n) : w(a, 0);
		}
	}
	function O(e) {
		if (!f) return;
		let t = S();
		for (let n = 0; n < t.length; n++) w(t[n], n > e ? -f.pitch : 0);
	}
	function k(t, n) {
		let r = y();
		if (!r) return;
		if (t === null) {
			T(), p = null, r.removeAttribute(R), r.style.removeProperty(B);
			return;
		}
		if (p === null) {
			let t = N(e.elements, S()), n = t.rows[0], i = r.getBoundingClientRect();
			p = n ? {
				dx: n.left - i.left,
				dy: n.top - i.top,
				pitch: t.pitch
			} : {
				dx: 0,
				dy: 0,
				pitch: 0
			};
		}
		let i = n ?? f?.pitch ?? 0;
		r.setAttribute(R, ""), r.style.setProperty(B, `${i}px`);
		let a = S();
		for (let e = 0; e < a.length; e++) w(a[e], e >= t ? i : 0);
	}
	function A(e) {
		let t = y();
		if (!t || !p) return null;
		let n = t.getBoundingClientRect();
		return {
			x: n.left + p.dx,
			y: n.top + p.dy + e * p.pitch
		};
	}
	function j() {
		if (t.value === null || a === null) return;
		let n = b(t.value);
		if (T(), f = N(e.elements, S()), o = a.getBoundingClientRect(), i) {
			if (i.target === null) {
				D(n, i.index);
				return;
			}
			O(n), i.target.setExternalSubjectBlock(o.height), i.target.setExternalDropIndex(i.index);
		}
	}
	function M(s, c) {
		if (t.value !== null) return !1;
		let l = b(s), u = e.elements.get(s);
		return l < 0 || !(u instanceof HTMLElement) ? !1 : (_ !== null && (clearTimeout(_), _ = null), y()?.removeAttribute(z), f = N(e.elements, S()), o = u.getBoundingClientRect(), t.value = s, r = c, i = {
			index: l,
			target: null
		}, n.value = l, a = u, e.announce(`Lifted ${x(s)}, position ${l + 1} of ${e.getItems().length}.`), !0);
	}
	function H(r, a, s = !1) {
		let c = t.value;
		if (c === null) return;
		i?.target && i.target !== a && (i.target.setExternalDropIndex(null), i.target.setExternalSubjectBlock(null));
		let l = a ? a.getItems().length + 1 : e.getItems().length, u = Math.max(0, l - 1), d = Math.min(Math.max(r, 0), u), f = b(c);
		i = {
			index: d,
			target: a
		}, a ? (a.setExternalSubjectBlock(o?.height ?? null), a.setExternalDropIndex(d), n.value = null, O(f)) : (n.value = d, D(f, d)), s && e.announce(`${x(c)}, proposed position ${d + 1} of ${l}.`);
	}
	function U(e) {
		let t = d;
		if (d = null, !t) return;
		m?.stop(), g?.destroy(), g = t;
		let n = t.position(), r = e ?? n, i = r.x - n.x, a = r.y - n.y, o = Math.hypot(i, a), s = v.velocity(), c = o === 0 ? 0 : (s.x * i + s.y * a) / o;
		t.land();
		let l = () => {
			t.destroy(), g === t && (g = null);
		};
		m = ne("dock", o, c, (e) => t.follow(n.x + i * e, n.y + a * e), () => {
			t.plate.dataset.done = "";
			let e = (n) => {
				n.target !== t.plate || n.propertyName !== "opacity" || (t.plate.removeEventListener("transitionend", e), l());
			};
			t.plate.addEventListener("transitionend", e), setTimeout(l, 400);
		});
	}
	function W() {
		i?.target?.setExternalDropIndex(null), i?.target?.setExternalSubjectBlock(null), T(), a?.removeAttribute(F), a?.removeAttribute(L), a?.classList.remove(V), a = null, o = null, f = null, l = null, t.value = null, n.value = null, r = null, i = null, v.reset(), document.removeEventListener("pointermove", Q), document.removeEventListener("pointerup", $), document.removeEventListener("pointercancel", ae), window.removeEventListener("scroll", j, !0), window.removeEventListener("resize", j);
	}
	function G() {
		let n = t.value, r = i;
		if (n === null || r === null) return;
		let a = e.getItems(), o = a.findIndex((t) => e.getId(t) === n);
		if (o < 0) {
			U(C()), W();
			return;
		}
		U(r.target ? r.target.getVacancyOrigin(r.index) : C());
		let s = a[o], c = e.getLabel(s), l = r.target, u = r.index, d = l ? l.getItems().length + 1 : a.length;
		if (E(l), W(), l) {
			let t = a.slice();
			t.splice(o, 1), e.onReorder(t), l.acceptExternal(u, s), e.announce(`Moved ${c} from ${e.handle.label} to ${l.label}, position ${u + 1} of ${d}.`), l.focusItem(n);
			return;
		}
		if (u !== o) {
			let t = a.slice(), [n] = t.splice(o, 1);
			t.splice(u, 0, n), e.onReorder(t);
		}
		e.announce(`Dropped ${c}, position ${u + 1} of ${a.length}.`), e.focusItem(n);
	}
	function K() {
		J();
		let n = t.value;
		if (n === null) return;
		let r = b(n), i = x(n), a = y();
		a?.setAttribute(z, ""), _ !== null && clearTimeout(_), _ = setTimeout(() => {
			a?.removeAttribute(z), _ = null;
		}, 400), o && U({
			x: o.left,
			y: o.top
		}), W(), e.announce(`Cancelled moving ${i}. Position ${r + 1} of ${e.getItems().length}.`), e.focusItem(n);
	}
	function q() {
		J(), _ !== null && clearTimeout(_), m?.stop(), d?.destroy(), d = null, g?.destroy(), g = null, t.value !== null && W();
	}
	function J() {
		u && (clearTimeout(u.hold), u = null, document.removeEventListener("pointermove", X), document.removeEventListener("pointerup", J), document.removeEventListener("pointercancel", J));
	}
	function Y() {
		let e = u;
		e && (J(), M(e.id, "pointer") && (l = e.pointerId, v.reset(), v.push(e.x, e.y), a && o && (s = e.x - o.left, c = e.y - o.top, d = re(a, o), a.setAttribute(F, "")), document.addEventListener("pointermove", Q), document.addEventListener("pointerup", $), document.addEventListener("pointercancel", ae), window.addEventListener("scroll", j, !0), window.addEventListener("resize", j)));
	}
	function X(e) {
		!u || e.pointerId !== u.pointerId || Math.hypot(e.clientX - u.x, e.clientY - u.y) < 8 || (Y(), Q(e));
	}
	function Z(e, n) {
		t.value !== null || u !== null || (u = {
			id: e,
			pointerId: n.pointerId,
			x: n.clientX,
			y: n.clientY,
			hold: setTimeout(Y, ee)
		}, document.addEventListener("pointermove", X), document.addEventListener("pointerup", J), document.addEventListener("pointercancel", J));
	}
	function Q(n) {
		let i = t.value;
		if (i === null || r !== "pointer" || n.pointerId !== l) return;
		v.push(n.clientX, n.clientY), d && (d.follow(n.clientX - s, n.clientY - c), d.tilt(v.velocity().x));
		let a = ie(e.handle, n.clientX, n.clientY);
		if (a) {
			H(P(N(a.getElements(), a.getItems().map((e) => a.getId(e))), n.clientY), a);
			return;
		}
		if (!f) return;
		let o = b(i), u = P(f, n.clientY);
		H(u > o ? u - 1 : u, null);
	}
	function $(e) {
		e.pointerId === l && G();
	}
	function ae(e) {
		e.pointerId === l && K();
	}
	function oe(n, o) {
		let s = o.key;
		if (s === " " || s === "Enter") {
			o.preventDefault(), t.value === null ? M(n, "keyboard") && a && (a.setAttribute(L, ""), a.classList.add(V)) : t.value === n && r === "keyboard" && G();
			return;
		}
		if (t.value !== n || r !== "keyboard") return;
		if (s === "Escape") {
			o.preventDefault(), K();
			return;
		}
		let c = i?.index ?? b(n);
		if (s === "ArrowUp" || s === "ArrowLeft") --c;
		else if (s === "ArrowDown" || s === "ArrowRight") c += 1;
		else if (s === "Home") c = 0;
		else if (s === "End") c = e.getItems().length - 1;
		else return;
		o.preventDefault(), H(c, null, !0);
	}
	return {
		dragId: t,
		dropIndex: n,
		beginPointer: Z,
		onKeydown: oe,
		partForExternal: k,
		vacancyOrigin: A,
		cancel: K,
		dispose: q
	};
}
//#endregion
//#region src/components/sortable-list/useSortable.ts
var U = "[data-sortable-handle]";
function W(e, t) {
	return t === null ? e.target === e.currentTarget : e.target instanceof Element && e.target.closest(t) !== null;
}
function G(e) {
	let { items: t, getId: n, getLabel: r = (e) => String(n(e)), label: a = "Sortable list", onReorder: o, onInsert: s, group: c, handleSelector: l = U } = e, f = /* @__PURE__ */ new Map(), p = h(""), m = null, g = null, _ = null;
	function v(e) {
		let i = t.value.find((t) => n(t) === e);
		return i === void 0 ? String(e) : r(i);
	}
	function y(e) {
		u(() => {
			f.get(e)?.querySelector(U)?.focus();
		});
	}
	let b = {
		group: c,
		label: a,
		getContainer: () => m,
		getItems: () => t.value,
		getId: (e) => n(e),
		getElements: () => f,
		setExternalDropIndex: (e) => {
			g = e, x.partForExternal(g, _);
		},
		setExternalSubjectBlock: (e) => {
			_ = e;
		},
		getVacancyOrigin: (e) => x.vacancyOrigin(e),
		acceptExternal: (e, t) => s?.(e, t),
		focusItem: y
	}, x = H({
		getItems: () => t.value,
		getId: (e) => n(e),
		getLabel: (e) => r(e),
		elements: f,
		handle: b,
		onReorder: (e) => o(e),
		announce: (e) => {
			p.value = e;
		},
		focusItem: y
	});
	function S(e, t = () => !1) {
		let n = i(t);
		return {
			ref: (t) => {
				t instanceof Element ? f.set(e, t) : f.delete(e);
			},
			dataAttrs: { "data-sortable-id": String(e) },
			disabled: n,
			onPointerdown: (t) => {
				n.value || t.button !== 0 || W(t, l) && x.beginPointer(e, t);
			},
			onKeydown: (t) => {
				n.value || W(t, l) && x.onKeydown(e, t);
			},
			release: () => {
				f.delete(e);
			}
		};
	}
	let C = {
		ref: (e) => {
			m = e instanceof Element ? e : null;
		},
		dataAttrs: { "data-sortable-container": c ?? "" }
	};
	return M.add(b), d(() => {
		M.delete(b), x.dispose();
	}), {
		registerItem: S,
		container: C,
		isDragging: i(() => x.dragId.value !== null),
		dragId: i(() => x.dragId.value),
		dropIndex: i(() => x.dropIndex.value),
		announcement: i(() => p.value),
		getItemLabel: v
	};
}
//#endregion
//#region src/components/sortable-list/SortableList.vue?vue&type=script&setup=true&lang.ts
var K = ["aria-label"], q = {
	class: "sr-only",
	"aria-live": "polite",
	"aria-atomic": "true"
}, J = /* @__PURE__ */ c({
	inheritAttrs: !1,
	__name: "SortableList",
	props: {
		items: {},
		getId: {},
		getLabel: {},
		label: { default: "Sortable list" },
		group: {},
		handleSelector: { default: "[data-sortable-handle]" }
	},
	emits: ["reorder", "insert"],
	setup(e, { expose: t, emit: n }) {
		let s = e, c = y(), u = n, d = _(s, "items"), f = i(() => c["aria-label"] ?? s.label), h = G({
			items: d,
			getId: s.getId,
			getLabel: s.getLabel,
			label: s.label,
			group: s.group,
			handleSelector: s.handleSelector,
			onReorder: (e) => u("reorder", e),
			onInsert: (e, t) => u("insert", e, t)
		});
		return C(h), t({
			isDragging: h.isDragging,
			dragId: h.dragId
		}), (e, t) => (p(), a(r, null, [o("ul", l({
			ref: v(h).container.ref,
			class: "sortable-list"
		}, {
			...v(c),
			...v(h).container.dataAttrs
		}, { "aria-label": f.value }), [m(e.$slots, "default", {
			isDragging: v(h).isDragging.value,
			dragId: v(h).dragId.value
		})], 16, K), o("span", q, g(v(h).announcement.value), 1)], 64));
	}
}), Y = ["aria-disabled", "data-disabled"], X = { class: "sortable-item__content" }, Z = /* @__PURE__ */ c({
	__name: "SortableItem",
	props: {
		id: {},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = w(), r = n.registerItem(t.id, () => t.disabled), s = i(() => n.getItemLabel(t.id)), c = i(() => n.dragId.value === t.id);
		return f(r.release), E({
			id: t.id,
			label: s,
			binding: r
		}), (t, n) => (p(), a("li", l({
			ref: v(r).ref,
			class: "sortable-item"
		}, v(r).dataAttrs, {
			"aria-disabled": e.disabled || void 0,
			"data-disabled": e.disabled || void 0,
			onPointerdown: n[0] ||= (...e) => v(r).onPointerdown && v(r).onPointerdown(...e),
			onKeydown: n[1] ||= (...e) => v(r).onKeydown && v(r).onKeydown(...e)
		}), [o("div", X, [m(t.$slots, "default", { isBeingDragged: c.value })])], 16, Y));
	}
}), Q = [
	"type",
	"disabled",
	"aria-label"
], $ = /* @__PURE__ */ c({
	inheritAttrs: !1,
	__name: "SortableHandle",
	props: { type: { default: "button" } },
	setup(e) {
		let t = y(), n = D(), r = i(() => t["aria-label"] ?? `Reorder ${n.label.value}`);
		return (i, o) => (p(), a("button", l(v(t), {
			type: e.type,
			class: "sortable-handle glass-drag-grabbable",
			"data-sortable-handle": "",
			"data-control-target": "",
			disabled: v(n).binding.disabled.value,
			"aria-label": r.value
		}), [m(i.$slots, "default", {}, () => [s(v(x), {
			class: "sortable-handle__grip",
			"aria-hidden": "true"
		})])], 16, Q));
	}
});
//#endregion
export { $ as SortableHandle, Z as SortableItem, J as SortableList };
