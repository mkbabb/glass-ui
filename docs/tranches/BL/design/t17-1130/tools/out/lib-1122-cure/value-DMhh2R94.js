import { oklch as e } from "@mkbabb/value.js/color";
import { parseCssColor as t } from "@mkbabb/value.js/css";
//#region src/composables/color/value.ts
var n = class extends Error {
	operation;
	details;
	constructor(e, t) {
		let n = "code" in t ? t.code : t.map((e) => e.code).join(", ");
		super(`${e}: ${n}`), this.operation = e, this.details = t, this.name = "GlassColorError";
	}
};
function r(e, t) {
	if (!t.ok) throw new n(e, t.error);
	return t.value;
}
function i(e, r) {
	let i = t(e);
	if (!i.ok) throw new n(r, i.diagnostics);
	if (i.value.alpha !== 1) throw new n(r, {
		code: "color_non_opaque",
		alpha: i.value.alpha
	});
	return i.value;
}
function a(t) {
	return r("oklch", e(t.L, t.C, t.h));
}
function o(e, t) {
	if (typeof e != "number") throw new n(t, { code: "color_missing_channel" });
	return e;
}
//#endregion
export { i, o as n, a as r, r as t };
