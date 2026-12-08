import { type Ref } from "vue";
import { type AuroraRuntimeOptions } from "./runtime.js";
import { type ConfigSource } from "./configSource.js";
import type { AuroraConfig } from "../constants/presets.js";
import { type RendererStatus } from "../../../composables/glass/webgpu/rendererStatus.js";
/**
 * Adaptive-substrate options threaded down from `Aurora.vue`. `"webgl"` is the
 * historical name of the animated GPU mode; the runtime itself prefers WebGPU
 * and uses its supported WebGL2 path when acquisition cannot start.
 */
export interface UseAuroraAdaptiveOptions {
    /**
     * Resolved render substrate. `"css"` short-circuits GPU initialization and
     * keeps the `Aurora.vue` placeholder as the permanent surface. `"webgl"`
     * (default) arms the deferred GPU runtime.
     */
    renderMode?: "webgl" | "css";
}
/**
 * Public return shape of {@link useAurora}.
 *
 * Named return shape replacing the previous anonymous inline type. Parallels sibling composable return interfaces
 * (`ConfiguratorState<T>`, `SidebarState`, `UseSortableReturn`); consumers
 * can now annotate variables holding `useAurora` results without reaching
 * for `ReturnType<typeof useAurora>`.
 *
 * NOT a /api discovery-surface candidate (per /api preamble: composable
 * option/return types change with implementation). Exposed only via the
 * `@mkbabb/glass-ui/aurora` package barrel.
 */
export interface UseAuroraReturn {
    setCursor: (x: number, y: number, strength?: number) => void;
    clearCursor: () => void;
    setCursorRadius: (r: number) => void;
    renderAt: (t: number) => void;
    pause: () => void;
    resume: () => void;
    /**
     * `true` once the GPU runtime has armed (device/context ready and first
     * frame drawable). `Aurora.vue` watches this to cross-fade the canvas in
     * over the static palette ground. It stays false through asynchronous device
     * acquisition and flips only when the backend readiness promise resolves.
     */
    isArmed: Readonly<Ref<boolean>>;
    /**
     * The SETTLE BEACON. `true` once the runtime has armed, the current config has been
     * applied, and the ground→field entrance has finished painting over it.
     *
     * `Aurora.vue` publishes it as `data-aurora-settled`; every capture — π, gate, or a
     * consumer's own — waits on that attribute. A wall-clock sleep is not a substitute:
     * inside the entrance the field paints medium-INDEPENDENTLY, so an early capture
     * reads a picture that is identical across every medium and across page loads, with
     * perfect confidence and no way to tell. Three seats measured that picture.
     *
     * Any config change re-opens it — a preset switch has its own entrance. So does a
     * context LOSS: the field it witnesses is gone, and the restore replays the entrance,
     * so the beacon never carries its pre-loss stamp across that replay.
     */
    isSettled: Readonly<Ref<boolean>>;
    rendererStatus: Readonly<Ref<RendererStatus>>;
}
/**
 * How long past the last applied config the field needs before a capture is admissible.
 *
 * The entrance is the ground→field CROSSFADE: `.aurora-canvas-layer` transitions opacity
 * 0→1 over `--duration-slow` (0.45 s) once `isArmed` flips, dissolving the palette-derived
 * frame-0 ground into the live field. Until that completes a capture reads a blend of the
 * two, which is what makes it medium-independent. 500 ms clears the 450 ms token with the
 * margin for the frame the config write lands on.
 *
 * The clock is advanced by `requestAnimationFrame`, not `setTimeout`, so a backgrounded
 * or parked surface never stamps a beacon it has not painted.
 */
export declare const AURORA_SETTLE_MS = 500;
/**
 * Vue-side wrapper for the imperative `createAurora` runtime.
 *
 * Accepts the config as a plain object, a ref, or a getter. Internally we
 * watch it deeply with `{ deep: true }` so both:
 *   (a) parent swaps the reference (e.g. preset switch), and
 *   (b) parent mutates the reactive object (slider drag),
 * trigger a uniform re-upload. Passing a raw object works for single-config
 * use; passing a getter or ref works for preset-switch scenarios.
 *
 * Lazy-arm: by default (`initStrategy: "deferred"`) `createAurora` constructs
 * a cheap, un-armed instance and expensive GPU initialization is deferred past first paint via
 * `requestIdleCallback`, gated on the canvas's first viewport intersection
 * (composing `useIntersectionPause`). `Aurora.vue` paints a palette-derived
 * placeholder under the canvas so the consumer's first paint is never blocked
 * on the shader. Capture / `initStrategy: "eager"` consumers begin acquisition
 * immediately and skip the defer; readiness still awaits the backend.
 *
 * Init failures remain explicit through `rendererStatus`. An optional
 * `onInitError` receives the attributed error; `Aurora.vue` adapts Vue's app
 * error handler into that seam when present. The wrapper awaits backend
 * readiness before exposing the live canvas and leaves the palette ground in
 * place on failure.
 */
export declare function useAurora(canvasRef: Ref<HTMLCanvasElement | null>, configSource: ConfigSource<AuroraConfig>, runtimeOptions?: AuroraRuntimeOptions, adaptiveOptions?: UseAuroraAdaptiveOptions): UseAuroraReturn;
