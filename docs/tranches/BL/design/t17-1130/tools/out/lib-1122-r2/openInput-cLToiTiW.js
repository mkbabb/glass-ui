import { inject as e, provide as t, ref as n } from "vue";
//#region src/components/select/openInput.ts
var r = Symbol("select-open-input");
function i() {
	let e = n("keyboard"), i = {
		input: e,
		mark: (t) => {
			e.value = t;
		}
	};
	return t(r, i), i;
}
function a() {
	return e(r, null);
}
//#endregion
export { i as n, a as t };
