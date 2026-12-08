import { type Ref } from "vue";
export interface UseEdgeZonesOptions {
    /** The edge band width, as a fraction of the host's inline size. Default 0.12. */
    band?: number;
    /** The minimum band in px, so a narrow stage still has a reachable edge. Default 64. */
    minBand?: number;
}
export interface UseEdgeZones {
    /** The pointer is inside the leading edge band. */
    atStart: Ref<boolean>;
    /** The pointer is inside the trailing edge band. */
    atEnd: Ref<boolean>;
}
export declare function useEdgeZones(host: Ref<HTMLElement | null>, options?: UseEdgeZonesOptions): UseEdgeZones;
