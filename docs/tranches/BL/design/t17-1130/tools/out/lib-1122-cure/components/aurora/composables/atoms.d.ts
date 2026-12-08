/**
 * Aurora's atoms-of-control door: the one consumer-facing surface
 * over the ~28-field author schema. `AuroraConfig` is the INTERNAL author schema
 * (the full escape hatch a preset author types against); `resolveAtoms` is the
 * SIMPLIFIED door the live config UI + every consumer drives.
 *
 * The atoms are the user's named control elements (§2.7) — COLOR, ZONES, NOISE,
 * MEDIUM(+texture), MOTION — ≤7 intuitive knobs, each normalized and total
 * (Burley's "Principled" 5-rule discipline: intuitive, few, normalized, robust for
 * EVERY combination). Each atom maps to a co-varying cluster of config fields so one
 * knob moves the entangled axes together (a single COLOR-energy knob co-varies
 * saturation + valueVariance + breath + the warm/cool temperature, because moving any
 * one alone reads as a defect).
 *
 * Contract:
 *   - TOTAL — every atom combination (incl. out-of-range/adversarial inputs) produces
 *     a VALID in-range `AuroraConfig` respecting every `budget.ts` cap (no NaN, no
 *     out-of-range field). Clamp/saturate, never garbage.
 *   - DEFAULT-PRESERVING — `resolveAtoms(DEFAULT_ATOMS)` deep-equals
 *     `DEFAULT_AURORA_CONFIG` (the wispy-sky default survives the door).
 *
 * Mechanism: clone `DEFAULT_AURORA_CONFIG` and apply ONLY the atoms that are PRESENT
 * as clamped overrides. An absent atom keeps the default's value, so the empty atom
 * set (`DEFAULT_ATOMS`) resolves to exactly the wispy-sky default by construction.
 */
import { type AuroraConfig, type AuroraMedium, type OklchStop } from "../constants/presets.js";
import { type AuroraHarmony } from "./color.js";
import { type AuroraMotionAtom, type AuroraZoneArrangement } from "./atoms-fields.js";
/**
 * The ZONES arrangement character — selects the nuclei placement prior. NOT a bare
 * integer count: the same count reads as a different field per arrangement.
 * - `scattered` — radial-ish spread off the centre (loose, atmospheric).
 * - `composed`  — the rule-of-thirds prior (the deliberate, balanced field).
 * - `centred`   — a tight central cluster (one dominant glow, calm).
 */
/** The ZONES atom — a count + an arrangement character (default `composed`). */
export interface AuroraZones {
    /** 1..MAX_NUCLEI — the number of color zones (nuclei). Clamped. */
    count: number;
    /** The placement prior. Default `composed` (rule-of-thirds). */
    arrangement?: AuroraZoneArrangement;
}
/**
 * The MEDIUM atom — the painterly medium + (only for a TEXTURED medium) its dominant
 * texture amount. `amount` is STRUCTURALLY ABSENT for `smooth`: a smooth medium has
 * no dominant texture knob, so the door does not offer/accept one (no silent-inert
 * arm). For a textured medium `amount` (0..1) drives the medium's signature knob.
 */
export type AuroraMediumAtom = {
    kind: "smooth";
} | {
    kind: Exclude<AuroraMedium, "smooth">;
    amount?: number;
};
/**
 * The interactivity atom exposes only wired axes. `light` (cursor-as-light) and
 * `scroll` (scroll-coupled palette/breath) are wired by
 * `frameLoop.ts` and `useAurora.ts`.
 */
export interface AuroraFieldInteractivityAtom {
    /** palette/breath progress couples to scroll (via useScrollProgress). */
    scroll?: boolean;
    /**
     * Cursor swirl/luminance-lean axis, medium-gated. On the
     * `smooth` medium the cursor reads as a local LUMINANCE LEAN (engagement-driven, via the
     * `auroraCursorMapping` strength → `uCursorStrength`) instead of the dead
     * impasto light the `light` axis drives only on painterly media. It defaults to
     * the interactive state so every medium responds.
     */
    swirl?: boolean;
    /**
     * Sized amplitude atom (0..1, default 0.5). Sizes the cursor's
     * field influence — how much the velocity burst lifts the CPU-projected cursor strength.
     */
    amplitude?: number;
}
/** No impasto to relight (smooth, and every medium but oil/vangogh): no `light`. */
export interface AuroraSmoothInteractivityAtom extends AuroraFieldInteractivityAtom {
    light?: never;
}
/** The impasto media (oil, vangogh) may also steer their light from the cursor. */
export interface AuroraPainterlyInteractivityAtom extends AuroraFieldInteractivityAtom {
    light?: boolean;
}
/** Media whose texture amount writes `impasto` — the only ones `light` relights. */
type AuroraImpastoMedium = "oil" | "vangogh";
export type AuroraInteractivityAtom = AuroraSmoothInteractivityAtom | AuroraPainterlyInteractivityAtom;
/**
 * The Tier-1 atoms of control (≤7) — the user's named control elements. EVERY atom is
 * OPTIONAL; an absent atom keeps the wispy-sky default for the fields it would drive,
 * so `DEFAULT_ATOMS` (the empty set) resolves to `DEFAULT_AURORA_CONFIG`.
 */
interface AuroraAtomsBase {
    /**
     * A seed color (CSS string or an OklchStop anchor) → drives the derived palette.
     *
     * A string is parsed by `cssToOklch`, which THROWS `GlassColorError` on a contextual
     * value (`var(--x)`, `currentColor`) or a non-opaque one — it resolves nothing from
     * the DOM and invents no stock palette. Resolve the token yourself and pass either
     * the resolved string or the `OklchStop` form.
     */
    seed?: string | OklchStop;
    /** The hue scheme across the derived ramp. Default `analogous` (when a seed is set). */
    harmony?: AuroraHarmony;
    /**
     * 0..1 — the color ENERGY knob. One scalar co-varies the entangled chroma/value
     * cluster: saturation, valueVariance, breath, AND the warm-light/cool-shadow
     * temperature on the derived palette. 0 = calm/muted, 1 = vivid/charged. A
     * continuous curve, not a 3-point named LUT.
     */
    colorEnergy?: number;
    /**
     * the lightness SCHEME of the derived ramp. `"light"`
     * (the default when a seed is set) is the light-pastel band; `"dark"` shifts the WHOLE
     * ramp into the luminous-dark band [0.18, 0.42] so a derived-from-seed field reads as a
     * rich luminous-dark wash behind glass in a dark shell — never a washed-pale salmon
     * field with dark cards floating on it (the dark-leg defect). CONFIG-LEVEL: routes
     * to `deriveAurora`'s `scheme`; ZERO shader edit. Only read when a `seed` is set (the
     * door drives the DERIVE path; an authored-palette config has no scheme to resolve).
     */
    lightnessScheme?: "light" | "dark";
    /**
     * an explicit derived L band `[min, max]` (OKLCh L
     * units) that OVERRIDES `lightnessScheme`. The single retune knob for a bespoke
     * luminosity window (e.g. `[0.18, 0.42]` for the deep luminous-dark identity). Routes
     * to `deriveAurora`'s `lBand`; only read when a `seed` is set.
     */
    lBand?: readonly [number, number];
    /**
     * the analogous hue-walk width (degrees). Optional;
     * omitted = the chroma-ADAPTIVE default (a higher `colorEnergy` widens the walk so a
     * vivid field carries a real second accent hue, a calm field stays a tight
     * neighbourhood). An explicit value wins. Only read when a `seed` is set.
     */
    hueSpread?: number;
    /**
     * the cross-stop chroma VARIANCE (0..1, the
     * bracket grammar). 0 (default) = the uniform painterly ramp (every stop near the
     * anchor chroma); 1 = a WIDE bracket — the vivid stops toward marigold, the calm stops
     * toward the sage-whisper pole (C≈0.03), so the ramp carries an "interesting" chroma
     * counterpoint rather than a flat monochrome. Applied post-derive (chroma-only —
     * hue/L preserved, each stop re-gamut-mapped). Only read when a `seed` is set.
     */
    chromaVariance?: number;
    /**
     * the counterpoint option. When true (and
     * `chromaVariance > 0`) the deepest ramp stop is pinned to the sage-whisper pole as a
     * deliberate low-chroma "silence" note against the vivid mass (the "silence ←
     * whisper → marigold" grammar). Default false (the variance spreads without a dedicated
     * whisper stop). Only read when a `seed` is set.
     */
    chromaCounterpoint?: boolean;
    /** The color zones (nuclei) — a count + an arrangement character. */
    zones?: AuroraZones;
    /**
     * 0..1 — the NOISE knob. One scalar fans to the organic-boundary cluster:
     * warpAmount (how much the zones distort), warpScale (the distortion frequency),
     * warpMode (smooth fBm → cellular as it climbs), and noiseOctaves (detail). 0 =
     * clean isotropic zones, 1 = turbulent organic edges.
     */
    noise?: number;
    /** still | breathing | drifting — the three motion registers. */
    motion?: AuroraMotionAtom;
}
/**
 * The medium-discriminated atoms surface. Every medium retains swirl/scroll/amplitude;
 * the directional `light` axis is admitted only where the medium writes impasto for it
 * to relight (oil, vangogh) and is `never` on every other arm.
 */
export type AuroraAtoms = AuroraAtomsBase & ({
    medium?: {
        kind: "smooth";
    };
    interactivity?: AuroraSmoothInteractivityAtom;
} | {
    medium: {
        kind: Exclude<AuroraMedium, "smooth" | AuroraImpastoMedium>;
        amount?: number;
    };
    interactivity?: AuroraSmoothInteractivityAtom;
} | {
    medium: {
        kind: AuroraImpastoMedium;
        amount?: number;
    };
    interactivity?: AuroraPainterlyInteractivityAtom;
});
/**
 * The default atoms — the EMPTY set. `resolveAtoms(DEFAULT_ATOMS)` deep-equals the
 * wispy-sky `DEFAULT_AURORA_CONFIG` (machine-asserted). The user explicitly asked the
 * default to be preserved; the empty-atom pass-through is how the door honors it.
 */
export declare const DEFAULT_ATOMS: AuroraAtoms;
/**
 * Expand the ≤7 Tier-1 atoms into a full, valid, in-range `AuroraConfig`. A PURE,
 * TOTAL function: clones the BASE config and applies ONLY the present atoms as clamped
 * overrides, so the empty atom set resolves to exactly the base and every atom
 * combination yields a config respecting every `budget.ts` cap.
 *
 * `base` defaults to the wispy-sky `DEFAULT_AURORA_CONFIG`, so
 * `resolveAtoms(DEFAULT_ATOMS)` deep-equals it. A consumer that
 * REFINES a richer config (the live atoms studio seeding FROM the active preset) passes the
 * preset config as `base`, so the ~21 non-atom fields the ≤7-knob projection does NOT carry
 * (the hero's stroke params, the per-preset palette specifics beyond the seed) SURVIVE the
 * atom touch: the first edit refines the active preset rather than replacing it.
 */
export declare function resolveAtoms(atoms?: AuroraAtoms, base?: AuroraConfig): AuroraConfig;
/**
 * Project a full `AuroraConfig` back onto the ≤7 Tier-1 atoms. The minimal recovered
 * set is seed, colorEnergy, zones-count, noise, medium(+amount), motion; `harmony`
 * and `zones.arrangement` take their door defaults (not recoverable — lossy by design).
 * `configToAtoms(resolveAtoms(a))` recovers the energy/noise/medium/motion/zone-count
 * axes of `a` within the projection's resolution.
 */
export declare function configToAtoms(cfg: AuroraConfig): AuroraAtoms;
export {};
