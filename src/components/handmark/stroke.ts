/**
 * The hand voice — one pen, five laws, no framework.
 *
 * PROVISIONAL (atlas U/OW, 2026-11-11 — the third marks proposal, GLASS-MARKS-PROPOSAL-3):
 * the underline and the highlight are typography, not handwriting. The underline is a
 * square-ended rule seated on the MEASURED baseline (`faceMetrics`, `ruleThickness`,
 * `ruleGaps`, `ruleMark`); the highlight is a flat band (`bandMark`). The strike and the
 * ring keep the hand (`handLine`, `handRing`, `strokeRibbon`). Glass's own marks design
 * loop decides the final form; this file is atlas's line until it does.
 *
 * Every function here is pure and framework-free: a caller with a rect and a font
 * size gets the same geometry the component draws, in 1:1 CSS pixels. `strokeRibbon`
 * takes ANY polyline, so a consumer that owns its own path (a chart leader, a route)
 * inks it with this pen rather than re-deriving one.
 */

import { hashString, mulberry32 } from "../../composables/glass/procedural/prng";

/** The four gestures, enumerated at runtime so a member change breaks compile-visibly. */
export const SHAPES = ["underline", "strike", "circle", "highlight"] as const;
export type HandShape = (typeof SHAPES)[number];

/**
 * A mark's ink: a CSS colour, for every shape. The written forms of a colour — a hex, a
 * function (`var()`, `oklch()`, `color-mix()` …) or a keyword — and nothing else, so the
 * retired hue-number form (`color="78"`) is a type error rather than an invalid paint.
 */
export type HandColor =
    | `#${string}`
    | `${
          | "var"
          | "rgb"
          | "rgba"
          | "hsl"
          | "hsla"
          | "hwb"
          | "lab"
          | "lch"
          | "oklab"
          | "oklch"
          | "color"
          | "color-mix"
          | "light-dark"}(${string})`
    | "currentColor"
    | "currentcolor"
    | "transparent"
    | CssNamedColor;

/** The CSS named colours (CSS Color 4 §6.1). */
type CssNamedColor =
    | "aliceblue" | "antiquewhite" | "aqua" | "aquamarine" | "azure" | "beige" | "bisque"
    | "black" | "blanchedalmond" | "blue" | "blueviolet" | "brown" | "burlywood"
    | "cadetblue" | "chartreuse" | "chocolate" | "coral" | "cornflowerblue" | "cornsilk"
    | "crimson" | "cyan" | "darkblue" | "darkcyan" | "darkgoldenrod" | "darkgray"
    | "darkgreen" | "darkgrey" | "darkkhaki" | "darkmagenta" | "darkolivegreen"
    | "darkorange" | "darkorchid" | "darkred" | "darksalmon" | "darkseagreen"
    | "darkslateblue" | "darkslategray" | "darkslategrey" | "darkturquoise" | "darkviolet"
    | "deeppink" | "deepskyblue" | "dimgray" | "dimgrey" | "dodgerblue" | "firebrick"
    | "floralwhite" | "forestgreen" | "fuchsia" | "gainsboro" | "ghostwhite" | "gold"
    | "goldenrod" | "gray" | "green" | "greenyellow" | "grey" | "honeydew" | "hotpink"
    | "indianred" | "indigo" | "ivory" | "khaki" | "lavender" | "lavenderblush"
    | "lawngreen" | "lemonchiffon" | "lightblue" | "lightcoral" | "lightcyan"
    | "lightgoldenrodyellow" | "lightgray" | "lightgreen" | "lightgrey" | "lightpink"
    | "lightsalmon" | "lightseagreen" | "lightskyblue" | "lightslategray"
    | "lightslategrey" | "lightsteelblue" | "lightyellow" | "lime" | "limegreen" | "linen"
    | "magenta" | "maroon" | "mediumaquamarine" | "mediumblue" | "mediumorchid"
    | "mediumpurple" | "mediumseagreen" | "mediumslateblue" | "mediumspringgreen"
    | "mediumturquoise" | "mediumvioletred" | "midnightblue" | "mintcream" | "mistyrose"
    | "moccasin" | "navajowhite" | "navy" | "oldlace" | "olive" | "olivedrab" | "orange"
    | "orangered" | "orchid" | "palegoldenrod" | "palegreen" | "paleturquoise"
    | "palevioletred" | "papayawhip" | "peachpuff" | "peru" | "pink" | "plum"
    | "powderblue" | "purple" | "rebeccapurple" | "red" | "rosybrown" | "royalblue"
    | "saddlebrown" | "salmon" | "sandybrown" | "seagreen" | "seashell" | "sienna"
    | "silver" | "skyblue" | "slateblue" | "slategray" | "slategrey" | "snow"
    | "springgreen" | "steelblue" | "tan" | "teal" | "thistle" | "tomato" | "turquoise"
    | "violet" | "wheat" | "white" | "whitesmoke" | "yellow" | "yellowgreen";

export interface Point {
    x: number;
    y: number;
}

/** A measured text rect, in CSS px, already expressed in the frame that draws it. */
export interface Frame {
    x: number;
    y: number;
    width: number;
    height: number;
}

// Face metrics as spec constants, in em (Plus Jakarta Sans 400, the calibration face).
// Only the seats a gate or the component reads by name carry `export`; the rest are
// module-private, because an `export` nothing imports is not a surface, it is a claim.
const X_HEIGHT = 0.5444;
export const CAP_HEIGHT = 0.7515;
const DESCENDER = 0.2086;

/** The em box the half-leading derivation reads: 1em above the baseline, the glyph descent below. */
const EM_ASCENT = 1;

/** The strike seat: the geometric mean of the x-height's midpoint and its top. */
const STRIKE_SEAT = Math.SQRT1_2 * X_HEIGHT;

/** L2-RING — the exact superellipse factor through the padded box corner: 2/k³ = 1. */
const RING_K = Math.cbrt(2);
const CREEP_MAX = 0.055;
const WOBBLE_MAX = 0.022 + 0.014;
/**
 * The hand's outer envelope for the ring, in em: the declared vertical run 2b carried
 * out by the largest radial creep and the largest wobble crest it admits.
 */
export const RING_ENVELOPE = RING_K * (CAP_HEIGHT + 0.16) * (1 + CREEP_MAX) * (1 + WOBBLE_MAX);

const round = (n: number): number => Math.round(n * 1000) / 1000;
const rad = (deg: number): number => (deg * Math.PI) / 180;

function rng(seed: number) {
    const next = mulberry32(seed >>> 0);
    return {
        next,
        span: (lo: number, hi: number) => lo + next() * (hi - lo),
        sign: (bias = 0.5) => (next() < bias ? 1 : -1),
    };
}

/** L1 — the clampless allometric nib. `weight` is a dimensionless multiple. */
export function nib(weight: number, fs: number): number {
    return weight * 0.2 * Math.pow(fs, 0.75);
}

/** L3 — floorless, ceilingless pace over the path length of ONE line rect. */
export function markDuration(length: number): number {
    return 140 + 0.55 * length;
}

/**
 * The minimum-jerk draw profile as a CSS `linear()` easing.
 *
 * Every stop is emitted the same way — the PROFILE'S OWN VALUE at its own input — so
 * `easing(0) = 0` and `easing(1) = 1` hold by construction: `10t³ − 15t⁴ + 6t⁵` is
 * exactly 0 and exactly 1 at those ends. There is no endpoint special case, because an
 * endpoint special case is a second expression for a quantity the loop already has,
 * and the two can disagree. (They did: the branch it replaces emitted the loop INDEX,
 * so `easing(1)` was `samples` and a draw animating `stroke-dashoffset` to 0 with
 * `fill: both` came to rest at −23 dash periods — a mark inside its own gap.)
 */
export function minJerk(samples = 24): string {
    const stops: string[] = [];
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const v = t * t * t * (10 + t * (-15 + 6 * t));
        stops.push(`${round(v)} ${round(t * 100)}%`);
    }
    return `linear(${stops.join(", ")})`;
}

/** The alphabetic baseline inside a line rect, from the em box and its half-leading. */
function baselineOf(rect: Frame, fs: number): number {
    const content = (EM_ASCENT + DESCENDER) * fs;
    const halfLeading = Math.max(0, (rect.height - content) / 2);
    return rect.y + halfLeading + EM_ASCENT * fs;
}

export interface LineOpts {
    fs: number;
    seed: number;
    kind: "underline" | "strike";
}

/**
 * L2 — the centreline. `d(u) = S·[4u(1−u) + B·4u(1−u)(1−2u)]` with |B| ≤ 0.4: both
 * modes vanish at the endpoints and `d′` is a quadratic, so the commit carries at most
 * two extrema in closed form for every seed. The lift-off hook is monotone in t over
 * the last 6% and belongs to the release, never to the calm reading. Tilt is a shear,
 * not a rotation, so the per-end reach stays exactly what the run-out declares.
 */
export function handLine(rect: Frame, o: LineOpts): Point[] {
    const g = rng(o.seed * 0x2545 + 17);
    const L = rect.width;
    const base = baselineOf(rect, o.fs);
    const seat = o.kind === "strike" ? base - STRIKE_SEAT * o.fs : base + 0.1 * o.fs;

    const lead = g.span(0.005, 0.02);
    const exit = Math.max(g.span(0.012, 0.035), lead + 0.004);
    const sag = g.sign(0.7) * L * g.span(0.006, 0.014);
    const bow = g.span(-0.4, 0.4);
    const shear = Math.tan(rad(g.span(-1.2, 1.2)));
    const hook = g.sign() * 0.55 * nib(1, o.fs);

    const span = L * (1 + lead + exit);
    const x0 = rect.x - lead * L;
    const n = Math.max(28, Math.round(span / 5));

    const out: Point[] = [];
    for (let i = 0; i <= n; i++) {
        const u = i / n;
        const x = x0 + u * span;
        const q = 4 * u * (1 - u);
        let y = seat + sag * (q + bow * q * (1 - 2 * u)) + shear * (x - x0 - span / 2);
        if (u > 0.94) {
            const t = (u - 0.94) / 0.06;
            y += hook * t * t;
        }
        out.push({ x, y });
    }
    return out;
}

/** The ring's semi-axes: the exact curve through the padded box corner on BOTH axes. */
export function ringAxes(rect: Frame, fs: number): { a: number; b: number } {
    return {
        a: RING_K * (rect.width / 2 + 0.06 * fs),
        b: RING_K * ((CAP_HEIGHT * fs) / 2 + 0.08 * fs),
    };
}

/** The horizontal overshoot a ring reserves with `padding-inline` on its wrapper. */
export function ringReserve(rect: Frame, fs: number): number {
    return ringAxes(rect, fs).a - rect.width / 2;
}

/** L2-RING — an n=3 superellipse, overswept so the tail closes outside the head. */
export function handRing(rect: Frame, o: { fs: number; seed: number }): Point[] {
    const g = rng(o.seed * 0x9e37 + 101);
    const { a, b } = ringAxes(rect, o.fs);
    const cx = rect.x + rect.width / 2;
    const cy = baselineOf(rect, o.fs) - (CAP_HEIGHT * o.fs) / 2;

    const start = rad(g.span(118, 142));
    const sweep = rad(g.span(384, 402));
    const creep = g.span(0.025, CREEP_MAX);
    const p1 = g.span(0, Math.PI * 2);
    const p2 = g.span(0, Math.PI * 2);

    const n = 96;
    const out: Point[] = [];
    for (let i = 0; i <= n; i++) {
        const t = i / n;
        const th = start + t * sweep;
        const k =
            (1 + creep * t) *
            (1 + 0.022 * Math.sin(th + p1) + 0.014 * Math.sin(2 * th + p2));
        const c = Math.cos(th);
        const s = Math.sin(th);
        out.push({
            x: cx + k * a * Math.sign(c) * Math.pow(Math.abs(c), 2 / 3),
            y: cy + k * b * Math.sign(s) * Math.pow(Math.abs(s), 2 / 3),
        });
    }
    return out;
}

/** The ribbon's width profile: a short entry taper, a full body, a longer release. */
function profile(u: number): number {
    const ease = (t: number) => t * t * (3 - 2 * t);
    if (u < 0.05) return 0.3 + 0.7 * ease(u / 0.05);
    if (u > 0.92) return 0.25 + 0.75 * ease((1 - u) / 0.08);
    return 1;
}

function tangent(p: Point[], i: number): Point {
    const a = p[Math.max(0, i - 1)];
    const b = p[Math.min(p.length - 1, i + 1)];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const m = Math.hypot(dx, dy) || 1;
    return { x: dx / m, y: dy / m };
}

/** `M x y L x y …` over an open polyline. */
export function serialize(points: Point[]): string {
    if (points.length === 0) return "";
    return points
        .map((p, i) => `${i === 0 ? "M" : "L"}${round(p.x)} ${round(p.y)}`)
        .join(" ");
}

/**
 * The pen, over an arbitrary polyline: the ribbon is the outline of a stroke of
 * maximum width `w`, emitted left side forward then right side back, so the minor axis
 * at any sample is the nib the eye reads there.
 */
export function strokeRibbon(points: Point[], w: number): string {
    if (points.length < 2) return "";
    const cum = [0];
    for (let i = 1; i < points.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y));
    }
    const total = cum[cum.length - 1] || 1;
    const left: Point[] = [];
    const right: Point[] = [];
    for (let i = 0; i < points.length; i++) {
        const half = (w * profile(cum[i] / total)) / 2;
        const t = tangent(points, i);
        const nx = -t.y * half;
        const ny = t.x * half;
        left.push({ x: points[i].x + nx, y: points[i].y + ny });
        right.push({ x: points[i].x - nx, y: points[i].y - ny });
    }
    return `${serialize(left.concat(right.reverse()))} Z`;
}

/** A closed polygon — a fill and not a stroke. */
export function fillPolygon(points: Point[]): string {
    return points.length ? `${serialize(points)} Z` : "";
}

/** The default seed: the marked text, salted by the mark's position among its siblings. */
export function markSeed(text: string, instanceIndex: number): number {
    return (hashString(text) ^ (instanceIndex * 0x9e3779b1)) >>> 0;
}

// ── THE RULE AND THE BAND (provisional, the third proposal) ─────────────────────────
//
// The underline and the highlight hold still and respond to nothing, like a rule in a
// book. Their geometry is read off the TYPE as it is set — the host's own font, measured
// on a canvas — and never off a calibration face, so the mark sits the same distance
// under Plex, Jakarta, a serif or a fallback.

/** The rule's top edge, below the measured baseline, in em. */
export const RULE_DROP = 0.14;
/** The band's top, above the baseline, and its bottom, below it, in em. */
export const BAND_RISE = 0.3;
export const BAND_FALL = 0.12;
/** The band's shoulder past the phrase's two outer ends, in em. */
export const BAND_SHOULDER = 0.08;

/** The measured face, in px at the font's own size. */
export interface FaceMetrics {
    ascent: number;
    descent: number;
}

/** One grapheme of the marked text, at its own DOM position, in frame px. */
export interface Glyph {
    text: string;
    /** The grapheme's left edge, in frame px. */
    x: number;
}

let pad: CanvasRenderingContext2D | null | undefined;

/** One shared 2D context, or null where there is no working canvas (SSR, a DOM shim). */
function canvas(): CanvasRenderingContext2D | null {
    if (pad !== undefined) return pad;
    try {
        const el = typeof document === "undefined" ? null : document.createElement("canvas");
        const ctx = (el?.getContext("2d", { willReadFrequently: true }) ?? null) as CanvasRenderingContext2D | null;
        // A DOM shim may hand back a context object with nothing behind it.
        pad = typeof ctx?.measureText === "function" && typeof ctx.getImageData === "function" ? ctx : null;
    } catch {
        pad = null;
    }
    return pad;
}

/**
 * The font box of a CSS `font` shorthand, read the way the engine lays the line out:
 * `fontBoundingBoxAscent` / `fontBoundingBoxDescent` of the face the canvas resolves.
 * Null where there is no canvas or the engine reports no font box.
 */
export function faceMetrics(font: string): FaceMetrics | null {
    const ctx = canvas();
    if (!ctx) return null;
    ctx.font = font;
    const m = ctx.measureText("");
    const ascent = m.fontBoundingBoxAscent;
    const descent = m.fontBoundingBoxDescent;
    if (!Number.isFinite(ascent) || !Number.isFinite(descent) || ascent + descent <= 0) return null;
    return { ascent, descent };
}

/**
 * The alphabetic baseline of a line rect. A text rect IS the font box (ascent plus
 * descent) centred in its line, so the baseline is the rect's top, plus whatever the rect
 * holds beyond the box split evenly, plus the ascent. With no measured face the box is
 * taken as the rect itself, split 4 : 1 — a neutral reading for an environment that
 * paints nothing.
 */
export function measuredBaseline(rect: Frame, face: FaceMetrics | null): number {
    if (!face) return rect.y + rect.height * 0.8;
    return rect.y + (rect.height - (face.ascent + face.descent)) / 2 + face.ascent;
}

/**
 * The rule's thickness: clamp(2px, 0.08em, 5px), floored to whole device pixels so the
 * rule is a solid run of pixel rows at every resolution and never a soft half row.
 */
export function ruleThickness(fs: number, dpr = 1): number {
    const t = Math.min(5, Math.max(2, 0.08 * fs));
    const d = dpr > 0 ? dpr : 1;
    return Math.max(2, Math.floor(t * d + 1e-6) / d);
}

/**
 * The descender gaps under one line fragment, in frame px: [left, right] runs where a
 * glyph's ink enters the rule's band. The fragment's graphemes are drawn at their DOM x
 * positions on the canvas, in the host's font, and the band [top − c, top + t + c] is
 * scanned column by column at device resolution; an inked column is cut and widened by
 * `c` each side, so the rule stops short of the ink by at least `c`. No canvas means no
 * gaps — an unbroken rule.
 */
export function ruleGaps(
    glyphs: Glyph[],
    o: { font: string; frag: Frame; baseline: number; top: number; t: number; c: number; dpr?: number },
): Array<[number, number]> {
    const ctx = canvas();
    if (!ctx || glyphs.length === 0) return [];
    const dpr = o.dpr && o.dpr > 0 ? o.dpr : 1;
    const lo = o.top - o.c;
    const hi = o.top + o.t + o.c;
    const margin = Math.ceil(o.c + 2);
    const w = Math.max(1, Math.ceil((o.frag.width + 2 * margin) * dpr));
    const h = Math.max(1, Math.ceil((hi - lo) * dpr));
    const el = ctx.canvas;
    if (el.width < w) el.width = w;
    if (el.height < h) el.height = h;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, el.width, el.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = o.font;
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#000";
    const ox = o.frag.x - margin;
    for (const g of glyphs) ctx.fillText(g.text, g.x - ox, o.baseline - lo);
    const data = ctx.getImageData(0, 0, w, h).data;
    const gaps: Array<[number, number]> = [];
    let run = -1;
    for (let col = 0; col <= w; col++) {
        let inked = false;
        if (col < w) {
            for (let row = 0; row < h && !inked; row++) inked = data[(row * w + col) * 4 + 3] > 24;
        }
        if (inked && run < 0) run = col;
        if (!inked && run >= 0) {
            gaps.push([ox + run / dpr - o.c, ox + col / dpr + o.c]);
            run = -1;
        }
    }
    return gaps;
}

/**
 * The rule under one line fragment: square-ended rectangles from `rect.x` to
 * `rect.x + rect.width` exactly, top at `top`, `t` thick, with the gaps cut out and any
 * piece shorter than 2t dropped. One `M…Z` subpath per piece.
 */
export function ruleMark(rect: Frame, top: number, t: number, gaps: Array<[number, number]> = []): string {
    const x0 = rect.x;
    const x1 = rect.x + rect.width;
    const cuts = gaps
        .map(([a, b]) => [Math.max(x0, a), Math.min(x1, b)] as [number, number])
        .filter(([a, b]) => b > a)
        .sort((p, q) => p[0] - q[0]);
    const pieces: Array<[number, number]> = [];
    let from = x0;
    for (const [a, b] of cuts) {
        if (a > from) pieces.push([from, a]);
        from = Math.max(from, b);
    }
    if (x1 > from) pieces.push([from, x1]);
    return pieces
        .filter(([a, b]) => b - a >= 2 * t)
        .map(([a, b]) => rectPath(a, top, b, top + t))
        .join(" ");
}

/**
 * The band behind one line fragment: a flat rectangle from `baseline − 0.30em` to
 * `baseline + 0.12em`, carried 0.08em past the phrase at its outer ends only — the first
 * fragment's left, the last fragment's right — so a wrap never shows a shoulder mid-phrase.
 */
export function bandMark(
    rect: Frame,
    baseline: number,
    fs: number,
    ends: { first: boolean; last: boolean },
): string {
    const s = BAND_SHOULDER * fs;
    const x0 = rect.x - (ends.first ? s : 0);
    const x1 = rect.x + rect.width + (ends.last ? s : 0);
    return rectPath(x0, baseline - BAND_RISE * fs, x1, baseline + BAND_FALL * fs);
}

function rectPath(x0: number, y0: number, x1: number, y1: number): string {
    const [l, r, t, b] = [round(x0), round(x1), round(y0), round(y1)];
    return `M${l} ${t} L${r} ${t} L${r} ${b} L${l} ${b} Z`;
}
