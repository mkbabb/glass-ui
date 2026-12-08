export type RendererEngine = "webgpu" | "webgl2" | "canvas2d" | "css";
export interface RendererStatus {
    phase: "initializing" | "ready" | "error";
    engine: RendererEngine;
    adapter: string;
    error?: string;
}
export declare const pendingRenderer: (engine: RendererEngine) => RendererStatus;
export declare const canvas2DRenderer: () => RendererStatus;
export declare const cssRenderer: () => RendererStatus;
export declare function describeWebGPUAdapter(info?: GPUAdapterInfo): string;
export declare function describeWebGL2Adapter(gl: WebGL2RenderingContext | null): string;
export declare function rendererFailure(engine: RendererEngine, adapter: string, error: unknown): RendererStatus;
