import "./aurora.css";
import { t as e } from "./useIntersectionPause-CzKR3EyP.js";
import { t } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as n } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as r } from "./useScrollProgress-Bq-KPaKM.js";
import { cssToOklch as i, gamutMapStop as a, oklchStopToHex as o, oklchToLinear as s } from "./color.js";
import { n as c, t as l } from "./budget-CJfhLIIV.js";
import { a as u, c as d, d as f, f as p, i as m, l as h, n as g, o as _, p as v, r as y, s as b, t as x, u as S } from "./color-HkUaTAJj.js";
import { n as C } from "./auroraImageSource-xNLDUjcy.js";
import { n as w, t as T } from "./useGpuSubstrate-BJ0V-TDo.js";
import { a as E, n as D, o as ee } from "./rendererStatus-BxUlBLVy.js";
import { Fragment as O, computed as k, createElementBlock as A, createElementVNode as j, defineComponent as M, getCurrentInstance as N, isMemoSame as te, normalizeClass as P, normalizeStyle as F, onBeforeUnmount as I, onMounted as L, onUnmounted as ne, openBlock as R, readonly as z, ref as B, renderList as re, shallowRef as ie, unref as V, watch as H } from "vue";
//#region src/components/aurora/constants/renderMode.ts
function U() {
	let e;
	try {
		e = w();
	} catch {
		return !1;
	}
	return e === null ? !1 : e.includes("swiftshader") || e.includes("llvmpipe") || e.includes("software") || e.includes("basic render") || e.includes("microsoft basic");
}
function W(e, t = {}) {
	return e !== "css" && !t.forceWebGLUnderSoftwareRaster && U() ? "css" : e === "auto" ? "webgl" : e;
}
//#endregion
//#region src/components/aurora/composables/runtime.ts
function ae(e) {
	return e.mode === "capture" || e.initStrategy === "eager";
}
function oe(e) {
	return typeof e.preserveDrawingBuffer == "boolean" ? e.preserveDrawingBuffer : e.mode === "capture";
}
function se(e = "live") {
	let t = e !== "capture";
	return {
		opaque: t,
		alphaMode: t ? "opaque" : "premultiplied",
		contextAlpha: !t
	};
}
var ce = (e) => Math.min(1, Math.max(0, e));
function G(e) {
	return e.interactivity?.swirl !== !1 || e.impasto > 0 && e.interactivity?.light === !0;
}
var le = 3.7;
function K(e, t, n, r) {
	return r ? le : e.interactivity?.scroll === !0 ? t + Math.min(1, Math.max(0, n)) * e.breathPeriod : t;
}
function q(e, t, r = {}) {
	let i = oe(r), a = se(r.mode), o = e.style.opacity, s = (t) => {
		a.opaque && (e.style.opacity = String(ce(t)));
	};
	s(t.alpha);
	let l = !r.forceWebGLUnderSoftwareRaster && U(), u = t, d = 0, f = n({
		mass: 1,
		damping: .9,
		attractorResponse: .28,
		leadGain: .08,
		halfLifeMs: 110
	}), p = .8, m = .25, h = () => {
		let e = u.interactivity, t = G(u);
		return {
			strength: t ? p : 0,
			radius: m,
			amplitude: t ? Math.min(1, Math.max(0, e?.amplitude ?? .5)) : 0
		};
	}, g = null, _ = C({
		wake: () => A.wake(),
		onError: r.onInitError
	}), v = l ? /* @__PURE__ */ Error("[Aurora] GPU animation is unavailable under software rasterization") : null, y = r.forceBackend === "webgl2", b = !1;
	function x() {
		!v || b || (b = !0, r.onInitError?.(v));
	}
	let S = {
		backend: "webgl2",
		arm: x,
		armAsync: () => (x(), Promise.reject(v)),
		presize: () => {},
		suspend: () => {},
		resume: () => {},
		wake: () => {},
		renderAt: () => {},
		dispose: () => {},
		reducedMotion: !1
	}, w = null, E = null, D = null, O = null, k = (e, t) => {
		if (!e) throw Error(`[Aurora] ${t} setup ran before its module loaded`);
		return e;
	}, A = l ? S : T(e, {
		mode: r.mode === "capture" ? "capture" : "live",
		alphaMode: a.alphaMode,
		dprPolicy: c,
		revealBloom: r.revealBloom ?? !1,
		contextAttrs: {
			antialias: !1,
			alpha: a.contextAlpha,
			premultipliedAlpha: a.contextAlpha,
			preserveDrawingBuffer: i
		},
		prepare: async (e) => {
			e === "webgpu" ? O ??= await import("./wgpuSetup-CFuqd_RP.js") : D ??= await import("./glSetup-DMaDgrEj.js");
		},
		setupWGPU: y ? void 0 : (t, n, r) => (E ??= k(O, "WebGPU").createAuroraWGPUSetup({
			canvas: e,
			opaquePresentation: a.opaque,
			getCursorScalars: h,
			getConfig: () => u,
			getReducedMotion: () => A.reducedMotion,
			getRenderTime: (e) => K(u, e, d, A.reducedMotion),
			pointerField: f,
			getDecodedImage: () => _.getDecodedImage(),
			registerImageUploader: (e) => _.setImageUploader(e)
		}), E(t, n, r)),
		setupGL: (e) => (w ??= k(D, "WebGL 2").createAuroraGLSetup({
			opaquePresentation: a.opaque,
			getConfig: () => u,
			getReducedMotion: () => A.reducedMotion,
			getRenderTime: (e) => K(u, e, d, A.reducedMotion),
			getCursorScalars: h,
			pointerField: f,
			imageCoordinator: _,
			registerConfigUploader: (e) => {
				g = e;
			}
		}), w(e)),
		onInitError: r.onInitError ? (e) => r.onInitError?.(e instanceof Error ? e : Error(String(e))) : void 0,
		onStatus: r.onRendererStatus
	});
	v && r.onRendererStatus?.(ee("webgl2", "Software renderer", v));
	function j(e, t, n = .8) {
		G(u) && (p = n, f.setActive(!0), f.setPointer(e, t), A.reducedMotion || A.wake());
	}
	function M() {
		f.setActive(!1), A.reducedMotion || A.wake();
	}
	function N(e) {
		m = e, A.reducedMotion || A.wake();
	}
	function te(e) {
		let t = Math.min(1, Math.max(0, e));
		t !== d && (d = t, u.interactivity?.scroll === !0 && !A.reducedMotion && A.wake());
	}
	function P() {
		A.armAsync().catch(() => void 0);
	}
	function F() {
		return A.armAsync();
	}
	return _.ensureDecoded(u), r.mode !== "capture" && ae(r) && P(), {
		arm: () => P(),
		armAsync: () => F(),
		update: (e) => {
			u = e, s(e.alpha), G(e) || f.setActive(!1), g?.(e), _.ensureDecoded(e), A.wake();
		},
		setCursor: j,
		clearCursor: M,
		setCursorRadius: N,
		setScrollProgress: te,
		get reducedMotion() {
			return A.reducedMotion;
		},
		pause: (e = "manual") => A.suspend(e),
		resume: (e = "manual") => A.resume(e),
		renderAt: (e) => A.renderAt(e),
		dispose: () => {
			A.dispose(), a.opaque && (e.style.opacity = o);
		}
	};
}
//#endregion
//#region src/components/aurora/composables/configSource.ts
function J(e) {
	return typeof e == "function" ? e : e && typeof e == "object" && "value" in e ? () => e.value : () => e;
}
//#endregion
//#region src/components/aurora/composables/useAurora.ts
var ue = 500;
function de(e) {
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
function Y(t, n, i = {}, a = {}) {
	let o = J(n), s = a.renderMode === "css", c = null, l = null, u = null, d = null, f = null, p = null, m = !1, h = B(!1), g = B(!1), _ = 0, v = 0, y = !1;
	function b() {
		if (g.value = !1, typeof requestAnimationFrame != "function" || (v = performance.now() + 500, _ !== 0)) return;
		let e = (t) => {
			if (t < v) {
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
	let S = ie(s ? D() : E("webgl2")), C = r({
		target: t,
		trackExit: !0,
		enabled: k(() => !s && o().interactivity?.scroll === !0)
	});
	d = H(C, (e) => c?.setScrollProgress(e), { flush: "sync" });
	let w = i.mode === "capture" || i.initStrategy === "eager";
	function T(e) {
		let t = e instanceof Error ? e : Error(String(e));
		S.value = ee(S.value.engine, S.value.adapter, t), i.onInitError?.(t);
	}
	async function O() {
		if (m || !c) return;
		m = !0;
		let e = c;
		try {
			await e.armAsync();
		} catch (e) {
			S.value.phase !== "error" && T(e);
			return;
		}
		c !== e || S.value.engine === "css" || (h.value = !0, e.update(o()), e.setScrollProgress(C.value), b(), y = !0, l = H(o, (t) => {
			e.update(t), b();
		}, { deep: !0 }));
	}
	L(() => {
		let n = t.value;
		if (!n || s) return;
		try {
			c = q(n, o(), {
				initStrategy: "deferred",
				...i,
				onRendererStatus: (e) => {
					let t = e.phase === "ready", n = t && !h.value && y;
					S.value = e, h.value = t, t ? n && b() : x(), i.onRendererStatus?.(e);
				}
			});
		} catch (e) {
			T(e);
			return;
		}
		if (w) {
			O();
			return;
		}
		p = e(t, {
			pause: () => c?.pause("off-screen-io"),
			resume: () => c?.resume("off-screen-io")
		}, { pauseWhenHidden: !1 });
		let r = p.isIntersecting;
		u = H(r, (e) => {
			!e || m || f || (f = de(() => {
				f = null, r.value && O();
			}));
		}, { immediate: !0 });
	});
	let A = null;
	function j(e, t) {
		if (t?.isConnected && typeof requestAnimationFrame == "function") {
			requestAnimationFrame(() => j(e, t));
			return;
		}
		e.dispose();
	}
	return I(() => {
		A = t.value, x(), f?.(), u?.(), l?.(), d?.(), p?.dispose();
	}), ne(() => {
		let e = c;
		c = null, e && j(e, A);
	}), {
		setCursor: (e, t, n) => c?.setCursor(e, t, n),
		clearCursor: () => c?.clearCursor(),
		setCursorRadius: (e) => c?.setCursorRadius(e),
		renderAt: (e) => c?.renderAt(e),
		pause: () => c?.pause(),
		resume: () => c?.resume(),
		isArmed: z(h),
		isSettled: z(g),
		rendererStatus: z(S)
	};
}
//#endregion
//#region src/components/aurora/composables/auroraFallbackGround.ts
function X(e) {
	let t = Math.max(0, Math.min(1, e));
	return t <= .0031308 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - .055;
}
function fe([e, t, n]) {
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
function pe([e, t, n]) {
	return .2126 * e + .7152 * t + .0722 * n;
}
function me(e, t) {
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
function he(e, t, n, r) {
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
function ge(e, t, n) {
	let r = e.palette.map((e) => s(e)), { paletteId: i, valueMod: a } = he(e.nuclei, e.softmaxBeta, t, n), o = me(r, i), c = 1 + e.valueVariance * a, l = [
		o[0] * c,
		o[1] * c,
		o[2] * c
	];
	return l = fe(l), l = [
		Math.max(0, Math.min(1, l[0] * .985 + .008)),
		Math.max(0, Math.min(1, l[1] * .985 + .008)),
		Math.max(0, Math.min(1, l[2] * .985 + .008))
	], [
		X(l[0]),
		X(l[1]),
		X(l[2])
	];
}
function _e([e, t, n]) {
	let r = (e) => Math.round(Math.max(0, Math.min(1, e)) * 255);
	return `rgb(${r(e)}, ${r(t)}, ${r(n)})`;
}
function ve(e) {
	return pe(e.map((e) => {
		let t = Math.max(0, Math.min(1, e));
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}));
}
function ye(e, t = {}) {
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
		let c = (s + .5) / n, l = (t + .5) / n, u = ge(e, c, l);
		r.push({
			x: c,
			y: l,
			color: u
		});
		let d = ve(u);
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
	let u = xe(r, n);
	if (u) return {
		backgroundImage: `url("${u}")`,
		backgroundColor: _e(l),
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
		backgroundColor: _e(l),
		metrics: {
			mean: s,
			quadrants: c
		}
	};
}
function be(e) {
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
function xe(e, t) {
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
var Se = ["data-aurora-substrate", "data-aurora-settled"], Ce = /*#__PURE__*/ t(/* @__PURE__ */ M({
	__name: "Aurora",
	props: {
		config: { default: () => u },
		runtimeOptions: {},
		onInitError: {},
		renderMode: { default: "auto" },
		opacityCeiling: { default: 1 }
	},
	emits: ["rendererStatus"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = e, a = W(i.renderMode, { forceWebGLUnderSoftwareRaster: i.runtimeOptions?.forceWebGLUnderSoftwareRaster ?? !1 }), o = k(() => String(Math.max(0, Math.min(1, i.opacityCeiling)))), s = B(null), c = N(), l = c?.appContext.config.errorHandler, u = l ? (e) => l(e, c?.proxy ?? null, "Aurora initialization") : void 0, d = Y(s, () => i.config, {
			...i.runtimeOptions ?? {},
			onInitError: i.onInitError ?? i.runtimeOptions?.onInitError ?? u
		}, { renderMode: a });
		H(d.rendererStatus, (e) => r("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		});
		let f = ie([null, null]), p = B(0), m = B(0);
		H(() => be(i.config), () => {
			let e = ye(i.config);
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
		}), (e, t) => (R(), A("div", {
			class: "aurora-root h-full w-full overflow-hidden",
			"data-aurora-substrate": V(a),
			"data-aurora-settled": V(d).isSettled.value ? "" : void 0,
			style: F({ "--aurora-ceiling": o.value })
		}, [(R(!0), A(O, null, re(f.value, (e, t, n, r) => {
			let i = [
				e,
				p.value === t,
				m.value
			];
			if (r && r.el && r.key === t && te(r, i)) return r;
			let a = (R(), A("div", {
				key: t,
				class: "aurora-placeholder h-full min-h-0 w-full",
				"aria-hidden": "true",
				"data-aurora-ground-active": p.value === t ? "" : void 0,
				"data-aurora-ground-fade": p.value === t && m.value > 0 ? "" : void 0,
				style: F(g(e))
			}, null, 12, ["data-aurora-ground-active", "data-aurora-ground-fade"]));
			return a.memo = i, a;
		}, t, 0), 128)), j("div", { class: P(["aurora-canvas-layer h-full min-h-0 w-full", { "aurora-canvas-layer--armed": V(d).isArmed.value }]) }, [j("canvas", {
			ref_key: "canvasRef",
			ref: s,
			"aria-hidden": "true",
			class: P(["aurora-canvas block h-full w-full", { "aurora-canvas--armed": V(d).isArmed.value }])
		}, null, 2)], 2)], 12, Se));
	}
}), [["__scopeId", "data-v-75c4798f"]]);
//#endregion
//#region src/components/aurora/composables/useCursorInteraction.ts
function we(e, t, n) {
	let r = J(t), i = n.hitFraction ?? .35, a = null, o = null;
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
	return L(() => {
		let t = e.value;
		t && (t.addEventListener("pointermove", p), t.addEventListener("pointerleave", m), t.addEventListener("pointerdown", h), t.addEventListener("pointerup", g), t.addEventListener("pointercancel", g), t.addEventListener("contextmenu", _));
	}), I(() => {
		let t = e.value;
		t && (t.removeEventListener("pointermove", p), t.removeEventListener("pointerleave", m), t.removeEventListener("pointerdown", h), t.removeEventListener("pointerup", g), t.removeEventListener("pointercancel", g), t.removeEventListener("contextmenu", _));
	}), { isDragging: () => a };
}
//#endregion
//#region src/components/aurora/composables/atoms-fields.ts
function Z(e, t, n) {
	return e + (t - e) * n;
}
var Q = {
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
}, Te = {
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
}, Ee = .61803398875;
function De(e, t = "composed") {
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
			let t = e * Ee * Math.PI * 2, r = .12 + .3 * Math.sqrt((e + .5) / n);
			return [l(.5 + r * Math.cos(t), .1, .9), l(.5 + r * Math.sin(t), .1, .9)];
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
var $ = .03;
function Oe(e, t, n) {
	let r = e.length;
	if (r === 0 || t <= 0) return;
	let i = e.reduce((e, t) => e + t.C, 0) / r, o = Math.min(.22, i * 1.5), s = (e, t, n) => a({
		L: e,
		C: t,
		h: n
	}).C;
	if (e.forEach((e, n) => {
		let r = n % 2 == 0 ? o : $;
		e.C = s(e.L, l(Z(e.C, r, t), 0, .4), e.h);
	}), !n) return;
	let c = 0;
	for (let t = 1; t < r; t++) e[t].L < e[c].L && (c = t);
	let u = e[c];
	u.C = s(u.L, $, u.h);
}
function ke(e) {
	return e < .4 ? "fbm" : e < .75 ? "hybrid" : "cellular";
}
function Ae(e, t) {
	let n = l(t, 0, 1);
	e.warpAmount = l(Z(.2, .6, n), 0, .6), e.warpScale = l(Z(1, 2.6, n), .5, 3), e.warpMode = ke(n), e.noiseOctaves = n < .5 ? 3 : n < .85 ? 4 : 5;
}
function je(e, t, n) {
	let r = l(n, 0, 1);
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
function Me(e, t) {
	switch (t) {
		case "watercolor": return l(e.wetEdge, 0, 1);
		case "oil":
		case "vangogh":
		case "pastel":
		case "oil-pastel":
		case "crayon":
		case "kuwahara": return l(e.strokeAmount, 0, 1);
		case "metal":
		case "metal-gradient": return l((e.metalPolish ?? 1) / 4, 0, 1);
	}
}
function Ne(e) {
	return e.nucleiDrift + e.paletteDrift + e.warpDrift > .001 ? "drifting" : e.breathDepth > .001 ? "breathing" : "still";
}
function Pe(e, t, n) {
	return n === t ? 0 : l((e - t) / (n - t), 0, 1);
}
//#endregion
//#region src/components/aurora/composables/atoms.ts
var Fe = {};
function Ie(e = Fe, t = u) {
	let n = {
		...t,
		palette: t.palette.map((e) => ({ ...e })),
		nuclei: t.nuclei.map((e) => ({ ...e })),
		flow: { ...t.flow }
	}, r = e.colorEnergy === void 0 ? void 0 : l(e.colorEnergy, 0, 1);
	if (e.seed !== void 0) {
		let t = e.hueSpread === void 0 ? r === void 0 ? void 0 : Z(Q.hueSpread.calm, Q.hueSpread.vivid, r) : l(e.hueSpread, 0, 180);
		n.palette = x(e.seed, {
			harmony: e.harmony ?? "analogous",
			stopCount: 4,
			temperatureShift: r === void 0 ? 0 : Z(Q.temperatureShift.calm, Q.temperatureShift.vivid, r),
			...t === void 0 ? {} : { hueSpread: t },
			...e.lightnessScheme === void 0 ? {} : { scheme: e.lightnessScheme },
			...e.lBand === void 0 ? {} : { lBand: e.lBand }
		}), e.chromaVariance !== void 0 && e.chromaVariance > 0 && Oe(n.palette, l(e.chromaVariance, 0, 1), e.chromaCounterpoint ?? !1);
	}
	if (r !== void 0 && (n.saturation = l(Z(Q.saturation.calm, Q.saturation.vivid, r), .6, 1.3), n.valueVariance = l(Z(Q.valueVariance.calm, Q.valueVariance.vivid, r), 0, .3), n.breathDepth = l(Z(Q.breathDepth.calm, Q.breathDepth.vivid, r), 0, .15)), e.zones !== void 0 && (n.nuclei = De(e.zones.count, e.zones.arrangement ?? "composed")), e.noise !== void 0 && Ae(n, e.noise), e.medium !== void 0 && (n.medium = e.medium.kind, (e.medium.kind === "vangogh" || e.medium.kind === "oil-pastel") && (n.strokeOrient = "tensor"), e.medium.kind !== "smooth" && e.medium.amount !== void 0 && je(n, e.medium.kind, e.medium.amount)), e.motion !== void 0) {
		let t = Te[e.motion];
		n.nucleiDrift = l(t.nucleiDrift, 0, .05), n.paletteDrift = l(t.paletteDrift, 0, .04), n.warpDrift = l(t.warpDrift, 0, .015), n.breathDepth = l(e.motion === "still" ? 0 : Math.max(n.breathDepth, t.breathDepth), 0, .15);
	}
	if (e.interactivity !== void 0) {
		let t = e.interactivity, r = e.medium?.kind !== void 0 && e.medium.kind !== "smooth" ? e.interactivity.light : void 0;
		n.interactivity = {
			...r === void 0 ? {} : { light: r },
			...t.scroll === void 0 ? {} : { scroll: t.scroll },
			swirl: t.swirl ?? !0,
			amplitude: t.amplitude === void 0 ? .5 : l(t.amplitude, 0, 1)
		};
	}
	return n;
}
function Le(e) {
	let t = e.medium, n = e.interactivity, r = n && (n.scroll !== void 0 || n.swirl !== void 0 || n.amplitude !== void 0) ? {
		...n.scroll === void 0 ? {} : { scroll: n.scroll },
		...n.swirl === void 0 ? {} : { swirl: n.swirl },
		...n.amplitude === void 0 ? {} : { amplitude: n.amplitude }
	} : void 0, i = {
		seed: e.palette.length > 0 ? o(e.palette[0]) : "#3a7bd5",
		harmony: "analogous",
		colorEnergy: Pe(e.saturation, Q.saturation.calm, Q.saturation.vivid),
		zones: {
			count: Math.max(1, Math.min(8, e.nuclei.length)),
			arrangement: "composed"
		},
		noise: Pe(e.warpAmount, .2, .6),
		motion: Ne(e)
	};
	if (t === "smooth") return {
		...i,
		medium: { kind: t },
		...r ? { interactivity: r } : {}
	};
	let a = Me(e, t);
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
export { ue as AURORA_SETTLE_MS, Ce as Aurora, Fe as DEFAULT_ATOMS, u as DEFAULT_AURORA_CONFIG, _ as DEFAULT_VIVIDNESS, b as IMAGE_BLUR_MAX_DEFAULT, d as IMAGE_BLUR_MIN_DEFAULT, h as MAX_NUCLEI, S as MAX_STOPS, f as PAPER_WASH_GROUND, p as STILL_FIELD, v as VIVID_TARGET, ye as auroraFallbackGround, be as auroraGroundKey, Le as configToAtoms, q as createAurora, i as cssToOklch, x as deriveAurora, g as flattenPalette, y as hexToOklchStop, U as isSoftwareWebGLRenderer, he as nucleiFieldStatic, De as nucleiPrior, o as oklchStopToHex, s as oklchToLinear, m as paletteToCssGradient, pe as relativeLuminance, Ie as resolveAtoms, W as resolveRenderMode, ge as sampleAuroraField, Y as useAurora, we as useCursorInteraction };
