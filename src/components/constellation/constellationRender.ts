import type { ConstellationField, ConstellationPalette } from "./constellationTypes";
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
