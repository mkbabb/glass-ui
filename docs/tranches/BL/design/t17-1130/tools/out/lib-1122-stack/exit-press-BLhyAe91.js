import { computed as e, onBeforeUnmount as t, onMounted as n } from "vue";
//#region src/components/_shared/overlay/exit-press.ts
function r(r, i) {
	let a = !1, o = () => {
		a = !r();
	};
	return n(() => document.addEventListener("pointerdown", o, !0)), t(() => document.removeEventListener("pointerdown", o, !0)), {
		blockOutside: e(() => r() && i()),
		letThrough: (e) => (a && e.preventDefault(), a)
	};
}
//#endregion
export { r as t };
