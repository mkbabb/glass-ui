import { computed as e, createBlock as t, createCommentVNode as n, createElementBlock as r, defineComponent as i, normalizeClass as a, onBeforeUnmount as o, onMounted as s, openBlock as c, ref as l, renderSlot as u, resolveDynamicComponent as d, withCtx as f } from "vue";
import "./components/text-mark/text-mark.css";
//#region src/components/text-mark/TextMark.vue?vue&type=script&setup=true&lang.ts
var p = "screen and (prefers-reduced-motion: no-preference) and (scripting: enabled) and (forced-colors: none)", m = /* @__PURE__ */ new WeakMap(), h = null;
function g(e, t) {
	h ??= new IntersectionObserver((e) => e.map((e) => m.get(e.target)?.(e)).forEach((e) => e?.()), { threshold: 0 }), m.set(e, t), h.observe(e);
}
function _(e) {
	m.delete(e), h?.unobserve(e);
}
function v(e, t) {
	let n = Array.from(e.getClientRects()).filter((e) => e.width > 0 && e.height > 0);
	if (n.length === 0) return [];
	if (n.length === 1) {
		let r = document.createRange();
		return r.selectNodeContents(e), r.setEndBefore(t), [{
			rect: n[0],
			range: r
		}];
	}
	let r = n.map(() => null), i = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), a = document.createRange();
	for (let e = i.nextNode(); e; e = i.nextNode()) {
		if (t.contains(e)) continue;
		let i = e.length;
		for (let t = 0; t < i; t++) {
			a.setStart(e, t), a.setEnd(e, t + 1);
			let i = a.getClientRects()[0];
			if (!i || i.width === 0) continue;
			let o = i.left + i.width / 2, s = i.top + i.height / 2, c = n.findIndex((e) => o >= e.left && o <= e.right && s >= e.top && s <= e.bottom);
			if (c < 0) continue;
			let l = r[c] ??= {
				rect: n[c],
				range: document.createRange()
			};
			l.range.collapsed && l.range.startContainer === document && l.range.setStart(e, t), l.range.setEnd(e, t + 1);
		}
	}
	return r.filter((e) => e !== null);
}
function y(e, t) {
	let n = t.cloneContents(), r = t.commonAncestorContainer;
	for (r.nodeType === Node.TEXT_NODE && (r = r.parentNode); r && r !== e; r = r.parentNode) {
		let e = r.cloneNode(!1);
		e.appendChild(n), n = e;
	}
	let i = document.createElement(e.localName);
	return i.className = e.className, e.style.cssText && (i.style.cssText = e.style.cssText), i.appendChild(n), i;
}
//#endregion
//#region src/components/text-mark/TextMark.vue
var b = /* @__PURE__ */ i({
	__name: "TextMark",
	props: {
		shape: { default: "underline" },
		seat: { default: "skip" },
		draw: {
			type: Boolean,
			default: !0
		},
		retrigger: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["drawn"],
	setup(i, { emit: m }) {
		let h = i, b = m, x = l(null), S = l(null), C = l(h.draw ? "wait" : "rest"), w = e(() => h.shape === "highlight" ? "mark-highlight" : h.seat === "clear" ? "mark-underline mark-clear" : "mark-underline"), T = 0, E = null, D = () => !(window.matchMedia?.(p)?.matches ?? !1);
		function O() {
			C.value !== "rest" && (C.value = "rest", h.retrigger || k(), requestAnimationFrame(() => b("drawn")));
		}
		function k() {
			E?.removeEventListener("change", O), E = null, x.value && _(x.value);
		}
		function A() {
			let e = x.value, t = S.value;
			if (!e || !t) return;
			if (getComputedStyle(e).display !== "inline") return O;
			let n = t.getBoundingClientRect(), r = v(e, t);
			if (r.length === 0) return O;
			let i = r.map(({ rect: t, range: r }, i) => {
				let a = document.createElement("span");
				a.className = "mark-line", a.style.cssText = `left:${t.left - n.left - 1}px;top:${t.top - n.top}px;width:${t.width + 2}px;height:${t.height}px;line-height:${t.height}px;--mark-i:${i};--mark-w:${t.width + 2}px`;
				let o = document.createElement("span");
				return o.className = "mark-slide", o.appendChild(y(e, r)), a.appendChild(o), a;
			});
			return () => {
				t.replaceChildren(...i), T = i.length, C.value = "draw", document.fonts?.status === "loading" && document.fonts.ready.then(() => {
					C.value === "draw" && O();
				});
			};
		}
		function j(e) {
			if (D()) return O;
			if (C.value === "wait" && e.isIntersecting) return A();
			C.value === "rest" && h.retrigger && !e.isIntersecting && (C.value = "wait");
		}
		function M(e) {
			C.value !== "draw" || e.animationName !== "text-mark-window" || --T <= 0 && O();
		}
		return s(() => {
			if (C.value === "rest") return void requestAnimationFrame(() => b("drawn"));
			if (D() || typeof IntersectionObserver > "u") return O();
			E = window.matchMedia(p), E.addEventListener("change", O), x.value && g(x.value, j);
		}), o(k), (e, o) => (c(), t(d(i.shape === "highlight" ? "mark" : "span"), {
			ref_key: "root",
			ref: x,
			class: a(w.value),
			"data-ink": C.value,
			onAnimationend: M
		}, {
			default: f(() => [u(e.$slots, "default"), C.value === "rest" ? n("", !0) : (c(), r("span", {
				key: 0,
				ref_key: "layer",
				ref: S,
				class: "mark-layer",
				"aria-hidden": "true",
				inert: ""
			}, null, 512))]),
			_: 3
		}, 40, ["class", "data-ink"]));
	}
});
//#endregion
export { b as TextMark };
