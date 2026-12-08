import { n as e } from "./ownAnimation-BgLR5tO-.js";
import { Fragment as t, computed as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, defineComponent as o, normalizeStyle as s, onMounted as c, openBlock as l, ref as u, renderList as d, watch as f } from "vue";
//#region src/components/scroll-progress-rim/ScrollProgressRim.vue?vue&type=script&setup=true&lang.ts
var p = [
	"data-orientation",
	"data-edge",
	"aria-valuenow",
	"aria-valuemax"
], m = {
	key: 1,
	class: "scroll-progress-rim__track track-ground",
	"aria-hidden": "true"
}, h = ["data-orientation"], g = ["data-consumed"], _ = -Infinity, v = !1;
function y() {
	if (v) return;
	v = !0;
	let e = () => {
		_ = performance.now();
	};
	for (let t of ["wheel", "touchmove"]) addEventListener(t, e, {
		capture: !0,
		passive: !0
	});
}
var b = 0, x = 0;
function S() {
	b++, --x > 0 && requestAnimationFrame(S);
}
function C() {
	return x <= 0 && typeof requestAnimationFrame == "function" && requestAnimationFrame(S), x = 3, b;
}
//#endregion
//#region src/components/scroll-progress-rim/ScrollProgressRim.vue
var w = /* @__PURE__ */ o({
	name: "ScrollProgressRim",
	__name: "ScrollProgressRim",
	props: {
		value: {},
		max: { default: 1 },
		segments: {},
		orientation: { default: "horizontal" },
		stops: {},
		edge: { default: "inset" }
	},
	setup(o) {
		let v = [
			"var(--rainbow-red)",
			"var(--rainbow-orange)",
			"var(--rainbow-yellow)",
			"var(--rainbow-green)",
			"var(--rainbow-blue)",
			"var(--rainbow-indigo)",
			"var(--rainbow-violet)"
		], b = o, x = (e, t, n) => Number.isNaN(e) ? t : Math.min(n, Math.max(t, e)), S = n(() => Number.isFinite(b.max) && b.max > 0 ? b.max : 1), w = n(() => x(b.value, 0, S.value)), T = n(() => w.value / S.value), E = n(() => b.stops?.length ? b.stops : v), D = n(() => {
			let e = b.orientation === "vertical" ? "to top" : "to right", t = E.value;
			return t.length === 1 ? `linear-gradient(${e}, ${t[0]}, ${t[0]})` : `linear-gradient(${e}, ${t.map((e, n) => `${e} ${(n / (t.length - 1) * 100).toFixed(2)}%`).join(", ")})`;
		}), O = n(() => {
			let e = b.segments;
			return !e?.length || b.edge === "border" ? [] : e.map((t, n) => {
				let r = (n + .5) / e.length;
				return {
					position: r,
					consumed: r <= T.value
				};
			});
		}), k = n(() => `${(T.value * 100).toFixed(3)}%`), A = u(null), j = {
			frame: -Infinity,
			step: 0,
			glide: null
		};
		c(y);
		function M(t) {
			let n = A.value;
			if (!n || typeof n.animate != "function") return null;
			let r = getComputedStyle(n), i = r.getPropertyValue("--_scroll-progress-rim-glide").trim(), a = Number.parseFloat(i) * (i.endsWith("ms") ? 1 : 1e3);
			if (!(a > 0)) return null;
			let o = r.getPropertyValue("--_scroll-progress-rim-ease").trim();
			for (let r of [o || "ease-out", "ease-out"]) try {
				return e(n.animate({ "--_scroll-progress-rim-lag": [`${t * 100}`, "0"] }, {
					duration: a,
					easing: r,
					composite: "add",
					fill: "backwards"
				}));
			} catch {}
			return null;
		}
		f(T, (e, t) => {
			let n = e - t, r = C(), i = r - j.frame === 1 && n * j.step > 0;
			i && j.glide && 4 * Math.abs(n) >= Math.abs(j.step) && j.glide.cancel(), j = {
				frame: r,
				step: n,
				glide: i || performance.now() - _ < 100 || Math.abs(n) <= .02 ? null : M(t - e)
			};
		}, { flush: "sync" });
		let N = n(() => b.edge === "border" ? {} : {
			"--scroll-progress-rim-fill": k.value,
			"--scroll-progress-rim-spectrum": D.value
		}), P = n(() => ({
			"--scroll-progress-rim-fill": k.value,
			...b.stops?.length ? { "--scroll-progress-rim-ink": b.stops[0] } : {}
		}));
		return (e, n) => (l(), i("div", {
			ref_key: "rim",
			ref: A,
			class: "scroll-progress-rim",
			"data-orientation": o.orientation,
			"data-edge": o.edge,
			style: s(N.value),
			role: "progressbar",
			"aria-label": "Scroll progress",
			"aria-valuemin": "0",
			"aria-valuenow": w.value,
			"aria-valuemax": S.value
		}, [o.edge === "border" ? (l(), i("span", {
			key: 0,
			class: "scroll-progress-rim__stroke",
			"aria-hidden": "true",
			style: s(P.value)
		}, null, 4)) : (l(), i("span", m, [n[0] ||= a("span", { class: "scroll-progress-rim__fill" }, null, -1), O.value.length ? (l(), i("span", {
			key: 0,
			class: "glass-value-marks",
			"data-orientation": o.orientation === "vertical" ? "vertical" : void 0
		}, [(l(!0), i(t, null, d(O.value, (e, t) => (l(), i("span", {
			key: t,
			class: "glass-value-mark",
			"data-consumed": e.consumed || void 0,
			style: s({ "--value-mark-position": `${(e.position * 100).toFixed(3)}%` })
		}, null, 12, g))), 128))], 8, h)) : r("", !0)]))], 12, p));
	}
});
//#endregion
export { w as ScrollProgressRim };
