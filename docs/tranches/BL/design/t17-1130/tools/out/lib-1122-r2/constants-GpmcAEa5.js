import { n as e } from "./springPresets-Cbe0Voqg.js";
//#region src/components/dock/constants.ts
var t = {
	response: e("dock").response,
	dampingFraction: e("dock").dampingFraction
}, n = "[data-dismissable-layer]:not([data-state=\"closed\"])", r = "glass-ui:dock-context", i = "glass-ui:dock-layer-group", a = 6e3;
function o(e) {
	return Math.min(a, Math.max(400, e / 2));
}
var s = "data-glass-dock-seat", c = [
	"style",
	"data-run-fits",
	"data-run"
];
function l(e) {
	let t = e.style;
	return [
		e.hasAttribute("data-run-fits"),
		e.getAttribute("data-run"),
		...[
			"--dock-run-room-block",
			"--_dock-run-port",
			"--_dock-run-beside"
		].map((e) => t.getPropertyValue(e))
	].join(" ");
}
//#endregion
export { s as a, o as c, c as i, l, r as n, t as o, i as r, n as s, a as t };
