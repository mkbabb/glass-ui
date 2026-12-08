//#region src/composables/motion/core/useViewTransition.ts
function e() {
	return typeof document < "u" && typeof document.startViewTransition == "function";
}
function t() {
	return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function n() {
	return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("selector(:active-view-transition-type(glass))");
}
function r(e) {
	return {
		finished: (async () => e())().then(() => void 0, () => void 0),
		transitioned: !1
	};
}
function i(e, i) {
	let a = typeof document > "u" ? void 0 : document;
	if (!a || typeof a.startViewTransition != "function" || t()) return r(e);
	let o;
	try {
		o = i?.types?.length && n() ? a.startViewTransition({
			update: e,
			types: i.types
		}) : a.startViewTransition(e);
	} catch {
		return r(e);
	}
	return o.ready?.catch(() => {}), {
		finished: o.finished.then(() => void 0, () => void 0),
		transitioned: !0
	};
}
//#endregion
//#region src/composables/motion/reveal/vReveal.ts
function a(e, t) {
	e.setAttribute("data-reveal", t.arg === "fade" ? "fade" : ""), e.style.setProperty("--d", String(t.value ?? 0));
}
var o = {
	mounted: a,
	updated: a
};
//#endregion
export { i as n, e as r, o as t };
