function e(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function t() {
	let e = typeof window < "u" && window.devicePixelRatio || 1;
	return Math.min(e, 2);
}
function n() {
	let e = typeof window < "u" && window.devicePixelRatio || 1;
	return Math.min(e, 1.5);
}
//#endregion
export { n, t as r, e as t };
