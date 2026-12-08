import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./resolve-DdrNvBby.js";
//#region src/components/_shared/overlay/content.ts
var n = {
	hint: "tooltip",
	menu: "menu",
	panel: "overlay"
}, r = {
	hint: "z-tooltip",
	menu: "z-popover",
	panel: "z-popover"
};
function i(i) {
	return {
		class: e(t("floating"), "glass-overlay-plate glass-reveal", r[i.role], i.class),
		"data-slot": i.slot,
		"data-reveal": n[i.role],
		...i.dock
	};
}
//#endregion
export { i as t };
