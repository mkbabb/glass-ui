// THE INK LAW: a ground's ink is a contrast against its paper, and the opacity follows.
//
// An ink that stands G to 1 off the paper leaves a word that stands W to 1 on it W / G over
// that ink, because the ink lies between the two and contrast ratios multiply. There are two
// kinds. A fine line runs under any word, so it stands quiet / KEEP off the paper at the most. A
// fifth line, a link, a line to the hand and a node keep out of the words a page marks
// (`./clear`), so theirs is ink / KEEP.
import { resolveCanvasColor } from "../../composables/glass/canvas2d/resolveCanvasColor";

export type Rgb = readonly [number, number, number];
/** The four colours the law reads, as 8-bit sRGB. */
export interface GroundColours {
    paper: Rgb;
    ink: Rgb;
    word: Rgb;
    quiet: Rgb;
}
/** Each ink's opacity over the paper. */
export interface GroundInks {
    fine: number;
    fifth: number;
    link: number;
    linkLit: number;
    /** Far, middle and near nodes, at rest and under the hand. */
    node: readonly [number, number, number];
    lit: readonly [number, number, number];
}

/** 4.5, and a tenth for rounding to whole colour levels. */
const KEEP = 4.6;
/** What an ink gains under the hand, as a share of what it stands off the paper. */
const LIT = 0.3;
const LIGHT = { fine: 1.08, fifth: 1.3, link: 1.4, linkLit: 1.9, node: [1.6, 2.2, 2.9] } as const;
const DARK = { fine: 1.15, fifth: 1.45, link: 1.7, linkLit: 2.3, node: [2, 2.7, 3.2] } as const;

const linear = (v: number): number =>
    (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const luminance = ([r, g, b]: Rgb): number =>
    0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
export function contrast(a: Rgb, b: Rgb): number {
    const [x, y] = [luminance(a), luminance(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
/** An ink at an opacity over the paper. */
export const over = (paper: Rgb, ink: Rgb, a: number): Rgb => [
    paper[0] + (ink[0] - paper[0]) * a,
    paper[1] + (ink[1] - paper[1]) * a,
    paper[2] + (ink[2] - paper[2]) * a,
];

/** The opacity at which `ink` over `paper` stands `target` to 1 off it, at most 1. */
function opacityFor(paper: Rgb, ink: Rgb, target: number): number {
    if (contrast(ink, paper) <= target) return 1;
    let [lo, hi] = [0, 1];
    for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (contrast(over(paper, ink, mid), paper) < target) lo = mid;
        else hi = mid;
    }
    return lo;
}

/** The opacities for a page's colours. `strength`, 0 to 1, multiplies what each ink stands off the paper. */
export function solveInks(c: GroundColours, strength = 1): GroundInks {
    const target = luminance(c.paper) > 0.18 ? LIGHT : DARK;
    const quietRoom = Math.max(1, contrast(c.quiet, c.paper) / KEEP);
    const wordRoom = Math.max(1, contrast(c.word, c.paper) / KEEP);
    const solve = (g: number, room: number): number =>
        opacityFor(c.paper, c.ink, 1 + (Math.min(g, room) - 1) * strength);
    const nodes = (lit: number) =>
        target.node.map((g) => solve(1 + (g - 1) * lit, wordRoom)) as [number, number, number];
    return {
        fine: solve(target.fine, quietRoom),
        fifth: solve(target.fifth, wordRoom),
        link: solve(target.link, wordRoom),
        linkLit: solve(target.linkLit, wordRoom),
        node: nodes(1),
        lit: nodes(1 + LIT),
    };
}

let pixel: CanvasRenderingContext2D | null | undefined;
/** Any CSS colour as it stands at `el`, `light-dark()` and `oklch()` included, and its alpha, 0 to 255. */
export function readColour(value: string, el: HTMLElement): { rgb: Rgb; alpha: number } | null {
    pixel ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!pixel?.getImageData) return null;
    pixel.clearRect(0, 0, 1, 1);
    pixel.fillStyle = "#000";
    pixel.fillStyle = resolveCanvasColor(value, el);
    pixel.fillRect(0, 0, 1, 1);
    const data = pixel.getImageData(0, 0, 1, 1)?.data;
    if (!data) return null;
    const [r, g, b, a] = data;
    return { rgb: [r!, g!, b!], alpha: a! };
}

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];
/**
 * The page's four colours at `el`. A paper with any alpha is `clear`: what it is over is not
 * known, so its ink is solved on the page's own colour as it shows through.
 */
export function readGround(
    el: HTMLElement,
    ink = "--ground-ink",
    paper = "var(--ground-paper, var(--background))",
): GroundColours & { clear: boolean } {
    const seen = readColour(paper, el);
    const clear = !seen || seen.alpha < 255;
    const page = clear ? (readColour("--background", el)?.rgb ?? WHITE) : WHITE;
    const at = (value: string): Rgb | null => {
        const c = readColour(value, el);
        return c?.alpha ? c.rgb : null;
    };
    const word = at("--foreground") ?? BLACK;
    return {
        clear,
        paper: seen?.alpha ? over(page, seen.rgb, seen.alpha / 255) : page,
        ink: at(ink) ?? word,
        word,
        quiet: at("--muted-foreground") ?? word,
    };
}
/** Whether two readings are the same four colours, so nothing need be solved again. */
export const sameGround = (a: GroundColours | null | undefined, b: GroundColours): boolean =>
    !!a && (["paper", "ink", "word", "quiet"] as const).every((k) => css(a[k]) === css(b[k]));

export const css = (c: Rgb): string => `rgb(${c.map(Math.round).join(" ")})`;

/**
 * Hear the page's theme change: the root's `class`, `data-theme` or inline `color-scheme`, or the
 * system's scheme. Style sheets that arrive late are read at the window's `load`.
 */
export function onTheme(run: () => void): () => void {
    const root = document.documentElement;
    let last = root.style.colorScheme;
    const seen = new MutationObserver((records) => {
        // Other inline styles on the root are written often, and none is a theme.
        const other = root.style.colorScheme !== last;
        last = root.style.colorScheme;
        if (other || records.some((r) => r.attributeName !== "style")) run();
    });
    seen.observe(root, { attributeFilter: ["class", "data-theme", "style"] });
    if (document.readyState !== "complete") window.addEventListener("load", run, { once: true });
    const scheme = window.matchMedia?.("(prefers-color-scheme: dark)");
    scheme?.addEventListener?.("change", run);
    return () => {
        seen.disconnect();
        window.removeEventListener("load", run);
        scheme?.removeEventListener?.("change", run);
    };
}
