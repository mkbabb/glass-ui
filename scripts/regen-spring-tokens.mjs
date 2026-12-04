#!/usr/bin/env node
// Regenerate the `--spring-*` CSS tokens in `src/styles/tokens/scheme-spring.css` from the
// SpringProgress solver published by `@mkbabb/keyframes.js`.
//
// Before this script landed (AL.W9-γ), the tokens were hand-precomputed — there
// was no in-repo source of truth tying ζ to the snappy stop list. Now the
// (response, dampingFraction) pairs in `springPresets.ts` are the source of truth
// and the `linear()` strings are derived: edit the PRESETS table, re-run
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
import {
    springArrivalSeconds,
    springBandSettleSeconds,
    springProjection,
    springSettleDurationSeconds,
} from "../src/composables/motion/spring/springProjection.ts";

// Resolved from the module's own path as a STRING (the profile-bundle.mjs idiom):
// `fileURLToPath` on a URL OBJECT reads the ambient `URL` constructor, which is the
// DOM one under the jsdom test environment — so the mirror gate could not import this
// module at all. The string form is runtime-invariant.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// AY.W-CSS1 — tokens.css was carved into thin @import root + tokens/* partials;
// BD.W-CUT then carved scheme-motion.css's §2 EASING block (the spring linear()
// curves + per-spring duration clocks + goo-flow curves + bezier cores/aliases)
// into the adjacent tokens/scheme-spring.css partial to hold the 500-line bound.
// The §2 EASING marker block + every `--spring-*` line moved there verbatim, so
// the regen WRITE and the sync gate READ both now target scheme-spring.css.
export const tokensPath = resolve(root, "src/styles/tokens/scheme-spring.css");

/** The shared (response, ζ) table — re-exported so the sync gate keeps its import. */
export const PRESETS = SPRING_PRESETS;

export function generateBlock() {
    const lines = PRESETS.map((preset) => {
        // BI.W-SPRING-PARITY (FAM-18/M1) — the linear() sample horizon MUST equal
        // the paired `--spring-<name>-duration` clock (the SAME settle seconds),
        // or the CSS `transition` replays a curve normalized over the wrong span.
        // [2026-11-28 · 11.1.2] ~~"the SAME 2%-settle seconds"~~ — a horizon at the
        // row's band left the last stop up to 2.7 % short of 1 (dock 0.97317 at
        // 97.959 %) and the curve stepped there; the horizon now runs until the
        // spring is within `EASING_SETTLE_BAND` (0.1 %).
        // Default `maxDuration` is `4 × response` while the duration token is the
        // row's own settle — a several-fold mismatch that front-loads
        // the whole trajectory into the first ~10–16% of the clock (the measured
        // ~5× CSS-vs-JS t90 compression). Passing the settle seconds here re-times
        // the curve so CSS_t90 == JS SpringProgress t90 (<1ms, all presets).
        const { stops } = springProjection(preset);
        return `    --spring-${preset.name}: ${stops};`;
    });
    return lines.join("\n");
}

// IOS27-MICRO W-1 — the header MIRROR block (SPEC-SPINE-CONDUCTOR §9 row 2).
//
// Every figure is DERIVED: `response`/`dampingFraction` read from the row, `settle`
// from the numeric solver over the row's own band (the time the job is seen to take,
// which the exit clock is a ratio of), `clock` from the curve's horizon (the `-settle`
// token), and `overshoot` from the
// projection PEAK — the maximum the emitted `linear()` curve actually reaches, so the
// documented overshoot is the shipped overshoot rather than a recollection of it.
// The register text is the row's own `comment` (the ONE string the doc-table derives
// from). The [0%,10%] fence stated in the header is checked against these same peaks by
// the mirror gate, not by reading the prose.
export function mirrorRow(preset) {
    const { settleSeconds, peak } = springProjection(preset);
    const overshootPercent = (peak - 1) * 100;
    return {
        name: preset.name,
        response: preset.response,
        dampingFraction: preset.dampingFraction,
        bandSettleSeconds: springBandSettleSeconds(preset),
        arrivalSeconds: springArrivalSeconds(preset),
        settleSeconds,
        overshootPercent,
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
            const pair = `(${row.response.toFixed(2)}s, ζ=${row.dampingFraction.toFixed(2)}, settle ${row.bandSettleSeconds.toFixed(2)}s, arrival ${row.arrivalSeconds.toFixed(2)}s, clock ${row.settleSeconds.toFixed(2)}s, overshoot +${row.overshootPercent.toFixed(1)}%)`;
            return `         ${label} ${pair} — ${PRESETS[index].comment}`;
        })
        .join("\n");
}

// BA.W-GLASS-CAL Unit 3 — the per-spring DURATION clock.
//
// The `--spring-<name>` `linear()` curve is NORMALIZED to 0..1 and discards the
// spring's settle time, so every CSS consumer that pairs it with a generic
// `--duration-*` clock (0.2/0.3/0.45s) re-times EVERY spring to the same wall
// clock regardless of which spring — snappy (response 0.35s) and smooth (0.5s)
// both ran 300ms, so the crisp snappy register dragged a dead sub-pixel tail
// while the JS `SpringProgress` path (settles by physics) felt right (the R10-2
// read). `--spring-<name>-duration` re-derives the spring's OWN settle UNDER each
// register, GENERATED from the (response, ζ) pair alone — never a hand value.
//
// The metric is the 2%-band SETTLING TIME — the moment the residual travel decays
// below 2% of unit span and STAYS there (the sub-pixel "dead tail" horizon the spec
// names). BI.W-SPRING-PARITY (FAM-18/M1, RV-c rider) — this is the TRUE NUMERIC
// settle (tick the SpringProgress step response until |1−x| last exits ±2%), NOT the
// analytic underdamped-envelope approximation `-ln(0.02)/(ζ·ωₙ)`. Two reasons the
// numeric metric is load-bearing now:
//   1. It is the horizon `generateBlock()` feeds `springLinearStops` as `maxDuration`,
//      so the linear() curve and this clock share ONE span — the parity fix.
//   2. The analytic envelope formula UNDERESTIMATES near-critical/critical ζ (gentle
//      ζ=1.0 carries the (1+ωₙt)e^(−ωₙt) polynomial tail the pure exponential misses):
//      analytic gentle 0.51s vs numeric 0.76s. Sampling the linear() over the short
//      analytic span left gentle's penultimate stop at 0.895 → a visible 10.5% endpoint
//      snap; the numeric span lands it at ~0.978 (sub-perceptual, inside the 2% band).
// Rounded to the nearest 10ms (sub-perceptual, token-clean).
// BI.W-TEMPO — the `-settle`/reader SPLIT (M11). The raw analytic 2%-settle is
// emitted under the RENAMED INTERNAL token `--spring-<name>-settle`; the PUBLIC name
// `--spring-<name>-duration` is preserved as a generated READER that co-scales it by
// the global `--motion-tempo` axis: `duration: calc(var(--<name>-settle) *
// var(--motion-tempo))`. So all ~30 consumer sites + the `--tab-indicator-duration` /
// `--dock-motion-resize` aliases inherit tempo with ZERO edits (the G4 round-trip —
// NOT a clean-break rename; the public name stays the reader, `-settle` is internal).
// At the `--motion-tempo: 1` identity default the reader resolves `settle * 1`,
// byte-identical to the prior flat `-duration` value (the no-op-at-rest floor).
// [2026-11-28 · 11.1.2] ~~"The metric is the 2%-band SETTLING TIME"~~ — `-settle` is
// the curve's horizon: the time the spring takes to come within `EASING_SETTLE_BAND`
// (0.1 %), stretched so the curve's last sample lands inside it
// (`springSettleDurationSeconds`). Over the band settle the curve ended up to 2.7 %
// short of 1 and stepped there. The row's band settle still names when the job is seen
// to end; the exit clock below is its ratio.
export function generateDurationBlock() {
    const settleLines = PRESETS.map(
        (preset) => `    --spring-${preset.name}-settle: ${springSettleDurationSeconds(preset)}s;`,
    );
    const readerLines = PRESETS.map(
        (preset) =>
            `    --spring-${preset.name}-duration: calc(var(--spring-${preset.name}-settle) * var(--motion-tempo));`,
    );
    return [...settleLines, ...readerLines].join("\n");
}

// BK #26 W-SPRING-RETUNE — the per-spring EXIT clock, generated beside the entry one.
//
// An exit is 0.6 × the ENTRY of the same job: the departure is the same motion read
// backwards and hurried, so it is a RATIO of the row's own settle, never a shared
// literal. One flat `0.15s` served every overlay before this — a second authority in
// seconds, wrong in both directions (it dragged a press and clipped a deploy).
// The clamp keeps the ratio perceptible at both ends of the table; `--motion-tempo`
// scales the whole clock OUTSIDE the clamp, exactly as the `-duration` reader does,
// so the 0.6 entry:exit ratio survives every tempo. The exit CURVE is never a spring
// (an exit must not overshoot past gone) — that stays the bezier its register names.
// The ratio is of the row's band settle, the time the job is seen to take; the bezier
// exit has no spring tail to wait for. It is written over `-settle` (the curve's 0.1 %
// horizon), with the factor 0.6 × band ÷ horizon, so a page that re-declares a row's
// `-settle` (a reduced-motion arm that sets it to 0s) still shortens that row's exit.
// [2026-11-28 · 11.1.2] ~~`var(--spring-<name>-settle) * 0.6`~~ — `-settle` became the
// curve's 0.1 % horizon, which would have lengthened every exit by up to twice.
export function exitFactor(preset) {
    const factor = (0.6 * springBandSettleSeconds(preset)) / springSettleDurationSeconds(preset);
    return Number(factor.toFixed(4));
}
export function generateExitDurationBlock() {
    return PRESETS.map(
        (preset) =>
            `    --spring-${preset.name}-exit-duration: calc(clamp(0.12s, var(--spring-${preset.name}-settle) * ${exitFactor(preset)}, 0.25s) * var(--motion-tempo));`,
    ).join("\n");
}

// The per-spring ARRIVAL clock, generated beside the exit one. A page that gates work on
// a motion's end (a route that mounts its content once its arrival has played) waits for
// the time the spring comes within 1 % of its end, not for the curve's 0.1 % horizon,
// whose last 1 % of the travel takes up to 44 % of the clock (the dock row). Like the
// exit clock it is written over `-settle` with its ratio (arrival ÷ horizon), so a page
// that re-declares a row's `-settle` moves it too, and `--motion-tempo` scales it.
export function arrivalFactor(preset) {
    const factor = springArrivalSeconds(preset) / springSettleDurationSeconds(preset);
    return Number(factor.toFixed(4));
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

// Its clock goes with it: `.motion-calm` and the PRM carve swap the curve for a bezier, and
// swap the clock for the press row's length before its curve ran to its 0.1 % horizon, so
// the bezier is not stretched over the spring's tail.
export function generateInteractiveSpatialBlock() {
    return (
        `    --transition-liquid-spatial: var(--spring-${INTERACTIVE_SPATIAL_SPRING});\n` +
        `    --transition-liquid-spatial-duration: var(--spring-${INTERACTIVE_SPATIAL_SPRING}-duration);`
    );
}

// The §-number was dropped from the CSS header when scheme-motion.css's easing block
// was carved into this partial (BD.W-CUT) and it does not come back: this partial IS
// the easing scheme, so a section ordinal borrowed from the file it left is exactly the
// kind of second authority the mirror gate exists to kill. The marker matches the
// header as it stands, and the regen-idempotence gate keeps the two from drifting again.
export const BLOCK_START_MARKER =
    "    /* ═══════════════════════════════════════════════\n       EASING — Spring curves via linear()";
// The name alternation is DERIVED from the PRESETS table, never enumerated by hand: a
// hand list is a second roster that drifts the moment a row is minted or renamed — and
// the eight-to-six collapse renamed two rows and deleted four in one cut, which is
// four chances to forget one of three alternations. Derived, the gen WRITE and the
// sync gate READ cannot disagree with the table or with each other.
const NAME_ALTERNATION = PRESETS.map((preset) =>
    preset.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
).join("|");

export const SPRING_LINES_RE = new RegExp(
    `(    --spring-(?:${NAME_ALTERNATION}): linear\\([^)]+\\);\\n?)+`,
    "m",
);
// BA.W-GLASS-CAL Unit 3 · BI.W-TEMPO — the per-spring DURATION block. A SEPARATE
// contiguous block (immediately after the `linear()` easing block) so SPRING_LINES_RE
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
    // The replacements are idempotent when the PRESETS table is unchanged — a
    // no-op rewrite is correct (the regen is also a sync-verifier), so we do NOT
    // throw on `next === source`; the match-presence checks above are the guard.
    return source
        .replace(MIRROR_LINES_RE, mirrorBlock)
        .replace(SPRING_LINES_RE, block)
        .replace(SPRING_EXIT_DURATION_LINES_RE, exitDurationBlock)
        .replace(SPRING_ARRIVAL_DURATION_LINES_RE, arrivalDurationBlock)
        .replace(SPRING_DURATION_LINES_RE, durationBlock)
        .replace(INTERACTIVE_SPATIAL_LINE_RE, interactiveSpatialBlock);
}

export function main() {
    writeFileSync(tokensPath, regenerate(readFileSync(tokensPath, "utf8")));

    console.log(
        `regen-spring-tokens: rewrote ${PRESETS.length} --spring-* curves + ${PRESETS.length} --spring-*-settle clocks + ${PRESETS.length} tempo-scaled --spring-*-duration readers + ${PRESETS.length} --spring-*-exit-duration readers + ${PRESETS.length} --spring-*-arrival-duration readers + the --transition-liquid-spatial default in`,
        tokensPath,
    );
    for (const preset of PRESETS) {
        console.log(
            `  --spring-${preset.name}: response=${preset.response}s, ζ=${preset.dampingFraction}, settle=${springBandSettleSeconds(preset)}s, arrival=${springArrivalSeconds(preset)}s, clock=${springSettleDurationSeconds(preset)}s (${preset.comment})`,
        );
    }
}

// Run only when invoked directly (the sync gate imports `generateBlock` etc.).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main();
}
