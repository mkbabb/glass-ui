import { getCurrentScope as e, onScopeDispose as t, readonly as n, ref as r } from "vue";
//#region src/composables/reactive/useTimer.ts
function i(i, a = 0, o = {}) {
	let s = r(!1), c = a, l = null, u = () => {
		l !== null && (clearTimeout(l), l = null, s.value = !1);
	}, d = (e = c) => {
		c = e, u(), s.value = !0, l = setTimeout(() => {
			l = null, s.value = !1, i();
		}, c);
	};
	return e() && t(u), o.immediate !== !1 && d(a), {
		isActive: n(s),
		start: d,
		restart: d,
		stop: u,
		clear: u
	};
}
//#endregion
export { i as t };
