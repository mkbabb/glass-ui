import { createElementBlock as e, createElementVNode as t, defineComponent as n, openBlock as r } from "vue";
//#region src/components/_shared/disclosure/DisclosureChevron.vue?vue&type=script&setup=true&lang.ts
var i = ["data-turned"], a = /* @__PURE__ */ n({
	__name: "DisclosureChevron",
	props: { open: { type: Boolean } },
	setup(n) {
		return (a, o) => (r(), e("svg", {
			xmlns: "http://www.w3.org/2000/svg",
			width: "24",
			height: "24",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "2",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"aria-hidden": "true",
			"data-slot": "disclosure-chevron",
			"data-turned": n.open || void 0
		}, [...o[0] ||= [t("path", {
			d: "m6 9 6 6 6-6",
			"data-face": "rest"
		}, null, -1), t("path", {
			d: "m6 9 6 6 6-6",
			transform: "rotate(180 12 12)",
			opacity: "0",
			"data-face": "turned"
		}, null, -1)]], 8, i));
	}
});
//#endregion
export { a as t };
