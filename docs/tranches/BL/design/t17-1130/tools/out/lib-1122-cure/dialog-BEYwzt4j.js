import { t as e } from "./class-names-Cgi7eT1S.js";
import { createBlock as t, createElementBlock as n, defineComponent as r, normalizeClass as i, openBlock as a, renderSlot as o, unref as s, withCtx as c } from "vue";
import { DialogClose as l, DialogDescription as u, DialogTitle as d, DialogTrigger as f } from "reka-ui";
//#endregion
//#region src/components/dialog/DialogHeader.vue
var p = /* @__PURE__ */ r({
	__name: "DialogHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let r = t;
		return (t, c) => (a(), n("div", {
			"data-slot": "dialog-header",
			class: i(s(e)(r.class))
		}, [o(t.$slots, "default")], 2));
	}
}), m = /* @__PURE__ */ r({
	__name: "DialogTitle",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n;
		return (n, l) => (a(), t(s(d), {
			"data-slot": "dialog-title",
			class: i(s(e)(r.class))
		}, {
			default: c(() => [o(n.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), h = /* @__PURE__ */ r({
	__name: "DialogDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		let r = n;
		return (n, l) => (a(), t(s(u), {
			"data-slot": "dialog-description",
			class: i(s(e)(r.class))
		}, {
			default: c(() => [o(n.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), g = /* @__PURE__ */ r({
	__name: "DialogFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(t) {
		let r = t;
		return (t, c) => (a(), n("div", {
			"data-slot": "dialog-footer",
			class: i(s(e)(r.class))
		}, [o(t.$slots, "default")], 2));
	}
});
//#endregion
export { m as a, h as i, f as n, p as o, g as r, l as t };
