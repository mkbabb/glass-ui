import{n as e}from"./rolldown-runtime-QTnfLwEv.js";import{$ as t,D as n,Ft as r,Ht as i,On as a,Rt as o,Zn as s,_ as c,_n as l,b as u,ct as d,g as f,gn as p,k as m,mt as h,pn as g,qt as _,vn as v,xn as y,y as b}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{t as x}from"./runtime-dom.esm-bundler-C7vCU_EZ.js";import{t as S}from"./exitClock-DpSszV8V.js";import{n as C}from"./springPresets-CjH0RoYD.js";import{n as w}from"./useResolveTokenColor-CbeaPdov.js";import{a as T,l as E}from"./rendererStatus-Dr0r8WC4.js";import{i as D,s as O,t as k}from"./color-UAVgltfz.js";import{t as A}from"./useGlobalDark-CGn67IsC.js";import{t as j}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{r as M,t as N}from"./useGpuSubstrate-BLzwyElF.js";import{n as P,t as F}from"./prng-BDOtoIJe.js";import{n as I,r as L}from"./color.wgsl-BsU0ssO_.js";function R(e,t,n){return{index:e,coefficient:[t,n],amplitude:Math.hypot(t,n),phase:Math.atan2(n,t)}}function z(e,t=.5){let n=Math.min(Math.max(t,0),1),r=2+Math.round(n*22),i=.06+n*.34,a=.62+e()*.18,o=a*(.34+e()*.3),s=e()*Math.PI*2,c=e()*Math.PI*2,l=[R(1,a*Math.cos(s),a*Math.sin(s)),R(-1,o*Math.cos(c),o*Math.sin(c))];for(let t=0;t<r;t++){let n=2+Math.floor(t/2),r=t%2==0?n:-n,a=i/n*(.4+e()*.6),o=e()*Math.PI*2;l.push(R(r,a*Math.cos(o),a*Math.sin(o)))}return l}function B(e){return e.map(e=>{let t=2*Math.PI*e.phase;return R(e.index,e.mag*Math.cos(t),e.mag*Math.sin(t))})}var V={trefoil:[{index:1,mag:.72,phase:0},{index:-2,mag:.34,phase:0}],quatrefoil:[{index:1,mag:.7,phase:0},{index:-3,mag:.3,phase:0}],pentafoil:[{index:1,mag:.7,phase:0},{index:-4,mag:.26,phase:0}],hexafoil:[{index:1,mag:.68,phase:0},{index:-5,mag:.24,phase:0}],spiro:[{index:1,mag:.64,phase:0},{index:-4,mag:.28,phase:.12},{index:7,mag:.1,phase:.33}]};Object.keys(V);var H=e=>e===0?0:e>0?2*e-1:-2*e,U=e=>e===0?0:e%2?(e+1)/2:-e/2;function ee(e){let t=[];for(let n=0;2*n+1<e.c.length;n++){let r=e.c[2*n],i=e.c[2*n+1];t.push({index:U(n),coefficient:[r,i],amplitude:Math.hypot(r,i),phase:Math.atan2(i,r)})}return t.sort((e,t)=>t.amplitude-e.amplitude)}function te(e){let t=0;for(let n of e)t=Math.max(t,Math.abs(n.index));let n=new Float64Array(2*(2*t+1));for(let{index:t,coefficient:r}of e){let e=H(t);n[2*e]=r[0],n[2*e+1]=r[1]}return{c:n}}function ne(e,t,n){let r=e.length;if(r&r-1||t.length!==r)throw RangeError(`fft: length ${r} is not a power of two matched by im (${t.length})`);for(let n=1,i=0;n<r;n++){let a=r>>1;for(;i&a;a>>=1)i^=a;if(i^=a,n<i){let r=e[n];e[n]=e[i],e[i]=r;let a=t[n];t[n]=t[i],t[i]=a}}for(let i=2;i<=r;i<<=1){let a=n*2*Math.PI/i,o=Math.cos(a),s=Math.sin(a),c=i>>1;for(let n=0;n<r;n+=i){let r=1,i=0;for(let a=0;a<c;a++){let l=n+a,u=l+c,d=e[u]*r-t[u]*i,f=e[u]*i+t[u]*r;e[u]=e[l]-d,t[u]=t[l]-f,e[l]=e[l]+d,t[l]=t[l]+f;let p=r*o-i*s;i=r*s+i*o,r=p}}}}function re(e,t){ne(e,t,-1)}var ie=new WeakMap;function ae(e){let t=ie.get(e.c);if(!t){let n=e.c.length>>1,r=new Float64Array(n);for(let t=0;t<n;t++)r[t]=Math.hypot(e.c[2*t],e.c[2*t+1]);t=Uint32Array.from(Array.from({length:n},(e,t)=>t).sort((e,t)=>r[t]-r[e])),ie.set(e.c,t)}return t}function oe(e,t,n){let r=ae(e),i=Math.min(n??r.length,r.length),a=0,o=0;for(let n=0;n<i;n++){let i=r[n],s=2*Math.PI*U(i)*t,c=Math.cos(s),l=Math.sin(s),u=e.c[2*i],d=e.c[2*i+1];a+=u*c-d*l,o+=u*l+d*c}return[a,o]}function se(e,t){let n=e.length>>1,r=Math.max(0,Math.min(Math.floor(t),n>>1)),i=new Float64Array(2*(2*r+1)),a=(e,t,r)=>{let a=H(e);i[2*a]=t/n,i[2*a+1]=r/n};if(n&&!(n&n-1)){let t=new Float64Array(n),o=new Float64Array(n);for(let r=0;r<n;r++)t[r]=e[2*r],o[r]=e[2*r+1];re(t,o),a(0,t[0],o[0]);for(let e=1;e<=r;e++)a(e,t[e],o[e]),2*e!==n&&a(-e,t[n-e],o[n-e]);return{c:i}}for(let t=-r;t<=r;t++){if(t<0&&-2*t===n)continue;let r=0,i=0;for(let a=0;a<n;a++){let o=-2*Math.PI*(t*a%n)/n,s=Math.cos(o),c=Math.sin(o),l=e[2*a],u=e[2*a+1];r+=l*s-u*c,i+=l*c+u*s}a(t,r,i)}return{c:i}}var ce=.5,le=720;function W(e){let t=new Map;for(let n of e){let e=t.get(n.index);if(!e){t.set(n.index,n);continue}let r=e.coefficient[0]+n.coefficient[0],i=e.coefficient[1]+n.coefficient[1],a=Math.hypot(r,i),o=Math.atan2(i,r);t.set(n.index,{index:n.index,coefficient:[r,i],amplitude:a,phase:o})}let n=te([...t.values()]),r=t.size,i=1/0,a=1/0,o=-1/0,s=-1/0;for(let e=0;e<le;e++){let[t,c]=oe(n,e/le,r);t<i&&(i=t),c<a&&(a=c),t>o&&(o=t),c>s&&(s=c)}return isFinite(i)?{minX:i,minY:a,maxX:o,maxY:s}:{minX:0,minY:0,maxX:0,maxY:0}}function G(e){let t=e.find(e=>e.index===0),n=t?[t.coefficient[0],t.coefficient[1]]:[0,0],r=e.filter(e=>e.index!==0).slice().sort((e,t)=>t.amplitude-e.amplitude);if(r.length===0)return ue([{index:1,coefficient:[.5,0],amplitude:.5,phase:0}],n);let i=W(r),a=Math.max(i.maxX-i.minX,1e-6),o=Math.max(i.maxY-i.minY,1e-6),s=856/Math.hypot(a,o),c=r.filter(e=>2*e.amplitude*s>=ce);return ue(c.length>0?c:[r[0]],n)}function ue(e,t){let n=W(e),r=Math.max(n.maxX-n.minX,1e-6),i=Math.max(n.maxY-n.minY,1e-6),a=0;for(let t of e)a+=t.amplitude;return{terms:e,dc:t,halfSpanX:r/2,halfSpanY:i/2,centerX:(n.minX+n.maxX)/2,centerY:(n.minY+n.maxY)/2,diagonal:Math.hypot(r,i),chainReach:a}}var de=.1,fe=.22,pe=.11,me=.35,he=.4,ge=.5,_e=.15,K=1/64,ve=1/8,ye={source:`elliptic`,harmonics:6,showMachine:!0,rainbowChain:!0,trailArc:.43,markStroke:8,inkOffset:.7,squash:.55,glow:.14,intensity:1,richness:.5,speed:1,palette:[{L:.62,C:.19,h:34},{L:.86,C:.06,h:70}],respectReducedMotion:!0},be=C(`world`),q=2*Math.PI/be.response,xe=be.dampingFraction,Se=.22,Ce=.06,we=ge*q*q;function Te(){let e=0,t=0,n=0,r=!0;function i(e){!Number.isFinite(e)||e===0||(n=Math.min(Math.abs(e),we)*Math.sign(e))}function a(e){if(t===0&&n===0)return;let r=-q*q*t-2*xe*q*n;n+=r*e,t+=n*e,Math.abs(t)<1e-4&&Math.abs(n)<1e-4&&(t=0,n=0)}return{get headT(){return e},get momentum(){return t},step(o){if(o.frozen)return t=0,n=0,0;let s=Math.min(Math.max(o.dt,0),.05),c=o.speed/16;return o.engaged?(c+=o.scrubVelocity*_e,r&&o.burst>=Se?(r=!1,i(o.burst*4*Math.sign(o.scrubVelocity||1))):!r&&o.burst<=Ce&&(r=!0)):r=!0,c=Math.max(0,c+t),e=(e+c*s)%1,e<0&&(e+=1),a(s),c},set(t){e=(t%1+1)%1},flick(e){i(e)}}}var Ee=`
const TAU: f32 = 6.283185307179586;

struct Phasor {
  // (re, im, index, _pad)
  data: vec4<f32>,
};

struct ComputeUniforms {
  // c0: (headT, trailArc, _pad, _pad)
  c0: vec4<f32>,
  // ints: (harmonicN, sampleCount, termCount, _pad)
  ints: vec4<i32>,
};

@group(0) @binding(0) var<uniform> u: ComputeUniforms;
@group(0) @binding(1) var<storage, read> phasors: array<Phasor>;
// curveSamples[i] = (x, y, age, _pad) in MODEL space
@group(0) @binding(2) var<storage, read_write> curveSamples: array<vec4<f32>>;
// chainTips[k] = (x, y, _pad, _pad) in MODEL space
@group(0) @binding(3) var<storage, read_write> chainTips: array<vec4<f32>>;

// The truncated inverse DFT at parameter t over the first n terms — the transcription of
// math.ts partialSumAt:  c += vec2(re*cos - im*sin, re*sin + im*cos), angle = TAU*index*t.
fn partialSumAt(t: f32, n: i32) -> vec2<f32> {
  var c = vec2<f32>(0.0, 0.0);
  let lim = min(n, i32(arrayLength(&phasors)));
  for (var i = 0; i < lim; i = i + 1) {
    let p = phasors[i].data;
    let angle = TAU * p.z * t;
    let cs = cos(angle);
    let sn = sin(angle);
    c = c + vec2<f32>(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
  }
  return c;
}

@compute @workgroup_size(64)
fn cs_main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = i32(gid.x);
  let headT = u.c0.x;
  let trailArc = u.c0.y;
  let harmonicN = u.ints.x;
  let sampleCount = u.ints.y;

  // ── The comet body ──
  if (i < sampleCount) {
    let denom = max(f32(sampleCount - 1), 1.0);
    let frac = f32(i) / denom;                  // 0 = head, 1 = tail
    let age = 1.0 - frac;                       // 1 = head, 0 = tail
    var t = headT - trailArc * frac;
    t = t - floor(t);                           // fract -> [0,1)
    let pt = partialSumAt(t, harmonicN);
    curveSamples[i] = vec4<f32>(pt.x, pt.y, age, 0.0);
  }

  // ── The chain tips (k = 0..N). chainTips[0] is the origin. ──
  if (i <= harmonicN && i < i32(arrayLength(&chainTips))) {
    let tip = partialSumAt(headT, i);
    chainTips[i] = vec4<f32>(tip.x, tip.y, 0.0, 0.0);
  }
}
`,De=`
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

${I}
${L}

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
`,Oe=32,J={c0:0,ints:4};function ke(){let e=new ArrayBuffer(Oe);return{buffer:e,f32:new Float32Array(e),i32:new Int32Array(e)}}function Ae(e,t,n,r,i,a){let{f32:o,i32:s}=e;return o[J.c0+0]=t,o[J.c0+1]=n,o[J.c0+2]=0,o[J.c0+3]=0,s[J.ints+0]=r,s[J.ints+1]=i,s[J.ints+2]=a,s[J.ints+3]=0,e}var je=368,Y={r0:0,r1:4,r2:8,r3:12,ink:16,head:20,ints:24,lut:28};function Me(){let e=new ArrayBuffer(je);return{buffer:e,f32:new Float32Array(e),i32:new Int32Array(e)}}var Ne=.82;function Pe(e,t){let n=Math.max(e.halfSpanX,e.halfSpanY,1e-6),r=t?e.chainReach:0,i=Math.max(n,r,1e-6);return{centerX:e.centerX,centerY:e.centerY,scale:Ne/i}}function Fe(e,t,n){let r=Math.max(n,1)/2;return e/Math.max(t,1e-6)/r}function Ie(e,t,n){let r=t.h-e.h;for(;r>180;)r-=360;for(;r<-180;)r+=360;return{L:e.L+(t.L-e.L)*n,C:e.C+(t.C-e.C)*n,h:e.h+r*n}}function Le(e){let t=e.length>0?e.slice(0,4):[],n=t.length>0?t:[{L:.62,C:.19,h:34}],r=new Float32Array(64);for(let e=0;e<16;e++){let t=e/15*(n.length-1),i=Math.min(Math.floor(t),n.length-1),a=Math.min(i+1,n.length-1),o=Ie(n[i],n[a],t-i),s=O(D({L:o.L,C:Math.max(o.C,de),h:o.h}));r[e*4+0]=s[0],r[e*4+1]=s[1],r[e*4+2]=s[2],r[e*4+3]=0}let i=n[0];return{lut:r,ink:O(D({L:Math.max(0,i.L-fe),C:i.C,h:i.h})),head:O(D({L:Math.min(1,i.L+pe),C:i.C,h:i.h}))}}function Re(e,t){let{f32:n,i32:r}=e;n[Y.r0+0]=t.fit.centerX,n[Y.r0+1]=t.fit.centerY,n[Y.r0+2]=t.fit.scale,n[Y.r0+3]=t.aspect,n[Y.r1+0]=t.markHalfModel,n[Y.r1+1]=t.inkOffsetStrokes,n[Y.r1+2]=t.scaffoldFrac,n[Y.r1+3]=t.edgeMargin,n[Y.r2+0]=Math.min(Math.max(t.peakAlpha,0),1),n[Y.r2+1]=t.glow,n[Y.r2+2]=t.squash,n[Y.r2+3]=t.trailFadeExp,n[Y.r3+0]=t.trailFloor,n[Y.r3+1]=t.hueSweep,n[Y.r3+2]=t.ringStrokeModel,n[Y.r3+3]=+!!t.showMachine,n[Y.ink+0]=t.ramp.ink[0],n[Y.ink+1]=t.ramp.ink[1],n[Y.ink+2]=t.ramp.ink[2],n[Y.ink+3]=+!!t.rainbowChain,n[Y.head+0]=t.ramp.head[0],n[Y.head+1]=t.ramp.head[1],n[Y.head+2]=t.ramp.head[2],n[Y.head+3]=0,r[Y.ints+0]=t.sampleCount,r[Y.ints+1]=16,r[Y.ints+2]=t.chainCount,r[Y.ints+3]=0;for(let e=0;e<64;e++)n[Y.lut+e]=t.ramp.lut[e];return e}function ze(e){let t=new Float32Array(Math.max(e.length,1)*4);for(let n=0;n<e.length;n++){let r=e[n],i=n*4;t[i+0]=r.coefficient[0],t[i+1]=r.coefficient[1],t[i+2]=r.index,t[i+3]=0}return t}var Be=128,X=4,Ve=64,He=1.35,Ue=.34,We=.92,Z={chain:0,trail:1,head:2};function Ge(e){let{canvas:t,config:n,getSpectrum:r,getPalette:i,getHeadT:a,shouldContinue:o,settling:s,onFrame:c}=e;return function(e,l,u){let d=e.createShaderModule({label:`[FourierField] compute.wgsl`,code:Ee}),f=e.createShaderModule({label:`[FourierField] render.wgsl`,code:De}),p=e.createBuffer({label:`[FourierField] compute-uniforms`,size:ke().buffer.byteLength,usage:72}),m=e.createBuffer({label:`[FourierField] render-uniforms`,size:Me().buffer.byteLength,usage:72}),h=e.createBindGroupLayout({label:`[FourierField] compute-bgl`,entries:[{binding:0,visibility:X,buffer:{type:`uniform`}},{binding:1,visibility:X,buffer:{type:`read-only-storage`}},{binding:2,visibility:X,buffer:{type:`storage`}},{binding:3,visibility:X,buffer:{type:`storage`}}]}),g=e.createComputePipeline({label:`[FourierField] compute-pipeline`,layout:e.createPipelineLayout({bindGroupLayouts:[h]}),compute:{module:d,entryPoint:`cs_main`}}),_=e.createBindGroupLayout({label:`[FourierField] render-bgl`,entries:[{binding:0,visibility:3,buffer:{type:`uniform`}},{binding:1,visibility:3,buffer:{type:`read-only-storage`}},{binding:2,visibility:3,buffer:{type:`read-only-storage`}}]}),v=e.createPipelineLayout({bindGroupLayouts:[_]}),y={color:{srcFactor:`one`,dstFactor:`one`,operation:`max`},alpha:{srcFactor:`one`,dstFactor:`one`,operation:`max`}},b=t=>e.createRenderPipeline({label:`[FourierField] pipeline-L${t}`,layout:v,vertex:{module:f,entryPoint:`vs_main`,constants:{LAYER:t}},fragment:{module:f,entryPoint:`fs_main`,constants:{LAYER:t},targets:[{format:u,blend:y}]},primitive:{topology:`triangle-list`}}),x={chain:b(Z.chain),trail:b(Z.trail),head:b(Z.head)},S=ke(),C=Me(),w=null,T=null,E=null,D=null,O=null,k=null,A={centerX:0,centerY:0,scale:1},j=n.showMachine;function M(){T?.destroy(),E?.destroy(),D?.destroy(),T=null,E=null,D=null}function N(){let t=r(),i=j!==n.showMachine;if(!(t===w&&!i)){if(t!==w){w=t,M();let n=Math.max(t.terms.length,1);T=e.createBuffer({label:`[FourierField] phasors`,size:n*16,usage:136}),E=e.createBuffer({label:`[FourierField] curve-samples`,size:384*16,usage:Be}),D=e.createBuffer({label:`[FourierField] chain-tips`,size:(n+1)*16,usage:Be}),e.queue.writeBuffer(T,0,ze(t.terms)),O=e.createBindGroup({label:`[FourierField] compute-bg`,layout:h,entries:[{binding:0,resource:{buffer:p}},{binding:1,resource:{buffer:T}},{binding:2,resource:{buffer:E}},{binding:3,resource:{buffer:D}}]}),k=e.createBindGroup({label:`[FourierField] render-bg`,layout:_,entries:[{binding:0,resource:{buffer:m}},{binding:1,resource:{buffer:E}},{binding:2,resource:{buffer:D}}]})}j=n.showMachine,A=Pe(w,j)}}let P=Le(i()),F=Ke(i());function I(){let e=i(),t=Ke(e);t!==F&&(F=t,P=Le(e))}function L(e){}function R(r){if(c?.(r),N(),I(),!w||!O||!k)return;let i=w.terms.length,o=Math.max(1,Math.min(Math.round(n.harmonics),i)),s=n.showMachine?o:0;Ae(S,a(),n.trailArc,o,384,i),e.queue.writeBuffer(p,0,S.buffer);let u=Math.min(typeof window>`u`?1:window.devicePixelRatio||1,2),d=Math.min(t.width,t.height)/Math.max(u,1),f=t.width/Math.max(t.height,1),h=Fe(n.markStroke,A.scale,d)*.5,_=Fe(n.markStroke,A.scale,d),v=12/(Math.max(A.scale,1e-6)*Math.max(d,1));Re(C,{fit:A,aspect:f,markHalfModel:h,inkOffsetStrokes:n.inkOffset,scaffoldFrac:he,edgeMargin:v,peakAlpha:We*n.intensity,glow:n.glow,squash:n.squash,trailFadeExp:He,trailFloor:Ue,hueSweep:me,ringStrokeModel:_,showMachine:n.showMachine,rainbowChain:n.rainbowChain,sampleCount:384,chainCount:s,ramp:P}),e.queue.writeBuffer(m,0,C.buffer);let y=e.createCommandEncoder({label:`[FourierField] frame`}),b=y.beginComputePass();b.setPipeline(g),b.setBindGroup(0,O),b.dispatchWorkgroups(Math.ceil(384/Ve)),b.end();let T=y.beginRenderPass({colorAttachments:[{view:l.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:`clear`,storeOp:`store`}]});T.setBindGroup(0,k),s>0&&(T.setPipeline(x.chain),T.draw(6,s,0,0)),T.setPipeline(x.trail),T.draw(6,383,0,0),T.setPipeline(x.head),T.draw(6,1,0,0),T.end(),e.queue.submit([y.finish()])}return{frame:R,shouldContinue:o,settling:s,resize:L,teardown:()=>{M(),p.destroy(),m.destroy()}}}}function Ke(e){let t=``;for(let n of e)t+=`${n.L.toFixed(4)},${n.C.toFixed(4)},${n.h.toFixed(2)};`;return t}var qe=`[FourierField] WebGPU is required. This field paints the transform itself, so it ships one renderer and no lookalike — where WebGPU is absent it declares the failure and paints nothing.`;function Je(){return function(){throw Error(qe)}}var Ye=.02;function Xe(e,t){let{config:n,getSpectrum:r,getPalette:i}=t,a=t.mode??`live`,o=t.interactive,s=Te(),c=-1,u=y(0),d=-1/0,f=E({respectReducedMotion:n.respectReducedMotion}),p=M(),m=M(),h=null,_=null,v=null,b=1,x=!1,C=0;function w(){let e=performance.now(),t=R?.reducedMotion?40:160,a=1-Math.exp(-S(e,C)/(t/2));C=e;let o=r();v??=o;let s=o!==v,c=s&&b>Ye;s&&!c&&(v=o),c?b*=1-a:s||(b+=(1-b)*a),b>.999&&(b=1),h=p.step(n,e,t),_=m.step(i(),e,t),x=s||b<1||!p.settled||!m.settled}let D=new Proxy({},{get:(e,t)=>{let r=h??n;return t===`intensity`?r.intensity*b:Reflect.get(r,t)},has:(e,t)=>Reflect.has(h??n,t)}),O=()=>(t.freeze?.()??!1)||(R?.reducedMotion??!1);function k(e){w();let t=c>=0?(e-c)*1e3:16.7;c=e,f.tick(t);let n=o()&&f.active.value;s.step({dt:t/1e3,speed:D.speed,scrubVelocity:n?f.velocity.value.x:0,burst:n?f.burst.value:0,engaged:n,frozen:O()});let r=e*1e3;r-d>=100&&(d=r,u.value=s.headT)}let A=e=>{f.onPointerMove(e),o()&&R?.wake()},j=e=>{f.onPointerMove(e),f.reset(),f.onPointerEnter(),o()&&R?.wake()},P=()=>{f.onPointerLeave()},F=e=>e.parentElement??e;function I(e){let t=F(e);t.addEventListener(`pointermove`,A),t.addEventListener(`pointerenter`,j),t.addEventListener(`pointerleave`,P)}function L(e){let t=F(e);t.removeEventListener(`pointermove`,A),t.removeEventListener(`pointerenter`,j),t.removeEventListener(`pointerleave`,P)}let R=null,z=y(T(`webgpu`)),B=e=>e.engine===`webgpu`?e:{...e,engine:`webgpu`,adapter:`WebGPU unavailable`},V=!1,H=()=>{if(V)return null;let t=e.value;return t?(R||(I(t),R=N(t,{mode:a,respectReducedMotion:n.respectReducedMotion,dprPolicy:()=>2,composeIntersectionPark:!0,revealBloom:!0,setupWGPU:Ge({canvas:t,config:D,getSpectrum:()=>v??r(),getPalette:()=>_??i(),getHeadT:()=>s.headT,shouldContinue:()=>!0,settling:()=>x,onFrame:k}),setupGL:Je(),onStatus:e=>z.value=B(e)}),R.armAsync().catch(()=>void 0)),R):null};queueMicrotask(()=>H());let U={get backend(){return H()?.backend??`webgpu`},pause:()=>H()?.suspend(`manual`),resume:()=>H()?.resume(`manual`),wake:()=>H()?.wake(),get reducedMotion(){return R?.reducedMotion??!1},get headT(){return s.headT},headTLive:l(u),rendererStatus:l(z),setHeadT:e=>{s.set(e),u.value=s.headT,H()?.wake()},flick:e=>{s.flick(e),H()?.wake()},dispose:()=>{if(V)return;V=!0;let t=e.value;t&&L(t),f.dispose(),R?.dispose()}};return g(()=>U.dispose()),U}var Ze=[`data-engagement`,`data-unpainted`,`role`,`tabindex`,`aria-label`,`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`aria-valuetext`],Qe=j(m({__name:`FourierField`,props:{config:{},spectrum:{},getPalette:{},color:{},seed:{default:``},freeze:{type:Boolean,default:!1},interactive:{type:Boolean,default:!0}},emits:[`rendererStatus`,`unpainted`],setup(e,{expose:t,emit:n}){let r=n,a=e,l=o(`hostRef`),p=o(`canvasRef`),{isDark:m}=A(),g=f(()=>a.config??ye),_=f(()=>{if(a.spectrum&&a.spectrum.length>0)return G(a.spectrum);let e=g.value.source;if(e!==`elliptic`&&!(e in V))throw Error(`[FourierField] unknown source "${String(e)}". Pass "elliptic", a key of FOURIER_FIGURES, or an explicit \`spectrum\`.`);return G(e===`elliptic`?z(P(F(`fourier-field/${a.seed}`)),g.value.richness):B(V[e]))}),v=()=>_.value,b=f(()=>_.value.terms.length),x=f(()=>Math.max(1,Math.min(Math.round(g.value.harmonics),b.value))),S=f(()=>`N ${x.value}/${b.value}`);function C(e){if(!e.includes(`var(`)&&!e.includes(`light-dark(`))return e;let t=l.value;if(typeof window>`u`||!t)return e;if(e.includes(`var(`))return w(e,t);let n=t.style.color;t.style.color=e;let r=getComputedStyle(t).color;return t.style.color=n,r||e}let T=y(g.value.palette);function E(){if(a.getPalette){if(typeof document>`u`)return;T.value=a.getPalette()}else if(a.color){m.value;let e=C(a.color);if(e.includes(`var(`)||e.includes(`light-dark(`))return;let t=k(e);T.value=[{L:Math.max(.5,t.L),C:Math.max(.12,t.C),h:t.h},{L:Math.min(.9,t.L+.22),C:t.C*.4,h:t.h+18}]}else T.value=g.value.palette;if(T.value.length===0)throw Error(`[FourierField] the palette is empty — there is nothing to paint with.`)}let D=Xe(p,{config:new Proxy({},{get:(e,t)=>Reflect.get(g.value,t),has:(e,t)=>Reflect.has(g.value,t),ownKeys:()=>Reflect.ownKeys(g.value),getOwnPropertyDescriptor:(e,t)=>Reflect.getOwnPropertyDescriptor(g.value,t)}),getSpectrum:v,getPalette:()=>T.value,interactive:()=>a.interactive,freeze:()=>a.freeze});i(D.rendererStatus,e=>r(`rendererStatus`,e),{immediate:!0,flush:`sync`});let O=f(()=>D.rendererStatus.value.phase===`error`);i(O,e=>e&&r(`unpainted`,D.rendererStatus.value),{immediate:!0,flush:`sync`}),i(()=>a.config,()=>D.wake(),{deep:!0}),i([()=>a.color,()=>a.getPalette,m],E,{immediate:!0}),d(E),i(m,()=>D.wake()),i(()=>a.freeze,()=>D.wake());let j=y(!1),M=f(()=>Number(D.headTLive.value.toFixed(3))),N=f(()=>`${S.value} · ${Math.round(D.headTLive.value*100)}% through the period`);function I(e){D.setHeadT(D.headT+e)}function L(e){if(a.interactive){switch(e.key){case`ArrowRight`:I(K);break;case`ArrowLeft`:I(-K);break;case`ArrowUp`:I(ve);break;case`ArrowDown`:I(-ve);break;case`Home`:D.setHeadT(0);break;case`End`:D.setHeadT(.999);break;case` `:case`Spacebar`:j.value=!j.value,j.value?D.pause():D.resume();break;default:return}e.preventDefault()}}return t({backend:()=>D.backend,pause:D.pause,resume:D.resume,wake:D.wake,setHeadT:D.setHeadT,headT:D.headTLive,flick:D.flick,rendererStatus:D.rendererStatus}),(e,t)=>(h(),u(`div`,{"data-engagement":a.interactive?`held`:`ambient`,ref_key:`hostRef`,ref:l,class:s([`fourier-field`,{"fourier-field--interactive":a.interactive}]),"data-unpainted":O.value?``:void 0,role:a.interactive?`slider`:void 0,tabindex:a.interactive?0:void 0,"aria-label":a.interactive?`Fourier reconstruction parameter`:void 0,"aria-valuemin":a.interactive?0:void 0,"aria-valuemax":a.interactive?1:void 0,"aria-valuenow":a.interactive?M.value:void 0,"aria-valuetext":a.interactive?N.value:void 0,onKeydown:L},[c(`canvas`,{ref_key:`canvasRef`,ref:p,class:`fourier-field-canvas`,"aria-hidden":`true`},null,512)],42,Ze))}}),[[`__scopeId`,`data-v-3fb7eaf4`]]);function $e(e=128){return tt(et([[62,6],[30,6],[24,30],[50,30],[44,42],[20,42],[10,94],[22,94],[30,60],[40,36],[36,24],[56,18],[62,6]]),e)}function et(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e)a<t&&(t=a),o<n&&(n=o),a>r&&(r=a),o>i&&(i=o);let a=r-t||1,o=i-n||1,s=1/Math.max(a,o),c=(t+r)/2,l=(n+i)/2;return e.map(([e,t])=>[(e-c)*s,(t-l)*s])}function tt(e,t){let n=[],r=0;for(let t=0;t<e.length-1;t++){let i=e[t+1][0]-e[t][0],a=e[t+1][1]-e[t][1],o=Math.hypot(i,a);n.push(o),r+=o}let i=[];for(let a=0;a<t;a++){let o=a/t*r,s=0,c=0;for(;c<n.length&&s+n[c]<o;)s+=n[c],c++;if(c>=n.length){i.push([e[e.length-1][0],e[e.length-1][1]]);continue}let l=n[c]===0?0:(o-s)/n[c];i.push([e[c][0]+(e[c+1][0]-e[c][0])*l,e[c][1]+(e[c+1][1]-e[c][1])*l])}return i}function nt(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e)a<t&&(t=a),o<n&&(n=o),a>r&&(r=a),o>i&&(i=o);let a=r-t||1,o=i-n||1,s=1/Math.max(a,o),c=(t+r)/2,l=(n+i)/2;return e.map(([e,t])=>[(e-c)*s,(t-l)*s])}function rt(e,t){let n=[];for(let r=0;r<t;r++)n.push(e(r/t));return nt(n)}function it(e=256){return rt(e=>{let t=e*2*Math.PI;return[16*Math.sin(t)**3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]},e)}function at(e=5,t=256){let n=[],r=e*2;for(let e=0;e<r;e++){let t=e%2==0?.5:.21,i=e/r*2*Math.PI-Math.PI/2;n.push([t*Math.cos(i),t*Math.sin(i)])}n.push(n[0]);let i=[],a=0;for(let e=0;e<n.length-1;e++){let t=Math.hypot(n[e+1][0]-n[e][0],n[e+1][1]-n[e][1]);i.push(t),a+=t}let o=[];for(let e=0;e<t;e++){let r=e/t*a,s=0,c=0;for(;c<i.length&&s+i[c]<r;)s+=i[c],c++;if(c>=i.length){o.push([n[n.length-1][0],n[n.length-1][1]]);continue}let l=i[c]>0?(r-s)/i[c]:0;o.push([n[c][0]+(n[c+1][0]-n[c][0])*l,n[c][1]+(n[c+1][1]-n[c][1])*l])}return nt(o)}function Q(e,t,n){return{key:e,label:t,points:n,spectrum:ee(se(Float64Array.from(n.flat()),n.length/2)).sort((e,t)=>Math.abs(e.index)-Math.abs(t.index)||t.index-e.index)}}var ot=[Q(`f-mark`,`ℱ wordmark`,$e(160)),Q(`heart`,`Heart`,it(256)),Q(`star`,`Star`,at(5,256))];function st(e){return ot.find(t=>t.key===e)??ot[0]}var ct={richness:.5,showMachine:!0,rainbowChain:!0,interactive:!0,trailArc:.6,markStroke:8,inkOffset:.7,squash:.55,glow:.14,intensity:1,speed:1,color:`var(--viz-fourier)`},$=(e,t,n,r={})=>({key:e,label:t,config:{...ct,source:e,harmonics:n,...r}}),lt=[$(`elliptic`,`Generated`,6),$(`f-mark`,`Script F`,24),$(`heart`,`Heart`,24,{color:`var(--viz-legendre)`}),$(`star`,`Star`,18,{color:`var(--viz-chebyshev)`}),$(`trefoil`,`Trefoil`,2,{trailArc:1}),$(`quatrefoil`,`Quatrefoil`,2,{trailArc:1}),$(`pentafoil`,`Pentafoil`,2,{trailArc:1,color:`var(--viz-chebyshev)`}),$(`hexafoil`,`Hexafoil`,2,{trailArc:1,color:`var(--viz-legendre)`}),$(`spiro`,`Spirograph`,3,{trailArc:1})];function ut(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function dt(e,t){return e===`elliptic`?G(z(ut(24301),t)):e in V?G(B(V[e])):G(st(e).spectrum)}var ft={class:`absolute inset-0`},pt={key:0,role:`status`,class:`fourier-notice`},mt=m({__name:`fourier-field.stage`,props:t({studio:{default:()=>lt[0].config},paused:{type:Boolean,default:!1}},{unavailable:{type:Boolean,default:!1},unavailableModifiers:{}}),emits:[`update:unavailable`],setup(e){let t=e,o=r(e,`unavailable`),s=e=>{o.value=e.phase===`error`},l=f(()=>dt(t.studio.source,t.studio.richness)),{isDark:d}=A(),m=v(null),g=f(()=>{d.value;let e=m.value??document.body,n=e.style.color;e.style.color=t.studio.color;let r=getComputedStyle(e).color;e.style.color=n;let i=k(r||`rgb(214 108 76)`);return[{L:Math.max(.52,i.L),C:Math.max(.14,i.C),h:i.h},{L:Math.min(.9,i.L+.24),C:i.C*.4,h:i.h+16}]}),y=()=>g.value,S=()=>t.studio,C=p({...ye,get source(){return S().source},get harmonics(){return Math.min(S().harmonics,l.value.terms.length)},get showMachine(){return S().showMachine},get rainbowChain(){return S().rainbowChain},get trailArc(){return S().trailArc},get markStroke(){return S().markStroke},get inkOffset(){return S().inkOffset},get squash(){return S().squash},get glow(){return S().glow},get intensity(){return S().intensity},get richness(){return S().richness},get speed(){return S().speed},respectReducedMotion:!0}),w=v(null);return i(()=>t.paused,e=>e?w.value?.pause():w.value?.resume()),(t,r)=>(h(),u(`div`,ft,[c(`span`,{ref_key:`probe`,ref:m,class:`sr-only`,"aria-hidden":`true`},null,512),n(a(Qe),{ref_key:`field`,ref:w,config:C,spectrum:l.value.terms,"get-palette":y,interactive:e.studio.interactive,onRendererStatus:s},null,8,[`config`,`spectrum`,`interactive`]),n(x,{name:`fourier-notice`,appear:``},{default:_(()=>[o.value?(h(),u(`p`,pt,` This browser cannot draw the Fourier field. `)):b(``,!0)]),_:1})]))}}),ht=e({default:()=>gt}),gt=j(mt,[[`__scopeId`,`data-v-afdde675`]]);export{dt as i,ht as n,lt as r,gt as t};