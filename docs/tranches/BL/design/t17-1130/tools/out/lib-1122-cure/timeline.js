import "./timeline.css";
import { t as e } from "./useSpring-CGxwo3MK.js";
import { n as t } from "./springPresets-Cbe0Voqg.js";
import { t as n } from "./useLiquidPress-DimnSaeH.js";
import { t as r } from "./useLiquidFlex-TJZmRqyY.js";
import { t as i } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { Fragment as a, Transition as o, computed as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createVNode as ee, defineComponent as d, normalizeClass as f, normalizeStyle as p, openBlock as m, ref as h, renderList as g, renderSlot as te, unref as _, watch as v, withCtx as ne } from "vue";
//#region src/components/timeline/geometry.ts
var y = 2, b = 4, x = 13;
function S(e) {
	return Number.isFinite(e) ? e < 0 ? 0 : e > 1 ? 1 : e : 0;
}
function C(e) {
	return typeof e.at == "number" && Number.isFinite(e.at);
}
function w(e) {
	let t = e.length;
	if (t === 0) return [];
	let n = 0, r = e.map((e) => {
		if (!C(e)) return null;
		let t = S(e.at), r = t < n ? n : t;
		return n = r, r;
	}), i = Array(t), a = 0, o = 0;
	for (; a < t;) {
		let e = r[a];
		if (e != null) {
			i[a] = e, o = e, a += 1;
			continue;
		}
		let n = a;
		for (; n < t && (r[n] === null || r[n] === void 0);) n += 1;
		let s = n < t, c = s ? r[n] : 1, l = n - a, u = (c - o) / (l + +!!s);
		for (let e = 0; e < l; e += 1) i[a + e] = o + u * (e + 1);
		o = i[n - 1], a = n;
	}
	return i.map((e, t) => {
		let n = t === 0 ? 0 : i[t - 1];
		return {
			left: n,
			width: e - n,
			at: e
		};
	});
}
function T(e) {
	return typeof e.progress == "number" ? S(e.progress) : e.state === "completed" ? 1 : e.state === "active" ? null : 0;
}
function re(e) {
	let t = w(e), n = 0, r = 0;
	for (let i = 0; i < t.length; i += 1) {
		let a = t[i].width;
		n += a, r += a * (T(e[i]) ?? 0);
	}
	return n > 0 ? r / n : 0;
}
function E(e) {
	return `var(--section-color-${(2 + 4 * e) % 13})`;
}
//#endregion
//#region src/components/timeline/Timeline.vue?vue&type=script&setup=true&lang.ts
var ie = [
	"aria-label",
	"aria-valuenow",
	"aria-valuetext",
	"data-advancing"
], ae = ["data-state", "data-indeterminate"], oe = {
	class: "tl__marks",
	role: "list"
}, se = [
	"data-state",
	"data-crossing",
	"aria-label",
	"aria-current",
	"tabindex",
	"onClick",
	"onKeydown",
	"onFocus",
	"onBlur",
	"onPointerenter",
	"onPointerleave",
	"onPointerdown"
], ce = {
	key: 0,
	class: "tl__check",
	viewBox: "0 0 24 24",
	fill: "none",
	"aria-hidden": "true"
}, D = 1.08, O = /*#__PURE__*/ i(/* @__PURE__ */ d({
	__name: "Timeline",
	props: {
		segments: {},
		current: {},
		label: {}
	},
	emits: ["select", "hover"],
	setup(i, { expose: d, emit: y }) {
		let b = i, x = y, S = s(() => b.segments ?? []), C = s(() => w(S.value)), O = s(() => re(S.value)), k = t("dock"), A = h();
		function le() {
			let e = A.value;
			if (!e) return D;
			let t = getComputedStyle(e).getPropertyValue("--scale-hover").trim();
			return Number(t) || D;
		}
		let j = r({
			from: 0,
			to: 1,
			axis: "width",
			squishLaw: "tanh",
			maxStretch: () => le()
		}), M = h(null), N = 0, P = s(() => C.value.reduce((e, t) => e + t.width, 0)), F = e(O, {
			response: k.response,
			dampingFraction: k.dampingFraction,
			onValue: (e) => {
				j.drive(e);
				let t = e * P.value;
				for (let e = 0; e < C.value.length; e += 1) {
					let n = C.value[e].at;
					N < n && t >= n && (M.value = e);
				}
				N = t;
			}
		});
		v([F.value, F.isSettled], ([, e]) => {
			e && (j.squish(0), M.value = null);
		}, { immediate: !0 });
		let ue = s(() => !F.isSettled.value), I = [], de = s(() => {
			let e = F.value.value * P.value, t = S.value.map((e) => T(e) ?? 0), n = Math.abs(F.value.value - O.value) < 1e-4;
			return n && (I = t), C.value.map((r, i) => {
				let a = n ? t[i] ?? 0 : Math.max(t[i] ?? 0, I[i] ?? 0), o = r.width * a, s = e <= 0 ? 0 : Math.min(e, o);
				return e -= s, r.width > 0 ? s / r.width : 0;
			});
		});
		function L(e) {
			return e.state ?? "pending";
		}
		function R(e) {
			return L(e) === "active" && T(e) === null;
		}
		function z(e, t) {
			return e.accent ?? E(t);
		}
		let fe = s(() => C.value.map((e, t) => {
			let n = S.value[t];
			return {
				"--tl-l": String(e.left),
				"--tl-w": String(e.width),
				"--tl-f": String(de.value[t] ?? 0),
				"--tl-accent": z(n, t)
			};
		})), B = s(() => {
			let e = `${Math.round(O.value * 100)}%`, t = S.value.find((e) => R(e));
			return t ? `${e} — ${t.label} underway` : e;
		}), V = h(0), H = h([]);
		v(() => [b.current, S.value.length], () => {
			let e = S.value.findIndex((e) => e.key === b.current);
			V.value = e >= 0 ? e : Math.min(V.value, Math.max(0, S.value.length - 1));
		}, { immediate: !0 });
		function U(e) {
			let t = Math.max(0, Math.min(S.value.length - 1, e));
			V.value = t, H.value[t]?.focus();
		}
		function pe(e, t) {
			if (e.key === "ArrowRight" || e.key === "ArrowDown") U(t + 1);
			else if (e.key === "ArrowLeft" || e.key === "ArrowUp") U(t - 1);
			else if (e.key === "Home") U(0);
			else if (e.key === "End") U(S.value.length - 1);
			else return;
			e.preventDefault();
		}
		function W(e) {
			x("select", {
				key: e.key,
				segment: e
			});
		}
		let G = n({
			shrinkDepth: .04,
			squish: !1
		}), K = h(null);
		function me(e, t) {
			K.value = t, G.handlers.onPointerdown(e);
		}
		function q() {
			K.value = null, G.handlers.onPointerup();
		}
		let J = h(null), Y = s(() => {
			let e = J.value ?? b.current ?? null;
			return e == null ? null : S.value.find((t) => t.key === e) ?? null;
		}), he = s(() => J.value == null ? b.current == null ? "idle" : "current" : "hovered"), X = h(1), Z = -1;
		v(Y, (e) => {
			let t = e ? S.value.findIndex((t) => t.key === e.key) : -1;
			t >= 0 && Z >= 0 && (X.value = t >= Z ? 1 : -1), Z = t;
		});
		function Q(e) {
			J.value = e.key, x("hover", {
				key: e.key,
				segment: e
			});
		}
		function $(e) {
			J.value === e.key && (J.value = null, x("hover", null));
		}
		return d({ value: O }), (e, t) => (m(), l("div", {
			ref_key: "rootRef",
			ref: A,
			class: "tl",
			role: "group",
			style: p({
				"--timeline-value": String(O.value),
				"--tl-dir": String(X.value)
			})
		}, [
			u("div", {
				class: "tl__track track-well",
				role: "progressbar",
				"aria-label": b.label,
				"aria-valuemin": 0,
				"aria-valuemax": 1,
				"aria-valuenow": O.value,
				"aria-valuetext": B.value,
				"data-advancing": ue.value || void 0
			}, [(m(!0), l(a, null, g(S.value, (e, t) => (m(), l("div", {
				key: e.key,
				class: f(["tl__span", { "track-flow": R(e) }]),
				"aria-hidden": "true",
				"data-state": L(e),
				"data-indeterminate": R(e) || void 0,
				style: p(fe.value[t])
			}, [R(e) ? c("", !0) : (m(), l("div", {
				key: 0,
				class: f(["tl__fill", { "track-flow": L(e) === "active" }])
			}, [L(e) === "active" ? (m(), l("span", {
				key: 0,
				class: "tl__cap",
				style: p(_(j).stretchStyle.value)
			}, null, 4)) : c("", !0)], 2))], 14, ae))), 128))], 8, ie),
			u("ul", oe, [(m(!0), l(a, null, g(S.value, (e, n) => (m(), l("li", {
				key: e.key,
				class: "tl__mark-seat",
				style: p({
					"--tl-at": String(C.value[n]?.at ?? 0),
					"--tl-accent": z(e, n)
				})
			}, [u("button", {
				ref_for: !0,
				ref: (e) => {
					e && (H.value[n] = e);
				},
				type: "button",
				class: "tl__mark",
				"data-control-target": "",
				"data-state": L(e),
				"data-crossing": M.value === n || void 0,
				"aria-label": `${e.label}: ${L(e)}`,
				"aria-current": e.key === b.current ? "step" : void 0,
				tabindex: n === V.value ? 0 : -1,
				style: p(K.value === n ? _(G).pressStyle.value : void 0),
				onClick: (t) => W(e),
				onKeydown: (e) => pe(e, n),
				onFocus: (t) => {
					V.value = n, Q(e);
				},
				onBlur: (t) => $(e),
				onPointerenter: (t) => Q(e),
				onPointerleave: (t) => {
					$(e), q();
				},
				onPointerdown: (e) => me(e, n),
				onPointerup: t[0] ||= (e) => q(),
				onPointercancel: t[1] ||= (e) => q()
			}, [u("span", {
				class: "tl__disc",
				style: p(M.value === n ? _(j).stretchStyle.value : void 0)
			}, [L(e) === "completed" ? (m(), l("svg", ce, [...t[2] ||= [u("path", { d: "M5 13l4 4L19 7" }, null, -1)]])) : c("", !0)], 4)], 44, se)], 4))), 128))]),
			ee(o, {
				name: "tl-detail",
				type: "transition"
			}, {
				default: ne(() => [e.$slots.detail ? (m(), l("div", {
					key: Y.value?.key ?? "idle",
					class: "tl__detail"
				}, [te(e.$slots, "detail", {
					segment: Y.value,
					source: he.value,
					current: b.current ?? null,
					hovered: J.value,
					value: O.value,
					progress: B.value
				}, void 0, !0)])) : c("", !0)]),
				_: 3
			})
		], 4));
	}
}), [["__scopeId", "data-v-21fd4de1"]]);
//#endregion
export { y as HUE_OFFSET, x as HUE_STOPS, b as HUE_STRIDE, O as Timeline, E as accentFor };
