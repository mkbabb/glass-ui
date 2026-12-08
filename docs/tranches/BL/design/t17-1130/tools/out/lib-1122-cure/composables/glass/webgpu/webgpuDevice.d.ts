/**
 * Recognizable WebGPU initialization-failure signal. A no-adapter host
 * (`requestAdapter()` returns null), a `requestDevice()`
 * reject, or a device-lost-at-birth is NOT a contract violation — it is a recognized
 * substrate decision the picker (`createGpuSubstrate`) catches to fall to the WebGL2
 * net. `armAsync()` REJECTS with this typed signal (it does NOT `throw` an uncaught
 * error to the page, and it does NOT fire the consumer's `onInitError` — that contract
 * is reserved for a genuine POST-arm shader/OOM/validation violation). The picker's
 * `try`/`catch` recognizes it; a consumer never sees a `no GPU adapter` PAGEERROR.
 */
export declare class WebGPUInitError extends Error {
    readonly kind: "no-adapter" | "device-request" | "no-navigator-gpu" | "software-adapter" | "pipeline-validation" | "acquire-timeout";
    constructor(kind: WebGPUInitError["kind"], message: string, cause?: unknown);
}
/**
 * Detect a SOFTWARE, CPU WebGPU adapter (SwiftShader, llvmpipe, the Microsoft
 * Basic Render Driver, or a UA-supplied `isFallbackAdapter` software fallback) — the
 * WebGPU twin of the `renderMode.ts` WebGL software-raster guard.
 *
 * WHY this forces the WebGL2 net (the WebGPU re-home regression this closes): on a
 * headless, GPU-blocklisted, CI host, `navigator.gpu` exists AND `requestAdapter()`
 * SUCCEEDS — it returns a SOFTWARE adapter (SwiftShader). `requestDevice()` succeeds
 * too, so the WebGPU init does NOT reject; `setup()` builds the render pipeline, but the
 * software backend cannot validate/compile it (a metaball `RenderPipeline` is invalid
 * under SwiftShader), so the per-frame `pass.setPipeline(...)` floods
 * `[Invalid RenderPipeline] is invalid due to a previous error` — a never-ending console
 * spew with no fallback (the loop keeps trying to draw the invalid pipeline). A
 * software-rastered WebGPU surface is the same per-composite cost class the WebGL guard
 * forbids. So a software adapter is treated as a recognized INIT FAILURE: the picker's
 * `armAsync` try/catch falls to the WebGL2 net — exactly the silent
 * degrade, never the invalid-pipeline flood.
 *
 * The signal is the `isFallbackAdapter` spec flag (a UA sets it on a software fallback —
 * the spec moved it from `GPUAdapter` to `GPUAdapterInfo`, so it is read off BOTH the
 * adapter AND its `info` for cross-UA coverage) OR a software/SwiftShader/llvmpipe/
 * basic-render string in `adapter.info` (vendor/architecture/description). On a real
 * Metal/Vulkan/D3D adapter both are false/empty, so the WebGPU path is BYTE-UNTOUCHED
 * (the cardinal ba-gestalt capture holds). The read is defensive (the fields are optional
 * across UAs); a throwing read is morally "cannot prove software" → keep WebGPU.
 */
export declare function isSoftwareWebGPUAdapter(adapter: GPUAdapter): boolean;
/**
 * Race a WebGPU acquisition promise against a timeout. On a hang the timeout wins and
 * rejects with the recognized typed `acquire-timeout` signal (the picker falls to the
 * WebGL2 net on it, exactly like a no-adapter host). The timer is cleared the instant
 * the acquisition settles (resolve OR reject), so a healthy device leaves no dangling
 * timeout. SSR-safe: with no `setTimeout` the bare promise passes through (a non-DOM
 * runtime has no WebGPU surface to hang anyway).
 *
 * `label` is the acquisition-step name used in the timeout message (the caller in the
 * substrate passes the concrete step name — the bootstrap tokens stay in the substrate
 * per  clause A).
 */
export declare function withAcquireTimeout<T>(promise: Promise<T>, label: string): Promise<T>;
