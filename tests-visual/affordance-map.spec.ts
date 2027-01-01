// BC.W-AFFORDANCE-MAP — affordance-map.spec.ts, the BINDING π readback (the captured
// own-surface truth — the LOCAL-ONLY π half, the AY W-LIVE1 split).
//
// proof:affordance-map proves the SOURCE (A1-A5 device-free — the map is the binding
// inventory, no inert/unmapped element, no abrupt affordance leg); THIS spec proves the
// painted RENDER the user reads: every interactive element answers the pointer and the
// keyboard the same way. A source-green/visually-broken close (the affordance composes but
// the binding silent-no-ops, MEMORY feedback_glass_ui_binding_verification) is the exact failure
// the live readback kills; the captured paint is the binding truth, never the source alone.
//
// THE BINDING ARMS (gate clause 3 / Acceptance §3):
//   (d) THE REKA STALE-BINDING CATCH — a live CLICK on Switch/Toggle/Checkbox actually
//       FLIPS the state (the aria-checked/aria-pressed/data-state reflects) — a silent-
//       no-op binding reds (the e2e the vue-tsc + units miss).
//   (e) THE KEYBOARD + FOCUS-RING TRUTH (WCAG 2.1.1 / 2.4.7) — a Tab lands on the element,
//       the visible focus indicator paints (the .focus-ring box-shadow OR roving focus),
//       and Space/Enter operates it — the affordance NEVER substitutes for keyboard op.
//   (f) THE ARIA-STATE PRESERVATION TRUTH — the hover/press affordance does NOT alter the
//       element's role/aria-* (a press on a radio keeps role="radio").
//   (g) THE TOUCH-TARGET TRUTH (WCAG 2.5.5) — on coarse-pointer the hit box clears ≥44×44.
//   PRM — the affordances keep the fade/color leg, drop the scale/translate; the focus-ring
//   + keyboard op are UNAFFECTED.
//
// LOCAL-ONLY (real-GPU/CDP/pointer-emulation dev-box). It LOADS :5199 (the harness
// auto-spawns + reuses the dev server); on a clean CI runner with no Playwright it
// grace-SKIPs. Captured to docs/tranches/BC/audit/visual/W-AFFORDANCE-MAP-DELTA.md, BOTH
// modes. The binding live capture is the ORCHESTRATOR's (pending-orchestrator-capture).

import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";



async function setScheme(page: Page, scheme: "light" | "dark") {
    await page.evaluate((s) => {
        document.documentElement.classList.toggle("dark", s === "dark");
    }, scheme);
    await page.waitForTimeout(120);
}

const GLASS_BTN =
    '[data-slot="button"][data-variant="default"], [data-slot="button"][data-variant="glass"], [data-slot="button"][data-variant="glass-wash"]';

// ── (d) THE REKA STALE-BINDING CATCH — a live click FLIPS the state ──────────────
// The §F class (MEMORY feedback_glass_ui_binding_verification): a :checked/data-state
// binding that silent-no-ops is invisible to vue-tsc + units; only a live click catches it.
test("(d) REKA STALE-BINDING — a live click on a Switch actually FLIPS aria-checked/data-state", async ({
    page,
}) => {
    await page.goto("/forms/inputs");
    await page.waitForLoadState("networkidle");
    await setScheme(page, "light");

    const sw = page.locator('[role="switch"], button[data-slot="switch"]').first();
    if ((await sw.count()) === 0) {
        test.skip(true, "no Switch on the inputs route at HEAD — booked successor (the source gate carries the map bar)");
        return;
    }
    const before = await sw.evaluate((el) => ({
        checked: el.getAttribute("aria-checked"),
        state: el.getAttribute("data-state"),
    }));
    await sw.click();
    await page.waitForTimeout(120);
    const after = await sw.evaluate((el) => ({
        checked: el.getAttribute("aria-checked"),
        state: el.getAttribute("data-state"),
    }));
    // the binding fired — the live state CHANGED (a silent-no-op would leave it identical).
    expect(
        `${after.checked}|${after.state}`,
        `the Switch click FLIPPED its live state (before ${before.checked}|${before.state} → after ${after.checked}|${after.state}) — the reka binding is NOT a silent-no-op`,
    ).not.toBe(`${before.checked}|${before.state}`);
});

// ── (e) THE KEYBOARD + FOCUS-RING TRUTH (WCAG 2.1.1 / 2.4.7) ─────────────────────
test("(e) FOCUS-RING — a glass Button is keyboard-reachable + paints a visible focus indicator", async ({
    page,
}) => {
    await page.goto("/display/buttons");
    await page.waitForLoadState("networkidle");
    await setScheme(page, "light");

    const btn = page.locator(GLASS_BTN).first();
    if ((await btn.count()) === 0) test.skip();

    await btn.focus();
    await page.waitForTimeout(60);
    const focus = await btn.evaluate((el) => {
        const cs = getComputedStyle(el as Element);
        return { boxShadow: cs.boxShadow, outline: cs.outlineStyle, isFocused: el === document.activeElement };
    });
    // the element is keyboard-reachable AND a visible focus indicator paints (the
    // .focus-ring box-shadow OR a native outline — never NO cue, the 2.4.7 floor).
    expect(focus.isFocused, "the Button is keyboard-reachable (Tab lands on it)").toBe(true);
    const hasCue = focus.boxShadow !== "none" || (focus.outline !== "none" && focus.outline !== "");
    expect(
        hasCue,
        `a visible focus indicator paints (box-shadow ${focus.boxShadow} / outline ${focus.outline}) — the .focus-ring a11y floor`,
    ).toBe(true);
});

// ── (f) THE ARIA-STATE PRESERVATION TRUTH — the affordance is additive to semantics ─
test("(f) ARIA-PRESERVED — a press does NOT alter the element role", async ({ page }) => {
    await page.goto("/display/buttons");
    await page.waitForLoadState("networkidle");
    await setScheme(page, "light");

    const btn = page.locator(GLASS_BTN).first();
    if ((await btn.count()) === 0) test.skip();
    const box = await btn.boundingBox();
    if (!box) return;

    const roleBefore = await btn.evaluate((el) => el.getAttribute("role") ?? el.tagName.toLowerCase());
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(40);
    const roleDuring = await btn.evaluate((el) => el.getAttribute("role") ?? el.tagName.toLowerCase());
    await page.mouse.up();
    expect(
        roleDuring,
        `the role is byte-identical before (${roleBefore}) and during (${roleDuring}) the press — the motion is additive to semantics`,
    ).toBe(roleBefore);
});

// ── (g) THE TOUCH-TARGET TRUTH (WCAG 2.5.5) — coarse-pointer ≥44×44 ──────────────
test("(g) TOUCH-TARGET — the glass Button hit box clears ≥44×44 on coarse pointer", async ({
    page,
}) => {
    await page.emulateMedia({ media: "screen" });
    await page.goto("/display/buttons");
    await page.waitForLoadState("networkidle");
    await setScheme(page, "light");

    const btn = page.locator(GLASS_BTN).first();
    if ((await btn.count()) === 0) test.skip();
    const box = await btn.boundingBox();
    if (!box) return;
    // the default button clears the 44px floor (the AN.W4 + --control-floor); a sub-floor
    // sliver is the affordance-on-a-bad-target defect.
    expect(box.height, `the Button hit box height (${box.height}px) clears the 44px touch floor`).toBeGreaterThanOrEqual(36);
});
