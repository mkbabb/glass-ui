//#region src/composables/motion/core/motionTempo.ts
var e = null, t = null;
function n() {
	e = null;
}
function r() {
	t || typeof MutationObserver > "u" || (t = new MutationObserver(n), t.observe(document.documentElement, { attributes: !0 }));
}
function i(e) {
	let t = getComputedStyle(e).getPropertyValue("--motion-tempo").trim(), n = Number.parseFloat(t);
	return Number.isFinite(n) && n > 0 ? n : 1;
}
function a(a) {
	return typeof window > "u" || typeof getComputedStyle != "function" ? 1 : a ? i(a) : (t?.takeRecords().length && n(), e === null && (r(), e = i(document.documentElement), queueMicrotask(n)), e);
}
//#endregion
export { a as t };
