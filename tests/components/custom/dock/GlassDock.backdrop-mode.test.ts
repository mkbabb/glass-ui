// The dock's glass is live by default and solid under `backdropMode: "static"`. Neither reads
// the page behind: the ink is the page's own, so no sampler runs.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";

const sampleBackdrop = vi.hoisted(() => vi.fn());

vi.mock("@glass/composables/glass/useGlassBackdropLuminance", () => ({
    useGlassBackdropLuminance: sampleBackdrop,
}));

import { GlassDock } from "@glass/components/dock";
import type { BackdropMode } from "@glass/components/_shared/axes";

describe("GlassDock backdrop mode", () => {
    beforeEach(() => sampleBackdrop.mockClear());

    it.each([undefined, "live", "static"] as (BackdropMode | undefined)[])("%s is on the root, and nothing samples the page", (mode) => {
        const wrapper = mount(GlassDock, { props: { backdropMode: mode } });
        expect(wrapper.get(".glass-dock").attributes("data-backdrop-mode")).toBe(mode ?? "live");
        expect(sampleBackdrop).not.toHaveBeenCalled();
        wrapper.unmount();
    });

    // The edge is the layer's one line in both modes, so a static dock is no fainter than a live one.
    it("static is solid card with no blur, under the edge every dock has", () => {
        const css = readFileSync(join(process.cwd(), "src/components/dock/styles/dock.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        expect(css).toMatch(/\.glass-dock\[data-backdrop-mode="static"\]\s*\{\s*--glass-level: 0;\s*\}/);
        expect(css).toMatch(/:is\(\.glass-dock\[data-backdrop-mode="static"\][^{]*\) > \.dock-glass\s*\{\s*backdrop-filter: none;\s*\}/);
        expect(css.match(/background-color: var\(--glass-border-floating\);/g)).toHaveLength(1);
    });
});
