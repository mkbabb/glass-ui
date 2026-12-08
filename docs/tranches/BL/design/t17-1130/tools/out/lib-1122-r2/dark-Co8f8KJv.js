import { computed as e, nextTick as t, ref as n, watch as r } from "vue";
import { createGlobalState as i, useColorMode as a, useToggle as o } from "@vueuse/core";
//#region src/composables/dark/useGlobalDark.ts
var s, c, l = 0;
function u() {
	if (typeof document > "u" || typeof requestAnimationFrame != "function") return;
	let e = document.documentElement;
	e.setAttribute("data-glass-scheme-flip", ""), cancelAnimationFrame(l), l = requestAnimationFrame(() => {
		l = requestAnimationFrame(() => {
			e.removeAttribute("data-glass-scheme-flip");
		});
	});
}
var d = i(() => {
	let t = a({
		initialValue: s,
		storageKey: c,
		disableTransition: !1,
		modes: {
			dark: "dark",
			light: ""
		},
		onChanged: (e, t) => {
			u(), t(e);
		}
	}), i = s !== void 0, l = e({
		get: () => t.state.value === "dark",
		set: (e) => {
			let n = e ? "dark" : "light";
			t.value = !i && t.system.value === n ? "auto" : n;
		}
	}), d = o(l), f = n(!1);
	function p() {
		f.value && document.documentElement.classList.add("no-transition"), d(), f.value && requestAnimationFrame(() => {
			document.documentElement.classList.remove("no-transition");
		});
	}
	function m(e) {
		f.value = e;
	}
	let h = /* @__PURE__ */ new Set(), g = !1, _ = !1;
	function v(e) {
		if (h.size === 0 || (_ = e, g)) return;
		g = !0;
		let t = () => {
			g = !1;
			let e = _;
			for (let t of [...h]) t(e);
		};
		typeof requestAnimationFrame == "function" ? requestAnimationFrame(t) : setTimeout(t, 0);
	}
	function y(e) {
		return h.add(e), () => {
			h.delete(e);
		};
	}
	return r(l, (e) => {
		document.documentElement.style.colorScheme = e ? "dark" : "light";
	}, { immediate: !0 }), r(l, (e) => {
		v(e);
	}), {
		isDark: l,
		toggleDark: p,
		disableTransitions: f,
		setDisableTransitions: m,
		onFlipSettled: y
	};
});
function f(e) {
	if (e?.storageKey !== void 0) {
		if (c === void 0) c = e.storageKey;
		else if (c !== e.storageKey) throw Error(`[glass-ui] useGlobalDark({ storageKey: "${e.storageKey}" }) conflicts: the singleton was already constructed with storageKey "${c}". The key is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`);
	}
	if (e?.initialValue !== void 0) {
		if (s === void 0) s = e.initialValue;
		else if (s !== e.initialValue) throw Error(`[glass-ui] useGlobalDark({ initialValue: "${e.initialValue}" }) conflicts: the singleton was already constructed with initialValue "${s}". The seed is ONE-SHOT — set it on the FIRST useGlobalDark() call only.`);
	}
	return d();
}
//#endregion
//#region src/composables/dark/installDarkModeSync.ts
function p(e) {
	let { isDark: n } = f();
	r(n, () => {
		t(() => {
			requestAnimationFrame(e);
		});
	});
}
//#endregion
//#region src/composables/dark/darkModeSyncScript.ts
var m = "vueuse-color-scheme", h = "dark";
function g(e = {}) {
	let t = e.storageKey ?? "vueuse-color-scheme", n = e.defaultDark ?? "os", r = (e) => e === "os" ? "window.matchMedia&&window.matchMedia(\"(prefers-color-scheme: dark)\").matches" : String(e), i = typeof n == "object" ? `(m==null&&${r(n.absent)})||(m==="auto"&&${r(n.auto)})` : `(m==null||m==="auto")&&${r(n)}`, a = e.queryOverride ? "var q=new URLSearchParams(location.search);if(q.has(\"dark\")){d=true;}else if(q.has(\"light\")){d=false;}" : "", o = e.normalize ? `localStorage.setItem(${JSON.stringify(t)},d?"dark":"light");` : "";
	return `(function(){try{try{var m=localStorage.getItem(${JSON.stringify(t)})}catch(_){}var d=m==="${h}"||(${i});${a}var e=document.documentElement;e.classList.toggle("${h}",d);e.style.colorScheme=d?"dark":"light";${o}}catch(_){}})();`;
}
//#endregion
export { f as i, g as n, p as r, m as t };
