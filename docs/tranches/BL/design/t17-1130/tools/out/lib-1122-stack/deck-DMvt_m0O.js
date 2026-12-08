import { t as e } from "./class-names-Cgi7eT1S.js";
import { n as t } from "./useReducedMotion-vCXA_vyM.js";
import { computed as n, createElementBlock as r, createElementVNode as i, defineComponent as a, inject as o, normalizeClass as s, normalizeStyle as c, onBeforeUnmount as l, onMounted as u, openBlock as d, provide as f, readonly as p, ref as m, renderSlot as h, toDisplayString as g, toValue as _, unref as v, watch as y } from "vue";
import "./components/deck/styles/index.css";
//#region src/components/deck/composables/useDeck.ts
function b(e, t = {}) {
	let r = n(() => {
		let t = _(e);
		return Number.isFinite(t) ? Math.max(0, Math.trunc(t)) : 0;
	}), i = (e) => Math.max(0, Math.min(r.value - 1, e)), a = m(i(t.initial ?? 0)), o = m(a.value), s = m(0), c = m(!1), l = n(() => _(t.axis) ?? "horizontal"), u = n(() => r.value === 0 ? 0 : (a.value + 1) / r.value * 100), d = n(() => a.value > 0), f = n(() => a.value < r.value - 1), p = n(() => {
		let e = `Slide ${a.value + 1} of ${r.value}`, n = t.label?.(a.value);
		return n ? `${e}: ${n}` : e;
	});
	function h(e) {
		return e === a.value ? "active" : e < a.value ? "prev" : "next";
	}
	function g(e) {
		let n = i(e);
		if (n === a.value) return;
		let r = a.value;
		a.value = n, c.value || (o.value = n), t.onChange?.(n, r);
	}
	function v(e, t = 0) {
		Number.isFinite(e) && (c.value = !0, o.value = e, s.value = Number.isFinite(t) ? t : 0);
	}
	return y(r, () => {
		let e = i(a.value);
		e !== a.value && g(e);
	}), {
		index: a,
		total: r,
		axis: l,
		progress: u,
		canNext: f,
		canPrev: d,
		position: o,
		velocity: s,
		continuous: c,
		liveMessage: p,
		stateFor: h,
		go: g,
		next: () => g(a.value + 1),
		prev: () => g(a.value - 1),
		first: () => g(0),
		last: () => g(r.value - 1),
		feed: v
	};
}
//#endregion
//#region src/components/deck/constants.ts
var x = "button, a, input, textarea, select, [role=button]";
//#endregion
//#region src/components/deck/composables/useDeckKeyboard.ts
function S(e) {
	return !!e?.closest?.(x);
}
function C(e, t, n = {}) {
	if ((n.isControl ?? S)(e.target)) return !1;
	let r = (_(n.axis) ?? "horizontal") === "vertical", i = r ? "ArrowDown" : "ArrowRight", a = r ? "ArrowUp" : "ArrowLeft";
	switch (e.key) {
		case i:
		case "PageDown":
		case " ":
			t.next();
			break;
		case a:
		case "PageUp":
			t.prev();
			break;
		case "Home":
			t.first();
			break;
		case "End":
			t.last();
			break;
		default:
			if (!(n.digits !== !1 && e.key >= "1" && e.key <= "9")) return !1;
			t.go(parseInt(e.key, 10) - 1);
			break;
	}
	return e.preventDefault(), !0;
}
function w(e, t = {}) {
	let n = null, r = (n) => C(n, e, t);
	u(() => {
		n = _(t.target) ?? (typeof window < "u" ? window : null), n?.addEventListener("keydown", r);
	}), l(() => {
		n?.removeEventListener("keydown", r), n = null;
	});
}
//#endregion
//#region src/components/deck/composables/useDeckSnap.ts
function T(e) {
	let { strip: n, deck: r } = e, i = e.continuous !== !1, a = 0, o = 0, s = -1, c = 0, d = 0, f = null, p = null, m = t(), h = typeof window > "u" || "onscrollend" in window, g, _ = !1, v, b, x = [
		"touchstart",
		"touchmove",
		"touchend",
		"touchcancel"
	], S, C = 0, w = !1, T = 0, E = () => {
		let e = n.value;
		return e ? Array.from(e.children) : [];
	};
	function D() {
		if (!n.value) return;
		let e = E(), t = e[0];
		if (!t) {
			a = 0;
			return;
		}
		let i = r.axis.value === "vertical", o = e[1];
		if (o && (a = i ? o.offsetTop - t.offsetTop : o.offsetLeft - t.offsetLeft), !a) {
			let e = t.getBoundingClientRect();
			a = i ? e.height : e.width;
		}
	}
	function O() {
		let e = n.value;
		return e ? r.axis.value === "vertical" ? e.scrollTop : e.scrollLeft : 0;
	}
	function k(e) {
		let t = n.value, i = E(), a = i[0], o = i[e];
		if (!t || !a || !o) return 0;
		let s = r.axis.value === "vertical", c = s ? o.offsetTop - a.offsetTop : o.offsetLeft - a.offsetLeft, l = s ? t.scrollHeight - t.clientHeight : t.scrollWidth - t.clientWidth;
		return Math.min(c, l);
	}
	function A() {
		let e = O(), t = E().length, n = 0, r = Infinity;
		for (let i = 0; i < t; i++) {
			let t = Math.abs(k(i) - e);
			t < r - .5 && (n = i, r = t);
		}
		return n;
	}
	function j(e) {
		o > 0 || w || s >= 0 && e !== s && Math.abs(O() - k(s)) < 1 || (s = e, r.go(e));
	}
	function M() {
		_ = !1, d = 0, N(), !S && !v && j(A()), !(!i || a <= 0) && (c = O() / a, r.feed(c, 0));
	}
	function N(e = !1) {
		let t = n.value;
		if (!(!w || !t || !e && (_ || S || v))) {
			if (w = !1, !e) return B(t, s, m.value ? "instant" : "smooth");
			j(A());
		}
	}
	function P(e) {
		let t = e.touches[0];
		if (!t) {
			if (!v) return;
			v = void 0, N(b === null), _ || j(A());
		} else if (!v) v = t, b = null;
		else if (b === null) {
			let e = Math.abs(t.clientX - v.clientX), n = Math.abs(t.clientY - v.clientY);
			if (e < 10 && n < 10) return;
			b = r.axis.value === "vertical" ? n > e : e > n, b && N(!0);
		}
	}
	function F(e) {
		let [t, n] = r.axis.value === "vertical" ? [e.deltaY, e.deltaX] : [e.deltaX, e.deltaY];
		if (Math.abs(t) <= Math.abs(n)) return;
		let i = Math.sign(t), a = !S || i !== C;
		C = i, b = void 0, clearTimeout(S), S = setTimeout(() => {
			S = void 0, _ || M();
		}, 150), a && N(!0);
	}
	function I() {
		if (_ = !0, w && m.value && (T ? (O() - k(s)) * T > 1 : A() !== s) && N(!0), clearTimeout(g), g = setTimeout(h ? M : () => n.value?.dispatchEvent(new Event("scrollend")), 150), !i || a <= 0) return;
		let e = performance.now(), t = O() / a, o = d ? (e - d) / 1e3 : 0, l = o > 0 ? (t - c) / o : 0;
		c = t, d = e, r.feed(t, l);
	}
	function L(e) {
		let t = e, n = r.axis.value === "vertical" ? t.snapTargetBlock : t.snapTargetInline;
		if (!n) return;
		let i = E().indexOf(n);
		i >= 0 && j(i);
	}
	function R() {
		let e = n.value;
		if (!(!e || typeof IntersectionObserver > "u")) {
			f?.disconnect(), f = new IntersectionObserver((e) => {
				e.some((e) => e.intersectionRatio >= .55) && j(A());
			}, {
				root: e,
				threshold: [
					.55,
					.75,
					1
				]
			});
			for (let e of E()) f.observe(e);
		}
	}
	function z(e, t = "smooth") {
		let r = n.value;
		!r || !E()[e] || (s = e, T = Math.sign(e - A()), !w && (o === 0 && (m.value ? _ || S : _ && b !== void 0) ? w = !0 : B(r, e, m.value ? "instant" : t)));
	}
	function B(e, t, n) {
		let i = k(t);
		if (Math.abs(O() - i) < 1) return;
		o += 1, e.scrollTo(r.axis.value === "vertical" ? {
			top: i,
			behavior: n
		} : {
			left: i,
			behavior: n
		});
		let a = !1, s = (t) => {
			if (!(a || t && S)) {
				if (t && Math.abs(O() - i) > 1) {
					setTimeout(() => _ || s(), 150);
					return;
				}
				a = !0, clearTimeout(c), e.removeEventListener("scrollend", s), --o, o === 0 && !_ && j(A());
			}
		}, c = setTimeout(s, 900);
		e.addEventListener("scrollend", s);
	}
	return y(() => r.index.value, (e) => e !== s && z(e)), y(() => r.total.value, () => {
		D(), R();
	}), u(() => {
		let e = n.value;
		if (e) {
			D(), "onscrollsnapchange" in e ? e.addEventListener("scrollsnapchange", L) : R(), e.addEventListener("scroll", I, { passive: !0 }), e.addEventListener("wheel", F, { passive: !0 });
			for (let t of x) e.addEventListener(t, P, { passive: !0 });
			e.addEventListener("scrollend", M), typeof ResizeObserver < "u" && (p = new ResizeObserver(() => D()), p.observe(e)), z(r.index.value, "instant");
		}
	}), l(() => {
		let e = n.value;
		e?.removeEventListener("scrollsnapchange", L), e?.removeEventListener("scroll", I), e?.removeEventListener("wheel", F);
		for (let t of x) e?.removeEventListener(t, P);
		e?.removeEventListener("scrollend", M), clearTimeout(S), f?.disconnect(), f = null, p?.disconnect(), p = null, clearTimeout(g);
	}), {
		scrollTo: z,
		measure: D
	};
}
//#endregion
//#region src/components/deck/composables/useDeckHashSync.ts
function E(e, t) {
	return t?.[e] ?? String(e + 1);
}
function D(e, t = {}) {
	let { ids: n } = t;
	function r() {
		if (typeof window > "u") return null;
		let t = decodeURIComponent(window.location.hash.replace(/^#/, ""));
		if (!t) return null;
		if (n) {
			let e = n.indexOf(t);
			if (e >= 0) return e;
		}
		let r = Number(t);
		return Number.isInteger(r) && r >= 1 && r <= e.total.value ? r - 1 : null;
	}
	function i(e) {
		if (typeof window > "u") return;
		let t = `#${encodeURIComponent(E(e, n))}`;
		window.location.hash !== t && window.history.replaceState(null, "", t);
	}
	function a() {
		let t = r();
		t != null && e.go(t);
	}
	u(() => {
		if (!(typeof window > "u")) {
			if (t.initial !== !1) {
				let t = r();
				t != null && e.go(t);
			}
			i(e.index.value), window.addEventListener("hashchange", a);
		}
	}), l(() => {
		typeof window > "u" || window.removeEventListener("hashchange", a);
	}), y(() => e.index.value, i);
}
//#endregion
//#region src/components/deck/composables/useDeckSwipe.ts
var O = 44;
function k(e, t, n = {}) {
	let r = n.threshold ?? 44, i = 0, a = 0, o = -1;
	function s(e) {
		e.pointerType === "mouse" && e.button !== 0 || n.enabled && !n.enabled() || (o = e.pointerId, i = e.clientX, a = e.clientY);
	}
	function c(e) {
		if (e.pointerId !== o) return;
		o = -1;
		let s = e.clientX - i, c = e.clientY - a, l = (_(n.axis?.()) ?? "horizontal") === "vertical", u = l ? c : s;
		Math.abs(u) < r || Math.abs(u) <= Math.abs(l ? s : c) || (u < 0 ? t.next() : t.prev());
	}
	function d(e) {
		e.pointerId === o && (o = -1);
	}
	u(() => {
		let t = e.value;
		t && (t.addEventListener("pointerdown", s), t.addEventListener("pointerup", c), t.addEventListener("pointercancel", d));
	}), l(() => {
		let t = e.value;
		t && (t.removeEventListener("pointerdown", s), t.removeEventListener("pointerup", c), t.removeEventListener("pointercancel", d));
	});
}
//#endregion
//#region src/components/deck/composables/useEdgeZones.ts
function A(e, t = {}) {
	let n = t.band ?? .12, r = t.minBand ?? 64, i = m(!1), a = m(!1);
	function o() {
		return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: fine)").matches;
	}
	function s(t) {
		let s = e.value;
		if (!s || !o()) return;
		let c = s.getBoundingClientRect(), l = Math.max(1, Math.min(c.width * n, c.width / 2)), u = Math.max(l, Math.min(r, c.width / 2)), d = t.clientX - c.left;
		i.value = d >= 0 && d <= u, a.value = d >= c.width - u && d <= c.width;
	}
	function c() {
		i.value = !1, a.value = !1;
	}
	return u(() => {
		let t = e.value;
		t && (t.addEventListener("pointermove", s), t.addEventListener("pointerleave", c));
	}), l(() => {
		let t = e.value;
		t && (t.removeEventListener("pointermove", s), t.removeEventListener("pointerleave", c));
	}), {
		atStart: i,
		atEnd: a
	};
}
//#endregion
//#region src/components/deck/composables/useDeckCapture.ts
var j = [
	"live",
	"print",
	"export",
	"freeze"
], M = "data-deck-settled";
function N(e) {
	let t = e ?? (typeof window < "u" ? window.location.search : ""), n = new URLSearchParams(t).get("capture");
	return j.includes(n ?? "") ? n : "live";
}
function P() {
	return new Promise((e) => {
		if (typeof requestAnimationFrame != "function") {
			e();
			return;
		}
		requestAnimationFrame(() => e());
	});
}
function F(e = {}) {
	let t = e.mode ?? N(), n = m(!1), r = [...e.settlers ?? []];
	function i(e) {
		r.push(e);
	}
	async function a() {
		await Promise.all(r.map((e) => e())), await P(), await P(), n.value = !0, typeof document < "u" && document.documentElement.setAttribute(M, t);
	}
	return u(() => {
		typeof document > "u" || (document.documentElement.dataset.deckCapture = t, t !== "live" && a());
	}), l(() => {
		typeof document > "u" || (delete document.documentElement.dataset.deckCapture, document.documentElement.removeAttribute(M));
	}), {
		mode: t,
		settled: p(n),
		onSettle: i,
		settle: a
	};
}
//#endregion
//#region src/components/deck/window.ts
var I = (e, t, n) => e < t ? t : e > n ? n : e;
function L(e, t, n, r = {}) {
	let i = Math.max(1, Math.min(n, e)), a = Math.max(0, e - i), o = I(t - Math.floor(i / 2), 0, a);
	if (r.policy === "nudge" && r.from != null) {
		let e = +(i >= 3), n = t - (i - 1 - e), s = t - e;
		o = I(I(r.from, n, s), 0, a);
	}
	let s = Math.min(i, e), c = Array.from({ length: s }, (e, t) => o + t);
	return {
		shown: c,
		start: o,
		clippedStart: c.length > 0 && c[0] > 0,
		clippedEnd: c.length > 0 && c[c.length - 1] < e - 1
	};
}
//#endregion
//#region src/components/deck/slideContext.ts
var R = Symbol("glass-slide-context");
function z(e) {
	f(R, e);
}
function B() {
	return o(R, null) ?? {
		index: n(() => 0),
		total: n(() => 1),
		active: n(() => !0)
	};
}
var V = Symbol("glass-deck-core");
function H(e) {
	f(V, e);
}
function U() {
	return o(V, null);
}
//#endregion
//#region src/components/deck/DeckStage.vue?vue&type=script&setup=true&lang.ts
var W = [
	"data-register",
	"data-axis",
	"data-fullscreen",
	"data-ratio",
	"aria-roledescription",
	"aria-label"
], G = {
	class: "deck-ground",
	"aria-hidden": "true"
}, K = {
	class: "sr-only",
	"aria-live": "polite",
	"aria-atomic": "true"
}, q = /* @__PURE__ */ a({
	__name: "DeckStage",
	props: {
		deck: {},
		register: { default: "turn" },
		ratio: { default: 16 / 9 },
		fullscreen: {
			type: Boolean,
			default: !1
		},
		ariaLabel: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let a = t, o = m(null);
		H(a.deck), a.register === "snap" && T({
			strip: o,
			deck: a.deck
		});
		let l = n(() => ({ ...a.ratio ? { "--deck-ratio": String(a.ratio) } : {} }));
		return (n, u) => (d(), r("div", {
			"data-slot": "deck-stage",
			"data-register": t.register,
			"data-axis": t.deck.axis.value,
			"data-fullscreen": t.fullscreen ? "" : void 0,
			"data-ratio": t.ratio ? "" : void 0,
			role: "region",
			"aria-roledescription": t.ariaLabel ? "carousel" : void 0,
			"aria-label": t.ariaLabel,
			style: c(l.value),
			class: s(v(e)("deck-stage", a.class))
		}, [
			i("div", G, [h(n.$slots, "ground")]),
			i("div", {
				ref_key: "stripEl",
				ref: o,
				class: "deck-strip",
				"data-slot": "deck-strip"
			}, [h(n.$slots, "default")], 512),
			h(n.$slots, "chrome"),
			i("p", K, g(t.deck.liveMessage.value), 1)
		], 14, W));
	}
}), J = [
	"data-state",
	"data-dark",
	"aria-label",
	"aria-hidden",
	"inert"
], Y = /* @__PURE__ */ a({
	__name: "DeckSlide",
	props: {
		index: {},
		entry: {},
		state: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let i = t, a = U(), o = n(() => i.state ?? a?.stateFor(i.index) ?? "active"), c = n(() => a?.total.value ?? 1), l = n(() => o.value === "active");
		return z({
			index: n(() => i.index),
			total: c,
			active: l
		}), (n, a) => (d(), r("section", {
			"data-slot": "deck-slide",
			"data-state": o.value,
			"data-dark": t.entry?.dark ? "" : void 0,
			class: s(v(e)("deck-slide", t.entry?.dark && "dark", i.class)),
			"aria-label": t.entry?.ariaLabel ?? t.entry?.title,
			"aria-roledescription": "slide",
			"aria-hidden": l.value ? void 0 : "true",
			inert: !l.value || void 0
		}, [h(n.$slots, "default", {
			index: t.index,
			total: c.value,
			active: l.value
		})], 10, J));
	}
});
//#endregion
export { w as _, U as a, M as c, A as d, O as f, C as g, T as h, z as i, N as l, D as m, q as n, B as o, k as p, H as r, L as s, Y as t, F as u, x as v, b as y };
