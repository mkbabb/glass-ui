import { getCurrentInstance as e, onBeforeUnmount as t, useId as n, watch as r } from "vue";
//#region src/components/_shared/overlay/leave-finished.ts
var i = "leave-finished", a = "after-leave";
function o(o) {
	let s = n(), c = e(), l = () => {
		if (typeof document > "u") return null;
		let e = `[data-leave-key="${s}"]`, t = (c?.vnode.el)?.getRootNode?.();
		return (t && t !== document && "querySelector" in t ? t.querySelector(e) : null) ?? document.querySelector(e);
	}, u = null, d = null, f = (e) => {
		let t = e.target;
		!u || !(t instanceof Node) || (t === u || t.contains(u)) && m();
	}, p = (e) => {
		d?.removeEventListener(a, f, !0), d = e, d?.addEventListener(a, f, !0);
	}, m = () => {
		let e = u;
		p(null), e && (u = null, o.emit(), e.dispatchEvent(new CustomEvent(i, {
			bubbles: !0,
			composed: !0,
			detail: { kind: typeof o.kind == "function" ? o.kind() : o.kind }
		})));
	};
	return r(o.open, (e, t) => {
		e ? (u = null, p(null)) : t && (u = l(), p(u?.getRootNode() ?? null));
	}, { flush: "sync" }), t(m), { attrs: { "data-leave-key": s } };
}
//#endregion
export { o as t };
