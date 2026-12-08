//#region src/components/_shared/focus.ts
var e = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"summary",
	"[contenteditable=\"true\"]",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(", ");
function t() {
	let e = globalThis.document?.activeElement ?? null;
	for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
	return e;
}
//#endregion
export { t as n, e as t };
