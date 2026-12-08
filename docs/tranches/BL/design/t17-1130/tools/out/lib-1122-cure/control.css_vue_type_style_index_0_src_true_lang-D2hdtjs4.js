import "./control.css";
import { computed as e } from "vue";
//#region src/components/_shared/field/control.ts
function t(e) {
	return e === !0 || e === "true" || e === "grammar" || e === "spelling";
}
function n(e, t, n) {
	return e ? "disabled" : t ? "readonly" : n ? "invalid" : "default";
}
function r(r, i) {
	let a = e(() => r.invalid ? "true" : i["aria-invalid"]), o = e(() => n(!!r.disabled, !!r.readonly, t(a.value)));
	return {
		ariaInvalid: a,
		forwardedAttrs: e(() => {
			let { "aria-invalid": e, ...t } = i;
			return t;
		}),
		state: o
	};
}
//#endregion
export { r as n, t };
