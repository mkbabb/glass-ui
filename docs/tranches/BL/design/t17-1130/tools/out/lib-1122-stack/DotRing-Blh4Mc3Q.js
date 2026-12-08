import { Fragment as e, createElementBlock as t, createElementVNode as n, defineComponent as r, normalizeStyle as i, openBlock as a, renderList as o } from "vue";
//#region src/components/_shared/feedback/DotRing.vue?vue&type=script&setup=true&lang.ts
var s = {
	class: "glass-dot-ring",
	"data-slot": "dot-ring",
	"aria-hidden": "true"
}, c = /* @__PURE__ */ r({
	__name: "DotRing",
	setup(r) {
		let c = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		return (r, l) => (a(), t("span", s, [(a(), t(e, null, o(c, (e) => n("span", {
			key: e,
			class: "glass-dot-ring-spoke",
			style: i({ "--dot-ring-k": e })
		}, [...l[0] ||= [n("span", { class: "glass-dot-ring-bead" }, null, -1)]], 4)), 64))]));
	}
});
//#endregion
export { c as t };
