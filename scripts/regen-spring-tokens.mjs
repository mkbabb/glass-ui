#!/usr/bin/env node
// Regenerate the `--spring-*` CSS tokens in `src/styles/tokens/scheme-spring.css` from the
// (response, ζ) table: each curve is the closest single `cubic-bezier()` to the row's closed
// form over the row's own settle clock, and the clock is written beside it.
//
// Before this script landed (AL.W9-γ), the tokens were hand-precomputed — there
// was no in-repo source of truth tying ζ to the snappy stop list. Now the
// (response, dampingFraction) pairs in `springPresets.ts` are the source of truth
// and the curves are derived: edit the PRESETS table, re-run
// `node scripts/regen-spring-tokens.mjs`, commit. (BC.W-SPRING-EASE eased `snappy`
// + `bouncy` and minted the `press` row off that ONE table — the count is the
// table's length, never hardcoded.)
//
// The script is idempotent — it locates the EASING block in scheme-spring.css by
// the spring-block marker comments and rewrites every `--spring-*` line
// in place. All other tokens are untouched.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
// The (response, ζ) pairs are single-sourced in `springPresets.ts`. CSS token
// generation and Glass composables read the same semantic rows; engine callables
// remain direct keyframes.js imports. Node imports the pure `.ts` data directly.
import { SPRING_PRESETS } from "../src/composables/motion/spring/springPresets.ts";
import { springBandSettleSeconds } from "../src/composables/motion/spring/springProjection.ts";

// Resolved from the module's own path as a STRING (the profile-bundle.mjs idiom):
// `fileURLToPath` on a URL OBJECT reads the ambient `URL` constructor, which is the
// DOM one under the jsdom test environment — so the mirror gate could not import this
// module at all. The string form is runtime-invariant.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// AY.W-CSS1 — tokens.css was carved into thin @import root + tokens/* partials;
// BD.W-CUT then carved scheme-motion.css's §2 EASING block (the spring
// curves + per-spring duration clocks + goo-flow curves + bezier cores/aliases)
// into the adjacent tokens/scheme-spring.css partial to hold the 500-line bound.
// The §2 EASING marker block + every `--spring-*` line moved there verbatim, so
// the regen WRITE and the sync gate READ both now target scheme-spring.css.
export const tokensPath = resolve(root, "src/styles/tokens/scheme-spring.css");

/** The shared (response, ζ) table — re-exported so the sync gate keeps its import. */
export const PRESETS = SPRING_PRESETS;

// ── The curve ───────────────────────────────────────────────────────────────────────
// Each `--spring-<name>` is one `cubic-bezier()`, the form WebKit's compositor takes in every
// Safari glass supports (a `linear()` reaches it only from Safari 27.3, and never in an iOS 26
// web view). The curve is fitted to the row's closed form over the row's own settle clock
// (`--spring-<name>-settle`, the time the job is seen to take, LAW 0b), and it:
//   · leaves rest at no speed (y1 = 0, x1 > 0), as a spring from rest does;
//   · never passes its target, unless the row's own first peak is visible (LAW 0: the peak
//     is outside the row's band), and then by no more than that peak;
//   · lands on its target exactly, so it ends with no step at any clock.
// The fit minimises the largest distance from the closed form (Nelder-Mead from fixed starts
// over 201 points, so the result is the same on every run), rounded to three places, and
// reports that distance over 401.
// A single cubic stays within a few percent of a spring only over the time the spring is
// seen to move (1 to 4 % over the band settle); over the 0.1 % settle a sampled curve needs,
// the same fit misses by 6 to 12 %. So the clock is the band settle, and the curve and its
// clock come from one row.

/** The row's closed form from rest toward 1, `t` seconds in (keyframes.js's kernel). */
export function springPosition(preset, t) {
    const omega = (2 * Math.PI) / preset.response;
    const zeta = preset.dampingFraction;
    if (zeta < 1) {
        const omegaD = omega * Math.sqrt(1 - zeta * zeta);
        const decay = Math.exp(-zeta * omega * t);
        return 1 - decay * (Math.cos(omegaD * t) + ((zeta * omega) / omegaD) * Math.sin(omegaD * t));
    }
    return 1 - Math.exp(-omega * t) * (1 + omega * t);
}

/** The row's first peak above 1 as a share of the travel (0 at and past critical damping). */
export function closedFormPeak(preset) {
    const zeta = preset.dampingFraction;
    return zeta < 1 ? Math.exp((-zeta * Math.PI) / Math.sqrt(1 - zeta * zeta)) : 0;
}

const cubic = (p1, p2, s) => 3 * (1 - s) * (1 - s) * s * p1 + 3 * (1 - s) * s * s * p2 + s * s * s;

/** A `cubic-bezier(x1, y1, x2, y2)` at progress `u` (x1 and x2 in [0, 1], so x is monotone):
 *  Newton's method on x(s) = u, with bisection where the slope is too flat to trust. */
export function bezierAt([x1, y1, x2, y2], u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    let s = u;
    for (let i = 0; i < 8; i++) {
        const miss = cubic(x1, x2, s) - u;
        if (Math.abs(miss) < 1e-12) return cubic(y1, y2, s);
        const slope = 3 * (1 - s) * (1 - s) * x1 + 6 * (1 - s) * s * (x2 - x1) + 3 * s * s * (1 - x2);
        if (Math.abs(slope) < 1e-6) break;
        s -= miss / slope;
        if (s <= 0 || s >= 1) break;
    }
    let lo = 0;
    let hi = 1;
    s = u;
    for (let i = 0; i < 48; i++) {
        if (cubic(x1, x2, s) < u) lo = s;
        else hi = s;
        s = (lo + hi) / 2;
    }
    return cubic(y1, y2, s);
}

/** The highest value a curve with y1 = 0 reaches: 1 unless y2 > 1, then its one maximum. */
export function bezierPeak([, , , y2]) {
    if (y2 <= 1) return 1;
    const s = (2 * y2) / (3 * y2 - 1);
    return 3 * (1 - s) * s * s * y2 + s * s * s;
}

const FIT_GRID = Array.from({ length: 401 }, (_, i) => i / 400);
/** The search runs on every second point; the distance it reports is read on all 401. */
const SEARCH_GRID = FIT_GRID.filter((_, i) => i % 2 === 0);
const FIT_STARTS = [
    [0.2, 0.2, 1],
    [0.15, 0.05, 1],
    [0.25, 0.25, 0.8],
    [0.3, 0.1, 1.1],
    [0.1, 0.3, 1],
];

function nelderMead(cost, start, iterations) {
    let simplex = [start, ...start.map((_, i) => start.map((v, j) => (i === j ? v + 0.06 : v)))].map(
        (p) => ({ p, c: cost(p) }),
    );
    const n = start.length;
    for (let it = 0; it < iterations; it++) {
        simplex.sort((a, b) => a.c - b.c);
        const centre = Array(n).fill(0);
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) centre[j] += simplex[i].p[j] / n;
        const worst = simplex[n];
        const at = (k) => centre.map((v, j) => v + k * (worst.p[j] - v));
        const r = at(-1);
        const rc = cost(r);
        if (rc < simplex[0].c) {
            const e = at(-2);
            const ec = cost(e);
            simplex[n] = ec < rc ? { p: e, c: ec } : { p: r, c: rc };
        } else if (rc < simplex[n - 1].c) {
            simplex[n] = { p: r, c: rc };
        } else {
            const k = at(0.5);
            const kc = cost(k);
            if (kc < worst.c) simplex[n] = { p: k, c: kc };
            else {
                const best = simplex[0].p;
                simplex = simplex.map((v, i) => {
                    if (i === 0) return v;
                    const p = v.p.map((x, j) => best[j] + 0.5 * (x - best[j]));
                    return { p, c: cost(p) };
                });
            }
        }
    }
    simplex.sort((a, b) => a.c - b.c);
    return simplex[0];
}

const curves = new Map();

/**
 * The row's curve: its `cubic-bezier()` control points, the clock it plays on, its largest
 * distance from the closed form over that clock, the highest value it reaches, the closed
 * form's own peak, and the time the curve comes within 1 % of its end and stays there
 * (rounded up to 10 ms), which is the row's arrival clock.
 */
export function springCurve(preset) {
    const key = `${preset.response}|${preset.dampingFraction}|${preset.settleBand}`;
    const known = curves.get(key);
    if (known) return known;
    const settleSeconds = springBandSettleSeconds(preset);
    const peakShare = closedFormPeak(preset);
    const cap = peakShare > preset.settleBand ? 1 + peakShare : 1;
    const distanceOver = (grid) => {
        const target = grid.map((u) => springPosition(preset, u * settleSeconds));
        return (curve) =>
            grid.reduce((most, u, i) => Math.max(most, Math.abs(target[i] - bezierAt(curve, u))), 0);
    };
    const distance = distanceOver(FIT_GRID);
    const searchDistance = distanceOver(SEARCH_GRID);
    const toCurve = ([x1, x2, y2]) => [
        Math.min(1, Math.max(0.01, x1)),
        0,
        Math.min(1, Math.max(0, x2)),
        cap === 1 ? Math.min(1, y2) : y2,
    ];
    const cost = (p) => {
        const curve = toCurve(p);
        const over = bezierPeak(curve) - cap;
        return searchDistance(curve) + (over > 0 ? 10 * over : 0);
    };
    let best = null;
    for (const start of FIT_STARTS) {
        const found = nelderMead(cost, start, 900);
        if (!best || found.c < best.c) best = found;
    }
    const bezier = toCurve(best.p).map((v) => Number(v.toFixed(3)));
    // Rounding may lift a capped peak past its cap by a thousandth: lower y2 until it holds.
    while (bezierPeak(bezier) > cap + 1e-12) bezier[3] = Number((bezier[3] - 0.001).toFixed(3));
    let lastOut = 0;
    for (let i = 0; i <= 1000; i++) if (Math.abs(1 - bezierAt(bezier, i / 1000)) >= 0.01) lastOut = i / 1000;
    const curve = {
        bezier,
        css: `cubic-bezier(${bezier.join(", ")})`,
        settleSeconds,
        distanceFromClosedForm: distance(bezier),
        peak: bezierPeak(bezier),
        closedFormPeak: 1 + peakShare,
        arrivalSeconds: Math.ceil(lastOut * settleSeconds * 100 - 1e-9) / 100,
    };
    curves.set(key, curve);
    return curve;
}

export function generateBlock() {
    return PRESETS.map((preset) => `    --spring-${preset.name}: ${springCurve(preset).css};`).join("\n");
}

// The header MIRROR block. Every figure is DERIVED: `response`/`dampingFraction` read from
// the row, `settle` is the clock the curve plays on (the row's band settle), `arrival` the
// time the curve comes within 1 % of its end, `overshoot` the most the shipped curve passes
// its target by, and `from its closed form` the curve's largest distance from the row's
// closed form over its clock. The register text is the row's own `comment` (the ONE string
// the doc-table derives from).
export function mirrorRow(preset) {
    const curve = springCurve(preset);
    return {
        name: preset.name,
        response: preset.response,
        dampingFraction: preset.dampingFraction,
        settleSeconds: curve.settleSeconds,
        arrivalSeconds: curve.arrivalSeconds,
        overshootPercent: (curve.peak - 1) * 100,
        distancePercent: curve.distanceFromClosedForm * 100,
    };
}

export function generateMirrorBlock() {
    const rows = PRESETS.map(mirrorRow);
    // Column width follows the longest name in the table — a padding literal would be
    // one more thing to forget when a row is minted.
    const width = Math.max(...rows.map((row) => row.name.length));
    return rows
        .map((row, index) => {
            const label = `${row.name}:`.padEnd(width + 1);
            const pair = `(${row.response.toFixed(2)}s, ζ=${row.dampingFraction.toFixed(2)}, settle ${row.settleSeconds.toFixed(2)}s, arrival ${row.arrivalSeconds.toFixed(2)}s, overshoot +${row.overshootPercent.toFixed(1)}%, from its closed form ${row.distancePercent.toFixed(1)}%)`;
            return `         ${label} ${pair} — ${PRESETS[index].comment}`;
        })
        .join("\n");
}

// ── The per-spring clock ────────────────────────────────────────────────────────────
//
// A `--spring-<name>` curve is normalized to 0..1 and carries no length, so a consumer that
// pairs it with a generic `--duration-*` clock re-times every spring to one wall clock. Each
// row's `--spring-<name>-settle` is the clock its curve was fitted over: the row's band
// settle, the time the step response takes to come within its own `settleBand` and stay
// there (ticked on the solver, not the analytic envelope, which underestimates
// near-critical damping), rounded to 10 ms. A cubic-bezier lands on 1 by itself, so the
// clock needs no stretch past the band to hide a last step.
//
// The public `--spring-<name>-duration` is a generated reader that scales `-settle` by the
// global `--motion-tempo` axis, so every consumer inherits tempo with no edit. At the
// identity tempo the reader resolves `settle * 1`.
export function generateDurationBlock() {
    const settleLines = PRESETS.map(
        (preset) => `    --spring-${preset.name}-settle: ${springCurve(preset).settleSeconds}s;`,
    );
    const readerLines = PRESETS.map(
        (preset) =>
            `    --spring-${preset.name}-duration: calc(var(--spring-${preset.name}-settle) * var(--motion-tempo));`,
    );
    return [...settleLines, ...readerLines].join("\n");
}

// The per-spring EXIT clock, generated beside the entry one.
//
// An exit is 0.6 × the ENTRY of the same job: the departure is the same motion read
// backwards and hurried, so it is a RATIO of the row's own band settle, never a shared
// literal. The clamp keeps the ratio perceptible at both ends of the table; `--motion-tempo`
// scales the whole clock OUTSIDE the clamp, exactly as the `-duration` reader does, so the
// ratio survives every tempo. The exit CURVE is never a spring (an exit must not overshoot
// past gone) — that stays the bezier its register names. It is written over `-settle` with
// its factor (0.6 × band ÷ clock), so a page that re-declares a row's `-settle` (the
// reduced-motion arm sets it to 0s) still shortens that row's exit, to the clamp's floor.
export function exitFactor(preset) {
    const factor = (0.6 * springBandSettleSeconds(preset)) / springCurve(preset).settleSeconds;
    return Number(factor.toFixed(4));
}
export function generateExitDurationBlock() {
    return PRESETS.map(
        (preset) =>
            `    --spring-${preset.name}-exit-duration: calc(clamp(0.12s, var(--spring-${preset.name}-settle) * ${exitFactor(preset)}, 0.25s) * var(--motion-tempo));`,
    ).join("\n");
}

// The per-spring ARRIVAL clock, generated beside the exit one. A page that gates work on a
// motion's end (a route that mounts its content once its arrival has played) waits for the
// time the curve comes within 1 % of its end, not for the curve's whole clock. Like the exit
// clock it is written over `-settle` with its ratio (arrival ÷ clock), so a page that
// re-declares a row's `-settle` moves it too, and `--motion-tempo` scales it.
export function arrivalFactor(preset) {
    const curve = springCurve(preset);
    return Number((curve.arrivalSeconds / curve.settleSeconds).toFixed(4));
}
export function generateArrivalDurationBlock() {
    return PRESETS.map(
        (preset) =>
            `    --spring-${preset.name}-arrival-duration: calc(var(--spring-${preset.name}-settle) * ${arrivalFactor(preset)} * var(--motion-tempo));`,
    ).join("\n");
}

// BG.W-LIQUID-WEIGHT-DEFAULT (F5.2) — the interactive-spatial transition DEFAULT.
//
// `--transition-liquid-spatial` is the curve the base interactive-atom recipes
// (`.interactive-item` / `.tap-squish` / the `btn-interactive` @utility) read on their
// SPATIAL (scale/translate/rotate) leg, so weight is a property of the transition
// VOCABULARY — not a per-site `--motion-weight` checklist. It is spring-DERIVED: an
// alias to the canon interactive scale register (the §6 motion canon's ONE
// button/interactive scale spring). GENERATING it HERE records the "which spring is
// the interactive-spatial default" mapping in the ONE motion-token source (drift-proof,
// the exemplar pattern) — a hand-edit to some off-register value is restored on re-run.
// The `.motion-calm` opt-out (scheme-motion.css) + the PRM carve re-alias it to the
// no-overshoot bezier; the EFFECTS legs keep their own `--ease-standard` (P1 split).
export const INTERACTIVE_SPATIAL_SPRING = "press";

// Its clock goes with it: `.motion-calm` swaps the curve for a bezier on the control clock,
// and the reduced block sets the clock to 0s, so the press moves nothing under reduce.
export function generateInteractiveSpatialBlock() {
    return (
        `    --transition-liquid-spatial: var(--spring-${INTERACTIVE_SPATIAL_SPRING});\n` +
        `    --transition-liquid-spatial-duration: var(--spring-${INTERACTIVE_SPATIAL_SPRING}-duration);`
    );
}

// ── Reduce Motion ───────────────────────────────────────────────────────────────────
// Under `prefers-reduced-motion: reduce` every row's clock is 0s, so a spatial leg that rides
// its row's own clock stops at its end state, and the interactive-spatial default's clock is
// 0s with it. An exit, written over `-settle`, keeps the clamp's floor, 0.12 s: an exit is a
// fade. The effect clocks are held at 150 ms in scheme-motion.css. This is the clock half of
// the reduced-motion rule; utilities/a11y-overrides.css holds the rest.
export function generateReducedBlock() {
    return [
        "        --transition-liquid-spatial: var(--ease-standard);",
        "        --transition-liquid-spatial-duration: 0s;",
        ...PRESETS.map((preset) => `        --spring-${preset.name}-settle: 0s;`),
    ].join("\n");
}

// The §-number was dropped from the CSS header when scheme-motion.css's easing block
// was carved into this partial (BD.W-CUT) and it does not come back: this partial IS
// the easing scheme, so a section ordinal borrowed from the file it left is exactly the
// kind of second authority the mirror gate exists to kill. The marker matches the
// header as it stands, and the regen-idempotence gate keeps the two from drifting again.
export const BLOCK_START_MARKER =
    "    /* ═══════════════════════════════════════════════\n       EASING — Spring curves as cubic-bezier()";
// The name alternation is DERIVED from the PRESETS table, never enumerated by hand: a
// hand list is a second roster that drifts the moment a row is minted or renamed — and
// the eight-to-six collapse renamed two rows and deleted four in one cut, which is
// four chances to forget one of three alternations. Derived, the gen WRITE and the
// sync gate READ cannot disagree with the table or with each other.
const NAME_ALTERNATION = PRESETS.map((preset) =>
    preset.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
).join("|");

export const SPRING_LINES_RE = new RegExp(
    `(    --spring-(?:${NAME_ALTERNATION}): cubic-bezier\\([^)]+\\);\\n?)+`,
    "m",
);
// BA.W-GLASS-CAL Unit 3 · BI.W-TEMPO — the per-spring DURATION block. A SEPARATE
// contiguous block (immediately after the curve block) so SPRING_LINES_RE
// keeps matching only the easing lines; this regex owns BOTH the raw `-settle` lines
// AND the `-duration: calc(…)` reader lines (the BI.W-TEMPO split). The value clause
// is `[^;\n]+` so it matches a flat `0.35s` (pre-split) OR a `calc(…)` reader (post-
// split) — the one-time conversion + idempotent re-runs both match.
export const SPRING_DURATION_LINES_RE = new RegExp(
    `(    --spring-(?:${NAME_ALTERNATION})-(?:settle|duration): [^;\\n]+;\\n?)+`,
    "m",
);
// BK #26 — the EXIT clock block. A SEPARATE contiguous group after the entry block:
// `-exit-duration` cannot be swallowed by SPRING_DURATION_LINES_RE (its alternation
// is anchored on `-settle:`/`-duration:` immediately after the row name), so the two
// anchors partition the emitted lines with no overlap and no ordering assumption
// beyond "each block is contiguous".
export const SPRING_EXIT_DURATION_LINES_RE = new RegExp(
    `(    --spring-(?:${NAME_ALTERNATION})-exit-duration: [^;\\n]+;\\n?)+`,
    "m",
);
// The ARRIVAL clock block, a contiguous group after the exit block, anchored the same way.
export const SPRING_ARRIVAL_DURATION_LINES_RE = new RegExp(
    `(    --spring-(?:${NAME_ALTERNATION})-arrival-duration: [^;\\n]+;\\n?)+`,
    "m",
);
// IOS27-MICRO W-1 (SPEC-SPINE-CONDUCTOR §9 row 2, CHARTER R-4) — the header MIRROR
// block. The prose table inside the EASING header restated each (response, ζ) pair
// by HAND, so it was a second authority: it carried a refuted `dock: (0.68s, ζ=0.64)`
// against a table reading (0.30, 0.82), and it never grew a `transient` row at all.
// The mirror is now GENERATED from the same PRESETS table as the curves — every number
// in it (response, ζ, settle, overshoot) is derived, and the register text is the row's
// own `comment`. Nothing in the emitted block may be typed by a human.
// The name→`(` gap is ` +` because the hand-written block it replaces padded its own
// columns by eye; a single-space pattern matched only the first four rows and would
// have rewritten those while orphaning the rest.
export const MIRROR_LINES_RE = /^( {9}[a-z][a-z-]*: +\([^)\n]*\)[^\n]*\n)+/m;
// BG.W-LIQUID-WEIGHT-DEFAULT (F5.2) — the ONE `--transition-liquid-spatial` line the
// gen WRITE + the drift-check READ both anchor on. It resolves to a `--spring-*`
// register (the interactive-spatial default is a spring alias — the gate asserts it is
// never a bare `--ease-*` bezier).
// The reduced block: the spatial default's pair and every row's zero clock, eight spaces in.
export const REDUCED_LINES_RE = new RegExp(
    `(        --transition-liquid-spatial: var\\(--ease-standard\\);\\n)` +
        `(        --transition-liquid-spatial-duration: [^;\\n]+;\\n)` +
        `(        --spring-(?:${NAME_ALTERNATION})-settle: 0s;\\n?)*`,
    "m",
);
export const INTERACTIVE_SPATIAL_LINE_RE = new RegExp(
    `    --transition-liquid-spatial: var\\(--spring-(?:${NAME_ALTERNATION})\\);\\n?` +
        `(?:    --transition-liquid-spatial-duration: var\\(--spring-(?:${NAME_ALTERNATION})-duration\\);\\n?)?`,
    "m",
);

// The regen as a PURE function of the file text, so the gate can assert the whole
// pipeline (marker guard + all four anchors + every generated block) is a fixed point
// on what is committed — without writing anything. Before this split the only way to
// exercise the guards was to run the script for real, so the marker drift below sat
// undetected: the §2 numbering was dropped from the CSS header while the marker string
// kept it, and EVERY regen since has thrown before reaching a single replacement.
export function regenerate(source) {
    if (!source.includes(BLOCK_START_MARKER)) {
        throw new Error(
            `Could not find EASING block header in ${tokensPath}. ` +
                `Did the marker comment change?`,
        );
    }
    if (!SPRING_LINES_RE.test(source)) {
        throw new Error(
            `Spring-token block matched nothing — the existing ` +
                `--spring-* lines may have moved out of the EASING block.`,
        );
    }
    if (!SPRING_DURATION_LINES_RE.test(source)) {
        throw new Error(
            `Spring-DURATION block matched nothing — the existing ` +
                `--spring-*-duration lines may have moved or are missing from the EASING block.`,
        );
    }
    if (!SPRING_EXIT_DURATION_LINES_RE.test(source)) {
        throw new Error(
            `Spring EXIT-duration block matched nothing — the existing ` +
                `--spring-*-exit-duration lines may have moved or are missing from the EASING block.`,
        );
    }
    if (!SPRING_ARRIVAL_DURATION_LINES_RE.test(source)) {
        throw new Error(
            `Spring ARRIVAL-duration block matched nothing — the existing ` +
                `--spring-*-arrival-duration lines may have moved or are missing from the EASING block.`,
        );
    }
    if (!MIRROR_LINES_RE.test(source)) {
        throw new Error(
            `Header MIRROR block matched nothing — the generated (response, ζ) ` +
                `mirror rows may have moved out of the EASING header.`,
        );
    }
    if (!REDUCED_LINES_RE.test(source)) {
        throw new Error(
            `Reduced block matched nothing — the reduced-motion :root of scheme-spring.css ` +
                `may have moved or lost its spatial default.`,
        );
    }
    if (!INTERACTIVE_SPATIAL_LINE_RE.test(source)) {
        throw new Error(
            `--transition-liquid-spatial line matched nothing — the interactive-spatial ` +
                `default (BG.W-LIQUID-WEIGHT-DEFAULT) may have moved or is missing from scheme-spring.css.`,
        );
    }

    const block = generateBlock() + "\n";
    const durationBlock = generateDurationBlock() + "\n";
    const exitDurationBlock = generateExitDurationBlock() + "\n";
    const arrivalDurationBlock = generateArrivalDurationBlock() + "\n";
    const mirrorBlock = generateMirrorBlock() + "\n";
    const interactiveSpatialBlock = generateInteractiveSpatialBlock() + "\n";
    const reducedBlock = generateReducedBlock() + "\n";
    // The replacements are idempotent when the PRESETS table is unchanged — a
    // no-op rewrite is correct (the regen is also a sync-verifier), so we do NOT
    // throw on `next === source`; the match-presence checks above are the guard.
    return source
        .replace(MIRROR_LINES_RE, mirrorBlock)
        .replace(SPRING_LINES_RE, block)
        .replace(SPRING_EXIT_DURATION_LINES_RE, exitDurationBlock)
        .replace(SPRING_ARRIVAL_DURATION_LINES_RE, arrivalDurationBlock)
        .replace(SPRING_DURATION_LINES_RE, durationBlock)
        .replace(INTERACTIVE_SPATIAL_LINE_RE, interactiveSpatialBlock)
        .replace(REDUCED_LINES_RE, reducedBlock);
}

export function main() {
    writeFileSync(tokensPath, regenerate(readFileSync(tokensPath, "utf8")));

    console.log(
        `regen-spring-tokens: rewrote ${PRESETS.length} --spring-* curves + ${PRESETS.length} --spring-*-settle clocks + ${PRESETS.length} tempo-scaled --spring-*-duration readers + ${PRESETS.length} --spring-*-exit-duration readers + ${PRESETS.length} --spring-*-arrival-duration readers + the --transition-liquid-spatial default in`,
        tokensPath,
    );
    for (const preset of PRESETS) {
        console.log(
            `  --spring-${preset.name}: ${springCurve(preset).css} over ${springCurve(preset).settleSeconds}s, arrival=${springCurve(preset).arrivalSeconds}s, ${(springCurve(preset).distanceFromClosedForm * 100).toFixed(2)}% from its closed form (${preset.comment})`,
        );
    }
}

// Run only when invoked directly (the sync gate imports `generateBlock` etc.).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main();
}
