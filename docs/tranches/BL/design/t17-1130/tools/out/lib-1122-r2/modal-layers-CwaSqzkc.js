import { computed as e, onScopeDispose as t, shallowReactive as n, watch as r } from "vue";
//#region src/components/_shared/overlay/modal-layers.ts
var i = n([]);
function a(n) {
	if (typeof document > "u") return {
		index: e(() => 0),
		covered: e(() => !1)
	};
	let a = {}, o = () => {
		let e = i.indexOf(a);
		e !== -1 && i.splice(e, 1);
	};
	return r(n, (e) => {
		e ? i.includes(a) || i.push(a) : o();
	}, {
		immediate: !0,
		flush: "sync"
	}), t(o), {
		index: e(() => Math.max(0, i.indexOf(a))),
		covered: e(() => {
			let e = i.indexOf(a);
			return e !== -1 && e < i.length - 1;
		})
	};
}
function o(e) {
	return `calc(var(--z-overlay) + ${2 * e})`;
}
function s(e) {
	return `calc(var(--z-overlay) + ${2 * e + 1})`;
}
//#endregion
export { o as n, a as r, s as t };
