/**
 * Runtime design tokens — the JS/TS projection of glass-ui's CSS custom properties.
 *
 * CSS tokens in `src/styles/tokens.css` drive the rendered UI. Some contexts
 * (echarts configs, Canvas 2D, WebGL, canvas-rendered charts) cannot resolve
 * CSS variables at render time — they need literal numbers and strings.
 *
 * This module provides literal runtime values and the public semantic manifest.
 */
/** Chart container heights (px). Match `--chart-height-*` in tokens.css. */
export declare const chartHeights: {
    readonly compact: 240;
    readonly default: 360;
    readonly large: 400;
};
/** Echarts grid margin (px). Matches `--chart-margin` in tokens.css. */
export declare const chartMargin = 20;
/**
 * Neutral divider colors for chart gridlines, axis ticks, overlays.
 * rgba literals — echarts / Canvas 2D can't parse CSS vars in color options.
 * Match `--color-divider-*` in tokens.css.
 */
export declare const chartColors: {
    readonly dividerSubtle: "rgba(128, 128, 128, 0.05)";
    readonly dividerMedium: "rgba(128, 128, 128, 0.4)";
    readonly dividerStrong: "rgba(128, 128, 128, 0.7)";
};
/** Default form-select minimum width (px). Matches `--input-min-width-sm`. */
export declare const minWidthInputSm = 80;
/**
 * Stagger increments (ms) for animation cascades driven from JS
 * (e.g. echarts `animationDelay: (idx) => idx * motionStagger.default`,
 * Vue inline-style binding) so the JS-driven cascade and CSS-driven
 * while CSS keeps only the default shared rung:
 *
 *   - `tight` (40ms)    — dense row cascades (StatsCards row strip,
 *                         results-table `:nth-child` delays)
 *   - `default` (80ms)  — canonical row stagger (ResultStack, bar
 *                         entrance, the default row cascade)
 *   - `relaxed` (120ms) — wider series cascades (TimeSeriesChart)
 *
 */
export declare const motionStagger: {
    readonly tight: 40;
    readonly default: 80;
    readonly relaxed: 120;
};
export * from "./tokens/manifest.js";
