import { n as e, t } from "./useReducedMotion-vCXA_vyM.js";
import { computed as n, toValue as r } from "vue";
//#region src/components/_shared/useMotionAxis.ts
function i(e, n = t()) {
	let r = e ?? "full";
	return r === "off" ? "off" : n ? "reduced" : r;
}
function a(t = void 0) {
	let a = e(), o = n(() => i(r(t), a.value));
	return {
		resolved: o,
		armed: n(() => o.value === "full"),
		dataMotion: n(() => o.value === "full" ? void 0 : o.value),
		hostStyle: n(() => o.value === "off" ? { "--motion-weight": "0" } : void 0),
		prefersReducedMotion: a
	};
}
//#endregion
export { a as t };
