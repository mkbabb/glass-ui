import type { UseAccentToneOptions } from "./useAccentTone.js";
/**
 * Resolve the contrast-safe label ink for a CONCRETE tone (the caller — the shell —
 * has already screened out `var(--…)` tones; there is no author-time solve for a
 * cascade var). Invalid CSS and unreachable contrast throw `GlassColorError`; this
 * boundary never substitutes a default ink.
 */
export declare function solveAccentInk(toneCss: string, opts?: UseAccentToneOptions): string;
