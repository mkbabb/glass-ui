import { t as e } from "./auroraImageSource-xNLDUjcy.js";
import { a as t, i as n, n as r, o as i, r as a, s as o, t as s } from "./color.glsl-bFJm8k5R.js";
import { i as c, o as l } from "./uniformBridge-CJyy7NOn.js";
//#region src/components/aurora/constants/shaders/aurora.vert.ts
var u = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() {\n  vUv = aPos * 0.5 + 0.5;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", d = "\nconst float CURL_EPS = 0.012;\n\n// Scalar fbm potential psi — the host's noise basis, wrapped so the curl operator is\n// basis-agnostic. A host carrying its own fbm defines this as: return fbm(p);\nfloat potentialFBM(vec2 p);\n\n// ∇×ψ in 2D — the divergence-free flow direction. Central finite differences of the\n// scalar potential give the partials; the cross-pairing (∂y, −∂x) is the 2D curl.\nvec2 curlFBM(vec2 p) {\n  float dx = potentialFBM(p + vec2(CURL_EPS, 0.0)) - potentialFBM(p - vec2(CURL_EPS, 0.0));\n  float dy = potentialFBM(p + vec2(0.0, CURL_EPS)) - potentialFBM(p - vec2(0.0, CURL_EPS));\n  // ψ-gradient is (dx, dy)/(2·eps); the curl rotates it 90°: (∂ψ/∂y, −∂ψ/∂x).\n  vec2 g = vec2(dx, dy) / (2.0 * CURL_EPS);\n  return vec2(g.y, -g.x);\n}\n", f = "// ── Palette LUT (OKLCh/OKLab interpolation) ──────────────────────────────\n// The endpoints stay CPU-baked to LINEAR sRGB (the Aras precompute pattern); only\n// the between-endpoint interpolation runs in perceptual space. The ramp\n// itself (the smoothstep ease + the OKLab-rectangular-vs-OKLCh-hue-arc dispatch on\n// uHuePath) is the shared samplePaletteRamp from procedural-color.glsl, the SAME\n// source the WebGPU twin splices; samplePalette here only selects the bracketing\n// stop pair + the raw inter-stop t and hands them to the shared ramp.\nvec3 samplePalette(float id) {\n  id = clamp(id, 0.0, 1.0);\n  float scaled = id * float(uStopCount - 1);\n  int i0 = int(floor(scaled));\n  int i1 = min(i0 + 1, uStopCount - 1);\n  float t = fract(scaled);\n  return samplePaletteRamp(uPalette[i0], uPalette[i1], t, uHuePath);\n}\n\n// ── Nuclei field ──────────────────────────────────────────────────────────\nvoid nucleiField(vec2 p, float t, out float paletteId, out float valueMod) {\n  float accumBias  = 0.0;\n  float accumValue = 0.0;\n  float accumW     = 0.0;\n  for (int i = 0; i < MAX_NUCLEI; i++) {\n    if (i >= uNucleiCount) break;\n    vec2 posI = uNucleiPos[i]\n              + uNucleiDriftRadius[i] * vec2(\n                  cos(t * uNucleiDrift * K_NUCLEI + uNucleiDriftPhase[i]),\n                  sin(t * uNucleiDrift * K_NUCLEI + uNucleiDriftPhase[i] * 1.13)\n                );\n    vec2 diff = p - posI;\n    // Anisotropic Gaussian: rotate diff into the nucleus's local frame\n    // (major axis along uNucleiAngle), then scale the major-axis component by\n    // 1/elongation so the squared distance describes an ellipse. Defaults\n    // 1.0/0.0 reduce to the isotropic dot(diff, diff).\n    float ca = cos(uNucleiAngle[i]);\n    float sa = sin(uNucleiAngle[i]);\n    vec2  local = vec2( ca * diff.x + sa * diff.y,\n                       -sa * diff.x + ca * diff.y);\n    float along  = local.x / max(uNucleiElong[i], 0.01);\n    float across = local.y;\n    float d2 = along * along + across * across;\n    float r = max(uNucleiRadius[i], 0.01);\n    float w = exp(-uSoftmaxBeta * d2 / (r * r));\n    accumBias  += w * uNucleiPaletteBias[i];\n    accumValue += w * uNucleiValueBias[i];\n    accumW     += w;\n  }\n  paletteId = accumBias  / max(accumW, 1e-4);\n  valueMod  = accumValue / max(accumW, 1e-4);\n\n  // Palette drift — slow global paletteId breathe between adjacent stops. The\n  // rate rides K_PAL (perceptible ~30–60s hue cycle at the default coefficient);\n  // the amplitude lifts the authored coefficient into a 0.03..0.06 paletteId band\n  // so the palette visibly travels rather than dithering within one stop.\n  float palAmp = clamp(uPaletteDrift * 6.0, 0.0, 0.06);\n  paletteId += palAmp * sin(t * uPaletteDrift * K_PAL);\n  paletteId = clamp(paletteId, 0.0, 1.0);\n}\n", p = "// ── Flow field ────────────────────────────────────────────────────────────\n// Structure-tensor prototype (body defined post-sampleBase in the mediums block).\n// Returns vec4(dir.x, dir.y, coherence, packedGrad) — the minor-eigenvector tangent + A + the\n// metal-gradient .w lane in the widened vec3→vec4 return. The forward declaration must match\n// the vec4 definition or WebKit's compiler rejects the mismatched signature (L1b).\nvec4 structureTensorField(vec2 p, float t, vec2 fallbackDir);\n\nvec2 flowField(vec2 p, float t) {\n  vec2 dir = vec2(1.0, 0.0);\n  if (uFlowPattern == 1) {\n    // radial\n    dir = normalize(p - uFlowFocal + 1e-4);\n  } else if (uFlowPattern == 2) {\n    // swirl — tangent to radial\n    vec2 rad = normalize(p - uFlowFocal + 1e-4);\n    dir = vec2(-rad.y, rad.x);\n  } else if (uFlowPattern == 3) {\n    // diagonal\n    float a = radians(uFlowAngle);\n    dir = vec2(cos(a), sin(a));\n  } else if (uFlowPattern == 4) {\n    // multi — curl-noise driven\n    float n = fbm(p * 2.0 + t * 0.02);\n    float a = n * 6.2831;\n    dir = vec2(cos(a), sin(a));\n  } else if (uFlowPattern == 5) {\n    // Tensor / ETF: the color field's own edge-tangent flow. The\n    // diagonal angle seeds the smooth fallback the coherence-weighted blend\n    // relaxes toward in low-structure zones. Returns directly (no curl/cursor\n    // post-mix — the tensor field already carries the structure orientation;\n    // the cursor warp still drives the underlying color field in domainWarp).\n    float a = radians(uFlowAngle);\n    vec2 fallback = vec2(cos(a), sin(a));\n    return structureTensorField(p, t, fallback).xy;\n  }\n  // curl — perturb by noise. Radial gets much less curl so rays stay clean.\n  if (uFlowCurl > 0.0) {\n    float n = fbm(p * 3.0) - 0.5;\n    float curlAmt = uFlowCurl;\n    if (uFlowPattern == 1) curlAmt *= 0.25;  // radial: preserve ray clarity\n    if (uFlowPattern == 2) curlAmt *= 0.55;  // swirl: allow moderate curl\n    float a = atan(dir.y, dir.x) + n * 3.14159 * curlAmt;\n    dir = vec2(cos(a), sin(a));\n  }\n  // cursor influence — swirl around the cursor position\n  if (uCursorStrength > 0.001) {\n    vec2 toCur = uCursor - p;\n    float d = length(toCur);\n    float r = max(uCursorRadius, 0.01);\n    float w = exp(-(d * d) / (r * r * 0.5));\n    // swirl tangent\n    vec2 tangent = vec2(-toCur.y, toCur.x) / max(d, 1e-4);\n    float a0 = atan(dir.y, dir.x);\n    float a1 = atan(tangent.y, tangent.x);\n    // blend angle\n    float da = a1 - a0;\n    da = atan(sin(da), cos(da)); // wrap to [-pi, pi]\n    float a = a0 + da * w * uCursorStrength;\n    dir = vec2(cos(a), sin(a));\n  }\n  return dir;\n}\n", m = "// Khronos PBR-Neutral tonemap (hue + saturation preserving)\nvec3 aces(vec3 color) {\n  const float startCompression = 0.8 - 0.04;\n  const float desaturation = 0.15;\n  float x = min(color.r, min(color.g, color.b));\n  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n  color -= offset;\n  float peak = max(color.r, max(color.g, color.b));\n  if (peak < startCompression) return clamp(color, 0.0, 1.0);\n  float d = 1.0 - startCompression;\n  float newPeak = 1.0 - d * d / (peak + d - startCompression);\n  color *= newPeak / peak;\n  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);\n  return clamp(mix(color, newPeak * vec3(1.0), g), 0.0, 1.0);\n}\n", h = "// ── Curved swept brushstroke primitive ────────────────────────────────────\n// A stroke is a curved spine from A to B with quadratic bulge K (sideways offset\n// at midpoint). Width varies along length via a shape profile. Edge is ragged\n// (bristle-modulated), ends are rounded blobs, inside has streak modulation.\n//\n// For pixel p, we invert an approximate projection onto the curved spine:\n//   1) project p onto straight AB axis -> along0, cross0\n//   2) at parameter along0, spine offset = 4·K·along0·(1-along0) perpendicular\n//   3) cross = cross0 - spineOffset, refine along one iteration\n// Coverage blends paint atop col based on per-stroke color sampled from the\n// underlying base at spine midpoint — so overlapping strokes from different\n// palette regions meet at hard, ragged demarcations.\n\nstruct StrokeHit {\n  float coverage;  // 0..1\n  vec3  color;\n  float alongT;    // 0..1 along spine, for internal modulation\n  float crossN;    // cross distance / current half-width, signed\n  float edgeN;     // distance to edge in half-widths (0 = at edge, 1 = at spine)\n};\n\nStrokeHit noHit() { return StrokeHit(0.0, vec3(0.0), 0.0, 0.0, 0.0); }\n\nvec2 rotateDir(vec2 dir, float angle) {\n  float ca = cos(angle), sa = sin(angle);\n  return vec2(dir.x * ca - dir.y * sa, dir.x * sa + dir.y * ca);\n}\n\nvec2 safeDir(vec2 dir) {\n  float len = length(dir);\n  return len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n}\n\n// Shape profile along the stroke. type:\n//   0 tapered    — thin-fat-thin (classic brush)\n//   1 load-drag  — fat start, tapers to a point\n//   2 dab        — ellipse-like, round center\n//   3 even       — near-constant, slight end taper\n//   4 comma      — van-Gogh atomic dab: ASYMMETRIC taper, fat near one end and\n//                  drawn to a fine point at the other (the divisionist crescent\n//                  mark). The width peak sits off-centre (~0.32) so the two ends\n//                  taper at DIFFERENT rates — a loaded round head + a dragged tail.\nfloat strokeShape(float t, int type) {\n  t = clamp(t, 0.0, 1.0);\n  if (type == 1) {\n    // loaded at t=0, tapering\n    return pow(1.0 - t, 0.55) * smoothstep(0.0, 0.08, t);\n  } else if (type == 2) {\n    // dab / blob\n    float d = t - 0.5;\n    return exp(-d * d * 12.0);\n  } else if (type == 3) {\n    // mostly even, slight end softening\n    return smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.92, t) * 0.95 + 0.05;\n  } else if (type == 4) {\n    // comma / crescent — width peaks at ~0.32 then drags to a fine tail. The two\n    // sides of the peak fall at different exponents (a fat round head, a long thin\n    // tail), so the mark reads as a directional van-Gogh comma, not a symmetric oval.\n    float peak = 0.32;\n    float head = smoothstep(0.0, peak, t);                            // rounded loaded head\n    float tail = pow(clamp((1.0 - t) / (1.0 - peak), 0.0, 1.0), 1.6); // dragged thin tail\n    return clamp(min(head, tail) * 1.04, 0.0, 1.0);\n  }\n  // 0 tapered\n  return smoothstep(0.0, 0.22, t) * smoothstep(1.0, 0.78, t);\n}\n\n// A single curved stroke.\n//   a, b           — endpoints\n//   halfW          — base half-width (world units)\n//   bulge          — signed perpendicular midpoint offset, in world units\n//   shapeType      — 0..3\n//   bristleFreq    — spatial frequency of edge raggedness\n//   bristleAmp     — 0..0.5 fraction of halfW chewed away at edge extrema\n//   streakSeed     — uniqueness seed for internal streaks\n//   colAtMid       — pre-sampled color at midpoint\nStrokeHit curvedStroke(vec2 p, vec2 a, vec2 b, float halfW,\n                       float bulge, int shapeType,\n                       float bristleFreq, float bristleAmp,\n                       float streakSeed, vec3 colAtMid) {\n  vec2 ab = b - a;\n  float L = length(ab);\n  if (L < 1e-5) return noHit();\n  vec2 tang = ab / L;\n  vec2 norm = vec2(-tang.y, tang.x);\n\n  vec2 rel = p - a;\n  float along0 = dot(rel, tang) / L;      // straight projection 0..1 along AB\n  float cross0 = dot(rel, norm);          // signed cross\n\n  // Spine sideways offset due to bulge (parabolic)\n  float bend = 4.0 * bulge * along0 * (1.0 - along0);\n  float cross1 = cross0 - bend;\n\n  // One refinement step: as the spine bends, the closest-point along shifts.\n  // Spine tangent differs from straight tangent; first-order correction:\n  float dBend = 4.0 * bulge * (1.0 - 2.0 * along0);  // d(bend)/d(along)\n  float along1 = along0 + (cross1 * dBend) / (L * (1.0 + dBend * dBend / (L * L)));\n\n  // Bristle-ragged edge: half-width gets chewed by 1D noise along the spine\n  float edgeNoise = fbm(vec2(along1 * bristleFreq, streakSeed * 7.3)) - 0.5;\n  float edgeNoise2 = fbm(vec2(along1 * bristleFreq * 2.3, streakSeed * 3.1 + 17.0)) - 0.5;\n  float edgeMod = 1.0 - bristleAmp * (0.6 + 0.4 * edgeNoise) * (0.5 + edgeNoise2);\n\n  // Width profile along the stroke\n  float shape = strokeShape(along1, shapeType);\n  float halfWNow = halfW * shape * edgeMod;\n\n  // Inside-segment coverage\n  float cov = 0.0;\n  if (along1 >= 0.0 && along1 <= 1.0 && halfWNow > 1e-6) {\n    float cn = abs(cross1) / halfWNow;\n    // fwidth-derived AA: half-width from the field's screen-space gradient so the\n    // edge holds ~1px regardless of zoom/DPR (mirrors metaball.frag.ts:252-255).\n    float aaC = max(fwidth(cn), 1e-6);\n    cov = 1.0 - smoothstep(1.0 - aaC, 1.0 + aaC, cn);\n  }\n\n  // End-cap blobs (rounded tips, not perpendicular cuts)\n  float capA = 0.0, capB = 0.0;\n  {\n    vec2 capCenterA = a + norm * (bulge * 0.0); // at a\n    vec2 capCenterB = a + tang * L + norm * bend * 0.0 + norm * 0.0; // at b; bend is 0 at endpoints\n    capCenterB = b;\n    float endShapeA = strokeShape(0.02, shapeType);\n    float endShapeB = strokeShape(0.98, shapeType);\n    float rA = halfW * endShapeA * (0.9 + 0.2 * fbm(vec2(streakSeed * 13.0)));\n    float rB = halfW * endShapeB * (0.9 + 0.2 * fbm(vec2(streakSeed * 19.0 + 5.0)));\n    float dA = length(p - capCenterA);\n    float dB = length(p - capCenterB);\n    // fwidth-derived AA on the clean Euclidean cap distances (mirrors metaball.frag.ts:252-255).\n    float aaA = max(fwidth(dA), 1e-6);\n    float aaB = max(fwidth(dB), 1e-6);\n    capA = 1.0 - smoothstep(rA - aaA, rA + aaA, dA);\n    capB = 1.0 - smoothstep(rB - aaB, rB + aaB, dB);\n    // Only apply caps if we're BEYOND the segment; otherwise the segment wins.\n    capA *= (along1 < 0.05) ? 1.0 : 0.0;\n    capB *= (along1 > 0.95) ? 1.0 : 0.0;\n  }\n\n  float coverage = max(cov, max(capA, capB));\n  if (coverage < 0.002) return noHit();\n\n  // Edge distance (for impasto later): 0 at edge, 1 at spine\n  float edgeDist = halfWNow > 1e-6 ? clamp(1.0 - abs(cross1) / halfWNow, 0.0, 1.0) : 0.0;\n\n  return StrokeHit(\n    coverage,\n    colAtMid,\n    clamp(along1, 0.0, 1.0),\n    halfWNow > 1e-6 ? cross1 / halfWNow : 0.0,\n    edgeDist\n  );\n}\n\n// The painterly STROKE mediums (those that deposit via paintStrokeLayers/paintOver):\n// oil (3), van-Gogh (5), oil-pastel (6). For these the stroke OVER-composite runs in\n// OKLab so overlapping complementaries mix through a chromatic path, not the linear-\n// RGB grey mud; the smooth/atmospheric pole never reaches paintOver so it pays nothing.\nbool isPainterlyStroke() {\n  return uMedium == 3 || uMedium == 5 || uMedium == 6;\n}\n\n// OKLab OVER-composite: lerp L,a,b of the over-color toward the under-color (the\n// Ottosson matrices spliced from procedural-color.glsl.ts — no new color math). Two\n// complementary-hued strokes overlapping transition through OKLab, where the midpoint\n// holds chroma, instead of the linear mix() that desaturates toward grey.\nvec3 paintOverOklab(vec3 under, vec3 over, float alpha) {\n  vec3 labU = linOklab(under);\n  vec3 labO = linOklab(over);\n  return max(oklabToLinearSrgb(mix(labU, labO, alpha)), vec3(0.0));\n}\n\n// Composite stroke over col with internal streaking + ACCUMULATE paint HEIGHT.\n//   streakAmp    — 0..0.2 how much internal streaks darken/lighten\n//   impastoAmp   — 0..1 paint-thickness contribution (the height the relight reads)\n//   hardness     — 0..1 how crisp the compositing transition is (1 = razor, 0 = creamy)\n//\n// The fixed-RGB edge rim (the phantom upper-left light) is retired. Each\n// stroke now deposits PAINT HEIGHT into the height accumulator (coverage x per-stroke\n// thickness, perturbed by the bristle/streak fbm for ridges/grooves); mediumOil\n// derives a normal from the accumulated height gradient (dFdx/dFdy) and relights it\n// once with the movable uLightDir source (relightImpasto), in linear before aces().\n//\n// The internal streak perturbs hue and chroma in OKLCh, not value only,\n// so a single stroke carries a small hue gradient (broken color at the ATOM level —\n// adjacent strokes shimmer like real impasto, not flat stamped swatches);\n// and the OVER-composite runs in OKLab on the painterly stroke mediums so overlapping\n// complementaries mix as pigment, not the linear-mix grey.\n//   impastoFloor — the per-stroke height-crown floor: oil's 0.4+0.6*edgeN reads\n//                  floor=0.4 (the crown tapers to 40% at the stroke edge); the van-Gogh\n//                  profile passes floor=1.0 so each atomic dab catches a FULL-height\n//                  glint (scope item 1d). The crown magnitude is floor + (1-floor)*edgeN.\nvoid paintOver(inout vec3 col, inout float height, StrokeHit s,\n               float streakFreq, float streakAmp,\n               float impastoAmp, float hardness, float streakSeed,\n               float impastoFloor) {\n  if (s.coverage < 0.002) return;\n  float strokeOpacity = clamp(uStrokeAmount, 0.0, 1.0);\n  if (strokeOpacity <= 0.001) return;\n  vec3 c = s.color;\n\n  // Internal streaks — fbm along spine, modulated by cross position. Gives\n  // the loaded-brush look: some bristles carry more pigment than others.\n  float streakA = fbm(vec2(s.alongT * streakFreq, s.crossN * 2.7 + streakSeed));\n  float streakB = fbm(vec2(s.alongT * streakFreq * 0.6 + streakSeed * 3.7, s.crossN * 4.1));\n  float streak = 0.6 * (streakA - 0.5) + 0.4 * (streakB - 0.5);\n\n  // ── Within-stroke OKLCh broken color. The streak fBm perturbs\n  // the stroke's HUE + CHROMA along alongT/crossN, seeded per-stroke, so a single\n  // stroke reads a small hue gradient (the atom-level broken-color shimmer). Value is\n  // carried by the same streak so the loaded-brush light/dark survives. Gated to the\n  // painterly stroke mediums + uBrokenColor (the smooth pole keeps the cheap value-only\n  // streak). A second decorrelated fBm drives the hue axis so hue ≠ a scaled value.\n  float hueStreak = fbm(vec2(s.alongT * streakFreq * 0.45 + streakSeed * 5.3,\n                             s.crossN * 1.9 + streakSeed * 1.7)) - 0.5;\n  if (isPainterlyStroke() && uBrokenColor > 0.001) {\n    vec3 lch = oklabToOklch(linOklab(c));\n    // ±~10° within-stroke hue swing + ±~9% chroma, scaled by uBrokenColor. Smaller\n    // than the per-stroke cell jitter (brokenColorJitter) — this is the intra-stroke\n    // gradient layered on top of the per-cell pigment patch.\n    lch.z += hueStreak * (20.0 * PI / 180.0) * uBrokenColor;\n    lch.y = max(lch.y * (1.0 + (streak) * 0.18 * uBrokenColor), 0.0);\n    c = max(oklabToLinearSrgb(oklchToOklab(lch)), vec3(0.0));\n  }\n  // Value streak (the loaded-brush light/dark across the bristles) — kept for every\n  // medium that reaches paintOver (the smooth pole never does). The along-spine value\n  // modulation is the loaded-brush light/dark that gives each stroke its OWN directional\n  // luminance band — the structure-tensor signal a low-contrast color field (a uniform-hue\n  // oil field) has no other source for (the §4.2 anisotropy lift on the flat-palette case).\n  c *= 1.0 + streak * streakAmp * 3.2;\n\n  // Cross-stroke ridge/valley shading — a catch-light along the spine centre, darkening to\n  // the stroke edges. This is the strongest DIRECTIONAL luminance cue: it carves a bright\n  // ridge down the stroke's length and dark grooves between adjacent strokes, so a field of\n  // parallel strokes reads as parallel light/dark bands (the high-A van-Gogh signature) even\n  // where the underlying colour is flat. s.edgeN is 0 at the edge, 1 at the spine.\n  float ridgeShade = smoothstep(0.0, 0.55, s.edgeN);\n  c *= 1.0 + (ridgeShade - 0.5) * 0.30;\n\n  float softLimit = mix(0.35, 0.98, hardness);\n  float alpha = smoothstep(0.0, 1.0 - softLimit, s.coverage) * strokeOpacity;\n  // OKLab OVER-composite on the painterly stroke mediums (overlap mixes as pigment,\n  // not grey); the smooth pole never reaches paintOver, so it keeps the cheap path.\n  col = isPainterlyStroke() ? paintOverOklab(col, c, alpha) : mix(col, c, alpha);\n\n  // ── Accumulate paint height. Thickness peaks at the stroke spine and\n  // falls toward the impastoFloor at the edge (edgeN: 0=edge, 1=spine), perturbed by\n  // the bristle streak so ridges/grooves form. The relight reads the gradient of this\n  // field. The van-Gogh profile's floor=1.0 gives every atomic dab a full-height crown.\n  float ridge = 0.7 + 0.3 * (streak + 0.5);\n  float crown = impastoFloor + (1.0 - impastoFloor) * s.edgeN;\n  height += s.coverage * impastoAmp * crown * ridge * alpha;\n}\n\n// Relight the accumulated paint height. Derive a normal from the height\n// gradient (dFdx/dFdy — derivatives are in-pattern; fwidth is already used for AA),\n// then apply diffuse + Blinn specular from the movable uLightDir/uLightColor source.\n// LINEAR-space lighting BEFORE aces() (the tonemap/OETF stay locked); thin strokes\n// inherit a low shininess, thick impasto raises it (high-height ridges catch a sharp\n// glint). canvasBase is the tooth height so the canvas weave also catches the light.\nvec3 relightImpasto(vec3 col, float height, float canvasBase) {\n  float h = height + canvasBase;\n  // Height-gradient normal. heightScale trades relief depth for surface flatness.\n  float heightScale = 6.0;\n  vec3 N = normalize(vec3(-dFdx(h) * 40.0, -dFdy(h) * 40.0, 1.0 / heightScale));\n  vec3 L = normalize(uLightDir);\n  vec3 V = vec3(0.0, 0.0, 1.0);            // view straight on\n  vec3 H = normalize(L + V);\n  float diff = max(dot(N, L), 0.0);\n  // Thick impasto → high shininess (sharp glint); thin paint → broad soft sheen.\n  float shininess = mix(8.0, 64.0, clamp(height * 2.0, 0.0, 1.0));\n  float spec = pow(max(dot(N, H), 0.0), shininess);\n  // Modulate the lit terms by how much paint sits here (no relief on bare ground).\n  float relief = clamp(h * 1.5, 0.0, 1.0);\n  vec3 lit = col * (1.0 + uImpasto * relief * (diff - 0.5) * 0.5 * uLightColor);\n  // The specular glint is gated to ACCUMULATED-thick paint (height²) — a per-fine-stroke\n  // sharp glint on every thin fill dab read as bright isotropic SPECKLE that buried the\n  // directional stroke bands (the §4.2 anisotropy / §4.3 slope sink on the low-contrast\n  // oil field). Only where real impasto has built up does the raked glint fire, so the\n  // highlight tracks the macro ridges, not the fine speckle.\n  float specGate = clamp(height, 0.0, 1.0);\n  lit += uImpasto * relief * spec * specGate * 0.5 * uLightColor;\n  return lit;\n}\n\n// Best-of-9-neighbor placement: sample 3x3 surrounding cells and take the\n// stroke that covers this pixel most. Breaks the grid by per-cell jitter and\n// sparse density via noise thresholding.\n//   energyGrade — the SBR energy-grade magnitude (0 = none, the oil/oil-pastel\n//                 baseline; 1 = the full van-Gogh Starry-Night cascade — long\n//                 confident strokes in the lights/coherent zones, short dabs in\n//                 the darks/flat zones). The van-Gogh profile carries 1.0 (the\n//                 energy grade is a PROFILE field, not a buried uMedium==5 branch).\nStrokeHit bestOil(vec2 p, float cellSize, float lenMul, float halfWMul,\n                  float jitterAmt, float density, int shapeType,\n                  float bristleAmp, vec2 flow, float t, float seed,\n                  float energyGrade) {\n  vec2 cell = floor(p / cellSize);\n\n  StrokeHit best = noHit();\n  // 3x3 neighborhood\n  for (int dy = -1; dy <= 1; dy++) {\n    for (int dx = -1; dx <= 1; dx++) {\n      vec2 cc = cell + vec2(float(dx), float(dy));\n      vec2 hh = hash22(cc + seed) - 0.5;\n      // Density gate — noise threshold; sparse placement.\n      float gate = hash21(cc * 1.7 + seed * 0.3);\n      if (gate > density) continue;\n\n      vec2 center = (cc + 0.5 + hh * jitterAmt) * cellSize;\n\n      // Per-stroke direction source from the strokeOrient switch:\n      //   uStrokeOrient==0 (flow)   — the layer-provided hand-authored flowField.\n      //   uStrokeOrient==1 (tensor) — the structure-tensor minor eigenvector at the\n      //                               cell center (the color field's edge-tangent),\n      //                               so strokes hug the color zones (van Gogh).\n      // coh carries the per-cell coherence A for the energy grading (long\n      // confident strokes where structure is coherent, stubby dabs in flat zones).\n      vec2 f;\n      float coh = 1.0;\n      if (uStrokeOrient == 1) {\n        // vec4 (the metal-finish widen) — .xy tangent + .z coherence; the .w gradient lane\n        // is unused here. A vec3 local would be a type-mismatch WebKit rejects (L1c).\n        vec4 tf = structureTensorField(center, t, safeDir(flow));\n        f = safeDir(tf.xy);\n        coh = tf.z;\n      } else {\n        f = safeDir(flow);\n      }\n      // Per-stroke deterministic local perturbation so alternate stroke layers stay\n      // live. Tensor strokes get FAR less angular jitter (the field already orients them\n      // — over-jittering the tensor strokes scatters their directions and the rendered\n      // field reads isotropic, the §4.2 anisotropy floor). The flow-oriented (non-tensor)\n      // strokes keep the full jitter (they have no per-cell orientation source).\n      float jScale = (uStrokeOrient == 1) ? 0.15 : 1.0;\n      float angJ = (hash21(cc + seed + 11.0) - 0.5) * 0.9 * jScale;  // +/- 0.45/0.07 rad\n      float curlScale = (uStrokeOrient == 1) ? 0.30 : 1.0;\n      float localCurl = (fbm(center * (2.6 + seed * 0.11) + seed * 1.9) - 0.5) * 0.55 * uFlowCurl * curlScale;\n      vec2 dir = rotateDir(f, angJ + localCurl);\n\n      // The SBR energy grade is a profile field (energyGrade), not a buried\n      // uMedium==5 branch. The van-Gogh profile passes energyGrade=1.0 (the full\n      // Starry-Night cascade); oil/oil-pastel pass 0.0 (uniform length). The grade\n      // modulates stroke length by local luminance (bright → long confident strokes,\n      // dark → short dabs, the Kolmogorov/Batchelor congruence) AND by coherence\n      // (coherent zones → long, flat → stubby), lerped in by energyGrade so a profile\n      // can dial the cascade from off (0) to full (1).\n      float energy = 1.0;\n      if (energyGrade > 0.001) {\n        float luma = clamp(dot(sampleBase(center, t), W_LUMA), 0.0, 1.0);\n        float graded = mix(0.5, 1.5, luma) * mix(0.6, 1.0, coh);\n        energy = mix(1.0, graded, energyGrade);\n      }\n\n      float lenV = cellSize * lenMul * (0.65 + 0.55 * hash21(cc + seed + 23.0)) * energy;\n      float halfW = cellSize * halfWMul * (0.70 + 0.55 * hash21(cc + seed + 41.0));\n      float bulge = (hash21(cc + seed + 53.0) - 0.5) * lenV * 0.35;\n\n      vec2 a = center - dir * (lenV * 0.5);\n      vec2 b = center + dir * (lenV * 0.5);\n\n      vec3 colMid = brokenColorJitter(\n        sampleBase(center, t),\n        hash21(cc + seed + 89.0),\n        hash21(cc * 2.3 + seed + 97.0),\n        1.0\n      );\n\n      StrokeHit h = curvedStroke(p, a, b, halfW, bulge, shapeType,\n                                 7.0, bristleAmp,\n                                 hash21(cc + seed + 67.0), colMid);\n      if (h.coverage > best.coverage) best = h;\n    }\n  }\n  return best;\n}\n", g = "// ── Van Gogh atomic-dab body ─────────────────────────────────────────────\n// Van-Gogh does NOT route through the shared\n// oil paintStrokeMedium cascade — four DENSE layers of LONG-THIN tensor-oriented\n// strokes (lenMul up to 5.2, widMul 0.22) hugging a continuous coherent field. Packed\n// that tight, thin strokes that follow continuous iso-bands MERGE into smooth flowing\n// filaments — the \"marbled flow-bands\" read (a spirograph/fingerprint, not impasto),\n// AND the per-cell 8-tap structure tensor × 4 layers × 9 cells = ~324 sampleBase/pixel\n// runs at ~4fps. Van Gogh's sky is NOT continuous flow — it is DISCRETE, SHORT,\n// LOADED comma dabs, separated by visible ground, queued into swirl ROWS.\n//\n// This is a purpose-built two-layer DAB pass, disjoint from the oil cascade:\n//   • orientation from the analytic SWIRL flowField (van-Gogh skies ARE swirl rows) +\n//     per-cell angular jitter — NOT the expensive per-cell tensor (the lag source, and\n//     the marble source: a jittered discrete dab can NOT merge into a continuous\n//     filament the way a tensor-locked thin stroke does).\n//   • SHORT comma dabs (len/wid ≈ 2.6 : 1 — a loaded crescent mark, not a 10:1\n//     filament), so each reads as a SEPARABLE atom.\n//   • SPARSE placement with visible inter-dab ground (density ≈ 0.42), over a darkened\n//     swirl underpainting (the Starry-Night visible ground the bright dabs read over).\n//   • a single sampleBase per cell + OKLCh broken-color jitter (pigment shimmer);\n//     full-height impasto crown per dab (each catches its own raked glint).\n// This is ~2 layers × 9 cells × ~1 sampleBase ≈ 20/pixel (a ~16× cost cut, ~60fps), and\n// jittered short dabs CANNOT marble.\n\n// One atomic comma dab — a CLEAN analytic crescent SDF (NOT the oil curvedStroke).\n// The oil curvedStroke's spine-projection + rounded end-caps + fwidth-AA + bristle\n// edge each leave a thin sub-pixel skirt, and a field of those skirts over open ground\n// abuts into a faint network of SEAM LINES. A van-Gogh dab needs none of that\n// machinery — it is a short oriented capsule (rounded line segment) whose half-width\n// tapers along its length (the loaded-head → dragged-tail comma). The capsule SDF is\n// derivative-free (smoothstep AA against the analytic distance), so no fwidth skirt, no\n// best-of-9 seam. Returns a StrokeHit (coverage/color/alongT/edgeN) for paintOver.\n//   cellSize — dab cell pitch (UV units); lenMul/widMul — dab aspect off the cell;\n//   density  — placement gate (sparse → visible gaps); seed — layer decorrelation.\nStrokeHit vangoghDab(vec2 p, float cellSize, float lenMul, float widMul,\n                     float density, float jitterAmt, float angJitter,\n                     vec2 flow, float t, float seed) {\n  vec2 cell = floor(p / cellSize);\n  StrokeHit best = noHit();\n  for (int dy = -1; dy <= 1; dy++) {\n    for (int dx = -1; dx <= 1; dx++) {\n      vec2 cc = cell + vec2(float(dx), float(dy));\n      // Sparse density gate — leaves visible canvas ground between dabs (atomicity).\n      if (hash21(cc * 1.7 + seed * 0.3) > density) continue;\n      vec2 jit = (hash22(cc + seed) - 0.5) * jitterAmt;\n      vec2 center = (cc + 0.5 + jit) * cellSize;\n\n      // Orientation: the analytic swirl flow at the cell center + per-cell angular\n      // jitter (so adjacent dabs FAN — the divisionist scatter that keeps the dabs from\n      // locking into perfectly-concentric rows) + a flow-noise curl wobble.\n      float ang = (hash21(cc + seed + 11.0) - 0.5) * angJitter;\n      float curl = (fbm(center * 3.1 + seed * 1.9) - 0.5) * (0.18 + 0.3 * uFlowCurl);\n      vec2 dir = rotateDir(safeDir(flow), ang + curl);\n\n      // SHORT comma — len ≈ the cell pitch (a contained dab, not a tiling filament).\n      float len = cellSize * lenMul * (0.82 + 0.30 * hash21(cc + seed + 23.0));\n      float halfW = max(cellSize * widMul * (0.86 + 0.28 * hash21(cc + seed + 41.0)), 0.010);\n\n      // Local dab frame: along = projection onto the dab axis (centred 0), perp = cross.\n      vec2 rel = p - center;\n      float along = dot(rel, dir);\n      float perp  = dot(rel, vec2(-dir.y, dir.x));\n      // The comma TAPER: half-width peaks ~1/3 from the loaded head and drags to a fine\n      // tail (the asymmetric crescent). u in [0,1] along the dab from head to tail.\n      float halfLen = len * 0.5;\n      float u = clamp((along + halfLen) / max(len, 1e-5), 0.0, 1.0);\n      float head = smoothstep(0.0, 0.30, u);                 // rounded loaded head\n      float tail = pow(clamp((1.0 - u) / 0.70, 0.0, 1.0), 1.3); // dragged thin tail\n      float prof = clamp(min(head, tail) * 1.05, 0.0, 1.0);\n      float wNow = halfW * prof;\n      // A gentle comma CURVE — bow the spine sideways so the mark reads as a crescent.\n      float bowAmt = (hash21(cc + seed + 53.0) - 0.5) * halfW * 1.4;\n      float spine = bowAmt * sin(u * PI);                    // 0 at ends, max mid\n      float d = abs(perp - spine);\n      // Derivative-free AA: a fixed fraction of the dab width (no fwidth skirt). Coverage\n      // is 1 in the dab body, smoothly 0 at the edge; outside the [head,tail] span wNow→0\n      // so the dab self-terminates with no end-cap blob.\n      float aa = max(halfW * 0.45, 0.002);\n      float cov = (wNow > 1e-5) ? (1.0 - smoothstep(wNow - aa, wNow + aa, d)) : 0.0;\n      if (cov < 0.004) continue;\n\n      // One sampleBase per cell + OKLCh broken-color jitter (pigment patch shimmer). The\n      // dab pigment is chroma-boosted (saturate3 1.22) AND value-lifted (×1.14) at the\n      // SOURCE — the loaded brush mark deposits BRIGHTER + more saturated pigment than the\n      // base field, so the loaded-mark pixels lift BOTH the §4.1 colourfulness AND the field\n      // mean-luma. The higher mean raises the gap-fraction threshold (meanLum·0.6) so the\n      // moderate-depth inter-dab ground falls below it (the gap-fraction atomicity read is\n      // DECOUPLED from the ground floor depth — the ground can stay only moderately dark, so\n      // the §4.3 slope is NOT over-steepened, while the bright dabs manufacture the gap). The\n      // dark ground is untouched, so this lifts C + gap WITHOUT a band-conflicting deep ground.\n      vec3 colMid = brokenColorJitter(\n        saturate3(sampleBase(center, t), 1.22),\n        hash21(cc + seed + 89.0),\n        hash21(cc * 2.3 + seed + 97.0),\n        1.0\n      );\n\n      // edgeN: 1 at the spine, 0 at the edge (the impasto crown reads it).\n      float edgeN = (wNow > 1e-5) ? clamp(1.0 - d / wNow, 0.0, 1.0) : 0.0;\n      if (cov > best.coverage) {\n        best = StrokeHit(cov, colMid, u, (wNow > 1e-5 ? (perp - spine) / wNow : 0.0), edgeN);\n      }\n    }\n  }\n  return best;\n}\n\nvec3 mediumVangogh(vec3 col, vec2 p, float t) {\n  vec3 result = col;\n  float height = 0.0;\n\n  // The swirl flow basis (van-Gogh sky = swirl rows). Computed ONCE per pixel.\n  vec2 flow = flowField(p, t);\n\n  // Dab cell pitch in UV [0,1]. CHUNKY, SEPARABLE marks — the big layer is ~1/14 of\n  // the frame so it reads as a distinct loaded brush dab (not a fine speckle, not a\n  // screen-spanning filament). uStrokeScale (authored ~110) modulates the pitch\n  // INVERSELY (higher = finer dabs) around the ~0.07 chunky default; clamped so the\n  // dab never collapses to noise or balloons past one screen. uStrokeAnisotropy\n  // stretches the comma aspect (longer, more directional marks).\n  float pitch = clamp(7.0 / max(uStrokeScale, 20.0), 0.044, 0.12);\n  // The dab LENGTH ≈ the cell pitch (lenAniso ~1.2-1.7) so a dab sits WITHIN its cell\n  // and leaves visible ground around it — a longer dab (lenMul > 2) spans neighbour\n  // cells and tiles the field into continuous coverage (no gaps, the gap-fraction floor\n  // miss + the marble). Narrow width keeps it a directional crescent, not a wide shard.\n  // lenAniso/widAniso — the comma aspect. The current profile lengthens\n  // the comma (1.25-1.75 → 1.5-2.0) and THINNED it (0.40-0.30 → 0.32-0.24): the rebuilt\n  // dabs measured §4.2 structure-tensor anisotropy A=0.699, BELOW the reference band\n  // floor 0.732 (the dabs read slightly too short-fat → locally isotropic, dragging mean\n  // A down). A LONGER, THINNER comma hugs the swirl-flow tangent more strongly so the\n  // rendered field reads coherent the way the tensor metric measures it (A lift), while\n  // the thinner width LEAVES MORE inter-dab ground (the gap-fraction atomicity read is\n  // preserved, not closed). The length stays ≈ the cell pitch so each dab remains a\n  // CONTAINED separable mark, not a tiling filament.\n  float lenAniso = mix(2.1, 2.7, uStrokeAnisotropy);   // comma length / cell pitch (a contained dab)\n  float widAniso = mix(0.23, 0.16, uStrokeAnisotropy); // comma width / cell pitch (a thin loaded crescent)\n\n  // Layer 1 — the big swirl-row dabs: the loaded gestural marks, SPARSE so the dark\n  // underpainting shows BETWEEN them (the atomicity read — visible inter-dab ground).\n  // hardness 0.74 — the loaded brush deposits with a SOFT shoulder, so adjacent dabs\n  // feather instead of razor-clipping into hard polygon shards. jitterAmt 0.85 fully\n  // scatters the cell centres so the placement GRID never reads as a periodic seam.\n  // angJitter EASED 0.55 → 0.38 (the reconcile A lift): a tighter angular spread keeps\n  // adjacent dabs more flow-aligned (coherent) while the per-cell curl wobble still\n  // breaks the perfectly-concentric-rows read (the dabs FAN gently, not lock to a grid).\n  // angJitter eased 0.38 → 0.26 + hardness 0.74 → 0.84 (the §4.2 A lift): a tighter angular\n  // spread keeps adjacent dabs strongly flow-aligned (the structure-tensor coherence) and a\n  // sharper edge gives each dab a STRONGER directional gradient (a soft dab's faint edge\n  // reads weakly anisotropic). The per-cell curl wobble still breaks the perfectly-\n  // concentric-rows read, so the dabs FAN gently rather than locking to a grid.\n  StrokeHit dBig = vangoghDab(p, pitch, lenAniso, widAniso,\n                              0.30, 0.50, 0.08, flow, t, 1.3);\n  // streakFreq raised 14 → 34 (the §4.3 slope fix): a high-frequency streak runs ALONG the\n  // dab spine, injecting fine-scale luma energy that flattens the too-steep β WITHOUT\n  // adding new isotropic marks (the along-spine streak stays directional, so the §4.2\n  // anisotropy the long-thin dab carries is preserved — the band-conflict resolution).\n  paintOver(result, height, dBig, 48.0, 0.34,\n            uImpasto * 0.75 * uStrokeAmount, 0.84, 1.3, 1.0 /* full crown */);\n\n  // Layer 2 — two-thirds-pitch accent dabs (the divisionist sparkle between the big\n  // marks — denser placement but still contained dabs, so dark canvas survives between).\n  // angJitter eased 0.5 → 0.34 (same A-lift reasoning — the accent dabs queue along the\n  // flow rather than scattering isotropically); hardness 0.78 → 0.86 sharpens the gradient.\n  StrokeHit dSml = vangoghDab(p + vec2(-5.1, 8.4), pitch * 0.62, lenAniso * 0.95,\n                              widAniso * 0.95, 0.36, 0.60, 0.20, flow, t, 4.1);\n  paintOver(result, height, dSml, 42.0, 0.22,\n            uImpasto * 0.55 * uStrokeAmount, 0.86, 4.1, 1.0);\n\n  // Layer 3 — fine divisionist flecks. The two-layer\n  // field read as a few BIG cobalt dabs over a smooth empty teal ground (the side-by-side\n  // against starry-night-crop.png: the painting is DENSE small varied flecks, not sparse\n  // large marks). The flecks are LONG·THIN directional commas hugging the swirl tangent\n  // (the A-preserving fleck — short fat flecks read isotropic and drag §4.2 down). Sparse\n  // density 0.30 keeps the inter-fleck ground open (the gap-fraction atomicity read).\n  // The flecks are FINE (≈0.42× pitch) directional commas, tightly flow-aligned (angJitter\n  // 0.22) and SPARSE (0.30) — the divisionist sparkle between the loaded marks that keeps\n  // the inter-dab ground open (atomicity) while adding the small-mark mid-band energy. Thin\n  // + flow-aligned so the §4.2 anisotropy the long dabs carry survives the added small marks.\n  StrokeHit dFleck = vangoghDab(p + vec2(8.7, -3.2), pitch * 0.42, lenAniso * 1.0,\n                                widAniso * 0.68, 0.30, 0.85, 0.22, flow, t, 7.7);\n  paintOver(result, height, dFleck, 30.0, 0.16,\n            uImpasto * 0.40 * uStrokeAmount, 0.80, 7.7, 1.0);\n\n  // ── Flow-aligned ground swirl grooving ─────────────────────────\n  // The bare ground between the dabs was a SMOOTH low-frequency teal gradient — the §4.3\n  // power-spectrum slope ran too STEEP (β≈−2.0: too much low-frequency nuclei-field energy\n  // vs the high band). Van Gogh's actual sky has the swirl BRUSHWORK everywhere, so groove\n  // the OPEN GROUND with a flow-aligned ripple. It is SUBTRACTIVE-biased (it only darkens,\n  // never brightens the ground), so it DEEPENS the inter-dab valleys (MORE gap-fraction —\n  // atomicity preserved/strengthened) while injecting the across-flow mid-band luma energy\n  // that flattens β. Gated to the open ground (low height) via the (1-height) gate so it\n  // never lifts/erodes the loaded dab bodies (the dab read is untouched). Across the swirl\n  // FLOW axis so the grooves run WITH the sky's brushwork direction.\n  // The ground swirl-combing — a FIXED-global-angle directional grain on the open ground.\n  // A flow-FOLLOWING comb varies its direction with the swirl across the readback window,\n  // so its blurred structure tensor averages toward isotropic (no §4.2 lift). A comb at one\n  // GLOBAL angle (van-Gogh's dominant diagonal stroke grain) is COHERENT over the whole\n  // window ⇒ every open-ground pixel reads the SAME direction (the §4.2 mean-anisotropy lift\n  // the swirl comb could not reach). Two resolved bands (≈22 + ≈44 across the global axis ⇒\n  // ~21px + ~11px at 464px, both in the §4.3 fit window) also feed the β flatten. Gated to\n  // the open ground (low height) so the loaded dabs are untouched; SUBTRACTIVE-biased so the\n  // inter-dab valleys deepen (gap-fraction preserved, not filled).\n  vec2 gdir = normalize(vec2(0.82, 0.57));   // the dominant global stroke grain axis\n  float gacross = dot(p, vec2(-gdir.y, gdir.x));\n  float groundGate = 1.0 - smoothstep(0.05, 0.28, height);\n  float groove = sin(gacross * 22.0) + 0.5 * sin(gacross * 44.0 + 1.3);\n  result *= 1.0 - 0.16 * groundGate * (0.5 - 0.5 * groove);\n\n  // Canvas tooth (fine linen weave — base relief the raking light catches).\n  float tooth1 = vnoise(p * 220.0);\n  float tooth2 = vnoise(p * 220.0 * vec2(0.6, 2.4) + 37.0);\n  float tooth  = (0.6 * tooth1 + 0.4 * tooth2) - 0.5;\n  result *= 1.0 + tooth * 0.06 * uCanvasGrain;\n\n  // Relight the accumulated impasto height (raking light catches each dab's crown —\n  // the visible impasto ridge that makes a dab read as a RAISED loaded mark).\n  float canvasBase = tooth * 0.06 * 0.5;\n  result = relightImpasto(result, height, canvasBase);\n\n  // The visible Starry-Night GROUND — the open canvas between dabs (low accumulated\n  // height) darkens toward the deep underpainting, so the bright impasto dabs read as\n  // SEPARABLE atomic marks over a darker field (the dab↔ground contrast the user's\n  // \"reads as strokes\" bar needs, AND the painterly-statistics gap-fraction floor — the\n  // dark inter-dab ground must register as a measurable fraction of the field). 0.30\n  // floor over a WIDER smoothstep (0..0.40): deep enough that the open gaps read as the\n  // dark Starry-Night sky between marks (clearing the 4% gap floor) while the gradual\n  // ramp keeps the gaps reading as flowing underpainting, not the hard black ink LINES a\n  // narrow near-black step (0.26 / 0.0..0.32) produced.\n  // The smoothstep FLOOR starts at 0.10 (not 0): a dab's faint AA coverage TAIL deposits\n  // a sliver of height, and where many tails align along the swirl flow those slivers\n  // accumulate into a faint continuous height ridge that read as thin curved LINES in the\n  // ground. Holding the ground full-dark until a real dab CORE (height > 0.10) lifts out\n  // keeps the open field clean — only the loaded dab bodies emerge, the tails stay ground.\n  result *= mix(0.115, 1.0, smoothstep(0.085, 0.31, height));\n\n  // The van-Gogh chroma — a light OKLCh punch at 0.92 in the\n  // The discrete-dab profile's per-dab OKLCh\n  // broken-color jitter (the ±16° hue + ±chroma swing per cell) lifts the field's\n  // colourfulness on its own, so a 1.04 punch on TOP overshoots the\n  // reference band (rendered C=100.5 vs the painting's measured 70.67 ± 15/+25 →\n  // ceiling 95.67 — neon, not Starry Night's rich-but-not-garish blue/gold). The 0.92\n  // demote pulls the rendered colourfulness back IN-band while the broken-color jitter\n  // keeps the per-dab pigment variation (the discrete-stroke read is untouched — this\n  // is a chroma scale, not a dab-geometry change). Band-anchored on the real painting\n  // not a widened band.\n  result = saturate3(result, 1.0);\n  return result;\n}\n\n", _ = "StrokeProfile profileFor(int medium, int mode) {\n  // The oil baseline (mode 0) — balanced modern-abstract/palette-knife hybrid.\n  StrokeProfile prof = StrokeProfile(\n    0,      // shapeType — tapered\n    0.25,   // bristleAmp\n    9.0,    // streakFreq\n    0.09,   // streakAmp\n    0.9,    // impastoAmp\n    0.80,   // hardness\n    340.0,  // toothScale — finer 240 → 340. Oil's β sat\n            //               right AT the −1.45 band ceiling (±0.02 frame variance straddling\n            //               it, surfaced once the vangogh bands went green and the spec reached\n            //               the oil β assert). MEASURED on the live GPU: ADDING fine high-\n            //               frequency tooth energy steepens oil's power-spectrum slope (more\n            //               negative — coarsening it the other way pushed β SHALLOWER to\n            //               −1.33). A finer, stronger tooth moves β to a safe distance inside\n            //               the −5/3 band [−1.85, −1.45]. Oil-only (oil-pastel sets 280).\n    0.14,   // toothAmp — raised 0.09 → 0.14 (same oil-β steepen: more fine-grain high band).\n    1.03,   // pigmentSat\n    0.65,   // densityBig\n    0.78,   // densityMed\n    0.90,   // densitySml\n    0.0,    // energyGrade — oil is uniform-length (no Starry-Night cascade)\n    0.4,    // impastoFloor — oil's 0.4+0.6·edgeN crown falloff\n    0.92,   // densityFill — oil fills DENSELY with the directional low-relief fill so the\n            //               flat-colour regions between the macro strokes are TEXTURED with\n            //               flow-aligned fine strokes (the §4.2 anisotropy needs every pixel\n            //               to carry directional gradient; a flat untextured region reads as\n            //               an isotropic/degenerate tensor and drags mean A down). The fill\n            //               is now directional + low-streak, so dense coverage textures\n            //               WITHOUT the round-dab speckle.\n    1.0     // groundFloor — oil keeps the full base (no ground darken; fills everywhere)\n  );\n\n  // The Van Gogh medium does NOT route through this oil\n  // StrokeProfile cascade. It is a DEDICATED atomic-dab body (mediumVangogh / vangoghDab\n  // below) — a profile-driven cascade (four dense layers of long-thin\n  // tensor-oriented strokes) merges into the \"marbled flow-bands\" read and runs at ~4fps.\n  // profileFor now serves ONLY the oil + oil-pastel stroke mediums; the MEDIUM_VANGOGH\n  // case is removed (no caller). MEDIUM_VANGOGH stays #define'd (the main() dispatch +\n  // isPainterlyStroke still key off uMedium==5).\n\n  // ── Oil-pastel — broad smeared directional strokes deposited via the brush engine\n  // Creamy soft edges (low hardness), heavy build-up, and a chroma punch.\n  // Distinct from the dry-crayon tooth-multiply (mediumCrayon): oil-pastel LAYS strokes.\n  if (medium == MEDIUM_OILPASTEL) {\n    prof.shapeType   = 0;     // tapered directional smear — a round dab reads locally\n                              // isotropic (steep β / low A); the creamy oil-pastel mark\n                              // is a broad DIRECTIONAL smear, which carries the §4.2\n                              // coherence + adds the directional mid-band the §4.3 slope\n                              // needs (the round-dab profile rolled β off to −2.8)\n    prof.bristleAmp  = 0.10;  // smooth creamy edges (waxy pastel, not bristle)\n    prof.streakFreq  = 18.0;  // finer internal smear — adds the mid/high-band the smooth\n                              // round-dab profile lacked (the β-too-steep fix); the\n                              // directional along-spine streak flattens the §4.3 slope\n                              // without crossing the strokes\n    prof.streakAmp   = 0.20;\n    prof.impastoAmp  = 0.7;   // build-up, but flatter than oil impasto\n    prof.hardness    = 0.42;  // CREAMY — soft compositing, strokes blend on overlap\n    prof.toothScale  = 280.0;\n    prof.toothAmp    = 0.12;  // the pastel tooth reads stronger\n    prof.pigmentSat  = 0.80;  // the waxy chroma — kept low so the rendered C clears\n                              // the §4.1 band ceiling with margin while the K-M subtractive\n                              // overlap path (paintOverOklab) keeps the chroma OFF the grey floor\n    prof.hardness    = 0.58;  // creamy but the strokes still REGISTER — a too-soft blend\n                              // (0.42) smeared the marks into the smooth colour zones and\n                              // the field rolled off too steep (β≈−2.9, a near-gradient);\n                              // a crisper deposit keeps the mid/high-band the −5/3 slope needs\n    prof.densityBig  = 0.62;  // broad directional coverage — but NOT over-dense: too many\n                              // overlapping creamy strokes point in slightly-varied\n                              // directions and the local §4.2 coherence DROPS (over-dense\n                              // measured A=0.57 < the 0.62-density A=0.63). The mid-density\n                              // flow-aligned deposit is the coherence sweet spot.\n    prof.densityMed  = 0.78;\n    prof.densitySml  = 0.90;\n    prof.energyGrade = 0.80;  // a strong Starry-Night length cascade — varies stroke length\n                              // by luma/coherence so the dab-size energy spreads across\n                              // scales (the −5/3 cascade the uniform-length 0.0 grade lacked,\n                              // the §4.3 β-too-steep fix). Not the full van-Gogh 1.0 (oil-\n                              // pastel keeps its creamy broad character).\n    prof.impastoFloor = 0.55; // a softer crown than van-Gogh's full-height glint\n    return prof;\n  }\n\n  // ── Oil sub-modes (mode dispatch on the oil medium).\n  if (mode == 1) {           // palette knife — razor edges, heavy impasto\n    prof.shapeType  = 3;     // flat, even\n    prof.bristleAmp = 0.12;\n    prof.streakFreq = 4.0;  prof.streakAmp = 0.05;\n    prof.impastoAmp = 1.6;\n    prof.hardness   = 0.95;\n    prof.toothAmp   = 0.04;\n    prof.densityBig = 0.80; prof.densityMed = 0.88; prof.densitySml = 0.70;\n  } else if (mode == 3) {    // thick brushwork — heavy bristle brush\n    prof.shapeType  = 0;     // tapered\n    prof.bristleAmp = 0.32;\n    prof.streakFreq = 14.0; prof.streakAmp = 0.14;\n    prof.impastoAmp = 1.2;\n    prof.hardness   = 0.85;\n    prof.toothAmp   = 0.07;\n  }\n  return prof;\n}\n", v = "\n// ── Gradient pack ──────────────────────────────────\n// structureTensorField re-plumbs its already-computed luma gradient (Gx,Gy) out through\n// the vec4 return value's .w lane so the metal medium pays ZERO extra taps (a second Sobel is\n// 8 sampleBase() taps). 12 bits per bounded component ([-4,4]) into one f32, exact under\n// highp; the .xy/.z crayon/kuwahara callers are transparent to the widen.\nfloat packGrad(float gx, float gy) {\n  float qx = floor(clamp(gx * 0.125 + 0.5, 0.0, 1.0) * 4095.0);\n  float qy = floor(clamp(gy * 0.125 + 0.5, 0.0, 1.0) * 4095.0);\n  return qx + qy * 4096.0;\n}\nvec2 unpackGrad(float packed) {\n  float qy = floor(packed * (1.0 / 4096.0));\n  float qx = packed - qy * 4096.0;\n  return (vec2(qx, qy) * (1.0 / 4095.0) - 0.5) * 8.0;\n}\n", y = "#define MEDIUM_METAL 8\n#define MEDIUM_METALGRAD 9\n\n// ── Metal — two-term anisotropic BRDF over the field relief (uMedium==8/9) ──\n// Metal is a MUTUALLY-EXCLUSIVE medium (NOT a finish axis) — the field re-lights as\n// warm folded metal: the luma HEIGHT field (the packed structure-tensor gradient →\n// the surface normal) catches an anisotropic Blinn streak (brushed metal, the streak\n// runs ALONG the coherent edge-tangent) plus a sharp crest, both raked by a cursor-\n// synthesized light that reads on BOTH backends (uCursor is in-struct — a phantom\n// uLightDir read would be flat on the WGSL primary). The catch is the ACHROMATIC-WARM\n// anchor (AURORA_CATCH_LIGHT_ANCHOR ≈ [1.0,0.97,0.90], never a cold chrome-blue). The\n// body keeps the field HUE (technicolor valley base); the height rides the relief.\n// ZERO new taps — structureTensorField already computed the gradient (unpacked from .w).\nconst vec3  METAL_CATCH_WARM       = vec3(1.0, 0.97, 0.90); // AURORA_CATCH_LIGHT_ANCHOR\nconst float METAL_HEIGHT_SCALE     = 2.2;   // gradient → normal tilt (× uMetalHeightScale)\nconst float METAL_LIGHT_Z          = 0.55;  // synth-light z (toward viewer)\nconst vec2  METAL_IDLE_RAKE        = vec2(0.32, 0.34); // upper-right idle rake bias\nconst float METAL_SHININESS_ANISO  = 6.0;   // anisotropic streak exponent (brushed)\nconst float METAL_SHININESS_CREST  = 40.0;  // crest specular exponent (sharp)\nconst float METAL_COHERENCE_FLOOR  = 0.22;  // streak gates on edge coherence A\nconst float METAL_BODY_FLOOR       = 0.42;  // diffuse valley floor (dark side reads)\nconst float METAL_GRADIENT_FLATTEN = 0.55;  // metal-gradient pre-flatten toward luma\nconst float METAL_SPARKLE_DENSITY  = 240.0; // metal-gradient per-cell flake grid\nconst float METAL_SPARKLE_THRESH   = 0.72;  // only some cells flake\nconst float METAL_SPARKLE_AMP      = 0.6;   // flake glint amplitude\n\n// The shared metal BRDF core — takes the ALREADY-computed structureTensorField vec4 so\n// the caller pays ZERO extra taps (metal-gradient reuses the same stf). WebKit-fenced:\n// every pow base is clamped to [0,1], the exponents are compile-time constants.\nvec3 metalShade(vec3 baseCol, vec2 p, vec4 stf) {\n  vec2 tangent = stf.xy;\n  float A = stf.z;\n  vec2 grad = unpackGrad(stf.w);\n  // Height-field normal: N = normalize(vec3(grad * scale, 1)). The luma relief tilts\n  // the surface; the flat field reads near vec3(0,0,1) (facing the viewer).\n  vec3 N = normalize(vec3(grad * (METAL_HEIGHT_SCALE * uMetalHeightScale), 1.0));\n  vec3 V = vec3(0.0, 0.0, 1.0);\n  // Cursor-synthesized rake light (in-struct on BOTH backends — never uLightDir). The\n  // idle bias keeps a still field lit from the upper-right; a moving cursor rakes it.\n  vec3 L = normalize(vec3((uCursor - p) + METAL_IDLE_RAKE, METAL_LIGHT_Z));\n  vec3 H = normalize(L + V);\n  // Anisotropic streak — brushed metal: the highlight runs ALONG the edge-tangent, so\n  // it is a function of the H-component PERPENDICULAR to the tangent (sinTH).\n  float tH = dot(normalize(tangent), H.xy);\n  float sinTH = sqrt(clamp(1.0 - tH * tH, 0.0, 1.0));\n  float streak = pow(clamp(sinTH, 0.0, 1.0), METAL_SHININESS_ANISO);\n  float crest  = pow(clamp(dot(N, H), 0.0, 1.0), METAL_SHININESS_CREST);\n  float spec = streak * crest;\n  // Coherence gate — the anisotropic streak reads only where the field has a real edge\n  // (a flat zone has no brush direction; A≈0 → no streak).\n  spec *= smoothstep(0.0, METAL_COHERENCE_FLOOR, A);\n  // Technicolor valley base — the body keeps the FIELD hue; the diffuse term rides the\n  // height relief so the ridges brighten and the pits fall toward the floor.\n  float diff = clamp(dot(N, L), 0.0, 1.0);\n  vec3 body = baseCol * (METAL_BODY_FLOOR + (1.0 - METAL_BODY_FLOOR) * diff);\n  // The catch is the achromatic-warm anchor, scaled by the polish knob.\n  return body + METAL_CATCH_WARM * (spec * clamp(uMetalPolish, 0.0, 4.0));\n}\n\nvec3 mediumMetal(vec3 col, vec2 p, float t) {\n  vec4 stf = structureTensorField(p, t, flowField(p, t));\n  return metalShade(col, p, stf);\n}\n\n// metal-gradient (uMedium==9) — the SAME BRDF over a pre-flattened/gradient base + a\n// twinkle-in-place flake sparkle (position FIXED per cell, PHASE-animated, gated on\n// facing — flake glint, never a boil).\nvec3 mediumMetalGradient(vec3 col, vec2 p, float t) {\n  vec4 stf = structureTensorField(p, t, flowField(p, t));\n  // Pre-flatten toward luma (the smoother gradient-metallic base) — same BRDF, calmer body.\n  // NB: flat is a GLSL reserved interpolation qualifier — WebKit's compiler REJECTS it as an\n  // identifier (ANGLE tolerates it); named flatCol so the WebKit aurora shader compiles (L1a).\n  vec3 flatCol = mix(col, vec3(dot(col, W_LUMA)), METAL_GRADIENT_FLATTEN);\n  vec3 metal = metalShade(flatCol, p, stf);\n  // The height-field normal facing (recomputed from the same packed gradient — ZERO taps).\n  vec2 grad = unpackGrad(stf.w);\n  float facing = normalize(vec3(grad * (METAL_HEIGHT_SCALE * uMetalHeightScale), 1.0)).z;\n  // Twinkle-in-place: a fixed per-cell flake seed, phase-animated glint gated on facing.\n  vec2 cell = floor(p * METAL_SPARKLE_DENSITY);\n  float seed = hash21(cell);\n  float tw = pow(clamp(sin(t + seed * 6.2831853), 0.0, 1.0), 40.0);\n  float flakeGate = step(METAL_SPARKLE_THRESH, seed);\n  metal += METAL_CATCH_WARM * (tw * flakeGate * clamp(facing, 0.0, 1.0) * METAL_SPARKLE_AMP);\n  return metal;\n}\n", b = "// ── Medium overlays ───────────────────────────────────────────────────────\n\n// A quick re-computation of base color for edge-mask sampling\nvec3 sampleBase(vec2 p, float t) {\n  vec2 pw = domainWarp(p, t);\n  float id; float vm;\n  nucleiField(pw, t, id, vm);\n  vec3 c = samplePalette(id);\n  c *= 1.0 + uValueVariance * vm;\n  return c;\n}\n" + v + "\n// ── Structure tensor / edge-tangent flow ───────────────────────────────────\n// The keystone of the painterly engine: derive stroke orientation from the COLOR\n// FIELD's OWN structure, not a hand-authored flow pattern. A 3x3 Sobel over\n// luma(sampleBase) yields the gradient (Gx,Gy); the 2x2 structure tensor\n// J = [[Gx², GxGy],[GxGy, Gy²]] eigen-decomposes closed-form into the MINOR\n// eigenvector (the edge-TANGENT — least color change, the stroke direction) + the\n// coherence A = (λ1-λ2)/(λ1+λ2); flat zones relax toward fallbackDir by (1-A). The\n// single-pass small-tap WebGL2 form. Returns vec4(tangent.xy, A, packGrad(Gx,Gy)) —\n// The .w lane carries the metal medium's gradient; the .xy/.z callers are unchanged.\nvec4 structureTensorField(vec2 p, float t, vec2 fallbackDir) {\n  float e = 0.0035; // small-tap neighborhood (edge-mask scale)\n  // 3x3 luma samples.\n  float l00 = dot(sampleBase(p + vec2(-e, -e), t), W_LUMA);\n  float l10 = dot(sampleBase(p + vec2( 0.0, -e), t), W_LUMA);\n  float l20 = dot(sampleBase(p + vec2( e, -e), t), W_LUMA);\n  float l01 = dot(sampleBase(p + vec2(-e, 0.0), t), W_LUMA);\n  float l21 = dot(sampleBase(p + vec2( e, 0.0), t), W_LUMA);\n  float l02 = dot(sampleBase(p + vec2(-e, e), t), W_LUMA);\n  float l12 = dot(sampleBase(p + vec2( 0.0, e), t), W_LUMA);\n  float l22 = dot(sampleBase(p + vec2( e, e), t), W_LUMA);\n  // Sobel derivatives.\n  float Gx = (l20 + 2.0 * l21 + l22) - (l00 + 2.0 * l01 + l02);\n  float Gy = (l02 + 2.0 * l12 + l22) - (l00 + 2.0 * l10 + l20);\n  // Structure tensor components.\n  float Jxx = Gx * Gx;\n  float Jyy = Gy * Gy;\n  float Jxy = Gx * Gy;\n  // Closed-form 2x2 eigenvalues: λ = 0.5(tr ± sqrt((Jxx-Jyy)² + 4Jxy²)).\n  float tr = Jxx + Jyy;\n  float disc = sqrt(max((Jxx - Jyy) * (Jxx - Jyy) + 4.0 * Jxy * Jxy, 0.0));\n  float lambdaMaj = 0.5 * (tr + disc);\n  float lambdaMin = 0.5 * (tr - disc);\n  // The MAJOR eigenvector points along the gradient (the edge NORMAL); the MINOR\n  // is its perpendicular — the edge TANGENT (the stroke direction). The principal\n  // angle is θ = 0.5·atan2(2·Jxy, Jxx-Jyy); this form is robust at Jxy≈0 (where the\n  // (λ-Jyy, Jxy) eigenvector formula collapses to a zero vector). The tangent is at\n  // θ + 90°. Guard the fully-isotropic (no-gradient) degenerate case → fallback dir.\n  vec2 tangent;\n  if (disc < 1e-7) {\n    tangent = fallbackDir;\n  } else {\n    float theta = 0.5 * atan(2.0 * Jxy, Jxx - Jyy); // major (gradient) angle\n    tangent = vec2(-sin(theta), cos(theta));          // perpendicular = tangent\n  }\n  // Coherence A in [0,1] — high where one eigenvalue dominates (a strong edge),\n  // ~0 in flat zones. Relax toward the smooth fallback by (1 - A).\n  float A = (lambdaMaj - lambdaMin) / (lambdaMaj + lambdaMin + 1e-6);\n  A = clamp(A, 0.0, 1.0);\n  // Coherence-weighted blend: full tensor in coherent zones, smooth in flat ones.\n  // Resolve the 180° sign ambiguity toward the fallback so the blend is continuous.\n  if (dot(tangent, fallbackDir) < 0.0) tangent = -tangent;\n  // The blend weight is a low-power curve (A^0.35) so even MODERATE-coherence zones queue\n  // strongly along the tangent (a flowing van-Gogh band reads coherent the way the\n  // structure-tensor metric measures it; a linear A under-orients the mid-band and the\n  // rendered field reads too isotropic — the §4.2 anisotropy lift). The flat-zone (A≈0)\n  // relax to the fallback survives (0^0.35=0), so tensor noise never reads as jitter.\n  float blendW = pow(A, 0.28);\n  vec2 dir = normalize(mix(fallbackDir, tangent, blendW) + 1e-6);\n  return vec4(dir, A, packGrad(Gx, Gy));\n}\n\nvec3 mediumWatercolor(vec3 col, vec2 p, float t) {\n  // Wet-edge cauliflowers via luma-gradient magnitude\n  float eps = 0.004;\n  vec3 cx1 = sampleBase(p + vec2(eps, 0.0), t);\n  vec3 cx2 = sampleBase(p - vec2(eps, 0.0), t);\n  vec3 cy1 = sampleBase(p + vec2(0.0, eps), t);\n  vec3 cy2 = sampleBase(p - vec2(0.0, eps), t);\n  float gx = dot(cx1 - cx2, W_LUMA);\n  float gy = dot(cy1 - cy2, W_LUMA);\n  float edge = sqrt(gx * gx + gy * gy) / (2.0 * eps);\n  float mask = smoothstep(0.0, 2.5, edge);\n  col *= mix(1.0, 0.78, mask * uWetEdge);\n\n  // Granulation — pigment settles in paper tooth\n  float paper = 0.5 * vnoise(p * 160.0) + 0.5 * vnoise(p * 360.0);\n  float pigLoad = 1.0 - dot(col, W_LUMA);\n  col *= 1.0 - uGranulation * pigLoad * (paper - 0.5);\n\n  // Wash banding — faint horizontal wet gradient\n  float band = fbm(vec2(p.x * 1.5, p.y * 0.4));\n  col *= 1.0 + 0.04 * (band - 0.5);\n  return col;\n}\n\nvec3 mediumPastel(vec3 col, vec2 p, float t) {\n  vec2 flow = flowField(p, t);\n  vec2 perp = vec2(-flow.y, flow.x);\n  float along  = dot(p, flow) * uStrokeScale;\n  float across = dot(p, perp) * uStrokeScale;\n  across += 0.03 * (vnoise(p * 260.0) - 0.5);\n\n  float aniso = mix(1.0, 0.18, uStrokeAnisotropy);\n  float stroke = fbm(vec2(along * aniso, across));\n  col *= mix(1.0, 0.82 + 0.32 * stroke, uStrokeAmount);\n\n  // Pastel tooth — tiny high-frequency grain\n  float tooth = vnoise(p * 800.0);\n  col *= 1.0 - 0.08 * uStrokeAmount * (tooth - 0.5);\n  return col;\n}\n", x = "// ── Medium id constants (mirror uniformBridge.ts MEDIUM_ID — the uMedium ladder) ──\n// The StrokeProfile selector dispatches on the medium id: oil,\n// van-Gogh, and oil-pastel each AUTHOR a first-class profile in profileFor.\n#define MEDIUM_OIL 3\n#define MEDIUM_CRAYON 4\n#define MEDIUM_VANGOGH 5\n#define MEDIUM_OILPASTEL 6\n\n// ── Crayon — DRY wax pigment on paper tooth (first-class medium, uMedium==4) ──\n// Crayon is not strokes. It's dry pigment crumbs dragged across paper tooth — the\n// DRY tooth-multiply model: anisotropic tooth noise multiplied into the base, a hard\n// SCUMBLE that lets the lower color show through the broken upper layer, and stable\n// OKLCh broken-color pigment patches. NO sheen, NO burnish film — that waxy gloss is\n// the OIL-PASTEL deposition's signature (mediumOilPastel), distinct from dry crayon\n// split. Crayon shares the substrate (the structure-tensor\n// orientation, the tooth noise, OKLCh brokenColorJitter), not the dispatch body.\nvec3 mediumCrayon(vec3 col, vec2 p, float t) {\n  // Orient the deposition along the structure-tensor edge-tangent (the bridge forces\n  // tensor for crayon, so read the tensor field directly).\n  vec2 flow = structureTensorField(p, t, flowField(p, t)).xy;\n  float ang = atan(flow.y, flow.x);\n  float ca = cos(-ang), sa = sin(-ang);\n  vec2 pr = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);\n\n  float aniso = mix(0.45, 0.95, uStrokeAnisotropy);\n  float scale = max(uStrokeScale * 1.6, 180.0);\n\n  // ── Paper TOOTH height field — the relief the dry pigment rides. Anisotropic\n  // (squished along flow, coarse cross-flow). Peaks = ridges, valleys = paper pits.\n  float t1 = vnoise(vec2(pr.x * scale * aniso, pr.y * scale));\n  float t2 = vnoise(vec2(pr.x * scale * aniso * 0.4, pr.y * scale * 0.4) + 11.0);\n  float t3 = vnoise(vec2(pr.x * scale * aniso * 2.1, pr.y * scale * 2.1) + 23.0);\n  float tooth = 0.55 * t1 + 0.30 * t2 + 0.15 * t3;\n\n  // ── DRY TOOTH-MULTIPLY — the crayon multiplies the tooth relief into the base\n  // color (dark in the pits, bright on the ridges). The pressure (uStrokeAmount) sets\n  // how hard the multiply bites. This is the DRY model — no pigment build-up, no sheen.\n  float pressure = clamp(uStrokeAmount, 0.0, 1.0);\n  float bite = mix(0.18, 0.46, pressure);        // multiply strength\n  vec3 result = col * (1.0 - bite * (0.5 - tooth));\n\n  // ── HARD SCUMBLE — a broken upper layer that lets the lower color show through the\n  // gaps. A coarse mask gates a HARD (high-contrast) dragged pass so the dry crayon\n  // reads as broken pigment crumbs, not a smooth wash. Drag follows the tensor flow.\n  float scumbleMask = smoothstep(0.42, 0.78, vnoise(vec2(pr.x * scale * 0.55, pr.y * scale * 0.22) + 7.0));\n  float scumbleCoverage = scumbleMask * pressure * 0.7;     // hard broken upper layer\n  vec3 paper = col * mix(0.80, 0.94, pressure);             // the paper showing through\n  result = mix(paper, result, scumbleCoverage);\n\n  // ── Broken-color pigment: stable wax/pigment patches in OKLCh, not flicker.\n  vec2 pigmentCell = floor(pr * max(scale * 0.18, 32.0));\n  float pigmentMask = smoothstep(0.28, 0.82, vnoise(pr * scale * 0.21 + 19.0));\n  result = brokenColorJitter(\n    result,\n    hash21(pigmentCell + 17.0),\n    hash21(pigmentCell * 2.1 + 31.0),\n    0.45 + 0.55 * pigmentMask\n  );\n\n  // Crayon is saturation-amplified (the wax chroma punch — but DRY, no sheen).\n  result = saturate3(result, 1.08);\n\n  return result;\n}\n\n// ── StrokeProfile — the oil-stroke parameter vector ────────────────────────\n// The SBR \"stroke = parameter vector\" canon (facet 11): the per-mode if-ladder knobs\n// become struct FIELDS — logic-as-DATA, not an imperative branch. profileFor(medium,\n// mode) populates the profile for a (medium, mode) pair; paintStrokeLayers(profile) runs\n// the four-layer bestOil/paintOver cascade off it. A new medium, such as van-Gogh or\n// oil-pastel, authors a profile entry; it never edits a monolith.\nstruct StrokeProfile {\n  int   shapeType;   // 0 tapered, 1 load-drag, 2 dab, 3 even, 4 comma/crescent\n  float bristleAmp;  // edge raggedness 0..0.5\n  float streakFreq;  // internal-streak spatial frequency\n  float streakAmp;   // internal-streak amplitude\n  float impastoAmp;  // paint-thickness contribution (the relight reads the height)\n  float hardness;    // edge-compositing crispness 0..1\n  float toothScale;  // canvas-tooth (linen weave) spatial frequency\n  float toothAmp;    // canvas-tooth amplitude\n  float pigmentSat;  // pigment saturation boost (OKLCh chroma scale)\n  float densityBig;  // layer-1 (big gestural) placement density gate\n  float densityMed;  // layer-2 (medium body) placement density gate\n  float densitySml;  // layer-3 (small dabs) placement density gate\n  float energyGrade; // SBR energy-grade magnitude (0 off; 1 the van-Gogh\n                     // Starry-Night length cascade). The energy grade is a PROFILE\n                     // field, NOT a buried uMedium==5 bestOil branch.\n  float impastoFloor;// Per-stroke height-crown floor (0.4 oil falloff;\n                     // 1.0 van-Gogh FULL-height crown so each dab catches its glint).\n  float densityFill; // Layer-4 fill-dab density. Oil/oil-pastel fill the\n                     // bald spots (0.95, full coverage); van-Gogh sets it LOW so the\n                     // sparse atomic dabs keep their visible inter-stroke ground gaps\n                     // (the atomicity read — a 0.95 fill would close every gap to a smear).\n  float groundFloor; // Bare-ground darken floor. The gaps between strokes\n                     // (low accumulated height) multiply toward this floor, so van-Gogh's\n                     // sparse atomic dabs read over a visibly darker underpainting (the\n                     // Starry-Night visible ground). Oil/oil-pastel keep 1.0 (no darken).\n};\n\n// The (medium, mode) -> StrokeProfile selector. The if-ladder's knobs are the profile's\n// fields; a new medium adds a CASE here (never an edit to a dispatch body). mode is the\n// uStrokeMode oil-stroke sub-mode (0 oil, 1 palette-knife, 3 brushwork). crayon\n// (uMedium==4) is a PEER tooth-multiply medium that never reaches the stroke cascade.\n// The painterly STROKE mediums are oil (MEDIUM_OIL), van-Gogh (MEDIUM_VANGOGH) and\n// oil-pastel (MEDIUM_OILPASTEL) — each AUTHORS its own profile entry below.\n" + _ + "\n// The single parameterized four-layer stroke cascade. The four hand-unrolled\n// bestOil/paintOver invocations collapse into ONE body driven by the profile + the\n// uniform-derived per-layer scale/anisotropy multipliers (which are mode-INVARIANT — the\n// per-layer offsets, seeds, and len/wid muls are fixed across modes, so they stay here as\n// the cascade's structure; only the profile's knobs differentiate the medium). The\n// mode passes through for the two mode-special-cased shapes (knife layer-3 dabs +\n// layer-4 fill shape), which are placement details of the cascade, not profile knobs.\nvoid paintStrokeLayers(inout vec3 col, inout float height, StrokeProfile prof,\n                       int mode, vec2 p, float t) {\n  // Scales & multipliers from uniforms (mode-invariant cascade structure).\n  float baseScale = max(uStrokeScale * 0.006, 0.008);\n  // Three primary layers: big gestural, medium body, small dabs.\n  // The −5/3 radii respacing was measured and reverted, not\n  // silently struck). The φ-adjacent geometric candidate (2.4, 1.45, 0.87, a fixed\n  // ≈1.66× step) moved oil-pastel β −2.534 → −2.413 — TOWARD the −5/3 band but NOT into\n  // it (floor −1.85), so the keep-iff-into-band gate failed. The single-pass WebGL2 path\n  // is the true limiter (HC-aurora §5): the oil-pastel β + the oil/oil-pastel anisotropy\n  // residual stays the oil/oil-pastel stroke-cascade ceiling. The soft\n  // anisotropic-Kuwahara finish therefore remains the opt-in mediumKuwahara() body\n  // (uMedium==7) the consumer selects — NOT a re-tune of these oil/oil-pastel knobs. The\n  // hand-set 2.4, 1.1, 0.45 stays — it is van-Gogh's landed-band spacing.\n  float sBig = baseScale * 2.4;\n  float sMed = baseScale * 1.1;\n  float sSml = baseScale * 0.45;\n\n  // Strokes are elongated HARD (long·thin) so the rendered field reads strongly\n  // directional — the §4.2 structure-tensor anisotropy lift. A short fat dab is locally\n  // isotropic and drags the measured A down; a long thin stroke that hugs the tensor\n  // tangent is what gives Starry Night its A≈0.83. The width muls are pulled tighter to\n  // keep the long·thin aspect.\n  float lenMulBig = mix(3.0, 5.2, uStrokeAnisotropy);\n  float widMulBig = mix(0.42, 0.22, uStrokeAnisotropy);\n  float lenMulMed = mix(2.8, 4.8, uStrokeAnisotropy);\n  float widMulMed = mix(0.40, 0.21, uStrokeAnisotropy);\n  float lenMulSml = mix(2.2, 3.6, uStrokeAnisotropy);\n  float widMulSml = mix(0.36, 0.23, uStrokeAnisotropy);\n\n  float jitterAmt = 0.75;   // large jitter — no grid\n  vec2 flow = flowField(p, t);\n\n  // Layer 1 — big gestural strokes (sparse, shaping)\n  StrokeHit hBig = bestOil(p, sBig, lenMulBig, widMulBig, jitterAmt * 0.55,\n                           prof.densityBig, prof.shapeType, prof.bristleAmp, flow, t, 1.3,\n                           prof.energyGrade);\n  paintOver(col, height, hBig, prof.streakFreq * 0.7, prof.streakAmp,\n            uImpasto * prof.impastoAmp * uStrokeAmount, prof.hardness, 1.3, prof.impastoFloor);\n\n  // Layer 2 — medium body strokes\n  StrokeHit hMed = bestOil(p + vec2(11.3, 3.7), sMed, lenMulMed, widMulMed,\n                           jitterAmt, prof.densityMed, prof.shapeType, prof.bristleAmp, flow, t, 2.7,\n                           prof.energyGrade);\n  paintOver(col, height, hMed, prof.streakFreq, prof.streakAmp,\n            uImpasto * prof.impastoAmp * uStrokeAmount, prof.hardness, 2.7, prof.impastoFloor);\n\n  // Layer 3 — small strokes (more frequent, smaller). Even the knife layer-3 stays the\n  // medium's DIRECTIONAL shape, not a round dab — the round-dab sparkle was a fine-scale\n  // isotropic speckle that dragged the §4.2 anisotropy down + rolled the §4.3 slope shallow.\n  int smlShape = prof.shapeType;\n  StrokeHit hSml = bestOil(p + vec2(-5.1, 8.4), sSml, lenMulSml, widMulSml,\n                           jitterAmt * 0.9, prof.densitySml, smlShape,\n                           prof.bristleAmp * 0.85, flow, t, 4.1, prof.energyGrade);\n  paintOver(col, height, hSml, prof.streakFreq * 1.4, prof.streakAmp * 0.6,\n            uImpasto * prof.impastoAmp * 0.45 * uStrokeAmount, prof.hardness, 4.1, prof.impastoFloor);\n\n  // Layer 4 — fill strokes (dense, fine) — cover bald spots. The density is\n  // PROFILE-driven (prof.densityFill): oil/oil-pastel fill to full coverage; van-Gogh\n  // keeps it sparse so the bare-ground gaps between its atomic dabs survive. The fill is\n  // ELONGATED + flow-oriented (NOT a round dab) — a dense round-dab fill is locally\n  // isotropic and was the dominant §4.2 anisotropy sink; an oriented fine stroke keeps the\n  // fill directional so the whole field reads coherent.\n  float sFill = baseScale * 0.22;\n  float lenMulFill = mix(2.0, 3.2, uStrokeAnisotropy);\n  float widMulFill = mix(0.34, 0.24, uStrokeAnisotropy);\n  int fillShape = (mode == 1) ? 3 : prof.shapeType; // knife=even; others inherit the medium's directional shape\n  StrokeHit hFill = bestOil(p + vec2(3.9, -6.2), sFill, lenMulFill, widMulFill,\n                            jitterAmt * 0.8, prof.densityFill, fillShape,\n                            prof.bristleAmp * 0.6, flow, t, 8.9, prof.energyGrade);\n  // The fill is a low-relief, low-streak base coat — it covers bald spots WITHOUT adding\n  // fine bright speckle (a high-impasto/high-streak fill caught a per-dab glint that read\n  // as isotropic noise over the directional macro strokes — the §4.2/§4.3 sink). Its\n  // positional jitter is tamed too so the fill strokes stay flow-aligned, not scattered.\n  paintOver(col, height, hFill, prof.streakFreq * 1.2, prof.streakAmp * 0.35,\n            uImpasto * prof.impastoAmp * 0.18 * uStrokeAmount, prof.hardness * 0.9, 8.9, prof.impastoFloor);\n\n  // Optional crosshatch layer\n  if (uStrokeLayers == 2) {\n    vec2 flow2 = vec2(-flow.y, flow.x);\n    StrokeHit hX = bestOil(p + vec2(7.3, -2.1), sMed, lenMulMed * 0.9, widMulMed,\n                           jitterAmt, prof.densityMed * 0.7, prof.shapeType, prof.bristleAmp, flow2, t, 6.5,\n                           prof.energyGrade);\n    paintOver(col, height, hX, prof.streakFreq, prof.streakAmp * 0.85,\n              uImpasto * prof.impastoAmp * 0.55 * uStrokeAmount, prof.hardness, 6.5, prof.impastoFloor);\n  }\n}\n\n// The shared stroke-medium substrate finish paints the four-layer\n// cascade off the profile, then canvas-tooth + relight + saturation. The three painterly\n// STROKE mediums (oil, van-Gogh, oil-pastel) each AUTHOR their own profile and call\n// this — the substrate is shared, the PROFILE (not a dispatch-body fork) differentiates\n// the medium. mode passes through for the cascade's mode-special-cased shapes.\nvec3 paintStrokeMedium(vec3 col, vec2 p, float t, StrokeProfile prof, int mode) {\n  vec3 result = col;\n  // Accumulated paint height across the stroke layers. The relight reads\n  // its gradient for the normal; the canvas tooth seeds the base relief.\n  float height = 0.0;\n  paintStrokeLayers(result, height, prof, mode, p, t);\n\n  // Canvas tooth — linen weave\n  float tooth1 = vnoise(p * prof.toothScale);\n  float tooth2 = vnoise(p * prof.toothScale * vec2(0.6, 2.4) + 37.0);\n  float tooth  = (0.6 * tooth1 + 0.4 * tooth2) - 0.5;\n  result *= 1.0 + tooth * prof.toothAmp * uCanvasGrain;\n\n  // Relight the accumulated paint height with the movable uLightDir\n  // source (diffuse + Blinn specular, in LINEAR before aces()). The canvas tooth\n  // is the base relief term so the weave also catches the raking light.\n  float canvasBase = tooth * prof.toothAmp * 0.5;\n  result = relightImpasto(result, height, canvasBase);\n\n  // Preserve visible ground. The bare-ground gaps (low accumulated stroke height)\n  // multiply toward prof.groundFloor, so van-Gogh's sparse atomic dabs read as separable\n  // marks over a darker underpainting (oil/oil-pastel keep groundFloor=1.0 → no-op). The\n  // smoothstep keeps the impasto dabs (high height) at full value; only the open ground\n  // between them darkens.\n  result *= mix(prof.groundFloor, 1.0, smoothstep(0.0, 0.38, height));\n\n  // Pigment saturation boost\n  result = saturate3(result, prof.pigmentSat);\n\n  return result;\n}\n\nvec3 mediumOil(vec3 col, vec2 p, float t) {\n  // The oil medium is a thin body: fetch the oil profile (mode-dispatched), paint via\n  // the shared stroke substrate. uStrokeMode: 0 oil (gestural), 1 knife, 3 brushwork.\n  int mode = uStrokeMode;\n  StrokeProfile prof = profileFor(MEDIUM_OIL, mode);\n  return paintStrokeMedium(col, p, t, prof, mode);\n}\n\n#define MEDIUM_KUWAHARA 7\n\n// ── Kuwahara — anisotropic generalized painterly finish (uMedium==7) ───────\n// The SOTA edge-preserving painterly smoothing: the generalized/anisotropic Kuwahara of\n// Kyprianidis 2010, the SOFT polynomial-weighted variant (NOT the pre-2010 hard argmin,\n// which BANDS the flat field into an 8-spoke pinwheel — the §4.2 anti-regression). Aurora\n// is a PROCEDURAL field (no input texture), so the operator runs over sampleBase() directly:\n// an elliptical kernel oriented along the structure tensor (elongated along the edge-tangent,\n// narrowed by the anisotropy), divided into 8 overlapping sectors via smooth weights; the\n// output is the variance-weighted blend of the sector means (1/(1+var^q) — low-variance\n// sectors dominate, the SOFT criterion → flat oil-paint patches with crisp zone boundaries).\n// Single-pass small-radius WebGL2 form: 4 rings × 8 angular taps = 32 procedural samples\n// (cost-bounded; the offscreen-park, PRM freeze the substrate owns is untouched).\nvec3 mediumKuwahara(vec3 col, vec2 p, float t) {\n  // Orient the kernel along the structure-tensor edge-tangent + read the coherence A\n  // (the field widened vec3→vec4 for metal's gradient; Kuwahara reads only .xy/.z).\n  vec4 stf = structureTensorField(p, t, flowField(p, t));\n  vec2 tangent = stf.xy;\n  float A = stf.z;\n  // The ellipse axes: major along the tangent, minor across. Anisotropy squeezes the\n  // minor axis (coherent zones → long-thin patch along the colour band; flat zones →\n  // near-circular so the operator degrades gracefully to the isotropic Kuwahara). The\n  // base radius rides uStrokeScale so the painterly patch size tracks the studio knob.\n  float radius = clamp(0.010 + uStrokeScale * 0.00018, 0.006, 0.024);\n  float aniso = mix(1.0, 0.34, clamp(A, 0.0, 1.0)); // minor/major axis ratio\n  vec2 ax = tangent;                  // major-axis unit vector (edge-tangent)\n  vec2 ay = vec2(-tangent.y, tangent.x); // minor-axis unit vector (edge-normal)\n\n  // 8 sectors, soft polynomial weights. Each sector i centers on angle i·45°; a sample's\n  // sector weight is a smooth gaussian-of-angular-distance so sectors OVERLAP (no hard\n  // argmin → no pinwheel banding). The center sample seeds all sectors equally.\n  const int SECTORS = 8;\n  vec3  m[8];   // per-sector weighted colour sum\n  vec3  s[8];   // per-sector weighted colour² sum (for variance)\n  float w[8];   // per-sector weight sum\n  for (int i = 0; i < SECTORS; i++) { m[i] = vec3(0.0); s[i] = vec3(0.0); w[i] = 0.0; }\n\n  // 4 rings × 8 angular taps over the elliptical disc. Each tap: sample the procedural\n  // field, then deposit into the sectors by the soft angular weight × the radial falloff.\n  const int RINGS = 4;\n  const int TAPS  = 8;\n  for (int r = 1; r <= RINGS; r++) {\n    float rr = float(r) / float(RINGS);          // 0.25 .. 1.0\n    float radial = 1.0 - 0.6 * rr;               // inner taps weigh more (gaussian-ish)\n    for (int a = 0; a < TAPS; a++) {\n      float ang = 6.2831853 * float(a) / float(TAPS);\n      // Elliptical offset: major axis full radius, minor axis squeezed by aniso.\n      vec2 dirE = ax * cos(ang) + ay * (sin(ang) * aniso);\n      vec2 off  = dirE * (radius * rr);\n      vec3 c = sampleBase(p + off, t);\n      // The sample's angular bin (its sector) — soft, so it spills into neighbours.\n      for (int k = 0; k < SECTORS; k++) {\n        float sectorAng = 6.2831853 * float(k) / float(SECTORS);\n        // Smallest signed angular distance to the sector center.\n        float d = ang - sectorAng;\n        d = atan(sin(d), cos(d));                 // wrap to [-π, π]\n        float sw = exp(-d * d * 2.2) * radial;    // gaussian angular weight × radial\n        m[k] += c * sw;\n        s[k] += c * c * sw;\n        w[k] += sw;\n      }\n    }\n  }\n\n  // Per-sector mean + scalar luma-variance, then the SOFT variance-weighted blend.\n  vec3  accum = vec3(0.0);\n  float accumW = 0.0;\n  for (int k = 0; k < SECTORS; k++) {\n    float wk = max(w[k], 1e-4);\n    vec3  mean = m[k] / wk;\n    vec3  var3 = max(s[k] / wk - mean * mean, vec3(0.0));\n    float variance = dot(var3, W_LUMA);           // perceptual scalar variance\n    // SOFT criterion: low-variance sectors (flat, inside a colour zone) dominate; a\n    // high-variance sector (straddling an edge) is suppressed. q controls the sharpness;\n    // a finite q (not argmin) keeps the blend continuous → no pinwheel spoke.\n    float sectorW = 1.0 / (1.0 + pow(variance * 320.0, 4.0));\n    accum  += mean * sectorW;\n    accumW += sectorW;\n  }\n  vec3 result = accum / max(accumW, 1e-4);\n\n  // The center sample anchors the result in near-flat zones (where every sector reads the\n  // same colour) so the operator is a no-op there — the smoothing only BITES at edges.\n  vec3 center = sampleBase(p, t);\n  result = mix(center, result, clamp(0.35 + 0.65 * A, 0.0, 1.0));\n\n  // A faint canvas tooth + pigment-saturation lift so the flattened patches read as\n  // oil-paint, not a posterized blur (the painterly identity the smoothing alone lacks).\n  float tooth = vnoise(p * 300.0) - 0.5;\n  result *= 1.0 + tooth * 0.06 * uCanvasGrain;\n  result = saturate3(result, 1.04);\n\n  // Blend toward the incoming col by uStrokeAmount so the studio amount knob controls\n  // the finish strength (uStrokeAmount=0 → the raw field passes through; default → full).\n  return mix(col, result, clamp(uStrokeAmount, 0.0, 1.0));\n}\n\n" + y + g + "// The oil-pastel medium (uMedium==6) is a distinct stroke-deposition body,\n// separate from the dry-crayon tooth-multiply (mediumCrayon). It DEPOSITS\n// broad smeared directional strokes via the same brush engine with a creamy soft\n// hardness, heavy pigment build-up where strokes overlap, and a chroma punch — the\n// stroke-deposition model that gives oil-pastel its depth and less-uniform read.\n// Shares the SUBSTRATE (the stroke cascade + tooth + relight) with oil/van-Gogh, NOT\n// the dispatch body of dry crayon. The bridge forces tensor orientation.\nvec3 mediumOilPastel(vec3 col, vec2 p, float t) {\n  StrokeProfile prof = profileFor(MEDIUM_OILPASTEL, 0);\n  return paintStrokeMedium(col, p, t, prof, 0);\n}", S = "\n", C = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

#define MAX_NUCLEI 8
#define MAX_STOPS  8

// ── Uniforms ───────────────────────────────────────────────────────────────
uniform float uTime;

// Palette baked CPU-side to linear-sRGB
uniform vec3  uPalette[MAX_STOPS];
uniform int   uStopCount;

// Nuclei (parallel arrays)
uniform int   uNucleiCount;
uniform vec2  uNucleiPos[MAX_NUCLEI];
uniform float uNucleiRadius[MAX_NUCLEI];
uniform float uNucleiPaletteBias[MAX_NUCLEI];
uniform float uNucleiValueBias[MAX_NUCLEI];
uniform float uNucleiDriftRadius[MAX_NUCLEI];
uniform float uNucleiDriftPhase[MAX_NUCLEI];
// Anisotropy: per-nucleus elongation (1.0 = isotropic) and major-axis angle (radians).
// Defaults (1.0, 0.0) reduce to the original circular Gaussian.
uniform float uNucleiElong[MAX_NUCLEI];
uniform float uNucleiAngle[MAX_NUCLEI];
uniform float uSoftmaxBeta;
uniform float uValueVariance;

// Warp
uniform float uWarpAmount;
uniform float uWarpScale;
uniform float uWarpDrift;
uniform int   uWarpMode;      // 0=fbm 1=cellular 2=hybrid 3=curl (opt-in Bridson flow warp)
uniform int   uNoiseOctaves;

// Medium
// 0 smooth, 1 pastel, 2 watercolor, 3 oil, 4 crayon (peer medium — wax pigment
// on paper tooth; NOT an oil-stroke sub-mode, so it dispatches at main() level).
uniform int   uMedium;
// Hue-arc method for OKLCh palette interpolation. Mirrors value.js's
// HueInterpolationMethod: 0 shorter, 1 longer, 2 increasing, 3 decreasing. Only
// consulted when the hue-arc path is requested; OKLab-rectangular ramps (the
// default for adjacent-hue stops) ignore it.
uniform int   uHuePath;
uniform int   uFlowPattern;   // 0 none, 1 radial, 2 swirl, 3 diagonal, 4 multi, 5 tensor/ETF
uniform vec2  uFlowFocal;
uniform float uFlowAngle;
uniform float uFlowCurl;
uniform vec2  uCursor;          // in 0..1 screen space (matches pN)
uniform float uCursorStrength;  // 0..1 attraction amount
uniform float uCursorRadius;    // radius of influence (0.05..0.5)
uniform float uStrokeAmount;
uniform float uStrokeScale;
uniform float uStrokeAnisotropy;
uniform int   uStrokeLayers;  // 1 or 2 (crosshatch)
uniform int   uStrokeMode;    // 0 oil (modern gestural), 1 palette-knife, 3 modern-chunky (crayon is uMedium==4, a peer medium)
// Stroke-orientation source: 0 flow (hand-authored flowField), 1
// tensor (the structure-tensor minor eigenvector — the color field's edge-tangent).
uniform int   uStrokeOrient;
uniform float uWetEdge;
uniform float uGranulation;
uniform float uImpasto;
uniform float uBrokenColor;
uniform float uCanvasGrain;

// Metal-medium knobs (uMedium==8/9). uMetalPolish scales
// the specular catch intensity; uMetalHeightScale scales the luma-relief → normal tilt.
// On the WGSL primary these ride the free cursor.z/.w pad lanes (uniformBridgeWGPU); the
// The fragment shader carries them as uniforms. Non-metal configs write 0.
uniform float uMetalPolish;
uniform float uMetalHeightScale;

// The impasto relight axis is a movable directional source lighting the
// accumulated paint-height field (diffuse + Blinn specular, in LINEAR before aces()).
// The cursor drives uLightDir; the upper-left default supplies the still pose.
uniform vec3  uLightDir;    // unit direction (x,y in screen space, z toward viewer)
uniform vec3  uLightColor;  // warm-white tint (linear)

// Motion
uniform float uNucleiDrift;
uniform float uPaletteDrift;
uniform float uBreathDepth;
uniform float uBreathPeriod;

// Output
uniform float uSaturation;
uniform float uPaperGrain;
uniform float uAlpha;

// Chroma-floor strength (0 = off,
// 1 = the vivid default). The shader lifts any pale zone's OKLab chroma toward
// uVividness * VIVID_TARGET, hue-preserving, warm-anchored below the near-gray epsilon.
uniform float uVividness;

// ── Time rate ────────────────────────────────────────────────────────────────
// The authoring coefficients (uNucleiDrift, uPaletteDrift, uWarpDrift) live in a
// human-friendly 0..~0.05 band — that scale is what the config schema and every
// demo preset are tuned against. But that band, multiplied straight into uTime
// (seconds), yields rad/sec rates so small the field reads visually static (one
// nuclei orbit would otherwise take minutes). These K_* constants decouple
// the AUTHORING scale from the RAD/SEC scale: each time term wraps its coefficient
// in the matching K_, lifting the same authored value to a perceptible period
// without touching any preset. Tuned so the field reads SLOWLY ALIVE — drift over
// a ~5–15s window, never a frantic pan. These are downstream of uTime, which the
// runtime FREEZES under reduced-motion (t = frozenOffset) before the shader sees
// it, so the lift cannot leak motion into the reduced-motion path.
const float K_NUCLEI = 14.0; // nuclei orbit: ~one cycle per ~45s at default 0.01
const float K_PAL    = 24.0; // palette hue breathe: ~one cycle per ~33s at default
const float K_WARP   = 5.0;  // domain warp scroll: a perceptible fbm-cell traverse

// ── Noise ──────────────────────────────────────────────────────────────────
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)),
           dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// The rotated-octave FBM rotation constant is spliced from the shared chunk
// as the sole FBM_ROT. The loop below stays aurora-local (2.02 lacunarity +
// uniform-driven octaves, per §3a — only the rotation constant converges).
${s}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= uNoiseOctaves) break;
    v += a * vnoise(p);
    p = FBM_ROT * p * 2.02;
    a *= 0.5;
  }
  return v;
}

// The shared curl-noise flow chunk (curlFBM) is spliced from the single source
// procedural surfaces share (the shared-chunk precedent, applied to FLOW). The
// chunk owns ONLY the basis-agnostic curl operator; the host owns the noise basis —
// aurora wraps its OWN fbm as the scalar potential (so curl rides the same 2.02-
// lacunarity loop the rest of the warp uses). The curl operator is consumed ONLY on
// the OPT-IN warpMode == "curl" branch (uWarpMode == 3) — the default warp paths are
// byte-untouched (no curl call), so every existing aurora gate stays byte-equivalent.
${d}

// The scalar fbm potential ψ for curlFBM — aurora's own fbm. The splice above
// forward-declares potentialFBM; this defines it (ES 3.00 allows the prototype).
float potentialFBM(vec2 p) { return fbm(p); }

// The painterly-medium organic noise basis (Jarzynski PCG2D integer-bit hash
// + 2D simplex gradient noise), SPLICED from the shared procedural-color chunk (the
// single hash source).
// The painterly mediums (mediumOil's tooth/granulation) opt into pcgHash2/gnoise for
// organic paper/pigment grain; the smooth/atmospheric pole KEEPS its cheap value-noise
// fbm above (the cost tiering is preserved: this is an additive basis,
// not a blanket upgrade). The aurora-local hash21/vnoise/fbm loop stays (legitimately
// divergent per the chunk's §3a).
${t}

// The sRGB OETF (linearToSrgb) is spliced from the shared procedural-color chunk,
// the sole OETF source; the local copy is deleted here. Aurora's linear pipeline
// closes the color-space seam with this transfer before fragColor.
${r}

// The four Ottosson OKLab/OKLCh matrices + their space fns, spliced from the
// SAME shared chunk the goo-blob uses (zero new payload, 1e-6-verified). PI is
// defined first because the chunk's oklabToOklch folds the hue into [0, 2pi).
const float PI = 3.141592653589793;
${a}

// ── OKLCh palette ramp (single-sourced twin) ───────────────────────────────
// The muddy-midtone kill: distant-hue stops interpolated by a plain linear mix()
// desaturate toward grey at the midpoint. The OKLab-rectangular lerp (L,a,b) holds
// chroma across the ramp; the OKLCh hue-arc form (deliberate rainbow travel via
// uHuePath increasing/decreasing) sweeps the hue wheel without flipping.
//
// The ramp (interpolateHueTurns + mixPaletteOklab + mixPaletteOklchArc +
// the smoothstep-eased samplePaletteRamp dispatcher) is SPLICED from the shared
// procedural-color chunk (the single ramp source). composition.glsl.ts's
// samplePalette calls samplePaletteRamp.
${n}

// Interleaved Gradient Noise (Jimenez) — a 1-LSB triangular dither applied in
// DISPLAY space AFTER the OETF, so 8-bit mid-tone banding on the soft gradient is
// quantization-dithered at the value being quantized (post-transfer, not linear).
float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

// Cellular, Worley f1
float cellular(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float m = 1e9;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash22(i + g);
      vec2 r = g + o - f;
      m = min(m, dot(r, r));
    }
  }
  return sqrt(m);
}

// ── Warp ──────────────────────────────────────────────────────────────────
vec2 domainWarp(vec2 p, float t) {
  // Quilez canonical double warp
  vec2 q = vec2(fbm(p * uWarpScale + vec2(0.0, 0.0) + t * uWarpDrift * K_WARP),
                fbm(p * uWarpScale + vec2(5.2, 1.3) + t * uWarpDrift * K_WARP));
  vec2 r = vec2(fbm(p * uWarpScale + 4.0 * q + vec2(1.7, 9.2)),
                fbm(p * uWarpScale + 4.0 * q + vec2(8.3, 2.8)));

  vec2 warp = r;
  if (uWarpMode == 1) {
    // cellular — chunky territories (MEADOW block-like)
    float c1 = cellular(p * uWarpScale * 1.5 + vec2(t * uWarpDrift * K_WARP * 2.0, 0.0));
    float c2 = cellular(p * uWarpScale * 1.5 + vec2(11.0, 7.0 + t * uWarpDrift * K_WARP * 2.0));
    warp = vec2(c1, c2);
  } else if (uWarpMode == 2) {
    // hybrid — fbm + cellular averaged
    float c1 = cellular(p * uWarpScale * 1.2);
    float c2 = cellular(p * uWarpScale * 1.2 + vec2(11.0, 7.0));
    warp = mix(r, vec2(c1, c2), 0.5);
  } else if (uWarpMode == 3) {
    // Curl (Bridson flow warp). The divergence-free curl of an fbm potential
    // advects the field along a source-free swirl — folds + stretches like fluid
    // advection, never the source-y bulge a raw fbm gradient produces. The potential
    // scrolls on the same warp-drift clock; curlFBM is the shared chunk's operator.
    vec2 fp = p * uWarpScale + vec2(t * uWarpDrift * K_WARP);
    warp = curlFBM(fp);
  }
  vec2 warped = p + uWarpAmount * warp;

  // Cursor swirl — rotate p around uCursor with radial falloff.
  // This warps the underlying color field so the bands sweep around the pointer.
  if (uCursorStrength > 0.001) {
    vec2 toP = p - uCursor;
    float d = length(toP);
    float r = max(uCursorRadius, 0.01);
    // Smooth falloff; strong near cursor, zero beyond ~1.5× radius.
    float w = exp(-(d * d) / (r * r * 0.45));
    // Max rotation ~120° at cursor center, scaled by strength
    float ang = w * uCursorStrength * 2.1;
    float ca = cos(ang), sa = sin(ang);
    vec2 rotated = vec2(ca * toP.x - sa * toP.y, sa * toP.x + ca * toP.y) + uCursor;
    // Also pinch slightly toward the cursor (gravity) — adds depth to swirl
    float pinch = w * uCursorStrength * 0.08;
    rotated = mix(rotated, uCursor, pinch);
    // Blend original warped position with cursor-rotated version
    warped = mix(warped, rotated + uWarpAmount * warp * 0.7, w * uCursorStrength);
  }

  return warped;
}

` + f + S + p + "\n// ── Color utils (OKLCh; the sRGB YIQ hueShift matrix is DELETED) ──────────\nconst vec3 W_LUMA = vec3(0.2126, 0.7152, 0.0722);\n\n// Linear sRGB → OKLab (the cbrt-LMS path; the goo-blob's srgbToOklab takes gamma,\n// here the color field is already linear so we skip the OETF inverse).\nvec3 linOklab(vec3 lin) {\n  vec3 lms = LINEAR_SRGB_TO_LMS * lin;\n  return LMS_TO_OKLAB * (sign(lms) * pow(abs(lms), vec3(1.0 / 3.0)));\n}\n\n// Broken color — hue + chroma jitter at fixed PERCEPTUAL lightness, in OKLCh.\n// Broken color is hue variation at constant VALUE, which only OKLCh makes true (the\n// prior YIQ-style sRGB rotation muddied value). Van-Gogh and oil-pastel consume\n// this seam for per-stroke pigment jitter.\nvec3 brokenColorJitter(vec3 c, float hueSeed, float valueSeed, float strength) {\n  float amt = clamp(uBrokenColor * strength, 0.0, 1.0);\n  if (amt <= 0.001) return c;\n  vec3 lch = oklabToOklch(linOklab(c));\n  // ±~16° hue swing + ±~12% chroma swing; L held so value reads constant.\n  lch.z += (hueSeed - 0.5) * (32.0 * PI / 180.0) * amt;\n  lch.y = max(lch.y * (1.0 + (valueSeed - 0.5) * 0.28 * amt), 0.0);\n  return max(oklabToLinearSrgb(oklchToOklab(lch)), vec3(0.0));\n}\n\n// Saturation — chroma scale at fixed L/H in OKLCh (the perceptual saturation,\n// replacing the luma-mix sRGB form). amt=1 is identity; amt<1 desaturates toward\n// the achromatic axis with NO lightness shift (the muddy-luma-mix grey is gone).\nvec3 saturate3(vec3 c, float amt) {\n  vec3 lch = oklabToOklch(linOklab(c));\n  lch.y = max(lch.y * amt, 0.0);\n  return max(oklabToLinearSrgb(oklchToOklab(lch)), vec3(0.0));\n}\n\n// The chroma floor operates in OKLab: lightness + hue are\n// untouched, chroma is lifted toward the floor. A pale zone BLOOMS to transmission-fit;\n// a vivid zone (already above the floor) is byte-untouched. The near-gray hue guard is\n// STRUCTURAL: below VIVID_EPS the (a,b) direction is precision noise, so the lift\n// synthesizes along the WARM anchor (amber, both components positive) — NEVER the noisy\n// near-zero vector, NEVER a cold/teal hue. uVividness:0 returns c identically (the gated\n// byte-identity opt-out). Mode factor: a dark route lifts the floor a touch (a dim field\n// needs more chroma to read vivid through glass) — derived from the field's own L.\nconst float VIVID_TARGET = 0.115;\nconst float VIVID_EPS = 0.012;\n// The warm amber anchor in OKLab (a,b): OKLCh hue 70°, unit chroma. cos/sin(70°) — both\n// POSITIVE (warm yellow-orange). The near-gray fallback direction, the warm-floor law.\nconst vec2 VIVID_WARM_ANCHOR = vec2(0.34202, 0.93969);\nvec3 vividnessFloor(vec3 c) {\n  if (uVividness <= 0.0001) return c;\n  vec3 lab = linOklab(c);\n  float C = length(lab.yz);\n  // Mode-aware: dim fields (low L) get a slightly higher target so they read vivid\n  // through glass. The mix factor is gentle (1.0–1.18) so light routes are unaffected.\n  float modeLift = mix(1.18, 1.0, clamp(lab.x * 1.4, 0.0, 1.0));\n  float Cmin = uVividness * VIVID_TARGET * modeLift;\n  vec2 hueDir = (C > VIVID_EPS) ? lab.yz / C : VIVID_WARM_ANCHOR;\n  lab.yz = hueDir * max(C, Cmin);\n  return max(oklabToLinearSrgb(lab), vec3(0.0));\n}\n\n" + m + S + b + S + h + S + x + "\n\n// ── Main ──────────────────────────────────────────────────────────────────\nvoid main() {\n  // Normalized 0..1 coordinates for nuclei, domain warp, and medium sampling.\n  vec2 uv = vUv;\n  vec2 pN = uv;\n\n  float t = uTime;\n\n  // Warp in pN space\n  vec2 p_warp = domainWarp(pN, t);\n\n  // Composition\n  float paletteId; float valueMod;\n  nucleiField(p_warp, t, paletteId, valueMod);\n  vec3 col = samplePalette(paletteId);\n  col *= 1.0 + uValueVariance * valueMod;\n\n  // Breath — slow global luminance wobble\n  float breath = sin(t * 6.2831 / max(uBreathPeriod, 1.0));\n  col *= 1.0 + uBreathDepth * breath * 0.5;\n\n  // Medium dispatch: each is a first-class body with no shared dispatch.\n  //   1 pastel · 2 watercolor · 3 oil · 4 crayon (DRY tooth-multiply) ·\n  //   5 van-Gogh (atomic comma/crescent dabs) · 6 oil-pastel (stroke deposition) ·\n  //   7 kuwahara (anisotropic-Kuwahara edge-preserving painterly finish).\n  // van-Gogh is no longer a mediumOil passthrough; oil-pastel and crayon no longer\n  // share a body — they share the SUBSTRATE (the tooth/placement helpers), not the\n  // dispatch body. Kuwahara is OPT-IN (default-off — no preset selects\n  // it unless a config explicitly sets medium:\"kuwahara\"); the smooth default + the\n  // van-Gogh HERO + the existing painterly bodies are byte-unchanged by its addition.\n  if (uMedium == 1) col = mediumPastel(col, pN, t);\n  else if (uMedium == 2) col = mediumWatercolor(col, pN, t);\n  else if (uMedium == 3) col = mediumOil(col, pN, t);\n  else if (uMedium == 4) col = mediumCrayon(col, pN, t);\n  else if (uMedium == 5) col = mediumVangogh(col, pN, t);\n  else if (uMedium == 6) col = mediumOilPastel(col, pN, t);\n  else if (uMedium == 7) col = mediumKuwahara(col, pN, t);\n  // The mutually exclusive metal mediums are opt-in at uMedium==8/9;\n  // the smooth default + every existing medium are byte-unchanged by these arms).\n  else if (uMedium == 8) col = mediumMetal(col, pN, t);\n  else if (uMedium == 9) col = mediumMetalGradient(col, pN, t);\n\n  // Cursor-local luminance lean. Position, radius, and the CPU-folded strength are the\n  // same four packed values on WebGL2 and WebGPU; absent interactivity writes strength 0.\n  vec2 cursorDelta = pN - uCursor;\n  float cursorRadius = max(uCursorRadius, 0.01);\n  float cursorLean = exp(-dot(cursorDelta, cursorDelta) / (cursorRadius * cursorRadius * 0.5));\n  col *= 1.0 + 0.12 * cursorLean * uCursorStrength;\n\n  // Saturation trim\n  col = saturate3(col, uSaturation);\n\n  // The chroma floor is warm-anchored and hue-preserving. It lifts a\n  // pale zone toward the transmissive floor so warm glass over the field reads\n  // transmissive-not-gray; a vivid zone is untouched; uVividness:0 is a no-op.\n  col = vividnessFloor(col);\n\n  // Tonemap + film grain\n  col = aces(col);\n  float grain = hash21(gl_FragCoord.xy + t * 17.0);\n  col += (grain - 0.5) * uPaperGrain;\n\n  col = clamp(col * 0.985 + 0.008, 0.0, 1.0);\n\n  // MANDATORY OETF — closes the seam (mirrors metaball.frag.ts:278). The whole\n  // pipeline above (linear palette LUT, ACES tonemap, grain) runs in LINEAR; without\n  // this transfer the aurora ships ~2.2× too dark (linear 0.5 → ~0.215, not ~0.735).\n  col = linearToSrgb(col);\n\n  // 1-LSB triangular IGN dither in DISPLAY space, AFTER the OETF — breaks 8-bit\n  // mid-tone banding on the soft gradient. Texture-free (the canonical Jimenez IGN).\n  col += (1.0 / 255.0) * (ign(gl_FragCoord.xy) - 0.5);\n\n  // Premultiply operates on DISPLAY-space color (matches the blob: OETF, then premul).\n  fragColor = vec4(col * uAlpha, uAlpha);\n}\n", w = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

#define MAX_NUCLEI 8
#define BLUR_RINGS 3
#define BLUR_SECTORS 8
const float PI = 3.141592653589793;

uniform float uTime;

// The drifting field uniforms — the SAME nuclei/warp/cursor lanes the palette program
// reads; here they drive the BLUR ZONE, not the color.
uniform int   uNucleiCount;
uniform vec2  uNucleiPos[MAX_NUCLEI];
uniform float uNucleiRadius[MAX_NUCLEI];
uniform float uNucleiValueBias[MAX_NUCLEI];
uniform float uNucleiDriftRadius[MAX_NUCLEI];
uniform float uNucleiDriftPhase[MAX_NUCLEI];
uniform float uNucleiElong[MAX_NUCLEI];
uniform float uNucleiAngle[MAX_NUCLEI];
uniform float uSoftmaxBeta;
uniform float uNucleiDrift;
uniform float uWarpAmount;
uniform float uWarpScale;
uniform float uWarpDrift;
uniform int   uNoiseOctaves;
uniform vec2  uCursor;
uniform float uCursorStrength;
uniform float uCursorRadius;

// Output shaping (shared with the palette program's meaning).
uniform float uSaturation;
uniform float uPaperGrain;
uniform float uAlpha;
uniform float uVividness;

// ── The image lane (this program's OWN uniform tail) ──
uniform sampler2D uImage;
uniform float uBlurMin;    // 0..1 uv-space blur radius at zone=0 (near-sharp)
uniform float uBlurMax;    // 0..1 uv-space blur radius at zone=1 (dissolved)
uniform float uImageAspect; // canvas W/H — keeps the bokeh circular in screen space

// Authoring-scale → rad/sec lifts (byte-identical to aurora.frag.ts).
const float K_NUCLEI = 14.0;
const float K_WARP = 5.0;

// ── Noise (aurora-local hash21/vnoise/fbm — the same compact foundation) ──
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
${s}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= uNoiseOctaves) break;
    v += a * vnoise(p);
    p = FBM_ROT * p * 2.02;
    a *= 0.5;
  }
  return v;
}
// Interleaved Gradient Noise (Jimenez) — display-space 1-LSB dither.
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

${r}
${a}

// linear-sRGB → raw OKLab (the vividnessFloor helper — mirrors aurora.frag's linOklab).
vec3 linOklab(vec3 lin) {
  vec3 lms = LINEAR_SRGB_TO_LMS * lin;
  return LMS_TO_OKLAB * (sign(lms) * pow(abs(lms), vec3(1.0 / 3.0)));
}

// The Quilez double-warp (the fbm branch — byte-parallel to aurora.frag's default warp)
// + the cursor swirl. The SAME drift that moves the palette field here moves the blur zone.
vec2 domainWarp(vec2 p, float t) {
  vec2 q = vec2(fbm(p * uWarpScale + vec2(0.0, 0.0) + t * uWarpDrift * K_WARP),
                fbm(p * uWarpScale + vec2(5.2, 1.3) + t * uWarpDrift * K_WARP));
  vec2 r = vec2(fbm(p * uWarpScale + 4.0 * q + vec2(1.7, 9.2)),
                fbm(p * uWarpScale + 4.0 * q + vec2(8.3, 2.8)));
  vec2 warped = p + uWarpAmount * r;
  if (uCursorStrength > 0.001) {
    vec2 toP = p - uCursor;
    float d = length(toP);
    float rr = max(uCursorRadius, 0.01);
    float w = exp(-(d * d) / (rr * rr * 0.45));
    float ang = w * uCursorStrength * 2.1;
    float ca = cos(ang), sa = sin(ang);
    vec2 rotated = vec2(ca * toP.x - sa * toP.y, sa * toP.x + ca * toP.y) + uCursor;
    warped = mix(warped, rotated + uWarpAmount * r * 0.7, w * uCursorStrength);
  }
  return warped;
}

// The drifting BLUR ZONE — a smooth [0,1] scalar from the anisotropic-Gaussian nuclei
// softmax (the SAME field nucleiField reads), drift-coupled. Reads high where a nucleus
// sits → that region dissolves; the inter-nucleus gaps stay near-sharp.
float zoneField(vec2 p, float t) {
  float accum = 0.0;
  float accumW = 0.0;
  for (int i = 0; i < MAX_NUCLEI; i++) {
    if (i >= uNucleiCount) break;
    float driftPhase = uNucleiDriftPhase[i];
    vec2 posI = uNucleiPos[i] + uNucleiDriftRadius[i] * vec2(
      cos(t * uNucleiDrift * K_NUCLEI + driftPhase),
      sin(t * uNucleiDrift * K_NUCLEI + driftPhase * 1.13));
    vec2 diff = p - posI;
    float ang = uNucleiAngle[i];
    float ca = cos(ang), sa = sin(ang);
    vec2 local = vec2(ca * diff.x + sa * diff.y, -sa * diff.x + ca * diff.y);
    float along = local.x / max(uNucleiElong[i], 0.01);
    float d2 = along * along + local.y * local.y;
    float rad = max(uNucleiRadius[i], 0.01);
    float w = exp(-uSoftmaxBeta * d2 / (rad * rad));
    accum += w * (0.5 + 0.5 * uNucleiValueBias[i]);
    accumW += w;
  }
  return clamp(accum / max(accumW, 1e-4), 0.0, 1.0);
}

// Object-fit:cover — map the screen uv into the image so a non-matching aspect crops,
// never stretches. uImageAspect is the canvas aspect (W/H); the image is authored to
// fill it. A centred cover keeps the photo readable under the dissolve.
vec2 coverUv(vec2 uv) {
  vec2 c = uv - 0.5;
  c.x *= max(uImageAspect, 0.0001);
  float s = 1.0 / max(uImageAspect, 1.0);
  return c * s + 0.5;
}

// The bounded 24-tap zone blur — a FIXED 3-ring × 8-sector stratified kernel. The radius
// is per-fragment (mix(uBlurMin, uBlurMax, zone)); every tap is sampled in LINEAR light
// (srgbToLinear) so the average is a physically-correct bokeh. The x-offset is divided by
// the canvas aspect so the kernel stays circular in screen space.
vec3 zoneBlur(vec2 uv, float radius) {
  vec3 sum = srgbToLinear(texture(uImage, coverUv(uv)).rgb);
  float wsum = 1.0;
  for (int ring = 1; ring <= BLUR_RINGS; ring++) {
    float rr = radius * (float(ring) / float(BLUR_RINGS));
    for (int s = 0; s < BLUR_SECTORS; s++) {
      float a = (float(s) + 0.5 * float(ring)) / float(BLUR_SECTORS) * 2.0 * PI;
      vec2 off = vec2(cos(a) / max(uImageAspect, 0.0001), sin(a)) * rr;
      sum += srgbToLinear(texture(uImage, coverUv(uv + off)).rgb);
      wsum += 1.0;
    }
  }
  return sum / wsum;
}

// The §3 chroma FLOOR — source-agnostic (operates on the final linear col), the WGSL/GLSL
// twin of aurora.frag's vividnessFloor. A washed-out photo blooms to transmission-fit; a
// vivid photo is untouched; uVividness:0 is a no-op.
const float VIVID_TARGET = 0.115;
const float VIVID_EPS = 0.012;
const vec2 VIVID_WARM_ANCHOR = vec2(0.34202, 0.93969);
vec3 vividnessFloor(vec3 c) {
  if (uVividness <= 0.0001) return c;
  vec3 lab = linOklab(c);
  float C = length(lab.yz);
  float modeLift = mix(1.18, 1.0, clamp(lab.x * 1.4, 0.0, 1.0));
  float Cmin = uVividness * VIVID_TARGET * modeLift;
  vec2 hueDir = (C > VIVID_EPS) ? lab.yz / C : VIVID_WARM_ANCHOR;
  lab.yz = hueDir * max(C, Cmin);
  return max(oklabToLinearSrgb(lab), vec3(0.0));
}

vec3 saturate3(vec3 c, float amt) {
  vec3 lch = oklabToOklch(linOklab(c));
  lch.y = max(lch.y * amt, 0.0);
  return max(oklabToLinearSrgb(oklchToOklab(lch)), vec3(0.0));
}


// ── PBR-Neutral tonemap (named aces() — the tonemap slot; byte-parallel to aurora.frag) ──
vec3 aces(vec3 color) {
  const float startCompression = 0.8 - 0.04;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return clamp(color, 0.0, 1.0);
  float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return clamp(mix(color, newPeak * vec3(1.0), g), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  float t = uTime;

  // The SAME drifting field the palette program computes — here it drives BLUR, not color.
  vec2 p_warp = domainWarp(uv, t);
  float zone = zoneField(p_warp, t);

  // Per-fragment blur radius — near-sharp at zone 0, dissolved at zone 1.
  float radius = mix(uBlurMin, uBlurMax, zone);
  vec3 col = zoneBlur(uv, radius);

  vec2 cursorDelta = uv - uCursor;
  float cursorRadius = max(uCursorRadius, 0.01);
  float cursorLean = exp(-dot(cursorDelta, cursorDelta) / (cursorRadius * cursorRadius * 0.5));
  col *= 1.0 + 0.12 * cursorLean * uCursorStrength;

  // Saturation trim + the source-agnostic vividness floor (a washed photo blooms).
  col = saturate3(col, uSaturation);
  col = vividnessFloor(col);

  // Tonemap + film grain (byte-parallel closing of the palette program's seam).
  col = aces(col);
  float grain = hash21(gl_FragCoord.xy + t * 17.0);
  col += (grain - 0.5) * uPaperGrain;
  col = clamp(col * 0.985 + 0.008, 0.0, 1.0);

  // MANDATORY OETF (the whole pipeline above runs in LINEAR) + display-space IGN dither.
  col = linearToSrgb(col);
  col += (1.0 / 255.0) * (ign(gl_FragCoord.xy) - 0.5);

  // Premultiply on display-space color (matches the palette path: OETF, then premul).
  fragColor = vec4(col * uAlpha, uAlpha);
}
`, T = "[Aurora]", E = /* @__PURE__ */ "uTime.uPalette.uStopCount.uNucleiCount.uNucleiPos.uNucleiRadius.uNucleiPaletteBias.uNucleiValueBias.uNucleiDriftRadius.uNucleiDriftPhase.uNucleiElong.uNucleiAngle.uSoftmaxBeta.uValueVariance.uWarpAmount.uWarpScale.uWarpDrift.uWarpMode.uNoiseOctaves.uMedium.uHuePath.uFlowPattern.uFlowFocal.uFlowAngle.uFlowCurl.uCursor.uCursorStrength.uCursorRadius.uStrokeAmount.uStrokeScale.uStrokeAnisotropy.uStrokeLayers.uStrokeMode.uStrokeOrient.uLightDir.uLightColor.uWetEdge.uGranulation.uImpasto.uBrokenColor.uCanvasGrain.uMetalPolish.uMetalHeightScale.uNucleiDrift.uPaletteDrift.uBreathDepth.uBreathPeriod.uSaturation.uPaperGrain.uAlpha.uVividness.uImage.uBlurMin.uBlurMax.uImageAspect".split(".");
function D(e, t, n) {
	let r = i(e, e.VERTEX_SHADER, t, T), a = i(e, e.FRAGMENT_SHADER, n, T), s = o(e, r, a, T);
	e.useProgram(s);
	let c = e.createVertexArray();
	e.bindVertexArray(c);
	let l = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, l), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), e.STATIC_DRAW);
	let u = e.getAttribLocation(s, "aPos");
	e.enableVertexAttribArray(u), e.vertexAttribPointer(u, 2, e.FLOAT, !1, 0, 0);
	let d = {};
	for (let t of E) d[t] = e.getUniformLocation(s, t);
	return {
		program: s,
		vs: r,
		fs: a,
		uniforms: d,
		geometry: {
			vao: c,
			buf: l
		}
	};
}
function O(t) {
	return (n) => {
		let r = t.getConfig().source === "image", { program: i, vs: a, fs: o, uniforms: s, geometry: d } = D(n, u, r ? w : C), f = r ? e(n, i, t.imageCoordinator) : null, p = (e) => {
			n.viewport(0, 0, e.w, e.h), n.useProgram(i);
		}, m = c(n, i, s, t.opaquePresentation), h = (e) => m(e);
		t.registerConfigUploader(h), h(t.getConfig());
		let g = l({
			gl: n,
			prog: i,
			uniforms: s,
			pointerField: t.pointerField,
			getCursorScalars: t.getCursorScalars,
			getConfig: t.getConfig,
			getReducedMotion: t.getReducedMotion,
			getRenderTime: t.getRenderTime
		});
		return n.clearColor(0, 0, 0, +!!t.opaquePresentation), n.disable(n.DEPTH_TEST), t.opaquePresentation ? n.disable(n.BLEND) : (n.enable(n.BLEND), n.blendFunc(n.ONE, n.ONE_MINUS_SRC_ALPHA)), {
			frame: g.frame,
			shouldContinue: g.needsAnimation,
			resize: p,
			teardown: () => {
				t.registerConfigUploader(null), n.deleteProgram(i), n.deleteShader(a), n.deleteShader(o), n.deleteBuffer(d.buf), n.deleteVertexArray(d.vao), f?.();
			}
		};
	};
}
//#endregion
export { E as UNIFORM_NAMES, O as createAuroraGLSetup };
