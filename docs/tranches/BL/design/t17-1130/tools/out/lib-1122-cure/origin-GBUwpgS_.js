//#region src/components/_shared/overlay/origin.ts
function e(e) {
	if (!e) return null;
	let t = e instanceof Element ? e.isConnected ? e.getBoundingClientRect() : null : e;
	return t && t.width >= 1 && t.height >= 1 ? t : null;
}
function t(e, t, n) {
	return `translate(${(e.x + e.width / 2 - (t.x + t.width / 2)) * n}px, ${(e.y + e.height / 2 - (t.y + t.height / 2)) * n}px) scale(${1 - n + e.width / t.width * n}, ${1 - n + e.height / t.height * n})`;
}
//#endregion
export { e as n, t };
