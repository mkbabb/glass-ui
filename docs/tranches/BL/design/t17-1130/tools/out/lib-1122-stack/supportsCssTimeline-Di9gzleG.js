//#region src/composables/motion/scroll/supportsCssTimeline.ts
function e(e, t) {
	return typeof CSS > "u" || typeof CSS.supports != "function" ? !1 : CSS.supports("animation-timeline", e) && !CSS.supports("animation-timeline", t);
}
var t;
function n() {
	return t ??= e("scroll()", "gl-not-a-real-timeline"), t;
}
function r() {
	return e("view()", "gl-not-a-real-timeline");
}
//#endregion
export { r as n, n as t };
