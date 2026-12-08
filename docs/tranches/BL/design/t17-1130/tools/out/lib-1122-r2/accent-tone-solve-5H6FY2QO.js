import { i as e, t } from "./value-DMhh2R94.js";
import { mixColors as n, safeAccentColor as r } from "@mkbabb/value.js/color";
import { serializeCssColor as i } from "@mkbabb/value.js/css";
//#region src/composables/color/accent-tone-solve.ts
var a = "hsl(30 85% 96%)", o = 4.5, s = .18;
function c(c, l = {}) {
	let u = l.bandStrength ?? s, d = l.inkContrast ?? o, f = l.surface || a, p = e(c, "solveAccentInk:tone");
	return t("solveAccentInk:serialize", i(t("solveAccentInk:contrast", r(p, t("solveAccentInk:band", n(e(f, "solveAccentInk:surface"), p, u, { space: "oklab" })), {
		minimumRatio: d,
		gamut: "srgb"
	}))));
}
//#endregion
export { c as solveAccentInk };
