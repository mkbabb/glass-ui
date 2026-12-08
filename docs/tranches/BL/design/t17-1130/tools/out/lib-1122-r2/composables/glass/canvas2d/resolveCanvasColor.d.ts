/**
 * Resolve a CSS custom property or color value to a Canvas2D-VALID
 * `rgb()`/`rgba()` string.
 *
 * @param cssVar a `--custom-property` NAME (resolved as `var(<name>)`) OR a full
 *   CSS color value (`light-dark(...)`, `color-mix(...)`, `var(...)`, `oklch()`,
 *   `hsl()`, hex, a named color). A bare `--token` is wrapped as `var(--token)`.
 * @param el an element ON the cascade — the canvas host or any descendant. The
 *   probe is appended here so it inherits `el`'s `color-scheme` + `--token`
 *   cascade; the resolved color reflects the live theme at `el`.
 * @returns the browser-resolved `rgb()`/`rgba()` string, ready to hand straight
 *   to `ctx.strokeStyle`/`ctx.fillStyle`. On SSR / no-DOM, returns the input
 *   `cssVar` unchanged (the befitting-silent fallback).
 *
 * @example
 * // A `light-dark()` `--foreground` token that Canvas2D would reject raw:
 * ctx.strokeStyle = resolveCanvasColor("--foreground", canvas);
 * // → "rgb(28, 25, 23)" in light, "rgb(250, 250, 249)" in dark — NOT black.
 */
export declare function resolveCanvasColor(cssVar: string, el: HTMLElement): string;
