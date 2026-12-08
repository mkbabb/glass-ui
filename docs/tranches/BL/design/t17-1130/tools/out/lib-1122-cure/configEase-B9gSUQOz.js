import { t as e } from "./exitClock-CuEbxsmP.js";
import { n as t, t as n } from "./createCanvasLifecycle-1dtyUDf0.js";
import { a as r, i, o as a, r as o } from "./rendererStatus-BxUlBLVy.js";
//#region src/composables/glass/webgl/useWebGLCanvas.ts
function s() {
	if (typeof document > "u") return null;
	let e = null;
	try {
		if (e = document.createElement("canvas").getContext("webgl2"), !e) return null;
		let t = e.getExtension("WEBGL_debug_renderer_info");
		return t ? String(e.getParameter(t.UNMASKED_RENDERER_WEBGL) ?? "").toLowerCase() : null;
	} catch {
		return null;
	} finally {
		e?.getExtension("WEBGL_lose_context")?.loseContext();
	}
}
function c(e, t) {
	let { setup: r, contextAttrs: i } = t, a = null, o = null;
	function s() {
		let t = e.getContext("webgl2", i ?? void 0);
		if (!t) throw Error("[useWebGLCanvas] WebGL2 unavailable");
		return a = t, o = r(a), {
			frame: o.frame,
			shouldContinue: o.shouldContinue,
			settling: o.settling,
			time: o.time,
			teardown: () => {
				o?.teardown?.(), a?.getExtension("WEBGL_lose_context")?.loseContext(), a = null, o = null;
			}
		};
	}
	let c = null, l = null;
	function u(e) {
		e.preventDefault(), a = null, o = null, l?.();
	}
	let d = n({
		canvas: e,
		mode: t.mode,
		respectReducedMotion: t.respectReducedMotion,
		dprPolicy: t.dprPolicy,
		composeIntersectionPark: t.composeIntersectionPark,
		intersectionRootMargin: t.intersectionRootMargin,
		revealBloom: t.revealBloom,
		onContextStateChange: t.onContextStateChange,
		onContextError: t.onContextError,
		buildContext: s,
		resize: (e) => o?.resize(e),
		bindContextEvents: (t, n) => {
			c = t, l = n, e.addEventListener("webglcontextlost", u, !1), e.addEventListener("webglcontextrestored", c, !1);
		},
		unbindContextEvents: () => {
			e.removeEventListener("webglcontextlost", u, !1), c && e.removeEventListener("webglcontextrestored", c, !1);
		}
	});
	return {
		arm: d.arm,
		presize: d.presize,
		suspend: d.suspend,
		resume: d.resume,
		wake: d.wake,
		renderAt: d.renderAt,
		dispose: d.dispose,
		get gl() {
			return a;
		},
		get reducedMotion() {
			return d.reducedMotion;
		}
	};
}
//#endregion
//#region src/composables/glass/webgpu/webgpuDevice.ts
var l = class extends Error {
	kind;
	constructor(e, t, n) {
		super(t), this.name = "WebGPUInitError", this.kind = e, n !== void 0 && (this.cause = n);
	}
};
function u(e) {
	try {
		let t = e.info;
		if (t?.isFallbackAdapter || e.isFallbackAdapter) return !0;
		if (!t) return !1;
		let n = [
			t.vendor,
			t.architecture,
			t.description
		].filter((e) => typeof e == "string").join(" ").toLowerCase();
		return n.includes("swiftshader") || n.includes("llvmpipe") || n.includes("software") || n.includes("basic render") || n.includes("microsoft basic");
	} catch {
		return !1;
	}
}
var d = 6e3;
function f(e, t) {
	if (typeof setTimeout > "u") return e;
	let n, r = new Promise((e, r) => {
		n = setTimeout(() => {
			r(new l("acquire-timeout", `[useWebGPUCanvas] ${t}() did not settle within ${d}ms — falling to the WebGL2 net`));
		}, d);
	});
	return Promise.race([e, r]).finally(() => clearTimeout(n));
}
//#endregion
//#region src/composables/glass/webgpu/useWebGPUCanvas.ts
function p() {
	return typeof navigator < "u" && "gpu" in navigator && navigator.gpu != null;
}
var m = null;
function h(e, t) {
	if (m) return m;
	if (!p()) return Promise.reject(new l("no-navigator-gpu", "[useWebGPUCanvas] navigator.gpu unavailable"));
	let n = (async () => {
		let r = await f(navigator.gpu.requestAdapter(e), "requestAdapter");
		if (!r) throw new l("no-adapter", "[useWebGPUCanvas] no GPU adapter");
		if (u(r)) throw new l("software-adapter", "[useWebGPUCanvas] software WebGPU adapter (SwiftShader/llvmpipe/fallback) — falling to the WebGL2 net");
		let a;
		try {
			a = await f(r.requestDevice(t), "requestDevice");
		} catch (e) {
			throw e instanceof l ? e : new l("device-request", "[useWebGPUCanvas] requestDevice rejected", e);
		}
		return a.lost.then(() => {
			m === n && (m = null);
		}), {
			device: a,
			adapterClass: i(r.info)
		};
	})();
	return n.catch(() => {
		m === n && (m = null);
	}), m = n, n;
}
function g(e, r) {
	let { setup: i } = r, a = r.alphaMode ?? "premultiplied", o = null, s = null, c = "bgra8unorm", u = null, d = !1, f = null, m = null, g = "Acquiring adapter", _ = null, v = null, y = null;
	function b() {
		if (!o) throw Error("[useWebGPUCanvas] device not acquired");
		let t = e.getContext("webgpu");
		if (!t) throw Error("[useWebGPUCanvas] WebGPU context unavailable");
		return s = t, c = navigator.gpu.getPreferredCanvasFormat(), t.configure({
			device: o,
			format: c,
			alphaMode: a
		}), o.pushErrorScope("validation"), o.addEventListener("uncapturederror", x), u = i(o, s, c), C(), y = o.popErrorScope(), y.then((e) => {
			e && r.onInitError?.(e);
		}), {
			frame: (e) => u?.frame(e),
			shouldContinue: () => u?.shouldContinue() ?? !1,
			settling: () => u?.settling?.() ?? !1,
			time: (e) => u?.time?.(e) ?? e,
			teardown: S
		};
	}
	function x(e) {
		let t = e.error;
		r.onInitError?.(t);
	}
	function S() {
		u?.teardown?.(), o?.removeEventListener("uncapturederror", x), s?.unconfigure(), s = null, u = null, y = null;
	}
	function C() {
		try {
			u?.resize(t(e, r.dprPolicy)), u?.frame(0);
		} catch {}
	}
	let w = n({
		canvas: e,
		mode: r.mode,
		respectReducedMotion: r.respectReducedMotion,
		dprPolicy: r.dprPolicy,
		composeIntersectionPark: r.composeIntersectionPark,
		intersectionRootMargin: r.intersectionRootMargin,
		revealBloom: r.revealBloom,
		onContextStateChange: (e) => {
			if (e === "lost") {
				r.onContextStateChange?.(e);
				return;
			}
			let t = y;
			if (!t) {
				r.onContextStateChange?.(e);
				return;
			}
			t.then((n) => {
				!d && !n && y === t && r.onContextStateChange?.(e);
			});
		},
		onContextError: (e) => r.onInitError?.(e),
		buildContext: b,
		resize: (e) => u?.resize(e),
		bindContextEvents: (e, t) => {
			_ = e, v = t;
		},
		unbindContextEvents: () => {
			_ = null, v = null;
		}
	});
	async function T() {
		if (!p()) throw new l("no-navigator-gpu", "[useWebGPUCanvas] navigator.gpu unavailable");
		let e = await h(r.adapterOptions, r.deviceDescriptor);
		o = e.device, g = e.adapterClass, E(e.device);
	}
	function E(e) {
		e.lost.then((e) => {
			if (!d) {
				if (v?.(), S(), o = null, e.reason === "destroyed") {
					let t = /* @__PURE__ */ Error(`[useWebGPUCanvas] device destroyed${e.message ? ` (${e.message})` : ""}`);
					m = t, r.onInitError?.(t);
					return;
				}
				T().then(() => {
					d || _?.();
				}).catch((e) => {
					m = e, r.onInitError?.(e);
				});
			}
		});
	}
	async function D() {
		if (!d) {
			if (m) throw m;
			if (f) return f;
			if (o) {
				w.arm();
				return;
			}
			return w.presize(), f = (async () => {
				try {
					if (await T(), d) return;
					if (w.arm(), y) {
						w.suspend("validating");
						let e = await y;
						if (d) return;
						if (e) throw new l("pipeline-validation", `[useWebGPUCanvas] pipeline failed validation (${e.message})`);
						w.resume("validating");
					}
				} catch (e) {
					throw m = e, S(), e instanceof l || r.onInitError?.(e), e;
				} finally {
					f = null;
				}
			})(), f;
		}
	}
	return {
		armAsync: D,
		arm: () => {
			o && w.arm();
		},
		presize: w.presize,
		suspend: w.suspend,
		resume: w.resume,
		wake: w.wake,
		renderAt: w.renderAt,
		dispose: () => {
			d = !0, w.dispose(), o = null;
		},
		get device() {
			return o;
		},
		get adapterClass() {
			return g;
		},
		get reducedMotion() {
			return w.reducedMotion;
		}
	};
}
//#endregion
//#region src/composables/glass/webgpu/useGpuSubstrate.ts
function _(e, t) {
	let n;
	return n = c(e, {
		mode: t.mode,
		respectReducedMotion: t.respectReducedMotion,
		contextAttrs: t.contextAttrs,
		dprPolicy: t.dprPolicy,
		composeIntersectionPark: t.composeIntersectionPark,
		intersectionRootMargin: t.intersectionRootMargin,
		revealBloom: t.revealBloom,
		onContextStateChange: (e) => {
			t.onStatus?.(e === "lost" ? r("webgl2") : {
				phase: "ready",
				engine: "webgl2",
				adapter: o(n.gl)
			});
		},
		setup: t.setupGL,
		onContextError: (e) => {
			t.onStatus?.(a("webgl2", "WebGL 2 context", e)), t.onInitError?.(e);
		}
	}), n;
}
function v(e, t) {
	let n = p() && t.setupWGPU != null, i = null, s = null, c = n ? "webgpu" : "webgl2", u = !1, d = /* @__PURE__ */ new Set(), f = (e) => t.onStatus?.(e), m = (e, t, n) => f(e === "lost" ? r(t) : {
		phase: "ready",
		engine: t,
		adapter: n()
	});
	f(r(c)), n ? i = g(e, {
		mode: t.mode,
		respectReducedMotion: t.respectReducedMotion,
		dprPolicy: t.dprPolicy,
		composeIntersectionPark: t.composeIntersectionPark,
		intersectionRootMargin: t.intersectionRootMargin,
		revealBloom: t.revealBloom,
		setup: t.setupWGPU,
		alphaMode: t.alphaMode,
		adapterOptions: t.adapterOptions,
		deviceDescriptor: t.deviceDescriptor,
		onContextStateChange: (e) => {
			m(e, "webgpu", () => i?.adapterClass ?? "Hardware adapter");
		},
		onInitError: (e) => {
			f(a("webgpu", i?.adapterClass ?? "Hardware adapter", e)), t.onInitError?.(e);
		}
	}) : s = _(e, t);
	async function h(n) {
		i?.dispose(), i = null, c = "webgl2", f(r("webgl2")), t.onBackendFallback?.({
			from: "webgpu",
			to: "webgl2",
			error: n
		});
		try {
			if (await t.prepare?.("webgl2"), u) return;
			s = _(e, t);
			for (let e of d) s.suspend(e);
			s.arm(), f({
				phase: "ready",
				engine: "webgl2",
				adapter: o(s.gl)
			});
		} catch (e) {
			throw s = null, f(a("webgl2", "WebGL 2 context", e)), t.onInitError?.(e), e;
		}
	}
	async function v() {
		if (!u) {
			if (y(), i) try {
				if (await t.prepare?.("webgpu"), u || !i) return;
				await i.armAsync(), f({
					phase: "ready",
					engine: "webgpu",
					adapter: i.adapterClass
				});
				return;
			} catch (e) {
				if (u) return;
				if (e instanceof l && e.kind !== "pipeline-validation") {
					await h(e);
					return;
				}
				throw f(a("webgpu", i.adapterClass, e)), e;
			}
			try {
				if (await t.prepare?.("webgl2"), u) return;
				s?.arm(), f({
					phase: "ready",
					engine: "webgl2",
					adapter: o(s?.gl ?? null)
				});
			} catch (e) {
				throw f(a("webgl2", "WebGL 2 context", e)), t.onInitError?.(e), e;
			}
		}
	}
	function y() {
		u || (i?.presize(), s?.presize());
	}
	function b() {
		u || (y(), i?.arm(), s?.arm());
	}
	return {
		get backend() {
			return c;
		},
		armAsync: v,
		arm: b,
		presize: y,
		suspend: (e = "manual") => {
			d.add(e), i?.suspend(e), s?.suspend(e);
		},
		resume: (e = "manual") => {
			d.delete(e), i?.resume(e), s?.resume(e);
		},
		wake: () => {
			i?.wake(), s?.wake();
		},
		renderAt: (e) => {
			i?.renderAt(e), s?.renderAt(e);
		},
		dispose: () => {
			u = !0, i?.dispose(), s?.dispose(), i = null, s = null;
		},
		get reducedMotion() {
			return (i ?? s)?.reducedMotion ?? !1;
		}
	};
}
//#endregion
//#region src/composables/glass/configEase.ts
var y = (e) => typeof e == "object" && !!e && (Array.isArray(e) || [Object.prototype, null].includes(Object.getPrototypeOf(e)));
function b(t = /* @__PURE__ */ new Set()) {
	let n = null, r = -1, i = !1;
	function a(e, n, r, o, s) {
		if (typeof n == "number") {
			if (typeof e != "number" || t.has(o) || !Number.isFinite(e + n)) return n;
			let a = s ? ((n - e) % 360 + 540) % 360 - 180 : n - e;
			if (Math.abs(a) * (1 - r) <= 1e-4 + .001 * Math.abs(n)) return n;
			i = !0;
			let c = e + a * r;
			return s ? (c % 360 + 360) % 360 : c;
		}
		if (Array.isArray(n)) {
			let t = Array.isArray(e) ? e : [];
			t.length = Math.min(t.length, n.length);
			for (let e = 0; e < n.length; e++) t[e] = a(e < t.length ? t[e] : a(null, t[e - 1] ?? n[e], 1, o, !1), n[e], r, o, !1);
			return t;
		}
		if (y(n)) {
			let t = y(e) && !Array.isArray(e) ? e : {};
			for (let e of Object.keys(t)) e in n || delete t[e];
			let i = "L" in n && "C" in n && "h" in n;
			for (let e of Object.keys(n)) t[e] = a(t[e], n[e], r, e, i && e === "h");
			return t;
		}
		return n;
	}
	function o(e) {
		return i = !1, r = -1, n = a(null, e, 1, "", !1), n;
	}
	return {
		step(t, s, c) {
			if (n === null) return o(t);
			let l = r < 0 ? 1e3 / 60 : e(s, r), u = c > 0 ? 1 - Math.exp(-l / c) : 1;
			return r = s, i = !1, n = a(n, t, u, "", !1), n;
		},
		snap: o,
		get settled() {
			return !i;
		}
	};
}
//#endregion
export { v as n, s as r, b as t };
