import { n as e } from "./createContext-BhkE9mLH.js";
import { n as t } from "./constants-GpmcAEa5.js";
import { computed as n, defineComponent as r, inject as i, onScopeDispose as a, provide as o, ref as s, toValue as c, watch as l } from "vue";
//#region src/components/dock/composables/dockContext.ts
var u = e(t, "[glass-ui:dock] useDockContext() called outside <GlassDock>; use useOptionalDockContext() if the primitive may render outside a dock."), { KEY: d } = u;
function f(e) {
	u.provide(e);
}
var p = u.use, m = u.useOptional, h = Symbol("glass-dock-face"), g = r({
	name: "DockFace",
	props: { collapsed: {
		type: Boolean,
		default: !1
	} },
	setup(e, { slots: t }) {
		return o(h, e.collapsed ? "collapsed" : "expanded"), () => t.default?.();
	}
});
function _() {
	return i(h, null);
}
//#endregion
//#region src/components/_shared/overlay/participation.ts
function v(e, t) {
	let n = s(!1);
	function r() {
		n.value || (n.value = !0, e()?.keepOpen(t));
	}
	function i() {
		n.value && (n.value = !1, e()?.release(t));
	}
	return a(i), {
		isHeld: n,
		acquire: r,
		release: i
	};
}
function y(e) {
	let t = m(), r = v(() => t, e?.kind), i = t ? _() : null, a = i === "expanded", o = e?.close;
	t && i && o && l(t.expanded, (e, t) => {
		(i === "expanded" ? t && !e : !t && e) && o();
	});
	let s = n(() => t?.id ? {
		"data-glass-dock-portal": "",
		"data-glass-dock-owner": t.id,
		...a ? { "data-glass-dock-face": "" } : {}
	} : {});
	return e?.hold !== void 0 && l(() => c(e.hold), (e) => e ? r.acquire() : r.release(), { immediate: !0 }), {
		portalAttrs: s,
		isHeld: r.isHeld,
		hold: r.acquire,
		release: r.release
	};
}
//#endregion
export { f as a, g as i, v as n, p as o, d as r, m as s, y as t };
