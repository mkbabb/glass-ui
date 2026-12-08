import { suspendShortcuts as e } from "./keyboard.js";
import { onScopeDispose as t, watch as n } from "vue";
//#region src/components/_shared/overlay/shortcuts.ts
function r(r) {
	let i = null, a = () => {
		i?.(), i = null;
	};
	n(r, (t) => {
		t ? typeof window < "u" && (i ??= e()) : a();
	}, { immediate: !0 }), t(a);
}
//#endregion
export { r as t };
