/**
 * Aurora GL setup seam — shader compile/link + geometry + the uniform location
 * cache. `createAuroraGLSetup` calls `createGlProgram` on a
 * fresh context (on arm AND on every webglcontextrestored), so a GPU context loss
 * self-heals: each call rebuilds the program + the full-screen triangle + the
 * `UNIFORM_NAMES` location cache against the fresh `gl`.
 *
 * The `UNIFORM_NAMES` const-assertion is the single source of truth for the
 * shader-uniform boundary: a NEW uniform name must be added here, and the cache is
 * keyed off it, so a fresh uniform always gets a location slot.
 */
import type { WebGLCanvasFrame } from "../../../composables/glass/webgpu/useGpuSubstrate.js";
import type { UsePointerVelocityField } from "../../../composables/motion/pointer/usePointerVelocityField.js";
import type { AuroraConfig } from "../constants/presets.js";
import { type AuroraImageCoordinator } from "./auroraImageSource.js";
import { type AuroraCursorScalars } from "./frameLoop.js";
export declare const UNIFORM_NAMES: readonly ["uTime", "uPalette", "uStopCount", "uNucleiCount", "uNucleiPos", "uNucleiRadius", "uNucleiPaletteBias", "uNucleiValueBias", "uNucleiDriftRadius", "uNucleiDriftPhase", "uNucleiElong", "uNucleiAngle", "uSoftmaxBeta", "uValueVariance", "uWarpAmount", "uWarpScale", "uWarpDrift", "uWarpMode", "uNoiseOctaves", "uMedium", "uHuePath", "uFlowPattern", "uFlowFocal", "uFlowAngle", "uFlowCurl", "uCursor", "uCursorStrength", "uCursorRadius", "uStrokeAmount", "uStrokeScale", "uStrokeAnisotropy", "uStrokeLayers", "uStrokeMode", "uStrokeOrient", "uLightDir", "uLightColor", "uWetEdge", "uGranulation", "uImpasto", "uBrokenColor", "uCanvasGrain", "uMetalPolish", "uMetalHeightScale", "uNucleiDrift", "uPaletteDrift", "uBreathDepth", "uBreathPeriod", "uSaturation", "uPaperGrain", "uAlpha", "uVividness", "uImage", "uBlurMin", "uBlurMax", "uImageAspect"];
export type UniformName = (typeof UNIFORM_NAMES)[number];
export type UniformLocations = Record<UniformName, WebGLUniformLocation | null>;
export interface GlProgram {
    program: WebGLProgram;
    vs: WebGLShader;
    fs: WebGLShader;
    uniforms: UniformLocations;
    geometry: {
        vao: WebGLVertexArrayObject;
        buf: WebGLBuffer;
    };
}
export interface AuroraGLSetupDeps {
    opaquePresentation: boolean;
    getConfig: () => AuroraConfig;
    getReducedMotion: () => boolean;
    getRenderTime: (elapsedSec: number) => number;
    getCursorScalars: () => AuroraCursorScalars;
    pointerField: UsePointerVelocityField;
    imageCoordinator: AuroraImageCoordinator;
    registerConfigUploader: (upload: ((config: AuroraConfig) => void) | null) => void;
}
/** Build the WebGL2 program, uniform bridge, frame loop, and teardown as one setup. */
export declare function createAuroraGLSetup(deps: AuroraGLSetupDeps): (gl: WebGL2RenderingContext) => WebGLCanvasFrame;
