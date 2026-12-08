import "./fourier-field.css";
import { t as e } from "./exitClock-CuEbxsmP.js";
import { n as t } from "./springPresets-Cbe0Voqg.js";
import { n } from "./useResolveTokenColor-B2FfJnd9.js";
import { t as r } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as i } from "./usePointerVelocityField-Lx26_Yap.js";
import { i as a } from "./dark-Co8f8KJv.js";
import { cssToOklch as o, gamutMapStop as s, oklchToLinear as c } from "./color.js";
import { FOURIER_FIGURES as l, FOURIER_FIGURE_KEYS as u, comp as d, dftFromPoints as f, makeEllipticSpectrum as p, makeHarmonicFigure as m, partialSumAt as h, positionsAt as g } from "./fourier-math.js";
import { n as _, t as v } from "./configEase-COM_cbnx.js";
import { a as y } from "./rendererStatus-BxUlBLVy.js";
import { n as b, t as x } from "./prng-2uS6J_A1.js";
import { n as S, r as C } from "./color.wgsl-B-qDJ_OM.js";
import { computed as w, createElementBlock as T, createElementVNode as E, defineComponent as D, normalizeClass as O, onMounted as k, onScopeDispose as A, openBlock as j, readonly as M, shallowRef as N, useTemplateRef as P, watch as F } from "vue";
var I = .5, L = 720;
function R(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
	for (let a = 0; a < L; a++) {
		let [o, s] = h(e, a / L);
		o < t && (t = o), s < n && (n = s), o > r && (r = o), s > i && (i = s);
	}
	return isFinite(t) ? {
		minX: t,
		minY: n,
		maxX: r,
		maxY: i
	} : {
		minX: 0,
		minY: 0,
		maxX: 0,
		maxY: 0
	};
}
function z(e) {
	let t = e.find((e) => e.index === 0), n = t ? [t.coefficient[0], t.coefficient[1]] : [0, 0], r = e.filter((e) => e.index !== 0).slice().sort((e, t) => t.amplitude - e.amplitude);
	if (r.length === 0) return B([d(1, .5, 0)], n);
	let i = R(r), a = Math.max(i.maxX - i.minX, 1e-6), o = Math.max(i.maxY - i.minY, 1e-6), s = 856 / Math.hypot(a, o), c = r.filter((e) => 2 * e.amplitude * s >= I);
	return B(c.length > 0 ? c : [r[0]], n);
}
function B(e, t) {
	let n = R(e), r = Math.max(n.maxX - n.minX, 1e-6), i = Math.max(n.maxY - n.minY, 1e-6), a = 0;
	for (let t of e) a += t.amplitude;
	return {
		terms: e,
		dc: t,
		halfSpanX: r / 2,
		halfSpanY: i / 2,
		centerX: (n.minX + n.maxX) / 2,
		centerY: (n.minY + n.maxY) / 2,
		diagonal: Math.hypot(r, i),
		chainReach: a
	};
}
//#endregion
//#region src/components/fourier-field/constants.ts
var V = .1, H = .22, U = .11, ee = .35, te = .4, ne = .5, re = .15, W = 1 / 64, ie = 1 / 8, ae = {
	source: "elliptic",
	harmonics: 6,
	showMachine: !0,
	rainbowChain: !0,
	trailArc: .43,
	markStroke: 8,
	inkOffset: .7,
	squash: .55,
	glow: .14,
	intensity: 1,
	richness: .5,
	speed: 1,
	palette: [{
		L: .62,
		C: .19,
		h: 34
	}, {
		L: .86,
		C: .06,
		h: 70
	}],
	respectReducedMotion: !0
}, G = t("world"), K = 2 * Math.PI / G.response, oe = G.dampingFraction, se = .22, ce = .06, le = ne * K * K;
function ue() {
	let e = 0, t = 0, n = 0, r = !0;
	function i(e) {
		!Number.isFinite(e) || e === 0 || (n = Math.min(Math.abs(e), le) * Math.sign(e));
	}
	function a(e) {
		if (t === 0 && n === 0) return;
		let r = -K * K * t - 2 * oe * K * n;
		n += r * e, t += n * e, Math.abs(t) < 1e-4 && Math.abs(n) < 1e-4 && (t = 0, n = 0);
	}
	return {
		get headT() {
			return e;
		},
		get momentum() {
			return t;
		},
		step(o) {
			if (o.frozen) return t = 0, n = 0, 0;
			let s = Math.min(Math.max(o.dt, 0), .05), c = o.speed / 16;
			return o.engaged ? (c += o.scrubVelocity * re, r && o.burst >= se ? (r = !1, i(o.burst * 4 * Math.sign(o.scrubVelocity || 1))) : !r && o.burst <= ce && (r = !0)) : r = !0, c = Math.max(0, c + t), e = (e + c * s) % 1, e < 0 && (e += 1), a(s), c;
		},
		set(t) {
			e = (t % 1 + 1) % 1;
		},
		flick(e) {
			i(e);
		}
	};
}
//#endregion
//#region src/components/fourier-field/shaders/compute.wgsl.ts
var de = "\nconst TAU: f32 = 6.283185307179586;\n\nstruct Phasor {\n  // (re, im, index, _pad)\n  data: vec4<f32>,\n};\n\nstruct ComputeUniforms {\n  // c0: (headT, trailArc, _pad, _pad)\n  c0: vec4<f32>,\n  // ints: (harmonicN, sampleCount, termCount, _pad)\n  ints: vec4<i32>,\n};\n\n@group(0) @binding(0) var<uniform> u: ComputeUniforms;\n@group(0) @binding(1) var<storage, read> phasors: array<Phasor>;\n// curveSamples[i] = (x, y, age, _pad) in MODEL space\n@group(0) @binding(2) var<storage, read_write> curveSamples: array<vec4<f32>>;\n// chainTips[k] = (x, y, _pad, _pad) in MODEL space\n@group(0) @binding(3) var<storage, read_write> chainTips: array<vec4<f32>>;\n\n// The truncated inverse DFT at parameter t over the first n terms — the transcription of\n// math.ts partialSumAt:  c += vec2(re*cos - im*sin, re*sin + im*cos), angle = TAU*index*t.\nfn partialSumAt(t: f32, n: i32) -> vec2<f32> {\n  var c = vec2<f32>(0.0, 0.0);\n  let lim = min(n, i32(arrayLength(&phasors)));\n  for (var i = 0; i < lim; i = i + 1) {\n    let p = phasors[i].data;\n    let angle = TAU * p.z * t;\n    let cs = cos(angle);\n    let sn = sin(angle);\n    c = c + vec2<f32>(p.x * cs - p.y * sn, p.x * sn + p.y * cs);\n  }\n  return c;\n}\n\n@compute @workgroup_size(64)\nfn cs_main(@builtin(global_invocation_id) gid: vec3<u32>) {\n  let i = i32(gid.x);\n  let headT = u.c0.x;\n  let trailArc = u.c0.y;\n  let harmonicN = u.ints.x;\n  let sampleCount = u.ints.y;\n\n  // ── The comet body ──\n  if (i < sampleCount) {\n    let denom = max(f32(sampleCount - 1), 1.0);\n    let frac = f32(i) / denom;                  // 0 = head, 1 = tail\n    let age = 1.0 - frac;                       // 1 = head, 0 = tail\n    var t = headT - trailArc * frac;\n    t = t - floor(t);                           // fract -> [0,1)\n    let pt = partialSumAt(t, harmonicN);\n    curveSamples[i] = vec4<f32>(pt.x, pt.y, age, 0.0);\n  }\n\n  // ── The chain tips (k = 0..N). chainTips[0] is the origin. ──\n  if (i <= harmonicN && i < i32(arrayLength(&chainTips))) {\n    let tip = partialSumAt(headT, i);\n    chainTips[i] = vec4<f32>(tip.x, tip.y, 0.0, 0.0);\n  }\n}\n", fe = `
// 0 chain · 1 trail · 2 head — a pipeline-overridable constant, three pipelines, one module.
override LAYER: i32 = 0;

// THE SPLICE CONTRACT, honoured. OKLCH_MATRICES_WGSL states it at color.wgsl.ts:52-53 —
// "PI must be in scope (the consumer defines it first, as the GLSL chunk requires)" — and
// spends it at :105 folding the OKLCh hue to [0, 2pi). This module splices that chunk
// below and defined PI nowhere, so every CreateShaderModule on this source failed
// validation with "unresolved value 'PI'" and the stage painted NOTHING. The two other
// WGSL primaries carry the same line for the same reason (aurora.wgsl.ts:49,
// metaball.wgsl.ts:53); this is that house idiom, not a local patch. The CLASS is gated
// by tests/components/fourier-field/wgsl-splice-contract.test.ts, which resolves every
// assembled module against the chunks it splices.
const PI: f32 = 3.141592653589793;

const TANGENT_EPS: f32 = 1e-4;
const SPEED_REF_HALFWIDTHS: f32 = 6.0;
// The trail's taper: the mark keeps this fraction of its width at the oldest tail.
const TAIL_TAPER: f32 = 0.55;

struct RenderUniforms {
  // r0: (centerX, centerY, scale, aspect)
  r0: vec4<f32>,
  // r1: (markHalf, inkOffsetStrokes, scaffoldFrac, edgeMargin)
  r1: vec4<f32>,
  // r2: (peakAlpha, glow, squash, trailFadeExp)
  r2: vec4<f32>,
  // r3: (trailFloor, hueSweep, ringStrokeModel, showMachine)
  r3: vec4<f32>,
  // ink: (linear rgb, rainbowChain)
  ink: vec4<f32>,
  // head: (linear rgb, _pad)
  head: vec4<f32>,
  // ints: (sampleCount, lutSize, chainCount, _pad)
  ints: vec4<i32>,
  // the CPU-resolved linear-sRGB ramp — the length is the TS constant, not a second copy
  lut: array<vec4<f32>, 16>,
};

@group(0) @binding(0) var<uniform> u: RenderUniforms;
@group(0) @binding(1) var<storage, read> curveSamples: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> chainTips: array<vec4<f32>>;

${S}
${C}

// Read the CPU-resolved ramp. No colour-space conversion happens here — the LUT already
// carries the chroma floor and the gamut map.
fn sampleRamp(t: f32) -> vec3<f32> {
  let n = u.ints.y;
  let ft = clamp(t, 0.0, 1.0) * f32(n - 1);
  let i0 = i32(floor(ft));
  let i1 = min(i0 + 1, n - 1);
  return mix(u.lut[i0].rgb, u.lut[i1].rgb, ft - f32(i0));
}

// The chain's hue sweep, taken ONCE PER INSTANCE in the vertex stage: the ramp entry for
// this arm, rotated about the palette anchor by ±hueSweep. Anchored warm, the sweep is
// bounded by its own arithmetic — it cannot arrive anywhere the palette is not.
fn chainTint(seg: f32) -> vec3<f32> {
  let base = sampleRamp(seg * 0.6);
  if (u.ink.w < 0.5) { return base; }
  let lab = LMS_TO_OKLAB * cbrt3(LINEAR_SRGB_TO_LMS * base);
  let lch = oklabToOklch(lab);
  let swept = vec3<f32>(lch.x, lch.y, lch.z + mix(-u.r3.y, u.r3.y, clamp(seg, 0.0, 1.0)));
  return oklabToLinearSrgb(oklchToOklab(swept));
}

fn segDist(p: vec2<f32>, a: vec2<f32>, b: vec2<f32>) -> f32 {
  let pa = p - a;
  let ba = b - a;
  let h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  return length(pa - ba * h);
}

// The head's travel frame + its volume-preserving anisotropic metric.
struct HeadFrame { T: vec2<f32>, sHat: f32, };
fn headFrame(head: vec2<f32>, back: vec2<f32>, halfW: f32) -> HeadFrame {
  let d = head - back;
  let s = length(d);
  var out: HeadFrame;
  if (s <= TANGENT_EPS) {
    out.T = vec2<f32>(1.0, 0.0);
    out.sHat = 0.0;
    return out;
  }
  out.T = d / s;
  out.sHat = clamp(s / max(halfW * SPEED_REF_HALFWIDTHS, 1e-6), 0.0, 1.0);
  return out;
}

fn headAniso(p: vec2<f32>, head: vec2<f32>, fr: HeadFrame, k: f32) -> f32 {
  let g = 1.0 + k * fr.sHat;
  let n = vec2<f32>(-fr.T.y, fr.T.x);
  let rel = p - head;
  return length(vec2<f32>(dot(rel, fr.T) / g, dot(rel, n) * g));
}

fn quadCorner(vi: u32) -> vec2<f32> {
  var c = array<vec2<f32>, 6>(
    vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
    vec2<f32>(0.0, 1.0), vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0),
  );
  return c[vi];
}

struct VSOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) p: vec2<f32>,
  @location(1) a: vec2<f32>,
  @location(2) b: vec2<f32>,
  // (age, strokeHalf, drawRing)
  @location(3) seg: vec3<f32>,
  @location(4) @interpolate(flat) tint: vec3<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vi: u32, @builtin(instance_index) inst: u32) -> VSOut {
  let corner = quadCorner(vi);
  let center = u.r0.xy;
  let scale = max(u.r0.z, 1e-6);
  let aspect = max(u.r0.w, 1e-4);
  let markHalf = u.r1.x;
  let margin = u.r1.w;

  var a = vec2<f32>(0.0);
  var b = vec2<f32>(0.0);
  var strokeHalf = markHalf;
  var age = 0.0;
  var drawRing = 0.0;
  var tint = vec3<f32>(0.0);
  var isCapsule = true;
  var ext = markHalf;

  if (LAYER == 0) {
    // CHAIN — the AABB around this arm's own orbit (radius = |b − a| = |c_k|).
    a = chainTips[inst].xy;
    b = chainTips[inst + 1u].xy;
    let radius = length(b - a);
    // THE RING LAW, asked of the live stage: a circle narrower than its own line is a blob.
    if (2.0 * radius >= u.r3.z) { drawRing = 1.0; }
    strokeHalf = markHalf * u.r1.z;
    tint = chainTint(f32(inst) / max(f32(u.ints.z) - 1.0, 1.0));
    ext = radius + strokeHalf * 2.0;
    isCapsule = false;
  } else if (LAYER == 1) {
    // TRAIL — the curve capsule, padded for the ink's own offset.
    a = curveSamples[inst].xy;
    b = curveSamples[inst + 1u].xy;
    age = max(curveSamples[inst].z, curveSamples[inst + 1u].z);
    tint = sampleRamp(1.0 - age);
    ext = markHalf * (1.0 + 2.0 * max(u.r1.y, 0.0));
    isCapsule = true;
  } else {
    // HEAD — centred on the newest curve sample; the AABB is the halo.
    a = curveSamples[0].xy;
    b = curveSamples[1].xy;
    tint = u.head.rgb;
    ext = markHalf * 5.0;
    isCapsule = false;
  }
  ext = ext + margin;

  var pos: vec2<f32>;
  if (isCapsule) {
    let d = b - a;
    let len = length(d);
    var dir = vec2<f32>(1.0, 0.0);
    if (len > 1e-6) { dir = d / len; }
    let perp = vec2<f32>(-dir.y, dir.x);
    pos = mix(a - dir * ext, b + dir * ext, corner.x) + perp * (corner.y * 2.0 - 1.0) * ext;
  } else {
    pos = a + (corner * 2.0 - vec2<f32>(1.0)) * ext;
  }

  var out: VSOut;
  out.pos = vec4<f32>((pos.x - center.x) * scale / aspect, (pos.y - center.y) * scale, 0.0, 1.0);
  out.p = pos;
  out.a = a;
  out.b = b;
  out.seg = vec3<f32>(age, strokeHalf, drawRing);
  out.tint = tint;
  return out;
}

@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
  let p = in.p;
  let aa = max(fwidth(p.x) + fwidth(p.y), 1e-5) * 0.75;
  let peak = u.r2.x;
  let glow = u.r2.y;
  let squash = u.r2.z;
  let fadeExp = u.r2.w;
  let trailFloor = u.r3.x;
  let markHalf = u.r1.x;
  let strokeHalf = in.seg.y;
  let age = in.seg.x;
  let a = in.a;
  let b = in.b;

  if (LAYER == 0) {
    // ── THE MACHINE — ring (conditionally), arm, joint dot; one scaffold rung ──
    let radius = length(b - a);
    var m = 0.0;
    if (in.seg.z > 0.5) {
      let dRing = abs(length(p - a) - radius);
      m = max(m, 1.0 - smoothstep(strokeHalf, strokeHalf + aa, dRing));
    }
    m = max(m, 1.0 - smoothstep(strokeHalf, strokeHalf + aa, segDist(p, a, b)));
    // The joint dot is the mark's own diameter — the machine's one solid rung.
    m = max(m, 1.0 - smoothstep(markHalf, markHalf + aa, length(p - a)));
    let alpha = clamp(m, 0.0, 1.0) * peak;
    let rgb = clamp(linearToSrgb(in.tint), vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(rgb * alpha, alpha);
  } else if (LAYER == 1) {
    // ── THE CURVE — ink under mark, composited at α1, then ONE envelope ──
    let taper = TAIL_TAPER + (1.0 - TAIL_TAPER) * age;
    let half = markHalf * taper;
    // The ink rides THIS segment's own tangent, opposite the travel: the head runs from
    // b toward a, so the ink lands behind at (b − a).
    var dir = vec2<f32>(1.0, 0.0);
    let d = b - a;
    let len = length(d);
    if (len > 1e-6) { dir = d / len; }
    let off = dir * (markHalf * 2.0 * u.r1.y);

    let aMark = 1.0 - smoothstep(half, half + aa, segDist(p, a, b));
    let aInk = 1.0 - smoothstep(half, half + aa, segDist(p, a + off, b + off));

    let markRgb = clamp(linearToSrgb(in.tint), vec3<f32>(0.0), vec3<f32>(1.0));
    let inkRgb = clamp(linearToSrgb(u.ink.rgb), vec3<f32>(0.0), vec3<f32>(1.0));

    // Mark OVER ink, both fully opaque where they cover — the pair, then the envelope.
    let aPair = aMark + aInk * (1.0 - aMark);
    let rgbPair = markRgb * aMark + inkRgb * aInk * (1.0 - aMark);
    let env = peak * max(pow(max(age, 0.0), fadeExp), trailFloor);
    return vec4<f32>(rgbPair * env, aPair * env);
  } else {
    // ── THE HEAD — palette-lifted core over its own halo. Light-led, never white. ──
    let fr = headFrame(a, b, markHalf);
    let dHead = headAniso(p, a, fr, squash);
    let coreR = markHalf * 1.5;
    let haloR = coreR * 3.0;
    let rgb = clamp(linearToSrgb(in.tint), vec3<f32>(0.0), vec3<f32>(1.0));
    let halo = (1.0 - smoothstep(0.0, haloR, dHead)) * glow;
    let core = (1.0 - smoothstep(coreR, coreR + aa, dHead)) * peak;
    let alpha = clamp(max(core, halo), 0.0, 1.0);
    return vec4<f32>(rgb * alpha, alpha);
  }
}
`, pe = 32, q = {
	c0: 0,
	ints: 4
};
function J() {
	let e = /* @__PURE__ */ new ArrayBuffer(pe);
	return {
		buffer: e,
		f32: new Float32Array(e),
		i32: new Int32Array(e)
	};
}
function me(e, t, n, r, i, a) {
	let { f32: o, i32: s } = e;
	return o[q.c0 + 0] = t, o[q.c0 + 1] = n, o[q.c0 + 2] = 0, o[q.c0 + 3] = 0, s[q.ints + 0] = r, s[q.ints + 1] = i, s[q.ints + 2] = a, s[q.ints + 3] = 0, e;
}
var he = 368, Y = {
	r0: 0,
	r1: 4,
	r2: 8,
	r3: 12,
	ink: 16,
	head: 20,
	ints: 24,
	lut: 28
};
function X() {
	let e = new ArrayBuffer(he);
	return {
		buffer: e,
		f32: new Float32Array(e),
		i32: new Int32Array(e)
	};
}
var ge = .82;
function _e(e, t) {
	let n = Math.max(e.halfSpanX, e.halfSpanY, 1e-6), r = t ? e.chainReach : 0, i = Math.max(n, r, 1e-6);
	return {
		centerX: e.centerX,
		centerY: e.centerY,
		scale: ge / i
	};
}
function Z(e, t, n) {
	let r = Math.max(n, 1) / 2;
	return e / Math.max(t, 1e-6) / r;
}
function ve(e, t, n) {
	let r = t.h - e.h;
	for (; r > 180;) r -= 360;
	for (; r < -180;) r += 360;
	return {
		L: e.L + (t.L - e.L) * n,
		C: e.C + (t.C - e.C) * n,
		h: e.h + r * n
	};
}
function ye(e) {
	let t = e.length > 0 ? e.slice(0, 4) : [], n = t.length > 0 ? t : [{
		L: .62,
		C: .19,
		h: 34
	}], r = /* @__PURE__ */ new Float32Array(64);
	for (let e = 0; e < 16; e++) {
		let t = e / 15 * (n.length - 1), i = Math.min(Math.floor(t), n.length - 1), a = Math.min(i + 1, n.length - 1), o = ve(n[i], n[a], t - i), l = c(s({
			L: o.L,
			C: Math.max(o.C, V),
			h: o.h
		}));
		r[e * 4 + 0] = l[0], r[e * 4 + 1] = l[1], r[e * 4 + 2] = l[2], r[e * 4 + 3] = 0;
	}
	let i = n[0];
	return {
		lut: r,
		ink: c(s({
			L: Math.max(0, i.L - H),
			C: i.C,
			h: i.h
		})),
		head: c(s({
			L: Math.min(1, i.L + U),
			C: i.C,
			h: i.h
		}))
	};
}
function be(e, t) {
	let { f32: n, i32: r } = e;
	n[Y.r0 + 0] = t.fit.centerX, n[Y.r0 + 1] = t.fit.centerY, n[Y.r0 + 2] = t.fit.scale, n[Y.r0 + 3] = t.aspect, n[Y.r1 + 0] = t.markHalfModel, n[Y.r1 + 1] = t.inkOffsetStrokes, n[Y.r1 + 2] = t.scaffoldFrac, n[Y.r1 + 3] = t.edgeMargin, n[Y.r2 + 0] = Math.min(Math.max(t.peakAlpha, 0), 1), n[Y.r2 + 1] = t.glow, n[Y.r2 + 2] = t.squash, n[Y.r2 + 3] = t.trailFadeExp, n[Y.r3 + 0] = t.trailFloor, n[Y.r3 + 1] = t.hueSweep, n[Y.r3 + 2] = t.ringStrokeModel, n[Y.r3 + 3] = +!!t.showMachine, n[Y.ink + 0] = t.ramp.ink[0], n[Y.ink + 1] = t.ramp.ink[1], n[Y.ink + 2] = t.ramp.ink[2], n[Y.ink + 3] = +!!t.rainbowChain, n[Y.head + 0] = t.ramp.head[0], n[Y.head + 1] = t.ramp.head[1], n[Y.head + 2] = t.ramp.head[2], n[Y.head + 3] = 0, r[Y.ints + 0] = t.sampleCount, r[Y.ints + 1] = 16, r[Y.ints + 2] = t.chainCount, r[Y.ints + 3] = 0;
	for (let e = 0; e < 64; e++) n[Y.lut + e] = t.ramp.lut[e];
	return e;
}
function xe(e) {
	let t = new Float32Array(Math.max(e.length, 1) * 4);
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = n * 4;
		t[i + 0] = r.coefficient[0], t[i + 1] = r.coefficient[1], t[i + 2] = r.index, t[i + 3] = 0;
	}
	return t;
}
//#endregion
//#region src/components/fourier-field/renderer/wgpu.ts
var Se = 128, Q = 4, Ce = 64, we = 1.35, Te = .34, Ee = .92, $ = {
	chain: 0,
	trail: 1,
	head: 2
};
function De(e) {
	let { canvas: t, config: n, getSpectrum: r, getPalette: i, getHeadT: a, shouldContinue: o, settling: s, onFrame: c } = e;
	return function(e, l, u) {
		let d = e.createShaderModule({
			label: "[FourierField] compute.wgsl",
			code: de
		}), f = e.createShaderModule({
			label: "[FourierField] render.wgsl",
			code: fe
		}), p = e.createBuffer({
			label: "[FourierField] compute-uniforms",
			size: J().buffer.byteLength,
			usage: 72
		}), m = e.createBuffer({
			label: "[FourierField] render-uniforms",
			size: X().buffer.byteLength,
			usage: 72
		}), h = e.createBindGroupLayout({
			label: "[FourierField] compute-bgl",
			entries: [
				{
					binding: 0,
					visibility: Q,
					buffer: { type: "uniform" }
				},
				{
					binding: 1,
					visibility: Q,
					buffer: { type: "read-only-storage" }
				},
				{
					binding: 2,
					visibility: Q,
					buffer: { type: "storage" }
				},
				{
					binding: 3,
					visibility: Q,
					buffer: { type: "storage" }
				}
			]
		}), g = e.createComputePipeline({
			label: "[FourierField] compute-pipeline",
			layout: e.createPipelineLayout({ bindGroupLayouts: [h] }),
			compute: {
				module: d,
				entryPoint: "cs_main"
			}
		}), _ = e.createBindGroupLayout({
			label: "[FourierField] render-bgl",
			entries: [
				{
					binding: 0,
					visibility: 3,
					buffer: { type: "uniform" }
				},
				{
					binding: 1,
					visibility: 3,
					buffer: { type: "read-only-storage" }
				},
				{
					binding: 2,
					visibility: 3,
					buffer: { type: "read-only-storage" }
				}
			]
		}), v = e.createPipelineLayout({ bindGroupLayouts: [_] }), y = {
			color: {
				srcFactor: "one",
				dstFactor: "one",
				operation: "max"
			},
			alpha: {
				srcFactor: "one",
				dstFactor: "one",
				operation: "max"
			}
		}, b = (t) => e.createRenderPipeline({
			label: `[FourierField] pipeline-L${t}`,
			layout: v,
			vertex: {
				module: f,
				entryPoint: "vs_main",
				constants: { LAYER: t }
			},
			fragment: {
				module: f,
				entryPoint: "fs_main",
				constants: { LAYER: t },
				targets: [{
					format: u,
					blend: y
				}]
			},
			primitive: { topology: "triangle-list" }
		}), x = {
			chain: b($.chain),
			trail: b($.trail),
			head: b($.head)
		}, S = J(), C = X(), w = null, T = null, E = null, D = null, O = null, k = null, A = {
			centerX: 0,
			centerY: 0,
			scale: 1
		}, j = n.showMachine;
		function M() {
			T?.destroy(), E?.destroy(), D?.destroy(), T = null, E = null, D = null;
		}
		function N() {
			let t = r(), i = j !== n.showMachine;
			if (!(t === w && !i)) {
				if (t !== w) {
					w = t, M();
					let n = Math.max(t.terms.length, 1);
					T = e.createBuffer({
						label: "[FourierField] phasors",
						size: n * 16,
						usage: 136
					}), E = e.createBuffer({
						label: "[FourierField] curve-samples",
						size: 384 * 16,
						usage: Se
					}), D = e.createBuffer({
						label: "[FourierField] chain-tips",
						size: (n + 1) * 16,
						usage: Se
					}), e.queue.writeBuffer(T, 0, xe(t.terms)), O = e.createBindGroup({
						label: "[FourierField] compute-bg",
						layout: h,
						entries: [
							{
								binding: 0,
								resource: { buffer: p }
							},
							{
								binding: 1,
								resource: { buffer: T }
							},
							{
								binding: 2,
								resource: { buffer: E }
							},
							{
								binding: 3,
								resource: { buffer: D }
							}
						]
					}), k = e.createBindGroup({
						label: "[FourierField] render-bg",
						layout: _,
						entries: [
							{
								binding: 0,
								resource: { buffer: m }
							},
							{
								binding: 1,
								resource: { buffer: E }
							},
							{
								binding: 2,
								resource: { buffer: D }
							}
						]
					});
				}
				j = n.showMachine, A = _e(w, j);
			}
		}
		let P = ye(i()), F = Oe(i());
		function I() {
			let e = i(), t = Oe(e);
			t !== F && (F = t, P = ye(e));
		}
		function L(e) {}
		function R(r) {
			if (c?.(r), N(), I(), !w || !O || !k) return;
			let i = w.terms.length, o = Math.max(1, Math.min(Math.round(n.harmonics), i)), s = n.showMachine ? o : 0;
			me(S, a(), n.trailArc, o, 384, i), e.queue.writeBuffer(p, 0, S.buffer);
			let u = Math.min(typeof window > "u" ? 1 : window.devicePixelRatio || 1, 2), d = Math.min(t.width, t.height) / Math.max(u, 1), f = t.width / Math.max(t.height, 1), h = Z(n.markStroke, A.scale, d) * .5, _ = Z(n.markStroke, A.scale, d), v = 12 / (Math.max(A.scale, 1e-6) * Math.max(d, 1));
			be(C, {
				fit: A,
				aspect: f,
				markHalfModel: h,
				inkOffsetStrokes: n.inkOffset,
				scaffoldFrac: te,
				edgeMargin: v,
				peakAlpha: Ee * n.intensity,
				glow: n.glow,
				squash: n.squash,
				trailFadeExp: we,
				trailFloor: Te,
				hueSweep: ee,
				ringStrokeModel: _,
				showMachine: n.showMachine,
				rainbowChain: n.rainbowChain,
				sampleCount: 384,
				chainCount: s,
				ramp: P
			}), e.queue.writeBuffer(m, 0, C.buffer);
			let y = e.createCommandEncoder({ label: "[FourierField] frame" }), b = y.beginComputePass();
			b.setPipeline(g), b.setBindGroup(0, O), b.dispatchWorkgroups(Math.ceil(384 / Ce)), b.end();
			let T = y.beginRenderPass({ colorAttachments: [{
				view: l.getCurrentTexture().createView(),
				clearValue: {
					r: 0,
					g: 0,
					b: 0,
					a: 0
				},
				loadOp: "clear",
				storeOp: "store"
			}] });
			T.setBindGroup(0, k), s > 0 && (T.setPipeline(x.chain), T.draw(6, s, 0, 0)), T.setPipeline(x.trail), T.draw(6, 383, 0, 0), T.setPipeline(x.head), T.draw(6, 1, 0, 0), T.end(), e.queue.submit([y.finish()]);
		}
		return {
			frame: R,
			shouldContinue: o,
			settling: s,
			resize: L,
			teardown: () => {
				M(), p.destroy(), m.destroy();
			}
		};
	};
}
function Oe(e) {
	let t = "";
	for (let n of e) t += `${n.L.toFixed(4)},${n.C.toFixed(4)},${n.h.toFixed(2)};`;
	return t;
}
var ke = "[FourierField] WebGPU is required. This field paints the transform itself, so it ships one renderer and no lookalike — where WebGPU is absent it declares the failure and paints nothing.";
function Ae() {
	return function() {
		throw Error(ke);
	};
}
//#endregion
//#region src/components/fourier-field/useFourierField.ts
var je = .02;
function Me(t, n) {
	let { config: r, getSpectrum: a, getPalette: o } = n, s = n.mode ?? "live", c = n.interactive, l = ue(), u = -1, d = N(0), f = -Infinity, p = i({ respectReducedMotion: r.respectReducedMotion }), m = v(), h = v(), g = null, b = null, x = null, S = 1, C = !1, w = 0;
	function T() {
		let t = performance.now(), n = R?.reducedMotion ? 40 : 160, i = 1 - Math.exp(-e(t, w) / (n / 2));
		w = t;
		let s = a();
		x ??= s;
		let c = s !== x, l = c && S > je;
		c && !l && (x = s), l ? S *= 1 - i : c || (S += (1 - S) * i), S > .999 && (S = 1), g = m.step(r, t, n), b = h.step(o(), t, n), C = c || S < 1 || !m.settled || !h.settled;
	}
	let E = new Proxy({}, {
		get: (e, t) => {
			let n = g ?? r;
			return t === "intensity" ? n.intensity * S : Reflect.get(n, t);
		},
		has: (e, t) => Reflect.has(g ?? r, t)
	}), D = () => (n.freeze?.() ?? !1) || (R?.reducedMotion ?? !1);
	function O(e) {
		T();
		let t = u >= 0 ? (e - u) * 1e3 : 16.7;
		u = e, p.tick(t);
		let n = c() && p.active.value;
		l.step({
			dt: t / 1e3,
			speed: E.speed,
			scrubVelocity: n ? p.velocity.value.x : 0,
			burst: n ? p.burst.value : 0,
			engaged: n,
			frozen: D()
		});
		let r = e * 1e3;
		r - f >= 100 && (f = r, d.value = l.headT);
	}
	let k = (e) => {
		p.onPointerMove(e), c() && R?.wake();
	}, j = (e) => {
		p.onPointerMove(e), p.reset(), p.onPointerEnter(), c() && R?.wake();
	}, P = () => {
		p.onPointerLeave();
	}, F = (e) => e.parentElement ?? e;
	function I(e) {
		let t = F(e);
		t.addEventListener("pointermove", k), t.addEventListener("pointerenter", j), t.addEventListener("pointerleave", P);
	}
	function L(e) {
		let t = F(e);
		t.removeEventListener("pointermove", k), t.removeEventListener("pointerenter", j), t.removeEventListener("pointerleave", P);
	}
	let R = null, z = N(y("webgpu")), B = (e) => e.engine === "webgpu" ? e : {
		...e,
		engine: "webgpu",
		adapter: "WebGPU unavailable"
	}, V = !1, H = () => {
		if (V) return null;
		let e = t.value;
		return e ? (R || (I(e), R = _(e, {
			mode: s,
			respectReducedMotion: r.respectReducedMotion,
			dprPolicy: () => 2,
			composeIntersectionPark: !0,
			revealBloom: !0,
			setupWGPU: De({
				canvas: e,
				config: E,
				getSpectrum: () => x ?? a(),
				getPalette: () => b ?? o(),
				getHeadT: () => l.headT,
				shouldContinue: () => !0,
				settling: () => C,
				onFrame: O
			}),
			setupGL: Ae(),
			onStatus: (e) => z.value = B(e)
		}), R.armAsync().catch(() => void 0)), R) : null;
	};
	queueMicrotask(() => H());
	let U = {
		get backend() {
			return H()?.backend ?? "webgpu";
		},
		pause: () => H()?.suspend("manual"),
		resume: () => H()?.resume("manual"),
		wake: () => H()?.wake(),
		get reducedMotion() {
			return R?.reducedMotion ?? !1;
		},
		get headT() {
			return l.headT;
		},
		headTLive: M(d),
		rendererStatus: M(z),
		setHeadT: (e) => {
			l.set(e), d.value = l.headT, H()?.wake();
		},
		flick: (e) => {
			l.flick(e), H()?.wake();
		},
		dispose: () => {
			if (V) return;
			V = !0;
			let e = t.value;
			e && L(e), p.dispose(), R?.dispose();
		}
	};
	return A(() => U.dispose()), U;
}
//#endregion
//#region src/components/fourier-field/FourierField.vue?vue&type=script&setup=true&lang.ts
var Ne = [
	"role",
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], Pe = /*#__PURE__*/ r(/* @__PURE__ */ D({
	__name: "FourierField",
	props: {
		config: {},
		spectrum: {},
		getPalette: {},
		color: {},
		seed: { default: "" },
		freeze: {
			type: Boolean,
			default: !1
		},
		interactive: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["rendererStatus"],
	setup(e, { expose: t, emit: r }) {
		let i = r, s = e, c = P("hostRef"), u = P("canvasRef"), { isDark: d } = a(), f = w(() => s.config ?? ae), h = w(() => {
			if (s.spectrum && s.spectrum.length > 0) return z(s.spectrum);
			let e = f.value.source;
			if (e !== "elliptic" && !(e in l)) throw Error(`[FourierField] unknown source "${String(e)}". Pass "elliptic", a key of FOURIER_FIGURES, or an explicit \`spectrum\`.`);
			return z(e === "elliptic" ? p(b(x(`fourier-field/${s.seed}`)), f.value.richness) : m(l[e]));
		}), g = () => h.value, _ = w(() => h.value.terms.length), v = w(() => Math.max(1, Math.min(Math.round(f.value.harmonics), _.value))), y = w(() => `N ${v.value}/${_.value}`);
		function S(e) {
			if (!e.includes("var(") && !e.includes("light-dark(")) return e;
			let t = c.value;
			if (typeof window > "u" || !t) return e;
			if (e.includes("var(")) return n(e, t);
			let r = t.style.color;
			t.style.color = e;
			let i = getComputedStyle(t).color;
			return t.style.color = r, i || e;
		}
		let C = N(f.value.palette);
		function D() {
			if (s.getPalette) C.value = s.getPalette();
			else if (s.color) {
				d.value;
				let e = S(s.color);
				if (e.includes("var(") || e.includes("light-dark(")) return;
				let t = o(e);
				C.value = [{
					L: Math.max(.5, t.L),
					C: Math.max(.12, t.C),
					h: t.h
				}, {
					L: Math.min(.9, t.L + .22),
					C: t.C * .4,
					h: t.h + 18
				}];
			} else C.value = f.value.palette;
			if (C.value.length === 0) throw Error("[FourierField] the palette is empty — there is nothing to paint with.");
		}
		let A = Me(u, {
			config: new Proxy({}, {
				get: (e, t) => Reflect.get(f.value, t),
				has: (e, t) => Reflect.has(f.value, t),
				ownKeys: () => Reflect.ownKeys(f.value),
				getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(f.value, t)
			}),
			getSpectrum: g,
			getPalette: () => C.value,
			interactive: () => s.interactive,
			freeze: () => s.freeze
		});
		F(A.rendererStatus, (e) => i("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		}), F(() => s.config, () => A.wake(), { deep: !0 }), F([
			() => s.color,
			() => s.getPalette,
			d
		], D, { immediate: !0 }), k(D), F(d, () => A.wake()), F(() => s.freeze, () => A.wake());
		let M = N(!1), I = w(() => Number(A.headTLive.value.toFixed(3))), L = w(() => `${y.value} · ${Math.round(A.headTLive.value * 100)}% through the period`);
		function R(e) {
			A.setHeadT(A.headT + e);
		}
		function B(e) {
			if (s.interactive) {
				switch (e.key) {
					case "ArrowRight":
						R(W);
						break;
					case "ArrowLeft":
						R(-W);
						break;
					case "ArrowUp":
						R(ie);
						break;
					case "ArrowDown":
						R(-ie);
						break;
					case "Home":
						A.setHeadT(0);
						break;
					case "End":
						A.setHeadT(.999);
						break;
					case " ":
					case "Spacebar":
						M.value = !M.value, M.value ? A.pause() : A.resume();
						break;
					default: return;
				}
				e.preventDefault();
			}
		}
		return t({
			backend: () => A.backend,
			pause: A.pause,
			resume: A.resume,
			wake: A.wake,
			setHeadT: A.setHeadT,
			headT: A.headTLive,
			flick: A.flick,
			rendererStatus: A.rendererStatus
		}), (e, t) => (j(), T("div", {
			ref_key: "hostRef",
			ref: c,
			class: O(["fourier-field", { "fourier-field--interactive": s.interactive }]),
			role: s.interactive ? "slider" : void 0,
			tabindex: s.interactive ? 0 : void 0,
			"aria-label": s.interactive ? "Fourier reconstruction parameter" : void 0,
			"aria-valuemin": s.interactive ? 0 : void 0,
			"aria-valuemax": s.interactive ? 1 : void 0,
			"aria-valuenow": s.interactive ? I.value : void 0,
			"aria-valuetext": s.interactive ? L.value : void 0,
			onKeydown: B
		}, [E("canvas", {
			ref_key: "canvasRef",
			ref: u,
			class: "fourier-field-canvas",
			"aria-hidden": "true"
		}, null, 512)], 42, Ne));
	}
}), [["__scopeId", "data-v-017224a9"]]);
//#endregion
export { ae as DEFAULT_FOURIER_CONFIG, l as FOURIER_FIGURES, u as FOURIER_FIGURE_KEYS, Pe as FourierField, f as dftFromPoints, p as makeEllipticSpectrum, m as makeHarmonicFigure, z as mintSpectrum, h as partialSumAt, g as positionsAt };
