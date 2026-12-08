import { inject as e, provide as t } from "vue";
//#region src/composables/context/createContext.ts
function n(n, r) {
	let i = Symbol(n);
	return {
		KEY: i,
		provide: (e) => t(i, e),
		use: () => {
			let t = e(i);
			if (!t) throw Error(r);
			return t;
		},
		useOptional: () => e(i, null)
	};
}
function r(n) {
	let r = Symbol(n);
	return {
		KEY: r,
		provide: (e) => t(r, e),
		use: () => e(r, null)
	};
}
//#endregion
export { n, r as t };
