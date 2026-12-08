import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./useLiquidPress-DimnSaeH.js";
import { i as n } from "./dark-Co8f8KJv.js";
import { computed as r, createElementBlock as i, createStaticVNode as a, defineComponent as o, mergeProps as s, openBlock as c, ref as l, unref as u, useAttrs as d, watchEffect as f } from "vue";
//#region src/components/dark-mode-toggle/DarkModeToggle.vue?vue&type=script&setup=true&lang.ts
var p = ["data-size", "data-press-armed"], m = /* @__PURE__ */ o({
	inheritAttrs: !1,
	__name: "DarkModeToggle",
	props: {
		size: { default: "md" },
		disableTransitions: {
			type: Boolean,
			default: !1
		}
	},
	setup(o) {
		let m = o, h = d(), g = l(null), _ = t({
			el: g,
			squish: !1
		}), { isDark: v, toggleDark: y, setDisableTransitions: b } = n(), x = r(() => {
			let { class: e, type: t, ...n } = h;
			return {
				"aria-label": "Dark mode",
				"aria-pressed": v.value,
				...n
			};
		});
		return f(() => b(m.disableTransitions)), (t, n) => (c(), i("button", s({
			ref_key: "button",
			ref: g,
			type: "button",
			class: u(e)("dark-mode-toggle-button", u(h).class),
			"data-size": m.size,
			"data-press-armed": u(_).armed.value ? "" : void 0,
			style: u(_).pressStyle.value
		}, s(x.value, u(_).handlers), { onClick: n[0] ||= (...e) => u(y) && u(y)(...e) }), [...n[1] ||= [a("<svg viewBox=\"0 0 472.39 472.39\" aria-hidden=\"true\"><g class=\"toggle-sun\" data-allow-motion><path d=\"M403.21,167V69.18H305.38L236.2,0,167,69.18H69.18V167L0,236.2l69.18,69.18v97.83H167l69.18,69.18,69.18-69.18h97.83V305.38l69.18-69.18Zm-167,198.17a129,129,0,1,1,129-129A129,129,0,0,1,236.2,365.19Z\"></path></g><g class=\"toggle-circle\" data-allow-motion><circle cx=\"236.2\" cy=\"236.2\" r=\"90\"></circle></g></svg>", 1)]], 16, p));
	}
});
//#endregion
export { m as DarkModeToggle };
