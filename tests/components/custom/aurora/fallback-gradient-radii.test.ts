// The gradient ground parses.
//
// With no canvas to raster into (no `document`, or one that cannot make a canvas),
// auroraFallbackGround returns a stack of radial gradients. It wrote them as
// `circle 17.50% at …`, but a circle's radius is a length only, so every layer was
// invalid and the whole `background-image` was dropped: the ground painted nothing.
import { afterEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_AURORA_CONFIG } from "@glass/components/aurora";
import { auroraFallbackGround } from "@glass/components/aurora/composables/auroraFallbackGround";

afterEach(() => {
    vi.restoreAllMocks();
});

describe("auroraFallbackGround without a canvas", () => {
    it("writes every layer with radii a radial gradient accepts", () => {
        const make = document.createElement.bind(document);
        vi.spyOn(document, "createElement").mockImplementation(((tag: string) => {
            if (tag === "canvas") throw new Error("no canvas");
            return make(tag);
        }) as typeof document.createElement);
        const ground = auroraFallbackGround(DEFAULT_AURORA_CONFIG);
        const layers = ground.backgroundImage.split(/,\s*(?=radial-gradient\()/);
        expect(layers.length).toBeGreaterThan(1);
        for (const layer of layers) {
            expect(layer).not.toMatch(/radial-gradient\(circle\s+[\d.]+%/);
            expect(layer).toMatch(/^radial-gradient\(ellipse [\d.]+% [\d.]+% at [\d.]+% [\d.]+%, /);
        }
    });
});
