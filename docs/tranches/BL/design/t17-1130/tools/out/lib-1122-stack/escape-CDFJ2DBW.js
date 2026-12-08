import { watch as e } from "vue";
//#region src/components/_shared/overlay/escape.ts
var t = "[data-dismissable-layer]", n = "[data-state=\"closed\"]", r = `${t}:not(${n})`;
function i(e) {
	for (let t of document.querySelectorAll(r)) if (!(t === e || t.contains(e)) && e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) return !0;
	return !1;
}
function a(r) {
	let a = null, o = (e) => {
		if (e.key !== "Escape" || e.defaultPrevented || !r.open()) return;
		let o = r.element();
		if (!(o instanceof Element)) return;
		let s = o.matches(t) ? o : o.querySelector(t) ?? o.closest(t) ?? o;
		!s.isConnected || s.matches(n) || i(s) || (a = e, r.emit(e), !e.defaultPrevented && (e.preventDefault(), r.close()));
	};
	return e(r.open, (e, t, n) => {
		!e || typeof document > "u" || (document.addEventListener("keydown", o), n(() => document.removeEventListener("keydown", o)));
	}, { immediate: !0 }), (e) => {
		e !== a && r.emit(e);
	};
}
//#endregion
export { a as t };
