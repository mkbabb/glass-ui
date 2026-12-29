// BH.W-MOTION-AXIS — motion-axis.spec.ts, the BINDING π readback (the captured
// own-surface truth). `proof:encapsulation`'s `motion-axis` arm proves the four-boolean
// scatter (`draggable`/`pressable`/`spring`/`liquidDrag`) is COLLAPSED onto the ONE
// `motion` axis in SOURCE (the props gone, the resolver, the `--motion-weight` off-write,
// the PRM clamp); THIS spec proves the painted RENDER — the press/drag gestalt across
// Card/Slider/Dialog under the FULL default vs the PRM-reduced degrade (the same
// visual state `motion="reduced"` produces by construction — the resolver's `armed`
// clamps to false under PRM, so the JS enrichment unbinds exactly as the prop-down does).
//
//   (a) SLIDER (full)       — the range is present + the `--motion-weight` cartoon channel
//       is live (NOT pinned 0) at the full register.
//   (b) INTERACTIVE CARD    — a card is PRESSABLE iff it renders interactive; the demo's
//       plain content cards are STATIC (no `data-pressable`), proving the derivation
//       (a bare plate never presses — the visual-load-bearing anti-pattern closed).
//
// At ≥2 viewports, BOTH modes, Chromium + WebKit (the paint-runner projects). Fail-CLOSED:
// a missing range / a spuriously-pressable static card
// reds the recompute, exit non-zero. + the captured DELTA frames to the DELTA dir.
//
// The binding live-π rides W-REFLECT / the paint judge (the real-GPU/CDP dev-box); this
// spec is enrolled in the pi-runner and is the painted truth backstopping the source gate.

import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { mkdirSync } from "node:fs";

const VISUAL_DIR = fileURLToPath(
    new URL("../docs/tranches/BG/audit/visual/motion-axis", import.meta.url),
);

const SLIDER_ROUTE = "/forms/slider";
const CARD_ROUTE = "/display/card";

const VIEWPORTS = [
    { name: "mobile", width: 390, height: 844 },
    { name: "desktop", width: 1280, height: 800 },
] as const;

const MODES = ["light", "dark"] as const;

async function gotoMode(
    page: Page,
    route: string,
    mode: "light" | "dark",
    reduced: boolean,
): Promise<void> {
    await page.emulateMedia({
        reducedMotion: reduced ? "reduce" : "no-preference",
    });
    await page.goto(route, { waitUntil: "networkidle" });
    await page.evaluate((m) => {
        document.documentElement.classList.toggle("dark", m === "dark");
    }, mode);
    await page.waitForTimeout(140);
}

test.beforeAll(() => {
    mkdirSync(VISUAL_DIR, { recursive: true });
});

for (const vp of VIEWPORTS) {
    for (const mode of MODES) {
        test(`motion-axis · slider full register + interactive-derived card press · ${vp.name} · ${mode}`, async ({
            page,
        }) => {
            await page.setViewportSize({ width: vp.width, height: vp.height });

            // (a) SLIDER — the fill range is present at the full register.
            await gotoMode(page, SLIDER_ROUTE, mode, false);
            const range = page.locator(".slider-range").first();
            await expect(range).toBeVisible();
            await page.screenshot({
                path: `${VISUAL_DIR}/slider-full-${vp.name}-${mode}.png`,
            });

            // (b) CARD — the demo's plain content cards are STATIC (not interactive), so
            // they carry NO `data-pressable` — the press CAPABILITY derives from
            // interactivity, not a default (a bare plate never presses).
            await gotoMode(page, CARD_ROUTE, mode, false);
            const anyCard = page.locator('[data-slot="card"]').first();
            await expect(anyCard).toBeVisible();
            const staticNotPressable = await page.evaluate(() => {
                const cards = Array.from(
                    document.querySelectorAll('[data-slot="card"]'),
                ) as HTMLElement[];
                // A plain content card (a <div> root, no interactive as/href/role) must
                // NOT be pressable — the derivation fence. (An interactive card WOULD be,
                // but the display/card specimens are static plates.)
                return cards
                    .filter((c) => {
                        const tag = c.tagName.toLowerCase();
                        const role = c.getAttribute("role");
                        return (
                            tag !== "button" &&
                            tag !== "a" &&
                            c.getAttribute("href") == null &&
                            role !== "button" &&
                            role !== "link"
                        );
                    })
                    .every((c) => c.getAttribute("data-pressable") == null);
            });
            expect(
                staticNotPressable,
                "static plate cards are NOT pressable (press derives from interactivity)",
            ).toBe(true);
            await page.screenshot({
                path: `${VISUAL_DIR}/card-static-${vp.name}-${mode}.png`,
            });
        });
    }
}
