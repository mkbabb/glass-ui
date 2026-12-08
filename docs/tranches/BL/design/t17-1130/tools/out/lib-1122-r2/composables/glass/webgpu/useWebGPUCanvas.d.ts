export type { BackingSize, DprPolicy } from "../webgl/createCanvasLifecycle.js";
export type { WebGPUSuspendReason, WebGPUCanvasFrame, WebGPUCanvasOptions, WebGPUCanvasHandle, } from "./webgpuCanvasTypes.js";
import type { WebGPUCanvasOptions, WebGPUCanvasHandle } from "./webgpuCanvasTypes.js";
/**
 * The ONE `navigator.gpu` capability probe (the single-bootstrap rule — mirrors
 * `probeWebGL2Renderer`). SSR-safe (returns `false` with no `navigator`). The picker
 * (`useGpuSubstrate`) reads it to decide the backend; a consumer NEVER touches
 * `navigator.gpu` directly because it composes the substrate
 * clause A reds a direct call).
 */
export declare function supportsWebGPU(): boolean;
/**
 * Reset the PROCESS-SHARED device memo. The shared-device warm (D3a) is a module-level
 * singleton — the first canvas on a page pays the cold `requestAdapter` → `requestDevice`
 * and every later canvas reuses it. That is correct in production (one device per page),
 * but it makes the memo leak ACROSS isolated unit tests in the same file (a prior test's
 * resolved device satisfies a later test's `armAsync`, so `requestAdapter` is never called
 * + the no-adapter path never runs). A test calls this in `beforeEach` to restore a clean
 * per-test acquire. NOT part of the runtime API surface — exported only for the substrate's
 * own test isolation (no consumer reaches for it).
 */
export declare function __resetSharedGpuDeviceForTest(): void;
export declare function createWebGPUCanvas(canvas: HTMLCanvasElement, options: WebGPUCanvasOptions): WebGPUCanvasHandle;
