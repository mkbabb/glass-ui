import { type Ref } from "vue";
import { type ConstellationField, type ConstellationProps } from "../constellationField.js";
import { type RendererStatus } from "../../../composables/glass/webgpu/rendererStatus.js";
export interface ConstellationRoutePointerRead {
    x: number;
    y: number;
    active: boolean;
}
export interface UseConstellationOptions {
    /** Optional route-owned pointer feed for a non-interactive background field. */
    routePointer?: () => ConstellationRoutePointerRead | null;
}
export interface ConstellationExpose {
    field: ConstellationField;
    isFrozen: Ref<boolean>;
    warpTo(a: {
        x: number;
        y: number;
    } | number, b?: number): number;
    holdWellAt(x: number, y: number): boolean;
    releaseWell(): void;
    warpSettled(): boolean;
    pinNode(idx: number): void;
    /** Hold the field still where it is; it repaints a change of colour or size. */
    pause(): void;
    /** Run the field again from where it was held. */
    resume(): void;
    rendererStatus: Readonly<Ref<RendererStatus>>;
}
export declare function useConstellation(props: ConstellationProps, hostRef: Ref<HTMLElement | null>, canvasRef: Ref<HTMLCanvasElement | null>, options?: UseConstellationOptions): ConstellationExpose;
