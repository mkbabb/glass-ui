import "./handmark.css";
import { t as e } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { n as t } from "./constants-Dk96HZHu.js";
import { n, t as r } from "./prng-2uS6J_A1.js";
import { Fragment as i, computed as a, createCommentVNode as o, createElementBlock as s, createElementVNode as c, defineComponent as l, nextTick as u, normalizeStyle as d, onBeforeUnmount as f, onMounted as p, openBlock as m, ref as h, renderList as ee, renderSlot as g, unref as te, useId as ne, watch as _ } from "vue";
//#region src/components/handmark/stroke.ts
var v = [
	"underline",
	"strike",
	"circle",
	"highlight"
], y = .5444, b = .7515, x = 1, S = .6244, C = .06, w = .1, T = Math.SQRT1_2 * y, E = Math.cbrt(2), D = .055;
E * .9115 * 1.055 * 1.036;
var O = (e) => Math.round(e * 1e3) / 1e3, k = (e) => e * Math.PI / 180;
function A(e) {
	let t = n(e >>> 0);
	return {
		next: t,
		span: (e, n) => e + t() * (n - e),
		sign: (e = .5) => t() < e ? 1 : -1
	};
}
function j(e, t) {
	return e * .2 * t ** .75;
}
function M(e) {
	return 140 + .55 * e;
}
function N(e = 24) {
	let t = [];
	for (let n = 0; n <= e; n++) {
		let r = n / e, i = r * r * r * (10 + r * (-15 + 6 * r));
		t.push(`${O(i)} ${O(r * 100)}%`);
	}
	return `linear(${t.join(", ")})`;
}
function P(e, t) {
	let n = 1.2086000000000001 * t, r = Math.max(0, (e.height - n) / 2);
	return e.y + r + x * t;
}
function re(e, t) {
	let n = A(t.seed * 9541 + 17), r = e.width, i = P(e, t.fs), a = t.kind === "strike" ? i - T * t.fs : i + w * t.fs, o = n.span(.005, .02), s = Math.max(n.span(.012, .035), o + .004), c = n.sign(.7) * r * n.span(.006, .014), l = n.span(-.4, .4), u = Math.tan(k(n.span(-1.2, 1.2))), d = n.sign() * .55 * j(1, t.fs), f = r * (1 + o + s), p = e.x - o * r, m = Math.max(28, Math.round(f / 5)), h = [];
	for (let e = 0; e <= m; e++) {
		let t = e / m, n = p + t * f, r = 4 * t * (1 - t), i = a + c * (r + l * r * (1 - 2 * t)) + u * (n - p - f / 2);
		if (t > .94) {
			let e = (t - .94) / .06;
			i += d * e * e;
		}
		h.push({
			x: n,
			y: i
		});
	}
	return h;
}
function F(e, t) {
	return {
		a: E * (e.width / 2 + .06 * t),
		b: E * (b * t / 2 + .08 * t)
	};
}
function ie(e, t) {
	return F(e, t).a - e.width / 2;
}
function I(e, t) {
	let n = A(t.seed * 40503 + 101), { a: r, b: i } = F(e, t.fs), a = e.x + e.width / 2, o = P(e, t.fs) - b * t.fs / 2, s = k(n.span(118, 142)), c = k(n.span(384, 402)), l = n.span(.025, D), u = n.span(0, Math.PI * 2), d = n.span(0, Math.PI * 2), f = [];
	for (let e = 0; e <= 96; e++) {
		let t = e / 96, n = s + t * c, p = (1 + l * t) * (1 + .022 * Math.sin(n + u) + .014 * Math.sin(2 * n + d)), m = Math.cos(n), h = Math.sin(n);
		f.push({
			x: a + p * r * Math.sign(m) * Math.abs(m) ** (2 / 3),
			y: o + p * i * Math.sign(h) * Math.abs(h) ** (2 / 3)
		});
	}
	return f;
}
function L(e, t) {
	let n = A(t.seed * 34283 + 7), r = P(e, t.fs), i = S * t.fs, a = r + C * t.fs, o = a - i, s = n.span(.01, .02) * e.width, c = e.x - s, l = e.x + e.width + s, u = i * Math.tan(k(n.span(-2, 2))), d = i * Math.tan(k(n.span(-2, 2))), f = n.span(-.025, .025) * i, p = n.span(-.025, .025) * i, m = [];
	for (let e = 0; e <= 24; e++) {
		let t = e / 24;
		m.push({
			x: c + t * (l - c),
			y: a + f * Math.sin(Math.PI * t)
		});
	}
	for (let e = 24; e >= 0; e--) {
		let t = e / 24, n = c + u + t * (l + d - (c + u));
		m.push({
			x: n,
			y: o + p * Math.sin(Math.PI * t)
		});
	}
	return m;
}
function R(e) {
	let t = (e) => e * e * (3 - 2 * e);
	return e < .05 ? .3 + .7 * t(e / .05) : e > .92 ? .25 + .75 * t((1 - e) / .08) : 1;
}
function z(e, t) {
	let n = e[Math.max(0, t - 1)], r = e[Math.min(e.length - 1, t + 1)], i = r.x - n.x, a = r.y - n.y, o = Math.hypot(i, a) || 1;
	return {
		x: i / o,
		y: a / o
	};
}
function B(e) {
	return e.length === 0 ? "" : e.map((e, t) => `${t === 0 ? "M" : "L"}${O(e.x)} ${O(e.y)}`).join(" ");
}
function V(e, t) {
	if (e.length < 2) return "";
	let n = [0];
	for (let t = 1; t < e.length; t++) n.push(n[t - 1] + Math.hypot(e[t].x - e[t - 1].x, e[t].y - e[t - 1].y));
	let r = n[n.length - 1] || 1, i = [], a = [];
	for (let o = 0; o < e.length; o++) {
		let s = t * R(n[o] / r) / 2, c = z(e, o), l = -c.y * s, u = c.x * s;
		i.push({
			x: e[o].x + l,
			y: e[o].y + u
		}), a.push({
			x: e[o].x - l,
			y: e[o].y - u
		});
	}
	return `${B(i.concat(a.reverse()))} Z`;
}
function ae(e) {
	return e.length ? `${B(e)} Z` : "";
}
function oe(e, t) {
	return (r(e) ^ t * 2654435761) >>> 0;
}
//#endregion
//#region src/components/handmark/HandMark.vue?vue&type=script&setup=true&lang.ts
var se = ["data-shape", "data-ink"], ce = { key: 0 }, le = { key: 1 }, ue = ["data-i"], de = ["width", "height"], fe = { key: 0 }, pe = [
	"id",
	"x",
	"y",
	"width",
	"height"
], me = [
	"data-i",
	"d",
	"stroke-width"
], he = [
	"d",
	"fill",
	"mask"
], H = "screen and (prefers-reduced-motion: no-preference)", U = /*#__PURE__*/ e(/* @__PURE__ */ l({
	__name: "HandMark",
	props: {
		shape: { default: "underline" },
		color: {},
		weight: { default: 1 },
		seed: {},
		draw: {
			type: Boolean,
			default: !0
		},
		trigger: { default: "mount" },
		retrigger: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["drawn"],
	setup(e, { expose: n, emit: r }) {
		let l = e, v = r, y = (e) => Math.ceil(e * 1e3) / 1e3, b = (e) => Math.floor(e * 1e3) / 1e3, x = ne().replace(/[^a-zA-Z0-9_-]/g, ""), C = h(null), w = h([]), T = h([]), E = h(0), D = h(0), O = h(l.draw ? l.trigger === "in-view" ? "wait" : "draw" : "rest"), k = a(() => {
			let e = Number(l.color);
			return l.color !== void 0 && Number.isFinite(e) ? e : null;
		}), A = a(() => l.shape === "highlight" ? "var(--hm-band)" : l.color ?? "var(--hm-ink, var(--primary))"), M = a(() => ({
			...k.value === null ? {} : { "--hm-h": `${k.value}` },
			"--hm-reserve": E.value ? `${E.value}px` : "0px",
			"--hm-lead": `${D.value}ms`
		}));
		function N(e) {
			let t = e.parentElement;
			for (; t && getComputedStyle(t).display.startsWith("inline");) t = t.parentElement;
			return t ?? document.body;
		}
		function P(e, t) {
			let n = N(e), r = Array.from(n.querySelectorAll(`.hm[data-shape="${l.shape}"]`)), i = /* @__PURE__ */ new Set();
			for (let e of Array.from(n.querySelectorAll(".hm"))) {
				let n = e.getBoundingClientRect();
				n.height > 0 && n.top < t - 1 && i.add(Math.round(n.top));
			}
			return {
				index: Math.max(0, r.indexOf(e)),
				line: i.size
			};
		}
		function F(e) {
			let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = document.createRange(), r = [];
			for (let e = t.nextNode(); e; e = t.nextNode()) if ((e.textContent ?? "").trim().length !== 0 && !e.parentElement?.closest("svg")) {
				n.selectNodeContents(e);
				for (let e of Array.from(n.getClientRects())) {
					if (e.width <= 0 || e.height <= 0) continue;
					let t = r.find((t) => Math.min(t.y + t.height, e.bottom) - Math.max(t.y, e.top) > Math.min(t.height, e.height) / 2);
					if (!t) {
						r.push({
							x: e.left,
							y: e.top,
							width: e.width,
							height: e.height
						});
						continue;
					}
					let n = Math.max(t.x + t.width, e.right), i = Math.max(t.y + t.height, e.bottom);
					t.x = Math.min(t.x, e.left), t.y = Math.min(t.y, e.top), t.width = n - t.x, t.height = i - t.y;
				}
			}
			return n.detach?.(), r.sort((e, t) => e.y - t.y || e.x - t.x);
		}
		function R(e, t) {
			let n = t / 2 + 1, r = (e) => b(Math.min(...e) - n), i = (e) => y(Math.max(...e) + n), a = e.map((e) => e.x), o = e.map((e) => e.y), s = r(a), c = r(o);
			return {
				x: s,
				y: c,
				width: y(i(a) - s),
				height: y(i(o) - c)
			};
		}
		function z(e, t, n) {
			if (l.shape === "highlight") {
				let r = L(e, {
					fs: t,
					seed: n
				}), i = r.length / 2, a = [{
					x: r[0].x,
					y: (r[0].y + r[r.length - 1].y) / 2
				}, {
					x: r[i - 1].x,
					y: (r[i - 1].y + r[i].y) / 2
				}], o = S * t * 1.6;
				return {
					ink: ae(r),
					guide: B(a),
					stroke: o,
					window: R(r.concat(a), o)
				};
			}
			let r = j(l.weight, t), i = l.shape === "circle" ? I(e, {
				fs: t,
				seed: n
			}) : re(e, {
				fs: t,
				seed: n,
				kind: l.shape === "strike" ? "strike" : "underline"
			});
			return {
				ink: V(i, r),
				guide: B(i),
				stroke: r * 1.6,
				window: R(i, r * 1.6)
			};
		}
		function U() {
			let e = C.value;
			if (!e) return;
			let n = F(e);
			if (n.length === 0) return;
			let r = parseFloat(getComputedStyle(e).fontSize) || 16, i = (w.value[0] ?? e).getBoundingClientRect(), a = e.appendChild(document.createElement("span"));
			a.style.cssText = "position: absolute; width: 100px; height: 100px; visibility: hidden";
			let { width: o, height: s } = a.getBoundingClientRect();
			a.remove();
			let c = o / 100 || 1, u = s / 100 || 1, { index: d, line: f } = P(e, n[0].y), p = l.seed ?? oe((e.textContent ?? "").trim(), d);
			D.value = Math.round(f * 4 * t * 100) / 100;
			let m = [];
			for (let e of n) {
				let t = {
					x: (e.x - i.left) / c,
					y: (e.y - i.top) / u,
					width: e.width / c,
					height: e.height / u
				}, n = z(t, r, p + m.length);
				m.push({
					...n,
					box: {
						width: y(t.width),
						height: y(t.height)
					}
				});
			}
			T.value = m, E.value = l.shape === "circle" ? Math.max(0, ie({
				x: 0,
				y: 0,
				width: n[0].width / c,
				height: n[0].height / u
			}, r)) : 0;
		}
		let W = a(() => l.shape !== "circle"), ge = ["hm-reveal", "hm-draw"];
		function _e() {
			return C.value ? Array.from(C.value.querySelectorAll(".hm-reveal, .hm-mark, .hm-guide, .hm-ink")).flatMap((e) => e.getAnimations?.() ?? []) : [];
		}
		function G() {
			return !(window.matchMedia?.(H)?.matches ?? !0);
		}
		let K = /* @__PURE__ */ new Set(), q = !1;
		function J() {
			q || (q = !0, v("drawn"));
		}
		function Y() {
			if (G()) return J();
			q = !1, K.clear();
		}
		let X = () => O.value === "draw" && K.size >= T.value.length;
		function ve(e) {
			if (O.value !== "draw" || !ge.some((t) => e.animationName.startsWith(t))) return;
			let t = Number(e.target.getAttribute("data-i"));
			Number.isFinite(t) && K.add(t), X() && requestAnimationFrame(() => X() && J());
		}
		function ye() {
			if (O.value !== "draw") {
				O.value = "draw";
				return;
			}
			Y();
			for (let e of _e()) e.currentTime = 0, e.play();
		}
		let Z = null;
		function be(e) {
			if (typeof IntersectionObserver > "u") {
				O.value = "draw";
				return;
			}
			Z = new IntersectionObserver(([e]) => {
				e.intersectionRatio >= .5 ? (O.value = "draw", l.retrigger || (Z?.disconnect(), Z = null)) : l.retrigger && !e.isIntersecting && !G() && (O.value = "wait");
			}, { threshold: [0, .5] }), Z.observe(e);
		}
		let Q = null, $ = null;
		function xe(e) {
			e.matches || J();
		}
		return _(O, (e) => {
			e === "draw" && Y();
		}), p(() => {
			U(), (O.value === "rest" || G()) && J(), $ = window.matchMedia?.(H) ?? null, $?.addEventListener?.("change", xe), u(U), document.fonts?.ready?.then(U), O.value === "wait" && C.value && be(C.value), typeof ResizeObserver < "u" && C.value && (Q = new ResizeObserver(() => U()), Q.observe(C.value));
		}), f(() => {
			Q?.disconnect(), $?.removeEventListener?.("change", xe), Z?.disconnect();
		}), _(() => [
			l.shape,
			l.weight,
			l.seed
		], () => U()), n({ play: ye }), (t, n) => (m(), s("span", {
			class: "hm",
			ref_key: "root",
			ref: C,
			"data-shape": e.shape,
			"data-ink": O.value,
			style: d(M.value),
			onAnimationend: ve
		}, [e.shape === "strike" ? (m(), s("del", ce, [g(t.$slots, "default", {}, void 0, !0)])) : e.shape === "highlight" ? (m(), s("mark", le, [g(t.$slots, "default", {}, void 0, !0)])) : g(t.$slots, "default", {}, void 0, !0, 2), (m(!0), s(i, null, ee(T.value, (e, t) => (m(), s("span", {
			key: t,
			class: "hm-reveal",
			"data-i": t,
			style: d({
				left: `${e.window.x}px`,
				top: `${e.window.y}px`,
				width: `${e.window.width}px`,
				height: `${e.window.height}px`,
				"--hm-i": t,
				"--hm-wipe": `${e.window.width}px`
			})
		}, [(m(), s("svg", {
			ref_for: !0,
			ref_key: "frames",
			ref: w,
			class: "hm-mark",
			width: e.box.width,
			height: e.box.height,
			style: d({
				left: `${-e.window.x}px`,
				top: `${-e.window.y}px`
			}),
			"aria-hidden": "true",
			focusable: "false"
		}, [W.value ? o("", !0) : (m(), s("defs", fe, [c("mask", {
			id: `${te(x)}-${t}`,
			maskUnits: "userSpaceOnUse",
			x: e.window.x,
			y: e.window.y,
			width: e.window.width,
			height: e.window.height
		}, [c("path", {
			class: "hm-guide",
			"data-i": t,
			d: e.guide,
			pathLength: "1",
			fill: "none",
			stroke: "#fff",
			"stroke-width": e.stroke,
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		}, null, 8, me)], 8, pe)])), c("path", {
			class: "hm-ink",
			d: e.ink,
			fill: A.value,
			mask: W.value ? void 0 : `url(#${te(x)}-${t})`
		}, null, 8, he)], 12, de))], 12, ue))), 128))], 44, se));
	}
}), [["__scopeId", "data-v-ab41a7f4"]]);
//#endregion
export { U as HandMark, v as SHAPES, L as handBand, re as handLine, I as handRing, M as markDuration, N as minJerk, B as serialize, V as strokeRibbon };
