import { t as e } from "./value-DMhh2R94.js";
import { cssToOklch as t, deriveHue as n, gamutMapStop as r, oklchStopToHex as i, oklchToLinear as a } from "./color.js";
import { interpolateHue as o } from "@mkbabb/value.js/color";
//#region src/components/aurora/composables/textureUpload.ts
var s = {
	premultiplyAlpha: "none",
	colorSpaceConversion: "none"
};
function c(e) {
	return createImageBitmap(e, s);
}
async function l(e) {
	return typeof e == "string" ? c(await (await fetch(e)).blob()) : e instanceof Blob ? c(e) : e;
}
function u() {
	let e = new ImageData(1, 1);
	return e.data.set([
		128,
		128,
		128,
		255
	]), e;
}
function d(e) {
	return e instanceof HTMLImageElement ? {
		width: e.naturalWidth,
		height: e.naturalHeight
	} : {
		width: e.width,
		height: e.height
	};
}
function f(e, t, n = {}) {
	let { linearFilter: r = !0, clampToEdge: i = !0 } = n, a = e.createTexture();
	e.bindTexture(e.TEXTURE_2D, a), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, t);
	let o = r ? e.LINEAR : e.NEAREST;
	e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, o), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, o);
	let s = i ? e.CLAMP_TO_EDGE : e.REPEAT;
	return e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, s), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, s), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), a;
}
function p(e, t) {
	let { width: n, height: r } = d(t), i = e.createTexture({
		label: "[texture-upload] image",
		size: [
			n,
			r,
			1
		],
		format: "rgba8unorm",
		usage: 22
	});
	return e.queue.copyExternalImageToTexture({
		source: t,
		flipY: !1
	}, {
		texture: i,
		premultipliedAlpha: !1
	}, [
		n,
		r,
		1
	]), {
		texture: i,
		width: n,
		height: r
	};
}
//#endregion
//#region src/components/aurora/constants/presets.ts
var m = {
	nucleiDrift: 5e-4,
	paletteDrift: 4e-4,
	breathDepth: .0015,
	warpDrift: 15e-5
};
function h(e) {
	return Math.abs(e.nucleiDrift) >= m.nucleiDrift || Math.abs(e.paletteDrift) >= m.paletteDrift || Math.abs(e.breathDepth) >= m.breathDepth || Math.abs(e.warpDrift) >= m.warpDrift;
}
var g = 8, _ = 8, v = 1, y = .115, b = .004, x = .06, S = {
	palette: [
		{
			L: .64,
			C: .17,
			h: 30
		},
		{
			L: .76,
			C: .15,
			h: 55
		},
		{
			L: .87,
			C: .13,
			h: 82
		}
	],
	nuclei: [{
		x: .3,
		y: .3,
		radius: .5,
		paletteBias: 0,
		valueBias: 0,
		driftRadius: .045,
		driftPhase: 0
	}, {
		x: .7,
		y: .65,
		radius: .5,
		paletteBias: 1,
		valueBias: .05,
		driftRadius: .045,
		driftPhase: 2.4
	}],
	softmaxBeta: 3,
	valueVariance: .08,
	warpAmount: .5,
	warpScale: 1.6,
	warpDrift: .008,
	warpMode: "fbm",
	noiseOctaves: 4,
	medium: "smooth",
	flow: {
		pattern: "none",
		focalX: .5,
		focalY: .5,
		angle: 0,
		curl: 0
	},
	strokeAmount: 0,
	strokeScale: 140,
	strokeAnisotropy: .7,
	strokeLayers: 1,
	strokeMode: "oil",
	wetEdge: 0,
	granulation: 0,
	impasto: 0,
	brokenColor: 0,
	canvasGrain: 0,
	nucleiDrift: .015,
	paletteDrift: .015,
	breathDepth: .05,
	breathPeriod: 40,
	saturation: 1,
	paperGrain: .008,
	alpha: 1,
	vividness: 1
}, C = {
	medium: "crayon",
	strokeOrient: "tensor",
	granulation: .3,
	canvasGrain: .5,
	strokeAmount: .35,
	strokeAnisotropy: .5,
	strokeLayers: 1,
	impasto: 0,
	brokenColor: 0,
	wetEdge: 0,
	saturation: .92,
	paperGrain: .008
}, w = {
	nucleiDrift: 0,
	paletteDrift: 0,
	warpDrift: 0,
	breathDepth: 0,
	paperGrain: 0
};
//#endregion
//#region src/components/aurora/composables/color.ts
function T(e, t = 8, n) {
	let r = n ?? new Float32Array(t * 3), i = Math.min(e.length, t);
	for (let t = 0; t < i; t++) {
		let [n, i, o] = a(e[t]);
		r[t * 3 + 0] = n, r[t * 3 + 1] = i, r[t * 3 + 2] = o;
	}
	for (let e = i; e < t; e++) r[e * 3 + 0] = 0, r[e * 3 + 1] = 0, r[e * 3 + 2] = 0;
	return r;
}
function E(e) {
	if (e.length === 0) return "transparent";
	if (e.length === 1) return i(e[0]);
	let t = e.length;
	return `linear-gradient(135deg, ${e.map((e, n) => {
		let r = Math.round(n / (t - 1) * 100);
		return `${i(e)} ${r}%`;
	}).join(", ")})`;
}
function D(e) {
	return t(e);
}
var O = [.35, .95], k = [.18, .42];
function A(e, t) {
	return e ? [Math.max(0, Math.min(1, e[0])), Math.max(0, Math.min(1, e[1]))] : t === "dark" ? k : O;
}
function j(e, i = {}) {
	let a = typeof e == "string" ? t(e) : e, { stopCount: o = 4, harmony: s = "analogous", lightnessSpread: c = .32, chromaFalloff: l = .85, hueSpread: u = 28, lightnessEasing: d = "linear", chromaEasing: f = "bell", temperatureShift: p = 0, avoidHues: m, scheme: h, lBand: g } = i, _ = Math.max(2, Math.min(8, Math.round(o))), [v, y] = A(g, h), b = a.L - c / 2, x = a.L + c / 2;
	b < v && (x += v - b, b = v), x > y && (b -= x - y, x = y), b = Math.max(v, b), x = Math.min(y, x);
	let S = [], C = -Infinity;
	for (let e = 0; e < _; e++) {
		let t = _ === 1 ? 0 : e / (_ - 1), i = b + (x - b) * N(t, d), o = a.C * l, c;
		if (f === "bell") c = o + (a.C - o) * P(t);
		else {
			let e = f === "sine" ? N(t, "sine") : t;
			c = a.C - (a.C - o) * e;
		}
		let h = n(a.h, s, u, t);
		p > 0 && (h = R(h, t, p)), m && m.length > 0 && (h = H(h, m));
		let g = M(r({
			L: i,
			C: c,
			h
		}), C);
		C = g.L, S.push(g);
	}
	return S;
}
function M(e, t) {
	if (e.L >= t) return e;
	let { h: n } = e, r = t, i = e.C;
	for (let e = 0; e < 48; e++) {
		let [e, t, o] = a({
			L: r,
			C: i,
			h: n
		});
		if (Math.max(e, t, o) <= 1) break;
		i *= .99;
	}
	return {
		L: r,
		C: i,
		h: n
	};
}
function N(e, t) {
	return t === "sine" ? .5 - .5 * Math.cos(Math.PI * e) : e;
}
function P(e) {
	return Math.sin(Math.PI * e);
}
var F = 70, I = 250, L = 22;
function R(t, n, r) {
	let i = (n - .5) * 2;
	if (i === 0 || r === 0) return t;
	let a = (e("applyTemperature", o(t, i >= 0 ? F : I, 1, "shorter")) - t + 540) % 360 - 180;
	return ((t + Math.sign(a) * Math.min(Math.abs(i) * r * L, Math.abs(a))) % 360 + 360) % 360;
}
var z = (e) => (e % 360 + 360) % 360;
function B(e, t, n) {
	let r = z(e), i = z(t), a = z(n);
	return i <= a ? r >= i && r <= a : r >= i || r <= a;
}
function V(e, t) {
	let n = Math.abs(z(e) - z(t)) % 360;
	return n > 180 ? 360 - n : n;
}
function H(e, t) {
	let n = .5, r = z(e);
	for (let e = 0; e < t.length + 2; e++) {
		let e = !1;
		for (let [i, a] of t) {
			if (!B(r, i, a)) continue;
			let t = z(i - n), o = z(a + n);
			r = V(r, t) <= V(r, o) ? t : o, e = !0;
		}
		if (!e) return r;
	}
	return r;
}
//#endregion
export { f as _, S as a, b as c, C as d, w as f, l as g, u as h, E as i, g as l, h as m, T as n, v as o, y as p, D as r, x as s, j as t, _ as u, p as v };
