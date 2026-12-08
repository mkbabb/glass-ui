import type { BlobConfig, MoodParams } from "../types.js";
/**
 * The body's breath and edge-noise amplitudes in canvas UV, for the WebGL2 and WebGPU
 * upload legs alike. The breath is the mood's idle throb plus the click pulse, held to
 * the room the box leaves: radius + |breath| + noise never passes `BODY_BOX_HALF`.
 */
export declare function resolveBodyBreath(config: BlobConfig, params: MoodParams, pulse: number): {
    pulseAmp: number;
    noiseAmp: number;
};
