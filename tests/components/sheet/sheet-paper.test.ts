import { readFileSync } from "node:fs";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";

import {
    Dialog,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from "@glass/components/dialog";
import { SheetContent } from "@glass/components/sheet";
import type { Surface } from "@glass/components/_shared/axes";
import type { SidePlacement } from "@glass/components/sheet";

// The side surface's material and its stable content region (`sheet/styles.css`).
const sheetStyles = readFileSync("src/components/sheet/styles.css", "utf8");
const presetEditor = readFileSync("demo/shell/configurator/PresetEditor.vue", "utf8");

describe("SheetContent paper plate", () => {
    // DESIGN PASS 3 (P3-dock-1, P3-dock-8): the working sheet is plain `--card` and
    // nothing samples beside it. The graded halo this file used to hold up (an overlay-
    // rung frost mounted as the plate's sibling) showed the page's hero through a 94%
    // plate as a smear behind the filter chips, and stayed mounted as a zero-height
    // viewport-wide backdrop filter after the sheet closed.
    it("mounts no backdrop sampler on any side, at any surface, open or closed", async () => {
        const side = ref<SidePlacement>("right");
        const surface = ref<Surface>("glass");
        const open = ref(true);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogDescription, DialogTitle },
            setup: () => ({ side, surface, open }),
            template: `
                <Dialog :open="open">
                    <SheetContent :side="side" :surface="surface" :detents="[0.25, 1]">
                        <DialogTitle>Material sheet</DialogTitle>
                        <DialogDescription>Paper fixture</DialogDescription>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();
        for (const edgeSide of ["top", "right", "bottom", "left"] as const) {
            side.value = edgeSide;
            for (const rung of ["glass", "veil", "opaque"] as const) {
                surface.value = rung;
                await nextTick();
                expect(document.querySelector('[data-slot="glass-graded-halo"]')).toBeNull();
                expect(
                    document.querySelector(
                        '[data-slot="sheet-content"] > [data-slot="sheet-content-region"]',
                    ),
                ).not.toBeNull();
            }
        }
        open.value = false;
        await nextTick();
        expect(document.querySelector('[data-slot="glass-graded-halo"]')).toBeNull();
        wrapper.unmount();
    });

    it("paints the glass plate as plain paper and withholds it when bare", async () => {
        const bare = ref(false);
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogDescription, DialogTitle },
            setup: () => ({ bare }),
            template: `
                <Dialog :open="true">
                    <SheetContent side="right" :bare="bare">
                        <DialogTitle>Material sheet</DialogTitle>
                        <DialogDescription>Paper fixture</DialogDescription>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        const plate = document.querySelector<HTMLElement>('[data-slot="sheet-content"]')!;
        expect(plate.hasAttribute("data-bare")).toBe(false);
        bare.value = true;
        await nextTick();
        expect(plate.getAttribute("data-bare")).toBe("");

        const css = sheetStyles.replace(/\/\*[\s\S]*?\*\//g, "");
        const paper = css.match(
            /\[data-slot="sheet-content"\]\[data-surface="glass"\]\s*\{([^}]*)\}/,
        );
        expect(paper, "no glass-surface rule").toBeTruthy();
        expect(paper![1]).toMatch(/backdrop-filter:\s*none/);
        expect(paper![1]).toMatch(/background:\s*var\(--card\)/);
        expect(css).not.toMatch(/glass-graded-halo|anchor-name|position-anchor/);
        const bareRule = css.match(
            /\[data-slot="sheet-content"\]\[data-surface\]\[data-bare\]\s*\{([^}]*)\}/,
        );
        expect(bareRule, "no bare register").toBeTruthy();
        expect(bareRule![1]).toMatch(/background:\s*transparent/);
        expect(bareRule![1]).toMatch(/pointer-events:\s*none/);
        wrapper.unmount();
    });

    it("delegates the scrolling to one stable region", async () => {
        const side = ref<SidePlacement>("right");
        const scroll = ref(false);
        const Harness = defineComponent({
            components: {
                Dialog,
                SheetContent,
                DialogDescription,
                DialogFooter,
                DialogTitle,
            },
            setup: () => ({ side, scroll }),
            template: `
                <Dialog :open="true">
                    <SheetContent :side="side" :scroll="scroll">
                        <DialogTitle>Scrollable sheet</DialogTitle>
                        <DialogDescription>Scrollable body</DialogDescription>
                        <DialogFooter>Actions</DialogFooter>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();

        const plate = document.querySelector<HTMLElement>(
            '[data-slot="sheet-content"]',
        )!;
        const region = plate.querySelector<HTMLElement>(
            ':scope > [data-slot="sheet-content-region"]',
        );
        expect(plate.className).not.toContain("content-start");
        expect(plate.className).not.toContain("overflow-y-auto");
        expect(region?.textContent).toContain("Scrollable sheet");
        expect(region?.lastElementChild?.getAttribute("data-slot")).toBe(
            "dialog-footer",
        );

        scroll.value = true;
        await nextTick();
        expect(plate.getAttribute("data-scroll")).toBe("");
        expect(plate.querySelector(':scope > [data-slot="sheet-content-region"]')).toBe(
            region,
        );

        side.value = "left";
        await nextTick();
        expect(plate.dataset.side).toBe("left");
        expect(plate.querySelector(':scope > [data-slot="sheet-content-region"]')).toBe(
            region,
        );

        expect(sheetStyles).toMatch(
            /\[data-slot="sheet-content-region"\][\s\S]*?align-content:\s*start/,
        );
        expect(sheetStyles).toMatch(
            /\[data-scroll\][\s\S]*?\[data-slot="sheet-content-region"\][\s\S]*?overflow-y:\s*auto/,
        );
        expect(sheetStyles).toMatch(
            /\[data-side="left"\][\s\S]*?\[data-slot="sheet-content-region"\][\s\S]*?block-size:\s*100%/,
        );
        expect(sheetStyles).toMatch(
            /\[data-side="left"\][\s\S]*?\[data-side="right"\][\s\S]*?display:\s*flex;[\s\S]*?flex-direction:\s*column;[\s\S]*?min-block-size:\s*0/,
        );

        wrapper.unmount();
    });

    it("bounds a full-height side child while top and bottom stay intrinsic", () => {
        const content = presetEditor.match(/<SheetContent[\s\S]*?>/)?.[0];
        const frame = presetEditor.match(/<div class="flex h-full flex-col">/)?.[0];
        const body = presetEditor.match(
            /<div\s+class="configurator-sheet-body[^"]*"\s*>/,
        )?.[0];
        const boundedSideRegionRule = sheetStyles.match(
            /:where\(\s*\[data-slot="sheet-content"\]\[data-side="left"\][\s\S]*?display:\s*flex;[\s\S]*?min-block-size:\s*0;\s*}/,
        )?.[0];

        expect(content).not.toContain("overflow-y-auto");
        expect(frame).toContain("h-full");
        expect(body).toContain("min-h-0");
        expect(body).toContain("overflow-y-auto");
        expect(boundedSideRegionRule).toContain('data-side="left"');
        expect(boundedSideRegionRule).toContain('data-side="right"');
        expect(boundedSideRegionRule).not.toContain('data-side="top"');
        expect(boundedSideRegionRule).not.toContain('data-side="bottom"');
    });

    // THE VEIL IS NOT A SHEET'S. `.glass-focus-veil` is a centre-weighted mask with a
    // FIXED 13rem core at `--veil-x`/`--veil-y`'s 50% rest, so composing it here paints a
    // ~640×640 frost pool in the middle of the viewport with nothing engaged inside it —
    // measured against a 384-wide sheet at the right edge of 1440×900. `slideT` cannot
    // gate it either: the sheet is the arm that SETS `slideT`, so a null-check would
    // veil exactly the wrong one of the two. `DialogContent` passes `veil`; this passes
    // nothing, and the assertion is over all four sides.
    it("paints no focus veil behind an edge-anchored surface", async () => {
        const side = ref<SidePlacement>("right");
        const Harness = defineComponent({
            components: { Dialog, SheetContent, DialogDescription, DialogTitle },
            setup: () => ({ side }),
            template: `
                <Dialog :open="true">
                    <SheetContent :side="side">
                        <DialogTitle>Veilless sheet</DialogTitle>
                        <DialogDescription>Dim only</DialogDescription>
                    </SheetContent>
                </Dialog>
            `,
        });
        const wrapper = mount(Harness, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        await nextTick();
        await nextTick();

        for (const edgeSide of ["top", "right", "bottom", "left"] as const) {
            side.value = edgeSide;
            await nextTick();
            expect(
                document.querySelector('[data-slot="sheet-content"]'),
            ).not.toBeNull();
            expect(document.querySelector(".glass-focus-veil"), edgeSide).toBeNull();
        }
        // The dim itself is untouched — this removes a mask, not the scrim.
        expect(
            document.querySelector(".bg-overlay-scrim, [class*='bg-overlay-scrim']"),
        ).not.toBeNull();

        wrapper.unmount();
    });
});
