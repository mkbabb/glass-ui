// glass-ui 11.1.1 witnesses: small controls whose state change must not move or reshape
// a box. Same four projects as `release-11-1-1.spec.ts`.
//
//   round   on a touch screen every SegmentedTabs strip holds 44 px tabs; the tabs and
//           the selected plate wear the control corner, and the strip's corner is seated
//           round them (the tab's corner plus the strip's trim), at a compact width and
//           past 20rem where the strip is a bar
//   weight  selecting and deselecting a word-labelled ToggleGroupItem moves no item box
//   lift    a `scale-on-hover` element carries the utility's rule (it rests at scale 1, where
//           an element without the rule reads none); after a tap on touch it returns to that
//           rest scale, and under a mouse hover at 1440 it lifts to `--scale-hover`
import { expect, test, type Page } from "@playwright/test";
import { gotoReady, isPhone, pressOn } from "./release-11-1-1/film";

const HARNESS = "/tests-visual/release-11-1-1/controls-harness.html";

async function openHarness(page: Page): Promise<void> {
    await gotoReady(page, HARNESS);
    await page.locator("body[data-ready='1']").waitFor({ state: "attached" });
    await page.waitForTimeout(400);
}

type Corner = { what: string; h: number; r: number };

// Restated in 11.4.0. Until 11.3 a touch tab grew to half the touch floor, so the strip was
// round-ended. The corner ruling on the owner's order of 2026-12-15 gives every control the
// 6 px control corner (`--radius-control`), a SegmentedTabs tab and its indicator included,
// and a touch tab keeps the desktop tab's corner. The strip's ends stay seated: its corner
// is the tab's plus its trim.
// Restated in 11.5.0: the control corner is the round one, so each corner is read as it is
// drawn, no more than half its box.
for (const strip of ["compact", "wide"] as const) {
    test(`round · a ${strip} SegmentedTabs strip on touch seats its ends round tabs at the control corner`, async ({ page }, info) => {
        test.skip(!isPhone(info.project.name), "the touch floor and its shape are a coarse-pointer claim");
        await openHarness(page);
        const read = await page.evaluate((id) => {
            const root = document.querySelector(`[data-testid="c-tabs-${id}"]`) as HTMLElement;
            const corner = (what: string, el: Element): Corner => {
                const cs = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                return { what, h: r.height, r: Math.min(parseFloat(cs.borderTopLeftRadius), parseFloat(cs.borderBottomRightRadius), r.height / 2) };
            };
            // The control corner as the strip's own scope resolves it.
            const probe = document.createElement("div");
            probe.style.cssText = "position:absolute;width:100px;height:100px;border-radius:var(--radius-control)";
            root.parentElement!.append(probe);
            const control = parseFloat(getComputedStyle(probe).borderTopLeftRadius);
            probe.remove();
            return {
                control,
                trim: parseFloat(getComputedStyle(root).paddingLeft),
                strip: corner("strip", root),
                inner: [
                    corner("plate", root.querySelector(".segmented-indicator")!),
                    ...[...root.querySelectorAll(".segmented-tab")].map((el, i) => corner(`tab ${i}`, el)),
                ],
            };
        }, strip);
        await info.attach("corners", { body: JSON.stringify(read), contentType: "application/json" });
        const all = JSON.stringify(read);
        expect(read.strip.h, "the strip holds a 44 px tab and its trim").toBeGreaterThanOrEqual(44);
        for (const c of read.inner) {
            if (c.what !== "plate") expect(c.h, `${c.what}: a 44 px touch target ${all}`).toBeGreaterThanOrEqual(44 - 0.5);
            expect(Math.abs(c.r - Math.min(read.control, c.h / 2)), `${c.what}: corner ${c.r} at the control corner ${read.control} ${all}`).toBeLessThanOrEqual(0.5);
        }
        const tab = read.inner[0].r;
        expect(Math.abs(read.strip.r - (tab + read.trim)), `strip: corner ${read.strip.r} seated round the tabs (${tab} + ${read.trim}) ${all}`).toBeLessThanOrEqual(0.5);
    });
}

test("weight · selecting a word-labelled ToggleGroupItem moves no item box", async ({ page }, info) => {
    const project = info.project.name;
    await openHarness(page);
    const boxes = () =>
        page.evaluate(() =>
            [...document.querySelectorAll('[data-testid^="c-toggle-"]')].map((el) => {
                const r = el.getBoundingClientRect();
                return [Math.round(r.left * 10) / 10, Math.round(r.width * 10) / 10];
            }),
        );
    const rest = await boxes();
    await pressOn(page, project, '[data-testid="c-toggle-Underline"]');
    await page.waitForTimeout(400);
    expect(await page.locator('[data-testid="c-toggle-Underline"]').getAttribute("data-state"), "the item is selected").toBe("on");
    const on = await boxes();
    await pressOn(page, project, '[data-testid="c-toggle-Underline"]');
    await page.waitForTimeout(400);
    const off = await boxes();
    await info.attach("boxes", { body: JSON.stringify({ rest, on, off }), contentType: "application/json" });
    expect(on, "selected: every item where it was").toEqual(rest);
    expect(off, "deselected: every item where it was").toEqual(rest);
});

test("lift · a scale-on-hover element lifts under a hovering mouse and returns to rest after a tap", async ({ page }, info) => {
    const project = info.project.name;
    await openHarness(page);
    const tile = page.locator('[data-testid="c-lift"]');
    const read = () =>
        tile.evaluate((el) => {
            const cs = getComputedStyle(el);
            return { scale: cs.scale, token: cs.getPropertyValue("--scale-hover").trim() };
        });
    const rest = await read();
    expect(rest.scale, `the tile carries scale-on-hover's rule: it rests at scale 1 ${JSON.stringify(rest)}`).toBe("1");
    if (isPhone(project)) {
        await pressOn(page, project, '[data-testid="c-lift"]');
        await page.waitForTimeout(800);
        const after = await read();
        expect(after.scale, `scale after the tap: ${after.scale}`).toBe(rest.scale);
    } else {
        await tile.hover();
        await page.waitForTimeout(800);
        const hover = await read();
        const lifted = Number(hover.token) > 1 && Math.abs(Number(hover.scale) - Number(hover.token)) < 0.001;
        expect(lifted, `a mouse hover lifts the tile to --scale-hover ${JSON.stringify(hover)}`).toBe(true);
    }
});
