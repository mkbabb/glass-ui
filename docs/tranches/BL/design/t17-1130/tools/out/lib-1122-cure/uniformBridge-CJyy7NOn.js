import { a as e, c as t } from "./pointerFieldMappings-DXwlU5uj.js";
import { warmCatchLight as n } from "./color.js";
import { m as r, n as i } from "./color-HkUaTAJj.js";
//#region src/components/aurora/composables/frameLoop.ts
var a = .001, o = 1e-4;
function s(n, r, i) {
	let a = t(n);
	if (i > 0) {
		let e = n.acceleration.value, t = n.velocity.value, r = -(e.x * t.x + e.y * t.y);
		r > 0 && (a.burst = Math.min(1, a.burst + r * 3));
	}
	let o = e(a, r);
	return {
		x: o.cx,
		y: o.cy,
		strength: o.strength,
		radius: o.radius
	};
}
function c(e) {
	let t = e.attractorVelocity.value;
	return e.engagement.value > a || e.speed.value > a || e.burst.value > a || Math.hypot(t.x, t.y) > o;
}
function l(e) {
	let { gl: t, prog: n, uniforms: i, pointerField: a, getCursorScalars: o, getConfig: l, getReducedMotion: u, getRenderTime: d } = e, f = (e) => 1 - e, p = null, m = {
		x: .5,
		y: .5,
		strength: 0,
		radius: .25
	};
	function h() {
		return +!u();
	}
	function g(e) {
		let r = d(e);
		if (t.useProgram(n), t.uniform2f(i.uCursor, m.x, f(m.y)), t.uniform1f(i.uCursorStrength, m.strength), t.uniform1f(i.uCursorRadius, m.radius), t.uniform1f(i.uTime, r), l().interactivity?.light) {
			let e = h(), n = r * .25, a = Math.cos(n) * .5, o = Math.sin(n) * .5, s = (m.x - .5) * 2, c = (.5 - m.y) * 2, l = m.strength * e;
			a = a * (1 - l) + s * l, o = o * (1 - l) + c * l, t.uniform3f(i.uLightDir, a * e + (1 - e) * -.5, o * e + (1 - e) * .6, .62);
		}
		t.clear(t.COLOR_BUFFER_BIT), t.drawArrays(t.TRIANGLES, 0, 3);
	}
	function _() {
		return u() ? !1 : r(l()) ? !0 : c(a);
	}
	return {
		frame: (e) => {
			let t = h(), n = p === null ? 0 : Math.max(0, (e - p) * 1e3);
			p = e, a.tick(t === 0 ? 0 : n), m = s(a, o(), t), g(e);
		},
		needsAnimation: _
	};
}
//#endregion
//#region src/components/aurora/composables/uniformBridge.ts
var u = {
	x: .5,
	y: .5,
	strength: 0,
	radius: .25
}, d = {
	smooth: 0,
	pastel: 1,
	watercolor: 2,
	oil: 3,
	crayon: 4,
	vangogh: 5,
	"oil-pastel": 6,
	kuwahara: 7,
	metal: 8,
	"metal-gradient": 9
}, f = {
	shorter: 0,
	longer: 1,
	increasing: 2,
	decreasing: 3
}, p = {
	none: 0,
	radial: 1,
	swirl: 2,
	diagonal: 3,
	multi: 4,
	tensor: 5
}, m = {
	flow: 0,
	tensor: 1
}, h = {
	fbm: 0,
	cellular: 1,
	hybrid: 2,
	curl: 3
}, g = {
	oil: 0,
	knife: 1,
	chunky: 3
}, _ = {
	L: .985,
	C: .0125,
	h: 77.5
};
function v(e) {
	return e === void 0 ? n(_.L, _.C, _.h) : Array.isArray(e) ? e : n(e.L, e.C, e.h);
}
function y(e) {
	return d[e.medium];
}
function b(e) {
	return g[e.strokeMode];
}
function x(e) {
	return e.medium === "vangogh" || e.medium === "oil-pastel" || e.medium === "crayon" || e.medium === "kuwahara" ? m.tensor : m[e.strokeOrient ?? "flow"];
}
function S(e, t, n, r = !1) {
	let a = (e) => 1 - e, o = {
		palette: /* @__PURE__ */ new Float32Array(24),
		pos: /* @__PURE__ */ new Float32Array(16),
		rad: /* @__PURE__ */ new Float32Array(8),
		pb: /* @__PURE__ */ new Float32Array(8),
		vb: /* @__PURE__ */ new Float32Array(8),
		dr: /* @__PURE__ */ new Float32Array(8),
		dp: /* @__PURE__ */ new Float32Array(8),
		elong: /* @__PURE__ */ new Float32Array(8),
		angle: /* @__PURE__ */ new Float32Array(8)
	};
	return function(s) {
		e.useProgram(t), i(s.palette, 8, o.palette), e.uniform3fv(n.uPalette, o.palette), e.uniform1i(n.uStopCount, Math.min(s.palette.length, 8));
		let c = Math.min(s.nuclei.length, 8);
		e.uniform1i(n.uNucleiCount, c);
		for (let e = 0; e < c; e++) {
			let t = s.nuclei[e];
			o.pos[e * 2 + 0] = t.x, o.pos[e * 2 + 1] = a(t.y), o.rad[e] = t.radius, o.pb[e] = t.paletteBias, o.vb[e] = t.valueBias, o.dr[e] = t.driftRadius, o.dp[e] = t.driftPhase, o.elong[e] = t.elongation ?? 1, o.angle[e] = -(t.angle ?? 0) * Math.PI / 180;
		}
		for (let e = c; e < 8; e++) o.pos[e * 2 + 0] = 0, o.pos[e * 2 + 1] = 0, o.rad[e] = 0, o.pb[e] = 0, o.vb[e] = 0, o.dr[e] = 0, o.dp[e] = 0, o.elong[e] = 1, o.angle[e] = 0;
		e.uniform2fv(n.uNucleiPos, o.pos), e.uniform1fv(n.uNucleiRadius, o.rad), e.uniform1fv(n.uNucleiPaletteBias, o.pb), e.uniform1fv(n.uNucleiValueBias, o.vb), e.uniform1fv(n.uNucleiDriftRadius, o.dr), e.uniform1fv(n.uNucleiDriftPhase, o.dp), e.uniform1fv(n.uNucleiElong, o.elong), e.uniform1fv(n.uNucleiAngle, o.angle), e.uniform1f(n.uSoftmaxBeta, s.softmaxBeta), e.uniform1f(n.uValueVariance, s.valueVariance), e.uniform1f(n.uWarpAmount, s.warpAmount), e.uniform1f(n.uWarpScale, s.warpScale), e.uniform1f(n.uWarpDrift, s.warpDrift), e.uniform1i(n.uWarpMode, h[s.warpMode]), e.uniform1i(n.uNoiseOctaves, s.noiseOctaves), e.uniform1i(n.uMedium, y(s)), e.uniform1i(n.uHuePath, f[s.huePath ?? "shorter"]), e.uniform1i(n.uFlowPattern, p[s.flow.pattern]), e.uniform2f(n.uFlowFocal, s.flow.focalX, a(s.flow.focalY)), e.uniform1f(n.uFlowAngle, s.flow.angle), e.uniform1f(n.uFlowCurl, s.flow.curl);
		let l = u;
		e.uniform2f(n.uCursor, l.x, a(l.y)), e.uniform1f(n.uCursorStrength, l.strength), e.uniform1f(n.uCursorRadius, l.radius), e.uniform1f(n.uStrokeAmount, s.strokeAmount), e.uniform1f(n.uStrokeScale, s.strokeScale), e.uniform1f(n.uStrokeAnisotropy, s.strokeAnisotropy), e.uniform1i(n.uStrokeLayers, s.strokeLayers), e.uniform1i(n.uStrokeMode, b(s)), e.uniform1i(n.uStrokeOrient, x(s));
		{
			let t = s.lightDir ?? [
				-.5,
				.6,
				.62
			], r = v(s.lightColor);
			e.uniform3f(n.uLightDir, t[0], t[1], t[2]), e.uniform3f(n.uLightColor, r[0], r[1], r[2]);
		}
		e.uniform1f(n.uWetEdge, s.wetEdge), e.uniform1f(n.uGranulation, s.granulation), e.uniform1f(n.uImpasto, s.impasto), e.uniform1f(n.uBrokenColor, s.brokenColor), e.uniform1f(n.uCanvasGrain, s.canvasGrain), e.uniform1f(n.uMetalPolish, s.metalPolish ?? 1), e.uniform1f(n.uMetalHeightScale, s.metalHeightScale ?? 1), e.uniform1f(n.uNucleiDrift, s.nucleiDrift), e.uniform1f(n.uPaletteDrift, s.paletteDrift), e.uniform1f(n.uBreathDepth, s.breathDepth), e.uniform1f(n.uBreathPeriod, s.breathPeriod), e.uniform1f(n.uSaturation, s.saturation), e.uniform1f(n.uPaperGrain, s.paperGrain), e.uniform1f(n.uAlpha, r ? 1 : s.alpha), e.uniform1f(n.uVividness, s.vividness ?? 1), e.uniform1i(n.uImage, 0), e.uniform1f(n.uBlurMin, s.imageBlur?.min ?? .004), e.uniform1f(n.uBlurMax, s.imageBlur?.max ?? .06);
		let d = e.drawingBufferHeight > 0 ? e.drawingBufferWidth / e.drawingBufferHeight : 1;
		e.uniform1f(n.uImageAspect, d);
	};
}
//#endregion
export { c as a, S as i, d as n, l as o, h as r, s, f as t };
