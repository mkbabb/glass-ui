// With its entrance armed, a canvas waits at opacity 0 from before its first frame until
// the entrance starts; under reduced motion it shows from its first frame.
import { afterEach, expect, it, vi } from "vitest";
import { createCanvasVisibility } from "@glass/composables/glass/webgl/visibility";

afterEach(() => vi.unstubAllGlobals());

function canvasWithEntrance(reduced: boolean) {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    vi.stubGlobal("IntersectionObserver", undefined);
    vi.stubGlobal("ResizeObserver", undefined);
    vi.stubGlobal("document", {
        hidden: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    });
    const attrs = new Set<string>();
    const canvas = {
        parentElement: null,
        setAttribute: (name: string) => void attrs.add(name),
        removeAttribute: (name: string) => void attrs.delete(name),
    } as unknown as HTMLCanvasElement;
    const visibility = createCanvasVisibility({
        canvas,
        suspend: vi.fn(),
        resume: vi.fn(),
        resize: vi.fn(),
        wake: vi.fn(),
        isArmed: () => true,
        hasHooks: () => true,
        isDisposed: () => false,
        isReducedMotion: () => reduced,
        composeIntersectionPark: false,
        revealBloom: true,
    });
    return { attrs, frames, visibility };
}

it("holds the canvas at 0 until its entrance starts", () => {
    const { attrs, frames, visibility } = canvasWithEntrance(false);
    expect(attrs.has("data-substrate-reveal-held")).toBe(true);
    visibility.armRevealBloom();
    for (const f of frames.splice(0)) f(0);
    expect(attrs.has("data-substrate-reveal")).toBe(true);
    expect(attrs.has("data-substrate-reveal-held")).toBe(false);
    visibility.dispose();
});

it("holds nothing under reduced motion", () => {
    const { attrs, visibility } = canvasWithEntrance(true);
    visibility.armRevealBloom();
    expect(attrs.has("data-substrate-reveal-held")).toBe(false);
    expect(attrs.has("data-substrate-reveal")).toBe(false);
    visibility.dispose();
});
