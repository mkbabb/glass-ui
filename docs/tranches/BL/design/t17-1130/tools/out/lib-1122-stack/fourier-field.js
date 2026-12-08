import "./fourier-field.css";
import { n as e } from "./springPresets-Cbe0Voqg.js";
import { n as t } from "./useResolveTokenColor-B2FfJnd9.js";
import { t as n } from "./_plugin-vue_export-helper-B3ysoDQm.js";
import { t as r } from "./usePointerVelocityField-Lx26_Yap.js";
import { i } from "./dark-Co8f8KJv.js";
import { cssToOklch as a, gamutMapStop as o, oklchToLinear as s } from "./color.js";
import { FOURIER_FIGURES as c, FOURIER_FIGURE_KEYS as l, comp as u, dftFromPoints as d, makeEllipticSpectrum as f, makeHarmonicFigure as p, partialSumAt as m, positionsAt as h } from "./fourier-math.js";
import { t as g } from "./useGpuSubstrate-BJ0V-TDo.js";
import { a as _ } from "./rendererStatus-BxUlBLVy.js";
import { n as v, t as y } from "./prng-2uS6J_A1.js";
import { n as b, r as x } from "./color.wgsl-B-qDJ_OM.js";
import { computed as S, createElementBlock as C, createElementVNode as w, defineComponent as T, normalizeClass as E, onMounted as D, onScopeDispose as O, openBlock as k, readonly as A, shallowRef as j, useTemplateRef as M, watch as N } from "vue";
var P = .5, F = 720;
function I(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
	for (let a = 0; a < F; a++) {
		let [o, s] = m(e, a / F);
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
function L(e) {
	let t = e.find((e) => e.index === 0), n = t ? [t.coefficient[0], t.coefficient[1]] : [0, 0], r = e.filter((e) => e.index !== 0).slice().sort((e, t) => t.amplitude - e.amplitude);
	if (r.length === 0) return R([u(1, .5, 0)], n);
	let i = I(r), a = Math.max(i.maxX - i.minX, 1e-6), o = Math.max(i.maxY - i.minY, 1e-6), s = 856 / Math.hypot(a, o), c = r.filter((e) => 2 * e.amplitude * s >= P);
	return R(c.length > 0 ? c : [r[0]], n);
}
function R(e, t) {
	let n = I(e), r = Math.max(n.maxX - n.minX, 1e-6), i = Math.max(n.maxY - n.minY, 1e-6), a = 0;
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
var z = .1, B = .22, ee = .11, te = .35, ne = .4, re = .5, ie = .15, ae = 1 / 64, V = 1 / 8, H = {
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
}, U = e("world"), W = 2 * Math.PI / U.response, oe = U.dampingFraction, se = .22, ce = .06, le = re * W * W;
function ue() {
	let e = 0, t = 0, n = 0, r = !0;
	function i(e) {
		!Number.isFinite(e) || e === 0 || (n = Math.min(Math.abs(e), le) * Math.sign(e));
	}
	function a(e) {
		if (t === 0 && n === 0) return;
		let r = -W * W * t - 2 * oe * W * n;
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
			return o.engaged ? (c += o.scrubVelocity * ie, r && o.burst >= se ? (r = !1, i(o.burst * 4 * Math.sign(o.scrubVelocity || 1))) : !r && o.burst <= ce && (r = !0)) : r = !0, c = Math.max(0, c + t), e = (e + c * s) % 1, e < 0 && (e += 1), a(s), c;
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

${b}
${x}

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
`, pe = 32, G = {
	c0: 0,
	ints: 4
};
function K() {
	let e = /* @__PURE__ */ new ArrayBuffer(pe);
	return {
		buffer: e,
		f32: new Float32Array(e),
		i32: new Int32Array(e)
	};
}
function me(e, t, n, r, i, a) {
	let { f32: o, i32: s } = e;
	return o[G.c0 + 0] = t, o[G.c0 + 1] = n, o[G.c0 + 2] = 0, o[G.c0 + 3] = 0, s[G.ints + 0] = r, s[G.ints + 1] = i, s[G.ints + 2] = a, s[G.ints + 3] = 0, e;
}
var he = 368, q = {
	r0: 0,
	r1: 4,
	r2: 8,
	r3: 12,
	ink: 16,
	head: 20,
	ints: 24,
	lut: 28
};
function J() {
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
function Y(e, t, n) {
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
function X(e) {
	let t = e.length > 0 ? e.slice(0, 4) : [], n = t.length > 0 ? t : [{
		L: .62,
		C: .19,
		h: 34
	}], r = /* @__PURE__ */ new Float32Array(64);
	for (let e = 0; e < 16; e++) {
		let t = e / 15 * (n.length - 1), i = Math.min(Math.floor(t), n.length - 1), a = Math.min(i + 1, n.length - 1), c = ve(n[i], n[a], t - i), l = s(o({
			L: c.L,
			C: Math.max(c.C, z),
			h: c.h
		}));
		r[e * 4 + 0] = l[0], r[e * 4 + 1] = l[1], r[e * 4 + 2] = l[2], r[e * 4 + 3] = 0;
	}
	let i = n[0];
	return {
		lut: r,
		ink: s(o({
			L: Math.max(0, i.L - B),
			C: i.C,
			h: i.h
		})),
		head: s(o({
			L: Math.min(1, i.L + ee),
			C: i.C,
			h: i.h
		}))
	};
}
function ye(e, t) {
	let { f32: n, i32: r } = e;
	n[q.r0 + 0] = t.fit.centerX, n[q.r0 + 1] = t.fit.centerY, n[q.r0 + 2] = t.fit.scale, n[q.r0 + 3] = t.aspect, n[q.r1 + 0] = t.markHalfModel, n[q.r1 + 1] = t.inkOffsetStrokes, n[q.r1 + 2] = t.scaffoldFrac, n[q.r1 + 3] = t.edgeMargin, n[q.r2 + 0] = Math.min(Math.max(t.peakAlpha, 0), 1), n[q.r2 + 1] = t.glow, n[q.r2 + 2] = t.squash, n[q.r2 + 3] = t.trailFadeExp, n[q.r3 + 0] = t.trailFloor, n[q.r3 + 1] = t.hueSweep, n[q.r3 + 2] = t.ringStrokeModel, n[q.r3 + 3] = +!!t.showMachine, n[q.ink + 0] = t.ramp.ink[0], n[q.ink + 1] = t.ramp.ink[1], n[q.ink + 2] = t.ramp.ink[2], n[q.ink + 3] = +!!t.rainbowChain, n[q.head + 0] = t.ramp.head[0], n[q.head + 1] = t.ramp.head[1], n[q.head + 2] = t.ramp.head[2], n[q.head + 3] = 0, r[q.ints + 0] = t.sampleCount, r[q.ints + 1] = 16, r[q.ints + 2] = t.chainCount, r[q.ints + 3] = 0;
	for (let e = 0; e < 64; e++) n[q.lut + e] = t.ramp.lut[e];
	return e;
}
function be(e) {
	let t = new Float32Array(Math.max(e.length, 1) * 4);
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = n * 4;
		t[i + 0] = r.coefficient[0], t[i + 1] = r.coefficient[1], t[i + 2] = r.index, t[i + 3] = 0;
	}
	return t;
}
//#endregion
//#region src/components/fourier-field/renderer/wgpu.ts
var Z = 128, Q = 4, xe = 64, Se = 1.35, Ce = .34, we = .92, $ = {
	chain: 0,
	trail: 1,
	head: 2
};
function Te(e) {
	let { canvas: t, config: n, getSpectrum: r, getPalette: i, getHeadT: a, shouldContinue: o, onFrame: s } = e;
	return function(e, c, l) {
		let u = e.createShaderModule({
			label: "[FourierField] compute.wgsl",
			code: de
		}), d = e.createShaderModule({
			label: "[FourierField] render.wgsl",
			code: fe
		}), f = e.createBuffer({
			label: "[FourierField] compute-uniforms",
			size: K().buffer.byteLength,
			usage: 72
		}), p = e.createBuffer({
			label: "[FourierField] render-uniforms",
			size: J().buffer.byteLength,
			usage: 72
		}), m = e.createBindGroupLayout({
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
		}), h = e.createComputePipeline({
			label: "[FourierField] compute-pipeline",
			layout: e.createPipelineLayout({ bindGroupLayouts: [m] }),
			compute: {
				module: u,
				entryPoint: "cs_main"
			}
		}), g = e.createBindGroupLayout({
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
		}), _ = e.createPipelineLayout({ bindGroupLayouts: [g] }), v = {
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
		}, y = (t) => e.createRenderPipeline({
			label: `[FourierField] pipeline-L${t}`,
			layout: _,
			vertex: {
				module: d,
				entryPoint: "vs_main",
				constants: { LAYER: t }
			},
			fragment: {
				module: d,
				entryPoint: "fs_main",
				constants: { LAYER: t },
				targets: [{
					format: l,
					blend: v
				}]
			},
			primitive: { topology: "triangle-list" }
		}), b = {
			chain: y($.chain),
			trail: y($.trail),
			head: y($.head)
		}, x = K(), S = J(), C = null, w = null, T = null, E = null, D = null, O = null, k = {
			centerX: 0,
			centerY: 0,
			scale: 1
		}, A = n.showMachine;
		function j() {
			w?.destroy(), T?.destroy(), E?.destroy(), w = null, T = null, E = null;
		}
		function M() {
			let t = r(), i = A !== n.showMachine;
			if (!(t === C && !i)) {
				if (t !== C) {
					C = t, j();
					let n = Math.max(t.terms.length, 1);
					w = e.createBuffer({
						label: "[FourierField] phasors",
						size: n * 16,
						usage: 136
					}), T = e.createBuffer({
						label: "[FourierField] curve-samples",
						size: 384 * 16,
						usage: Z
					}), E = e.createBuffer({
						label: "[FourierField] chain-tips",
						size: (n + 1) * 16,
						usage: Z
					}), e.queue.writeBuffer(w, 0, be(t.terms)), D = e.createBindGroup({
						label: "[FourierField] compute-bg",
						layout: m,
						entries: [
							{
								binding: 0,
								resource: { buffer: f }
							},
							{
								binding: 1,
								resource: { buffer: w }
							},
							{
								binding: 2,
								resource: { buffer: T }
							},
							{
								binding: 3,
								resource: { buffer: E }
							}
						]
					}), O = e.createBindGroup({
						label: "[FourierField] render-bg",
						layout: g,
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
							}
						]
					});
				}
				A = n.showMachine, k = _e(C, A);
			}
		}
		let N = X(i()), P = Ee(i());
		function F() {
			let e = i(), t = Ee(e);
			t !== P && (P = t, N = X(e));
		}
		function I(e) {}
		function L(r) {
			if (s?.(r), M(), F(), !C || !D || !O) return;
			let i = C.terms.length, o = Math.max(1, Math.min(Math.round(n.harmonics), i)), l = n.showMachine ? o : 0;
			me(x, a(), n.trailArc, o, 384, i), e.queue.writeBuffer(f, 0, x.buffer);
			let u = Math.min(typeof window > "u" ? 1 : window.devicePixelRatio || 1, 2), d = Math.min(t.width, t.height) / Math.max(u, 1), m = t.width / Math.max(t.height, 1), g = Y(n.markStroke, k.scale, d) * .5, _ = Y(n.markStroke, k.scale, d), v = 12 / (Math.max(k.scale, 1e-6) * Math.max(d, 1));
			ye(S, {
				fit: k,
				aspect: m,
				markHalfModel: g,
				inkOffsetStrokes: n.inkOffset,
				scaffoldFrac: ne,
				edgeMargin: v,
				peakAlpha: we * n.intensity,
				glow: n.glow,
				squash: n.squash,
				trailFadeExp: Se,
				trailFloor: Ce,
				hueSweep: te,
				ringStrokeModel: _,
				showMachine: n.showMachine,
				rainbowChain: n.rainbowChain,
				sampleCount: 384,
				chainCount: l,
				ramp: N
			}), e.queue.writeBuffer(p, 0, S.buffer);
			let y = e.createCommandEncoder({ label: "[FourierField] frame" }), w = y.beginComputePass();
			w.setPipeline(h), w.setBindGroup(0, D), w.dispatchWorkgroups(Math.ceil(384 / xe)), w.end();
			let T = y.beginRenderPass({ colorAttachments: [{
				view: c.getCurrentTexture().createView(),
				clearValue: {
					r: 0,
					g: 0,
					b: 0,
					a: 0
				},
				loadOp: "clear",
				storeOp: "store"
			}] });
			T.setBindGroup(0, O), l > 0 && (T.setPipeline(b.chain), T.draw(6, l, 0, 0)), T.setPipeline(b.trail), T.draw(6, 383, 0, 0), T.setPipeline(b.head), T.draw(6, 1, 0, 0), T.end(), e.queue.submit([y.finish()]);
		}
		return {
			frame: L,
			shouldContinue: o,
			resize: I,
			teardown: () => {
				j(), f.destroy(), p.destroy();
			}
		};
	};
}
function Ee(e) {
	let t = "";
	for (let n of e) t += `${n.L.toFixed(4)},${n.C.toFixed(4)},${n.h.toFixed(2)};`;
	return t;
}
var De = "[FourierField] WebGPU is required. This field paints the transform itself, so it ships one renderer and no lookalike — where WebGPU is absent it declares the failure and paints nothing.";
function Oe() {
	return function() {
		throw Error(De);
	};
}
//#endregion
//#region src/components/fourier-field/useFourierField.ts
function ke(e, t) {
	let { config: n, getSpectrum: i, getPalette: a } = t, o = t.mode ?? "live", s = t.interactive, c = ue(), l = -1, u = j(0), d = -Infinity, f = r({ respectReducedMotion: n.respectReducedMotion }), p = () => (t.freeze?.() ?? !1) || (C?.reducedMotion ?? !1);
	function m(e) {
		let t = l >= 0 ? (e - l) * 1e3 : 16.7;
		l = e, f.tick(t);
		let r = s() && f.active.value;
		c.step({
			dt: t / 1e3,
			speed: n.speed,
			scrubVelocity: r ? f.velocity.value.x : 0,
			burst: r ? f.burst.value : 0,
			engaged: r,
			frozen: p()
		});
		let i = e * 1e3;
		i - d >= 100 && (d = i, u.value = c.headT);
	}
	let h = (e) => {
		f.onPointerMove(e), s() && C?.wake();
	}, v = (e) => {
		f.onPointerMove(e), f.reset(), f.onPointerEnter(), s() && C?.wake();
	}, y = () => {
		f.onPointerLeave();
	}, b = (e) => e.parentElement ?? e;
	function x(e) {
		let t = b(e);
		t.addEventListener("pointermove", h), t.addEventListener("pointerenter", v), t.addEventListener("pointerleave", y);
	}
	function S(e) {
		let t = b(e);
		t.removeEventListener("pointermove", h), t.removeEventListener("pointerenter", v), t.removeEventListener("pointerleave", y);
	}
	let C = null, w = j(_("webgpu")), T = (e) => e.engine === "webgpu" ? e : {
		...e,
		engine: "webgpu",
		adapter: "WebGPU unavailable"
	}, E = !1, D = () => {
		if (E) return null;
		let t = e.value;
		return t ? (C || (x(t), C = g(t, {
			mode: o,
			respectReducedMotion: n.respectReducedMotion,
			dprPolicy: () => 2,
			composeIntersectionPark: !0,
			revealBloom: !0,
			setupWGPU: Te({
				canvas: t,
				config: n,
				getSpectrum: i,
				getPalette: a,
				getHeadT: () => c.headT,
				shouldContinue: () => !0,
				onFrame: m
			}),
			setupGL: Oe(),
			onStatus: (e) => w.value = T(e)
		}), C.armAsync().catch(() => void 0)), C) : null;
	};
	queueMicrotask(() => D());
	let k = {
		get backend() {
			return D()?.backend ?? "webgpu";
		},
		pause: () => D()?.suspend("manual"),
		resume: () => D()?.resume("manual"),
		wake: () => D()?.wake(),
		get reducedMotion() {
			return C?.reducedMotion ?? !1;
		},
		get headT() {
			return c.headT;
		},
		headTLive: A(u),
		rendererStatus: A(w),
		setHeadT: (e) => {
			c.set(e), u.value = c.headT, D()?.wake();
		},
		flick: (e) => {
			c.flick(e), D()?.wake();
		},
		dispose: () => {
			if (E) return;
			E = !0;
			let t = e.value;
			t && S(t), f.dispose(), C?.dispose();
		}
	};
	return O(() => k.dispose()), k;
}
//#endregion
//#region src/components/fourier-field/FourierField.vue?vue&type=script&setup=true&lang.ts
var Ae = [
	"role",
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], je = /*#__PURE__*/ n(/* @__PURE__ */ T({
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
	setup(e, { expose: n, emit: r }) {
		let o = r, s = e, l = M("hostRef"), u = M("canvasRef"), { isDark: d } = i(), m = S(() => s.config ?? H), h = S(() => {
			if (s.spectrum && s.spectrum.length > 0) return L(s.spectrum);
			let e = m.value.source;
			if (e !== "elliptic" && !(e in c)) throw Error(`[FourierField] unknown source "${String(e)}". Pass "elliptic", a key of FOURIER_FIGURES, or an explicit \`spectrum\`.`);
			return L(e === "elliptic" ? f(v(y(`fourier-field/${s.seed}`)), m.value.richness) : p(c[e]));
		}), g = () => h.value, _ = S(() => h.value.terms.length), b = S(() => Math.max(1, Math.min(Math.round(m.value.harmonics), _.value))), x = S(() => `N ${b.value}/${_.value}`);
		function T(e) {
			if (!e.includes("var(") && !e.includes("light-dark(")) return e;
			let n = l.value;
			if (typeof window > "u" || !n) return e;
			if (e.includes("var(")) return t(e, n);
			let r = n.style.color;
			n.style.color = e;
			let i = getComputedStyle(n).color;
			return n.style.color = r, i || e;
		}
		let O = j(m.value.palette);
		function A() {
			if (s.getPalette) O.value = s.getPalette();
			else if (s.color) {
				d.value;
				let e = T(s.color);
				if (e.includes("var(") || e.includes("light-dark(")) return;
				let t = a(e);
				O.value = [{
					L: Math.max(.5, t.L),
					C: Math.max(.12, t.C),
					h: t.h
				}, {
					L: Math.min(.9, t.L + .22),
					C: t.C * .4,
					h: t.h + 18
				}];
			} else O.value = m.value.palette;
			if (O.value.length === 0) throw Error("[FourierField] the palette is empty — there is nothing to paint with.");
		}
		let P = ke(u, {
			config: new Proxy({}, {
				get: (e, t) => Reflect.get(m.value, t),
				has: (e, t) => Reflect.has(m.value, t),
				ownKeys: () => Reflect.ownKeys(m.value),
				getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(m.value, t)
			}),
			getSpectrum: g,
			getPalette: () => O.value,
			interactive: () => s.interactive,
			freeze: () => s.freeze
		});
		N(P.rendererStatus, (e) => o("rendererStatus", e), {
			immediate: !0,
			flush: "sync"
		}), N(() => s.config, () => P.wake(), { deep: !0 }), N([
			() => s.color,
			() => s.getPalette,
			d
		], A, { immediate: !0 }), D(A), N(d, () => P.wake()), N(() => s.freeze, () => P.wake());
		let F = j(!1), I = S(() => Number(P.headTLive.value.toFixed(3))), R = S(() => `${x.value} · ${Math.round(P.headTLive.value * 100)}% through the period`);
		function z(e) {
			P.setHeadT(P.headT + e);
		}
		function B(e) {
			if (s.interactive) {
				switch (e.key) {
					case "ArrowRight":
						z(ae);
						break;
					case "ArrowLeft":
						z(-ae);
						break;
					case "ArrowUp":
						z(V);
						break;
					case "ArrowDown":
						z(-V);
						break;
					case "Home":
						P.setHeadT(0);
						break;
					case "End":
						P.setHeadT(.999);
						break;
					case " ":
					case "Spacebar":
						F.value = !F.value, F.value ? P.pause() : P.resume();
						break;
					default: return;
				}
				e.preventDefault();
			}
		}
		return n({
			backend: () => P.backend,
			pause: P.pause,
			resume: P.resume,
			wake: P.wake,
			setHeadT: P.setHeadT,
			headT: P.headTLive,
			flick: P.flick,
			rendererStatus: P.rendererStatus
		}), (e, t) => (k(), C("div", {
			ref_key: "hostRef",
			ref: l,
			class: E(["fourier-field", { "fourier-field--interactive": s.interactive }]),
			role: s.interactive ? "slider" : void 0,
			tabindex: s.interactive ? 0 : void 0,
			"aria-label": s.interactive ? "Fourier reconstruction parameter" : void 0,
			"aria-valuemin": s.interactive ? 0 : void 0,
			"aria-valuemax": s.interactive ? 1 : void 0,
			"aria-valuenow": s.interactive ? I.value : void 0,
			"aria-valuetext": s.interactive ? R.value : void 0,
			onKeydown: B
		}, [w("canvas", {
			ref_key: "canvasRef",
			ref: u,
			class: "fourier-field-canvas",
			"aria-hidden": "true"
		}, null, 512)], 42, Ae));
	}
}), [["__scopeId", "data-v-017224a9"]]);
//#endregion
export { H as DEFAULT_FOURIER_CONFIG, c as FOURIER_FIGURES, l as FOURIER_FIGURE_KEYS, je as FourierField, d as dftFromPoints, f as makeEllipticSpectrum, p as makeHarmonicFigure, L as mintSpectrum, m as partialSumAt, h as positionsAt };
