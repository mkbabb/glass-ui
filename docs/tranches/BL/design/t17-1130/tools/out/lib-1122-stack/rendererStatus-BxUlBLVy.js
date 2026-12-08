//#region src/composables/glass/webgpu/rendererStatus.ts
var e = (e) => ({
	phase: "initializing",
	engine: e,
	adapter: e === "webgpu" ? "Acquiring adapter" : "Acquiring context"
}), t = () => ({
	phase: "ready",
	engine: "canvas2d",
	adapter: "CPU raster"
}), n = () => ({
	phase: "ready",
	engine: "css",
	adapter: "Static paint"
});
function r(e) {
	return e && [
		e.vendor,
		e.architecture,
		e.description
	].filter((e) => !!e?.trim()).filter((e, t, n) => n.indexOf(e) === t).join(" · ") || "Hardware adapter";
}
function i(e) {
	if (!e) return "WebGL 2 context";
	try {
		let t = e.getExtension("WEBGL_debug_renderer_info"), n = t ? e.getParameter(t.UNMASKED_RENDERER_WEBGL) : e.getParameter(e.RENDERER);
		return String(n || "WebGL 2 context");
	} catch {
		return "WebGL 2 context";
	}
}
function a(e, t, n) {
	return {
		phase: "error",
		engine: e,
		adapter: t,
		error: n instanceof Error ? n.message : String(n)
	};
}
//#endregion
export { e as a, r as i, n, a as o, i as r, t };
