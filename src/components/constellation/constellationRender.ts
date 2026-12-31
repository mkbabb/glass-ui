import type {
    ConstellationEdge,
    ConstellationField,
    ConstellationPalette,
    ConstellationPointer,
} from "./constellationTypes";
import { handLight, parallaxNodePos } from "./constellationField";
import { DEFAULT_K_FLOOR, DEFAULT_PALETTE } from "./constants";

/** Visual sizes floor independently from field geometry. */
export function kVisOf(field: ConstellationField): number {
    return Math.max(field.k, field.kFloor ?? DEFAULT_K_FLOOR);
}


/** Resolve the neutral palette and legibility weights from the canvas tokens. */
export function readPalette(canvas: HTMLCanvasElement): ConstellationPalette {
    if (typeof window === "undefined") return { ...DEFAULT_PALETTE };
    const style = getComputedStyle(canvas);
    const read = (name: string, fallback: string): string =>
        style.getPropertyValue(name).trim() || fallback;
    const readNumber = (name: string, fallback: number): number => {
        const value = Number.parseFloat(style.getPropertyValue(name));
        return Number.isFinite(value) ? value : fallback;
    };
    return {
        node: read("--constellation-node", DEFAULT_PALETTE.node),
        nodeDim: read("--constellation-node-dim", DEFAULT_PALETTE.nodeDim),
        line: read("--constellation-line", DEFAULT_PALETTE.line),
        accent: read("--constellation-accent", DEFAULT_PALETTE.accent),
        alpha: readNumber("--constellation-alpha", DEFAULT_PALETTE.alpha),
        edgeAlpha: readNumber(
            "--constellation-edge-alpha",
            DEFAULT_PALETTE.edgeAlpha,
        ),
        edgeFocusAlpha: readNumber(
            "--constellation-edge-focus-alpha",
            DEFAULT_PALETTE.edgeFocusAlpha,
        ),
        edgeAccentAlpha: readNumber(
            "--constellation-edge-accent-alpha",
            DEFAULT_PALETTE.edgeAccentAlpha,
        ),
        edgeFloor: readNumber(
            "--constellation-edge-floor",
            DEFAULT_PALETTE.edgeFloor,
        ),
    };
}

/** Weights a link's ink is drawn in. Steps this small (about 1 % of the ink) do not show. */
const EDGE_STEPS = 16;

/** Paint the edge rows produced by the field's single `buildEdges` scan, one stroke a weight. */
export function drawEdges(
    ctx: CanvasRenderingContext2D,
    field: ConstellationField,
    edges: readonly ConstellationEdge[],
    palette: ConstellationPalette,
    opacity = 1,
): void {
    const scale = kVisOf(field);
    const dim = palette.alpha * opacity;
    const pass = (kind: 0 | 1 | 2, width: number, stroke: string, weight: number, floor: number) => {
        const steps: ConstellationEdge[][] = [];
        for (const edge of edges) {
            if ((edge.focus ? 2 : edge.accent) !== kind) continue;
            (steps[Math.min(EDGE_STEPS - 1, Math.floor(edge.alpha * EDGE_STEPS))] ??= []).push(edge);
        }
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width * scale;
        steps.forEach((step, i) => {
            ctx.globalAlpha = (((i + 0.5) / EDGE_STEPS) * weight + floor) * dim;
            ctx.beginPath();
            for (const { ax, ay, bx, by } of step) {
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
            }
            ctx.stroke();
        });
    };
    pass(0, 1, palette.line, palette.edgeAlpha, palette.edgeFloor);
    pass(1, 1.1, palette.accent, palette.edgeAccentAlpha, 0);
    pass(2, 1, palette.line, palette.edgeFocusAlpha, 0);
    ctx.globalAlpha = 1;
}

/** How much more of its ink a node shows with the hand on it. */
const LIT = 0.3;

/** Paint ambient nodes, applying only the visual parallax offset. */
export function drawNodes(
    ctx: CanvasRenderingContext2D,
    field: ConstellationField,
    palette: ConstellationPalette,
    opacity = 1,
    pointer: ConstellationPointer | null = null,
    parallax = 0,
): void {
    const scale = kVisOf(field);
    for (const node of field.nodes) {
        const position = parallaxNodePos(
            node,
            pointer,
            field.w,
            field.h,
            parallax,
        );
        ctx.globalAlpha = Math.min(1, opacity * (1 + LIT * handLight(field, node.x, node.y)));
        ctx.fillStyle = node.dim ? palette.nodeDim : palette.node;
        ctx.beginPath();
        ctx.arc(position.x, position.y, node.r * scale, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}
