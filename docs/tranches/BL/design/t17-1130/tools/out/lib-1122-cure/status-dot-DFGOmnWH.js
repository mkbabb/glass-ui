import "./status-dot.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { createElementBlock as n, createElementVNode as r, defineComponent as i, mergeProps as a, openBlock as o, unref as s } from "vue";
//#region src/components/status-dot/StatusDot.vue?vue&type=script&setup=true&lang.ts
var c = [
	"data-state",
	"data-size",
	"data-identity",
	"role",
	"aria-label",
	"aria-hidden"
], l = ["data-state", "data-motion"], u = /*#__PURE__*/ t(/* @__PURE__ */ i({
	name: "StatusDot",
	inheritAttrs: !1,
	__name: "StatusDot",
	props: {
		state: { default: "online" },
		size: { default: "sm" },
		motion: { default: "full" },
		label: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(t) {
		let i = t;
		return (u, d) => (o(), n("span", a(u.$attrs, {
			class: s(e)("status-dot", i.class),
			"data-state": t.state,
			"data-size": t.size,
			"data-identity": t.label ? "labelled" : "decorative",
			role: t.label ? "img" : void 0,
			"aria-label": t.label,
			"aria-hidden": t.label ? void 0 : "true"
		}), [r("span", {
			class: "feedback-mark",
			"data-state": t.state,
			"data-motion": t.motion === "full" && t.state === "active" ? "" : void 0,
			"aria-hidden": "true"
		}, null, 8, l)], 16, c));
	}
}), [["__scopeId", "data-v-b4543870"]]), d = [
	"active",
	"idle",
	"online",
	"success",
	"warning",
	"error",
	"unknown"
];
//#endregion
export { u as n, d as t };
