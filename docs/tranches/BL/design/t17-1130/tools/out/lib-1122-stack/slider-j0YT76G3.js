import { t as e } from "./exitClock-CuEbxsmP.js";
import { n as t, s as n } from "./participation-DihEvLKo.js";
import { t as r } from "./useDragVelocity-Cvhd05f9.js";
import { t as i } from "./useMotionAxis-D-rtIhca.js";
import { n as a } from "./valueDomain-DXRzfc8l.js";
import { Fragment as o, Teleport as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createVNode as p, defineComponent as m, mergeProps as h, nextTick as ee, normalizeClass as te, normalizeStyle as ne, onBeforeUnmount as g, onMounted as _, onScopeDispose as re, openBlock as v, ref as y, renderList as ie, unref as b, useAttrs as ae, useId as oe, useTemplateRef as x, watch as S, withCtx as se } from "vue";
import { SliderRange as ce, SliderRoot as le, SliderThumb as ue, SliderTrack as de, useForwardPropsEmits as fe } from "reka-ui";
//#region src/composables/dom/useFrameCoalesce.ts
function pe(e) {
	let t = null, n = 0;
	function r() {
		if (n = 0, !t) return;
		let { value: r } = t;
		t = null, e(r);
	}
	function i(e) {
		t = { value: e }, n ||= requestAnimationFrame(r);
	}
	function a() {
		n && cancelAnimationFrame(n), r();
	}
	return re(() => {
		n && cancelAnimationFrame(n), n = 0, t = null;
	}), {
		push: i,
		flush: a,
		pending: () => t !== null
	};
}
//#endregion
//#region src/components/dock/composables/useDockHold.ts
function me(e, r = {}) {
	let i = n(), a = r.enabled ?? (() => !0), o = t(() => i, "grasp"), s = o.isHeld;
	function c() {
		a() && o.acquire();
	}
	let l = o.release, u = null, d = (e) => {
		let t = e.pointerId;
		return typeof t == "number" ? t : null;
	};
	function f(e) {
		let t = d(e);
		u !== null && t !== null && t !== u || (u = null, l(), !(typeof window > "u") && (window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), window.removeEventListener("blur", f), window.removeEventListener("contextmenu", p, !0)));
	}
	function p(e) {
		setTimeout(() => {
			e.defaultPrevented || f(e);
		}, 0);
	}
	function m(e) {
		if ((e.button ?? 0) !== 0) return;
		let t = !s.value;
		c(), t && s.value && (u = d(e)), !(typeof window > "u") && (window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), window.removeEventListener("blur", f), window.removeEventListener("contextmenu", p, !0), window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f), window.addEventListener("blur", f), window.addEventListener("contextmenu", p, !0));
	}
	let h = null;
	return _(() => {
		h = e(), h && (h.addEventListener("pointerdown", m), h.addEventListener("touchstart", m, { passive: !0 }));
	}), g(() => {
		h && (h.removeEventListener("pointerdown", m), h.removeEventListener("touchstart", m)), typeof window < "u" && (window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), window.removeEventListener("blur", f), window.removeEventListener("contextmenu", p, !0)), l();
	}), { isHeld: s };
}
//#endregion
//#region src/components/slider/Slider.vue?vue&type=script&setup=true&lang.ts
var he = ["data-engaged"], ge = ["data-engaged"], _e = ["id"], ve = ["id"], ye = ["data-orientation", "data-inverted"], be = { class: "slider-lane" }, C = 10, w = /* @__PURE__ */ m({
	__name: "Slider",
	props: {
		modelValue: {},
		defaultValue: {},
		disabled: { type: Boolean },
		orientation: {},
		dir: {},
		inverted: { type: Boolean },
		min: {},
		max: {},
		step: {},
		minStepsBetweenThumbs: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		variant: { default: "scrubber" },
		size: { default: "md" },
		marks: {},
		invalid: {
			type: Boolean,
			default: !1
		},
		motion: {},
		valueText: {},
		loupe: {
			type: Boolean,
			default: !1
		},
		name: {},
		required: { type: Boolean }
	},
	emits: [
		"update:modelValue",
		"valueCommit",
		"grab",
		"release"
	],
	setup(m, { emit: re }) {
		let w = m, T = re, E = c(() => w.variant), xe = c(() => w.size), Se = c(() => a(w.marks, w.min ?? 0, w.max ?? 100)), Ce = fe(c(() => {
			let { class: e, variant: t, size: n, marks: r, invalid: i, motion: a, valueText: o, modelValue: s, defaultValue: c, loupe: l, ...u } = w;
			return {
				...u,
				thumbAlignment: "contain"
			};
		})), D = y(!1), O = y(w.modelValue ?? w.defaultValue ?? [w.min ?? 0]);
		S(() => w.modelValue, (e) => {
			!D.value && e && (O.value = e);
		}, { deep: !0 });
		let k = pe((e) => T("update:modelValue", e));
		function we() {
			ee(() => {
				!D.value && w.modelValue && (O.value = w.modelValue);
			});
		}
		function Te(e) {
			if (e) {
				if (O.value = e, D.value) {
					k.push(e);
					return;
				}
				T("update:modelValue", e), we();
			}
		}
		function Ee(e) {
			k.flush(), T("valueCommit", e);
		}
		let A = null;
		function De(e) {
			w.disabled || e.button !== 0 || D.value || (D.value = !0, A = typeof e.pointerId == "number" ? e.pointerId : null, T("grab"));
		}
		function j(e) {
			D.value && (A !== null && typeof e.pointerId == "number" && e.pointerId !== A || (A = null, k.flush(), D.value = !1, T("release", [...O.value]), we()));
		}
		let Oe = x("sliderRootRef");
		function M() {
			let e = Oe.value;
			return e ? e instanceof HTMLElement ? e : e.$el ?? null : null;
		}
		let N = null, P = /* @__PURE__ */ new Set(), F = !1, ke = n(), I = t(() => ke), L = /* @__PURE__ */ new Set(), R = !1, z = null, Ae = [
			"pointermove",
			"pointerup",
			"pointercancel",
			"lostpointercapture"
		], B = y(!1);
		function je(e) {
			e.pointerType !== "touch" && (B.value = !1);
		}
		function Me(e) {
			if (e.button > 0 || e.ctrlKey && /Mac|iPhone|iPad|iPod/.test(navigator.platform)) {
				e.stopPropagation();
				return;
			}
			B.value = e.pointerType === "touch", P.delete(e.pointerId), F = !1;
			let t = e.pointerType === "touch" || e.pointerType === "pen";
			if (R || !t || w.disabled || !e.isTrusted) {
				De(e);
				return;
			}
			if (e.stopImmediatePropagation(), e.preventDefault(), e.target instanceof Element) {
				if (N || D.value) {
					Pe(e.pointerId);
					return;
				}
				L.clear(), N = {
					press: e,
					target: Ne(e) ?? e.target,
					across: !1,
					moved: !1
				}, U(!0), I.acquire();
			}
		}
		function Ne(e) {
			let t = e.target;
			if (!(t instanceof Element) || !t.closest(".slider-thumb")) return null;
			let n = w.orientation === "vertical", r = n ? e.clientY : e.clientX, i = null, a = Infinity;
			for (let e of M()?.querySelectorAll(".slider-thumb") ?? []) {
				let t = e.getBoundingClientRect(), o = n ? t.top + t.height / 2 : t.left + t.width / 2, s = Math.abs(r - o);
				s < a && (a = s, i = e);
			}
			return i;
		}
		function Pe(e) {
			P.add(e), F = !0, N &&= (P.add(N.press.pointerId), L.add(N.press.pointerId).add(e), null);
		}
		function Fe(e) {
			if (R) return;
			let t = e.pointerId, n = V;
			if (n && t === n.pointerId) {
				if (e.type !== "pointermove") {
					H();
					return;
				}
				n.x = e.clientX, n.y = e.clientY, e.stopImmediatePropagation();
				return;
			}
			if (!(t !== N?.press.pointerId && !P.has(t))) {
				if (e.type === "pointerup" || e.type === "pointercancel") {
					let n = e.target;
					n instanceof Element && n.hasPointerCapture(t) ? n.releasePointerCapture(t) : P.delete(t);
					return;
				}
				e.stopImmediatePropagation(), e.type === "lostpointercapture" && P.delete(t);
			}
		}
		let V = null, Ie = (e) => e.trim().endsWith("ms") ? parseFloat(e) : parseFloat(e) * 1e3;
		function Le(e, t, n) {
			let r = w.orientation === "vertical", i = n.clientX - t.clientX, a = n.clientY - t.clientY;
			H(), V = {
				target: e,
				pointerId: t.pointerId,
				pointerType: t.pointerType,
				isPrimary: t.isPrimary,
				x: n.clientX,
				y: n.clientY,
				gapX: i,
				gapY: a,
				from: r ? n.clientY : n.clientX,
				reach: 3 * Math.abs(r ? a : i),
				ms: z ? Ie(getComputedStyle(z).getPropertyValue("--duration-fast")) : 0,
				elapsed: 0,
				last: performance.now(),
				k: 0,
				frame: requestAnimationFrame(Re)
			};
		}
		function Re(t) {
			let n = V;
			if (!n) return;
			n.elapsed += e(t, n.last), n.last = Math.max(t, n.last);
			let r = Math.abs((w.orientation === "vertical" ? n.y : n.x) - n.from), i = n.ms > 0 ? n.elapsed / n.ms : 1, a = n.reach > 0 ? r / n.reach : 1;
			n.k = Math.min(1, Math.max(n.k, i, a));
			let o = 1 - n.k;
			R = !0;
			try {
				n.target.dispatchEvent(new PointerEvent("pointermove", {
					bubbles: !0,
					cancelable: !0,
					composed: !0,
					pointerId: n.pointerId,
					pointerType: n.pointerType,
					isPrimary: n.isPrimary,
					clientX: n.x - n.gapX * o,
					clientY: n.y - n.gapY * o,
					buttons: 1
				}));
			} finally {
				R = !1;
			}
			n.k < 1 ? n.frame = requestAnimationFrame(Re) : V = null;
		}
		function H() {
			V && cancelAnimationFrame(V.frame), V = null;
		}
		function U(e) {
			typeof window > "u" || (window.removeEventListener("pointermove", Be, !0), window.removeEventListener("pointerup", W, !0), window.removeEventListener("pointercancel", W, !0), e && (window.addEventListener("pointermove", Be, !0), window.addEventListener("pointerup", W, !0), window.addEventListener("pointercancel", W, !0)));
		}
		function ze(e) {
			let t = N;
			if (N = null, U(!1), !t) return null;
			let { press: n } = t;
			R = !0;
			try {
				t.target.dispatchEvent(new PointerEvent("pointerdown", {
					bubbles: !0,
					cancelable: !0,
					composed: !0,
					pointerId: n.pointerId,
					pointerType: n.pointerType,
					isPrimary: n.isPrimary,
					clientX: e.clientX,
					clientY: e.clientY,
					screenX: e.screenX,
					screenY: e.screenY,
					width: n.width,
					height: n.height,
					pressure: n.pressure,
					button: 0,
					buttons: 1
				}));
			} finally {
				R = !1;
			}
			return I.release(), t.target;
		}
		function Be(e) {
			let t = N;
			if (!t || e.pointerId !== t.press.pointerId || t.across) return;
			let n = Math.abs(e.clientX - t.press.clientX), r = Math.abs(e.clientY - t.press.clientY), [i, a] = w.orientation === "vertical" ? [r, n] : [n, r];
			if (i - a >= C) {
				let n = t.target.closest(".slider-thumb") !== null;
				ze(n ? t.press : e), n && t.target.hasPointerCapture(e.pointerId) && Le(t.target, t.press, e);
				return;
			}
			a >= C && (t.across = !0), Math.max(n, r) >= C && (t.moved = !0);
		}
		function W(e) {
			if (L.delete(e.pointerId)) {
				if (L.size > 0) return;
				U(!1), I.release();
				return;
			}
			let t = N;
			if (!(!t || e.pointerId !== t.press.pointerId)) {
				if (e.type === "pointerup" && !t.moved) {
					let t = O.value.join(), n = ze(e);
					n && !n.hasPointerCapture(e.pointerId) && (O.value.join() !== t && Ee([...O.value]), j(e));
					return;
				}
				P.add(t.press.pointerId), N = null, U(!1), I.release();
			}
		}
		_(() => {
			z = M(), z?.addEventListener("pointerdown", Me, !0);
			for (let e of Ae) z?.addEventListener(e, Fe, !0);
		}), g(() => {
			z?.removeEventListener("pointerdown", Me, !0);
			for (let e of Ae) z?.removeEventListener(e, Fe, !0);
			z = null, N = null, U(!1), H(), L.clear(), P.clear();
		});
		let { isHeld: G } = me(M, { enabled: () => !w.disabled && N === null && !F }), Ve = /* @__PURE__ */ new Set([
			"Shift",
			"Control",
			"Alt",
			"Meta",
			"Tab"
		]), K = null, q = !1;
		function He(e, t) {
			q = !0;
			try {
				e.blur(), e.focus({
					preventScroll: !0,
					focusVisible: t
				});
			} finally {
				q = !1;
			}
		}
		function Ue(e) {
			q || !(e instanceof HTMLElement) || !e.matches(".slider-thumb") || !M()?.contains(e) || e.matches(":focus-visible") && (K = e, He(e, !1));
		}
		function We(e) {
			D.value && Ue(e.target);
		}
		function Ge(e) {
			let t = K;
			!t || Ve.has(e.key) || (K = null, document.activeElement === t && !t.matches(":focus-visible") && He(t, !0));
		}
		function Ke(e) {
			Ue(document.activeElement);
			let t = e.target?.closest?.(".slider-thumb");
			!t || !t.hasPointerCapture(e.pointerId) || t.dispatchEvent(new PointerEvent("pointermove", {
				bubbles: !0,
				clientX: e.clientX,
				clientY: e.clientY,
				pointerId: e.pointerId,
				pointerType: e.pointerType,
				isPrimary: e.isPrimary
			}));
		}
		let J = x("loupeRef"), Y = i(() => w.motion);
		r({
			host: () => Y.armed.value ? M() : null,
			mirror: () => J.value,
			axis: () => w.orientation === "vertical" ? "y" : "x"
		});
		let X = x("focusVeilRef"), Z = y(!1);
		S(G, async (e) => {
			if (e) {
				w.loupe && E.value !== "spectrum" && (Z.value = !0);
				return;
			}
			if (!Z.value) return;
			await ee();
			let t = [X.value, J.value].flatMap((e) => e?.getAnimations?.() ?? []);
			await Promise.allSettled(t.map((e) => e.finished)), G.value || (Z.value = !1);
		});
		function qe() {
			let e = M(), t = X.value;
			if (!e || !t) return;
			let n = e.getBoundingClientRect();
			t.style.setProperty("--veil-x", `${(n.left + n.width / 2) / window.innerWidth * 100}%`), t.style.setProperty("--veil-y", `${(n.top + n.height / 2) / window.innerHeight * 100}%`), t.style.setProperty("--glass-focus-veil-core-x", `${n.width / 2}px`), t.style.setProperty("--glass-focus-veil-core-y", `${n.height / 2}px`);
		}
		let Q = y(0), Je = 0, Ye = c(() => Z.value && w.orientation !== "vertical");
		function Xe(e) {
			let t = w.min ?? 0, n = w.max ?? 100;
			return n === t ? 0 : Math.min(1, Math.max(0, (e - t) / (n - t)));
		}
		function Ze() {
			let e = O.value;
			return Xe(e[e.length - 1] ?? w.min ?? 0);
		}
		function Qe() {
			let e = M(), t = J.value;
			if (!e || !t) return;
			let n = e.querySelector(".slider-track");
			if (!n) return;
			let r = n.getBoundingClientRect();
			Je = e.querySelector(".slider-thumb")?.offsetWidth ?? 0, Q.value = r.width, t.style.setProperty("--loupe-track-w", `${r.width}px`), t.style.setProperty("--loupe-left", `${r.left + r.width / 2}px`), t.style.setProperty("--loupe-top", `${r.top}px`);
		}
		function $e() {
			let e = J.value;
			if (!e || !Q.value) return;
			let t = Je, n = t / 2 + Ze() * (Q.value - t);
			e.style.setProperty("--loupe-x", `${n}px`), e.style.setProperty("--loupe-fill-w", `${(n + t / 2) * 3}px`);
		}
		function et(e) {
			typeof window > "u" || (window.removeEventListener("scroll", tt, !0), e && window.addEventListener("scroll", tt, {
				passive: !0,
				capture: !0
			}));
		}
		function tt() {
			qe(), Qe();
		}
		S(Z, async (e) => {
			if (!e) {
				et(!1);
				return;
			}
			await ee(), qe(), Qe(), $e(), et(!0);
		}), S(O, () => {
			Z.value && $e();
		}, { deep: !0 }), g(() => et(!1));
		let nt = c(() => Z.value ? {
			...Y.hostStyle.value ?? {},
			zIndex: "var(--z-overlay)"
		} : Y.hostStyle.value), $ = c(() => O.value.length > 1), rt = oe();
		function it(e) {
			let t = ot["aria-label"];
			if (t != null) return $.value ? `${t}, ${e === 0 ? "from" : "to"}` : t;
		}
		function at(e) {
			let t = ot["aria-labelledby"];
			if (t != null) return $.value ? `${t} ${rt}-${e}` : t;
		}
		let ot = ae();
		return _(() => {}), (e, t) => (v(), l(b(le), h({
			"data-slot": "slider",
			ref_key: "sliderRootRef",
			ref: Oe,
			class: ["glass-slider", w.class],
			"data-variant": E.value,
			"data-range": $.value || void 0,
			"data-size": xe.value,
			"data-invalid": w.invalid || void 0,
			"data-held": b(G) || void 0,
			"data-inverted": w.inverted || void 0,
			"data-focus-veil": Z.value || void 0,
			"data-motion": b(Y).dataMotion.value,
			"data-touch": B.value || void 0,
			style: nt.value
		}, b(Ce), {
			"model-value": O.value,
			"onUpdate:modelValue": Te,
			onValueCommit: Ee,
			onPointerup: j,
			onPointercancel: j,
			onLostpointercapture: j,
			onPointerdown: Ke,
			onPointermove: je,
			onFocusin: We,
			onKeydownCapture: Ge
		}), {
			default: se(({ modelValue: n }) => [
				(v(), l(s, { to: "body" }, [Z.value ? (v(), d("span", {
					key: 0,
					ref_key: "focusVeilRef",
					ref: X,
					class: "glass-focus-veil",
					"data-engaged": b(G) || void 0,
					"aria-hidden": "true"
				}, null, 8, he)) : u("", !0)])),
				(v(), l(s, { to: "body" }, [Ye.value ? (v(), d("span", {
					key: 0,
					ref_key: "loupeRef",
					ref: J,
					class: "glass-loupe glass-plate",
					"data-engaged": b(G) || void 0,
					"aria-hidden": "true"
				}, [...t[0] ||= [f("span", { class: "glass-loupe-clone" }, [f("span", { class: "glass-loupe-fill" })], -1), f("span", { class: "glass-loupe-mark" }, null, -1)]], 8, ge)) : u("", !0)])),
				$.value && e.$attrs["aria-labelledby"] ? (v(), d(o, { key: 0 }, [f("span", {
					id: `${b(rt)}-0`,
					hidden: ""
				}, "from", 8, _e), f("span", {
					id: `${b(rt)}-1`,
					hidden: ""
				}, "to", 8, ve)], 64)) : u("", !0),
				p(b(de), { class: "slider-track track-well" }, {
					default: se(() => [Se.value.length ? (v(), d("span", {
						key: 0,
						class: "glass-value-marks",
						"aria-hidden": "true",
						"data-orientation": w.orientation === "vertical" ? "vertical" : void 0,
						"data-inverted": w.inverted || void 0
					}, [(v(!0), d(o, null, ie(Se.value, (e) => (v(), d("span", {
						key: e.value,
						class: "glass-value-mark",
						style: ne({ "--value-mark-position": `${e.position * 100}%` })
					}, null, 4))), 128))], 8, ye)) : u("", !0), f("span", be, [p(b(ce), { class: te(["slider-range", E.value !== "spectrum" && "glass-liquid-fill"]) }, null, 8, ["class"])])]),
					_: 1
				}),
				(v(!0), d(o, null, ie(n, (t, n) => (v(), l(b(ue), {
					key: n,
					"aria-label": it(n),
					"aria-labelledby": at(n),
					"aria-describedby": e.$attrs["aria-describedby"] ?? void 0,
					"aria-errormessage": e.$attrs["aria-errormessage"] ?? void 0,
					"aria-invalid": w.invalid || void 0,
					"aria-valuetext": w.valueText?.(t, n) ?? void 0,
					style: ne({ "--slider-p": Xe(t) }),
					class: "slider-thumb"
				}, null, 8, [
					"aria-label",
					"aria-labelledby",
					"aria-describedby",
					"aria-errormessage",
					"aria-invalid",
					"aria-valuetext",
					"style"
				]))), 128))
			]),
			_: 1
		}, 16, [
			"class",
			"data-variant",
			"data-range",
			"data-size",
			"data-invalid",
			"data-held",
			"data-inverted",
			"data-focus-veil",
			"data-motion",
			"data-touch",
			"style",
			"model-value"
		]));
	}
});
//#endregion
export { pe as n, w as t };
