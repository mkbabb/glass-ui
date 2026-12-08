import { n as e, t } from "./createCanvasLifecycle-C57OhgPZ.js";
import { a as n, i as r, o as i, r as a } from "./rendererStatus-BxUlBLVy.js";
//#region src/composables/glass/webgl/useWebGLCanvas.ts
function o() {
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
function s(e, n) {
	let { setup: r, contextAttrs: i } = n, a = null, o = null;
	function s() {
		let t = e.getContext("webgl2", i ?? void 0);
		if (!t) throw Error("[useWebGLCanvas] WebGL2 unavailable");
		return a = t, o = r(a), {
			frame: o.frame,
			shouldContinue: o.shouldContinue,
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
	let d = t({
		canvas: e,
		mode: n.mode,
		respectReducedMotion: n.respectReducedMotion,
		dprPolicy: n.dprPolicy,
		composeIntersectionPark: n.composeIntersectionPark,
		intersectionRootMargin: n.intersectionRootMargin,
		revealBloom: n.revealBloom,
		onContextStateChange: n.onContextStateChange,
		onContextError: n.onContextError,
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
var c = class extends Error {
	kind;
	constructor(e, t, n) {
		super(t), this.name = "WebGPUInitError", this.kind = e, n !== void 0 && (this.cause = n);
	}
};
function l(e) {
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
var u = 6e3;
function d(e, t) {
	if (typeof setTimeout > "u") return e;
	let n, r = new Promise((e, r) => {
		n = setTimeout(() => {
			r(new c("acquire-timeout", `[useWebGPUCanvas] ${t}() did not settle within ${u}ms — falling to the WebGL2 net`));
		}, u);
	});
	return Promise.race([e, r]).finally(() => clearTimeout(n));
}
//#endregion
//#region src/composables/glass/webgpu/useWebGPUCanvas.ts
function f() {
	return typeof navigator < "u" && "gpu" in navigator && navigator.gpu != null;
}
var p = null;
function m(e, t) {
	if (p) return p;
	if (!f()) return Promise.reject(new c("no-navigator-gpu", "[useWebGPUCanvas] navigator.gpu unavailable"));
	let n = (async () => {
		let i = await d(navigator.gpu.requestAdapter(e), "requestAdapter");
		if (!i) throw new c("no-adapter", "[useWebGPUCanvas] no GPU adapter");
		if (l(i)) throw new c("software-adapter", "[useWebGPUCanvas] software WebGPU adapter (SwiftShader/llvmpipe/fallback) — falling to the WebGL2 net");
		let a;
		try {
			a = await d(i.requestDevice(t), "requestDevice");
		} catch (e) {
			throw e instanceof c ? e : new c("device-request", "[useWebGPUCanvas] requestDevice rejected", e);
		}
		return a.lost.then(() => {
			p === n && (p = null);
		}), {
			device: a,
			adapterClass: r(i.info)
		};
	})();
	return n.catch(() => {
		p === n && (p = null);
	}), p = n, n;
}
function h(n, r) {
	let { setup: i } = r, a = r.alphaMode ?? "premultiplied", o = null, s = null, l = "bgra8unorm", u = null, d = !1, p = null, h = null, g = "Acquiring adapter", _ = null, v = null, y = null;
	function b() {
		if (!o) throw Error("[useWebGPUCanvas] device not acquired");
		let e = n.getContext("webgpu");
		if (!e) throw Error("[useWebGPUCanvas] WebGPU context unavailable");
		return s = e, l = navigator.gpu.getPreferredCanvasFormat(), e.configure({
			device: o,
			format: l,
			alphaMode: a
		}), o.pushErrorScope("validation"), o.addEventListener("uncapturederror", x), u = i(o, s, l), C(), y = o.popErrorScope(), y.then((e) => {
			e && r.onInitError?.(e);
		}), {
			frame: (e) => u?.frame(e),
			shouldContinue: () => u?.shouldContinue() ?? !1,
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
			u?.resize(e(n, r.dprPolicy)), u?.frame(0);
		} catch {}
	}
	let w = t({
		canvas: n,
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
		if (!f()) throw new c("no-navigator-gpu", "[useWebGPUCanvas] navigator.gpu unavailable");
		let e = await m(r.adapterOptions, r.deviceDescriptor);
		o = e.device, g = e.adapterClass, E(e.device);
	}
	function E(e) {
		e.lost.then((e) => {
			if (!d) {
				if (v?.(), S(), o = null, e.reason === "destroyed") {
					let t = /* @__PURE__ */ Error(`[useWebGPUCanvas] device destroyed${e.message ? ` (${e.message})` : ""}`);
					h = t, r.onInitError?.(t);
					return;
				}
				T().then(() => {
					d || _?.();
				}).catch((e) => {
					h = e, r.onInitError?.(e);
				});
			}
		});
	}
	async function D() {
		if (!d) {
			if (h) throw h;
			if (p) return p;
			if (o) {
				w.arm();
				return;
			}
			return w.presize(), p = (async () => {
				try {
					if (await T(), d) return;
					if (w.arm(), y) {
						w.suspend("validating");
						let e = await y;
						if (d) return;
						if (e) throw new c("pipeline-validation", `[useWebGPUCanvas] pipeline failed validation (${e.message})`);
						w.resume("validating");
					}
				} catch (e) {
					throw h = e, S(), e instanceof c || r.onInitError?.(e), e;
				} finally {
					p = null;
				}
			})(), p;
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
function g(e, t) {
	let r;
	return r = s(e, {
		mode: t.mode,
		respectReducedMotion: t.respectReducedMotion,
		contextAttrs: t.contextAttrs,
		dprPolicy: t.dprPolicy,
		composeIntersectionPark: t.composeIntersectionPark,
		intersectionRootMargin: t.intersectionRootMargin,
		revealBloom: t.revealBloom,
		onContextStateChange: (e) => {
			t.onStatus?.(e === "lost" ? n("webgl2") : {
				phase: "ready",
				engine: "webgl2",
				adapter: a(r.gl)
			});
		},
		setup: t.setupGL,
		onContextError: (e) => {
			t.onStatus?.(i("webgl2", "WebGL 2 context", e)), t.onInitError?.(e);
		}
	}), r;
}
function _(e, t) {
	let r = f() && t.setupWGPU != null, o = null, s = null, l = r ? "webgpu" : "webgl2", u = !1, d = /* @__PURE__ */ new Set(), p = (e) => t.onStatus?.(e), m = (e, t, r) => p(e === "lost" ? n(t) : {
		phase: "ready",
		engine: t,
		adapter: r()
	});
	p(n(l)), r ? o = h(e, {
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
			m(e, "webgpu", () => o?.adapterClass ?? "Hardware adapter");
		},
		onInitError: (e) => {
			p(i("webgpu", o?.adapterClass ?? "Hardware adapter", e)), t.onInitError?.(e);
		}
	}) : s = g(e, t);
	async function _(r) {
		o?.dispose(), o = null, l = "webgl2", p(n("webgl2")), t.onBackendFallback?.({
			from: "webgpu",
			to: "webgl2",
			error: r
		});
		try {
			if (await t.prepare?.("webgl2"), u) return;
			s = g(e, t);
			for (let e of d) s.suspend(e);
			s.arm(), p({
				phase: "ready",
				engine: "webgl2",
				adapter: a(s.gl)
			});
		} catch (e) {
			throw s = null, p(i("webgl2", "WebGL 2 context", e)), t.onInitError?.(e), e;
		}
	}
	async function v() {
		if (!u) {
			if (y(), o) try {
				if (await t.prepare?.("webgpu"), u || !o) return;
				await o.armAsync(), p({
					phase: "ready",
					engine: "webgpu",
					adapter: o.adapterClass
				});
				return;
			} catch (e) {
				if (u) return;
				if (e instanceof c && e.kind !== "pipeline-validation") {
					await _(e);
					return;
				}
				throw p(i("webgpu", o.adapterClass, e)), e;
			}
			try {
				if (await t.prepare?.("webgl2"), u) return;
				s?.arm(), p({
					phase: "ready",
					engine: "webgl2",
					adapter: a(s?.gl ?? null)
				});
			} catch (e) {
				throw p(i("webgl2", "WebGL 2 context", e)), t.onInitError?.(e), e;
			}
		}
	}
	function y() {
		u || (o?.presize(), s?.presize());
	}
	function b() {
		u || (y(), o?.arm(), s?.arm());
	}
	return {
		get backend() {
			return l;
		},
		armAsync: v,
		arm: b,
		presize: y,
		suspend: (e = "manual") => {
			d.add(e), o?.suspend(e), s?.suspend(e);
		},
		resume: (e = "manual") => {
			d.delete(e), o?.resume(e), s?.resume(e);
		},
		wake: () => {
			o?.wake(), s?.wake();
		},
		renderAt: (e) => {
			o?.renderAt(e), s?.renderAt(e);
		},
		dispose: () => {
			u = !0, o?.dispose(), s?.dispose(), o = null, s = null;
		},
		get reducedMotion() {
			return (o ?? s)?.reducedMotion ?? !1;
		}
	};
}
//#endregion
export { o as n, _ as t };
