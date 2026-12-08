import { type ConstellationProps } from "./constellationField.js";
import type { RendererStatus } from "../../composables/glass/webgpu/rendererStatus.js";
declare const __VLS_export: import("vue").DefineComponent<ConstellationProps, import("./composables/useConstellation.js").ConstellationExpose, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    rendererStatus: (status: RendererStatus) => any;
}, string, import("vue").PublicProps, Readonly<ConstellationProps> & Readonly<{
    onRendererStatus?: ((status: RendererStatus) => any) | undefined;
}>, {
    link: number;
    freeze: boolean;
    opacityCeiling: number;
    count: number;
    pointerReactive: boolean;
    warpOnClick: boolean;
    wander: boolean | {
        minIdle?: number;
        jitter?: number;
    };
    gravityWell: boolean | {
        holdMs?: number;
        gain?: number;
        reach?: number;
        ramp?: number;
        maxSpeed?: number;
        soften?: number;
    };
    pinned: boolean | number;
    accentEdges: boolean;
    pinnedDrift: boolean | {
        wanderFrac?: number;
        durMs?: number;
        minIdle?: number;
        jitter?: number;
    };
    warpAutoRelease: boolean;
    backgroundInteractive: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
