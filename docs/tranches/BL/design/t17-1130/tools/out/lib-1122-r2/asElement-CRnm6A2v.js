//#region src/composables/motion/core/asElement.ts
function e(e) {
	if (!e) return null;
	if (e instanceof HTMLElement) return e;
	let t = e.$el;
	return t instanceof HTMLElement ? t : null;
}
//#endregion
export { e as t };
