import type { ConstellationEdge, ConstellationField, ConstellationPalette, ConstellationPointer, ConstellationRipple } from "./constellationTypes.js";
/** Visual sizes floor independently from field geometry. */
export declare function kVisOf(field: ConstellationField): number;
/** Resolve the neutral palette and legibility weights from the canvas tokens. */
export declare function readPalette(canvas: HTMLCanvasElement): ConstellationPalette;
/** Paint the edge rows produced by the field's single `buildEdges` scan. */
export declare function drawEdges(ctx: CanvasRenderingContext2D, field: ConstellationField, edges: readonly ConstellationEdge[], palette: ConstellationPalette, opacity?: number): void;
/** Paint ambient nodes, applying only the visual parallax offset. */
export declare function drawNodes(ctx: CanvasRenderingContext2D, field: ConstellationField, palette: ConstellationPalette, opacity?: number, pointer?: ConstellationPointer | null, parallax?: number): void;
/** Paint the pointer node after its focus edges. */
export declare function drawPointer(ctx: CanvasRenderingContext2D, field: ConstellationField, pointer: ConstellationPointer | null, palette: ConstellationPalette, opacity?: number): void;
/** Paint and retire tap/flick ripples. */
export declare function drawRipples(ctx: CanvasRenderingContext2D, field: ConstellationField, now: number, ripples: ConstellationRipple[], palette: ConstellationPalette, opacity?: number): void;
