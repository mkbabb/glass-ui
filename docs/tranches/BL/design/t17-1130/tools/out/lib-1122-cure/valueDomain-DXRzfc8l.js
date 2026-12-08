//#region src/components/_shared/field/valueDomain.ts
var e = (e, t) => Number.isFinite(e) && Number.isFinite(t) && t > e;
function t(t, n, r) {
	return e(n, r) ? (Math.min(r, Math.max(n, typeof t == "number" && Number.isFinite(t) ? t : n)) - n) / (r - n) : 0;
}
function n(t, n, r) {
	return !t?.length || !e(n, r) ? [] : [...new Set(t.filter((e) => Number.isFinite(e) && e > n && e < r))].sort((e, t) => e - t).map((e) => ({
		value: e,
		position: (e - n) / (r - n)
	}));
}
//#endregion
export { n, t };
