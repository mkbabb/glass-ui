//#region src/composables/motion/core/ownAnimation.ts
var e = /* @__PURE__ */ new WeakSet();
function t(t) {
	return t && e.add(t), t;
}
function n(t) {
	return e.has(t);
}
//#endregion
export { t as n, n as t };
