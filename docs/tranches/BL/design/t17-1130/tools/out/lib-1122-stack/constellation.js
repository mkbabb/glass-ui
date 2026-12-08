import "./constellation.css";
import { t as e } from "./class-names-Cgi7eT1S.js";
import { t } from "./useReducedMotion-vCXA_vyM.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as r } from "./useCanvas2D-Dg5_U1me.js";
import { t as i } from "./usePointerVelocityField-Lx26_Yap.js";
import { t as a } from "./useRoutePointer-B8itM7Ka.js";
import { c as o, s } from "./pointerFieldMappings-DXwlU5uj.js";
import { a as c, t as l } from "./rendererStatus-BxUlBLVy.js";
import { n as u, t as d } from "./prng-2uS6J_A1.js";
import { Fragment as f, computed as p, createElementBlock as m, createElementVNode as h, defineComponent as g, getCurrentInstance as _, normalizeClass as v, onMounted as y, onUnmounted as b, openBlock as x, readonly as S, ref as C, renderList as w, shallowRef as T, unref as E, useTemplateRef as D, watch as O } from "vue";
//#region src/components/constellation/constants.ts
var k = 1280, A = {
	node: "#b4afa3",
	nodeDim: "#cdc8bd",
	line: "#1c1714",
	edgeAlpha: .22,
	edgeFocusAlpha: .34,
	alpha: .8,
	accent: "#b35030",
	edgeFloor: 0,
	edgeAccentAlpha: .3
}, j = .55, ee = 1, M = {
	gain: 19e3,
	reach: 340,
	ramp: 8,
	maxSpeed: 4,
	soften: 8,
	holdMs: 140
}, N = 8e3, P = 8e3, F = .14, I = 2600, L = 6e3, te = 8e3, R = .72, z = 256, B = 12, V = 256 * 12, H = 0, U = 1.6, W = 1.6;
//#endregion
//#region src/components/constellation/constellationInteraction.ts
function ne(e) {
	let t = {
		response: j,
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
	return t.response = a("--constellation-warp-response", j), t.zeta = a("--constellation-warp-zeta", 1), n.gain = a("--constellation-well-gain", M.gain), n.reach = a("--constellation-well-reach", M.reach), n.ramp = a("--constellation-well-ramp", M.ramp), n.maxSpeed = a("--constellation-well-max-speed", M.maxSpeed), n.holdMs = a("--constellation-well-hold-ms", M.holdMs), r.minIdle = a("--constellation-wander-idle", N), r.jitter = a("--constellation-wander-jitter", P), {
		warp: t,
		well: n,
		wander: r
	};
}
var G = .05;
function K(e, t, n, r = -1) {
	let { nodes: i } = e, a = -1, o = Infinity;
	for (let e = 0; e < i.length; e++) {
		if (e === r) continue;
		let s = i[e], c = s.x - t, l = s.y - n, u = c * c + l * l;
		u < o && (o = u, a = e);
	}
	return a;
}
function re(e, t) {
	let { warp: n, nodes: r } = e;
	if (!n || n.targetIdx < 0 || n.targetIdx >= r.length || !(t > 0)) return;
	let i = Math.min(t, G), a = e.warpCfg?.response ?? .55, o = e.warpCfg?.zeta ?? 1, s = 2 * Math.PI / a, c = r[n.targetIdx], l = -2 * o * s * n.vx - s * s * (n.x - c.x), u = -2 * o * s * n.vy - s * s * (n.y - c.y);
	n.vx += l * i, n.vy += u * i, n.x += n.vx * i, n.y += n.vy * i;
}
function q(e, t) {
	let { warp: n, nodes: r } = e;
	if (t < 0 || t >= r.length) {
		n.targetIdx = -1, e.focalIndex = -1;
		return;
	}
	e.focalIndex = t, n.targetIdx = t;
}
function J(e, t, n) {
	let r = K(e, t, n, -1);
	if (r >= 0 && r === e.focalIndex) return e.focalIndex;
	let i = K(e, t, n, e.focalIndex);
	return i < 0 ? -1 : (q(e, i), i);
}
var ie = 24;
function Y(e) {
	let { warp: t, nodes: n } = e;
	if (!t || t.targetIdx < 0 || t.targetIdx >= n.length) return !0;
	let r = n[t.targetIdx];
	return Math.hypot(t.x - r.x, t.y - r.y) < ie;
}
function ae(e, t) {
	let n = e.nodes.length;
	if (n <= 1) return e.focalIndex;
	let r = e.focalIndex;
	if (r < 0 || r >= n) return Math.floor(t() * n) % n;
	let i = Math.floor(t() * (n - 1));
	return i < r ? i : i + 1;
}
function oe(e = {}) {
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
function se(e) {
	return e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function ce(e, t, n) {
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
	let a = Math.min((t - r.legStart) / r.durMs, 1), o = se(a);
	i.x = r.fromX + (r.toX - r.fromX) * o, i.y = r.fromY + (r.toY - r.fromY) * o, a >= 1 && (r.legStart = -1, r.nextAt = t + r.minIdle + n() * r.jitter);
}
var le = .45;
function ue(e, t, n, r) {
	return n >= .45 ? (J(e, t.x, t.y), r.push({
		x: e.warp.x,
		y: e.warp.y,
		start: -1
	}), !0) : !1;
}
//#endregion
//#region src/components/constellation/constellationWell.ts
var de = .001, fe = .6, pe = 11, me = 22, he = .05;
function ge(e, t, n, r) {
	let i = e.well;
	if (!i || !(r > 0)) return;
	let a = Math.min(r, he), o = i.cfg, s = i.target > 0 ? o.ramp : me, c = Math.min(s * a, 1);
	i.strength += (i.target - i.strength) * c, i.strength < de && (i.strength = i.target <= 0 ? 0 : i.strength);
	let { nodes: l } = e, u = o.reach * t, d = u * u, f = o.maxSpeed * t, p = i.target > 0 ? fe : pe, m = Math.min(p * a, 1), h = i.strength > de && i.x >= 0, g = e.pinnedIndex;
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
function _e(e, t, n, r, i) {
	let a = [];
	for (let o = 0; o < t; o++) {
		let t = e() * Math.PI * 2;
		a.push({
			x: e() * n,
			y: e() * r,
			vx: Math.cos(t) * i,
			vy: Math.sin(t) * i,
			r: U + e() * W,
			dim: e() < .45,
			z: e()
		});
	}
	return a;
}
function X(e, t, n) {
	if (!(t > 0) || !(n > 0) || t === e.w && n === e.h) return;
	let r = e.w / t, i = e.h / n;
	for (let t of e.nodes) t.x *= r, t.y *= i;
	e.warp.x *= r, e.warp.y *= i;
}
function ve(e, t, n, r, i = 0, a = 0, o = Math.random, s = null) {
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
	if (ge(e, t, n, i), ce(e, a, o), re(e, i), e.warpAutoRelease && e.warp.targetIdx >= 0 && Y(e) && (e.warp.targetIdx = -1), e.wander && a > 0) {
		let t = e.wander;
		t.nextAt < 0 ? t.nextAt = a + t.minIdle + o() * t.jitter : a >= t.nextAt && Y(e) && (q(e, ae(e, o)), t.nextAt = a + t.minIdle + o() * t.jitter);
	}
}
function Z(e, t) {
	return !(t > 0) || e >= t ? 0 : 1 - e / t;
}
function ye(e, t, n = -1, r = Infinity) {
	let { nodes: i, k: a } = e, o = t * a, s = o * o, c = [];
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		for (let r = e + 1; r < i.length; r++) {
			let a = i[r], o = t.x - a.x, l = t.y - a.y, u = o * o + l * l;
			if (u > s) continue;
			let d = Z(u, s), f = +(n >= 0 && (e === n || r === n));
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
			alpha: Z(o, c),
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
	if (typeof window > "u") return { ...A };
	let t = getComputedStyle(e), n = (e, n) => t.getPropertyValue(e).trim() || n, r = (e, n) => {
		let r = Number.parseFloat(t.getPropertyValue(e));
		return Number.isFinite(r) ? r : n;
	};
	return {
		node: n("--constellation-node", A.node),
		nodeDim: n("--constellation-node-dim", A.nodeDim),
		line: n("--constellation-line", A.line),
		accent: n("--constellation-accent", A.accent),
		alpha: r("--constellation-alpha", A.alpha),
		edgeAlpha: r("--constellation-edge-alpha", A.edgeAlpha),
		edgeFocusAlpha: r("--constellation-edge-focus-alpha", A.edgeFocusAlpha),
		edgeAccentAlpha: r("--constellation-edge-accent-alpha", A.edgeAccentAlpha),
		edgeFloor: r("--constellation-edge-floor", A.edgeFloor)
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
	a.pinnedDrift = r ? oe(r === !0 ? {} : r) : void 0;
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
}, ke = .5, Ae = 0;
function je(e, n, a, f = {}) {
	let m = f.routePointer, h = Math.min(e.count ?? 64, 256), g = e.link ?? 132, v = .16, x = e.seed, w = e.warpOnClick ?? !1, E = e.wander ?? !1, D = e.gravityWell || (m ? { ...Oe } : !1), O = e.pinned ?? !1, j = e.pinnedDrift ?? !1, ee = e.warpAutoRelease ?? !1, M = p(() => x === void 0 ? Math.random : u(typeof x == "string" ? d(x) : x)), N = _()?.vnode.props?.freeze, P = () => typeof window < "u" && /[?&](export|print|freeze)\b/.test(window.location.search), F = p(() => N === void 0 ? P() : N === !0 || N === ""), { field: I, wanderOverride: L, wellOverride: te } = De(E, D, O, j, ee), R = {
		x: -1,
		y: -1
	}, z = [], B = C(null), H = i(m ? {
		respectReducedMotion: !0,
		halfLifeMs: 600,
		mass: 1.3,
		damping: .9,
		attractorResponse: .5
	} : { respectReducedMotion: !0 }), U = T(c("canvas2d")), W = null, G = () => H.dispose();
	return b(() => G()), y(() => {
		let i = a.value;
		if (!i) return;
		let c = { ...A }, u = !0, d = !1, f = -1, p = !1, _, y = () => W?.reducedMotion ?? t(), b = (e) => {
			let t = i.getBoundingClientRect();
			if (!t.width || !t.height) return null;
			let n = (e.clientX - t.left) / t.width, r = (e.clientY - t.top) / t.height;
			return n < 0 || r < 0 || n > 1 || r > 1 ? null : {
				x: n * I.w,
				y: r * I.h
			};
		};
		B.value = b;
		let x = () => {
			_ !== void 0 && clearTimeout(_), _ = void 0, I.well && (I.well.target = 0), W?.wake();
		}, S = n.value ?? i, C = [], T = (e, t) => {
			S.addEventListener(e, t), C.push([e, t]);
		};
		!m && !F.value && (T("pointerenter", (() => {
			H.onPointerEnter(), W?.wake();
		})), T("pointermove", ((t) => {
			if (y()) return;
			H.onPointerMove(t);
			let n = b(t);
			e.pointerReactive !== !1 && n ? (R.x = n.x, R.y = n.y) : (R.x = -1, R.y = -1), I.well?.target && n && (I.well.x = n.x, I.well.y = n.y), W?.wake();
		})), T("pointerleave", (() => {
			H.onPointerLeave(), R.x = -1, R.y = -1, x();
		})), T("pointerdown", ((t) => {
			if (y()) return;
			let n = b(t);
			n && (e.pointerReactive !== !1 && z.push({
				...n,
				start: -1
			}), w && J(I, n.x, n.y), e.gravityWell && I.well && (I.well.x = n.x, I.well.y = n.y, _ = setTimeout(() => {
				I.well && (I.well.target = 1), W?.wake();
			}, I.well.cfg.holdMs)), W?.wake());
		})), T("pointerup", x), T("pointercancel", x), (w || e.gravityWell) && (T("keydown", ((t) => {
			if (t.repeat || t.key !== "Enter" && t.key !== " " || y()) return;
			t.preventDefault();
			let n = I.w / 2, r = I.h / 2;
			w && J(I, n, r), e.gravityWell && I.well && (I.well.x = n, I.well.y = r, I.well.target = 1), W?.wake();
		})), T("keyup", ((e) => {
			(e.key === "Enter" || e.key === " ") && x();
		}))));
		let E = typeof MutationObserver > "u" ? null : new MutationObserver(() => {
			u = !0, F.value ? W?.resume("manual") : W?.wake();
		});
		E?.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["class"]
		}), W = r({
			canvas: a,
			respectReducedMotion: !0,
			setup: () => ({ render(t, n) {
				let r = Math.min(window.devicePixelRatio || 1, 2), a = i.width ? i.width / r : k, l = i.height ? i.height / r : 720, _ = a / k;
				I.canvas = i, I.dpr = r;
				let b = Number.parseFloat(getComputedStyle(i).getPropertyValue("--constellation-k-floor"));
				if (I.kFloor = Number.isFinite(b) ? b : void 0, I.w !== a || I.h !== l) {
					let e = I.w, t = I.h;
					if (I.w = a, I.h = l, I.k = _, I.nodes.length ? X(I, e, t) : (I.nodes = _e(M.value, h, a, l, v), I.warp.x = a / 2, I.warp.y = l / 2), !d) {
						d = !0;
						let e = ne(i);
						I.warpCfg = e.warp, I.well && (I.well.cfg = {
							...e.well,
							...te
						}), I.wander && (I.wander.minIdle = L.minIdle ?? e.wander.minIdle, I.wander.jitter = L.jitter ?? e.wander.jitter);
					}
				}
				I.k = _, u &&= (c = Se(i), !1);
				let x = F.value || y(), S = f < 0 ? 0 : n - f, C = S / 1e3;
				if (f = n, x && I.well && (I.well.strength = 0, I.well.target = 0, I.well.x = -1, I.well.y = -1), m && !x) {
					let e = m(), t = !1;
					if (e?.active) {
						let n = i.getBoundingClientRect();
						if (n.width && n.height) {
							let r = (e.x * window.innerWidth - n.left) / n.width, i = (e.y * window.innerHeight - n.top) / n.height;
							t = r >= 0 && r <= 1 && i >= 0 && i <= 1, t && H.setPointer(r, i);
						}
					}
					H.setActive(t);
				}
				if (H.tick(x ? 0 : S), m && I.well && !x) {
					let e = s(o(H));
					I.well.x = e.x * a, I.well.y = e.y * l, I.well.target = e.engagement * ke;
				}
				let w = e.pointerReactive !== !1, T = w ? R : null, E = null;
				if (T && !x) {
					let e = H.velocity.value;
					E = {
						x: e.x * a / 60,
						y: e.y * l / 60
					}, R.x >= 0 && ue(I, R, H.burst.value, z);
				}
				x || ve(I, _, v, T, C, n, M.value, E);
				let D = e.accentEdges ? I.pinnedIndex >= 0 ? I.pinnedIndex : I.focalIndex : -1, O = ye(I, g, D, V);
				w && !x && be(O, I, g, R, V);
				let A = e.opacityCeiling ?? 1;
				if (t.clearRect(0, 0, a, l), Ce(t, I, O, c, A), we(t, I, c, A, T, 0), w && !x && (Te(t, I, R, c, A), Ee(t, I, n, z, c, A)), e.drawOverlay) {
					t.save();
					try {
						e.drawOverlay(t, I, x ? Ae : n);
					} finally {
						t.restore();
					}
				}
				F.value && W && !p && (p = !0, queueMicrotask(() => {
					p = !1, W?.suspend("manual");
				}));
			} })
		}), U.value = l(), G = () => {
			_ !== void 0 && clearTimeout(_), E?.disconnect();
			for (let [e, t] of C) S.removeEventListener(e, t);
			H.dispose(), W?.dispose(), W = null;
		};
	}), {
		field: I,
		isFrozen: F,
		warpTo(e, t) {
			if (F.value) return -1;
			let n = typeof e == "number" && typeof t == "number" ? B.value?.({
				clientX: e,
				clientY: t
			}) : e;
			if (!n) return -1;
			let r = J(I, n.x, n.y);
			return W?.wake(), r;
		},
		holdWellAt(e, t) {
			return !I.well || F.value ? !1 : (I.well.x = e, I.well.y = t, I.well.target = 1, W?.wake(), !0);
		},
		releaseWell() {
			I.well && (I.well.target = 0, W?.wake());
		},
		warpSettled: () => Y(I),
		pinNode(e) {
			I.pinnedIndex = e, I.pinnedDrift && (I.pinnedDrift.nextAt = -1), W?.wake();
		},
		rendererStatus: S(U)
	};
}
//#endregion
//#region src/components/constellation/Constellation.vue?vue&type=script&setup=true&lang.ts
var Me = [
	"role",
	"tabindex",
	"aria-label"
], Ne = /*#__PURE__*/ n(/* @__PURE__ */ g({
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
		freeze: { type: Boolean },
		backgroundInteractive: {
			type: Boolean,
			default: !1
		},
		class: {},
		drawOverlay: {}
	},
	emits: ["rendererStatus"],
	setup(t, { expose: n, emit: r }) {
		let i = r, o = t, s = D("hostRef"), c = D("canvasRef"), l = a(), u = o.backgroundInteractive ? () => ({
			x: l.pointer.value.x,
			y: l.pointer.value.y,
			active: l.active.value
		}) : void 0, d = p(() => !o.backgroundInteractive && (o.warpOnClick || !!o.gravityWell)), f = p(() => o.warpOnClick && o.gravityWell ? "Move the constellation focal point or pull the field" : o.gravityWell ? "Pull the constellation field" : "Move the constellation focal point"), g = je(o, s, c, { routePointer: u });
		return O(g.rendererStatus, (e) => i("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		}), n(g), (t, n) => (x(), m("div", {
			ref_key: "hostRef",
			ref: s,
			class: v(E(e)("constellation", o.class)),
			role: d.value ? "button" : void 0,
			tabindex: d.value ? 0 : void 0,
			"aria-label": d.value ? f.value : void 0
		}, [h("canvas", {
			ref_key: "canvasRef",
			ref: c,
			class: "constellation-canvas",
			"aria-hidden": "true"
		}, null, 512)], 10, Me));
	}
}), [["__scopeId", "data-v-44accf4d"]]), Pe = 1e3, Fe = 3, $ = (e) => (Math.round(e * 10) / 10).toString();
function Ie(e, t, n, r = 3) {
	let i = Pe, a = Pe / (t > 0 ? t : 1), o = n * i, s = o * o, c = e.map(([e, t]) => [e * i, t * a]), l = c.map(([e, t]) => `M${$(e)} ${$(t)}h0`).join(""), u = [];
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
		let i = Z(e, s);
		if (i <= 0) continue;
		d[t] += 1, d[n] += 1;
		let a = Math.min(Fe - 1, Math.floor(i * Fe)), [o, l] = c[t], [u, p] = c[n];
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
var Le = ["viewBox", "preserveAspectRatio"], Re = ["d", "stroke-opacity"], ze = ["d"], Be = /*#__PURE__*/ n(/* @__PURE__ */ g({
	__name: "StillConstellation",
	props: {
		nodes: {},
		aspect: {},
		link: { default: .045 },
		degree: { default: 3 },
		fit: { default: "meet" }
	},
	setup(e) {
		let t = e, n = p(() => Ie(t.nodes, t.aspect, t.link, t.degree)), r = p(() => `xMidYMid ${t.fit}`);
		return (e, t) => (x(), m("svg", {
			"data-slot": "still-constellation",
			class: "still-constellation",
			viewBox: `0 0 ${n.value.width} ${n.value.height}`,
			preserveAspectRatio: r.value,
			"aria-hidden": "true",
			focusable: "false"
		}, [(x(!0), m(f, null, w(n.value.edges, (e, t) => (x(), m("path", {
			key: t,
			d: e,
			"stroke-opacity": n.value.weights[t],
			class: "still-constellation__edges"
		}, null, 8, Re))), 128)), h("path", {
			d: n.value.nodes,
			class: "still-constellation__nodes"
		}, null, 8, ze)], 8, Le));
	}
}), [["__scopeId", "data-v-6144fa90"]]);
//#endregion
export { k as BASE_WIDTH, le as BURST_FIRE_THRESHOLD, Ne as Constellation, R as DEFAULT_K_FLOOR, A as DEFAULT_PALETTE, H as DEFAULT_PARALLAX, I as DEFAULT_PINNED_DRIFT_DUR, F as DEFAULT_PINNED_DRIFT_FRAC, L as DEFAULT_PINNED_DRIFT_IDLE, te as DEFAULT_PINNED_DRIFT_JITTER, N as DEFAULT_WANDER_IDLE, P as DEFAULT_WANDER_JITTER, M as DEFAULT_WELL_CONFIG, V as E_MAX, B as MAX_DEGREE, z as MAX_NODES, Be as StillConstellation, j as WARP_RESPONSE, ee as WARP_ZETA, be as appendPointerWeb, ye as buildEdges, ue as fireBurst, Q as kVisOf, oe as makePinnedDrift, K as nearestNode, xe as parallaxNodePos, ae as pickWanderTarget, ne as readInteractionConfig, Se as readPalette, X as refitField, _e as seedField, q as setWarpTarget, ve as stepField, ce as stepPinnedDrift, ge as stepWell, Y as warpSettled, re as warpStep, J as warpTo };
