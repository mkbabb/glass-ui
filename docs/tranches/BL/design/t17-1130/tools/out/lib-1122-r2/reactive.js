import { t as e } from "./useTimer-C3yfti4C.js";
import { getCurrentScope as t, onScopeDispose as n, readonly as r, ref as i } from "vue";
//#region src/composables/reactive/useInterval.ts
function a(e, a = 0, o = {}) {
	let s = i(!1), c = a, l = null, u = () => {
		l !== null && (clearInterval(l), l = null, s.value = !1);
	}, d = (t = c) => {
		c = t, u(), s.value = !0, l = setInterval(e, c);
	};
	return t() && n(u), o.immediate !== !1 && d(a), {
		isActive: r(s),
		start: d,
		restart: d,
		stop: u,
		clear: u
	};
}
//#endregion
export { a as useInterval, e as useTimer };
