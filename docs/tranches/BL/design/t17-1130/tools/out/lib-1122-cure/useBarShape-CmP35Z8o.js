import { onBeforeUnmount as e, shallowRef as t, watch as n } from "vue";
//#region src/components/_shared/shape/useBarShape.ts
var r = 20;
function i(e) {
	let t = getComputedStyle(e), n = e.getBoundingClientRect(), i = parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize) || 16;
	if (n.width > r * i + .5) return !0;
	let a = parseFloat(t.minBlockSize);
	return Number.isFinite(a) && a > 0 && n.height > a + .5;
}
function a(r) {
	let a = t(void 0), o = null, s = (e) => {
		a.value = i(e) ? "bar" : void 0;
	};
	return n(r, (e) => {
		o?.disconnect(), o = null, !(!e || typeof ResizeObserver > "u") && (o = new ResizeObserver(() => s(e)), o.observe(e));
	}, {
		flush: "post",
		immediate: !0
	}), e(() => {
		o?.disconnect(), o = null;
	}), a;
}
//#endregion
export { a as t };
