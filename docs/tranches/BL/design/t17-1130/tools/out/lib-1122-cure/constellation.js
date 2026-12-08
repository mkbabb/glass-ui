import "./constellation.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./exitClock-CuEbxsmP.js";
import { t as n } from "./useReducedMotion-vCXA_vyM.js";
import { t as r } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as i } from "./useCanvas2D-BtQ6gBCS.js";
import { t as a } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as o } from "./useRoutePointer-B8itM7Ka.js";
import { c as s, s as c } from "./pointerFieldMappings-DXwlU5uj.js";
import { a as l, t as u } from "./rendererStatus-BxUlBLVy.js";
import { n as d, t as f } from "./prng-2uS6J_A1.js";
import { Fragment as p, computed as m, createElementBlock as h, createElementVNode as g, defineComponent as _, normalizeClass as v, onMounted as y, onUnmounted as b, openBlock as x, readonly as S, ref as C, renderList as w, shallowRef as T, unref as E, useTemplateRef as D, watch as O } from "vue";
//#region src/components/constellation/constants.ts
var ee = 1280, k = {
	node: "#b4afa3",
	nodeDim: "#cdc8bd",
	line: "#1c1714",
	edgeAlpha: .22,
	edgeFocusAlpha: .34,
	alpha: .8,
	accent: "#b35030",
	edgeFloor: 0,
	edgeAccentAlpha: .3
}, A = .55, j = 1, M = {
	gain: 19e3,
	reach: 340,
	ramp: 8,
	maxSpeed: 4,
	soften: 8,
	holdMs: 140
}, N = 8e3, P = 8e3, F = .14, I = 2600, L = 6e3, R = 8e3, z = .72, te = 256, B = 12, ne = 256 * 12, re = 0, V = 1.6, ie = 1.6;
//#endregion
//#region src/components/constellation/constellationInteraction.ts
function ae(e) {
	let t = {
		response: A,
		zeta: 1
	}, n = { ...M }, r = {
		minIdle: N,
		jitter: P
	};
	if (typeof window > "u") return {
		warp: t,
		well: n,
		wander: r
	};
	let i = getComputedStyle(e), a = (e, t) => {
		let n = i.getPropertyValue(e).trim();
		if (!n) return t;
		let r = Number.parseFloat(n);
		return Number.isFinite(r) ? r : t;
	};
	return t.response = a("--constellation-warp-response", A), t.zeta = a("--constellation-warp-zeta", 1), n.gain = a("--constellation-well-gain", M.gain), n.reach = a("--constellation-well-reach", M.reach), n.ramp = a("--constellation-well-ramp", M.ramp), n.maxSpeed = a("--constellation-well-max-speed", M.maxSpeed), n.holdMs = a("--constellation-well-hold-ms", M.holdMs), r.minIdle = a("--constellation-wander-idle", N), r.jitter = a("--constellation-wander-jitter", P), {
		warp: t,
		well: n,
		wander: r
	};
}
var H = .05;
function U(e, t, n, r = -1) {
	let { nodes: i } = e, a = -1, o = Infinity;
	for (let e = 0; e < i.length; e++) {
		if (e === r) continue;
		let s = i[e], c = s.x - t, l = s.y - n, u = c * c + l * l;
		u < o && (o = u, a = e);
	}
	return a;
}
function W(e, t) {
	let { warp: n, nodes: r } = e;
	if (!n || n.targetIdx < 0 || n.targetIdx >= r.length || !(t > 0)) return;
	let i = Math.min(t, H), a = e.warpCfg?.response ?? .55, o = e.warpCfg?.zeta ?? 1, s = 2 * Math.PI / a, c = r[n.targetIdx], l = -2 * o * s * n.vx - s * s * (n.x - c.x), u = -2 * o * s * n.vy - s * s * (n.y - c.y);
	n.vx += l * i, n.vy += u * i, n.x += n.vx * i, n.y += n.vy * i;
}
function G(e, t) {
	let { warp: n, nodes: r } = e;
	if (t < 0 || t >= r.length) {
		n.targetIdx = -1, e.focalIndex = -1;
		return;
	}
	e.focalIndex = t, n.targetIdx = t;
}
function K(e, t, n) {
	let r = U(e, t, n, -1);
	if (r >= 0 && r === e.focalIndex) return e.focalIndex;
	let i = U(e, t, n, e.focalIndex);
	return i < 0 ? -1 : (G(e, i), i);
}
var q = 24;
function oe(e) {
	let { warp: t, nodes: n } = e;
	if (!t || t.targetIdx < 0 || t.targetIdx >= n.length) return !0;
	let r = n[t.targetIdx];
	return Math.hypot(t.x - r.x, t.y - r.y) < q;
}
function J(e, t) {
	let n = e.nodes.length;
	if (n <= 1) return e.focalIndex;
	let r = e.focalIndex;
	if (r < 0 || r >= n) return Math.floor(t() * n) % n;
	let i = Math.floor(t() * (n - 1));
	return i < r ? i : i + 1;
}
function Y(e = {}) {
	return {
		anchorX: 0,
		anchorY: 0,
		nextAt: -1,
		legStart: -1,
		fromX: 0,
		fromY: 0,
		toX: 0,
		toY: 0,
		wanderFrac: e.wanderFrac ?? .14,
		durMs: e.durMs ?? 2600,
		minIdle: e.minIdle ?? 6e3,
		jitter: e.jitter ?? 8e3
	};
}
function X(e) {
	return e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Z(e, t, n) {
	let r = e.pinnedDrift;
	if (!r || e.pinnedIndex < 0 || e.pinnedIndex >= e.nodes.length || !(t > 0)) return;
	let i = e.nodes[e.pinnedIndex];
	if (r.nextAt < 0) {
		r.anchorX = i.x, r.anchorY = i.y, r.nextAt = t + r.minIdle + n() * r.jitter;
		return;
	}
	if (r.legStart < 0) {
		if (t < r.nextAt) return;
		r.fromX = i.x, r.fromY = i.y;
		let a = r.wanderFrac, o = r.anchorX + (n() * 2 - 1) * a * e.w, s = r.anchorY + (n() * 2 - 1) * a * e.h;
		r.toX = Math.max(.04 * e.w, Math.min(.96 * e.w, o)), r.toY = Math.max(.04 * e.h, Math.min(.96 * e.h, s)), r.legStart = t;
	}
	let a = Math.min((t - r.legStart) / r.durMs, 1), o = X(a);
	i.x = r.fromX + (r.toX - r.fromX) * o, i.y = r.fromY + (r.toY - r.fromY) * o, a >= 1 && (r.legStart = -1, r.nextAt = t + r.minIdle + n() * r.jitter);
}
var se = .45;
function ce(e, t, n, r) {
	return n >= .45 ? (K(e, t.x, t.y), r.push({
		x: e.warp.x,
		y: e.warp.y,
		start: -1
	}), !0) : !1;
}
//#endregion
//#region src/components/constellation/constellationWell.ts
var le = .001, ue = .6, de = 11, fe = 22, pe = .05;
function me(e, t, n, r) {
	let i = e.well;
	if (!i || !(r > 0)) return;
	let a = Math.min(r, pe), o = i.cfg, s = i.target > 0 ? o.ramp : fe, c = Math.min(s * a, 1);
	i.strength += (i.target - i.strength) * c, i.strength < le && (i.strength = i.target <= 0 ? 0 : i.strength);
	let { nodes: l } = e, u = o.reach * t, d = u * u, f = o.maxSpeed * t, p = i.target > 0 ? ue : de, m = Math.min(p * a, 1), h = i.strength > le && i.x >= 0, g = e.pinnedIndex;
	for (let e = 0; e < l.length; e++) {
		if (e === g) continue;
		let t = l[e];
		if (h) {
			let e = i.x - t.x, n = i.y - t.y, r = e * e + n * n;
			if (r <= d) {
				let s = Math.max(Math.sqrt(r), o.soften), c = o.gain * i.strength / (s * s), l = t.vx + e / s * c * a, u = t.vy + n / s * c * a, d = Math.hypot(l, u);
				d > f && (l = l / d * f, u = u / d * f), t.vx = l, t.vy = u;
			}
		}
		let r = Math.hypot(t.vx, t.vy);
		if (r > 1e-9) {
			let e = (r + (n - r) * m) / r;
			t.vx *= e, t.vy *= e;
		}
	}
}
//#endregion
//#region src/components/constellation/constellationField.ts
function he(e, t, n, r, i) {
	let a = [];
	for (let o = 0; o < t; o++) {
		let t = e() * Math.PI * 2;
		a.push({
			x: e() * n,
			y: e() * r,
			vx: Math.cos(t) * i,
			vy: Math.sin(t) * i,
			r: V + e() * ie,
			dim: e() < .45,
			z: e()
		});
	}
	return a;
}
function ge(e, t, n) {
	if (!(t > 0) || !(n > 0) || t === e.w && n === e.h) return;
	let r = e.w / t, i = e.h / n;
	for (let t of e.nodes) t.x *= r, t.y *= i;
	e.warp.x *= r, e.warp.y *= i;
}
function _e(e, t, n, r, i = 0, a = 0, o = Math.random, s = null) {
	let { nodes: c, w: l, h: u } = e, d = e.pinnedIndex;
	for (let e = 0; e < c.length; e++) {
		if (e === d) continue;
		let n = c[e];
		n.x += n.vx * t, n.y += n.vy * t, n.x < 0 ? (n.x = 0, n.vx *= -1) : n.x > l && (n.x = l, n.vx *= -1), n.y < 0 ? (n.y = 0, n.vy *= -1) : n.y > u && (n.y = u, n.vy *= -1);
	}
	if (r && r.x >= 0) {
		let e = 180 * t, i = s ? Math.hypot(s.x, s.y) : 0, a = Math.min(i * .05, .16), o = i > 1e-4 && s ? i : 0, l = o > 0 && s ? s.x / o : 0, u = o > 0 && s ? s.y / o : 0;
		for (let t = 0; t < c.length; t++) {
			if (t === d) continue;
			let i = c[t], o = r.x - i.x, s = r.y - i.y, f = Math.hypot(o, s);
			if (f > .5 && f < e) {
				let t = Math.hypot(i.vx, i.vy) || n, r = 1 - f / e, c = r * .08, d = r * a, p = i.vx + (o / f * c + l * d) * t, m = i.vy + (s / f * c + u * d) * t, h = Math.hypot(p, m) || 1;
				i.vx = p / h * t, i.vy = m / h * t;
			}
		}
	}
	if (me(e, t, n, i), Z(e, a, o), W(e, i), e.warpAutoRelease && e.warp.targetIdx >= 0 && oe(e) && (e.warp.targetIdx = -1), e.wander && a > 0) {
		let t = e.wander;
		t.nextAt < 0 ? t.nextAt = a + t.minIdle + o() * t.jitter : a >= t.nextAt && oe(e) && (G(e, J(e, o)), t.nextAt = a + t.minIdle + o() * t.jitter);
	}
}
function ve(e, t) {
	return !(t > 0) || e >= t ? 0 : 1 - e / t;
}
function ye(e, t, n = -1, r = Infinity) {
	let { nodes: i, k: a } = e, o = t * a, s = o * o, c = [];
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		for (let r = e + 1; r < i.length; r++) {
			let a = i[r], o = t.x - a.x, l = t.y - a.y, u = o * o + l * l;
			if (u > s) continue;
			let d = ve(u, s), f = +(n >= 0 && (e === n || r === n));
			c.push({
				ax: t.x,
				ay: t.y,
				bx: a.x,
				by: a.y,
				alpha: d,
				accent: f,
				focus: 0
			});
		}
	}
	return c.length > r && (c.sort((e, t) => t.alpha - e.alpha), c.length = r), c;
}
function be(e, t, n, r, i = Infinity) {
	if (!r || r.x < 0) return;
	let { nodes: a, k: o } = t, s = n * o, c = s * s;
	for (let t of a) {
		if (e.length >= i) break;
		let n = t.x - r.x, a = t.y - r.y, o = n * n + a * a;
		o > c || e.push({
			ax: r.x,
			ay: r.y,
			bx: t.x,
			by: t.y,
			alpha: ve(o, c),
			accent: 0,
			focus: 1
		});
	}
}
function xe(e, t, n, r, i) {
	if (!t || t.x < 0 || i <= 0) return {
		x: e.x,
		y: e.y
	};
	let a = e.z ?? .5, o = n / 2, s = r / 2, c = (t.x - o) / Math.max(n, 1) * i * a * n, l = (t.y - s) / Math.max(r, 1) * i * a * r;
	return {
		x: e.x + c,
		y: e.y + l
	};
}
//#endregion
//#region src/components/constellation/constellationRender.ts
function Q(e) {
	return Math.max(e.k, e.kFloor ?? .72);
}
function Se(e) {
	if (typeof window > "u") return { ...k };
	let t = getComputedStyle(e), n = (e, n) => t.getPropertyValue(e).trim() || n, r = (e, n) => {
		let r = Number.parseFloat(t.getPropertyValue(e));
		return Number.isFinite(r) ? r : n;
	};
	return {
		node: n("--constellation-node", k.node),
		nodeDim: n("--constellation-node-dim", k.nodeDim),
		line: n("--constellation-line", k.line),
		accent: n("--constellation-accent", k.accent),
		alpha: r("--constellation-alpha", k.alpha),
		edgeAlpha: r("--constellation-edge-alpha", k.edgeAlpha),
		edgeFocusAlpha: r("--constellation-edge-focus-alpha", k.edgeFocusAlpha),
		edgeAccentAlpha: r("--constellation-edge-accent-alpha", k.edgeAccentAlpha),
		edgeFloor: r("--constellation-edge-floor", k.edgeFloor)
	};
}
function Ce(e, t, n, r, i = 1) {
	let a = Q(t), o = r.alpha * i;
	for (let t of n) t.focus ? (e.strokeStyle = r.line, e.lineWidth = a, e.globalAlpha = t.alpha * r.edgeFocusAlpha * o) : t.accent ? (e.strokeStyle = r.accent, e.lineWidth = 1.1 * a, e.globalAlpha = t.alpha * r.edgeAccentAlpha * o) : (e.strokeStyle = r.line, e.lineWidth = a, e.globalAlpha = (t.alpha * r.edgeAlpha + r.edgeFloor) * o), e.beginPath(), e.moveTo(t.ax, t.ay), e.lineTo(t.bx, t.by), e.stroke();
	e.globalAlpha = 1;
}
function we(e, t, n, r = 1, i = null, a = 0) {
	let o = Q(t);
	e.globalAlpha = r;
	for (let r of t.nodes) {
		let s = xe(r, i, t.w, t.h, a);
		e.fillStyle = r.dim ? n.nodeDim : n.node, e.beginPath(), e.arc(s.x, s.y, r.r * o, 0, Math.PI * 2), e.fill();
	}
	e.globalAlpha = 1;
}
function Te(e, t, n, r, i = 1) {
	!n || n.x < 0 || (e.globalAlpha = .55 * i, e.fillStyle = r.node, e.beginPath(), e.arc(n.x, n.y, 2.6 * Q(t), 0, Math.PI * 2), e.fill(), e.globalAlpha = 1);
}
function Ee(e, t, n, r, i, a = 1) {
	let o = Q(t);
	e.strokeStyle = i.line;
	for (let t = r.length - 1; t >= 0; t--) {
		let i = r[t];
		i.start < 0 && (i.start = n);
		let s = (n - i.start) / 900;
		if (s >= 1) {
			r.splice(t, 1);
			continue;
		}
		e.globalAlpha = (1 - s) * .5 * a, e.lineWidth = 1.4 * o, e.beginPath(), e.arc(i.x, i.y, (8 + s * 130) * o, 0, Math.PI * 2), e.stroke();
	}
	e.globalAlpha = 1;
}
//#endregion
//#region src/components/constellation/composables/createConstellationField.ts
function De(e, t, n = !1, r = !1, i = !1) {
	let a = {
		nodes: [],
		canvas: null,
		w: 0,
		h: 0,
		k: 1,
		dpr: 1,
		focalIndex: -1,
		warp: {
			x: 0,
			y: 0,
			vx: 0,
			vy: 0,
			targetIdx: -1
		},
		pinnedIndex: n === !1 ? -1 : n === !0 ? 0 : Math.max(0, Math.trunc(n)),
		warpAutoRelease: !!i
	};
	a.pinnedDrift = r ? Y(r === !0 ? {} : r) : void 0;
	let o = e && e !== !0 ? e : {};
	a.wander = e ? {
		nextAt: -1,
		minIdle: o.minIdle ?? 8e3,
		jitter: o.jitter ?? 8e3
	} : void 0;
	let s = t && t !== !0 ? t : {};
	return a.well = t ? {
		x: -1,
		y: -1,
		strength: 0,
		target: 0,
		cfg: {
			...M,
			...s
		}
	} : void 0, {
		field: a,
		wanderOverride: o,
		wellOverride: s
	};
}
//#endregion
//#region src/components/constellation/composables/useConstellation.ts
var Oe = {
	gain: 5200,
	reach: 480,
	maxSpeed: 1.6,
	soften: 24,
	ramp: 4
}, ke = .5, Ae = 0, je = 120, Me = 30, Ne = .01, Pe = .5;
function Fe(e, t, n, r) {
	let i = e + (t - e) * n;
	return Math.abs(t - i) <= r ? t : i;
}
function Ie(e, r, o, p = {}) {
	let h = p.routePointer, g = () => Math.min(e.count ?? 64, 256), _ = () => e.link ?? 132, v = () => e.opacityCeiling ?? 1, x = .16, w = () => e.warpOnClick ?? !1, E = () => e.gravityWell || (h ? { ...Oe } : !1), D = m(() => {
		let t = e.seed;
		return t === void 0 ? Math.random : d(typeof t == "string" ? f(t) : t);
	}), A = () => typeof window < "u" && /[?&](export|print|freeze)\b/.test(window.location.search), j = m(() => e.freeze === void 0 ? A() : e.freeze === !0), M = C(!1), N = () => De(e.wander ?? !1, E(), e.pinned ?? !1, e.pinnedDrift ?? !1, e.warpAutoRelease ?? !1), P = N(), { field: F } = P, { wanderOverride: I, wellOverride: L } = P, R = {
		x: -1,
		y: -1
	}, z = [], te = C(null), B = a(h ? {
		respectReducedMotion: !0,
		halfLifeMs: 600,
		mass: 1.3,
		damping: .9,
		attractorResponse: .5
	} : { respectReducedMotion: !0 }), re = T(l("canvas2d")), V = null, ie = () => B.dispose();
	b(() => ie());
	let H = null;
	function U() {
		H && (F.warpCfg = H.warp, F.well && (F.well.cfg = {
			...H.well,
			...L
		}), F.wander && (F.wander.minIdle = I.minIdle ?? H.wander.minIdle, F.wander.jitter = I.jitter ?? H.wander.jitter));
	}
	let W = !1;
	O(() => [
		e.wander,
		e.gravityWell,
		e.pinned,
		e.pinnedDrift,
		e.warpAutoRelease
	], () => {
		let e = N();
		I = e.wanderOverride, L = e.wellOverride, F.pinnedIndex = e.field.pinnedIndex, F.pinnedDrift = e.field.pinnedDrift, F.warpAutoRelease = e.field.warpAutoRelease, F.wander = F.wander && e.field.wander ? F.wander : e.field.wander, e.field.well ? (F.well = F.well ?? e.field.well, F.well.cfg = e.field.well.cfg, W = !1) : F.well && (F.well.target = 0, W = !0), U(), V?.wake();
	}, { deep: !0 }), O(j, (e) => {
		e ? V?.wake() : M.value || V?.resume("manual");
	});
	let G = 1, q = 1, J = !1, Y = _(), X = v(), Z = -1, se = () => J || G !== q || Y !== _() || X !== v();
	return O([g, () => e.seed], () => {
		J = !0, q = 0, V?.wake();
	}), O([_, v], () => V?.wake()), y(() => {
		let a = o.value;
		if (!a) return;
		let l = { ...k }, d = !0, f = -1, p = !1, m, y = () => V?.reducedMotion ?? n(), b = (e) => {
			let t = a.getBoundingClientRect();
			if (!t.width || !t.height) return null;
			let n = (e.clientX - t.left) / t.width, r = (e.clientY - t.top) / t.height;
			return n < 0 || r < 0 || n > 1 || r > 1 ? null : {
				x: n * F.w,
				y: r * F.h
			};
		};
		te.value = b;
		let S = () => {
			m !== void 0 && clearTimeout(m), m = void 0, F.well && (F.well.target = 0), V?.wake();
		}, C = r.value ?? a, T = [], E = (e, t) => {
			C.addEventListener(e, t), T.push([e, t]);
		}, O = () => j.value || M.value;
		h || (E("pointerenter", (() => {
			O() || (B.onPointerEnter(), V?.wake());
		})), E("pointermove", ((t) => {
			if (y() || O()) return;
			B.onPointerMove(t);
			let n = b(t);
			e.pointerReactive !== !1 && n ? (R.x = n.x, R.y = n.y) : (R.x = -1, R.y = -1), F.well?.target && n && (F.well.x = n.x, F.well.y = n.y), V?.wake();
		})), E("pointerleave", (() => {
			B.onPointerLeave(), R.x = -1, R.y = -1, S();
		})), E("pointerdown", ((t) => {
			if (y() || O()) return;
			let n = b(t);
			n && (e.pointerReactive !== !1 && z.push({
				...n,
				start: -1
			}), w() && K(F, n.x, n.y), e.gravityWell && F.well && (F.well.x = n.x, F.well.y = n.y, m = setTimeout(() => {
				F.well && (F.well.target = 1), V?.wake();
			}, F.well.cfg.holdMs)), V?.wake());
		})), E("pointerup", S), E("pointercancel", S), E("keydown", ((t) => {
			if (t.repeat || t.key !== "Enter" && t.key !== " " || !(w() || e.gravityWell) || y() || O()) return;
			t.preventDefault();
			let n = F.w / 2, r = F.h / 2;
			w() && K(F, n, r), e.gravityWell && F.well && (F.well.x = n, F.well.y = r, F.well.target = 1), V?.wake();
		})), E("keyup", ((t) => {
			(w() || e.gravityWell) && (t.key === "Enter" || t.key === " ") && S();
		})));
		let A = typeof MutationObserver > "u" ? null : new MutationObserver(() => {
			d = !0, j.value && !M.value ? V?.resume("manual") : V?.wake();
		});
		A?.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["class"]
		}), V = i({
			canvas: o,
			respectReducedMotion: !0,
			setup: () => ({
				settling: se,
				render(n, r) {
					let i = Math.min(window.devicePixelRatio || 1, 2), o = a.width ? a.width / i : ee, u = a.height ? a.height / i : 720, m = o / ee;
					F.canvas = a, F.dpr = i;
					let b = Number.parseFloat(getComputedStyle(a).getPropertyValue("--constellation-k-floor"));
					if (F.kFloor = Number.isFinite(b) ? b : void 0, F.w !== o || F.h !== u) {
						let e = F.w, t = F.h;
						F.w = o, F.h = u, F.k = m, F.nodes.length ? ge(F, e, t) : (F.nodes = he(D.value, g(), o, u, x), F.warp.x = o / 2, F.warp.y = u / 2), H || (H = ae(a), U());
					}
					F.k = m, d &&= (l = Se(a), !1);
					let S = j.value || M.value || y(), C = f < 0 || S ? 0 : r - f, w = C / 1e3;
					f = S ? -1 : r;
					let T = performance.now(), E = Z < 0 ? 0 : t(T, Z), O = 1 - Math.exp(-E / (y() ? Me : je));
					if (G = Fe(G, q, O, Ne), Y = Fe(Y, _(), O, Pe), X = Fe(X, v(), O, Ne), J && G <= Ne && (J = !1, F.nodes = he(D.value, g(), o, u, x), F.focalIndex = -1, F.warp.targetIdx = -1, F.warp.x = o / 2, F.warp.y = u / 2, F.warp.vx = 0, F.warp.vy = 0, F.pinnedIndex >= F.nodes.length && (F.pinnedIndex = -1), G = 0, q = 1), Z = se() ? T : -1, W && F.well && F.well.strength <= Ne && (F.well = void 0, W = !1), S && F.well && (F.well.strength = 0, F.well.target = 0, F.well.x = -1, F.well.y = -1), h && !S) {
						let e = h(), t = !1;
						if (e?.active) {
							let n = a.getBoundingClientRect();
							if (n.width && n.height) {
								let r = (e.x * window.innerWidth - n.left) / n.width, i = (e.y * window.innerHeight - n.top) / n.height;
								t = r >= 0 && r <= 1 && i >= 0 && i <= 1, t && B.setPointer(r, i);
							}
						}
						B.setActive(t);
					}
					if (B.tick(S ? 0 : C), h && F.well && !S) {
						let e = c(s(B));
						F.well.x = e.x * o, F.well.y = e.y * u, F.well.target = e.engagement * ke;
					}
					let k = e.pointerReactive !== !1, A = k ? R : null, N = null;
					if (A && !S) {
						let e = B.velocity.value;
						N = {
							x: e.x * o / 60,
							y: e.y * u / 60
						}, R.x >= 0 && ce(F, R, B.burst.value, z);
					}
					S || _e(F, m, x, A, w, r, D.value, N);
					let P = e.accentEdges ? F.pinnedIndex >= 0 ? F.pinnedIndex : F.focalIndex : -1, I = ye(F, Y, P, ne);
					k && !S && be(I, F, Y, R, ne);
					let L = X * G;
					if (n.clearRect(0, 0, o, u), Ce(n, F, I, l, L), we(n, F, l, L, A, 0), k && !S && (Te(n, F, R, l, L), Ee(n, F, r, z, l, L)), e.drawOverlay) {
						n.save();
						try {
							e.drawOverlay(n, F, S ? Ae : r);
						} finally {
							n.restore();
						}
					}
					(j.value || M.value) && V && !p && (p = !0, queueMicrotask(() => {
						p = !1, V?.suspend("manual");
					}));
				}
			})
		}), re.value = u(), ie = () => {
			m !== void 0 && clearTimeout(m), A?.disconnect();
			for (let [e, t] of T) C.removeEventListener(e, t);
			B.dispose(), V?.dispose(), V = null;
		};
	}), {
		field: F,
		isFrozen: j,
		warpTo(e, t) {
			if (j.value) return -1;
			let n = typeof e == "number" && typeof t == "number" ? te.value?.({
				clientX: e,
				clientY: t
			}) : e;
			if (!n) return -1;
			let r = K(F, n.x, n.y);
			return V?.wake(), r;
		},
		holdWellAt(e, t) {
			return !F.well || j.value ? !1 : (F.well.x = e, F.well.y = t, F.well.target = 1, V?.wake(), !0);
		},
		releaseWell() {
			F.well && (F.well.target = 0, V?.wake());
		},
		warpSettled: () => oe(F),
		pinNode(e) {
			F.pinnedIndex = e, F.pinnedDrift && (F.pinnedDrift.nextAt = -1), V?.wake();
		},
		pause() {
			M.value || (M.value = !0, V?.suspend("manual"));
		},
		resume() {
			M.value && (M.value = !1, j.value || V?.resume("manual"));
		},
		rendererStatus: S(re)
	};
}
//#endregion
//#region src/components/constellation/Constellation.vue?vue&type=script&setup=true&lang.ts
var Le = [
	"role",
	"tabindex",
	"aria-label"
], Re = /*#__PURE__*/ r(/* @__PURE__ */ _({
	__name: "Constellation",
	props: {
		count: { default: 64 },
		link: { default: 132 },
		opacityCeiling: { default: 1 },
		seed: {},
		pointerReactive: {
			type: Boolean,
			default: !0
		},
		warpOnClick: {
			type: Boolean,
			default: !1
		},
		wander: {
			type: [Boolean, Object],
			default: !1
		},
		gravityWell: {
			type: [Boolean, Object],
			default: !1
		},
		pinned: {
			type: [Boolean, Number],
			default: !1
		},
		accentEdges: {
			type: Boolean,
			default: !1
		},
		pinnedDrift: {
			type: [Boolean, Object],
			default: !1
		},
		warpAutoRelease: {
			type: Boolean,
			default: !1
		},
		freeze: {
			type: Boolean,
			default: void 0
		},
		backgroundInteractive: {
			type: Boolean,
			default: !1
		},
		class: {},
		drawOverlay: {}
	},
	emits: ["rendererStatus"],
	setup(t, { expose: n, emit: r }) {
		let i = r, a = t, s = D("hostRef"), c = D("canvasRef"), l = o(), u = a.backgroundInteractive ? () => ({
			x: l.pointer.value.x,
			y: l.pointer.value.y,
			active: l.active.value
		}) : void 0, d = m(() => !a.backgroundInteractive && (a.warpOnClick || !!a.gravityWell)), f = m(() => a.warpOnClick && a.gravityWell ? "Move the constellation focal point or pull the field" : a.gravityWell ? "Pull the constellation field" : "Move the constellation focal point"), p = Ie(a, s, c, { routePointer: u });
		return O(p.rendererStatus, (e) => i("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		}), n(p), (t, n) => (x(), h("div", {
			ref_key: "hostRef",
			ref: s,
			class: v(E(e)("constellation", a.class)),
			role: d.value ? "button" : void 0,
			tabindex: d.value ? 0 : void 0,
			"aria-label": d.value ? f.value : void 0
		}, [g("canvas", {
			ref_key: "canvasRef",
			ref: c,
			class: "constellation-canvas",
			"aria-hidden": "true"
		}, null, 512)], 10, Le));
	}
}), [["__scopeId", "data-v-b95a5409"]]), ze = 1e3, Be = 3, $ = (e) => (Math.round(e * 10) / 10).toString();
function Ve(e, t, n, r = 3) {
	let i = ze, a = ze / (t > 0 ? t : 1), o = n * i, s = o * o, c = e.map(([e, t]) => [e * i, t * a]), l = c.map(([e, t]) => `M${$(e)} ${$(t)}h0`).join(""), u = [];
	for (let e = 0; e < c.length; e++) {
		let [t, n] = c[e];
		for (let r = e + 1; r < c.length; r++) {
			let [i, a] = c[r], o = (t - i) ** 2 + (n - a) ** 2;
			o < s && u.push([
				o,
				e,
				r
			]);
		}
	}
	u.sort((e, t) => e[0] - t[0] || e[1] - t[1] || e[2] - t[2]);
	let d = new Uint32Array(c.length), f = [
		[],
		[],
		[]
	];
	for (let [e, t, n] of u) {
		if (d[t] >= r || d[n] >= r) continue;
		let i = ve(e, s);
		if (i <= 0) continue;
		d[t] += 1, d[n] += 1;
		let a = Math.min(Be - 1, Math.floor(i * Be)), [o, l] = c[t], [u, p] = c[n];
		f[a].push(`M${$(o)} ${$(l)}L${$(u)} ${$(p)}`);
	}
	return {
		width: i,
		height: a,
		nodes: l,
		edges: [
			f[0].join(""),
			f[1].join(""),
			f[2].join("")
		],
		weights: [
			1 / 6,
			1 / 2,
			5 / 6
		]
	};
}
//#endregion
//#region src/components/constellation/StillConstellation.vue?vue&type=script&setup=true&lang.ts
var He = ["viewBox", "preserveAspectRatio"], Ue = ["d", "stroke-opacity"], We = ["d"], Ge = /*#__PURE__*/ r(/* @__PURE__ */ _({
	__name: "StillConstellation",
	props: {
		nodes: {},
		aspect: {},
		link: { default: .045 },
		degree: { default: 3 },
		fit: { default: "meet" }
	},
	setup(e) {
		let t = e, n = m(() => Ve(t.nodes, t.aspect, t.link, t.degree)), r = m(() => `xMidYMid ${t.fit}`);
		return (e, t) => (x(), h("svg", {
			"data-slot": "still-constellation",
			class: "still-constellation",
			viewBox: `0 0 ${n.value.width} ${n.value.height}`,
			preserveAspectRatio: r.value,
			"aria-hidden": "true",
			focusable: "false"
		}, [(x(!0), h(p, null, w(n.value.edges, (e, t) => (x(), h("path", {
			key: t,
			d: e,
			"stroke-opacity": n.value.weights[t],
			class: "still-constellation__edges"
		}, null, 8, Ue))), 128)), g("path", {
			d: n.value.nodes,
			class: "still-constellation__nodes"
		}, null, 8, We)], 8, He));
	}
}), [["__scopeId", "data-v-6144fa90"]]);
//#endregion
export { ee as BASE_WIDTH, se as BURST_FIRE_THRESHOLD, Re as Constellation, z as DEFAULT_K_FLOOR, k as DEFAULT_PALETTE, re as DEFAULT_PARALLAX, I as DEFAULT_PINNED_DRIFT_DUR, F as DEFAULT_PINNED_DRIFT_FRAC, L as DEFAULT_PINNED_DRIFT_IDLE, R as DEFAULT_PINNED_DRIFT_JITTER, N as DEFAULT_WANDER_IDLE, P as DEFAULT_WANDER_JITTER, M as DEFAULT_WELL_CONFIG, ne as E_MAX, B as MAX_DEGREE, te as MAX_NODES, Ge as StillConstellation, A as WARP_RESPONSE, j as WARP_ZETA, be as appendPointerWeb, ye as buildEdges, ce as fireBurst, Q as kVisOf, Y as makePinnedDrift, U as nearestNode, xe as parallaxNodePos, J as pickWanderTarget, ae as readInteractionConfig, Se as readPalette, ge as refitField, he as seedField, G as setWarpTarget, _e as stepField, Z as stepPinnedDrift, me as stepWell, oe as warpSettled, W as warpStep, K as warpTo };
