import { i as e, n as t, r as n, t as r } from "./value-DMhh2R94.js";
import { t as i } from "./useAccentTone-DitmKfGL.js";
import { convertColor as a, interpolateHue as o, mapColorToGamut as s, toRgba8 as c } from "@mkbabb/value.js/color";
//#region src/composables/color/index.ts
function l(e) {
	let [i, o, s] = r("oklchToLinear", a(n(e), "srgb-linear")).channels, c = t(i, "oklchToLinear"), l = t(o, "oklchToLinear"), u = t(s, "oklchToLinear");
	return [
		Math.max(0, c),
		Math.max(0, l),
		Math.max(0, u)
	];
}
function u(e, t, n) {
	if (!Number.isFinite(e) || !Number.isFinite(t) || !Number.isFinite(n)) throw Error(`warmCatchLight: non-finite OKLCh anchor (L=${e}, C=${t}, h=${n})`);
	return l({
		L: e,
		C: t,
		h: n
	});
}
function d(e) {
	let [t, i, a] = r("oklchToGammaRgb", c(n(e), { gamut: "clip" }));
	return [
		t / 255,
		i / 255,
		a / 255
	];
}
function f(n) {
	let [i, o, s] = r("cssToOklch", a(e(n, "cssToOklch"), "oklch")).channels, c = t(o, "cssToOklch");
	return {
		L: t(i, "cssToOklch"),
		C: c,
		h: s === "none" && Math.abs(c) <= 1e-12 ? 0 : t(s, "cssToOklch")
	};
}
function p(e) {
	let [t, i, a] = r("oklchStopToHex", c(n(e), { gamut: "clip" })), o = (e) => e.toString(16).padStart(2, "0");
	return `#${o(t)}${o(i)}${o(a)}`;
}
var m = {
	complementary: "longer",
	"split-complementary": "longer",
	analogous: "shorter",
	monochrome: "shorter",
	triad: "increasing",
	tetradic: "increasing"
}, h = (e) => (e % 360 + 360) % 360;
function g(e, t, n, i) {
	let a = m[t], s = (e, t) => h(r("deriveHue", o(h(e), h(t), i, a)));
	switch (t) {
		case "monochrome": return h(e);
		case "complementary": return s(e, e + 180);
		case "split-complementary": return s(e + 150, e + 210);
		case "triad": return s(e, e + 240);
		case "tetradic": return s(e, e + 270);
		default: return s(e - n, e + n);
	}
}
function _(e) {
	let [i, a, o] = r("gamutMapStop", s(n(e), "srgb")).channels;
	return {
		L: t(i, "gamutMapStop"),
		C: t(a, "gamutMapStop"),
		h: t(o, "gamutMapStop")
	};
}
function v(e, t = {}) {
	let n = typeof e == "string" ? f(e) : e, { stopCount: r = 3, harmony: i = "analogous", lightnessSpread: a = .18, hueSpread: o = 24, chromaBump: s = .03, chromaCeiling: c, bodyLightness: l, lightnessFloor: u } = t, d = l === void 0 ? n.L - a / 2 : l, p = u === void 0 ? .05 : u, m = Math.max(2, Math.min(4, Math.round(r))), h = [];
	for (let e = 0; e < m; e++) {
		let t = m === 1 ? 0 : e / (m - 1), r = d + a * t, l = Math.max(0, n.C + s * Math.sin(Math.PI * t));
		c !== void 0 && (l = Math.min(l, c));
		let u = g(n.h, i, o, t);
		h.push(_({
			L: Math.min(.98, Math.max(p, r)),
			C: l,
			h: u
		}));
	}
	return h;
}
//#endregion
export { f as cssToOklch, v as deriveBlobPalette, g as deriveHue, _ as gamutMapStop, p as oklchStopToHex, d as oklchToGammaRgb, l as oklchToLinear, i as useAccentTone, u as warmCatchLight };
