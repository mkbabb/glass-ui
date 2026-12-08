import "./aurora.css";
import { t as e } from "./exitClock-CuEbxsmP.js";
import { t } from "./useIntersectionPause-CzKR3EyP.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as r } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as i } from "./useScrollProgress-DWtj88Ik.js";
import { cssToOklch as a, gamutMapStop as o, oklchStopToHex as s, oklchToLinear as c } from "./color.js";
import { n as l, t as u } from "./budget-CJfhLIIV.js";
import { a as d, c as f, d as p, f as m, i as h, l as g, n as _, o as v, p as y, r as b, s as x, t as S, u as C } from "./color-HkUaTAJj.js";
import { n as w } from "./auroraImageSource-xNLDUjcy.js";
import { n as T, r as E, t as D } from "./configEase-COM_cbnx.js";
import { a as O, n as k, o as A } from "./rendererStatus-BxUlBLVy.js";
import { Fragment as j, computed as M, createElementBlock as N, createElementVNode as P, defineComponent as F, getCurrentInstance as I, isMemoSame as L, normalizeClass as R, normalizeStyle as z, onBeforeUnmount as B, onMounted as V, onUnmounted as ee, openBlock as H, readonly as U, ref as W, renderList as G, shallowRef as K, unref as q, watch as J } from "vue";
//#region src/components/aurora/constants/renderMode.ts
function Y() {
	let e;
	try {
		e = E();
	} catch {
		return !1;
	}
	return e === null ? !1 : e.includes("swiftshader") || e.includes("llvmpipe") || e.includes("software") || e.includes("basic render") || e.includes("microsoft basic");
}
function te(e, t = {}) {
	return e !== "css" && !t.forceWebGLUnderSoftwareRaster && Y() ? "css" : e === "auto" ? "webgl" : e;
}
//#endregion
//#region src/components/aurora/composables/runtime.ts
function ne(e) {
	return e.mode === "capture" || e.initStrategy === "eager";
}
function re(e) {
	return typeof e.preserveDrawingBuffer == "boolean" ? e.preserveDrawingBuffer : e.mode === "capture";
}
function ie(e = "live") {
	let t = e !== "capture";
	return {
		opaque: t,
		alphaMode: t ? "opaque" : "premultiplied",
		contextAlpha: !t
	};
}
var ae = (e) => Math.min(1, Math.max(0, e)), oe = /* @__PURE__ */ new Set(["noiseOctaves", "strokeLayers"]), se = (e, t) => e.medium === t.medium && e.warpMode === t.warpMode && e.noiseOctaves === t.noiseOctaves && e.strokeMode === t.strokeMode && e.strokeLayers === t.strokeLayers && e.flow.pattern === t.flow.pattern && e.source === t.source && e.src === t.src && e.huePath === t.huePath && e.strokeOrient === t.strokeOrient && e.palette.length === t.palette.length && e.nuclei.length === t.nuclei.length, ce = (e, t) => ({
	...e,
	medium: t.medium,
	warpMode: t.warpMode,
	noiseOctaves: t.noiseOctaves,
	strokeMode: t.strokeMode,
	strokeLayers: t.strokeLayers,
	flow: {
		...e.flow,
		pattern: t.flow.pattern
	},
	source: t.source,
	src: t.src,
	huePath: t.huePath,
	strokeOrient: t.strokeOrient,
	palette: e.palette.length === t.palette.length ? e.palette : t.palette,
	nuclei: e.nuclei.length === t.nuclei.length ? e.nuclei : t.nuclei
}), le = .02;
function X(e) {
	return e.interactivity?.swirl !== !1 || e.impasto > 0 && e.interactivity?.light === !0;
}
var ue = 3.7;
function de(e, t, n, r) {
	return r ? ue : e.interactivity?.scroll === !0 ? t + Math.min(1, Math.max(0, n)) * e.breathPeriod : t;
}
function fe(t, n, i = {}) {
	let a = re(i), o = ie(i.mode), s = t.style.opacity, c = (e) => {
		o.opaque && (t.style.opacity = String(ae(e)));
	};
	c(n.alpha);
	let u = !i.forceWebGLUnderSoftwareRaster && Y(), d = n, f = D(oe), p = f.snap(n), m = 1, h = !1, g = !1, _ = 0, v = 0, y = r({
		mass: 1,
		damping: .9,
		attractorResponse: .28,
		leadGain: .08,
		halfLifeMs: 110
	}), b = .8, x = .25, S = () => {
		let e = d.interactivity, t = X(d);
		return {
			strength: t ? b : 0,
			radius: x,
			amplitude: t ? Math.min(1, Math.max(0, e?.amplitude ?? .5)) : 0
		};
	}, C = null;
	function E() {
		if (!h) return;
		let t = performance.now(), n = V.reducedMotion ? 40 : 160, r = 1 - Math.exp(-e(t, _) / (n / 2));
		_ = t;
		let i = !se(d, p), a = i && m > le;
		p = f.step(a ? ce(d, p) : d, t, n), a ? m *= 1 - r : i || (m += (1 - m) * r), m > .999 && (m = 1), c(p.alpha * m), C?.(p), h = i || m < 1 || !f.settled;
	}
	let O = (e) => ({
		...e,
		frame: (t) => {
			g = !0, E(), e.frame(t);
		},
		settling: () => h
	}), k = w({
		wake: () => V.wake(),
		onError: i.onInitError
	}), j = u ? /* @__PURE__ */ Error("[Aurora] GPU animation is unavailable under software rasterization") : null, M = i.forceBackend === "webgl2", N = !1;
	function P() {
		!j || N || (N = !0, i.onInitError?.(j));
	}
	let F = {
		backend: "webgl2",
		arm: P,
		armAsync: () => (P(), Promise.reject(j)),
		presize: () => {},
		suspend: () => {},
		resume: () => {},
		wake: () => {},
		renderAt: () => {},
		dispose: () => {},
		reducedMotion: !1
	}, I = null, L = null, R = null, z = null, B = (e, t) => {
		if (!e) throw Error(`[Aurora] ${t} setup ran before its module loaded`);
		return e;
	}, V = u ? F : T(t, {
		mode: i.mode === "capture" ? "capture" : "live",
		alphaMode: o.alphaMode,
		dprPolicy: l,
		revealBloom: i.revealBloom ?? !1,
		contextAttrs: {
			antialias: !1,
			alpha: o.contextAlpha,
			premultipliedAlpha: o.contextAlpha,
			preserveDrawingBuffer: a
		},
		prepare: async (e) => {
			e === "webgpu" ? z ??= await import("./wgpuSetup-CFuqd_RP.js") : R ??= await import("./glSetup-DMaDgrEj.js");
		},
		setupWGPU: M ? void 0 : (e, n, r) => (L ??= B(z, "WebGPU").createAuroraWGPUSetup({
			canvas: t,
			opaquePresentation: o.opaque,
			getCursorScalars: S,
			getConfig: () => p,
			getReducedMotion: () => V.reducedMotion,
			getRenderTime: (e) => de(p, e, v, V.reducedMotion),
			pointerField: y,
			getDecodedImage: () => k.getDecodedImage(),
			registerImageUploader: (e) => k.setImageUploader(e)
		}), O(L(e, n, r))),
		setupGL: (e) => (I ??= B(R, "WebGL 2").createAuroraGLSetup({
			opaquePresentation: o.opaque,
			getConfig: () => p,
			getReducedMotion: () => V.reducedMotion,
			getRenderTime: (e) => de(p, e, v, V.reducedMotion),
			getCursorScalars: S,
			pointerField: y,
			imageCoordinator: k,
			registerConfigUploader: (e) => {
				C = e;
			}
		}), O(I(e))),
		onInitError: i.onInitError ? (e) => i.onInitError?.(e instanceof Error ? e : Error(String(e))) : void 0,
		onStatus: i.onRendererStatus
	});
	j && i.onRendererStatus?.(A("webgl2", "Software renderer", j));
	function ee(e, t, n = .8) {
		X(d) && (b = n, y.setActive(!0), y.setPointer(e, t), V.reducedMotion || V.wake());
	}
	function H() {
		y.setActive(!1), V.reducedMotion || V.wake();
	}
	function U(e) {
		x = e, V.reducedMotion || V.wake();
	}
	function W(e) {
		let t = Math.min(1, Math.max(0, e));
		t !== v && (v = t, d.interactivity?.scroll === !0 && !V.reducedMotion && V.wake());
	}
	function G() {
		V.armAsync().catch(() => void 0);
	}
	function K() {
		return V.armAsync();
	}
	return k.ensureDecoded(d), i.mode !== "capture" && ne(i) && G(), {
		arm: () => G(),
		armAsync: () => K(),
		update: (e) => {
			d = e, i.mode === "capture" || !g ? (p = f.snap(e), m = 1, h = !1, c(e.alpha), C?.(p)) : (h = !0, _ = performance.now()), X(e) || y.setActive(!1), k.ensureDecoded(e), V.wake();
		},
		setCursor: ee,
		clearCursor: H,
		setCursorRadius: U,
		setScrollProgress: W,
		get reducedMotion() {
			return V.reducedMotion;
		},
		get settling() {
			return h;
		},
		pause: (e = "manual") => V.suspend(e),
		resume: (e = "manual") => V.resume(e),
		renderAt: (e) => V.renderAt(e),
		dispose: () => {
			V.dispose(), o.opaque && (t.style.opacity = s);
		}
	};
}
//#endregion
//#region src/components/aurora/composables/configSource.ts
function pe(e) {
	return typeof e == "function" ? e : e && typeof e == "object" && "value" in e ? () => e.value : () => e;
}
//#endregion
//#region src/components/aurora/composables/useAurora.ts
var me = 500;
function he(e) {
	if (typeof window > "u") return () => {};
	if (typeof window.requestIdleCallback == "function") {
		let t = window.requestIdleCallback(() => e(), { timeout: 2e3 });
		return () => window.cancelIdleCallback?.(t);
	}
	let t = 0, n, r = !1;
	return t = requestAnimationFrame(() => {
		r || (t = requestAnimationFrame(() => {
			r || (n = setTimeout(() => {
				r || e();
			}, 0));
		}));
	}), () => {
		r = !0, cancelAnimationFrame(t), n !== void 0 && clearTimeout(n);
	};
}
function ge(e, n, r = {}, a = {}) {
	let o = pe(n), s = a.renderMode === "css", c = null, l = null, u = null, d = null, f = null, p = null, m = !1, h = W(!1), g = W(!1), _ = 0, v = 0, y = !1;
	function b() {
		if (g.value = !1, typeof requestAnimationFrame != "function" || (v = performance.now() + 500, _ !== 0)) return;
		let e = (t) => {
			if (t < v || c?.settling) {
				_ = requestAnimationFrame(e);
				return;
			}
			_ = 0, g.value = !0;
		};
		_ = requestAnimationFrame(e);
	}
	function x() {
		_ !== 0 && cancelAnimationFrame(_), _ = 0, g.value = !1;
	}
	let S = K(s ? k() : O("webgl2")), C = i({
		target: e,
		trackExit: !0,
		enabled: M(() => !s && o().interactivity?.scroll === !0)
	});
	d = J(C, (e) => c?.setScrollProgress(e), { flush: "sync" });
	let w = r.mode === "capture" || r.initStrategy === "eager";
	function T(e) {
		let t = e instanceof Error ? e : Error(String(e));
		S.value = A(S.value.engine, S.value.adapter, t), r.onInitError?.(t);
	}
	async function E() {
		if (m || !c) return;
		m = !0;
		let e = c;
		try {
			await e.armAsync();
		} catch (e) {
			S.value.phase !== "error" && T(e);
			return;
		}
		c !== e || S.value.engine === "css" || (h.value = !0, e.update(o()), e.setScrollProgress(C.value), b(), y = !0, l = J(o, (t) => {
			e.update(t), b();
		}, { deep: !0 }));
	}
	V(() => {
		let n = e.value;
		if (!n || s) return;
		try {
			c = fe(n, o(), {
				initStrategy: "deferred",
				...r,
				onRendererStatus: (e) => {
					let t = e.phase === "ready", n = t && !h.value && y;
					S.value = e, h.value = t, t ? n && b() : x(), r.onRendererStatus?.(e);
				}
			});
		} catch (e) {
			T(e);
			return;
		}
		if (w) {
			E();
			return;
		}
		p = t(e, {
			pause: () => c?.pause("off-screen-io"),
			resume: () => c?.resume("off-screen-io")
		}, { pauseWhenHidden: !1 });
		let i = p.isIntersecting;
		u = J(i, (e) => {
			!e || m || f || (f = he(() => {
				f = null, i.value && E();
			}));
		}, { immediate: !0 });
	});
	let D = null;
	function j(e, t) {
		if (t?.isConnected && typeof requestAnimationFrame == "function") {
			requestAnimationFrame(() => j(e, t));
			return;
		}
		e.dispose();
	}
	return B(() => {
		D = e.value, x(), f?.(), u?.(), l?.(), d?.(), p?.dispose();
	}), ee(() => {
		let e = c;
		c = null, e && j(e, D);
	}), {
		setCursor: (e, t, n) => c?.setCursor(e, t, n),
		clearCursor: () => c?.clearCursor(),
		setCursorRadius: (e) => c?.setCursorRadius(e),
		renderAt: (e) => c?.renderAt(e),
		pause: () => c?.pause(),
		resume: () => c?.resume(),
		isArmed: U(h),
		isSettled: U(g),
		rendererStatus: U(S)
	};
}
//#endregion
//#region src/components/aurora/composables/auroraFallbackGround.ts
function Z(e) {
	let t = Math.max(0, Math.min(1, e));
	return t <= .0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - .055;
}
function _e([e, t, n]) {
	let r = .76, i = Math.min(e, Math.min(t, n)), a = i < .08 ? i - 6.25 * i * i : .04, o = e - a, s = t - a, c = n - a, l = Math.max(o, Math.max(s, c)), u = (e) => Math.max(0, Math.min(1, e));
	if (l < r) return [
		u(o),
		u(s),
		u(c)
	];
	let d = 1 - r, f = 1 - d * d / (l + d - r), p = f / l;
	o *= p, s *= p, c *= p;
	let m = 1 - 1 / (.15 * (l - f) + 1);
	return [
		u(o + (f - o) * m),
		u(s + (f - s) * m),
		u(c + (f - c) * m)
	];
}
function ve([e, t, n]) {
	return .2126 * e + .7152 * t + .0722 * n;
}
function ye(e, t) {
	let n = e.length;
	if (n === 0) return [
		0,
		0,
		0
	];
	if (n === 1) return e[0];
	let r = Math.max(0, Math.min(1, t)) * (n - 1), i = Math.floor(r), a = Math.min(i + 1, n - 1), o = r - i, s = e[i], c = e[a];
	return [
		s[0] + (c[0] - s[0]) * o,
		s[1] + (c[1] - s[1]) * o,
		s[2] + (c[2] - s[2]) * o
	];
}
function be(e, t, n, r) {
	let i = 0, a = 0, o = 0;
	for (let s of e) {
		let e = n - s.x, c = r - s.y, l = (s.angle ?? 0) * Math.PI / 180, u = Math.cos(l), d = Math.sin(l), f = u * e + d * c, p = -d * e + u * c, m = f / Math.max(s.elongation ?? 1, .01), h = p, g = m * m + h * h, _ = Math.max(s.radius, .01), v = Math.exp(-t * g / (_ * _));
		i += v * s.paletteBias, a += v * s.valueBias, o += v;
	}
	let s = Math.max(o, 1e-4);
	return {
		paletteId: Math.max(0, Math.min(1, i / s)),
		valueMod: a / s
	};
}
function xe(e, t, n) {
	let r = e.palette.map((e) => c(e)), { paletteId: i, valueMod: a } = be(e.nuclei, e.softmaxBeta, t, n), o = ye(r, i), s = 1 + e.valueVariance * a, l = [
		o[0] * s,
		o[1] * s,
		o[2] * s
	];
	return l = _e(l), l = [
		Math.max(0, Math.min(1, l[0] * .985 + .008)),
		Math.max(0, Math.min(1, l[1] * .985 + .008)),
		Math.max(0, Math.min(1, l[2] * .985 + .008))
	], [
		Z(l[0]),
		Z(l[1]),
		Z(l[2])
	];
}
function Se([e, t, n]) {
	let r = (e) => Math.round(Math.max(0, Math.min(1, e)) * 255);
	return `rgb(${r(e)}, ${r(t)}, ${r(n)})`;
}
function Ce(e) {
	return ve(e.map((e) => {
		let t = Math.max(0, Math.min(1, e));
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}));
}
function we(e, t = {}) {
	let n = Math.max(2, Math.min(16, Math.round(t.grid ?? 8))), r = [], i = 0, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	];
	for (let t = 0; t < n; t++) for (let s = 0; s < n; s++) {
		let c = (s + .5) / n, l = (t + .5) / n, u = xe(e, c, l);
		r.push({
			x: c,
			y: l,
			color: u
		});
		let d = Ce(u);
		i += d;
		let f = (l < .5 ? 0 : 2) + (c < .5 ? 0 : 1);
		a[f] += d, o[f] += 1;
	}
	let s = i / r.length, c = [
		a[0] / Math.max(1, o[0]),
		a[1] / Math.max(1, o[1]),
		a[2] / Math.max(1, o[2]),
		a[3] / Math.max(1, o[3])
	], l = [
		0,
		0,
		0
	];
	for (let e of r) l[0] += e.color[0], l[1] += e.color[1], l[2] += e.color[2];
	l[0] /= r.length, l[1] /= r.length, l[2] /= r.length;
	let u = Ee(r, n);
	if (u) return {
		backgroundImage: `url("${u}")`,
		backgroundColor: Se(l),
		metrics: {
			mean: s,
			quadrants: c
		}
	};
	let d = 100 / n * 1.4;
	return {
		backgroundImage: r.map((e) => {
			let t = (e.x * 100).toFixed(2), n = (e.y * 100).toFixed(2), r = (e) => Math.round(Math.max(0, Math.min(1, e)) * 255), [i, a, o] = e.color, s = `rgba(${r(i)}, ${r(a)}, ${r(o)}, 0.7)`, c = `rgba(${r(i)}, ${r(a)}, ${r(o)}, 0)`, l = `${d.toFixed(2)}%`;
			return `radial-gradient(ellipse ${l} ${l} at ${t}% ${n}%, ${s} 0%, ${c} 100%)`;
		}).join(", "),
		backgroundColor: Se(l),
		metrics: {
			mean: s,
			quadrants: c
		}
	};
}
function Te(e) {
	let t = e.palette.map((e) => [
		e.L,
		e.C,
		e.h
	]), n = e.nuclei.map((e) => [
		e.radius,
		e.elongation ?? 1,
		e.angle ?? 0,
		e.paletteBias,
		e.valueBias
	]);
	return JSON.stringify([
		t,
		e.softmaxBeta,
		e.valueVariance,
		n
	]);
}
function Ee(e, t) {
	if (typeof document > "u") return null;
	let n;
	try {
		n = document.createElement("canvas");
	} catch {
		return null;
	}
	n.width = t, n.height = t;
	let r = n.getContext("2d");
	if (!r) return null;
	let i = r.createImageData(t, t);
	for (let n of e) {
		let e = Math.min(t - 1, Math.floor(n.x * t)), r = (Math.min(t - 1, Math.floor(n.y * t)) * t + e) * 4, a = (e) => Math.round(Math.max(0, Math.min(1, e)) * 255);
		i.data[r] = a(n.color[0]), i.data[r + 1] = a(n.color[1]), i.data[r + 2] = a(n.color[2]), i.data[r + 3] = 255;
	}
	r.putImageData(i, 0, 0);
	try {
		return n.toDataURL("image/png");
	} catch {
		return null;
	}
}
//#endregion
//#region src/components/aurora/Aurora.vue?vue&type=script&setup=true&lang.ts
var De = ["data-aurora-substrate", "data-aurora-settled"], Oe = /*#__PURE__*/ n(/* @__PURE__ */ F({
	__name: "Aurora",
	props: {
		config: { default: () => d },
		runtimeOptions: {},
		onInitError: {},
		renderMode: { default: "auto" },
		opacityCeiling: { default: 1 }
	},
	emits: ["rendererStatus"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = e, a = te(i.renderMode, { forceWebGLUnderSoftwareRaster: i.runtimeOptions?.forceWebGLUnderSoftwareRaster ?? !1 }), o = M(() => String(Math.max(0, Math.min(1, i.opacityCeiling)))), s = W(null), c = I(), l = c?.appContext.config.errorHandler, u = l ? (e) => l(e, c?.proxy ?? null, "Aurora initialization") : void 0, d = ge(s, () => i.config, {
			...i.runtimeOptions ?? {},
			onInitError: i.onInitError ?? i.runtimeOptions?.onInitError ?? u
		}, { renderMode: a });
		J(d.rendererStatus, (e) => r("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		});
		let f = K([null, null]), p = W(0), m = W(0);
		J(() => Te(i.config), () => {
			let e = we(i.config);
			if (!f.value[0]) {
				f.value = [e, null];
				return;
			}
			let t = +(p.value === 0), n = [...f.value];
			n[t] = e, f.value = n, p.value = t, m.value += 1;
		}, { immediate: !0 });
		let h = /* @__PURE__ */ new WeakMap(), g = (e) => {
			if (!e) return;
			let t = h.get(e);
			return t || (t = {
				"--aurora-ground-image": e.backgroundImage,
				"--aurora-ground-color": e.backgroundColor
			}, h.set(e, t)), t;
		};
		return t({
			config: i.config,
			canvasRef: s,
			setCursor: d.setCursor,
			clearCursor: d.clearCursor,
			setCursorRadius: d.setCursorRadius,
			renderAt: d.renderAt,
			pause: d.pause,
			resume: d.resume,
			isArmed: d.isArmed,
			isSettled: d.isSettled,
			rendererStatus: d.rendererStatus
		}), (e, t) => (H(), N("div", {
			class: "aurora-root h-full w-full overflow-hidden",
			"data-aurora-substrate": q(a),
			"data-aurora-settled": q(d).isSettled.value ? "" : void 0,
			style: z({ "--aurora-ceiling": o.value })
		}, [(H(!0), N(j, null, G(f.value, (e, t, n, r) => {
			let i = [
				e,
				p.value === t,
				m.value
			];
			if (r && r.el && r.key === t && L(r, i)) return r;
			let a = (H(), N("div", {
				key: t,
				class: "aurora-placeholder h-full min-h-0 w-full",
				"aria-hidden": "true",
				"data-aurora-ground-active": p.value === t ? "" : void 0,
				"data-aurora-ground-fade": p.value === t && m.value > 0 ? "" : void 0,
				style: z(g(e))
			}, null, 12, ["data-aurora-ground-active", "data-aurora-ground-fade"]));
			return a.memo = i, a;
		}, t, 0), 128)), P("div", { class: R(["aurora-canvas-layer h-full min-h-0 w-full", { "aurora-canvas-layer--armed": q(d).isArmed.value }]) }, [P("canvas", {
			ref_key: "canvasRef",
			ref: s,
			"aria-hidden": "true",
			class: R(["aurora-canvas block h-full w-full", { "aurora-canvas--armed": q(d).isArmed.value }])
		}, null, 2)], 2)], 12, De));
	}
}), [["__scopeId", "data-v-75c4798f"]]);
//#endregion
//#region src/components/aurora/composables/useCursorInteraction.ts
function ke(e, t, n) {
	let r = pe(t), i = n.hitFraction ?? .35, a = null, o = null;
	function s(e, t) {
		let n = t.getBoundingClientRect();
		return {
			x: (e.clientX - n.left) / Math.max(n.width, 1),
			y: (e.clientY - n.top) / Math.max(n.height, 1)
		};
	}
	function c(e, t, n) {
		let r = t - e.x, i = n - e.y, a = (e.angle ?? 0) * Math.PI / 180, o = Math.cos(a), s = Math.sin(a), c = o * r + s * i, l = -s * r + o * i, u = c / Math.max(e.elongation ?? 1, .01), d = l;
		return u * u + d * d;
	}
	function l(e, t) {
		let n = null, a = Infinity;
		for (let o = 0; o < r().nuclei.length; o++) {
			let s = r().nuclei[o], l = c(s, e, t), u = s.radius * i;
			l < u * u && l < a && (a = l, n = o);
		}
		return n;
	}
	function u(e, t) {
		let n = 0, i = 0;
		for (let a of r().nuclei) {
			let o = c(a, e, t), s = Math.max(a.radius, .01), l = Math.exp(-r().softmaxBeta * o / (s * s));
			n += l * a.paletteBias, i += l;
		}
		return i > 1e-4 ? n / i : .5;
	}
	function d() {
		if (r().nuclei.length === 0) return .5;
		let e = r().nuclei.map((e) => e.radius).sort((e, t) => e - t);
		return e[Math.floor(e.length / 2)];
	}
	function f(e, t) {
		return {
			x: e,
			y: t,
			radius: d(),
			paletteBias: u(e, t),
			valueBias: 0,
			driftRadius: .012,
			driftPhase: Math.random() * Math.PI * 2
		};
	}
	function p(t) {
		let i = e.value;
		if (!i) return;
		let { x: o, y: c } = s(t, i);
		a !== null && (r().nuclei[a].x = Math.max(0, Math.min(1, o)), r().nuclei[a].y = Math.max(0, Math.min(1, c))), n.setCursor(o, c, 1);
	}
	function m() {
		a === null && n.clearCursor();
	}
	function h(t) {
		let n = e.value;
		if (!n) return;
		let { x: i, y: c } = s(t, n), u = l(i, c);
		if (t.altKey && u === null) {
			if (r().nuclei.length >= 8) return;
			r().nuclei.push(f(i, c)), t.preventDefault();
			return;
		}
		if ((t.shiftKey || t.button === 2) && u !== null) {
			if (r().nuclei.length <= 1) return;
			r().nuclei.splice(u, 1), t.preventDefault();
			return;
		}
		u !== null && t.button === 0 && (a = u, o = t.pointerId, n.setPointerCapture(t.pointerId), t.preventDefault());
	}
	function g(t) {
		let n = e.value;
		if (n && o !== null && t.pointerId === o) {
			try {
				n.releasePointerCapture(t.pointerId);
			} catch {}
			o = null, a = null;
		}
	}
	function _(t) {
		let n = e.value;
		if (!n) return;
		let i = {
			clientX: t.clientX,
			clientY: t.clientY
		}, a = n.getBoundingClientRect(), o = l((i.clientX - a.left) / Math.max(a.width, 1), (i.clientY - a.top) / Math.max(a.height, 1));
		o !== null && r().nuclei.length > 1 && (r().nuclei.splice(o, 1), t.preventDefault());
	}
	return V(() => {
		let t = e.value;
		t && (t.addEventListener("pointermove", p), t.addEventListener("pointerleave", m), t.addEventListener("pointerdown", h), t.addEventListener("pointerup", g), t.addEventListener("pointercancel", g), t.addEventListener("contextmenu", _));
	}), B(() => {
		let t = e.value;
		t && (t.removeEventListener("pointermove", p), t.removeEventListener("pointerleave", m), t.removeEventListener("pointerdown", h), t.removeEventListener("pointerup", g), t.removeEventListener("pointercancel", g), t.removeEventListener("contextmenu", _));
	}), { isDragging: () => a };
}
//#endregion
//#region src/components/aurora/composables/atoms-fields.ts
function Q(e, t, n) {
	return e + (t - e) * n;
}
var $ = {
	saturation: {
		calm: .85,
		vivid: 1.2
	},
	valueVariance: {
		calm: .04,
		vivid: .14
	},
	breathDepth: {
		calm: .03,
		vivid: .08
	},
	temperatureShift: {
		calm: .15,
		vivid: .5
	},
	hueSpread: {
		calm: 16,
		vivid: 44
	}
}, Ae = {
	still: {
		nucleiDrift: 0,
		paletteDrift: 0,
		warpDrift: 0,
		breathDepth: 0
	},
	breathing: {
		nucleiDrift: .005,
		paletteDrift: .006,
		warpDrift: .003,
		breathDepth: .06
	},
	drifting: {
		nucleiDrift: .015,
		paletteDrift: .015,
		warpDrift: .008,
		breathDepth: .05
	}
}, je = .61803398875;
function Me(e, t = "composed") {
	let n = Math.max(1, Math.min(8, Math.round(e))), r = [
		[.33, .33],
		[.67, .67],
		[.67, .33],
		[.33, .67],
		[.5, .33],
		[.5, .67],
		[.33, .5],
		[.67, .5]
	], i = (e) => {
		if (t === "scattered") {
			let t = e * je * Math.PI * 2, r = .12 + .3 * Math.sqrt((e + .5) / n);
			return [u(.5 + r * Math.cos(t), .1, .9), u(.5 + r * Math.sin(t), .1, .9)];
		}
		if (t === "centred") {
			if (n === 1) return [.5, .5];
			let t = e / n * Math.PI * 2;
			return [.5 + .12 * Math.cos(t), .5 + .12 * Math.sin(t)];
		}
		return r[e % r.length];
	};
	return Array.from({ length: n }, (e, t) => {
		let [r, a] = i(t);
		return {
			x: r,
			y: a,
			radius: .5,
			paletteBias: n === 1 ? 0 : t / (n - 1),
			valueBias: (t % 2 == 0 ? 1 : -1) * .05,
			driftRadius: .045,
			driftPhase: t * 2.4 % (Math.PI * 2)
		};
	});
}
var Ne = .03;
function Pe(e, t, n) {
	let r = e.length;
	if (r === 0 || t <= 0) return;
	let i = e.reduce((e, t) => e + t.C, 0) / r, a = Math.min(.22, i * 1.5), s = (e, t, n) => o({
		L: e,
		C: t,
		h: n
	}).C;
	if (e.forEach((e, n) => {
		let r = n % 2 == 0 ? a : Ne;
		e.C = s(e.L, u(Q(e.C, r, t), 0, .4), e.h);
	}), !n) return;
	let c = 0;
	for (let t = 1; t < r; t++) e[t].L < e[c].L && (c = t);
	let l = e[c];
	l.C = s(l.L, Ne, l.h);
}
function Fe(e) {
	return e < .4 ? "fbm" : e < .75 ? "hybrid" : "cellular";
}
function Ie(e, t) {
	let n = u(t, 0, 1);
	e.warpAmount = u(Q(.2, .6, n), 0, .6), e.warpScale = u(Q(1, 2.6, n), .5, 3), e.warpMode = Fe(n), e.noiseOctaves = n < .5 ? 3 : n < .85 ? 4 : 5;
}
function Le(e, t, n) {
	let r = u(n, 0, 1);
	switch (t) {
		case "watercolor":
			e.wetEdge = r, e.granulation = r * .8;
			break;
		case "pastel":
			e.strokeAmount = r, e.canvasGrain = r * .05;
			break;
		case "oil":
		case "vangogh":
			e.strokeAmount = r, e.impasto = r, e.canvasGrain = r * .06;
			break;
		case "oil-pastel":
		case "crayon":
		case "kuwahara":
			e.strokeAmount = r, e.canvasGrain = r * .05;
			break;
		case "metal":
		case "metal-gradient":
			e.metalPolish = r * 4;
			break;
	}
}
function Re(e, t) {
	switch (t) {
		case "watercolor": return u(e.wetEdge, 0, 1);
		case "oil":
		case "vangogh":
		case "pastel":
		case "oil-pastel":
		case "crayon":
		case "kuwahara": return u(e.strokeAmount, 0, 1);
		case "metal":
		case "metal-gradient": return u((e.metalPolish ?? 1) / 4, 0, 1);
	}
}
function ze(e) {
	return e.nucleiDrift + e.paletteDrift + e.warpDrift > .001 ? "drifting" : e.breathDepth > .001 ? "breathing" : "still";
}
function Be(e, t, n) {
	return n === t ? 0 : u((e - t) / (n - t), 0, 1);
}
//#endregion
//#region src/components/aurora/composables/atoms.ts
var Ve = {};
function He(e = Ve, t = d) {
	let n = {
		...t,
		palette: t.palette.map((e) => ({ ...e })),
		nuclei: t.nuclei.map((e) => ({ ...e })),
		flow: { ...t.flow }
	}, r = e.colorEnergy === void 0 ? void 0 : u(e.colorEnergy, 0, 1);
	if (e.seed !== void 0) {
		let t = e.hueSpread === void 0 ? r === void 0 ? void 0 : Q($.hueSpread.calm, $.hueSpread.vivid, r) : u(e.hueSpread, 0, 180);
		n.palette = S(e.seed, {
			harmony: e.harmony ?? "analogous",
			stopCount: 4,
			temperatureShift: r === void 0 ? 0 : Q($.temperatureShift.calm, $.temperatureShift.vivid, r),
			...t === void 0 ? {} : { hueSpread: t },
			...e.lightnessScheme === void 0 ? {} : { scheme: e.lightnessScheme },
			...e.lBand === void 0 ? {} : { lBand: e.lBand }
		}), e.chromaVariance !== void 0 && e.chromaVariance > 0 && Pe(n.palette, u(e.chromaVariance, 0, 1), e.chromaCounterpoint ?? !1);
	}
	if (r !== void 0 && (n.saturation = u(Q($.saturation.calm, $.saturation.vivid, r), .6, 1.3), n.valueVariance = u(Q($.valueVariance.calm, $.valueVariance.vivid, r), 0, .3), n.breathDepth = u(Q($.breathDepth.calm, $.breathDepth.vivid, r), 0, .15)), e.zones !== void 0 && (n.nuclei = Me(e.zones.count, e.zones.arrangement ?? "composed")), e.noise !== void 0 && Ie(n, e.noise), e.medium !== void 0 && (n.medium = e.medium.kind, (e.medium.kind === "vangogh" || e.medium.kind === "oil-pastel") && (n.strokeOrient = "tensor"), e.medium.kind !== "smooth" && e.medium.amount !== void 0 && Le(n, e.medium.kind, e.medium.amount)), e.motion !== void 0) {
		let t = Ae[e.motion];
		n.nucleiDrift = u(t.nucleiDrift, 0, .05), n.paletteDrift = u(t.paletteDrift, 0, .04), n.warpDrift = u(t.warpDrift, 0, .015), n.breathDepth = u(e.motion === "still" ? 0 : Math.max(n.breathDepth, t.breathDepth), 0, .15);
	}
	if (e.interactivity !== void 0) {
		let t = e.interactivity, r = e.medium?.kind !== void 0 && e.medium.kind !== "smooth" ? e.interactivity.light : void 0;
		n.interactivity = {
			...r === void 0 ? {} : { light: r },
			...t.scroll === void 0 ? {} : { scroll: t.scroll },
			swirl: t.swirl ?? !0,
			amplitude: t.amplitude === void 0 ? .5 : u(t.amplitude, 0, 1)
		};
	}
	return n;
}
function Ue(e) {
	let t = e.medium, n = e.interactivity, r = n && (n.scroll !== void 0 || n.swirl !== void 0 || n.amplitude !== void 0) ? {
		...n.scroll === void 0 ? {} : { scroll: n.scroll },
		...n.swirl === void 0 ? {} : { swirl: n.swirl },
		...n.amplitude === void 0 ? {} : { amplitude: n.amplitude }
	} : void 0, i = {
		seed: e.palette.length > 0 ? s(e.palette[0]) : "#3a7bd5",
		harmony: "analogous",
		colorEnergy: Be(e.saturation, $.saturation.calm, $.saturation.vivid),
		zones: {
			count: Math.max(1, Math.min(8, e.nuclei.length)),
			arrangement: "composed"
		},
		noise: Be(e.warpAmount, .2, .6),
		motion: ze(e)
	};
	if (t === "smooth") return {
		...i,
		medium: { kind: t },
		...r ? { interactivity: r } : {}
	};
	let a = Re(e, t);
	return t !== "oil" && t !== "vangogh" ? {
		...i,
		medium: {
			kind: t,
			amount: a
		},
		...r ? { interactivity: r } : {}
	} : {
		...i,
		medium: {
			kind: t,
			amount: a
		},
		...r || n?.light !== void 0 ? { interactivity: {
			...r,
			...n?.light === void 0 ? {} : { light: n.light }
		} } : {}
	};
}
//#endregion
export { me as AURORA_SETTLE_MS, Oe as Aurora, Ve as DEFAULT_ATOMS, d as DEFAULT_AURORA_CONFIG, v as DEFAULT_VIVIDNESS, x as IMAGE_BLUR_MAX_DEFAULT, f as IMAGE_BLUR_MIN_DEFAULT, g as MAX_NUCLEI, C as MAX_STOPS, p as PAPER_WASH_GROUND, m as STILL_FIELD, y as VIVID_TARGET, we as auroraFallbackGround, Te as auroraGroundKey, Ue as configToAtoms, fe as createAurora, a as cssToOklch, S as deriveAurora, _ as flattenPalette, b as hexToOklchStop, Y as isSoftwareWebGLRenderer, be as nucleiFieldStatic, Me as nucleiPrior, s as oklchStopToHex, c as oklchToLinear, h as paletteToCssGradient, ve as relativeLuminance, He as resolveAtoms, te as resolveRenderMode, xe as sampleAuroraField, ge as useAurora, ke as useCursorInteraction };
