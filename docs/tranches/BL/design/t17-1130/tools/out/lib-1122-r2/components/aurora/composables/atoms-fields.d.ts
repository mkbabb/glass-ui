import { type AuroraConfig, type AuroraMedium, type OklchStop, type WarpMode } from "../constants/presets.js";
/** The motion field classifier. */
export type AuroraMotionAtom = "still" | "breathing" | "drifting";
/** The deterministic zone-placement classifier. */
export type AuroraZoneArrangement = "scattered" | "composed" | "centred";
/** Linear interpolation over a co-varying axis (the continuous curve, not a LUT). */
export declare function lerp(a: number, b: number, t: number): number;
/** The motion atom → the three motion fields. */
export interface MotionFields {
    nucleiDrift: number;
    paletteDrift: number;
    warpDrift: number;
    breathDepth: number;
}
/** The calm↔vivid poles for each co-varying COLOR-energy axis. */
export declare const COLOR_ENERGY: {
    readonly saturation: {
        readonly calm: 0.85;
        readonly vivid: 1.2;
    };
    readonly valueVariance: {
        readonly calm: 0.04;
        readonly vivid: 0.14;
    };
    readonly breathDepth: {
        readonly calm: 0.03;
        readonly vivid: 0.08;
    };
    readonly temperatureShift: {
        readonly calm: 0.15;
        readonly vivid: 0.5;
    };
    readonly hueSpread: {
        readonly calm: 16;
        readonly vivid: 44;
    };
};
export declare const MOTION_FIELDS: Record<AuroraMotionAtom, MotionFields>;
/** Deterministic, bounded placement for one to eight color zones. */
export declare function nucleiPrior(count: number, arrangement?: AuroraZoneArrangement): AuroraConfig["nuclei"];
/** Apply the derived palette's bounded chroma counterpoint in place. */
export declare function applyChromaBracket(palette: OklchStop[], variance: number, counterpoint: boolean): void;
/** Organic-boundary classifier: smooth fBm to hybrid to cellular. */
export declare function warpModeFor(amount: number): WarpMode;
/** Expand one bounded noise amount into the coupled boundary fields. */
export declare function applyNoise(cfg: AuroraConfig, amount: number): void;
/** The textured medium → its dominant texture knob. Only reached for a textured medium. */
export declare function applyTexture(cfg: AuroraConfig, medium: Exclude<AuroraMedium, "smooth">, amount: number): void;
/** Read back the textured medium's dominant texture amount (the applyTexture inverse). */
export declare function textureAmountFor(cfg: AuroraConfig, kind: Exclude<AuroraMedium, "smooth">): number;
/** Classify the motion atom from the config's drift fields (the resolveAtoms forward map). */
export declare function motionFor(cfg: AuroraConfig): AuroraMotionAtom;
/** Invert a clamped lerp(calm, vivid, t) back to t∈[0,1] (the energy/noise inverses). */
export declare function unlerp(value: number, lo: number, hi: number): number;
